// 闪卡模式判定（思源 3.9.0 把闪卡整套重写了，新旧两套机制并存）。番茄、渐进两个插件共用的底座。
// 全插件只有这一个地方判「现在是不是 3.9.0 新机制」：探一次 POST /api/flashcard/getMigrationStatus，
// 结论挂在 window.__syFlashMode 上，两个插件共用一份（两个插件各打各的包，模块级变量每个包一份，
// 只有 window 是共用的——先例 cardPanelSections.ts）。
// 四种结果（设计稿 01 的 1.1、1.2；非 Active 三种状态在真内核上实测过，build/非新机制实例/）：
//   legacy-kernel  思源 3.8 及更早：探针拿到的是「接口不存在」（HTTP 404，或者 200 加空正文）→ 全走老代码
//   v2-legacy      3.9.0，迁移状态 Legacy                                  → 全走老代码（新接口的写被内核拒，读也看不见旧卡）
//   v2-active      3.9.0，迁移状态 Active                                  → 接口走 flashApi
//   v2-pending     3.9.0，迁移状态 Preparing / LegacyDiverged / 没见过的状态名 → 读和写都走老路（新旧接口的写都被内核拒）
// 接口分流的唯一入口是 isV2Active()，写法固定 withV2(() => 新路, () => 老路)。别拿版本号分流。
// ⚠文件顶层不碰 window、document：番茄的契约测试跑在 node 里，顶层一碰就炸。第一次调函数才去取
//   globalThis.window，取不到退回模块级变量。
import type { EventBus } from "siyuan";
import { siyuan } from "./siyuanApi";
import { debugLog } from "./logUtils";
import { tomatoI18n } from "../tomatoI18n";

export type FlashMode = "legacy-kernel" | "v2-legacy" | "v2-active" | "v2-pending";

// 思源 3.9.0 的事件类型表补丁：下面这些事件名不在 siyuan 包自带的类型里（node_modules/siyuan/siyuan.d.ts
// 搜不到 flashcard-review-）。IEventBusMap 是个 interface，这里用声明合并补进去，别的模块照常写
// eventBus.on("flashcard-review-card-shown", …)，不用 as any。
// 值是 detail 的形状（不是 CustomEvent）。session-started、card-shown、rating-completed、undone 四个的字段是
// 读源码读到的，都写成可选；answer-revealed、rating-submitted、session-ended 三个字段没细读过，写成宽松的，
// 不编字段（03 修订 1-4）。
declare module "siyuan" {
    interface IEventBusMap {
        /** 适配层自己只用的探针事件：探一条插件事件总线还活着没有（isEventBusAlive） */
        "sy-flash-ping": Record<string, never>;
        /** 模式变了（模式的字符串变了，或者「探不出来先顶着的」换成了确定结论） */
        "sy-flash-mode-changed": { mode: FlashMode; prev: FlashMode | null };
        /** 复习面变了（模块 4 的跟踪器发；形状只有它自己知道，这里定宽松的） */
        "sy-review-surface-change": { changed: unknown[] };
        /** 复习面里的内容动了、面没变（模块 4 的跟踪器发） */
        "sy-review-surface-dom": { changed: unknown[] };
        /** 思源 3.9.0：新复习界面开会话（只在全新开、不是接续时发） */
        "flashcard-review-session-started": {
            sessionID?: string; reviewSetID?: string; reviewMode?: string; cardCount?: number;
        };
        /** 思源 3.9.0：翻到一张卡 */
        "flashcard-review-card-shown": {
            cardID?: string; sourceID?: string; sourceType?: string;
            sessionID?: string; reviewSetID?: string; reviewMode?: string; face?: "front";
        };
        /** 思源 3.9.0：显示答案（字段没细读） */
        "flashcard-review-answer-revealed": { [key: string]: unknown };
        /** 思源 3.9.0：评分已提交（字段没细读） */
        "flashcard-review-rating-submitted": { [key: string]: unknown };
        /** 思源 3.9.0：评分成功（内核回包之后才发） */
        "flashcard-review-rating-completed": {
            cardID?: string; rating?: string; reviewMode?: string;
            beforeState?: { state?: string; [key: string]: unknown };
            afterState?: { state?: string; [key: string]: unknown };
        };
        /** 思源 3.9.0：撤销上一次评分 */
        "flashcard-review-undone": { cardID?: string; reviewMode?: string };
        /** 思源 3.9.0：会话结束（字段没细读） */
        "flashcard-review-session-ended": { [key: string]: unknown };
    }
}

