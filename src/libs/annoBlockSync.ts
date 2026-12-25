// 批注存成文档里的块（2026-12-03 bear 定）：取数与编排——落块、写块、删块、盯着批注块上的事务、把旧批注转成块。
// 纯函数在 annoBlock.ts；接进创建/编辑/删除链在 Annotations.ts。
// 契约（tests/unit/annoBlockSync.test.ts 用假内核锁；内核本身的行为由 tests/contract/anno-block-crud.test.ts 对真内核锁）：
// - 落块失败一律回空串 / false，调用方照老形态走，不留半截：先写批注记录、后落块，块没落成只是没有 bid
// - 块里的正文变了 → 所有宿主块上的记录一起换，改了字才刷时间（按日期归档靠时间搬家）；和记录一样的（只改了格式）不动
// - 批注块被删 → 等一拍（ANNO_BLOCK_REMOVE_DELAY_MS）再问内核块还在不在：不在才删批注；还在（拖动、
//   剪切后马上粘回）就按内容对齐一次。插件自己删的块先从索引里摘掉，不会反过来再报
// - 分辨「内核广播回来的是自己刚写的那一下」还是「用户真的改了」靠比内容：自己往块里写了什么就记着，
//   广播回来时块里的内容和记的一样就是回声。不用时间窗，手快也不会漏掉用户的修改
// - 索引里没有的块（冷启动、宿主没过过插件这一遍）：按页面找它所在的批注块，补登记后再挑事件
// - 块被用户挪到别处、或删了又用 ⌘Z 撤回：记录已经不认它了，它就是一段带两个无害属性的普通引述，不去动它
//   （判「孤儿」要宿主都渲染出来，虚拟滚动下会把合法的批注块误判，所以不做自动降级）
import { siyuan } from "./utils";
import { ANNOTATIONS_ATTR, findAnnotation, isBlockId, parseAnnotations, updateAnnotation } from "./annotationsAttr";
import { ANNO_BLOCK_HOST_ATTR, ANNO_BLOCK_ID_ATTR, annoBlockEvents, annoBlockMarkdown, annoHostAnchorOf, annoInsertAnchor, annoTextFromBlockKramdown, sameAnnoText, type AnnoWatch, type BlockOp } from "./annoBlock";
import { debugLog } from "./logUtils";

/** 块里改了字之后，这么多时间内连着的几下合成一次同步 */
export const ANNO_BLOCK_CHANGE_DEBOUNCE_MS = 400;
/** 批注块被删之后，等多久再问内核它还在不在 */
export const ANNO_BLOCK_REMOVE_DELAY_MS = 1500;

interface Watch extends AnnoWatch {
    /** 批注块自己的块 id（容器；子块的条目也指向它） */
    bid: string;
}

/** 正在盯着的块：批注块自己 + 里面的段 → 哪条批注 */
const watched = new Map<string, Watch>();
/** 批注 id → 批注块 id */
const bidOfAnno = new Map<string, string>();
/** 插件最近一次往这个块里写的正文（分辨回声用，见文件头） */
const selfWrote = new Map<string, string>();

const blank = (s: string | null | undefined): boolean => (s ?? "").replace(/^[\n\u200b]+|[\n\u200b]+$/g, "").trim() === "";

function indexContainer(bid: string, annoId: string): void {
    watched.set(bid, { annoId, container: true, bid });
    bidOfAnno.set(annoId, bid);
}

