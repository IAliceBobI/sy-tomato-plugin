// 闪卡接口层：思源 3.9.0 新机制下跟闪卡打交道的请求都从这里走（全走 /api/flashcard/*）。番茄、渐进两个插件
// 共用（渐进照老样子用相对路径引）。设计稿=01 的 2.2、2.3，03 修订 2-1 到 2-7。
//
// 只在 v2-active 下工作：别的模式下被调到一律抛 Error("flashApi 只能在 v2-active 下调用")，不静默回空结果——
// 静默回空会被调用方当成「没有卡」，错了也看不出来（01 的 1.6）。所以调用处一律写 withV2(() => 新路, () => 老路)；
// 看 DOM 走路的函数、事件监听里不许裸调，调之前先判模式（01 的 0 节规矩 5）。3.8 及更早一行行为不变：那边的
// 老代码原样留着，一步都不经过这里。
//
// 失败怎么交出去（01 的 1.5「新路抛错原样往外抛」），分四档：
//  · 查卡、计数、manageCards / setDueCards / removeCards / unmakeByBlocks：传不出去、内核回 code≠0 都抛错
//    （传输层的错是 EndpointTransportError，原样抛），抛错时什么都没改成；
//  · setDueByBlocks、setDueByBlocksSpread：换卡号那一步照旧抛，改期那一步报错不抛，记在返回值的 failed 里、ok 为 false；
//    到期时间不合法的块也进 failed，不发请求、记一条日志；
//  · addCards 不抛，做不成的块放进 failed、原因写进 reason（03 修订 2-2）；
//  · reviewHardThenSetDue：评分被内核拒是回 {reviewed:false, reason: 内核原话}。
// v2Call 自己：内核回 code≠0 不抛，回包原样交出（调用方自己看 code、msg），传不出去照旧抛。
//
// ⚠文件顶层不碰 window、document：番茄的契约测试跑在 node 里，顶层一碰就炸（要用的地方放到函数体里）。
// ⚠收数组参数的函数，空数组直接返回、不发请求（01 的 0 节规矩 3）：in 查询传空数组内核报错；这版内核上
//   /api/riff/removeRiffCards 传空数组等于全删旧卡包的卡。
import { siyuan } from "./siyuanApi";
import { NewNodeID } from "./globals";
import { debugLog } from "./logUtils";
import { BUILTIN_DECK_ID, CARD_PRIORITY } from "./gconst";
import { timeUtil } from "./timeUtil";
import { isValidNumber } from "./miscUtils";
import { isV2Active, noteWriteRejected } from "./flashMode";
import { syncCardMark } from "./flashCardMarkDom";

const QUERY_URL = "/api/flashcard/queryCards";
const MANAGE_URL = "/api/flashcard/manageCards";
const CREATE_URL = "/api/flashcard/createQuickSources";
const MEMBERS_URL = "/api/flashcard/setReviewSetMemberships";
const REVIEW_URL = "/api/flashcard/reviewCard";
const LIST_URL = "/api/flashcard/listEntities";
const MODE_ERROR = "flashApi 只能在 v2-active 下调用";
/** 内置复习集的实体号：按卡包号算出来的固定值（kernel/flashcard/legacy_compat.go 的 LegacyReviewSetID），listEntities 翻不到时兜底用 */
const BUILTIN_REVIEW_SET_ID = "8d2d2681-30aa-53af-95ed-d8477fcd2d9c";

/** 统一出来的卡对象：新接口回包拍平，调用方不用管嵌套 */
export interface FlashCard {
    cardID: string;      // 回包 card.id
    sourceID: string;    // 回包 card.sourceID
    blockID: string;     // 回包 sourceBlockID（卡源的主引用块；文档卡=文档块 ID）
    rootID: string;      // 回包 sourceRootID
    path: string;        // 回包 sourcePath，形如 "/20261211231233-xkmjtkv.sy"
    notebookID: string;  // 回包 sourceNotebookID
    state: "new" | "learning" | "review" | "relearning";   // 实测就这四种
    due: number;         // 毫秒时间戳
    lastReview: number;  // 毫秒；没评过分回包里没这个字段，这里是 0
    reps: number;
    lapses: number;
    suspended: boolean;
    buriedUntil: number; // 0 = 没搁置
    priority: string;    // effectivePriority：unset / exam / learning / retaining / paused
}

/** /api/flashcard/queryCards 回包里的一条，只列这里用到的键。都是 omitempty：没评过分没有 lastReview、没搁置没有 buriedUntil */
export interface V2CardRaw {
    card?: { id?: string; sourceID?: string; generationStatus?: string };
    reviewState?: { cardID?: string; state?: string; due?: number; lastReview?: number; reps?: number; lapses?: number; suspended?: boolean; buriedUntil?: number };
    sourceStatus?: string;
    effectivePriority?: string;
    sourceNotebookID?: string;
    sourceRootID?: string;
    sourcePath?: string;
    sourceAvailable?: boolean;
    sourceBlockID?: string;
}

/** 查询表达式（kernel/flashcard/query.go）：布尔节点（and / or / not，children 里是子表达式）或字段谓词（predicate） */
export interface FlashQuery {
    operator: "and" | "or" | "not" | "predicate";
    children?: FlashQuery[];
    field?: string;
    comparator?: string;
    value?: unknown;
}

export interface QueryOptions {
    now?: number;
    includeSuspended?: boolean;
    includeBuried?: boolean;
    includePaused?: boolean;
    includeInactive?: boolean;
    includeTotal?: boolean;
}

/** 到期查询的范围：这一篇加子孙文档（对齐老的 getTreeRiffDueCards） */
export interface DueScope {
    docID: string;
}

/** 写接口的回包：ok 就是内核回的 code 是 0 */
export interface OpResult {
    ok: boolean;
    code: number;
    msg: string;
    data?: any;
}

/** manageCards 能做的动作（kernel/flashcard/management.go）；remove、setDue 另有专门的函数 */
export type ManageAction = "suspend" | "resume" | "bury" | "unbury" | "reset" | "setDue" | "setFlag" | "setPreset" | "setPriority" | "editLater" | "remove";