/** 复习面跟踪器的版本号（模块 4 用：window 上那份跟踪器是哪一版代码建的）。两个插件共用同一个值，
 *  只在跟踪器的数据结构变了的时候才改——改它那天两个插件要一起发版，不然一个新一个旧会来回重建。 */
export const SY_FLASH_TRACKER_VERSION: number = 1;

const PROBE_URL = "/api/flashcard/getMigrationStatus";
const WIN_KEY = "__syFlashMode";
const MODE_EVENT = "sy-flash-mode-changed";
const PING_EVENT = "sy-flash-ping";

// 各档缓存时长（毫秒）。探不出来（网络错、正文不空的坏回包、code≠0）不算结论，
// 3 秒后重探；3.8 内核的「接口不存在」（HTTP 404，或者 200 加空正文）是确定结论，5 分钟；Legacy、pending 30 秒；Active 60 秒。
const TTL_LEGACY_KERNEL_MS = 5 * 60 * 1000;
const TTL_TRANSIENT_MS = 3 * 1000;
const TTL_LEGACY_MS = 30 * 1000;
const TTL_ACTIVE_MS = 60 * 1000;
const TTL_PENDING_MS = 30 * 1000;

// 非 Active 状态下写接口被拒的两句原话（kernel/model/flashcard_v2.go:399-420；真内核实测一字不差）。
// 新接口、旧接口的写都会回（Preparing、LegacyDiverged 下旧接口改走兼容层），回包是 HTTP 200 加 code:-1，
// 不是 HTTP 错误码。另有第三句 another flashcard migration is already preparing，只在卡在 Preparing 时
// 用户点确认框的「确定」才出现（思源前端调的 activateMigration），适配层不调那个接口，这里不认。
const REJECT_NOT_ACTIVE = "flashcard v2 migration is not active";
const REJECT_DIVERGED = "legacy flashcard data diverged after v2 activation";

/** callFull 的回包形状 */
type ProbeResp = { code?: number; msg?: string; data?: any };
/** 探针拿回来的东西：callFull 正常回包给 kind="resp"、resp，抛错给 kind="error"、error
 *  （用字符串当标记、不用 true/false：本仓 tsc 没开 strict，布尔值当不了判别字段） */
export type ProbeOutcome =
    | { kind: "resp"; resp: ProbeResp }
    | { kind: "error"; error: unknown };

/** 一档结论的全文：classifyProbe 只对外给 mode、ttlMs，后两项缓存自己用 */
interface ProbeClass {
    mode: FlashMode;
    ttlMs: number;
    transient: boolean;    // 这次结论是不是「探不出来先顶着的」
    state: string;         // 内核回的状态名原文，探不出来是空串
}

type ModeCallback = (mode: FlashMode, prev: FlashMode | null) => void;
type ModeEvent = { mode: FlashMode; prev: FlashMode | null };

/** 挂在 window 上的模式缓存 */
interface FlashModeCache {
    mode: FlashMode | null;    // 还没探过是 null（peekFlashMode 据此回 null）
    state: string;             // 内核回的状态名原文（Legacy / Active / Preparing / LegacyDiverged…），探不出来是空串
    probedAt: number;
    ttlMs: number;
    transient: boolean;        // 这次探针的结论是不是「探不出来先顶着的」
    inflight: Promise<FlashMode> | null;
    buses: Map<EventBus, Set<ModeCallback>>;   // 订了模式变化的回调，按事件总线分组；通知时往各条总线上发 sy-flash-mode-changed
    notified: Set<string>;     // noteWriteRejected 提示过的报错原话（每句每个会话只提示一次）
}

/** 没有 window 时（契约测试跑在 node 里）用的模块级兜底 */
let fallbackCache: FlashModeCache | null = null;

function newCache(): FlashModeCache {
    return {
        mode: null, state: "", probedAt: 0, ttlMs: TTL_TRANSIENT_MS, transient: true, inflight: null,
        buses: new Map(), notified: new Set(),
    };
}

/** 取模式缓存：两个插件谁先用谁建，后来者直接用 window 上那份；字段缺就补（两个插件版本不一致时，
 *  window 上那份可能是旧代码建的）。文件顶层不调它，第一次调对外函数时才取 window。 */
