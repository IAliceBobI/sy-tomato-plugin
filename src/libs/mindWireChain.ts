// 思维导线「一个词可以挂多条线」的纯函数（设计 docs/superpowers/specs/2026-11-27-mindwire-chain-design.md
// 「一、架构」「二、数据」）。新记法：词上只留一个节点标记 [词](#tomato-mindnode-节点号)，一个词一个；
// 线记在文档根属性 custom-mindwire-chains，一条线一条记录 { nodes, relation, arrow }。
// 这里的函数都不查页面、不改页面：页面上的标记由调用方扫好传进来（扫法见 MindWire.ts 的 collectWordWires，
// 「是不是紧挨着」用本文件的 nodeFragmentsJoined），函数返回要写回的属性值或线模型。
// 旧线（#tomato-mindwire- 线号链接＋两个旧属性）的读取和配对仍在 mindWireData.ts；这里只在内存里把旧线
// 翻译成两个节点的线，和升级旧线时算出每一步要写什么。

import {
    ArrowValue, RELATION_COLOR, RelationKey, WORD_WIRE_HREF_PREFIX, WordWireItem, cleanupRelations, groupWordWires, makeWireId,
    parseArrows, parseRelations, presentWireIds, wireIdFromHref,
} from "./mindWireData";

export const NODE_HREF_PREFIX = "#tomato-mindnode-";
/** 线记录的属性名（全小写：内核写入即小写化，带大写的名字读回恒 miss） */
export const CHAINS_ATTR = "custom-mindwire-chains";

const ARROW_VALUES: ReadonlySet<string> = new Set<ArrowValue>(["off-fwd", "off-rev", "fwd", "rev"]);

/** href → 节点号：节点前缀命中剥前缀；旧线链接/批注/普通链接/空前缀一律 null */
export function nodeIdFromHref(href: string | null | undefined): string | null {
    if (!href?.startsWith(NODE_HREF_PREFIX)) return null;
    const id = href.slice(NODE_HREF_PREFIX.length);
    return id || null;
}

/** 节点号：mn + Date.now().toString(36) + 2 位随机 base36（线号同一套办法，前缀换成 mn）；now/rand 注入供测试 */
export function makeNodeId(now: number = Date.now(), rand: () => number = Math.random): string {
    return "mn" + makeWireId(now, rand).slice(2);
}

/** 一条线记录清洗后的样子：节点号不重复、关系和箭头都是认识的值 */
export interface ChainRecord {
    nodes: string[];
    relation: RelationKey;
    arrow: ArrowValue;
    /** 「升完了」的记号（设计「六、出错怎么办」第 4 条：撤销只撤正文）。这条线是旧线升上来的、六个步骤都做完了才写
     *  （markChainUpgraded）。带记号的线，同线号的旧链接又回到页面上，只可能是用户按 Ctrl+Z 撤了换标记（或者粘回了
     *  旧内容）——重画不再当成「升级做到一半」去自动接着做（halfUpgradedLegacy），清理也不截短它（cleanupChains）。
     *  只认 === true */
    upgraded?: true;
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
    !!v && typeof v === "object" && !Array.isArray(v);

/** 关系：六档之外（不认识 / 缺了 / 不是字符串）一律当「关联」 */
function relationOf(v: unknown): RelationKey {
    return typeof v === "string" && Object.hasOwn(RELATION_COLOR, v) ? v as RelationKey : "related";
}

/** 一条记录按「二、数据」第 6 条清洗：不是对象、缺 nodes、nodes 不是数组 → null（这一条不要） */
function sanitizeLine(v: unknown): ChainRecord | null {
    if (!isRecord(v) || !Array.isArray(v.nodes)) return null;
    const nodes: string[] = [];
    for (const n of v.nodes) if (typeof n === "string" && n && !nodes.includes(n)) nodes.push(n);
    const arrow = typeof v.arrow === "string" && ARROW_VALUES.has(v.arrow) ? v.arrow as ArrowValue : "off-fwd";
    const rec: ChainRecord = { nodes, relation: relationOf(v.relation), arrow };
    if (v.upgraded === true) rec.upgraded = true;
    return rec;
}

/** 新属性 JSON 容错解析（「二、数据」第 6 条）：坏 JSON/不是对象 → 整个当没有线；某一条坏了只丢那一条；
 *  关系不认识当「关联」、箭头不认识当没有箭头、同一个节点号出现两次只留第一个；不认识的字段读的时候忽略。
 *  只在读的时候这样处理，不改属性（改属性是下面各个写函数的事） */
export function parseChains(attr: string | null | undefined): Record<string, ChainRecord> {
    const raw = rawChains(attr);
    if (!raw) return {};
    // 就地改 JSON.parse 建的那个对象（和 cleanupRelations 同款）：它的 "__proto__" 之类也是普通自有键，
    // 往新对象上赋值反倒会改到原型
    for (const key of Object.keys(raw)) {
        const rec = sanitizeLine(raw[key]);
        if (rec) raw[key] = rec;
        else delete raw[key];
    }
    return raw as Record<string, ChainRecord>;
}

/** 写回用的原样解析：坏 JSON / 不是对象 → null（调用方决定是整份重来还是不动它） */
function rawChains(attr: string | null | undefined): Record<string, unknown> | null {
    if (!attr) return null;
    try {
        const v = JSON.parse(attr);
        return isRecord(v) ? v : null;
    } catch {
        return null;
    }
}

// ---------------------------------------------------------------------------
// 线记录的增删改：都返回要写回的新属性值，null＝没什么可写（调用方不发请求）。
// 口径和旧属性的写函数（mindWireData.ts writeArrowValue / cleanupRelations）一致：
//   · 只动这一条线：别的线（哪怕是手改坏的）原样留着；这条线上不认识的字段也留着（第②件「线上写字」
//     要往记录里加字段，老版本读的时候忽略、写的时候不能顺手抹掉）；
//   · 属性整个坏了（坏 JSON / 不是对象）：加线的整份重来，删改的不动它；
//   · 写函数是最后一道闸：选词判定（judgeSelection / checkChainEnd）已经拦过的，这里再拦一次。
// ---------------------------------------------------------------------------

/** 属性里一条线都不剩 → 空串（思源惯例空串=删属性） */
function serializeChains(raw: Record<string, unknown>): string {
    return Object.keys(raw).length ? JSON.stringify(raw) : "";
}

/** 新线第一步：写一条只有一个节点的线记录（关系「关联」、箭头关着顺着读）。
 *  线号已经在属性里（撞号）→ null：不覆盖那条线 */
export function newChain(attr: string | null | undefined, wireId: string, nodeId: string): string | null {
    if (!nodeId) return null;
    const raw = rawChains(attr) ?? {};
    if (Object.hasOwn(raw, wireId)) return null;
    raw[wireId] = { nodes: [nodeId], relation: "related", arrow: "off-fwd" };
    return JSON.stringify(raw);
}

/** 动一条线的节点列表：旧列表（清洗过的）→ 新列表；next 返回 null＝不写。
 *  这条线在属性里没有了（手删了 / 上一步没写成）时，按「新起一条线」写：关系「关联」、箭头关着 */
function writeNodes(
    attr: string | null | undefined, wireId: string, nodeId: string,
    next: (nodes: string[]) => string[] | null,
): string | null {
    if (!nodeId) return null;
    const raw = rawChains(attr) ?? {};
    const old = Object.hasOwn(raw, wireId) ? raw[wireId] : undefined;
    const nodes = next(sanitizeLine(old)?.nodes ?? []);
    if (!nodes) return null;
    raw[wireId] = isRecord(old) ? { ...old, nodes } : { nodes, relation: "related", arrow: "off-fwd" };
    return JSON.stringify(raw);
}

/** 第二步「连到」、小条「加到线尾」：节点接在线记录的最后。这个词已经在这条线上了 → null（一条线不绕成一个圈） */
export function appendChainNode(attr: string | null | undefined, wireId: string, nodeId: string): string | null {
    return writeNodes(attr, wireId, nodeId, (nodes) => (nodes.includes(nodeId) ? null : [...nodes, nodeId]));
}

/** 小条「加到线头」：节点排到最前。箭头的 fwd/rev 是「顺着／逆着词在线里的先后」，加到线头不改它的值 */
export function prependChainNode(attr: string | null | undefined, wireId: string, nodeId: string): string | null {
    return writeNodes(attr, wireId, nodeId, (nodes) => (nodes.includes(nodeId) ? null : [nodeId, ...nodes]));
}

/** 小条「插进这段中间」：k＝第几段（从 0 起），新词排在这段的第 k 个节点之后、第 k+1 个之前。
 *  线记录里有页面上找不到的节点时，调用方传这段靠前那一头在线记录里的位置——新词落在两头之间 */
export function insertChainNode(
    attr: string | null | undefined, wireId: string, nodeId: string, k: number,
): string | null {
    return writeNodes(attr, wireId, nodeId, (nodes) => {
        if (nodes.includes(nodeId) || !(Number.isInteger(k) && k >= 0 && k < nodes.length)) return null;
        return [...nodes.slice(0, k + 1), nodeId, ...nodes.slice(k + 1)];
    });
}

/** 给线加词的三种落点（设计「五、怎么连」第 3 条，小条上三个钮）。先后＝小条上从左到右的次序 */
export type AddWhere = "head" | "tail" | "mid";
export const ADD_WHERES: readonly AddWhere[] = ["head", "tail", "mid"];

/** 加在哪：where＝落点；seg＝「插进这段中间」时这段靠前那一头在线记录里是第几个节点（从 0 起），线头线尾不看 */
export interface AddSpot {
    where: AddWhere;
    seg: number;
}

export interface ChainPlacement {
    /** 要写回的新属性值 */
    chains: string;
    /** 写进去之后这条线的节点列表，照线记录里的先后（调用方拿它核读回来的属性、闪线上的词） */
    nodes: string[];
}

/** 小条的三个加词钮（设计「五、怎么连」第 3 条）：按落点把节点接进这条线——线头 → prependChainNode、
 *  线尾 → appendChainNode、第 seg 段中间 → insertChainNode(seg)。
 *  这条线不在属性里 / 属性整个坏了 → null，不替它新起一条：线记录没了就是这条线没了，新建一条只有新词的线等于
 *  凭空多出一条空线（三个线记录写函数对「线不在属性里」是当成新线重建的，两步流第二步要那样，加词不要）。
 *  这个词已经在这条线上了、段号对不上 → null（各个写函数自己拦） */
export function placeChainNode(
    attr: string | null | undefined, wireId: string, nodeId: string, spot: AddSpot,
): ChainPlacement | null {
    const raw = rawChains(attr);
    if (!raw || !Object.hasOwn(raw, wireId)) return null;
    const next = spot.where === "head" ? prependChainNode(attr, wireId, nodeId)
        : spot.where === "tail" ? appendChainNode(attr, wireId, nodeId)
            : insertChainNode(attr, wireId, nodeId, spot.seg);
    // 写回值里这条线的节点列表：从写函数给的值里读回来，不在这里再拼一遍（拼错了和真正写进去的对不上）
    const placed = next ? sanitizeLine(rawChains(next)?.[wireId])?.nodes : null;
    return next && placed ? { chains: next, nodes: placed } : null;
}

export interface ChainRemoval {
    /** 要写回的新属性值；""＝清空到零（删属性） */
    chains: string;
    /** 只属于这条线的节点（别的线都不经过它）：调用方去摘它们的节点标记 */
    exclusiveNodes: string[];
}

/** 小条「删除」：这条线的记录删掉，只属于它的节点交出去摘标记；同时属于别的线的节点不动。
 *  线不在属性里 / 属性整个坏了 → null */
export function removeChain(
    attr: string | null | undefined, wireId: string,
): ChainRemoval | null {
    const raw = rawChains(attr);
    if (!raw || !Object.hasOwn(raw, wireId)) return null;
    const line = sanitizeLine(raw[wireId]);
    delete raw[wireId];
    const others = new Set<string>();
    for (const v of Object.values(raw)) {
        const rec = sanitizeLine(v);
        if (rec) rec.nodes.forEach((n) => others.add(n));
    }
    return {
        chains: serializeChains(raw),
        exclusiveNodes: line ? line.nodes.filter((n) => !others.has(n)) : [],
    };
}

/** 小条改色：只动这条线的关系。关系不认识 / 线不在属性里 → null */
export function setChainRelation(
    attr: string | null | undefined, wireId: string, key: RelationKey,
): string | null {
    const raw = rawChains(attr);
    const old = raw && Object.hasOwn(raw, wireId) ? raw[wireId] : undefined;
    if (!raw || !isRecord(old) || !Object.hasOwn(RELATION_COLOR, key)) return null;
    raw[wireId] = { ...old, relation: key };
    return JSON.stringify(raw);
}

/** 小条「箭头」钮：开↔关，方向不动（toggleWireArrow 同款）。值不认识 → 当没有 → 开着顺着读（fwd）。
 *  线不在属性里 / 属性整个坏了 → null */
export function toggleChainArrow(attr: string | null | undefined, wireId: string): string | null {
    const raw = rawChains(attr);
    const old = raw && Object.hasOwn(raw, wireId) ? raw[wireId] : undefined;
    if (!raw || !isRecord(old)) return null;
    const cur = old.arrow;
    const on = cur === "fwd" || cur === "rev";
    const dir = cur === "rev" || cur === "off-rev" ? "rev" : "fwd";
    raw[wireId] = { ...old, arrow: `${on ? "off-" : ""}${dir}` };
    return JSON.stringify(raw);
}

/** 小条「调头」钮：只翻方向（fwd↔rev、off-fwd↔off-rev），开没开不动，词的先后不动（flipWireArrow 同款）。
 *  值不认识 → 当没有 → 关着逆着读（off-rev）。线不在属性里 / 属性整个坏了 → null */
export function flipChainArrow(attr: string | null | undefined, wireId: string): string | null {
    const raw = rawChains(attr);
    const old = raw && Object.hasOwn(raw, wireId) ? raw[wireId] : undefined;
    if (!raw || !isRecord(old)) return null;
    const cur = old.arrow;
    const on = cur === "fwd" || cur === "rev";
    const dir = cur === "rev" || cur === "off-rev" ? "rev" : "fwd";
    raw[wireId] = { ...old, arrow: `${on ? "" : "off-"}${dir === "rev" ? "fwd" : "rev"}` };
    return JSON.stringify(raw);
}

/** 升级第 6 步：给这条线记上「升完了」（ChainRecord.upgraded）。只加这一个字段，节点、关系、箭头、不认识的字段都原样
 *  留着（和上面几个写函数同一口径）。已经记上了、这条线不在属性里 / 记录坏了（nodes 不是数组，不算一条线）、属性整个
 *  坏了 → null（没什么可写） */
export function markChainUpgraded(attr: string | null | undefined, wireId: string): string | null {
    const raw = rawChains(attr);
    const old = raw && Object.hasOwn(raw, wireId) ? raw[wireId] : undefined;
    if (!raw || !isRecord(old) || !sanitizeLine(old) || old.upgraded === true) return null;
    raw[wireId] = { ...old, upgraded: true };
    return JSON.stringify(raw);
}

// ---------------------------------------------------------------------------
// 节点定位（设计「四、怎么画」第 2、3、4 条）。页面上的节点标记由调用方扫好传进来，这里只算数。
// ---------------------------------------------------------------------------

/** 一个元素里的文本节点，按文档顺序 */
function* textNodesOf(root: Node): Generator<Text> {
    for (let n = root.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3) yield n as Text;
        else yield* textNodesOf(n);
    }
}