export interface ManageExtra {
    changedAt?: number;
    due?: number;
    buriedUntil?: number;
    reason?: string;
    priority?: string;
}

/** 加卡前查出来的卡（preAddCheck 用）。后三个是回包原样 */
export interface CardRef {
    blockID: string;
    cardID: string;
    sourceID: string;
    cardStatus: string;       // card.generationStatus：active / deleted / disabledByTemplate / orphaned
    sourceStatus: string;     // sourceStatus：active / orphaned / deleted
    sourceAvailable: boolean; // sourceAvailable：块现在在不在
}

export interface PreAddCheck {
    fresh: string[];          // 块上查不到任何卡记录
    active: CardRef[];        // 块上已经有活卡（谁制的都算）
    removed: CardRef[];       // 卡被摘过、移除过，卡源还在、块还在
    deletedSource: CardRef[]; // 其余：卡源没了，或者块不在了
}

export interface AddCardsResult {
    added: string[];    // 真做成卡的块
    adopted: string[];  // 块上本来有卡、这次补了成员关系的块
    failed: string[];   // 这次没做成的块
    reason?: string;    // 内核原话或错误原文；好几种原因时用「；」连起来
}

export interface SetDueByBlocksResult {
    ok: boolean;
    changed: string[];  // 改到的块
    noCard: string[];   // 块上没卡（只清标记用）
    skipped: string[];  // 块上有卡但暂停、搁置中，这次没改
    failed: string[];   // 改期请求报错的组里的块；到期时间不合法的块也进 failed（不发请求、记一条日志）
}

/** 「三开关」全开：认「这块是不是卡」、算文档总卡数、编号、改优先级、找回来被番茄推迟过的卡，查卡都要带。
 *  不带的话默认口径不回已删的、卡源没了的、暂停的、搁置中的卡（kernel/flashcard/query_sql.go），升级前旧接口的列表里这些都在 */
export const THREE_SWITCHES_ON: QueryOptions = { includeSuspended: true, includeBuried: true, includePaused: true };

/** 每个对外函数的第一句：模式不对就抛，后面的请求一个都不发 */
async function assertV2Active(): Promise<void> {
    if (!(await isV2Active())) throw new Error(MODE_ERROR);
}

function errText(e: unknown): string {
    return e instanceof Error ? e.message : String(e);
}

/** 报错、日志里写「收到的是什么」。时间串单独提醒一句：老代码手里是 14 位本地时间串，要先换算成毫秒 */
function shown(value: unknown): string {
    if (typeof value === "string") return `字符串 "${value}"（14 位时间串要先经 ymdHmsToMs 换成毫秒）`;
    return `${typeof value} ${String(value)}`;
}

/** 到期时间必须是有限的毫秒数字。NaN、Infinity 发到请求体里都成了 null（JSON.stringify 的规矩），内核的 setDue 只拦负数、
 *  当 0 收下（kernel/flashcard/management.go:201-204，读源码）；传时间串内核回 code:-1。所以这三种都在发请求前拦住 */
function isDueMs(value: unknown): value is number {
    return Number.isFinite(value);
}

/** 内核回了 code≠0。message 是「地址 回 code=几：原话」；msg 单独存着内核原话（调用方接住以后要原话就读它） */
class KernelRejected extends Error {
    constructor(endpoint: string, public code: number, public msg: string) {
        super(`${endpoint} 回 code=${code}${msg ? `：${msg}` : ""}`);
        this.name = "KernelRejected";
    }
}

function kernelError(endpoint: string, resp: { code?: number; msg?: string }): KernelRejected {
    return new KernelRejected(endpoint, resp.code ?? -1, resp.msg ?? "");
}

/** 卡号、块号去重、丢掉空白串：内核的 in 查询要非空数组、manageCards 不收空串和重复的 */
function cleanIDs(ids?: readonly string[]): string[] {
    return [...new Set((ids ?? []).filter(id => typeof id === "string" && id !== ""))];
}

/** 最底下一层：发一个 /api/flashcard/* 请求。传输层出错（断网、404、回的不是 JSON）原样抛；内核回包原样交出，
 *  code≠0 不抛。写接口回门控报错（闪卡数据不在 Active 状态）时交给 noteWriteRejected 认——它只认那两句。
 *  传整个地址，比如 v2Call("/api/flashcard/getEntity", {...}) */
export async function v2Call(endpoint: string, body: Record<string, unknown>): Promise<{ code: number; msg: string; data?: any }> {
    await assertV2Active();
    return callV2(endpoint, body);
}

async function callV2(endpoint: string, body: Record<string, unknown>): Promise<{ code: number; msg: string; data?: any }> {
    const resp = await siyuan.callFull(endpoint, body);
    noteWriteRejected(resp);
    return resp as { code: number; msg: string; data?: any };
}

/** 查卡、读列表用：内核回 code≠0 就抛 */
export async function v2Data(endpoint: string, body: Record<string, unknown>): Promise<any> {
    const resp = await callV2(endpoint, body);
    if (resp.code !== 0) throw kernelError(endpoint, resp);
    return resp.data;
}

/** 加卡用：做不成也不抛，原因（内核原话或错误原文）放在 reason 里 */
async function tryV2(endpoint: string, body: Record<string, unknown>): Promise<{ ok: boolean; data?: any; reason?: string }> {
    try {
        const resp = await callV2(endpoint, body);
        return resp.code === 0 ? { ok: true, data: resp.data } : { ok: false, reason: resp.msg || `内核回 code=${resp.code}` };
    } catch (e) {
        return { ok: false, reason: errText(e) };
    }
}

// ==================== 纯函数 ====================

