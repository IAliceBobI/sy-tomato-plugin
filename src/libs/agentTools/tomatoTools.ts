// pomodoro MCP 工具实现（A 层核心，环境无关）：单工具 pomodoro + action 枚举（一期实验面，tpmcp □4）。
// get_focuses=专注记录查询——数据源实探结论：番茄计时跑前端内存（kernel 够不着），
// 落盘只有两处——①tomato-stats.json 按日聚合（Record<'YYYY-MM-DD',{pomo,min}>，
// 只记自然到点完成的工作段）②文档 IAL custom-tomato-focus 绑定文档累计专注分钟。
// 逐段明细（何时~何时专注了什么）不存在，返回形态=日聚合统计+文档专注榜，不装明细。
// 数据访问一律走注入的 ToolEnv（□1 同源化），本文件不碰任何运行时全局。
import { objectSchema, successResponse, errorResponse, wrapHandler, type ToolDefinition } from "./common";
import type { ToolEnv } from "./env";

const STORAGE_TOMATO_STATS = "tomato-stats.json";
/** 文档专注属性（值=累计分钟字符串；kernel 会把 custom key 小写化，必须全小写） */
const FOCUS_ATTR = "custom-tomato-focus";
const DAY_MS = 24 * 3600 * 1000;

// ============ get_flashcards 闪卡归属统计（tpmcp □5） ============
// 数据面探明结论（09-10 主实例实探+源码核实）：卡块判据=IAL custom-riff-decks（值=deckID
// 或逗号分隔多 deckID）；「今日到期数」唯一通道=getRiffDueCards（riff API，3.9.0 v2 全重写
// 在途踩「等 v2」红线）已砍；卡组名不在 SQL 面不做清单，只给按组计数。
// 思源 3.9.0 新机制（闪卡迁移状态 Active）下上面那套属性只剩升级前的老卡：新接口制的卡块上没有
// custom-riff-decks，「属于哪个牌组」变成了复习集成员关系。所以先探一次迁移状态：Active 才走新接口
// /api/flashcard/queryCards + listEntities；探不通（3.8 及更早没有这个接口、网络错）或者不是
// Active，照旧走原来的 SQL。请求都从 env.postApi 发（内核、前端两个门脸都有）——这个文件是内核门脸
// 装配的、跑在 goja 里，适配层 libs/flashApi.ts 依赖前端的 window/fetch，引不进来，请求形状在这里照写一份。

/** 卡块归属属性名（思源制卡落 IAL；kernel 小写化 custom key，此名已全小写） */
const RIFF_DECKS_ATTR = "custom-riff-decks";
/** 渐进摘抄文档 ctime 属性名（值=bookID#ct，🔨# 前缀=素材推完；名同渐进 kernel progData.PDIGEST_CTIME） */
const PDIGEST_CTIME = "custom-pdigest-ctime";
/** 思源官方快制卡组 id（思源 app/src/constants.ts QUICK_DECK_ID，2023-02 引入后未变；番茄 addRiffCards 默认组）。
 *  ⚠️ 勿与旧观察值 20221228162116-3ux0xsp 混淆——那是 bear 主库的自建卡组「驾考」 */
const QUICK_DECK_ID = "20230218211946-2kw8jgx";
/** byDoc 返回上限（主库实测量级=334 持卡文档，全量进 MCP 响应太重；docCount 字段报总数） */
const BYDOC_CAP = 50;

// ---- 思源 3.9.0 新机制的接口（请求形状照 libs/flashApi.ts 抄，改那边要同步这里） ----
/** 迁移状态（libs/flashMode.ts 探的就是它）：state 为 Active 才是新机制 */
const V2_STATUS_URL = "/api/flashcard/getMigrationStatus";
/** 查卡：请求只带 options、不带 query 就是全库 */
const V2_QUERY_URL = "/api/flashcard/queryCards";
/** 列实体：reviewSet=复习集（老卡包在新机制下的化身），reviewSetMembership=卡在哪些复习集里 */
const V2_LIST_URL = "/api/flashcard/listEntities";
/** 「三开关」全开：不带的话默认口径不回已暂停的、搁置中的卡（同 libs/flashApi.ts 的 THREE_SWITCHES_ON） */
const V2_SWITCHES = { includeSuspended: true, includeBuried: true, includePaused: true };
/** listEntities 不传 limit 内核只回 100 条、上限 1000（01 的 2.3 第 1 条） */
const V2_LIST_PAGE = 1000;
/** 内置复习集的实体号：按卡包号算出来的固定值（kernel/flashcard/legacy_compat.go）。复习集名单里翻不到时拿它认内置 */
const BUILTIN_REVIEW_SET_ID = "8d2d2681-30aa-53af-95ed-d8477fcd2d9c";