const NODE_SPAN = `span[data-type~="a"][data-href^="${NODE_HREF_PREFIX}"]`;
const ZERO_WIDTH = /[\u200B\u2060\uFEFF]/g;
/** 「同一个块」的判定单位：带块号的块，外加表格格子（没打开内层编辑器的格子里内容不带块号，只按块号找会
 *  一路找到整张表）——mindWireData.ts 的 FRAGMENT_BLOCK 同款 */
const FRAGMENT_BLOCK = "[data-node-id], td, th";

/** 两个行内片段是不是紧挨着的共用判定：同一个块里，从前一片段的末尾到后一片段的开头之间没有真字（零宽字符
 *  不算、行内格式嵌套不算隔开）。hostOf＝一个文本节点算在哪个片段里（按前缀挑，还是带链接的都算） */
function fragmentsJoined(prev: Node, next: Node, hostOf: (node: Text) => Element | null | undefined): boolean {
    const block = prev.parentElement?.closest(FRAGMENT_BLOCK);
    if (!block || block !== next.parentElement?.closest(FRAGMENT_BLOCK)) return false;
    let started = false;
    for (const node of textNodesOf(block)) {
        const host = hostOf(node);
        if (host === next) return started;
        if (host === prev) started = true;
        else if (started && node.data.replace(ZERO_WIDTH, "")) return false;
    }
    return false;
}

/** 两个节点标记片段是不是紧挨着——同一个词被切开后的相邻两截（上色/加粗只覆盖了词的一部分）：
 *  wireFragmentsJoined 同一个判定（同块，从前一片段末尾到后一片段开头之间没有真字；零宽字符不算、行内格式
 *  嵌套不算隔开），只是认节点前缀。wireFragmentsJoined 的选择器写死了旧线的线号前缀，对节点标记恒返回 false
 *  （设计「动手前要知道的事实」第 7 条说新记法照旧走它，这一处和代码事实不符），所以扫节点标记时用这个。
 *  调用方扫页面时算好放进 joined；这里只读传进来的两个节点 */
export function nodeFragmentsJoined(prev: Node, next: Node): boolean {
    return fragmentsJoined(prev, next, (node) => node.parentElement?.closest(NODE_SPAN));
}

const LINK_SPAN = 'span[data-type~="a"][data-href]';

/** 任意两个带链接的行内片段是不是紧挨着，不挑前缀：升级旧线换到一半时，一个词的前几片已经换成了节点标记、
 *  后几片还挂着旧线号的链接（legacyUpgradePlan 的 tailOf 要认出来）。判定和上面两个是同一个——那两个各管各的
 *  前缀，这种「一半新一半旧」的两片谁也认不出谁 */
export function linkFragmentsJoined(prev: Node, next: Node): boolean {
    return fragmentsJoined(prev, next, (node) => node.parentElement?.closest(LINK_SPAN));
}