/** 新接口的一条回包拍平成 FlashCard。没评过分 lastReview 是 0、没搁置 buriedUntil 是 0 */
export function normalizeV2Card(raw: V2CardRaw): FlashCard {
    const rs = raw?.reviewState ?? {};
    return {
        cardID: raw?.card?.id ?? "",
        sourceID: raw?.card?.sourceID ?? "",
        blockID: raw?.sourceBlockID ?? "",
        rootID: raw?.sourceRootID ?? "",
        path: raw?.sourcePath ?? "",
        notebookID: raw?.sourceNotebookID ?? "",
        state: rs.state as FlashCard["state"] ?? "new",
        due: rs.due ?? 0,
        lastReview: rs.lastReview ?? 0,
        reps: rs.reps ?? 0,
        lapses: rs.lapses ?? 0,
        suspended: rs.suspended === true,
        buriedUntil: rs.buriedUntil ?? 0,
        priority: raw?.effectivePriority ?? "unset",
    };
}

/** 列表切块：默认 1000 个一块（in 查询内核上限 32750，留足余量） */
export function chunk(ids: string[], size = 1000): string[][] {
    const n = size > 0 ? Math.floor(size) : 1000;
    const ret: string[][] = [];
    for (let i = 0; i < ids.length; i += n) {
        ret.push(ids.slice(i, i + n));
    }
    return ret;
}

function duePredicate(nowMs: number): FlashQuery {
    return { operator: "predicate", field: "due", comparator: "lessOrEqual", value: nowMs };
}

/** 「没标稍后编辑」：用户在新界面标了「稍后编辑」的卡算到期，却不进会话、也不报错（假设 H6） */
function editLaterOffPredicate(): FlashQuery {
    return { operator: "predicate", field: "editLater", comparator: "equal", value: false };
}

/** 到期查询：「到期」和「没标稍后编辑」两个条件的 and */
export function buildDueQuery(nowMs: number): FlashQuery {
    return { operator: "and", children: [duePredicate(nowMs), editLaterOffPredicate()] };
}

/** 按块查卡（值是一批块号，非空数组，调用方自己保证） */
export function buildBlockQuery(ids: string[]): FlashQuery {
    return { operator: "predicate", field: "blockID", comparator: "in", value: ids };
}

/** 按文档查卡：只本篇按 rootID；含子孙文档按 path contains "/文档ID"（自定义过 ID 的文档可能互为前缀，值里必须写完整的文档 ID） */
export function buildDocQuery(docID: string, children: boolean): FlashQuery {
    return children
        ? { operator: "predicate", field: "path", comparator: "contains", value: `/${docID}` }
        : { operator: "predicate", field: "rootID", comparator: "in", value: [docID] };
}

/** 一块多卡只留最后一张，对齐老 getRestCards 的去重（cardUtils.ts:185-193） */
export function dedupeByBlock(cards: FlashCard[]): FlashCard[] {
    const byBlock = new Map<string, FlashCard>();
    for (const c of cards ?? []) {
        if (c?.blockID) byBlock.set(c.blockID, c);
    }
    return [...byBlock.values()];
}

/** 块的优先级：Number(ial["custom-card-priority"])，没属性或不是数都回 50（规则照 CardPriorityBox.ts:580-587） */
export function readCardPriority(ial: AttrType): number {
    if (!ial) return 50;
    const priority = Number(ial[CARD_PRIORITY]);
    return isValidNumber(priority) ? priority : 50;
}

/** 把 YYYYMMDDHHmmss 按本地时区解析成毫秒（新接口的 due 要毫秒；反过来用 timeUtil.getYYYYMMDDHHmmss(秒)） */
export function ymdHmsToMs(s: string): number {
    if (typeof s !== "string" || !/^\d{14}$/.test(s)) return NaN;
    return new Date(
        Number(s.slice(0, 4)), Number(s.slice(4, 6)) - 1, Number(s.slice(6, 8)),
        Number(s.slice(8, 10)), Number(s.slice(10, 12)), Number(s.slice(12, 14)),
    ).getTime();
}

// ==================== 查卡 ====================

/** 发一趟查卡。options.now 入口统一补（调用方没带就带当前毫秒）：内核拿它比搁置期限，不带就是 0，搁置过的卡
 *  默认口径永远查不到（01 的 2.3 第 1 条）。includeTotal 内核始终带着：拿 total 判断还有没有下一页 */
async function fetchCards(query: FlashQuery | null, opts: QueryOptions): Promise<{ items: V2CardRaw[]; total: number }> {
    const base = { ...opts, now: opts.now ?? Date.now(), includeTotal: true };
    const items: V2CardRaw[] = [];
    let total = 0;
    for (let offset = 0; ; offset = items.length) {
        const options = offset > 0 ? { ...base, offset } : base;
        // query 是 null 就整个不带 query 字段=全库（带一个只有 version 的空 query 内核报错）
        const data = await v2Data(QUERY_URL, query ? { query: { version: 1, root: query }, options } : { options });
        const page: V2CardRaw[] = Array.isArray(data?.cards) ? data.cards : [];
        items.push(...page);
        total = typeof data?.total === "number" ? data.total : items.length;
        // 保险：不传 limit 内核一次取到一百万张，正常一趟就完；条数不到 total 就按 offset 接着拉，回包是空的就停（不死循环）
        if (items.length >= total || page.length === 0) break;
    }
    return { items, total };
}

/** 按块取原始回包、按块归并（回包里的卡源状态、块在不在，拍平以后的 FlashCard 里没有） */
async function rawByBlocks(ids: string[], opts: QueryOptions): Promise<Map<string, V2CardRaw[]>> {
    const ret = new Map<string, V2CardRaw[]>();
    for (const part of chunk(ids)) {
        for (const raw of (await fetchCards(buildBlockQuery(part), opts)).items) {
            const blockID = raw?.sourceBlockID ?? "";
            const list = ret.get(blockID) ?? [];
            list.push(raw);
            ret.set(blockID, list);
        }
    }
    return ret;
}