/** ctime 值 → bookID（复刻自 sy-progressive-plugin/src/kernel/progData.parseBookIDFromCtime，改源头须同步） */
export function parseBookIDFromCtime(value: string): string {
  const v = value.startsWith("🔨#") ? value.slice("🔨#".length) : value;
  return v.split("#")[0] ?? "";
}

/** 闪卡聚合纯函数（单测靶）：属性行+块行+归书映射+文档名行 → AI 可判读结构 */
export function aggregateFlashcards(
  deckRows: { block_id: string; value: string }[],
  rootRows: { id: string; root_id: string }[],
  bookOfDoc: Map<string, string>,
  titleRows: { id: string; content: string; hpath: string }[],
) {
  const rootOf = new Map(rootRows.map(r => [r.id, String(r.root_id ?? "")]));
  const titleOf = new Map(titleRows.map(r => [r.id, String(r.content ?? "")]));
  const hpathOf = new Map(titleRows.map(r => [r.id, String(r.hpath ?? "")]));
  const total = deckRows.length;
  const staleAttrRows = deckRows.filter(r => !rootOf.has(r.block_id)).length;
  // 按宿主文档计数（块已删的残留属性行不进分组，计进 staleAttrRows）
  const docCount = new Map<string, number>();
  for (const r of deckRows) {
    const root = rootOf.get(r.block_id);
    if (root) docCount.set(root, (docCount.get(root) ?? 0) + 1);
  }
  // 按卡组计数（一卡多组在各组各计 1，ΣbyDeck.cards 可大于 total；只算存活卡块——
  // 块已删的残留属性行不代表在世卡，卡组面与文档面同口径排除）
  const deckAgg = new Map<string, number>();
  for (const r of deckRows) {
    if (!rootOf.has(r.block_id)) continue;
    for (const d of String(r.value ?? "").split(",").map(s => s.trim()).filter(Boolean)) {
      deckAgg.set(d, (deckAgg.get(d) ?? 0) + 1);
    }
  }
  // ctime 归书：渐进摘抄文档的卡聚到所属渐进书（书文档本体制的卡无 ctime，不在此列）
  const bookAgg = new Map<string, { cards: number; docs: number }>();
  for (const [doc, n] of docCount) {
    const book = bookOfDoc.get(doc);
    if (!book) continue;
    const agg = bookAgg.get(book) ?? { cards: 0, docs: 0 };
    agg.cards += n;
    agg.docs += 1;
    bookAgg.set(book, agg);
  }
  return {
    total,
    staleAttrRows,
    docCount: docCount.size,
    byDeck: [...deckAgg.entries()]
      .map(([deckID, cards]) => ({ deckID, cards, quick: deckID === QUICK_DECK_ID }))
      .sort((a, b) => b.cards - a.cards),
    byDoc: [...docCount.entries()]
      .map(([docID, cards]) => ({ docID, title: titleOf.get(docID) ?? "", hpath: hpathOf.get(docID) ?? "", cards }))
      .sort((a, b) => b.cards - a.cards)
      .slice(0, BYDOC_CAP),
    byBook: [...bookAgg.entries()]
      .map(([bookID, agg]) => ({ bookID, bookTitle: titleOf.get(bookID) ?? "", cards: agg.cards, docs: agg.docs }))
      .sort((a, b) => b.cards - a.cards),
  };
}