/** 节点号在页面上的一次出现＝一个词：没切开是一个片段；被上色/加粗切开是几个片段，共用一个节点号、算一个点。
 *  复制粘贴出来的副本带着同一个节点标记，是另一次出现 */
export interface NodeOccurrence<T> {
    nodeId: string;
    /** 这个词的全部片段，按文档顺序 */
    frags: T[];
}

export interface NodeMarks<T> {
    /** 每次出现，按文档顺序；下标就是文档位置的刻度（节点之间的距离按它算） */
    occs: NodeOccurrence<T>[];
    /** 节点号 → 出现位置（occs 的下标，升序） */
    at: Map<string, number[]>;
}

/** 调用方扫到的标记片段归类成节点出现：只认节点前缀（同一次扫描里的旧线链接、批注链接都跳过）；
 *  joined 的片段并进同一个节点号的上一次出现（同一个词被切开后的下一片）。
 *  items 按文档顺序，joined＝紧挨着同一个 href 的上一个片段，算法和 collectWordWires 给旧线算的一样 */
export function groupNodeMarks<T>(items: WordWireItem<T>[]): NodeMarks<T> {
    const occs: NodeOccurrence<T>[] = [];
    const lastOf = new Map<string, NodeOccurrence<T>>();
    for (const { href, end, joined } of items) {
        const nodeId = nodeIdFromHref(href);
        if (!nodeId) continue;
        const prev = joined ? lastOf.get(nodeId) : undefined;
        if (prev) prev.frags.push(end);
        else {
            const occ = { nodeId, frags: [end] };
            occs.push(occ);
            lastOf.set(nodeId, occ);
        }
    }
    const at = new Map<string, number[]>();
    occs.forEach((occ, i) => {
        const list = at.get(occ.nodeId);
        if (list) list.push(i);
        else at.set(occ.nodeId, [i]);
    });
    return { occs, at };
}

/** 线里一个节点定下来的位置。pos＝画线用的那个页面元素（这个词的某一片）；找不到 → pos 为 null、frags 为空 */
export interface ChainNode<T> {
    nodeId: string;
    pos: T | null;
    /** 这个词的全部片段（节点身上的圆点、淡背景、悬停点亮要整词一起） */
    frags: T[];
}

/** 线里每个节点定一个位置（「四、怎么画」第 2 条，算法是实现侧定的）：
 *   ① 对线里每一对相邻的节点，在它们各自的出现里找彼此距离最小的一对（距离按文档顺序算，一样近取靠前的）；
 *   ② 全线距离最小的那一对作为起点（一样近取文档顺序靠前的一对）；
 *   ③ 从这对往两头扩展：每个新节点取离已经选定的那个位置最近的出现（一样近取靠前的）；
 *   ④ 整个节点号在页面上一次都没出现 → 找不到。
 *  中间有找不到的节点时，「相邻」按页面上有的那些节点算（跳过找不到的），扩展时的参照也照此取最近的那个。
 *  线记录里重复的节点号只算第一个。返回的顺序＝线记录里的顺序 */
export function locateChain<T>(nodes: readonly string[], marks: NodeMarks<T>): ChainNode<T>[] {
    const ids: string[] = [];
    for (const n of nodes) if (n && !ids.includes(n)) ids.push(n);
    const at = ids.map((id) => marks.at.get(id) ?? []);
    /** 离 ref 最近的出现位置；一样近取靠前的（at 升序，只有严格更近才换） */
    const nearest = (ref: number, spots: number[]) => spots.reduce((best, p) => (Math.abs(p - ref) < Math.abs(best - ref) ? p : best));
    /** 两组出现位置里彼此距离最小的一对；一样近取靠前的（先排的先赢） */
    const closest = (a: number[], b: number[]): [number, number] => {
        let pair: [number, number] = [a[0], b[0]];
        for (const pa of a) {
            for (const pb of b) {
                if (Math.abs(pa - pb) < Math.abs(pair[0] - pair[1])) pair = [pa, pb];
            }
        }
        return pair;
    };
    /** 排名比大小（越小越靠前）：距离、靠前的那个位置、靠后的那个位置，逐位比 */
    const earlier = (x: readonly number[], y: readonly number[]) =>
        x[0] !== y[0] ? x[0] < y[0] : x[1] !== y[1] ? x[1] < y[1] : x[2] < y[2];
    const pick = ids.map(() => -1);
    const present = at.map((spots, i) => (spots.length ? i : -1)).filter((i) => i >= 0);
    if (present.length === 1) {
        const i = present[0];
        pick[i] = at[i][0];
    } else if (present.length > 1) {
        // ①② 找起点：页面上有的节点里，线里相邻的两个各算一对，取彼此距离最小的一对；
        //   一样近取靠前的一对（都一样时先算到的——线里靠前的那对——赢）
        let start = 0;
        let startPair: [number, number] = [0, 0];
        let bestRank: number[] = [Infinity, Infinity, Infinity];
        for (let k = 0; k + 1 < present.length; k++) {
            const pair = closest(at[present[k]], at[present[k + 1]]);
            const rank = [Math.abs(pair[0] - pair[1]), Math.min(pair[0], pair[1]), Math.max(pair[0], pair[1])];
            if (earlier(rank, bestRank)) [start, startPair, bestRank] = [k, pair, rank];
        }
        [pick[present[start]], pick[present[start + 1]]] = startPair;
        // ③ 往两头扩展：参照＝线里紧挨着的上一个已定位的节点
        for (let k = start + 2; k < present.length; k++) pick[present[k]] = nearest(pick[present[k - 1]], at[present[k]]);
        for (let k = start - 1; k >= 0; k--) pick[present[k]] = nearest(pick[present[k + 1]], at[present[k]]);
    }
    return ids.map((nodeId, i) => {
        const o = pick[i];
        if (o < 0) return { nodeId, pos: null, frags: [] };
        // 位置取离上一个节点最近的那一片（「四、怎么画」第 4 条）：上一个节点找不到就接着往前找，
        // 前面没有再往后找（线头看下一个）。这个节点在上一个节点的后面 → 第一片离它最近；在前面 → 末一片
        let ref = -1;
        for (let k = i - 1; k >= 0 && ref < 0; k--) ref = pick[k];
        for (let k = i + 1; k < ids.length && ref < 0; k++) ref = pick[k];
        const { frags } = marks.occs[o];
        return { nodeId, pos: ref >= 0 && o < ref ? frags[frags.length - 1] : frags[0], frags };
    });
}

export interface ChainSegment<T> {
    /** 这段两头在线记录里各是第几个节点（从 0 起）——小条「插进这段中间」要用 */
    i: number;
    j: number;
    from: ChainNode<T>;
    to: ChainNode<T>;
}

/** 线要画的段：相邻两个节点都找得到才画一段；有一个找不到那里就断开，不把两头的词接起来（「四、怎么画」第 3 条）。
 *  长文降级按段数算，也数这个 */
export function chainSegments<T>(nodes: readonly ChainNode<T>[]): ChainSegment<T>[] {
    const out: ChainSegment<T>[] = [];
    for (let i = 0; i + 1 < nodes.length; i++) {
        const from = nodes[i];
        const to = nodes[i + 1];
        if (from.pos != null && to.pos != null) out.push({ i, j: i + 1, from, to });
    }
    return out;
}

// ---------------------------------------------------------------------------
// 线模型（设计「一、架构」）：画线只认它。三个来源合成——新属性里的线记录、页面上的节点标记、
// 旧线（在内存里翻译成「只有两个节点」的线，数据还是旧记法）。
// ---------------------------------------------------------------------------

/** 一条线的模型：一串词的整体，一个颜色、一个箭头方向 */
export interface ChainModel<T> {
    wireId: string;
    nodes: ChainNode<T>[];
    relation: RelationKey;
    arrow: ArrowValue;
    /** 旧线：内存里翻译出来的，节点号是临时号，改它的颜色/箭头/删它都还走旧属性 */
    legacy: boolean;
}

/** 旧线在内存里翻译出来的节点用的临时号：带着线号和第几头；不写进正文，也不写进任何属性 */
export function legacyNodeId(wireId: string, end: number): string {
    return `legacy:${wireId}:${end}`;
}

/** 调用方扫好的一个标记片段：元素 + 是不是紧挨着同一个号的上一个片段（WordWireItem 去掉 href） */
export interface MarkFrag<T> {
    end: T;
    joined?: boolean;
}

/** 一串同一个号的片段按「紧挨着上一个」并成几组：一个词被切开后的几片在一组 */
function runsOf<T>(frags: readonly MarkFrag<T>[]): T[][] {
    const runs: T[][] = [];
    for (const { end, joined } of frags) {
        const last = runs[runs.length - 1];
        if (joined && last) last.push(end);
        else runs.push([end]);
    }
    return runs;
}

/** 旧线在页面上的端——groupWordWires 同款并法（「这条旧线现在画线用的两端」就是它的前两个端）：
 *  紧挨着的片段并成一个端；整条线的片段全都紧挨着时不并（分不清「一个词被切开、另一头已经没了」和
 *  「一条线的两头正好挨着」，后一种并完线就没了），每片各算一个端 */
function legacyEnds<T>(frags: readonly MarkFrag<T>[]): T[][] {
    const runs = runsOf(frags);
    return runs.length === 1 ? runs[0].map((end) => [end]) : runs;
}