/** 只要总数的那一趟：limit 1 让内核别把整份卡都回过来（总数不吃 limit）。顶栏角标每 20 秒问一次，不能拉整份 */
async function fetchTotal(query: FlashQuery, opts: QueryOptions): Promise<number> {
    const data = await v2Data(QUERY_URL, {
        query: { version: 1, root: query },
        options: { ...opts, now: opts.now ?? Date.now(), includeTotal: true, limit: 1 },
    });
    return typeof data?.total === "number" ? data.total : 0;
}

function dueQuery(scope?: DueScope): FlashQuery {
    if (!scope?.docID) return buildDueQuery(Date.now());
    // 有范围就是三个条件：[范围, 到期, 稍后编辑]
    return { operator: "and", children: [buildDocQuery(scope.docID, true), duePredicate(Date.now()), editLaterOffPredicate()] };
}

/** 按查询表达式取卡；query 传 null 是全库。opts.includeTotal 为真时 total 才有数 */
export async function queryCards(query: FlashQuery | null, opts?: QueryOptions): Promise<{ cards: FlashCard[]; total: number | null }> {
    await assertV2Active();
    const fetched = await fetchCards(query, opts ?? {});
    return { cards: fetched.items.map(normalizeV2Card), total: opts?.includeTotal ? fetched.total : null };
}

/** 按块取卡，按块归并。1000 个一块分批发；空数组直接回空 Map */
export async function queryCardsByBlocks(blockIDs: string[], opts?: QueryOptions): Promise<Map<string, FlashCard[]>> {
    await assertV2Active();
    const ids = cleanIDs(blockIDs);
    const ret = new Map<string, FlashCard[]>();
    if (!ids.length) return ret;
    for (const [blockID, list] of await rawByBlocks(ids, opts ?? {})) {
        ret.set(blockID, list.map(normalizeV2Card));
    }
    return ret;
}

/** 按文档 ID 取卡（夹和它的子孙文档要用 queryCardsByDoc(夹ID,{children:true})） */
export async function queryCardsByRoots(rootIDs: string[], opts?: QueryOptions): Promise<FlashCard[]> {
    await assertV2Active();
    const ids = cleanIDs(rootIDs);
    if (!ids.length) return [];
    const ret: FlashCard[] = [];
    for (const part of chunk(ids)) {
        const { items } = await fetchCards({ operator: "predicate", field: "rootID", comparator: "in", value: part }, opts ?? {});
        ret.push(...items.map(normalizeV2Card));
    }
    return ret;
}

/** 按文档取卡：只本篇，或者含子孙文档 */
export async function queryCardsByDoc(docID: string, opts?: { children?: boolean } & QueryOptions): Promise<FlashCard[]> {
    await assertV2Active();
    if (!docID) return [];
    const { children = false, ...queryOpts } = opts ?? {};
    const { items } = await fetchCards(buildDocQuery(docID, children), queryOpts);
    return items.map(normalizeV2Card);
}

/** 取到期卡：不带范围、不带三开关、不传 limit（默认口径本来就不含暂停、搁置、paused、已删的卡） */
export async function queryDueCards(scope?: DueScope): Promise<FlashCard[]> {
    await assertV2Active();
    const { items } = await fetchCards(dueQuery(scope), {});
    return items.map(normalizeV2Card);
}

/** 到期总数（顶栏角标；countDueCards({docID}) 是这一篇加子孙文档到几张） */
export async function countDueCards(scope?: DueScope): Promise<number> {
    await assertV2Active();
    return fetchTotal(dueQuery(scope), {});
}

/** 文档总卡数（标题栏）：含子文档、按张计，对齐升级前 getTreeRiffCards 的 total */
export async function countCardsByDoc(docID: string): Promise<number> {
    await assertV2Active();
    if (!docID) return 0;
    return fetchTotal(buildDocQuery(docID, true), THREE_SWITCHES_ON);
}

/** 这些块上的全部卡号（带三开关，去重） */
export async function cardIDsOfBlocks(blockIDs: string[]): Promise<string[]> {
    const cards = await queryCardsByBlocks(blockIDs, THREE_SWITCHES_ON);
    return [...new Set([...cards.values()].flat().map(c => c.cardID))];
}

/** 块上的最后一张卡（对齐老封装 reviewRiffCardByBlockID 的取法）；没卡回 null */
export async function lastCardOfBlock(blockID: string): Promise<FlashCard | null> {
    const cards = (await queryCardsByBlocks([blockID], THREE_SWITCHES_ON)).get(blockID) ?? [];
    return cards.length ? cards[cards.length - 1] : null;
}

/** 卡号 → 块号 */
export async function cardIDToBlockID(cardIDs: string[]): Promise<Map<string, string>> {
    await assertV2Active();
    const ret = new Map<string, string>();
    for (const part of chunk(cleanIDs(cardIDs))) {
        const { items } = await fetchCards({ operator: "predicate", field: "cardID", comparator: "in", value: part }, THREE_SWITCHES_ON);
        for (const raw of items) {
            ret.set(raw?.card?.id ?? "", raw?.sourceBlockID ?? "");
        }
    }
    return ret;
}

// ==================== 改到期、管卡 ====================

async function manageAll(cardIDs: string[], action: ManageAction, extra?: ManageExtra): Promise<OpResult> {
    let ret: OpResult = { ok: true, code: 0, msg: "" };
    for (const part of chunk(cleanIDs(cardIDs))) {
        const resp = await callV2(MANAGE_URL, {
            operationID: NewNodeID(), cardIDs: part, action, ...extra, changedAt: extra?.changedAt ?? Date.now(),
        });
        if (resp.code !== 0) throw kernelError(MANAGE_URL, resp);
        ret = { ok: true, code: 0, msg: resp.msg ?? "", data: resp.data };
    }
    return ret;
}

/** 管卡：suspend / resume / bury / unbury / setPriority / reset。bury 要带 buriedUntil（毫秒）和 reason:"user"。
 *  changedAt 这里总是带（漏了内核回 code:-1）。内核回 code≠0、传不出去都抛错；空数组回 {ok:true}、不发请求 */