function store(): FlashModeCache {
    const win = (globalThis as { window?: unknown }).window;
    const holder: Record<string, unknown> | null = win && typeof win === "object" ? win as Record<string, unknown> : null;
    let s = (holder ? holder[WIN_KEY] : fallbackCache) as FlashModeCache | undefined;
    if (!s || typeof s !== "object") {
        s = newCache();
        if (holder) holder[WIN_KEY] = s;
        else fallbackCache = s;
        return s;
    }
    if (!(s.buses instanceof Map)) s.buses = new Map();
    if (!(s.notified instanceof Set)) s.notified = new Set();
    if (s.mode !== null && typeof s.mode !== "string") s.mode = null;
    if (typeof s.state !== "string") s.state = "";
    // 探针时间、时长不是正常的数：补成「还没探过」「占位那一档的时长」
    if (!Number.isFinite(s.probedAt)) s.probedAt = 0;
    if (!(Number.isFinite(s.ttlMs) && s.ttlMs > 0)) s.ttlMs = TTL_TRANSIENT_MS;
    // transient 要等时长补完再推：时长补成了占位的 3 秒，结论就得按「占位」算（先推的话会拿坏值算出一个「确定结论」）
    if (typeof s.transient !== "boolean") s.transient = !(s.ttlMs > TTL_TRANSIENT_MS);
    if (!s.inflight || typeof s.inflight.then !== "function") s.inflight = null;
    return s;
}

/** callFull 抛的传输错（siyuanApi 的 EndpointTransportError）：按形状认，不靠 instanceof。
 *  emptyBody 只有 badJson 才有意义：2xx 的正文去掉首尾空白后是空的 */
function transportOf(error: unknown): { kind: string; status: number; emptyBody: boolean } | null {
    if (!error || typeof error !== "object") return null;
    const e = error as { name?: unknown; kind?: unknown; status?: unknown; emptyBody?: unknown };
    if (e.name !== "EndpointTransportError") return null;
    return {
        kind: String(e.kind ?? ""),
        status: typeof e.status === "number" ? e.status : 0,
        // 另一个插件的包里可能还是老代码的 callFull，抛的错上没有这个字段：没有就当「正文不空」
        emptyBody: e.emptyBody === true,
    };
}

function classify(outcome: ProbeOutcome): ProbeClass {
    // 探不出来：不算结论。没有旧缓存就先当 legacy-kernel 用着，3 秒后重探
    const transient: ProbeClass = { mode: "legacy-kernel", ttlMs: TTL_TRANSIENT_MS, transient: true, state: "" };
    if (!outcome) return transient;
    if (outcome.kind === "error") {
        const t = transportOf(outcome.error);
        // 3.8 及更早的内核没有这个接口，两种回法都是确定结论：
        //  · HTTP 404——请求不带 Accept-Encoding（curl 默认不带）；
        //  · 200 加空正文——请求带 Accept-Encoding: gzip（浏览器发的都带）时，路由没匹配上的接口回的就是这样（3.8.12、
        //    3.9.0 实例上都量到过；从回包头看是内核全局的压缩中间件 kernel/server/gzip.go:14-19 把 404 盖成了 200；
        //    03 修订 1-11）。真浏览器里插件拿到的就是这一种。
        // 只认 404 的话，真 3.8 上会一直停在「探不出来」的 3 秒占位上。2xx 且正文不空的（登录墙的 HTML 之类）不算，落到下面
        const gone = !!t && (
            (t.kind === "http" && t.status === 404)
            || (t.kind === "badJson" && t.status === 200 && t.emptyBody)
        );
        if (gone) {
            return { mode: "legacy-kernel", ttlMs: TTL_LEGACY_KERNEL_MS, transient: false, state: "" };
        }
        return transient;    // 网络错、坏回包（正文不空，或者状态不是 200）、别的错
    }
    const resp = outcome.resp;
    if (!resp || resp.code !== 0) return transient;    // code≠0：内核这个接口等不下去（请求被取消）或者查状态出错才回 -1（kernel/model/flashcard_v2.go:261-264、kernel/api/flashcard.go:148-153，原文没抓到过）；5xx 也走这
    const state = typeof resp.data?.state === "string" ? resp.data.state : "";
    switch (state) {
        case "Legacy":
            return { mode: "v2-legacy", ttlMs: TTL_LEGACY_MS, transient: false, state };
        case "Active":
            return { mode: "v2-active", ttlMs: TTL_ACTIVE_MS, transient: false, state };
        default:
            // Preparing、LegacyDiverged、没见过的状态名都归 v2-pending：最保守的对待（读和写都走老路）对它是安全的
            return { mode: "v2-pending", ttlMs: TTL_PENDING_MS, transient: false, state };
    }
}