export interface LegacyWires<T> {
    /** 页面上扫到的旧线链接片段（#tomato-mindwire- 前缀），按文档顺序，带 joined——同一次扫描里别的链接会被跳过 */
    items: WordWireItem<T>[];
    /** 两个旧属性解析后的结果：关系（parseRelations）、箭头（parseArrows） */
    relations: Record<string, string>;
    arrows: Record<string, ArrowValue>;
}

/** 旧线翻译成线模型（「二、数据」第 4 条）：成对的线两头各当一个节点（位置＝groupWordWires 配出的两端，
 *  改动前画的就是它们）；只有一端的旧线（孤儿）翻译成只有一个节点的线。关系色和箭头从旧属性抄，
 *  不认识的按读旧属性的规矩来（关系当「关联」、箭头当没有）。
 *  except＝不翻译的线号：新属性里已经有同线号的记录时，页面上又冒出来的旧链接是副本，不并进线里
 *  （「三、旧线怎么兼容」第 6 条） */
export function legacyChainModels<T>(legacy: LegacyWires<T>, except?: Iterable<string>): ChainModel<T>[] {
    const skip = new Set(except ?? []);
    const grouped = groupWordWires(legacy.items);
    const byWire = new Map<string, WordWireItem<T>[]>();
    for (const item of legacy.items) {
        const id = wireIdFromHref(item.href);
        if (!id || skip.has(id)) continue;
        const list = byWire.get(id);
        if (list) list.push(item);
        else byWire.set(id, [item]);
    }
    const out: ChainModel<T>[] = [];
    for (const { wireId, ends } of grouped.pairs) {
        const items = byWire.get(wireId);
        if (!items) continue;
        const [first, second] = legacyEnds(items);
        out.push({
            wireId,
            nodes: [
                { nodeId: legacyNodeId(wireId, 0), pos: ends[0], frags: first },
                { nodeId: legacyNodeId(wireId, 1), pos: ends[1], frags: second },
            ],
            relation: relationOf(legacy.relations[wireId]),
            arrow: legacy.arrows[wireId] ?? "off-fwd",
            legacy: true,
        });
    }
    for (const wireId of grouped.singles) {
        const item = byWire.get(wireId)?.[0];
        if (!item) continue;
        out.push({
            wireId,
            nodes: [{ nodeId: legacyNodeId(wireId, 0), pos: item.end, frags: [item.end] }],
            relation: relationOf(legacy.relations[wireId]),
            arrow: legacy.arrows[wireId] ?? "off-fwd",
            legacy: true,
        });
    }
    return out;
}

/** 合成线模型：新记法的线在前（照属性里的先后——同一个节点在几条线里，圆点和背景取第一条的颜色），
 *  旧线在后；新属性里已有记录的线号，页面上剩下的旧链接当副本不翻译 */
export function buildChainModels<T>(input: {
    chainsAttr: string | null | undefined;
    marks: NodeMarks<T>;
    legacy?: LegacyWires<T> | null;
}): ChainModel<T>[] {
    const chains = parseChains(input.chainsAttr);
    const out: ChainModel<T>[] = [];
    for (const [wireId, rec] of Object.entries(chains)) {
        out.push({
            wireId,
            nodes: locateChain(rec.nodes, input.marks),
            relation: rec.relation,
            arrow: rec.arrow,
            legacy: false,
        });
    }
    if (input.legacy) out.push(...legacyChainModels(input.legacy, Object.keys(chains)));
    return out;
}

// ---------------------------------------------------------------------------
// 选词判定（设计「五、怎么连」第 4 条）：连一个词到线上之前，先看选中的字和页面上节点标记的关系，
// 再看这个词和正在接的线的关系。只读传进来的选区和扫好的标记，不查页面、不改页面。
// ---------------------------------------------------------------------------

export type SelectionVerdict =
    /** 没碰到任何节点标记：新词，要先写节点标记 */
    { kind: "fresh" }
    /** 选的字整个落在一个带节点标记的词里面（或者正好是它）：复用它的节点标记，是别的线上的词也行 */
    | { kind: "reuse"; nodeId: string }
    /** 跨了节点边界：提示「这几个字已经有线了」 */
    | { kind: "cross" };

/** 选区判定：选中的字和页面上节点标记的关系。
 *  位置刻度＝从选区所在块的开头数到这里的文本长度（wireArrowForward 同款量法：同一个位置的两种写法——
 *  元素容器×第几个子节点、文本节点×第几个字——只有这么数才等价）。选区是单块的（normalizeWordRange
 *  保证），别的块里的标记碰不到它。碰到＝严格相交，紧贴着边界选旁边的字不算 */
export function judgeSelection(range: Range, marks: NodeMarks<Element>): SelectionVerdict {
    const hit = judgeWord(range, marks.occs);
    return hit.kind === "reuse" ? { kind: "reuse", nodeId: hit.word.nodeId } : hit;
}

/** judgeWord：判定的本体，词由调用方给（节点标记的词 judgeSelection 给；旧线的词 judgeLegacySelection 给——
 *  旧线的两端各算一个词，「节点号」的位置上放的是线号，所以这里把命中的那个词整个交回去，不折成节点号） */
function judgeWord(range: Range, occs: readonly NodeOccurrence<Element>[]):
    { kind: "fresh" } | { kind: "cross" } | { kind: "reuse"; word: NodeOccurrence<Element> } {
    const scope = (range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer as Element)
        ?.closest?.("div[data-node-id]");
    if (!scope) return { kind: "fresh" };
    const depth = (node: Node, offset: number) => {
        const probe = document.createRange();
        probe.setStart(scope, 0);
        probe.setEnd(node, offset);
        return probe.toString().length;
    };
    /** 一个片段（或一个词）在正文里占的区间 [start, end) */
    const span = (first: Element, last: Element) => {
        const head = [...textNodesOf(first)][0];
        const tail = [...textNodesOf(last)].pop();
        if (!head || !tail) return null;
        return [depth(head, 0), depth(tail, (tail.data ?? "").length)] as const;
    };
    const selStart = depth(range.startContainer, range.startOffset);
    const selEnd = depth(range.endContainer, range.endOffset);
    let word: NodeOccurrence<Element> | null = null;
    for (const occ of occs) {
        for (const frag of occ.frags) {
            // 不在选区所在块里的词碰不到它
            if (!scope.contains(frag)) continue;
            const hit = span(frag, frag);
            if (!hit || !(hit[0] < selEnd && hit[1] > selStart)) continue;
            // 碰到了第二个词（原词和副本、或者另一个节点）→ 选区跨出了第一个词
            if (word && word !== occ) return { kind: "cross" };
            word = occ;
        }
    }
    if (!word) return { kind: "fresh" };
    // 选的字要整个落在这个词里面：词的两头都够得着选区才算（一个词的几片是紧挨着的，中间没有别的字）
    const whole = span(word.frags[0], word.frags[word.frags.length - 1]);
    return whole && whole[0] <= selStart && selEnd <= whole[1] ? { kind: "reuse", word } : { kind: "cross" };
}

export type ChainEndCheck = "same" | "crossdoc" | "inline" | "ok";

/** 选的词能不能接到正在接的线上（checkWireEnd 同款边界＋新加的一条）：
 *  same＝起点终点是同一个词（这条线只有这一个节点，就是没连完的起点自己）；
 *  crossdoc＝不在同一篇文档里（词级导线仅限本文档）；inline＝这个词已经在这条线上了（一条线不绕成一个圈）。
 *  nodes＝正在接的线的节点列表（第一步、没有待接的线 → null）；sel.nodeId＝judgeSelection 给的节点号（新词 → null） */
export function checkChainEnd(
    target: { nodes: readonly string[] | null; rootId: string },
    sel: { nodeId: string | null; rootId: string },
): ChainEndCheck {
    const nodes = target.nodes;
    if (sel.nodeId && nodes?.length === 1 && nodes[0] === sel.nodeId) return "same";
    if (target.rootId !== sel.rootId) return "crossdoc";
    if (sel.nodeId && nodes?.includes(sel.nodeId)) return "inline";
    return "ok";
}

// ---------------------------------------------------------------------------
// 升级旧线（设计「三、旧线怎么兼容」第 1、3、4、5、6 条）。旧线＝两个词挂着同一个线号的链接＋两个旧属性；
// 升级＝两头的链接换成节点标记、线写进新属性（线号沿用，关系色和箭头抄过去）、旧属性里的条目删掉。
// 这里只算「每一步要写什么」；换链接、摘链接、写属性由调用方做，每换一个端内核会重建那一块的页面结构，
// 下一个端要重新扫——扫完再调一次本函数，它只给还没做完的那几步。
// 顺序是先记线、后换标记、最后删旧条目：反过来两头都换成了节点标记而线还没记上，页面上就再也找不到这条
// 旧线，重试无从下手。按这个顺序，最坏只是线记录先到、标记没换全，重试时照着还留着的旧链接能接着做。
// ---------------------------------------------------------------------------