export async function manageCards(cardIDs: string[], action: ManageAction, extra?: ManageExtra): Promise<OpResult> {
    await assertV2Active();
    const ids = cleanIDs(cardIDs);
    if (!ids.length) return { ok: true, code: 0, msg: "" };
    return manageAll(ids, action, extra);
}

/** 改到期。dueMs 必须是有限的毫秒数字（传字符串内核回 code:-1；NaN、Infinity 发请求前就拦住）。1000 一块顺序发，回最后一块的回包 */
export async function setDueCards(cardIDs: string[], dueMs: number): Promise<OpResult> {
    await assertV2Active();
    const ids = cleanIDs(cardIDs);
    if (!ids.length) return { ok: true, code: 0, msg: "" };
    if (!isDueMs(dueMs)) throw new Error(`setDueCards：到期时间要是毫秒数字，收到的是 ${shown(dueMs)}`);
    return manageAll(ids, "setDue", { due: dueMs });
}

/** 撤卡。暂停、搁置中的卡也撤得掉；空数组回 {ok:true}、不发请求 */
export async function removeCards(cardIDs: string[]): Promise<OpResult> {
    await assertV2Active();
    const ids = cleanIDs(cardIDs);
    if (!ids.length) return { ok: true, code: 0, msg: "" };
    return manageAll(ids, "remove");
}

/** 番茄「这块不要当卡了」：查卡号 → 非空才撤 → 撤成功才改页面标记（抛错时卡没撤、标记也没动）。
 *  不用 createQuickSources 的 toggle：传进去的块里混一个不是卡的，就会被做成卡 */
export async function unmakeByBlocks(blockIDs: string[]): Promise<{ removed: string[] }> {
    await assertV2Active();
    const ids = cleanIDs(blockIDs);
    if (!ids.length) return { removed: [] };
    const cards = await queryCardsByBlocks(ids, THREE_SWITCHES_ON);
    const cardIDs: string[] = [];
    const removed = new Set<string>();
    for (const [blockID, list] of cards) {
        for (const c of list) {
            cardIDs.push(c.cardID);
            removed.add(blockID);
        }
    }
    if (!cardIDs.length) return { removed: [] };
    await manageAll(cardIDs, "remove");
    syncCardMark(ids, false);
    return { removed: [...removed] };
}

function isHeldBack(card: FlashCard, now: number): boolean {
    return card.suspended || card.buriedUntil > now || card.priority === "paused";
}

/** 按块改到期（可以一块一个时间）。固定带三开关一次查全，再在本地滤：
 *  suspended、搁置期没过的、priority 是 "paused" 的卡，includePaused 不是 true 就拿掉，它们所在的块记进 skipped
 *  （块上有卡、这次没改）；滤完一块卡都不剩的从改期清单里拿掉。按 dueMs 分组，一组一次请求，组与组之间最多
 *  concurrency 个同时在途（默认 4）。换卡号那一步出错照旧抛；改期请求报错不抛，块记进 failed、ok 为 false。
 *  到期时间不合法的块也进 failed，不发请求、记一条日志 */
export async function setDueByBlocksSpread(items: { blockID: string, dueMs: number }[], opts?: { includePaused?: boolean, concurrency?: number }): Promise<SetDueByBlocksResult> {
    await assertV2Active();
    const result: SetDueByBlocksResult = { ok: true, changed: [], noCard: [], skipped: [], failed: [] };
    // 同一个块出现多次留最后一条
    const dueOf = new Map<string, number>();
    for (const item of items ?? []) {
        if (item?.blockID) dueOf.set(item.blockID, item.dueMs);
    }
    if (!dueOf.size) return result;
    const cards = await queryCardsByBlocks([...dueOf.keys()], THREE_SWITCHES_ON);
    const now = Date.now();
    const includePaused = opts?.includePaused === true;
    const groups = new Map<number, { dueMs: number; cardIDs: string[]; blockIDs: string[] }>();
    for (const [blockID, dueMs] of dueOf) {
        const list = cards.get(blockID) ?? [];
        if (!list.length) {
            result.noCard.push(blockID);
            continue;
        }
        const usable = includePaused ? list : list.filter(c => !isHeldBack(c, now));
        if (!usable.length) {
            result.skipped.push(blockID);
            continue;
        }
        if (!isDueMs(dueMs)) {
            // 静悄悄放进 failed 不行：后面排「为什么这块的到期没改」要查得到
            result.failed.push(blockID);
            debugLog("flashApi", `改到期没发出去：块 ${blockID} 的到期时间不是合法的毫秒数字，收到的是 ${shown(dueMs)}`, "flashapi");
            continue;
        }
        const group = groups.get(dueMs) ?? { dueMs, cardIDs: [], blockIDs: [] };
        group.cardIDs.push(...usable.map(c => c.cardID));
        group.blockIDs.push(blockID);
        groups.set(dueMs, group);
    }
    const queue = [...groups.values()];
    const concurrency = isValidNumber(opts?.concurrency) && opts.concurrency > 0 ? Math.floor(opts.concurrency) : 4;
    const sendNext = async () => {
        for (let group = queue.shift(); group; group = queue.shift()) {
            try {
                await manageAll(group.cardIDs, "setDue", { due: group.dueMs });
                result.changed.push(...group.blockIDs);
            } catch (e) {
                result.failed.push(...group.blockIDs);
                debugLog("flashApi", `改到期失败（${group.blockIDs.length} 块，到期 ${group.dueMs}）：${errText(e)}`, "flashapi");
            }
        }
    };
    await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, sendNext));
    result.ok = result.failed.length === 0;
    return result;
}

/** setDueByBlocksSpread 的「所有块同一个到期时间」版，头两步一样。返回值跟它同一种（多出来的 failed 平时是空的） */
export async function setDueByBlocks(blockIDs: string[], dueMs: number, opts?: { includePaused?: boolean }): Promise<SetDueByBlocksResult> {
    await assertV2Active();
    return setDueByBlocksSpread((blockIDs ?? []).map(blockID => ({ blockID, dueMs })), opts);
}