/** 纯函数：探针结果 → 模式和缓存时长。全插件只在这里查表，单测就测它。
 *  探不出来的那一档（网络错、正文不空的坏回包、code≠0、别的错）回 "legacy-kernel" 加 3 秒——这是「没有旧缓存先顶着」
 *  的默认值；有旧缓存时沿用旧缓存，那一步在 applyOutcome 里做。 */
export function classifyProbe(outcome: ProbeOutcome): { mode: FlashMode; ttlMs: number } {
    const { mode, ttlMs } = classify(outcome);
    return { mode, ttlMs };
}

function isExpired(s: FlashModeCache): boolean {
    return s.mode === null || Date.now() - s.probedAt >= s.ttlMs;
}

/** 把一档结论写进缓存；该通知的 notify。 */
function applyOutcome(outcome: ProbeOutcome): FlashMode {
    const c = classify(outcome);
    const s = store();
    const prev = s.mode;
    const wasTransient = s.transient;
    // 探不出来：有旧缓存先沿用旧缓存的模式和状态名，只把时长缩到 3 秒好重探
    const keepOld = c.transient && s.mode !== null;
    s.mode = keepOld ? s.mode : c.mode;
    s.state = keepOld ? s.state : c.state;
    s.ttlMs = c.ttlMs;
    s.transient = c.transient;
    s.probedAt = Date.now();
    const mode = s.mode as FlashMode;
    debugLog("flashMode", `探针：${c.transient ? "探不出来" : "确定"} → ${mode}（内核状态 ${s.state || "无"}），缓存 ${c.ttlMs}ms`, "flashmode");
    // 模式变了要通知；模式的字符串没变、可结论从「占位」换成了「确定」的（transient 从 true 变成 false）也算一次
    if (prev !== mode || (wasTransient && !s.transient)) notify(mode, prev);
    return mode;
}

async function probe(): Promise<FlashMode> {
    // 探针失败一律吞掉、走老路，不往外抛
    try {
        let outcome: ProbeOutcome;
        try {
            outcome = { kind: "resp", resp: await siyuan.callFull(PROBE_URL, {}) };
        } catch (error) {
            outcome = { kind: "error", error };
        }
        return applyOutcome(outcome);
    } catch (error) {
        debugLog("flashMode", `探针出错（已吞，按 legacy-kernel 用着）: ${error}`, "flashmode");
        return "legacy-kernel";
    }
}

/** 往每条还活着的事件总线上发 sy-flash-mode-changed；已经销毁的总线顺手从登记表里摘掉。 */
function notify(mode: FlashMode, prev: FlashMode | null): void {
    const s = store();
    for (const bus of [...s.buses.keys()]) {
        if (!isEventBusAlive(bus)) {
            s.buses.delete(bus);
            continue;
        }
        try {
            bus.emit(MODE_EVENT, { mode, prev });
        } catch (error) {
            // 通知不出去不能连累模式本身：结论已经写进缓存了，照常交出去
            debugLog("flashMode", `模式变化没通知出去: ${error}`, "flashmode");
        }
    }
}

/** 探（或用缓存）。全插件只从这里拿模式：缓存没过期直接回，过期了重新探、调用方等新结果；
 *  探针请求共用一个在途的（两个插件、多个调用方同时来只发一次）。 */
export function getFlashMode(): Promise<FlashMode> {
    const s = store();
    if (s.inflight) return s.inflight;
    if (!isExpired(s)) return Promise.resolve(s.mode as FlashMode);
    const p = probe().finally(() => {
        if (store().inflight === p) store().inflight = null;
    });
    s.inflight = p;
    return p;
}

/** 预热：发一次探针，不等结果，失败吞掉。插件 onload 里调。 */
export function preheatFlashMode(): void {
    getFlashMode().catch(error => debugLog("flashMode", `预热探针出错（已吞）: ${error}`, "flashmode"));
}

/** 同步读缓存，没探过回 null（并顺手发起一次探针，不等）。给菜单回调、同步建钮、观察器用。 */
export function peekFlashMode(): FlashMode | null {
    const s = store();
    if (s.inflight || !isExpired(s)) return s.mode;
    // 没探过、或者缓存过期了：顺手发起一次探针，这次先按手里的值答（过期的那种答旧值）
    preheatFlashMode();
    return s.mode;
}

/** 是不是「确定的 3.8 内核」：探针拿到的是「接口不存在」——HTTP 404，或者 200 加空正文（真浏览器里拿到的是后一种，
 *  03 修订 1-11）。探不出来先顶 3 秒的占位值 peekFlashMode() 也回 "legacy-kernel"，那种不算。给拆全局观察器用（模块 4）。 */