/** /api/flashcard/queryCards 回包里的一条，只列这里用到的键（同 libs/flashApi.ts 的 V2CardRaw） */
export interface V2CardRow {
  card?: { id?: string; sourceID?: string };
  sourceBlockID?: string;
  sourceRootID?: string;
  sourceNotebookID?: string;
  sourcePath?: string;
  sourceAvailable?: boolean;
}

/** 新机制下的一条复习集（listEntities entityType=reviewSet 的 entityID 加上 payload 里要用的两项） */
export interface V2ReviewSet {
  entityID: string;
  name?: string;
  legacyDeckID?: string;
}

/** 新机制下的一条成员关系（listEntities entityType=reviewSetMembership 的 payload，kernel/flashcard/domain.go 的 ReviewSetMembership） */
export interface V2Membership {
  cardID?: string;
  reviewSetID?: string;
  mode?: string;
}

/** 每张卡算在哪些复习集里（卡号 → 复习集号列表）。内核判一张卡在不在某个复习集里是「有 include、没有 exclude」
 *  （kernel/flashcard/legacy_compat.go 的 LegacyQuickCards、query_sql.go 的 reviewSetCardPageWithEligible 同一个判法）：
 *  官方界面「从卡包移除」写的不是删掉加入记录，是另写一条 mode:"exclude"（app/src/card/flashcardV2.ts 的 removeMembership），
 *  所以同一个集上 exclude 压过 include；只有 exclude 的卡不算在这个集里。
 *  带查询条件的复习集成员是按条件现算的，不在成员表里，这里数不到。 */
export function decksOfCards(members: V2Membership[]): Map<string, string[]> {
  const included = new Map<string, Set<string>>();
  const excluded = new Map<string, Set<string>>();
  const add = (into: Map<string, Set<string>>, cardID: string, setID: string) => {
    let set = into.get(cardID);
    if (!set) into.set(cardID, set = new Set());
    set.add(setID);
  };
  for (const m of members) {
    const cardID = String(m?.cardID ?? "");
    const setID = String(m?.reviewSetID ?? "");
    if (!cardID || !setID) continue;
    add(m?.mode === "exclude" ? excluded : included, cardID, setID);
  }
  const decksOfCard = new Map<string, string[]>();
  for (const [cardID, sets] of included) {
    const kept = [...sets].filter(setID => !excluded.get(cardID)?.has(setID));
    if (kept.length) decksOfCard.set(cardID, kept);
  }
  return decksOfCard;
}

/** 新机制下的闪卡聚合纯函数（单测靶）：接口回包的卡 + 复习集名单 + 每张卡在哪些复习集里（decksOfCards 归并好的）+ 归书映射
 *  + 文档名行 → 跟 aggregateFlashcards 同形的结果。total 按张计（一块能出几张卡，挖空分组各一张）；
 *  byDeck 一卡在几个复习集就各计 1；byDoc 按宿主文档（回包的 sourceRootID，不用再查块表换 root_id）。
 *  块已删的卡（回包 sourceAvailable 为 false）只数进 staleAttrRows，不进 byDeck、byDoc、byBook、noSet——
 *  跟 aggregateFlashcards 同一个口径（残留属性不代表在世卡，卡组面与文档面同口径排除）；total 仍是接口给的全库卡数，含它们 */