// ==================== 加卡前查卡、加卡 ====================

function cardRefOf(blockID: string, raw: V2CardRaw): CardRef {
    return {
        blockID,
        cardID: raw?.card?.id ?? "",
        sourceID: raw?.card?.sourceID ?? "",
        cardStatus: raw?.card?.generationStatus ?? "",
        sourceStatus: raw?.sourceStatus ?? "",
        sourceAvailable: raw?.sourceAvailable === true,
    };
}

function isLiveRaw(raw: V2CardRaw): boolean {
    return raw?.card?.generationStatus === "active" && raw?.sourceStatus === "active" && raw?.sourceAvailable === true;
}

/** 查一遍、分四类，顺带把 active 块上全部活卡的卡号带给 addCards 的 adopt 用 */
async function preAddCheckRaw(ids: string[]): Promise<{ pre: PreAddCheck; activeCards: string[] }> {
    const pre: PreAddCheck = { fresh: [], active: [], removed: [], deletedSource: [] };
    const activeCards: string[] = [];
    // 三开关 + includeInactive：要看见已删的卡、没了的卡源，才认得出被摘过的块和僵尸卡
    const byBlock = await rawByBlocks(ids, { ...THREE_SWITCHES_ON, includeInactive: true });
    for (const blockID of ids) {
        const list = byBlock.get(blockID) ?? [];
        if (!list.length) {
            pre.fresh.push(blockID);
            continue;
        }
        // 按块看，从上往下第一条命中的算数
        if (list.some(isLiveRaw)) {
            pre.active.push(cardRefOf(blockID, list.find(isLiveRaw)));
            activeCards.push(...list.filter(isLiveRaw).map(r => r.card.id));
            continue;
        }
        const removed = list.find(r => (r?.card?.generationStatus === "deleted" || r?.card?.generationStatus === "disabledByTemplate")
            && r?.sourceStatus === "active" && r?.sourceAvailable === true);
        if (removed) {
            pre.removed.push(cardRefOf(blockID, removed));
            continue;
        }
        // 其余全算 deletedSource：卡的 orphaned，或者卡源 deleted / orphaned，或者块不在了。每个卡源一条
        const seen = new Set<string>();
        for (const raw of list) {
            const sourceID = raw?.card?.sourceID ?? "";
            if (seen.has(sourceID)) continue;
            seen.add(sourceID);
            pre.deletedSource.push(cardRefOf(blockID, raw));
        }
    }
    return { pre, activeCards };
}

/** 加卡前查一遍，按块归成四类（判据见 01 的 2.3 第 5 条那张表）：
 *  fresh=查不到任何记录；active=块上已有活卡（谁制的都算）；removed=卡被摘过、移除过，卡源还在、块还在；
 *  deletedSource=卡源不在了或者块不在了。后三类都带 sourceID（manageSourceLifecycle 只收卡源号） */
export async function preAddCheck(blockIDs: string[]): Promise<PreAddCheck> {
    await assertV2Active();
    const ids = cleanIDs(blockIDs);
    if (!ids.length) return { fresh: [], active: [], removed: [], deletedSource: [] };
    return (await preAddCheckRaw(ids)).pre;
}

/** 列出一种实体的全部现行记录（不带已删的），按 total 翻页。不传 limit 内核只回 100 条、上限 1000（01 的 2.3 第 1 条） */
async function listEntities(entityType: string, pageSize = 1000): Promise<any[]> {
    const size = pageSize > 0 && pageSize <= 1000 ? Math.floor(pageSize) : 1000;
    const ret: any[] = [];
    let total = Number.POSITIVE_INFINITY;
    for (let offset = 0; ret.length < total; offset += size) {
        const data = await v2Data(LIST_URL, { entityType, options: { limit: size, offset } });
        const page: any[] = Array.isArray(data?.entities) ? data.entities : [];
        if (typeof data?.total === "number") total = data.total;
        ret.push(...page);
        // 内核给的比 total 少（中途有增减）：回空页就停，不死循环
        if (page.length === 0) break;
    }
    return ret;
}

/** 内置复习集（老接口那个内置卡包在新机制下的化身）。按 legacyDeckID 在 reviewSet 里翻；翻不到就用按卡包号算出来的固定值 */
export async function findBuiltinReviewSet(pageSize = 1000): Promise<{ id: string, legacyDeckID: string } | null> {
    await assertV2Active();
    const entities = await listEntities("reviewSet", pageSize);
    const hit = entities.find(e => e?.payload?.legacyDeckID === BUILTIN_DECK_ID);
    return { id: hit?.entityID ?? BUILTIN_REVIEW_SET_ID, legacyDeckID: BUILTIN_DECK_ID };
}

/** 卡 → 它在哪些复习集里。listEntities 不按卡号筛，只能翻全量再挑，所以空数组直接回空 Map、不发请求 */
export async function membershipsOf(cardIDs: string[], pageSize = 1000): Promise<Map<string, { reviewSetID: string, mode: string }[]>> {
    await assertV2Active();
    const ret = new Map<string, { reviewSetID: string, mode: string }[]>();
    const wanted = new Set(cleanIDs(cardIDs));
    if (!wanted.size) return ret;
    for (const e of await listEntities("reviewSetMembership", pageSize)) {
        const cardID = e?.payload?.cardID;
        if (!wanted.has(cardID)) continue;
        const list = ret.get(cardID) ?? [];
        list.push({ reviewSetID: e.payload.reviewSetID ?? "", mode: e.payload.mode ?? "" });
        ret.set(cardID, list);
    }
    return ret;
}

async function joinBuiltinReviewSet(cardIDs: string[]): Promise<{ ok: boolean; reason?: string }> {
    // 内置复习集翻不到（传不出去）也算入集这一步出错
    try {
        return await tryV2(MEMBERS_URL, {
            operationID: NewNodeID(), reviewSetID: (await findBuiltinReviewSet()).id, cardIDs, mode: "include", changedAt: Date.now(),
        });
    } catch (e) {
        return { ok: false, reason: errText(e) };
    }
}