export function isLegacyKernelConfirmed(): boolean {
    const s = store();
    return s.mode === "legacy-kernel" && !s.transient;
}

/** 是不是 3.9.0 新机制。所有接口分流的唯一入口。 */
export async function isV2Active(): Promise<boolean> {
    return (await getFlashMode()) === "v2-active";
}

/** 新旧二选一的标准写法：模式是 v2-active 才跑 v2()，否则跑 legacy()。
 *  v2() 自己抛错：不退回老路，把错原样往外抛（新路多半是「先查后写」，出错时不知道停在哪一步，
 *  再跑一遍老路轻则重复做、重则在新机制下做出旧式的卡；先做了一步再调适配层的调用处自己用 try/catch 兜）。 */
export async function withV2<T>(v2: () => Promise<T>, legacy: () => Promise<T>): Promise<T> {
    return (await isV2Active()) ? v2() : legacy();
}

/** 作废缓存、立刻重探（不等结果）。写接口回门控报错、页面上冒出新复习界面而缓存不是 v2-active 时调。 */
export function invalidateFlashMode(reason: string): void {
    const s = store();
    debugLog("flashMode", `作废缓存重探：${reason}（旧值 ${s.mode ?? "无"}）`, "flashmode");
    // 作废 = 这份结论不再信：清掉模式和状态名。重探要是探不出来，就按「没有旧缓存」顶一个 legacy-kernel（走老路），
    // 不拿作废掉的那份顶
    s.mode = null;
    s.state = "";
    s.probedAt = 0;
    preheatFlashMode();
}

/** 认两句门控报错；认出来就作废缓存、提示一次（每句每个会话一次）并返回 true。 */
export function noteWriteRejected(resp: { code?: number; msg?: string }): boolean {
    const msg = typeof resp?.msg === "string" ? resp.msg.trim() : "";
    if (msg !== REJECT_NOT_ACTIVE && msg !== REJECT_DIVERGED) return false;
    invalidateFlashMode(`写接口被拒：${msg}`);
    const s = store();
    if (s.notified.has(msg)) return true;
    s.notified.add(msg);
    siyuan.pushMsg(tomatoI18n.闪卡数据还在迁移暂时改不了)
        .catch(error => debugLog("flashMode", `提示「闪卡数据还在迁移」没发出去: ${error}`, "flashmode"));
    return true;
}

/** 模式一变就通知；模式的字符串没变、可结论从「瞬态占位」换成了「确定」的也算一次。回调挂在传进来的这条插件
 *  事件总线上：插件卸载、重载时思源把总线销毁，回调自动失效，不用谁记得退订。返回的退订函数只给同一个实例里
 *  想中途不订的地方用。 */
export function onFlashModeChanged(eventBus: EventBus, cb: ModeCallback): () => void {
    const s = store();
    let set = s.buses.get(eventBus);
    if (!set) {
        set = new Set();
        s.buses.set(eventBus, set);
    }
    if (set.has(cb)) return () => { };    // 同一条总线、同一个回调只挂一次
    set.add(cb);
    const listener = (event: CustomEvent<ModeEvent>) => cb(event.detail.mode, event.detail.prev);
    eventBus.on(MODE_EVENT, listener);
    return () => {
        eventBus.off(MODE_EVENT, listener);
        store().buses.get(eventBus)?.delete(cb);
    };
}

/** 探一条插件事件总线还活着没有（思源销毁总线以后，在它上面 on、emit 都成了空操作）。
 *  只能靠探针：先 on 一个只有自己用的探针事件、再 emit 一次，回调来了才算活着。
 *  不能看 emit 的返回值——销毁的总线上 emit 照样返回 true（app/src/plugin/EventBusCore.ts:132-137）。
 *  思源的 emit 是同步派发的，所以这个函数是同步的。 */
export function isEventBusAlive(eventBus: EventBus): boolean {
    let alive = false;
    const probeHandler = () => { alive = true; };
    try {
        eventBus.on(PING_EVENT, probeHandler);      // 销毁的总线上这一句是空操作
        eventBus.emit(PING_EVENT, {});              // 销毁的总线上这一句直接返回 true，不派发
        eventBus.off(PING_EVENT, probeHandler);     // 探完把监听摘掉，别在活着的总线上越探越多
    } catch (error) {
        debugLog("flashMode", `探活出错（当它不活着）: ${error}`, "flashmode");
        return false;
    }
    return alive;
}