export function aggregateV2Flashcards(
  cards: V2CardRow[],
  total: number,
  reviewSets: V2ReviewSet[],
  decksOfCard: Map<string, string[]>,
  bookOfDoc: Map<string, string>,
  titleRows: { id: string; content: string; hpath: string }[],
) {
  const titleOf = new Map(titleRows.map(r => [r.id, String(r.content ?? "")]));
  const hpathOf = new Map(titleRows.map(r => [r.id, String(r.hpath ?? "")]));
  const nameOf = new Map(reviewSets.map(s => [s.entityID, s]));
  const builtin = new Set(
    reviewSets.filter(s => s.legacyDeckID === QUICK_DECK_ID).map(s => s.entityID),
  );
  if (!builtin.size) builtin.add(BUILTIN_REVIEW_SET_ID);
  const docCount = new Map<string, number>();
  const deckAgg = new Map<string, number>();
  const staleAttrRows = cards.filter(c => c.sourceAvailable === false).length;
  const alive = cards.filter(c => c.sourceAvailable !== false);
  let noSet = 0;
  for (const c of alive) {
    const root = String(c.sourceRootID ?? "");
    if (root) docCount.set(root, (docCount.get(root) ?? 0) + 1);
    const cardID = String(c.card?.id ?? "");
    const decks = cardID ? (decksOfCard.get(cardID) ?? []).filter(d => d) : [];
    if (!decks.length) noSet += 1;
    for (const d of new Set(decks)) deckAgg.set(d, (deckAgg.get(d) ?? 0) + 1);
  }
  const bookAgg = new Map<string, { cards: number; docs: number }>();
  for (const [doc, n] of docCount) {
    const book = bookOfDoc.get(doc);
    if (!book) continue;
    const agg = bookAgg.get(book) ?? { cards: 0, docs: 0 };
    agg.cards += n;
    agg.docs += 1;
    bookAgg.set(book, agg);
  }
  return {
    total: total || cards.length,
    staleAttrRows,
    docCount: docCount.size,
    byDeck: [...deckAgg.entries()]
      .map(([deckID, cards]) => ({
        deckID,
        name: nameOf.get(deckID)?.name ?? "",
        cards,
        quick: builtin.has(deckID),
      }))
      .sort((a, b) => b.cards - a.cards),
    byDoc: [...docCount.entries()]
      .map(([docID, cards]) => ({ docID, title: titleOf.get(docID) ?? "", hpath: hpathOf.get(docID) ?? "", cards }))
      .sort((a, b) => b.cards - a.cards)
      .slice(0, BYDOC_CAP),
    byBook: [...bookAgg.entries()]
      .map(([bookID, agg]) => ({ bookID, bookTitle: titleOf.get(bookID) ?? "", cards: agg.cards, docs: agg.docs }))
      .sort((a, b) => b.cards - a.cards),
    noSet,
  };
}

/** 探一次迁移状态：Active 才走新接口。探不通（3.8 及更早没有这个接口、网络错、回包坏）或别的状态都回 false
 *  ——这是「进不进新路」的门口，还不算在新路上，失败就走老路；进了新路以后的请求失败照旧抛，不退回老路 */
async function isFlashV2Active(env: ToolEnv): Promise<boolean> {
  try {
    const data = await env.postApi(V2_STATUS_URL, {});
    return data?.state === "Active";
  } catch {
    return false;
  }
}

/** 全库的卡一趟趟拉齐（三开关都带）。不传 limit 内核一次取到一百万张，正常一趟就完；条数不到 total 就按 offset 接着拉 */
async function fetchV2Cards(env: ToolEnv): Promise<{ cards: V2CardRow[]; total: number }> {
  const cards: V2CardRow[] = [];
  let total = 0;
  for (let offset = 0; ; offset = cards.length) {
    const options = { ...V2_SWITCHES, includeTotal: true, now: Date.now(), ...(offset > 0 ? { offset } : {}) };
    const data = await env.postApi(V2_QUERY_URL, { options });
    const page: V2CardRow[] = Array.isArray(data?.cards) ? data.cards : [];
    cards.push(...page);
    total = typeof data?.total === "number" ? data.total : cards.length;
    if (cards.length >= total || page.length === 0) break;
  }
  return { cards, total };
}

/** 一种实体的全部现行记录，按 total 翻页。回空页就停，不死循环 */
async function listV2Entities(env: ToolEnv, entityType: string): Promise<any[]> {
  const ret: any[] = [];
  let total = Number.POSITIVE_INFINITY;
  for (let offset = 0; ret.length < total; offset += V2_LIST_PAGE) {
    const data = await env.postApi(V2_LIST_URL, { entityType, options: { limit: V2_LIST_PAGE, offset } });
    const page: any[] = Array.isArray(data?.entities) ? data.entities : [];
    if (typeof data?.total === "number") total = data.total;
    ret.push(...page);
    if (page.length === 0) break;
  }
  return ret;
}