/** 把块做成卡（⌘⇧1、⇧F8、阅读点、转引用那一类加卡）。不抛错：传不出去、内核回 code≠0、内核跳过了块、入集失败，
 *  都接住放进 failed 和 reason（对齐老封装 addRiffCards 内核拒绝只回 null）。模式不对时裸调照旧抛。
 *  第 3 步的入集不能省：createQuickSources 做的卡不在任何复习集里，旧接口看不见；进了内置复习集就和旧接口加的卡没区别。
 *  adopt 为 true 才给块上原有的活卡补成员关系（升级前 addRiffCards 对已经是卡的块也是把它收进内置卡包） */
export async function addCards(blockIDs: string[], opts?: { adopt?: boolean }): Promise<AddCardsResult> {
    await assertV2Active();
    const result: AddCardsResult = { added: [], adopted: [], failed: [] };
    const ids = cleanIDs(blockIDs);
    // 第 0 步：空数组直接回
    if (!ids.length) return result;
    const reasons = new Set<string>();
    const fail = (blocks: string[], reason: string) => {
        result.failed.push(...blocks);
        reasons.add(reason);
    };
    const finish = (): AddCardsResult => (reasons.size ? { ...result, reason: [...reasons].join("；") } : result);

    // 第 1 步：加卡前查一遍
    let pre: PreAddCheck;
    let activeCards: string[];
    try {
        ({ pre, activeCards } = await preAddCheckRaw(ids));
    } catch (e) {
        fail(ids, errText(e));
        return finish();
    }

    // 第 2 步：要做的是 fresh、removed、deletedSource 里的块；块已经不在了的先挑出去、不发
    // （内核的制卡接口是一个块不在就整批报错。只挑得出「有卡记录、块不在了」的；从来没有过卡的块号不存在时
    //   查卡不报错、回包里也没有它，会跟着发出去、整批被拒、全部进 failed——不另外加预查，刚建的块可能还没进索引）
    const toMake = [...new Set([...pre.fresh, ...pre.removed.map(r => r.blockID), ...pre.deletedSource.map(r => r.blockID)])];
    const gone = new Set(pre.deletedSource.filter(r => !r.sourceAvailable).map(r => r.blockID));
    if (gone.size) fail([...gone], "块不在了");
    const send = toMake.filter(id => !gone.has(id));

    // 第 2 到 4 步：制卡、入集、写页面标记。回 false = 这一路失败了、直接回（第 5 步也不做）
    const makeAndJoin = async (): Promise<boolean> => {
        // 不带 toggle（带了的话传进去的块里混一个不是卡的，就会被做成卡）。卡源被删过的块、被摘过的块都会被救活，卡号不变
        const created = await tryV2(CREATE_URL, { operationID: NewNodeID(), blockIDs: send, createdAt: Date.now() });
        if (!created.ok) {
            fail(send, created.reason ?? "");
            return false;
        }
        // 真做成的块 = 传进去的块里、做完以后有活卡源的那些（markedBlockIDs）；没进去的是被内核跳过的（比如空白块）
        const data = created.data ?? {};
        const marked = new Set(Array.isArray(data.markedBlockIDs) ? data.markedBlockIDs : []);
        const made = send.filter(id => marked.has(id));
        const skipped = send.filter(id => !marked.has(id));
        if (skipped.length) fail(skipped, "内核没把这个块做成卡");
        const cardIDs = cleanIDs(Array.isArray(data.cardIDs) ? data.cardIDs : []);

        // 第 3 步：进内置复习集
        if (cardIDs.length) {
            const joined = await joinBuiltinReviewSet(cardIDs);
            if (!joined.ok) {
                // 把刚做的卡撤回去，让这些块回到「被摘过」那一类，下回再加得回来
                try {
                    await manageAll(cardIDs, "remove");
                } catch (e) {
                    // 撤回也失败（多半是断网）：卡是活的、只是不在内置复习集里。不吞，两个错都记日志
                    debugLog("flashApi", `addCards 入集失败：${joined.reason}`, "flashapi");
                    debugLog("flashApi", `addCards 入集失败以后撤卡也失败：${errText(e)}（卡号 ${cardIDs.join(",")}）`, "flashapi");
                    syncCardMark(made, true);
                    result.added.push(...made);
                    fail(made, "入集失败且撤回也失败");
                    return false;
                }
                syncCardMark(made, false);
                fail(made, joined.reason ?? "");
                return false;
            }
        }

        // 第 4 步：只给真做成卡的块写页面标记
        syncCardMark(made, true);
        result.added.push(...made);
        return true;
    };
    // 要发的块是空的（入参本来全是 active 的块，或者全被挑出去了）就跳到第 5 步
    if (send.length && !(await makeAndJoin())) return finish();

    // 第 5 步：块上本来就有活卡的，adopt 为 true 才补成员关系（补不成不撤卡，卡本来就在）；页面标记不管 adopt 不 adopt 都补上
    const activeBlocks = pre.active.map(r => r.blockID);
    if (opts?.adopt && activeCards.length) {
        const joined = await joinBuiltinReviewSet(activeCards);
        if (joined.ok) result.adopted.push(...activeBlocks);
        else fail(activeBlocks, joined.reason ?? "");
    }
    syncCardMark(activeBlocks, true);
    return finish();
}

// ==================== 尾链：评 Hard 再把到期改到设点时刻 ====================

/** 先把到期改到 1 分钟前（否则新卡没到期评不了），评 Hard，再把到期改回 targetMs（毫秒）。
 *  targetMs 不是有限的毫秒数字：一步都不动就抛。不在最后一步才发现——那一步失败的话，卡停在「分评了、到期在一分钟前」
 *  的半截状态。评分被内核拒（今天的名额用完了是 flashcard scheduler preset daily limit has been reached）回
 *  reviewed:false 加原话；两次改到期出错照旧抛 */