export interface LegacyUpgradeInput<T> {
    wireId: string;
    /** 这条旧线在页面上还挂着旧链接的片段，按文档顺序；joined＝紧挨着同一个线号的上一个片段 */
    frags: MarkFrag<T>[];
    /** 页面上扫到的节点号（groupNodeMarks 的 at 的键） */
    nodesOnPage: ReadonlySet<string>;
    chainsAttr: string | null | undefined;
    relationsAttr: string | null | undefined;
    arrowsAttr: string | null | undefined;
    /** 页面上这条旧线只有一处时才看（第 4 条，两级确认的结论）。「只有一处」＝只有一片，或者几片全都紧挨着
     *  ——后者在页面上分不清是「两头正好挨着」（因连果）还是「一个词被切开、另一头没显示出来」，所以也按只看得到
     *  一端处理。页面上两处以上不用传。
     *  true＝文档里这个线号的旧链接只有页面上这一处（按页面上的端升级：一片 → 孤儿；几片挨着 → 两头正好挨着）；
     *  false＝另一端其实在文档里、只是没显示出来（不升级）；null / 不传＝没确认成（不升级） */
    onlyEndInDoc?: boolean | null;
    /** 内存里记着这条线正在升级（同一次会话里重试）：还挂着旧链接的多余片段照第一次的方案摘掉，
     *  不当成后粘贴进来的副本。刷新页面后这个标记没了，靠新属性和页面认（第 6 条） */
    upgrading?: boolean;
    /** 现编节点号：第几个端（从 0 起）→ 节点号；不传用 makeNodeId */
    makeNodeId?: (i: number) => string;
    /** 这一端（它的全部片段）紧挨在哪个节点的标记后面：同一个词被切成几片，换到一半——前面几片已经换成了这个节点的
     *  标记，这一端是它还没换的后半截。给了节点号、而且是这条线记录里的 → 换的时候还用那个节点号，不占「缺的节点号」
     *  （光按先后去对会对错：把后半截换成另一头的号、把真正的另一头当副本摘掉）。第一次升级（记录还没有）不看 */
    tailOf?: (end: T[]) => string | null;
}

export type LegacyUpgradePlan<T> =
    /** 不升级，什么都不改。unloaded＝另一头没显示出来（第一次升级：文档里别处还有这个线号；接着做：记录里缺的
     *  节点对不上页面上任何一处旧链接）；unknown＝没确认成；gone＝页面上已经没有这个线号的旧链接 */
    | { kind: "blocked"; reason: "unloaded" | "unknown" | "gone" }
    /** 新属性里已有这条线、节点都在页面上、页面上又挂着同线号的旧链接：后粘贴进来的旧内容，按副本处理，不并进线 */
    | { kind: "copies" }
    | {
        /** first＝第一次升级；resume＝已经做过第 3 步（同一次会话里重试 / 做到一半刷新了页面），接着做剩下的 */
        kind: "first" | "resume";
        wireId: string;
        /** 这条线的全部节点号（first＝现编的；resume＝记录里的） */
        nodeIds: string[];
        relation: RelationKey;
        arrow: ArrowValue;
        /** 第 3 步：要写回的新属性；已经写过（新属性里已有这条线）→ null，不重写 */
        chains: string | null;
        /** 第 4 步：还挂着旧链接的端 → 换成这个节点号，按文档顺序。frags＝这一端的全部片段（切开的话共用节点号）。
         *  做完第一个之后元素引用就失效了，调用方要重新扫、重新拿方案 */
        swaps: { nodeId: string; frags: T[] }[];
        /** 第 4 步后半：多余的旧链接片段（副本）——摘掉旧链接 */
        extras: T[];
        /** 第 5 步：旧属性里删掉这条线的两个条目后的写回值；null＝这个属性没什么可删 */
        legacy: { relations: string | null; arrows: string | null };
      };

/** 旧属性的两个条目里删掉这条线（第 5 步）：返回写回值，null＝那个属性里本来就没有它。
 *  别的线（值不认识的也包括）原样留着；坏 JSON 不动（宁可留脏数据不误清） */
export function dropLegacyEntries(
    relationsAttr: string | null | undefined, arrowsAttr: string | null | undefined, wireId: string,
): { relations: string | null; arrows: string | null } {
    const drop = (attr: string | null | undefined) => {
        const keys = Object.keys(parseRelations(attr));
        return keys.includes(wireId) ? cleanupRelations(attr, new Set(keys.filter((k) => k !== wireId))) : null;
    };
    return { relations: drop(relationsAttr), arrows: drop(arrowsAttr) };
}

/** 升级旧线的方案：按现在的状态算出还没做完的几步（所以中断之后重试、刷新之后接着做都是再调一次它）。
 *  调用方拿到方案先别急着写：第 1 步要把 swaps 里每一端的元素过一遍 markTarget，有一端写不了标记就整个
 *  不做、提示「升级没完成，再试一次」（设计「三」第 5 条）。 */
export function legacyUpgradePlan<T>(input: LegacyUpgradeInput<T>): LegacyUpgradePlan<T> {
    const { wireId } = input;
    const legacy = dropLegacyEntries(input.relationsAttr, input.arrowsAttr, wireId);
    const ends = legacyEnds(input.frags);
    // 新属性整个坏了（坏 JSON / 不是对象）：第一次升级时整份重来（和加线同一口径）
    const raw = rawChains(input.chainsAttr) ?? {};
    const record = Object.hasOwn(raw, wireId) ? sanitizeLine(raw[wireId]) : null;
    if (record) {
        // 做过第 3 步了（「三」第 6 条）：旧链接还在＋新属性里有这条线＋记录里有页面上找不到的节点 → 认出「做到一半」。
        // 记录里缺的那个节点号，对回页面上还挂着旧链接的那一端——按记录里节点的先后和页面上的先后对应；
        // 多余的旧链接片段摘掉
        const missing = record.nodes.filter((n) => !input.nodesOnPage.has(n));
        // 哪几端是某个节点还没换的后半截（这个词被切开，前面几片已经换成了这个节点的标记）：换的时候还用那个节点号
        const tails = ends.map((frags) => {
            const id = input.tailOf?.(frags);
            return id && record.nodes.includes(id) ? id : null;
        });
        if (!missing.length && ends.length && !tails.some(Boolean) && !input.upgrading) return { kind: "copies" };
        // 记录里有找不到的节点、页面上却没有旧链接：不认（识别条件头一条是旧链接还在）。缺的那一头可能只是在
        // 没加载出来的块里、还挂着旧链接——这时候删旧条目、把缺的节点当「词没了」清掉，这一头就永久接不回来。
        // 什么都不给；旧条目留着，清理靠它认出这条线没收尾（cleanupChains）。那一头上页面了再调，就是下面的 resume
        if (missing.length && !ends.length) return { kind: "blocked", reason: "unloaded" };
        // 每一端对到的节点号。缺的节点号先对回不是后半截的端（按先后）；缺的还有富余（没有别的端可对了）时，后半截
        // 按先后改当普通的端：两头正好挨着的旧线（「因」连「果」）第一次升级分不清它和「一个词被切成两片」，按两片各
        // 一个端记的——第二片看着像后半截，其实是对面那一头，不当普通端两个词就并成一个、线没了
        let k = 0;
        const to: (string | null)[] = [...tails];
        ends.forEach((_frags, i) => { if (!tails[i] && k < missing.length) to[i] = missing[k++]; });
        ends.forEach((_frags, i) => { if (tails[i] && k < missing.length) to[i] = missing[k++]; });
        // 对不上节点号的端是副本，旧链接摘掉
        const extras = ends.filter((_frags, i) => !to[i]).flat();
        const free = ends.filter((_frags, i) => !tails[i] || to[i] !== tails[i]);
        return {
            kind: "resume",
            wireId,
            nodeIds: record.nodes,
            relation: record.relation,
            arrow: record.arrow,
            chains: null,
            swaps: ends.map((frags, i) => (to[i] ? { nodeId: to[i]!, frags } : null)).filter((s): s is { nodeId: string; frags: T[] } => s != null),
            extras,
            // 第 5 步只在这回换完、线就升级完了的时候给（缺的节点都对上了端）：还有缺的节点对不上任何一处旧链接，
            // 说明另有一头还挂着旧链接没换（没加载出来），旧条目不能删
            legacy: missing.length <= free.length ? legacy : { relations: null, arrows: null },
        };
    }
    // 第一次升级：这条旧线现在画线用的两端（前两个端），各给一个节点号
    if (!ends.length) return { kind: "blocked", reason: "gone" };
    // 页面上这条旧线只有一处——只有一片，或者几片全都紧挨着（分不清是「两头正好挨着」还是「一个词被切开、
    // 另一头没显示出来」）——都按只看得到一端处理（第 4 条）：两级确认说文档里这个线号也就这一处才升级
    if (runsOf(input.frags).length === 1 && input.onlyEndInDoc !== true) {
        return { kind: "blocked", reason: input.onlyEndInDoc === false ? "unloaded" : "unknown" };
    }
    const make = (i: number) => (input.makeNodeId ? input.makeNodeId(i) : makeNodeId());
    const drawn = ends.slice(0, 2);
    const nodeIds = drawn.map((_frags, i) => make(i));
    const relation = relationOf(parseRelations(input.relationsAttr)[wireId]);
    const arrow = parseArrows(input.arrowsAttr)[wireId] ?? "off-fwd";
    raw[wireId] = { nodes: nodeIds, relation, arrow };
    return {
        kind: "first",
        wireId,
        nodeIds,
        relation,
        arrow,
        chains: JSON.stringify(raw),
        swaps: drawn.map((frags, i) => ({ nodeId: nodeIds[i], frags })),
        extras: ends.slice(2).flat(),
        legacy,
    };
}