/** 归书映射（渐进摘抄文档 ctime → 渐进书）：两套机制下都靠块属性，一样查 */
async function bookOfDocMap(env: ToolEnv): Promise<Map<string, string>> {
  const ctimeRows = await env.sql<{ block_id: string; value: string }>(
    `select block_id, value from attributes where name='${PDIGEST_CTIME}' limit 10000000`);
  const bookOfDoc = new Map<string, string>();
  for (const r of ctimeRows ?? []) {
    if (!r.value?.includes("#")) continue;
    const book = parseBookIDFromCtime(r.value);
    if (book) bookOfDoc.set(r.block_id, book);
  }
  return bookOfDoc;
}

/** 文档名一批拉：这些文档 ∪ 有卡摘抄文档归到的渐进书 */
async function titleRowsOf(env: ToolEnv, docIds: string[], bookOfDoc: Map<string, string>) {
  const bookIds = [...new Set(docIds.map(d => bookOfDoc.get(d)).filter(Boolean) as string[])];
  const titleIds = [...new Set([...docIds, ...bookIds])];
  const tList = titleIds.length ? titleIds.map(i => `'${i}'`).join(",") : "''";
  return env.sql<{ id: string; content: string; hpath: string }>(
    `select id, content, hpath from blocks where type='d' and id in (${tList}) limit 10000000`) ?? [];
}

/** 旧机制那一路的说明（原文不动：3.8 及更早拿到的就是它） */
const FLASHCARDS_HINT = [
  "total=全库卡块数（番茄制卡+用户自建卡组都算）；byDeck=按卡组计数（quick=true=思源快制卡组，",
  "番茄制卡默认落此；卡组名在内核 riff 库不在 SQL 面，故不报名）；byDoc=按宿主文档计数 top 50",
  "（docCount=持卡文档总数，hpath=笔记本内路径）；byBook=渐进摘抄文档归书统计",
  "（cards=该书制卡数/docs=持卡摘抄文档数，bookTitle 空=书已删）；staleAttrRows=块已删的残留属性行。",
].join("");

/** 新机制那一路的说明：字段跟旧机制同形，口径写清楚 */
const FLASHCARDS_HINT_V2 = [
  "source=flashcard-v2（思源 3.9.0 新机制的数）；total=全库卡数（按张计：一个块能出几张卡，分组挖空各算一张；",
  "含块已删的卡）；",
  "byDeck=按复习集计数（新机制下卡包叫复习集；一卡在几个复习集就各计 1；官方界面「从卡包移除」的卡不算；",
  "带查询条件的复习集成员不在成员表里，数不到；quick=true=内置复习集，",
  "番茄制卡和思源快制卡默认落此；name=复习集名）；noSet=不在任何复习集里的卡数；",
  "byDoc=按宿主文档计数 top 50（docCount=持卡文档总数，hpath=笔记本内路径）；",
  "byBook=渐进摘抄文档归书统计（cards=该书制卡数/docs=持卡摘抄文档数，bookTitle 空=书已删）；",
  "staleAttrRows=块已删的卡数（只在这里数，不进 byDeck/noSet/byDoc/byBook；total 减去它才是在世的卡数）。",
].join("");