export async function reviewHardThenSetDue(cardID: string, targetMs: number): Promise<{ reviewed: boolean; reason?: string }> {
    await assertV2Active();
    if (!isDueMs(targetMs)) throw new Error(`reviewHardThenSetDue：目标到期时间要是毫秒数字，收到的是 ${shown(targetMs)}`);
    await manageAll([cardID], "setDue", { due: Date.now() - 60000 });
    try {
        const resp = await callV2(REVIEW_URL, { operationID: NewNodeID(), cardID, rating: "hard", reviewedAt: Date.now(), reviewMode: "normal" });
        return resp.code === 0 ? { reviewed: true } : { reviewed: false, reason: resp.msg ?? "" };
    } finally {
        await manageAll([cardID], "setDue", { due: targetMs });
    }
}

// ==================== 有没有卡可复习 ====================

let emptyReviewDay = "";

function emptyReviewDayMarked(): string {
    // 有 window 只认 window 上那一笔（两个插件共用）；没有 window（node 环境的测试）才退回模块级变量
    const w = (globalThis as any).window;
    return w && typeof w === "object" ? w.__syFlashEmptyReviewDay ?? "" : emptyReviewDay;
}

/** 今天自动开出来的复习是空的（到期不少、可今天的额度用完了）就记一笔，换个日子之前不再开。不发请求、不抛。
 *  标记挂在 window 上（两个插件共用一份；插件重载会丢，最坏多开一个空页签） */
export function markEmptyReviewOpenedToday(): void {
    try {
        const day = timeUtil.kernelTimeNow().slice(0, 8);
        emptyReviewDay = day;
        const w = (globalThis as any).window;
        if (w && typeof w === "object") w.__syFlashEmptyReviewDay = day;
    } catch { /* 记不上就算了，最坏多开一个空页签 */ }
}

/** 这一轮出不出得了卡（有卡可复习自动后台开复习页签），三层：
 *  ① 老接口的到期数大于 0 → true（CardBox.ts:193-194 的原判断原样搬）；
 *  ② 不是 v2-active → false；今天已经开出来过空的 → false；
 *  ③ 新接口的到期总数大于 0 → true。不抛：老路的请求出错是被 siyuan.call 吞掉的，这里保持不抛 */
export async function hasReviewableCards(): Promise<boolean> {
    const cards = await siyuan.getRiffDueCards()
    const num = cards?.unreviewedCount || 0;
    if (num > 0) return true;
    if (!(await isV2Active())) return false;
    if (emptyReviewDayMarked() === timeUtil.kernelTimeNow().slice(0, 8)) return false;
    try {
        return (await countDueCards()) > 0;
    } catch (e) {
        debugLog("flashApi", `数到期卡失败，这轮当没有：${errText(e)}`, "flashapi");
        return false;
    }
}

// ==================== 查询结果给老代码吃 ====================

const LEGACY_STATE: Record<string, number> = { new: 0, learning: 1, review: 2, relearning: 3 };

/** 毫秒转 ISO 串，不是有效时间就给空串：不是有限的数字（NaN、Infinity）、不大于 0、超出 Date 能表示的范围的数。
 *  不能只用 isValidNumber：它放得过 Infinity，下一句 toISOString 会抛 RangeError（实测）；Date 认不了的数 getTime() 是 NaN */
function isoOf(ms: number): string {
    if (!isDueMs(ms) || ms <= 0) return "";
    const time = new Date(ms).getTime();
    return Number.isNaN(time) ? "" : new Date(time).toISOString();
}

async function attrsOf(blockIDs: string[]): Promise<{ [blockID: string]: AttrType }> {
    const ret: { [blockID: string]: AttrType } = {};
    for (const part of chunk(blockIDs, 500)) {
        const attrs = await siyuan.batchGetBlockAttrs(part);
        if (!attrs || typeof attrs !== "object") throw new Error("取块属性失败：/api/attr/batchGetBlockAttrs 没回属性表");
        Object.assign(ret, attrs);
    }
    return ret;
}

async function contentsOf(blockIDs: string[]): Promise<Map<string, { content: string, markdown: string }>> {
    const ret = new Map<string, { content: string, markdown: string }>();
    for (const part of chunk(blockIDs, 500)) {
        // 语句里必须写 limit：siyuan.sql 只发 stmt，内核对不带 limit 的语句按搜索设置的条数截断（这里默认 64）
        const stmt = `select id, content, markdown from blocks where id in (${part.map(id => `'${id.replace(/'/g, "''")}'`).join(", ")}) limit ${part.length}`;
        for (const row of (await siyuan.sql(stmt)) ?? []) {
            ret.set(row.id, { content: row.content ?? "", markdown: row.markdown ?? "" });
        }
    }
    return ret;
}

/** FlashCard 换成老代码认的 GetCardRetBlock。ial 来自 batchGetBlockAttrs；content、markdown 默认是空串、不发 SQL，
 *  withContent 为 true 才发（老代码里只有进「按文档改优先级」对话框的那两处要正文）。空数组回 []、不发请求 */
export async function toLegacyCards(cards: FlashCard[], opts?: { withContent?: boolean }): Promise<GetCardRetBlock[]> {
    if (!cards?.length) return [];
    const blockIDs = [...new Set(cards.map(c => c.blockID).filter(id => !!id))];
    const attrs = await attrsOf(blockIDs);
    const texts = opts?.withContent ? await contentsOf(blockIDs) : new Map<string, { content: string, markdown: string }>();
    return cards.map(c => {
        const text = texts.get(c.blockID);
        return {
            id: c.blockID,
            box: c.notebookID,
            path: c.path,
            rootID: c.rootID,
            ial: attrs[c.blockID] ?? { id: c.blockID },
            content: text?.content ?? "",
            markdown: text?.markdown ?? "",
            riffCardID: c.cardID,
            riffCard: {
                due: isoOf(c.due),
                reps: c.reps,
                lapses: c.lapses,
                lastReview: isoOf(c.lastReview),
                state: LEGACY_STATE[c.state] ?? 0,
            },
        } as unknown as GetCardRetBlock;
    });
}