// ---------------------------------------------------------------------------
// 旧线升级里跟着页面走的三件判定（设计「三、旧线怎么兼容」第 1、4、6 条）。接线在 MindWire.ts（upgradeLegacyWire
// 一带），这里只算结论、不碰页面：页面上的片段由调用方扫好传进来，内核的两级确认由调用方问好传进来。
// ---------------------------------------------------------------------------

export type LegacySelectionVerdict =
    /** 没碰到旧线的词 */
    { kind: "none" }
    /** 选的字整个落在一个挂着旧线链接的词里面（或者正好是它）：要在这上面写东西，先把那条旧线升级。
     *  end＝它是这条线在页面上的第几个端（从 0 起，和 legacyUpgradePlan 的 swaps / extras 同一个次序）。
     *  会不会换成节点标记由方案定：这条线现在画线用的两端才换，再往后的（副本）不换 */
    | { kind: "word"; wireId: string; end: number }
    /** 跨了词的边界：不行，提示「这几个字已经有线了」 */
    | { kind: "cross" };

/** 选区判定——旧线的词（「三」第 1 条：要在挂着旧线的词上写东西，先升级）。规矩和 judgeSelection 一样：碰到了、
 *  而且选的字整个落在这个词里面，才算选的是它。词来自页面上旧线号的链接，每个端算一个词——被切开的几片算一个，
 *  整条线的片段全都紧挨着时不并（和画线时的配对同一个规矩，见 legacyEnds）。
 *  items＝collectWordWireItems 扫出来的片段；同一次扫描里的节点标记会被跳过（那些归 judgeSelection） */
export function judgeLegacySelection(range: Range, items: WordWireItem<Element>[]): LegacySelectionVerdict {
    const byWire = new Map<string, WordWireItem<Element>[]>();
    for (const item of items) {
        const id = wireIdFromHref(item.href);
        if (!id) continue;
        const list = byWire.get(id);
        if (list) list.push(item);
        else byWire.set(id, [item]);
    }
    const occs: NodeOccurrence<Element>[] = [];
    /** 每条线的第一个端在 occs 里的位置：端号按线各数各的 */
    const base = new Map<string, number>();
    for (const [wireId, frags] of byWire) {
        base.set(wireId, occs.length);
        for (const end of legacyEnds(frags)) occs.push({ nodeId: wireId, frags: end });
    }
    const hit = judgeWord(range, occs);
    if (hit.kind === "cross") return { kind: "cross" };
    if (hit.kind === "fresh") return { kind: "none" };
    return { kind: "word", wireId: hit.word.nodeId, end: occs.indexOf(hit.word) - (base.get(hit.word.nodeId) ?? 0) };
}

/** 页面上这条旧线是不是只看得到一处：只有一片，或者几片全都紧挨着（分不清是「一个词被切开、另一头没显示出来」
 *  还是「两头正好挨着」，都按只看得到一端处理）。是的话第一次升级要先问内核（「三」第 4 条，结论见 legacyOnlyEndInDoc） */
export function legacySinglePlace(frags: readonly MarkFrag<unknown>[]): boolean {
    return runsOf(frags).length === 1;
}

/** 正文里这个线号的标记出现几次（[词](#tomato-mindwire-线号)，带闭合括号整段找——mw1 不数 mw12） */
export function legacyMarksIn(content: string | null | undefined, wireId: string): number {
    if (!content) return 0;
    return content.split(`(${WORD_WIRE_HREF_PREFIX}${wireId})`).length - 1;
}

/** 「三」第 4 条两级确认的结论：页面上只看得到一处的旧线，文档里是不是也就这一处。查法和孤儿清理同一个
 *  （MindWire.ts 的 wiresGoneFromDoc）：第一级问索引，indexed＝wirePresenceSql 那条语句的返回；第二级拿导出的正文
 *  复核，content＝exportMdContent 的 content。pageFrags＝页面上这一处的片段数。
 *   · 索引没答上来（没有行、这篇文档一个块都没收进去）→ null：说明不了什么；
 *   · 索引说这个线号的标记落在不止一个块里 → false：页面上只有一处（都在同一个块里），另一处没显示出来；
 *   · 不然读正文：正文里的标记数不多于页面上这一处的片段数 → true；多出来 → false；正文没读到 → null。
 *  是「不多于」不是「相等」：页面上几片紧挨着的片段，落盘时可能被内核并成一个链接（「动手前要知道的事实」第 2 条）；
 *  索引落后时正文里也可能还没这个标记 */
export function legacyOnlyEndInDoc(
    wireId: string, pageFrags: number, indexed: unknown, content: string | null | undefined,
): boolean | null {
    if (!presentWireIds(indexed, [wireId])) return null;
    if (Number((indexed as { c0?: unknown }[])[0].c0) > 1) return false;
    if (!content) return null;
    return legacyMarksIn(content, wireId) <= pageFrags;
}

/** 重画时认「升级做到一半刷新了页面」的旧线（「三」第 6 条）：内存里的「正在升级」标记跟着刷新没了，靠数据认——
 *  这个线号的旧链接还在页面上（seen）＋ 新属性里有同线号的记录 ＋ 记录里有页面上找不到的节点（nodesOnPage）。
 *  返回认出来的线号，照属性里的先后；认出来之后接着做还是调 legacyUpgradePlan（没有「正在升级」标记时它给的就是 resume）。
 *  认不出的两种：页面上没有这个线号的旧链接了（那一头可能只是没加载出来，见 legacyUpgradePlan）；
 *  记录里的节点都在页面上、页面上又挂着同线号的旧链接（后粘贴进来的旧内容，按副本处理）。
 *  带「升完了」记号的也不算（「六」第 4 条）：升完之后旧链接又回来，是撤销不是做到一半——自动接着做就是把撤销重做一遍 */
export function halfUpgradedLegacy(input: {
    chainsAttr: string | null | undefined;
    seen: ReadonlySet<string>;
    nodesOnPage: ReadonlySet<string>;
}): string[] {
    const out: string[] = [];
    for (const [wireId, rec] of Object.entries(parseChains(input.chainsAttr))) {
        if (rec.upgraded === true) continue;
        if (input.seen.has(wireId) && rec.nodes.some((n) => !input.nodesOnPage.has(n))) out.push(wireId);
    }
    return out;
}

/** 这几条线里页面上找不到的节点号：按属性里的先后，几条线共用的只列一次。接着做之前拿它们问内核
 *  （resumableLegacyWires）。线不在属性里、记录坏掉的、属性整个坏了的都不算 */
export function chainNodesMissing(
    chainsAttr: string | null | undefined, wireIds: readonly string[], nodesOnPage: ReadonlySet<string>,
): string[] {
    const chains = parseChains(chainsAttr);
    const out: string[] = [];
    for (const wireId of wireIds) {
        const rec = Object.hasOwn(chains, wireId) ? chains[wireId] : undefined;
        for (const n of rec?.nodes ?? []) if (!nodesOnPage.has(n) && !out.includes(n)) out.push(n);
    }
    return out;
}

/** 做到一半的旧线（halfUpgradedLegacy 在页面上认出来的）里，现在真能接着做的（「三」第 6 条）。
 *  页面上那三样，线其实早就升完了、一头滚出了页面、页面上又剩着一处同线号的旧链接（副本）时也全中——分得出的是
 *  内核：gone＝内核两级确认「文档里已经没有这个节点标记」的节点号（MindWire.ts 的 nodesGoneFromDoc，问的就是
 *  chainNodesMissing 给的这些）。这条线缺的节点都不在文档里了 → 那是还没换成节点标记的那一头，接着做；有一个
 *  文档里还有 → 那一头早换好了、只是所在的块没加载出来，页面上挂着旧链接的是副本，不接着做（接着做会把副本的
 *  旧链接换成线上的节点标记，副本被并进线里）。内核没答上来（null / 传 undefined）→ 分不出，也不接着做，等它
 *  答上来的那回重画——和清理、和「页面上只看得到一端」的第一次升级一个规矩：没确认成就不动。
 *  返回 wireIds 里能接着做的，照 wireIds 的先后 */
export function resumableLegacyWires(
    wireIds: readonly string[], chainsAttr: string | null | undefined, nodesOnPage: ReadonlySet<string>,
    gone: ReadonlySet<string> | null | undefined,
): string[] {
    if (!gone) return [];
    return wireIds.filter((wireId) => {
        const missing = chainNodesMissing(chainsAttr, [wireId], nodesOnPage);
        return missing.length > 0 && missing.every((n) => gone.has(n));
    });
}

// ---------------------------------------------------------------------------
// 清理（设计「六、出错怎么办」第 1、2 条）：线上的词被删掉了，记录里那个节点要跟着去掉——剩两个以上两头
// 自然接上、剩一个当成没连完的起点、一个不剩整条线消失。但页面上看不到一个词不等于它真没了（长文档内核
// 只加载一部分块），所以页面上没有的节点只是候选，要问内核两级确认（先查索引、再导出正文复核）真的不在
// 文档里了才删；任何一步没问到，一条都不删。查的东西从线号换成节点标记。
// ---------------------------------------------------------------------------