/** 旧机制的路（3.8 及更早、以及 3.9.0 上迁移状态不是 Active 的时候）：照块属性统计，原代码原样 */
async function getFlashcardsLegacy(env: ToolEnv) {
  const [deckRows, ctimeRows] = await Promise.all([
    env.sql<{ block_id: string; value: string }>(
      `select block_id, value from attributes where name='${RIFF_DECKS_ATTR}' limit 10000000`),
    env.sql<{ block_id: string; value: string }>(
      `select block_id, value from attributes where name='${PDIGEST_CTIME}' limit 10000000`),
  ]);
  const cards = deckRows ?? [];
  const bookOfDoc = new Map<string, string>();
  for (const r of ctimeRows ?? []) {
    if (!r.value?.includes("#")) continue;
    const book = parseBookIDFromCtime(r.value);
    if (book) bookOfDoc.set(r.block_id, book);
  }
  if (!cards.length) {
    return successResponse({
      total: 0, staleAttrRows: 0, docCount: 0,
      byDeck: [], byDoc: [], byBook: [], hint: FLASHCARDS_HINT,
    });
  }
  const inList = cards.map(r => `'${r.block_id}'`).join(",");
  const rootRows = await env.sql<{ id: string; root_id: string }>(
    `select id, root_id from blocks where id in (${inList}) limit 10000000`) ?? [];
  // 文档名一批拉：宿主文档 ∪ 有卡摘抄文档归到的渐进书
  const docIds = [...new Set(rootRows.map(r => String(r.root_id ?? "")).filter(Boolean))];
  const bookIds = [...new Set(docIds.map(d => bookOfDoc.get(d)).filter(Boolean) as string[])];
  const titleIds = [...new Set([...docIds, ...bookIds])];
  const tList = titleIds.length ? titleIds.map(i => `'${i}'`).join(",") : "''";
  const titleRows = await env.sql<{ id: string; content: string; hpath: string }>(
    `select id, content, hpath from blocks where type='d' and id in (${tList}) limit 10000000`) ?? [];
  return successResponse({
    ...aggregateFlashcards(cards, rootRows, bookOfDoc, titleRows),
    hint: FLASHCARDS_HINT,
  });
}

/** 新机制的路（迁移状态 Active）：卡和归属都问新接口。进了这条路以后的请求失败照旧抛 */
async function getFlashcardsV2(env: ToolEnv) {
  const [fetched, reviewSetEntities, memberEntities, bookOfDoc] = await Promise.all([
    fetchV2Cards(env),
    listV2Entities(env, "reviewSet"),
    listV2Entities(env, "reviewSetMembership"),
    bookOfDocMap(env),
  ]);
  const reviewSets: V2ReviewSet[] = reviewSetEntities.map(e => ({
    entityID: String(e?.entityID ?? ""),
    name: e?.payload?.name,
    legacyDeckID: e?.payload?.legacyDeckID,
  })).filter(s => s.entityID);
  // 卡号 → 复习集号列表（listEntities 不按卡号筛，只能翻全量再挑）；exclude 的不算在内
  const decksOfCard = decksOfCards(memberEntities.map(e => e?.payload).filter(Boolean));
  const docIds = [...new Set(fetched.cards.map(c => String(c.sourceRootID ?? "")).filter(Boolean))];
  const titleRows = await titleRowsOf(env, docIds, bookOfDoc);
  return successResponse({
    ...aggregateV2Flashcards(fetched.cards, fetched.total, reviewSets, decksOfCard, bookOfDoc, titleRows),
    source: "flashcard-v2",
    hint: FLASHCARDS_HINT_V2,
  });
}

async function getFlashcards(env: ToolEnv) {
  return (await isFlashV2Active(env)) ? getFlashcardsV2(env) : getFlashcardsLegacy(env);
}

function dayKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function isValidDay(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s);
}

/** range 解析 → [start, end]（含两端，YYYY-MM-DD）；非法 null */
function parseRange(range: string, now: number): [string, string] | null {
  const today = dayKey(new Date(now));
  if (!range || range === "today") return [today, today];
  if (range === "week") return [dayKey(new Date(now - 6 * DAY_MS)), today];
  if (range === "month") return [dayKey(new Date(now - 29 * DAY_MS)), today];
  const m = range.match(/^(\d{4}-\d{2}-\d{2})\.\.(\d{4}-\d{2}-\d{2})$/);
  if (m) return [m[1], m[2]];
  if (isValidDay(range)) return [range, range];
  return null;
}

async function readStats(env: ToolEnv): Promise<Record<string, { pomo?: number; min?: number }>> {
  const d = await env.readPluginJson(STORAGE_TOMATO_STATS);
  return d && typeof d === "object" ? d : {};
}