/** 批注块的 kramdown 里每个 `{: id="…"` 是它里面的一个块（段、列表、嵌套引述…），一起盯上 */
function indexFromKramdown(bid: string, annoId: string, kramdown: string): void {
    indexContainer(bid, annoId);
    for (const m of kramdown.matchAll(/\{: id="(\d{14}-[0-9a-z]{7})"/g)) {
        if (m[1] !== bid) watched.set(m[1], { annoId, container: false, bid });
    }
}

/** 这个块和它里面的段都不盯了 */
function forgetBlock(bid: string): void {
    const annoId = watched.get(bid)?.annoId;
    watched.delete(bid);
    for (const [id, w] of watched) if (w.bid === bid) watched.delete(id);
    if (annoId && bidOfAnno.get(annoId) === bid) bidOfAnno.delete(annoId);
    selfWrote.delete(bid);
}

/** 页面上这个块所在的父块（列表项、引述块、超级块、文档）的 id；页面上没有就回空串 */
function parentBlockIdOf(blockId: string): string {
    const el = document.querySelector(`div[data-node-id="${blockId}"]`);
    return (el?.parentElement?.closest("[data-node-id]") as HTMLElement | null)?.getAttribute("data-node-id") ?? "";
}

// ---------------------------------------------------------------------------
// 落块、写块、删块
// ---------------------------------------------------------------------------

/** 宿主的锚文字（给块里那条静态引用用）；宿主读不出来了（删了、在关着的笔记本里）回空串，退回动态引用，不挡落块 */
async function hostAnchorOf(hostId: string): Promise<string> {
    try {
        const kd = (await siyuan.getBlockKramdown(hostId) as { kramdown?: string } | null)?.kramdown ?? "";
        return annoHostAnchorOf(kd);
    } catch {
        return "";
    }
}

async function insertAfter(previousID: string, text: string, annoId: string, hostId: string): Promise<string> {
    const r = (await siyuan.insertBlockAfter(annoBlockMarkdown(text, annoId, hostId, await hostAnchorOf(hostId)), previousID)) as
        | { doOperations?: { id?: string }[] }[]
        | null;
    const bid = r?.[0]?.doOperations?.[0]?.id ?? "";
    if (!isBlockId(bid)) throw new Error("insertBlock 没给新块 id");
    selfWrote.set(bid, text);
    try {
        // 读回来把里面的段也盯上；读不回也不算落块失败（块已经在文档里了，重插会多一块）
        indexFromKramdown(bid, annoId, (await siyuan.getBlockKramdown(bid) as { kramdown?: string } | null)?.kramdown ?? "");
    } catch { /* 下次这个块有变化时按页面补登记 */ }
    return bid;
}

/** 给一条批注落块：插在宿主（选区最后一个块）后面、「紧挨着的本宿主批注块」那一串的末尾。
 *  knownBids=宿主身上已经落了块的批注的块 id（找队尾用）。正文是空的、或内核不收：回空串 */
export async function insertAnnoBlock(text: string, annoId: string, hostId: string, knownBids: Iterable<string>): Promise<string> {
    if (!hostId || blank(text)) return "";
    try {
        const mine = new Set(knownBids);
        let anchor = hostId;
        const parent = parentBlockIdOf(hostId);
        if (parent && mine.size > 0) {
            const kids = ((await siyuan.getChildBlocks(parent)) ?? []).map((b: { id?: string }) => b.id ?? "");
            anchor = annoInsertAnchor(kids, hostId, (id) => mine.has(id));
        }
        try {
            return await insertAfter(anchor, text, annoId, hostId);
        } catch (e) {
            if (anchor === hostId) throw e;
            // 队尾那块刚被挪走：退回贴着宿主
            return await insertAfter(hostId, text, annoId, hostId);
        }
    } catch (e) {
        debugLog("anno_block", `insert failed anno=${annoId} host=${hostId}: ${String(e)}`, "anno");
        return "";
    }
}

/** 气泡里改了批注：把新正文写进它的块（块 id 不变，身份属性照带）。块不在了、不是批注块了、内核不收：false */
export async function writeAnnoBlock(bid: string, text: string): Promise<boolean> {
    if (!bid) return false;
    try {
        const attrs = (await siyuan.getBlockAttrs(bid)) ?? {};
        const annoId = attrs[ANNO_BLOCK_ID_ATTR];
        const hostId = attrs[ANNO_BLOCK_HOST_ATTR];
        if (typeof annoId !== "string" || !annoId || !isBlockId(hostId)) return false;
        await siyuan.updateBlock(bid, annoBlockMarkdown(text, annoId, hostId, await hostAnchorOf(hostId)));
        selfWrote.set(bid, text);
        try {
            indexFromKramdown(bid, annoId, (await siyuan.getBlockKramdown(bid) as { kramdown?: string } | null)?.kramdown ?? "");
        } catch { /* 同上 */ }
        return true;
    } catch (e) {
        debugLog("anno_block", `write failed block=${bid}: ${String(e)}`, "anno");
        return false;
    }
}

/** 气泡里删了批注：块一起删 */
export async function removeAnnoBlock(bid: string): Promise<void> {
    if (!bid) return;
    forgetBlock(bid);
    try {
        await siyuan.deleteBlock(bid);
    } catch (e) {
        debugLog("anno_block", `remove failed block=${bid}: ${String(e)}`, "anno");
    }
}

/** 块里现在的正文；块不在了、读不回来：null */
export async function readAnnoBlockText(bid: string): Promise<string | null> {
    try {
        return annoTextFromBlockKramdown(((await siyuan.getBlockKramdown(bid)) as { kramdown?: string } | null)?.kramdown ?? "");
    } catch {
        return null;
    }
}

/** 一条批注挂在哪些块上：页面上的宿主块 ∪ 索引库兜底（虚拟滚动没渲染出来的）。
 *  批注 id 是「ID」+32 位十六进制，不出现在块 id 和别的字段里，直接拼进 like */
export async function holderIdsOf(annoId: string): Promise<string[]> {
    if (!annoId) return [];
    const ids = new Set<string>();
    document.querySelectorAll(`div[${ANNOTATIONS_ATTR}]`).forEach((div) => {
        if (findAnnotation(div.getAttribute(ANNOTATIONS_ATTR), annoId)) {
            const id = div.getAttribute("data-node-id");
            if (id) ids.add(id);
        }
    });
    try {
        const rows = (await siyuan.sql(
            `select id from blocks where ial like '%custom-tomato-annotations%' and ial like '%${annoId}%' limit 10000`,
        )) as { id?: string }[] | null;
        rows?.forEach((r) => r?.id && ids.add(r.id));
    } catch { /* DOM 侧兜底 */ }
    return [...ids];
}

/** 把块 id 记到这条批注在所有宿主上的记录里，并顺手刷页面上的属性串。
 *  记录里已经就是这个 bid 的宿主不动 */
export async function writeBid(hostIds: readonly string[], annoId: string, bid: string): Promise<boolean> {
    if (hostIds.length === 0 || !isBlockId(bid)) return false;
    let cur: { [id: string]: Record<string, string> } | null = null;
    try {
        cur = await siyuan.batchGetBlockAttrs([...hostIds]);
    } catch { /* 下面按没读到处理 */ }
    if (cur == null) return false;
    const ops: { id: string; attrs: Record<string, string> }[] = [];
    for (const id of hostIds) {
        const attr = cur[id]?.[ANNOTATIONS_ATTR];
        if (!findAnnotation(attr, annoId)) continue;
        const next = updateAnnotation(attr, annoId, { bid });
        if (next !== attr) ops.push({ id, attrs: { [ANNOTATIONS_ATTR]: next } });
    }
    try {
        if (ops.length > 0) await siyuan.batchSetBlockAttrs(ops);
    } catch { /* 读回验证兜住 */ }
    // 写成败用读回验证判定（写成功但回执是空的 API 不能拿返回值判失败）。
    // 宿主已被他端删了、或者宿主上根本没有这条批注（传错宿主、条目早被删过）：没有可写的，不算失败
    let after: { [id: string]: Record<string, string> } | null = null;
    try {
        after = await siyuan.batchGetBlockAttrs([...hostIds]);
    } catch { /* 同上 */ }
    const written = after != null && hostIds.every((id) => {
        const entry = after![id] == null ? undefined : findAnnotation(after![id]?.[ANNOTATIONS_ATTR], annoId);
        return after![id] == null || entry == null || entry.bid === bid;
    });
    if (!written) return false;
    for (const id of hostIds) {
        const v = after?.[id]?.[ANNOTATIONS_ATTR];
        document.querySelectorAll(`div[data-node-id="${id}"]`).forEach((div) => {
            if (v) div.setAttribute(ANNOTATIONS_ATTR, v);
            else div.removeAttribute(ANNOTATIONS_ATTR);
        });
    }
    return true;
}

// ---------------------------------------------------------------------------
// 盯着：登记
// ---------------------------------------------------------------------------

/** 宿主块每回过插件（Annotations.syncDiv）时调：它身上已经落了块的批注，把块盯上。零接口调用 */
export function watchAnnoBlocks(div: HTMLElement): void {
    for (const e of parseAnnotations(div.getAttribute(ANNOTATIONS_ATTR))) {
        if (isBlockId(e.bid)) indexContainer(e.bid, e.id);
    }
}

/** 页面上所有批注块扫一遍：块自己 + 里面现在的段都盯上（文档加载完、切换页签之后调一回） */
export function scanAnnoBlocks(root: ParentNode): void {
    root.querySelectorAll(`div[${ANNO_BLOCK_ID_ATTR}]`).forEach((el) => {
        const bid = el.getAttribute("data-node-id") ?? "";
        const annoId = el.getAttribute(ANNO_BLOCK_ID_ATTR) ?? "";
        if (!isBlockId(bid) || !annoId) return;
        indexContainer(bid, annoId);
        el.querySelectorAll("[data-node-id]").forEach((c) => {
            const cid = c.getAttribute("data-node-id") ?? "";
            if (isBlockId(cid)) watched.set(cid, { annoId, container: false, bid });
        });
    });
}

// ---------------------------------------------------------------------------
// 盯着：事务来了
// ---------------------------------------------------------------------------

export interface AnnoBlockHandlers {
    /** 块里的正文换了，记录也已经跟着换了（页面上的属性串由这里的人刷） */
    onTextChanged: (annoId: string, text: string) => Promise<void> | void;
    /** 批注块被删了：把这条批注整个删掉（摘标记、删记录） */
    onRemoved: (annoId: string) => Promise<void> | void;
}

/** 广播体两路形态：data=事务数组（每项含 doOperations）或已解包（NoteBox 同款） */
function opsOf(detail: unknown): BlockOp[] {
    const d = (detail as { data?: unknown } | null)?.data;
    const txs: unknown[] = Array.isArray(d) ? d : [d ?? detail];
    return txs.flatMap((t) => ((t as { doOperations?: BlockOp[] } | null)?.doOperations ?? [])) as BlockOp[];
}

/** 这批操作里有索引里没有的块：它还在页面上，就找它所在的批注块补登记 */
function adoptFromPage(ops: readonly BlockOp[]): void {
    for (const op of ops) {
        if (!op?.id || watched.has(op.id)) continue;
        const box = document.querySelector(`div[data-node-id="${op.id}"]`)?.closest(`div[${ANNO_BLOCK_ID_ATTR}]`);
        const bid = box?.getAttribute("data-node-id") ?? "";
        const annoId = box?.getAttribute(ANNO_BLOCK_ID_ATTR) ?? "";
        if (!isBlockId(bid) || !annoId) continue;
        indexContainer(bid, annoId);
        watched.set(op.id, { annoId, container: false, bid });
    }
}

/** 块里的正文写回这条批注在所有宿主上的记录；记录里没有这条批注了（删过）就不再盯这个块。
 *  和记录一样的（只改了格式）、或者正是插件自己刚写进去的：不动 */
async function syncFromBlock(annoId: string): Promise<void> {
    const bid = bidOfAnno.get(annoId);
    if (!bid) return;
    let kramdown: string;
    try {
        kramdown = ((await siyuan.getBlockKramdown(bid)) as { kramdown?: string } | null)?.kramdown ?? "";
    } catch {
        return; // 这回读不出来：下回有变化再同步
    }
    if (!kramdown) return;
    indexFromKramdown(bid, annoId, kramdown);
    const text = annoTextFromBlockKramdown(kramdown);
    const own = selfWrote.get(bid);
    if (own != null) {
        selfWrote.delete(bid);
        if (sameAnnoText(own, text)) return;
    }
    const ids = await holderIdsOf(annoId);
    if (ids.length === 0) {
        forgetBlock(bid);
        return;
    }
    let cur: { [id: string]: Record<string, string> } | null = null;
    try {
        cur = await siyuan.batchGetBlockAttrs(ids);
    } catch { /* 下回再同步 */ }
    if (cur == null) return;
    const editedAt = Date.now();
    const ops: { id: string; attrs: Record<string, string> }[] = [];
    for (const id of ids) {
        const attr = cur[id]?.[ANNOTATIONS_ATTR];
        const entry = findAnnotation(attr, annoId);
        if (!entry) continue;
        const changed = !sameAnnoText(entry.text, text);
        if (!changed && entry.bid === bid) continue;
        ops.push({ id, attrs: { [ANNOTATIONS_ATTR]: updateAnnotation(attr, annoId, changed ? { text, time: editedAt, bid } : { bid }) } });
    }
    if (ops.length === 0) return;
    try {
        await siyuan.batchSetBlockAttrs(ops);
    } catch { /* 读回验证兜住 */ }
    let after: { [id: string]: Record<string, string> } | null = null;
    try {
        after = await siyuan.batchGetBlockAttrs(ids);
    } catch { /* 同上 */ }
    const written = after != null && ids.every((id) =>
        after![id] == null
        || findAnnotation(after![id]?.[ANNOTATIONS_ATTR], annoId)?.bid === bid && sameAnnoText(findAnnotation(after![id]?.[ANNOTATIONS_ATTR], annoId)?.text ?? "", text));
    if (!written) return;
    await handlersRef?.onTextChanged(annoId, text);
}

let handlersRef: AnnoBlockHandlers | null = null;
let unbind: (() => void) | null = null;

export interface AnnoSyncOptions {
    /** 写回记录的排队通道（Annotations.enqueue）：批注的创建/编辑/删除都是「读旧串→改→整串写回」，
     *  走同一条链轮流来，块里改字的写回才不会和气泡里正在进行的保存互相覆盖。不给就直接跑 */
    serialize?: <T>(job: () => Promise<T>) => Promise<T>;
}

/** 挂上事务监听（Annotations.onload 调一次）；返回解绑函数：摘监听、作废没到点的计时器 */
export function bindAnnoBlockSync(
    bus: {
        on: (name: string, cb: (e: { detail: unknown }) => void) => void;
        off: (name: string, cb: (e: { detail: unknown }) => void) => void;
    },
    handlers: AnnoBlockHandlers,
    opts?: AnnoSyncOptions,
): () => void {
    unbind?.();
    handlersRef = handlers;
    const pendingChanged = new Set<string>();
    const pendingRemoved = new Map<string, string>();
    let changeTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    let active = true;
    const run = <T>(job: () => Promise<T>): Promise<T> => (opts?.serialize ? opts.serialize(job) : job());

    const flushChanged = async (): Promise<void> => {
        const batch = [...pendingChanged];
        pendingChanged.clear();
        for (const annoId of batch) {
            try {
                await run(() => syncFromBlock(annoId));
            } catch (e) {
                debugLog("anno_block", `sync failed anno=${annoId}: ${String(e)}`, "anno");
            }
        }
    };
    const flushRemoved = async (): Promise<void> => {
        const batch = [...pendingRemoved];
        pendingRemoved.clear();
        for (const [annoId, bid] of batch) {
            let alive: boolean;
            try {
                alive = await siyuan.checkBlockExist(bid);
            } catch {
                continue; // 问不出来就当还在，宁可不删
            }
            debugLog("anno_block", `removed check anno=${annoId} block=${bid} alive=${alive}`, "anno");
            if (alive) {
                // 挪了个位置、或者剪切后马上粘回：不算删，按块里的内容对齐一次
                try {
                    await run(() => syncFromBlock(annoId));
                } catch (e) {
                    debugLog("anno_block", `sync failed anno=${annoId}: ${String(e)}`, "anno");
                }
                continue;
            }
            forgetBlock(bid);
            try {
                await handlersRef?.onRemoved(annoId);
            } catch (e) {
                debugLog("anno_block", `remove notify failed anno=${annoId}: ${String(e)}`, "anno");
            }
        }
    };

    const onWs = (e: { detail: unknown }): void => {
        if (!active) return;
        const ops = opsOf(e?.detail);
        if (ops.length === 0) return;
        adoptFromPage(ops);
        const events = annoBlockEvents(ops, watched);
        if (events.some((ev) => ev.kind === "removed")) {
            // 删块是低频事件，留一条痕：广播里是什么、认成了什么（排查「删了块批注没跟着删」看这里）。
            // 注意 ops 必须是内核广播的原样——getDoOperations 以前会就地改写广播对象，见 blockUtils.ts
            debugLog("anno_block", `ws ${(ops ?? []).map((o) => `${o?.action}:${o?.id}`).join(",")} → ${events.map((ev) => `${ev.annoId}:${ev.kind}`).join(",")}`, "anno");
        }
        for (const ev of events) {
            if (ev.kind === "removed") {
                const bid = bidOfAnno.get(ev.annoId);
                if (!bid) continue;
                pendingChanged.delete(ev.annoId);
                pendingRemoved.set(ev.annoId, bid);
            } else if (!pendingRemoved.has(ev.annoId)) {
                pendingChanged.add(ev.annoId);
            }
        }
        if (pendingChanged.size > 0) {
            clearTimeout(changeTimer);
            changeTimer = setTimeout(() => void flushChanged(), ANNO_BLOCK_CHANGE_DEBOUNCE_MS);
        }
        if (pendingRemoved.size > 0) {
            clearTimeout(removeTimer);
            removeTimer = setTimeout(() => void flushRemoved(), ANNO_BLOCK_REMOVE_DELAY_MS);
        }
    };
    bus.on("ws-main", onWs);
    unbind = () => {
        if (!active) return;
        active = false;
        bus.off("ws-main", onWs);
        clearTimeout(changeTimer);
        clearTimeout(removeTimer);
        pendingChanged.clear();
        pendingRemoved.clear();
        // 只清自己这一代的：旧代的解绑晚于新代挂载时（reload 的收尾顺序），别把新代的处理器清掉
        if (handlersRef === handlers) handlersRef = null;
    };
    return unbind;
}

/** 卸载、关插件：索引、回声记录、监听、计时器全清 */
export function resetAnnoBlockSync(): void {
    unbind?.();
    unbind = null;
    watched.clear();
    bidOfAnno.clear();
    selfWrote.clear();
}

// ---------------------------------------------------------------------------
// 旧批注转成块
// ---------------------------------------------------------------------------

/** 把一批还没落块的批注（当前文档里、条目没有 bid 的）逐条落成块，并把块 id 记回记录。
 *  rows=宿主块 id + 它的批注属性串（annoCollect.fetchCollectRows 的形态）。正文是空的（纯划线）不转。
 *  一条批注挂在好几个块上时贴着最后一个宿主落（宿主在页面上就按文档序排，不在的排后面），所有宿主的记录都记上块 id。
 *  返回转成了几条 */
export async function convertAnnosToBlocks(rows: readonly { id: string; v: string | null }[]): Promise<number> {
    // 批注 id → 宿主块 id（首见序）+ 正文
    const hostsOf = new Map<string, string[]>();
    const textOf = new Map<string, string>();
    for (const r of rows ?? []) {
        if (!r?.id) continue;
        for (const e of parseAnnotations(r.v)) {
            if (isBlockId(e.bid) || blank(e.text)) continue;
            const hs = hostsOf.get(e.id) ?? [];
            if (!hs.includes(r.id)) hs.push(r.id);
            hostsOf.set(e.id, hs);
            textOf.set(e.id, e.text);
        }
    }
    // 宿主身上已经落了块的批注（找队尾用）：开转前就有的 + 这一轮里刚落成的
    const known = new Set<string>();
    for (const r of rows ?? []) {
        for (const e of parseAnnotations(r?.v)) if (isBlockId(e.bid)) known.add(e.bid);
    }
    const posOf = (id: string): number => {
        const els = [...document.querySelectorAll(`div[${ANNOTATIONS_ATTR}]`)];
        return els.findIndex((el) => el.getAttribute("data-node-id") === id);
    };
    let done = 0;
    for (const [annoId, hosts] of hostsOf) {
        const last = [...hosts].sort((a, b) => posOf(a) - posOf(b)).pop() ?? "";
        const bid = await insertAnnoBlock(textOf.get(annoId) ?? "", annoId, last, known);
        if (!bid) continue;
        if (!(await writeBid(hosts, annoId, bid))) continue;
        known.add(bid);
        done++;
    }
    return done;
}