/** 正文和索引里节点标记的样子（[词](#tomato-mindnode-号) 里的那一段） */
const NODE_MARK = NODE_HREF_PREFIX.slice(1);

/** 查询语句：这篇文档一行——n＝索引里这篇文档的块数，每个节点号一列 c0..＝带这个节点标记的块数。
 *  按 tomato-mindnode-号 查子串：带颜色、带加粗的节点标记落盘后链接后面跟着 {: style="…"}，查子串照样查得到。
 *  结果用 mindWireData.ts 的 presentWireIds 读（它只看行和列，不看号） */
export function nodePresenceSql(rootId: string, nodeIds: string[]): string {
    if (!nodeIds.length) return "";
    const q = (s: string) => s.replace(/'/g, "''");
    const cols = nodeIds.map((id, i) => `SUM(CASE WHEN markdown LIKE '%${NODE_MARK}${q(id)}%' THEN 1 ELSE 0 END) AS c${i}`);
    return `SELECT COUNT(1) AS n,${cols.join(",")} FROM blocks WHERE root_id='${q(rootId)}'`;
}

/** 第二级——拿文档正文复核：正文里找不到节点标记的才算没了。没拿到正文（读失败 / 空）→ 一个都不确认没了 */
export function nodesMissingFrom(content: string | null | undefined, nodeIds: string[]): string[] {
    if (!content) return [];
    return nodeIds.filter((id) => !content.includes(NODE_MARK + id));
}

/** 旧属性的两个值（custom-mindwire-relations / custom-mindwire-arrows 读出来的原样） */
export interface LegacyAttrs {
    relations: string | null | undefined;
    arrows: string | null | undefined;
}

/** 旧属性里还有的线号（关系、箭头两处的键并集，值不认识的也算） */
function legacyWireIds(legacy: LegacyAttrs): Set<string> {
    return new Set([...Object.keys(parseRelations(legacy.relations)), ...Object.keys(parseArrows(legacy.arrows))]);
}

export interface ChainCleanupInput {
    chainsAttr: string | null | undefined;
    /** 页面上扫到的节点号 */
    seen: ReadonlySet<string>;
    /** 旧属性的两个值。里面还有的线号＝升级还没收尾的线（第 5 步没做成）：它的节点记录里缺了，可能只是那一头的
     *  旧链接还没换成节点标记——按节点标记去问内核必然问不到，不能当它没了。旧条目由旧线的孤儿清理去兜（文档里
     *  这个线号的旧链接真没了才删条目），删完整条线就照常清理。
     *  null＝不知道（没读旧属性）：一条都不当候选、一条都不删 */
    legacy: LegacyAttrs | null;
    /** 内核确认「文档里已经没有这个节点的标记」的节点号（索引粗筛＋正文复核都过了）。只该含问过的：
     *  没问过的即使页面上没有也不能当它没了。null / 不传 / 空集合＝没确认成，一条都不删 */
    goneFromDoc?: ReadonlySet<string> | null;
    /** 不碰的线：正在升级的（第 3 步写完、标记还没换，记录里有页面上找不到的节点是正常的） */
    skip?: Iterable<string>;
    /** 页面上出现过的旧线号。带「升完了」记号、线号又在页面上挂着旧链接的线＝撤销把换标记撤回去了（见 undoneUpgrade）：
     *  记录里的节点还有在页面上的不碰（撤到一半）；一个都不在的，全都确认没了才整条还原成旧线（cleanupChains）。
     *  不传＝页面上没有旧链接，行为同以前 */
    wiresOnPage?: ReadonlySet<string>;
}

export interface ChainCleanupPatch {
    /** 要写回的新属性值；""＝清空到零（删属性） */
    chains: string;
    /** 清掉的节点，按线 */
    removed: { wireId: string; nodeIds: string[]; /** 这条线是撤销到底、整条还原成旧线的 */ restored?: true }[];
    /** 还原成旧线的那些线：关系色和箭头写回两个旧属性的值（并进原有的条目里）。没有要还原的 → 不带 */
    legacy?: { relations: string; arrows: string };
}

/** 撤销把这条线升级时换的标记撤回去了（设计「六」第 4 条）：带「升完了」的记号，同线号的旧链接又在页面上。
 *  升级里换标记走内核的编辑事务、能撤销；写线记录、删旧条目走属性接口、不能撤销——撤完之后旧链接回来了，记录还在、
 *  旧条目没了。以前清理把它当「线上的词没了」截短记录（撤一步线当场断一头），刷新之后又靠数据认成「做到一半」自动
 *  接着做（撤销被重做一半，另一头的旧链接当成副本摘掉）。没带记号的（真做到一半的）不算，那种按原规矩拦
 *  （skip、旧属性里的条目、halfUpgradedLegacy） */
const undoneUpgrade = (wireId: string, rec: ChainRecord, input: ChainCleanupInput): boolean =>
    rec.upgraded === true && !!input.wiresOnPage?.has(wireId);

/** 清理要过的线（missingChainNodes / undoneChainNodes 共用的一份判定）：不碰的线跳过——skip 里的、升级没收尾的（旧属性里
 *  还有它的线号）、撤到一半的（undoneUpgrade、记录里的节点还有在页面上的，整条不动）。每条给线号、清洗后的记录、
 *  是不是撤到底的候选。没给旧属性 → 不知道哪些线没收尾 → 一条都不过 */
function cleanupLines(input: ChainCleanupInput): [string, ChainRecord, boolean][] {
    const raw = rawChains(input.chainsAttr);
    if (!raw || !input.legacy) return [];
    const skipSet = new Set([...(input.skip ?? []), ...legacyWireIds(input.legacy)]);
    const out: [string, ChainRecord, boolean][] = [];
    for (const [wireId, v] of Object.entries(raw)) {
        if (skipSet.has(wireId)) continue;
        const rec = sanitizeLine(v);
        if (!rec) continue;
        const undone = undoneUpgrade(wireId, rec, input);
        if (undone && rec.nodes.some((n) => input.seen.has(n))) continue;
        out.push([wireId, rec, undone]);
    }
    return out;
}

/** 清理候选：各条线里页面上没有的节点号，按属性里的先后，几条线共用的只列一次。
 *  skip＝不碰的线（正在升级的、重画时认出「做到一半」的）；旧属性里还有的线号（升级没收尾）也不碰；
 *  撤到一半的也不碰（见 cleanupLines）。
 *  没给旧属性 → 不知道哪些线没收尾 → 一个候选都不给 */
export function missingChainNodes(input: ChainCleanupInput): string[] {
    const out: string[] = [];
    for (const [, rec] of cleanupLines(input)) {
        for (const n of rec.nodes) if (!input.seen.has(n) && !out.includes(n)) out.push(n);
    }
    return out;
}

/** 撤到底的候选（undoneUpgrade、记录里的节点一个都不在页面上）的节点号，按属性里的先后，只列一次。调用方确认它们
 *  的时候正文说了算、索引只当参考：索引是异步的，撤销之后一两秒才跟上（实例实测到 2.6 秒），等它确认齐了这一回重画
 *  早过去了 */
export function undoneChainNodes(input: ChainCleanupInput): string[] {
    const out: string[] = [];
    for (const [, rec, undone] of cleanupLines(input)) {
        if (!undone) continue;
        for (const n of rec.nodes) if (!out.includes(n)) out.push(n);
    }
    return out;
}

/** 清理的完整判定：候选里真没了的才从记录里去掉。剩一个节点 → 单节点的线留着；一个不剩 → 整条线删掉。
 *  撤到底的线（undoneUpgrade、节点一个都不在页面上）不一样：全都确认没了才删整条记录，关系色和箭头写回两个旧属性
 *  （旧线原样回来）；只确认了一部分（正文里还有这个节点的标记：别处粘着一段带标记的旧内容）不动。
 *  返回要写回的属性；没有要删的 → null。坏 JSON 的属性不参与清理（宁可留脏数据不误清）；没给旧属性、
 *  升级没收尾的线（旧属性里还有它的线号）也不碰。一次重画里每条线只过一遍这里 */
export function cleanupChains(input: ChainCleanupInput): ChainCleanupPatch | null {
    const raw = rawChains(input.chainsAttr);
    const gone = input.goneFromDoc;
    if (!raw || !gone?.size || !input.legacy) return null;
    const skip = new Set([...(input.skip ?? []), ...legacyWireIds(input.legacy)]);
    const removed: ChainCleanupPatch["removed"] = [];
    /** 还原成旧线的线：线号 → 记录里的关系和箭头 */
    const restored: [string, ChainRecord][] = [];
    for (const wireId of Object.keys(raw)) {
        if (skip.has(wireId)) continue;
        const rec = sanitizeLine(raw[wireId]);
        if (!rec) continue;
        const goneHere = rec.nodes.filter((n) => !input.seen.has(n) && gone.has(n));
        if (!goneHere.length) continue;
        if (undoneUpgrade(wireId, rec, input)) {
            if (goneHere.length < rec.nodes.length) continue;
            delete raw[wireId];
            restored.push([wireId, rec]);
            removed.push({ wireId, nodeIds: goneHere, restored: true });
            continue;
        }
        const rest = rec.nodes.filter((n) => !goneHere.includes(n));
        if (rest.length) raw[wireId] = { ...(raw[wireId] as object), nodes: rest };
        else delete raw[wireId];
        removed.push({ wireId, nodeIds: goneHere });
    }
    if (!removed.length) return null;
    const patch: ChainCleanupPatch = { chains: serializeChains(raw), removed };
    if (restored.length) {
        // 值不认识的条目也留着（动别的线不替用户删数据，writeArrowValue 同一口径）
        const relations = parseRelations(input.legacy.relations);
        const arrows = parseRelations(input.legacy.arrows);
        for (const [wireId, rec] of restored) {
            relations[wireId] = rec.relation;
            arrows[wireId] = rec.arrow;
        }
        patch.legacy = { relations: JSON.stringify(relations), arrows: JSON.stringify(arrows) };
    }
    return patch;
}

// ---------------------------------------------------------------------------
// 「从线上去掉这个词」摘掉标记的节点（按文档分开记，只在内存里；和删除钮的 deletedWires 同一个道理）：重画时的
// 清理认它时跳过索引那一级、只查正文。索引是异步的（实例实测：摘完标记 2.6 秒才跟上），等它确认这一回重画早过去了，
// 线要断到用户下一次操作；正文是事务当时落盘的，摘完就有。页面上还有这个节点的标记（粘出来的副本）照旧不算没了。
// 30 秒后忘掉：撤销把标记恢复回来之后不能再当它没了。
// ---------------------------------------------------------------------------

/** 文档根 id → 节点号 → 摘的时刻 */
export type RemovedNodes = Map<string, Map<string, number>>;
export const REMOVED_NODE_TTL_MS = 30 * 1000;

function pruneRemovedNodes(reg: RemovedNodes, now: number): void {
    for (const [rootID, m] of reg) {
        for (const [nodeId, at] of m) {
            if (now - at > REMOVED_NODE_TTL_MS) m.delete(nodeId);
        }
        if (!m.size) reg.delete(rootID);
    }
}

/** 记下「这篇文档里这几个节点的标记是插件自己刚摘掉的」 */
export function noteRemovedNodes(reg: RemovedNodes, rootID: string, nodeIds: string[], now = Date.now()): void {
    pruneRemovedNodes(reg, now);
    let m = reg.get(rootID);
    if (!m) reg.set(rootID, (m = new Map()));
    nodeIds.forEach((id) => m!.set(id, now));
}

/** 这篇文档里「插件自己刚摘掉标记、还没过期」的节点号；没有 → undefined。顺手清掉过期的 */
export function removedNodeIds(reg: RemovedNodes, rootID: string, now = Date.now()): Set<string> | undefined {
    pruneRemovedNodes(reg, now);
    const m = reg.get(rootID);
    return m?.size ? new Set(m.keys()) : undefined;
}

// ---------------------------------------------------------------------------
// 「词挪了一下位置」（评审修正，设计没覆盖的情形）：剪切再粘贴、拖走再放回、删了再 Ctrl+Z——词先离开文档一小会儿，
// 两级确认答的「标记不在了」那一刻是对的，清理就把它从线记录里去掉了；词带着原来的节点标记回到页面上，已经不在
// 任何线上了（改动前线是正文里的两个链接，挪了还在）。所以清理写回属性的时候，调用方在内存里记下「它离开前那条线
// 的记录」，之后哪回重画发现它回来了，就照那个记录接回去。只在内存里：剪切之后刷新了页面再粘贴，接不回来。
// ---------------------------------------------------------------------------

/** 一个节点离开线的时候留下的记号：它离开之前那条线的记录 */
export interface NodeDeparture {
    wireId: string;
    record: ChainRecord;
    /** 这条线是撤销到底时整条还原成旧线的（cleanupChains 的 restored）：线已经是旧线了，用户又重做——节点标记回来一个，
     *  就把整条记录照原样重建（见 reattachChainNodes） */
    restored?: true;
}

/** 把回到页面上的节点接回它原来的线：departed＝它离开时那条线的记录，back＝这回回到页面上的节点号（几条线的都在，
 *  只接属于这条线的），attr＝现在的新属性。接回的位置按离开前的先后——排在它前面、现在还在线上的最后一个节点之后；
 *  前面的都不在线上了，排在它后面、现在在线上的第一个节点之前；两头都不在了，接到线尾。
 *  这条线的记录已经没了（词全没了的时候清理把它清掉的）→ 照记号里的记录重建，关系色和箭头是原来的。
 *  撤销到底还原成旧线的（restored）、记录已经没了 → 整条照原样重建，没回来的节点也记回去：那是「撤到一半」的样子，
 *  点还挂着旧链接的那一头照常接着做。只记回来的那个会成一条单节点的线，那一头就接不回去了（方案把它当副本）。
 *  新属性坏了（坏 JSON / 不是对象）、这条线的记录坏了 → 不碰；要接的没有一个不在线上 → 没什么可写。都是 null。
 *  用户用小条把整条线删了的那种，调用方已经把记号作废，到不了这里 */
export function reattachChainNodes(
    attr: string | null | undefined, departed: NodeDeparture, back: readonly string[],
): ChainPlacement | null {
    /** 这条线的、这回回来的，按离开前的先后 */
    const returning = departed.record.nodes.filter((n) => back.includes(n));
    if (!returning.length) return null;
    // 属性整个没了（这条线是最后一条，清理清掉之后属性也删了）→ 从空的来；坏了 → 不碰
    const raw = attr ? rawChains(attr) : {};
    if (!raw) return null;
    if (!Object.hasOwn(raw, departed.wireId)) {
        const nodes = departed.restored ? [...departed.record.nodes] : returning;
        raw[departed.wireId] = { ...departed.record, nodes };
        return { chains: JSON.stringify(raw), nodes };
    }
    const old = raw[departed.wireId];
    const cur = sanitizeLine(old)?.nodes;
    if (!cur) return null;
    const out = [...cur];
    const before = departed.record.nodes;
    for (const n of returning) {
        if (out.includes(n)) continue;
        const i = before.indexOf(n);
        let after = -1;
        for (let k = i - 1; k >= 0 && after < 0; k--) after = out.indexOf(before[k]);
        if (after >= 0) {
            out.splice(after + 1, 0, n);
            continue;
        }
        let first = -1;
        for (let k = i + 1; k < before.length && first < 0; k++) first = out.indexOf(before[k]);
        if (first >= 0) out.splice(first, 0, n);
        else out.push(n);
    }
    if (out.length === cur.length) return null;
    raw[departed.wireId] = isRecord(old) ? { ...old, nodes: out } : { ...departed.record, nodes: out };
    return { chains: JSON.stringify(raw), nodes: out };
}

// ---------------------------------------------------------------------------
// 拾回（设计「五、怎么连」第 2、7 条，实现侧决定第 12 条）：点一个带节点标记的词，只要它身上有「只有它
// 一个节点的线」，就回到连到一半的状态、接的是那条线——哪怕它同时还属于别的线；这样的线有好几条时
// 接线号最大的那条。在它上面再点「关联起点」也不另起新线（调用方先问这里）。
// ---------------------------------------------------------------------------

const WIRE_ID_RE = /^mw[0-9a-z]+$/;

/** 线号比大小（负数＝a 在前）：线号＝mw＋时间的 36 进制＋两位随机，按数值比，大的是最新的。
 *  同长度的 36 进制串逐位比就是数值比，所以先比（去了前导 0 的）长度、再逐位比；
 *  不是线号样子的（手写的）退回按字符串比 */
export function compareWireIds(a: string, b: string): number {
    if (WIRE_ID_RE.test(a) && WIRE_ID_RE.test(b)) {
        const da = a.slice(2).replace(/^0+/, "");
        const db = b.slice(2).replace(/^0+/, "");
        if (da.length !== db.length) return da.length < db.length ? -1 : 1;
        return da < db ? -1 : da > db ? 1 : 0;
    }
    return a < b ? -1 : a > b ? 1 : 0;
}

/** 这个词（节点号）身上「只有它一个节点的线」：返回那条线的线号；有好几条取线号最大的；没有 → null。
 *  只看线记录：记录里不止一个节点的线不算，哪怕页面上只剩这一个词看得见（另一头可能只是没加载出来，
 *  要等清理确认过了、记录里真的只剩它一个才算） */
export function reviveChainForNode(chainsAttr: string | null | undefined, nodeId: string): string | null {
    let best: string | null = null;
    for (const [wireId, rec] of Object.entries(parseChains(chainsAttr))) {
        if (rec.nodes.length !== 1 || rec.nodes[0] !== nodeId) continue;
        if (best == null || compareWireIds(wireId, best) > 0) best = wireId;
    }
    return best;
}

/** 经过这个节点的线：线号列表，照属性里的先后（读的时候清洗过：坏掉的条目不算线）。取消、换起点、拾回时
 *  判「这个节点是不是只属于这一条线」用——同时属于别的线的节点，摘了标记别的线就少了这个词 */
export function chainsWithNode(chainsAttr: string | null | undefined, nodeId: string): string[] {
    const out: string[] = [];
    for (const [wireId, rec] of Object.entries(parseChains(chainsAttr))) {
        if (rec.nodes.includes(nodeId)) out.push(wireId);
    }
    return out;
}