async function getFocuses(env: ToolEnv, input: Record<string, any>) {
  const range = String(input.range ?? "today");
  const [start, end] = parseRange(range, Date.now()) ?? [null, null];
  if (!start) {
    return errorResponse(`range 非法：${range}（用 'today'/'week'/'month'/'YYYY-MM-DD'/'YYYY-MM-DD..YYYY-MM-DD'）`);
  }
  const stats = await readStats(env);
  // YYYY-MM-DD 字典序=时间序，直接窗口过滤（稀疏 map：无记录日不占位）
  const days = Object.keys(stats).filter(k => k >= start && k <= end && isValidDay(k)).sort()
    .map(k => {
      const v = stats[k] ?? {};
      const pomo = Number(v.pomo), min = Number(v.min);
      return {
        date: k,
        pomo: Number.isFinite(pomo) && pomo > 0 ? Math.floor(pomo) : 0,
        min: Number.isFinite(min) && min > 0 ? Math.floor(min) : 0,
      };
    });
  const totals = {
    pomo: days.reduce((s, d) => s + d.pomo, 0),
    min: days.reduce((s, d) => s + d.min, 0),
    activeDays: days.filter(d => d.pomo > 0).length,
  };
  // 文档专注榜（累计值无日期维度，全库榜）
  const rows = await env.sql<{ block_id: string; value: string }>(
    `select block_id, value from attributes where name='${FOCUS_ATTR}' limit 10000000`) ?? [];
  const ids = rows.map(r => r.block_id);
  const inList = ids.length ? ids.map(i => `'${i}'`).join(",") : "''";
  const docRows = await env.sql<{ id: string; content: string }>(
    `select id, content from blocks where type='d' and id in (${inList}) limit 10000000`) ?? [];
  const titleOf = new Map(docRows.map(r => [r.id, String(r.content ?? "")]));
  const docs = rows
    .map(r => {
      const n = Number(r.value);
      return {
        docID: r.block_id,
        title: titleOf.get(r.block_id) ?? "",
        focusMinutes: Number.isFinite(n) && n > 0 ? Math.floor(n) : 0,
      };
    })
    .filter(d => d.focusMinutes > 0)
    .sort((a, b) => b.focusMinutes - a.focusMinutes)
    .slice(0, 20);
  return successResponse({
    range: `${start}..${end}`,
    days, totals, docs,
    hint: "days/totals=按日聚合（只记自然到点完成的番茄段，跳过/中止不计；pomo=番茄数 min=分钟数）；docs=绑定文档累计专注榜（全库累计无日期维度，top 20）",
  });
}

const pomodoroDescription = [
    "番茄工具箱（番茄钟+闪卡）的时间轴查询通道（一期实验，只读免费）。",
    "get_focuses(range)=专注记录：过去一段时间的番茄统计（按日番茄数/分钟数+汇总）+",
    "绑定文档累计专注榜。range 支持 'today'/'week'/'month'/单日/起止区间。",
    "get_flashcards()=闪卡归属统计：全库卡数+按卡组/宿主文档计数+渐进书归书聚合",
    "（思源 3.9.0 新机制下按张计、卡组按复习集算；旧机制下按卡块计。到期数属内核调度库，不在这里报）。",
    "与 progressive 工具互补：本工具看过去（专注了多久/制了多少卡），progressive 看现在与未来（复习与排期）。",
].join("");

export function createPomodoroTool(env: ToolEnv): ToolDefinition {
    return {
        name: "pomodoro",
        config: objectSchema(pomodoroDescription, {
            action: {
                type: "string",
                enum: ["get_focuses", "get_flashcards", "echo"],
                description: "get_focuses=专注统计+文档专注榜；get_flashcards=闪卡归属统计；echo=通道自检",
            },
            range: {
                type: "string",
                description: "get_focuses 用：'today'（默认）/'week'（近 7 天）/'month'（近 30 天）/'YYYY-MM-DD'/'YYYY-MM-DD..YYYY-MM-DD'",
            },
            message: {
                type: "string",
                description: "echo 用：回显文本，可省略",
            },
        }, ["action"]),
        handler: wrapHandler(async input => {
            switch (String(input.action ?? "")) {
                case "echo":
                    return successResponse({ echo: typeof input.message === "string" ? input.message : "pong", plugin: "sy-tomato-plugin" });
                case "get_focuses": return await getFocuses(env, input);
                case "get_flashcards": return await getFlashcards(env);
                default:
                    return errorResponse(`未知 action：${input.action}（可用：get_focuses/get_flashcards/echo）`);
            }
        }),
    };
}
