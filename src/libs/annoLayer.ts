// 批注「就近常显」画层（设计稿 docs/superpowers/specs/2026-12-01-anno-place-design.md「一、什么时候动」＋「三」
// 第 2～6 条＋「画层要守的页面约定」）。开关 commentBoxAnnoNearby 开着时，每条批注是一张小卡片，就近排在
// 正文栏的空白处（找不到去两侧页边、再不行半透明叠在字上），一根细引线连回被批注的字。
//
// 分工：找空白的数学全在 annoPlace.ts（纯函数、自己的单测）；本文件上半是能量成数的纯函数（按行合并、哪几张卡
// 该透明、引线路径、排卡计划……各有单测），下半才碰页面：
//   - 量页面：measureOccupied 逐个文本节点量（Range.getClientRects）再按行合并——整块 selectNodeContents 在
//     Chromium 返回的是聚合块盒，段落末行右边的空白会被当成占着，一处空白都找不到（MindWire.ts 实测注释同款）；
//     列表、引述这类容器块要走到里面的段落；图片、表格、代码块这类整块算一个矩形。
//   - 建层：挂在正文所在的 .protyle-content 下（position:absolute，内容坐标），滚动时层跟着内容走不用重算。
//     做法照 MindWire.ts 的 ensureLayer/scheduleRedraw/drawWireLayer，代码各自独立不共用。
//   - 时机（设计稿「一」）：
//       打字      编辑器上的 beforeinput（只有真往里打字才发；别的设备同步过来的改动不发）→ 锚在这一块的、
//                 压着这一块的卡片连同引线淡到 0.12 并关 pointer-events；停下 2 秒（TYPE_FADE_MS）或光标离开
//                 这一块（selectionchange）淡回来，这时候才按需重排。打字期间页面怎么变卡片都冻着。
//       别的变化  MutationObserver（正文增删、改字、改批注属性）→ 不在打字状态就是「不是本人打字造成的」，
//                 防抖后直接重排归位，不等。
//       窗口变化  ResizeObserver（滚动容器任意尺寸、正文栏的边框盒宽和内容盒宽、正文字号）＋ window resize → 过程中层带
//                 --settling 整层淡出，最后一次变化后约半秒（SETTLE_MS）重排再淡入。正文栏只是变高（多打了一行）不算。
//                 正文栏的内容盒宽要单独比：思源响应式内边距模式下切全宽只改内边距、边框盒不动。
//       第一次    装载、文档加载/切换页签（switch_protyle：藏着的编辑器量出来全是 0，显示出来再排）、滚动到
//                 还没排过的段落（只排看得到的和附近一两屏，SCROLL_DEBOUNCE_MS 防抖）。
//   - 清理：关开关、卸载、编辑器销毁都拆层、摘监听、停观察器、清计时器。插件重载是新一代模块，旧代挂在
//     document/window 上的监听靠模块顶部的 globalThis 登记在加载时先清一遍（Annotations.ts 同款）。
//
// 点卡片＝在正文里那条批注的标记上合成一次 click，走 Annotations.ts 现成的 document 捕获监听 → 查看气泡
// （编辑/问 AI/追加/删除都靠标记元素找宿主块和文档，所以不能传卡片）。块级批注没有标记，合成到宿主块、
// clientX 落在左缘色条热区里（和点色条一样）。气泡弹在原文那边，不弹在卡片旁边（设计稿「三」第 4 条：
// 「和点正文里的批注标记一样」）。
//
// 手机端不做（events.isMobile）：开关开着也保持现状。
import type { IProtyle } from "siyuan";
import { getAllEditor } from "siyuan";
import { EventType, events } from "./Events";
import { isEditor } from "./domUtils";
import { commentBoxAnnoCardOpacity, commentBoxAnnoLeaderStyle, commentBoxAnnoNearby, commentBoxAnnoViewFontSize } from "./stores";
import { lastVerifyResult, vipVerified } from "./user";
import { debugLog } from "./logUtils";
import { buildAnnoGrid, findAnnoPlace, type AnnoCardSize, type AnnoGrid, type AnnoPlaceMode, type AnnoPlaceResult, type Rect } from "./annoPlace";
import { ANNO_BLOCK_CLASS, ANNO_SPAN_SEL, annoIdFromHref } from "./annoDom";
import { ANNOTATIONS_ATTR, findAnnotation, parseAnnotations, type TomatoAnnotation } from "./annotationsAttr";
import { annoTextToHtml } from "./annoKramdown";
import { annoColorOf } from "./annoColors";

// 批注自己的颜色（卡片色条、引线跟它变色）：净化和色板在 annoColors.ts，这里转出去给老的使用方
export { annoColorOf } from "./annoColors";

// ---------------------------------------------------------------------------
// 常量（设计稿给的数字都是初判；验收脚本靠下面的类名和数据属性读数，一字不差）
// ---------------------------------------------------------------------------

const SVG_NS = "http://www.w3.org/2000/svg";
/** 层根：挂在正文所在的 .protyle-content 下，整层 pointer-events:none，卡片自己 auto */
export const ANNO_LAYER_CLASS = "tomato-anno-layer";
/** 引线的 svg：在卡片前面，所以画在卡片下面 */
export const ANNO_LEADER_SVG_CLASS = "tomato-anno-leaders";
/** 上层引线的 svg：醒目那条引线挪到这里，画在别的卡片上面（卡片 1、它 2、醒目的卡片 3） */
export const ANNO_LEADER_SVG_TOP_CLASS = "tomato-anno-leaders-top";
/** 窗口变化过程中挂在层上：整层（卡片＋引线）先淡出 */
export const ANNO_LAYER_SETTLING_CLASS = "tomato-anno-layer--settling";
/** 卡片：data-anno-id、data-place（free/margin/overlay） */
export const ANNO_NOTE_CLASS = "tomato-anno-note";
const ANNO_NOTE_MEASURE_CLASS = "tomato-anno-note--measure";
/** 打字时变透明的卡片 */
export const ANNO_NOTE_FADED_CLASS = "tomato-anno-note--faded";
/** 引线：path，带 data-anno-id；打字时连同卡片一起变透明 */
export const ANNO_LEADER_CLASS = "tomato-anno-leader";
export const ANNO_LEADER_FADED_CLASS = "tomato-anno-leader--faded";
/** 醒目（2026-12-02 bear 定）：鼠标碰到这条批注的卡片、引线、正文标记任何一样，整组一起加强——
 *  卡片浮到最上层并展开全文，引线加粗、挪到上层，正文里的标记（块级批注是整个段落）加重 */
export const ANNO_NOTE_ACTIVE_CLASS = "tomato-anno-note--active";
export const ANNO_LEADER_ACTIVE_CLASS = "tomato-anno-leader--active";
/** 正文里的批注标记（span，Annotations 和内核写出来的） */
export const ANNO_MARK_ACTIVE_CLASS = "tomato-anno-mark--active";
/** 带块级批注的段落（宿主块） */
export const ANNO_BLOCK_ACTIVE_CLASS = "tomato-anno-block--active";
/** 鼠标离引线这么近（像素）就算碰到。引线穿过正文，不能真接鼠标事件（底下的字会选不中、点不到），按距离算 */
export const LINE_HIT_PX = 6;
/** 弧线按这么多段折线量距离：弓最多 16 像素，折线和曲线差不到 0.1 像素 */
const LEADER_SAMPLES = 16;
const NOTE_COLOR_VAR = "--tomato-anno-note-color";
const NOTE_BOTTOM_VAR = "--tomato-anno-note-bottom";
const NOTE_FS_VAR = "--tomato-anno-note-fs";
/** 卡片和引线平时的不透明度（设置「卡片不透明度」÷100，写在层上；醒目、悬停时样式表另给 1） */
const NOTE_OPACITY_VAR = "--tomato-anno-note-opacity";
/** 叠放兜底（压在字上）的卡片用的那一个：封顶 OVERLAY_OPACITY_MAX */
const OVERLAY_OPACITY_VAR = "--tomato-anno-overlay-opacity";
/** 卡片不透明度（设置里的滑杆，%）：平时卡片和引线按它画、正文更突出，醒目时才完全不透明（2026-12-02 bear 定） */
export const CARD_OPACITY_MIN = 30;
export const CARD_OPACITY_MAX = 100;
export const CARD_OPACITY_DEFAULT = 80;
/** 压在字上的兜底卡片最多这么实：滑杆拉到 100 也不盖死底下的字 */
const OVERLAY_OPACITY_MAX = 0.86;
const EVENTS_KEY = "tomato anno layer 2026-12-01 00:00:00";
const CLEANUP_REG = "tomatoAnnoLayerCleanup_zZmqus5PtYRi";

/** 卡片宽度三档（先宽后窄） */
export const CARD_WIDTHS = [240, 180, 140] as const;
/** 最多露 4 行 */
export const CARD_MAX_LINES = 4;
/** 卡片上下内边距合计（px）＋边框 1px×2；和 index.scss 里 .tomato-anno-note 一致 */
const CARD_PAD_Y = 12;
const CARD_BORDER = 1;
/** 估字数时按宽度扣掉的内边距、边框、色条（px） */
const CARD_PAD_X = 22;
const CARD_LINE_H = 1.5;
/** 附近约 300 像素内找不到就去页边（设计稿「二」） */
export const NEAR_RADIUS = 300;
/** 停下来约两秒淡回来 */
export const TYPE_FADE_MS = 2000;
/** 最后一次变化后约半秒重排 */
export const SETTLE_MS = 500;
/** 不是本人打字造成的变化：防抖这么久直接归位 */
export const MUTATION_DEBOUNCE_MS = 120;
/** 滚动停下这么久看一眼有没有没排过的 */
export const SCROLL_DEBOUNCE_MS = 200;
/** 只排看得到的和上面一两屏、下面两三屏 */
export const SCREENS_ABOVE = 1;
export const SCREENS_BELOW = 2;
/** 左侧页边让给块柄（思源的块柄浮在正文栏左侧这条带里） */
const GUTTER_W = 44;
const EPS = 1e-6;

// ---------------------------------------------------------------------------
// 纯函数（都有单测）
// ---------------------------------------------------------------------------

export interface Pt {
    x: number;
    y: number;
}

/** 视口坐标 → 内容坐标 */
export function toContent(r: { left: number; top: number; right: number; bottom: number }, origin: Pt): Rect {
    return { left: r.left - origin.x, top: r.top - origin.y, right: r.right - origin.x, bottom: r.bottom - origin.y };
}

/** 两个矩形有没有叠上（正好贴着不算）；tol＝容差，亚像素坐标贴着时别判成叠上 */
export function rectsOverlap(a: Rect, b: Rect, tol = 0): boolean {
    return a.left < b.right - tol && a.right > b.left + tol && a.top < b.bottom - tol && a.bottom > b.top + tol;
}

/**
 * 一段段字的矩形按行合并：同一行里被加粗、行内代码切开的几段并成一条（左右取并集）。
 * 按纵向中线归行：中线相差不超过「两段里较矮一段的一半」（最少 6px）就算同一行——上下标比本行字矮、中线
 * 错开几个像素仍归本行；相邻两行的中线隔着至少一个行高，不会并；行里带一张高图也不会把下一行吸进来
 * （阈值封顶 40px 的一半，图再高也只按 20px 算）。零面积的丢掉。不改入参。
 */
export function mergeLineRects(frags: readonly Rect[]): Rect[] {
    const items = frags
        .filter((f) => f && f.right - f.left > EPS && f.bottom - f.top > EPS)
        .map((f) => ({ f, mid: (f.top + f.bottom) / 2, h: f.bottom - f.top }))
        .sort((a, b) => a.mid - b.mid);
    const out: Rect[] = [];
    let cur: { left: number; top: number; right: number; bottom: number; lastMid: number; lastH: number } | null = null;
    for (const it of items) {
        if (cur) {
            const thr = Math.max(6, 0.5 * Math.min(cur.lastH, it.h, 40));
            if (it.mid - cur.lastMid <= thr) {
                cur.left = Math.min(cur.left, it.f.left);
                cur.top = Math.min(cur.top, it.f.top);
                cur.right = Math.max(cur.right, it.f.right);
                cur.bottom = Math.max(cur.bottom, it.f.bottom);
                cur.lastMid = it.mid;
                cur.lastH = it.h;
                continue;
            }
            out.push({ left: cur.left, top: cur.top, right: cur.right, bottom: cur.bottom });
        }
        cur = { left: it.f.left, top: it.f.top, right: it.f.right, bottom: it.f.bottom, lastMid: it.mid, lastH: it.h };
    }
    if (cur) out.push({ left: cur.left, top: cur.top, right: cur.right, bottom: cur.bottom });
    return out;
}

/** 只排看得到的和附近一两屏：返回要排的内容坐标纵向范围 */
export function visibleBand(scrollTop: number, clientHeight: number, above = SCREENS_ABOVE, below = SCREENS_BELOW): { top: number; bottom: number } {
    return { top: scrollTop - above * clientHeight, bottom: scrollTop + (1 + below) * clientHeight };
}

/** 卡片最多 4 行时的高：4 行行高（1.5 倍字号）＋上下内边距和边框 */
export function cardMaxHeight(fontPx: number): number {
    return CARD_MAX_LINES * fontPx * CARD_LINE_H + CARD_PAD_Y + 2 * CARD_BORDER;
}

/** 没有排版引擎时（量不出高）按字数估折几行：中日韩一个字算 1em，其余算 0.55em，空格 0.3em（不封顶） */
export function estimateCardLines(text: string, width: number, fontPx: number): number {
    let em = 0;
    for (const ch of text) {
        if (ch === " " || ch === "\t") em += 0.3;
        else if (ch.charCodeAt(0) > 0x2e7f) em += 1;
        else em += 0.55;
    }
    const perLine = Math.max(1, (width - CARD_PAD_X) / fontPx);
    return Math.max(1, Math.ceil(em / perLine - 1e-9));
}

/** 没有排版引擎时（量不出高）按字数估卡片的高；最多按 4 行 */
export function estimateCardHeight(text: string, width: number, fontPx: number): number {
    return Math.min(CARD_MAX_LINES, estimateCardLines(text, width, fontPx)) * fontPx * CARD_LINE_H + CARD_PAD_Y + 2 * CARD_BORDER;
}

/** 这一下输入算不算「真的往里打了字」：插字、删字、输入法合成、回车、粘贴、撤销都算；只有改格式不算 */
export function isTypingInput(inputType: string | null | undefined): boolean {
    return !!inputType && !inputType.startsWith("format");
}

export interface HitCard {
    id: string;
    rect: Rect;
    anchor: Rect;
    hosts: ReadonlyArray<Element>;
}

/** 正在改 editing.block 这一块：锚在这一块里的、卡片压着这一块的，都该变透明。不知道是哪一块就只按矩形算 */
export function cardsHitBy(cards: readonly HitCard[], editing: { rect: Rect; block?: Element | null }): string[] {
    const out: string[] = [];
    const block = editing.block ?? null;
    for (const c of cards) {
        if (block && c.hosts.some((h) => h === block || h.contains(block) || block.contains(h))) {
            out.push(c.id);
            continue;
        }
        if (rectsOverlap(c.rect, editing.rect) || rectsOverlap(c.anchor, editing.rect)) out.push(c.id);
    }
    return out;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const center = (r: Rect): Pt => ({ x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 });

/** 矩形边界上离 p 最近的点；p 在矩形里面时取离它最近的那条边 */
function edgePoint(r: Rect, p: Pt): Pt {
    const x = clamp(p.x, r.left, r.right);
    const y = clamp(p.y, r.top, r.bottom);
    if (x > r.left + EPS && x < r.right - EPS && y > r.top + EPS && y < r.bottom - EPS) {
        const dl = x - r.left;
        const dr = r.right - x;
        const dt = y - r.top;
        const db = r.bottom - y;
        const m = Math.min(dl, dr, dt, db);
        if (m === dl) return { x: r.left, y };
        if (m === dr) return { x: r.right, y };
        if (m === dt) return { x, y: r.top };
        return { x, y: r.bottom };
    }
    return { x, y };
}

const fmt = (n: number) => Math.round(n * 100) / 100 || 0;

/** 引线样式（Pro，2026-12-02 bear 定）：弧线免费，直线、虚线要激活。设置键 commentBoxAnnoLeaderStyle */
export type LeaderStyle = "curve" | "straight" | "dashed";

/** 哪一档生效：没激活 Pro 时设置里存的是直线、虚线也一律弧线（设置面板上看到的和画出来的一致）；别的值当弧线 */
export function effectiveLeaderStyle(stored: unknown, pro: boolean): LeaderStyle {
    return pro && (stored === "straight" || stored === "dashed") ? stored : "curve";
}

/** 引线的几何：两头和弧线的两个控制点（直线没有控制点）。画路径串看 leaderPath，鼠标碰线按它量距离 */
export interface LeaderGeom {
    style: LeaderStyle;
    from: Pt;
    to: Pt;
    c1: Pt | null;
    c2: Pt | null;
}

/** 引线：从被批注的字连到卡片最近的一条边（起点＝字边界上离卡片中心最近的点，终点＝卡片边界上离字中心最近的点），
 *  三次贝塞尔稍微带点弧度；直线是两头一样的直线；虚线走的还是弧线（虚不虚交给样式，看 data-style）。
 *  卡片压在字上（叠放兜底）两头也各落在自己的边界上，不会连到矩形里面 */
export function leaderGeom(anchor: Rect, card: Rect, style: LeaderStyle = "curve"): LeaderGeom {
    const from = edgePoint(anchor, center(card));
    const to = edgePoint(card, center(anchor));
    if (style === "straight") return { style, from, to, c1: null, c2: null };
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    const bow = Math.min(16, len * 0.12);
    const nx = (-dy / len) * bow;
    const ny = (dx / len) * bow;
    return {
        style,
        from,
        to,
        c1: { x: from.x + dx * 0.35 + nx, y: from.y + dy * 0.35 + ny },
        c2: { x: from.x + dx * 0.65 + nx, y: from.y + dy * 0.65 + ny },
    };
}

const leaderD = (g: LeaderGeom): string => {
    const { from, to } = g;
    if (!g.c1 || !g.c2) return `M ${fmt(from.x)} ${fmt(from.y)} L ${fmt(to.x)} ${fmt(to.y)}`;
    return `M ${fmt(from.x)} ${fmt(from.y)} C ${fmt(g.c1.x)} ${fmt(g.c1.y)} ${fmt(g.c2.x)} ${fmt(g.c2.y)} ${fmt(to.x)} ${fmt(to.y)}`;
};

export function leaderPath(anchor: Rect, card: Rect, style: LeaderStyle = "curve"): { d: string; from: Pt; to: Pt } {
    const g = leaderGeom(anchor, card, style);
    return { d: leaderD(g), from: g.from, to: g.to };
}

const distToSegment = (p: Pt, a: Pt, b: Pt): number => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len2 = dx * dx + dy * dy;
    const t = len2 > 0 ? clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / len2, 0, 1) : 0;
    return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
};

/** 一个点（内容坐标）离这根引线多远 */
export function distToLeader(g: LeaderGeom, p: Pt): number {
    if (!g.c1 || !g.c2) return distToSegment(p, g.from, g.to);
    let best = Infinity;
    let prev = g.from;
    for (let i = 1; i <= LEADER_SAMPLES; i++) {
        const t = i / LEADER_SAMPLES;
        const u = 1 - t;
        const cur = {
            x: u * u * u * g.from.x + 3 * u * u * t * g.c1.x + 3 * u * t * t * g.c2.x + t * t * t * g.to.x,
            y: u * u * u * g.from.y + 3 * u * u * t * g.c1.y + 3 * u * t * t * g.c2.y + t * t * t * g.to.y,
        };
        best = Math.min(best, distToSegment(p, prev, cur));
        prev = cur;
    }
    return best;
}

/** 鼠标归属判定要的卡片信息（pickActive 是纯函数，只认这些） */
export interface HoverCard {
    id: string;
    /** 块级批注（没有标记，锚在整个段落上） */
    blockLevel: boolean;
    faded: boolean;
    /** 块级批注的宿主块 */
    hosts: ReadonlyArray<Element>;
    geom: LeaderGeom | null;
}

/** 鼠标底下认出来的目标：卡片、正文里的标记、带块级批注的段落；都不是就全是空，靠 point 量离引线多远 */
export interface HoverHints {
    cardId: string | null;
    markId: string | null;
    block: Element | null;
}

/**
 * 鼠标移到 (x, y) 这一处，哪几条批注该醒目（2026-12-02 bear 定）。先看底下是什么，从近到远：
 * 卡片 → 这一条；正文标记 → 它那条；带块级批注的段落 → 这一段上的块级批注全部（和查看气泡一样一弹几条）；
 * 都不是 → 离哪根引线 LINE_HIT_PX 以内算碰到，最近的优先。正在打字变透明的卡片不参与（它几乎看不见）。
 */
export function pickActive(hints: HoverHints, cards: readonly HoverCard[], point: Pt | null): string[] {
    const live = cards.filter((c) => !c.faded);
    if (hints.cardId) return live.some((c) => c.id === hints.cardId) ? [hints.cardId] : [];
    if (hints.markId) return live.some((c) => c.id === hints.markId) ? [hints.markId] : [];
    if (hints.block) return live.filter((c) => c.blockLevel && c.hosts.includes(hints.block as Element)).map((c) => c.id);
    if (!point) return [];
    let best: HoverCard | null = null;
    let bestD = Infinity;
    for (const c of live) {
        if (!c.geom) continue;
        const d = distToLeader(c.geom, point);
        if (d <= LINE_HIT_PX && d < bestD) {
            best = c;
            bestD = d;
        }
    }
    return best ? [best.id] : [];
}

/** 这张卡片在不在屏幕里：纵向至少露出一半（内容坐标和滚动位置比） */
export function cardOnScreen(rect: Rect, scrollTop: number, viewHeight: number): boolean {
    const visible = Math.min(rect.bottom, scrollTop + viewHeight) - Math.max(rect.top, scrollTop);
    return visible * 2 >= rect.bottom - rect.top;
}

/** 设置里存的不透明度（%）：有效的原样用（手改设置文件写成字符串数字的也认），出了 30～100 的拉回边界，
 *  不是数字的用默认值 */
export function cardOpacityOf(stored: unknown): number {
    const n = typeof stored === "number" ? stored : typeof stored === "string" && stored.trim() ? Number(stored) : NaN;
    return Number.isFinite(n) ? clamp(n, CARD_OPACITY_MIN, CARD_OPACITY_MAX) : CARD_OPACITY_DEFAULT;
}

export interface PlanAnchor {
    id: string;
    rect: Rect;
    sizes: AnnoCardSize[];
}

/**
 * 多条批注怎么挑位置（2026-12-02 bear 定「全按线长短」，像人记笔记：每条先找附近，短的能最短，长的绕一绕没关系，
 * 整体都在附近最好）：
 *   1. 每条先不管别的卡，各算一个「我最短能有多短」（理想线），按它从短到长依次找位置，后面的让开前面的。
 *      理想线一样长的按正文顺序（从上到下、同一行从左到右）。
 *   2. 再兜一步：光按这个顺序挑，会把别的挤远（它想占的那块被先占了）。挑完后让「被挤得最狠的那条」
 *      （实际线比理想线长出最多的）先重挑一遍，各根线加起来确实变短才换，不然维持原样。每条最多试一回。
 *      400 个随机场景里 64% 能因此变短、没有一个变差（有改进的平均短三成），每回多排三四遍。
 * 叠放兜底不算「有位置」，理想线记无穷、排到最后。条数太多（超过 MAX_RECONSIDER）不做第 2 步，只做第 1 步。
 * extraPlaced＝范围外（滚出去了）已经摆着的卡片，也要让开。结果只取决于这几样——同一段字、同样窗口，
 * 哪个时机排都一样
 */
export const MAX_RECONSIDER = 16;
/** 整体线长里一张叠放算多大一笔：只要能少一张叠放，多少根线变长都换 */
const OVERLAY_PENALTY = 1e6;

export function planAnnoCards(grid: AnnoGrid, anchors: readonly PlanAnchor[], extraPlaced: readonly Rect[] = []): Map<string, AnnoPlaceResult> {
    const find = (a: PlanAnchor, placed: Rect[]): AnnoPlaceResult =>
        findAnnoPlace(grid, { anchor: a.rect, sizes: a.sizes, placed, nearRadius: NEAR_RADIUS });
    const ideal = new Map<string, number>();
    for (const a of anchors) {
        const r = find(a, [...extraPlaced]);
        ideal.set(a.id, r.mode === "overlay" ? Infinity : r.distance);
    }
    // 两个 Infinity 相减是 NaN，NaN 是假值——正好落到后面按正文顺序比
    const byShort = anchors
        .map((a, i) => ({ a, i }))
        .sort((x, y) => ideal.get(x.a.id)! - ideal.get(y.a.id)! || x.a.rect.top - y.a.rect.top || x.a.rect.left - y.a.rect.left || x.i - y.i)
        .map((x) => x.a);
    /** 按给定顺序逐条摆；整体线长＝各根线加起来，叠放一张另算一大笔 */
    const lay = (order: readonly PlanAnchor[]): { out: Map<string, AnnoPlaceResult>; total: number } => {
        const placed: Rect[] = [...extraPlaced];
        const out = new Map<string, AnnoPlaceResult>();
        let total = 0;
        for (const a of order) {
            const r = find(a, placed);
            placed.push(r.rect);
            out.set(a.id, r);
            total += r.mode === "overlay" ? OVERLAY_PENALTY : r.distance;
        }
        return { out, total };
    };
    let best = lay(byShort);
    const tried = new Set<string>();
    for (let round = 0; round < anchors.length && anchors.length <= MAX_RECONSIDER; round++) {
        let pick: PlanAnchor | undefined;
        let pickGap = EPS;
        for (const a of anchors) {
            if (tried.has(a.id)) continue;
            const r = best.out.get(a.id)!;
            const gap = r.mode === "overlay" ? Infinity : r.distance - ideal.get(a.id)!;
            if (gap > pickGap) {
                pick = a;
                pickGap = gap;
            }
        }
        if (!pick) break; // 没有被挤的
        tried.add(pick.id);
        const cand = lay([pick, ...byShort.filter((x) => x !== pick)]);
        if (cand.total < best.total - EPS) best = cand;
    }
    return best.out;
}

// ---------------------------------------------------------------------------
// 量页面（happy-dom 里靠 data-rect 桩能测）
// ---------------------------------------------------------------------------

/** 走到里面去量的块：段落、标题、列表、引述、超级块、Callout、页签块这类装文字的 */
const WALKABLE_TYPES = new Set(["NodeParagraph", "NodeHeading", "NodeList", "NodeListItem", "NodeBlockquote", "NodeSuperBlock", "NodeCallout", "NodeTabs", "NodeTabItem"]);
/** 量的时候跳过整棵子树：块属性行（平时看不见）、块柄（浮在页边，按需出现）、非内容节点 */
const SKIP_SEL = ".protyle-attr, .protyle-gutters, script, style, template, noscript";
/** 行内和块级的整块元素：图片、公式、表格、代码块……算一个矩形，里面的字不再另算 */
const ATOMIC_SEL = [
    "img", "svg", "video", "iframe", "canvas", "embed", "object", "table", "pre", ".hljs", ".av", ".protyle-custom",
    '[data-type="NodeTable"]', '[data-type="NodeCodeBlock"]', '[data-type="NodeMathBlock"]', '[data-type="NodeHTMLBlock"]',
    '[data-type="NodeAttributeView"]', '[data-type="NodeBlockQueryEmbed"]', '[data-type="NodeIFrame"]', '[data-type="NodeWidget"]',
    '[data-type="NodeVideo"]', '[data-type="NodeAudio"]', '[data-type="NodeThematicBreak"]', '[data-type="NodeCustomBlock"]',
    '[data-type="NodeMindmap"]',
].join(",");

function isAtomic(el: Element): boolean {
    if (el.matches(ATOMIC_SEL)) return true;
    if (!el.hasAttribute("data-node-id")) return false;
    const type = el.getAttribute("data-type") ?? "";
    return !WALKABLE_TYPES.has(type);
}

/**
 * root 里每一行字占到哪里（内容坐标）：逐个文本节点 selectNode 量，再按行合并；只有空白的文本不量；
 * 图片、表格这类整块元素算一个矩形。列表、引述这类容器块走到里面的段落再量。
 */
export function measureOccupied(root: HTMLElement, origin: Pt): Rect[] {
    const frags: Rect[] = [];
    const range = document.createRange();
    // 只看四条边：真 DOMRect 带 width/height，桩给的可能没有，别依赖那两个字段
    const push = (r: { left: number; top: number; right: number; bottom: number }) => {
        if (r.right - r.left > EPS && r.bottom - r.top > EPS) frags.push(toContent(r, origin));
    };
    const walk = (node: Node) => {
        for (let c = node.firstChild; c; c = c.nextSibling) {
            if (c.nodeType === 3) {
                if (!((c as CharacterData).data ?? "").replace(/[\u200b\s]/g, "")) continue;
                range.selectNode(c);
                const rects = range.getClientRects();
                for (let i = 0; i < rects.length; i++) push(rects[i]);
            } else if (c.nodeType === 1) {
                const el = c as HTMLElement;
                if (el.matches(SKIP_SEL)) continue;
                if (isAtomic(el)) {
                    push(el.getBoundingClientRect());
                    continue;
                }
                walk(el);
            }
        }
    };
    walk(root);
    return mergeLineRects(frags);
}

export interface AnnoAnchor {
    id: string;
    entry: TomatoAnnotation;
    /** 锚点矩形（内容坐标）：这条批注所有片的并集；块级批注＝整个块的字 */
    rect: Rect;
    /** 锚在哪些块里（打字时判「锚在这一块里」） */
    hosts: HTMLElement[];
    /** 点卡片时合成 click 的目标：选区级＝第一片标记，块级＝宿主块 */
    clickTarget: HTMLElement;
    /** 第一次在页面上出现的先后（同一位置上几条批注按这个先后排） */
    order: number;
}

const union = (a: Rect | null, b: Rect): Rect =>
    a
        ? { left: Math.min(a.left, b.left), top: Math.min(a.top, b.top), right: Math.max(a.right, b.right), bottom: Math.max(a.bottom, b.bottom) }
        : { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
const nonEmpty = (r: { width: number; height: number }) => r.width > EPS && r.height > EPS;

/**
 * 正文里每条批注一个锚点，按正文顺序排。选区级批注：页面上这条批注所有片的并集（跨块也一样）；
 * 块级批注（没有 sel、没有标记）：整个块的字；同一个块上好几条块级批注各自一个锚（排卡时后面的让开前面的）。
 * 选区级批注在页面上一片标记都没有（标记写入失败、孤儿被回收、块没渲染出来）：不上锚点，id 记进 missing。
 * 孤儿标记（属性里没这条）不当锚点。
 * 已经存成文档里的块的批注（条目带 bid）不上锚点：块本身就是它的正文，贴在段落下面，再画卡片就重了
 * （批注存成块，2026-12-03 bear 定）。
 */
export function collectAnnoAnchors(wysiwyg: HTMLElement, origin: Pt): { anchors: AnnoAnchor[]; missing: string[] } {
    interface Rec {
        entry: TomatoAnnotation;
        rect: Rect | null;
        hosts: HTMLElement[];
        clickTarget: HTMLElement | null;
    }
    const byId = new Map<string, Rec>();
    const missing = new Set<string>();
    wysiwyg.querySelectorAll(ANNO_SPAN_SEL).forEach((span) => {
        const id = annoIdFromHref(span.getAttribute("data-href") ?? "");
        const holder = id ? span.closest(`div[${ANNOTATIONS_ATTR}]`) : null;
        const entry = id && holder ? findAnnotation(holder.getAttribute(ANNOTATIONS_ATTR), id) : undefined;
        if (!id || !entry || entry.bid != null) return;
        const r = span.getBoundingClientRect();
        if (!nonEmpty(r)) return;
        let rec = byId.get(id);
        if (!rec) byId.set(id, (rec = { entry, rect: null, hosts: [], clickTarget: null }));
        rec.rect = union(rec.rect, toContent(r, origin));
        const block = span.closest("[data-node-id]") as HTMLElement | null;
        if (block && !rec.hosts.includes(block)) rec.hosts.push(block);
        rec.clickTarget ??= span as HTMLElement;
    });
    wysiwyg.querySelectorAll(`div[${ANNOTATIONS_ATTR}]`).forEach((div) => {
        for (const entry of parseAnnotations(div.getAttribute(ANNOTATIONS_ATTR))) {
            if (entry.bid != null) continue;
            if (entry.sel != null) {
                if (!byId.has(entry.id)) missing.add(entry.id);
                continue;
            }
            let rec = byId.get(entry.id);
            if (!rec) {
                const lines = measureOccupied(div as HTMLElement, origin);
                const box = lines.reduce((acc: Rect | null, l) => union(acc, l), null) ?? (nonEmpty(div.getBoundingClientRect()) ? toContent(div.getBoundingClientRect(), origin) : null);
                if (!box) {
                    missing.add(entry.id);
                    continue;
                }
                byId.set(entry.id, (rec = { entry, rect: box, hosts: [], clickTarget: null }));
            } else {
                // 同一条块级批注挂在好几个块上（多选块时每个块都挂）：锚取这几个块字的并集
                const lines = measureOccupied(div as HTMLElement, origin);
                for (const l of lines) rec.rect = union(rec.rect, l);
            }
            if (!rec.hosts.includes(div as HTMLElement)) rec.hosts.push(div as HTMLElement);
            rec.clickTarget ??= div as HTMLElement;
        }
    });
    const anchors: AnnoAnchor[] = [];
    let order = 0;
    for (const [id, rec] of byId) {
        anchors.push({ id, entry: rec.entry, rect: rec.rect as Rect, hosts: rec.hosts, clickTarget: rec.clickTarget as HTMLElement, order });
        order++;
    }
    anchors.sort((a, b) => a.rect.top - b.rect.top || a.rect.left - b.rect.left || a.order - b.order);
    return { anchors, missing: [...missing] };
}

// ---------------------------------------------------------------------------
// 层：建层、排卡、时机、清理
// ---------------------------------------------------------------------------

interface CardRec extends HoverCard {
    id: string;
    entry: TomatoAnnotation;
    /** 上次画上去的批注正文（改了文字要重画、重量高） */
    text: string;
    anchor: Rect;
    hosts: HTMLElement[];
    clickTarget: HTMLElement;
    rect: Rect;
    mode: AnnoPlaceMode;
    /** 不截断时的高（鼠标移上去展开要用） */
    naturalH: number;
    el: HTMLDivElement;
    path: SVGPathElement;
    faded: boolean;
    /** 这根引线两头和控制点（鼠标碰线按距离算要它） */
    geom: LeaderGeom | null;
}

interface LayerState {
    protyle: IProtyle;
    /** protyle.element（表键） */
    element: HTMLElement;
    wysiwyg: HTMLElement;
    scroller: HTMLElement;
    layer: HTMLDivElement;
    svg: SVGSVGElement;
    /** 上层引线：醒目那条挪到这里，画在别的卡片上面 */
    svgTop: SVGSVGElement;
    cards: Map<string, CardRec>;
    missing: string[];
    /** 正在打字的那一块（设计稿「一」：锚在这块里、压着这块的卡片变透明） */
    editing: { block: HTMLElement; ids: string[] } | null;
    /** 醒目中的批注 id（卡片、引线、正文标记都带着醒目类） */
    active: string[];
    timers: { fade?: ReturnType<typeof setTimeout>; settle?: ReturnType<typeof setTimeout>; mutation?: ReturnType<typeof setTimeout>; scroll?: ReturnType<typeof setTimeout> };
    ro: ResizeObserver | null;
    mo: MutationObserver | null;
    /** ResizeObserver 盯着的每个元素上一回的尺寸（比较只在同一种盒之间做，见 roSize） */
    roBase: Map<Element, RoBase>;
    /** 上次量到的正文字号 px（字号缩放时栏宽不变，靠它认） */
    bodyFontPx: number;
    disposed: boolean;
    fontPx: number;
    onBeforeInput: (ev: Event) => void;
    onScroll: () => void;
    onMouseMove: (ev: MouseEvent) => void;
    onMouseLeave: () => void;
}

/** key = protyle.element（每个主编辑器一层） */
const layers = new Map<HTMLElement, LayerState>();

// 插件重载＝新一代模块：加载时先把旧代挂在 document/window 上的监听、旧层的观察器和计时器清掉
{
    const prev = (globalThis as Record<string, unknown>)[CLEANUP_REG];
    if (typeof prev === "function") {
        (globalThis as Record<string, unknown>)[CLEANUP_REG] = null;
        prev();
    }
}

const enabled = () => loaded && commentBoxAnnoNearby.get() === true && !events.isMobile;

/** 主编辑器＝页签里的那个（带 data-id），不是浮窗、弹窗、反链面板里的 */
function isMainDocEditor(protyle: IProtyle | null | undefined): boolean {
    const el = protyle?.element as HTMLElement | undefined;
    if (!el || !isEditor(protyle)) return false;
    return !el.closest(".block__popover, .b3-dialog, .sy__backlink, .card__block");
}

/** 正文编辑器：带 data-doc-type="NodeDocument" 的那个 .protyle-wysiwyg（标题区的那个不算） */
function bodyWysiwyg(protyle: IProtyle): HTMLElement | null {
    const own = protyle?.wysiwyg?.element as HTMLElement | undefined;
    if (own?.getAttribute("data-doc-type") === "NodeDocument") return own;
    return ((protyle?.element as HTMLElement | undefined)?.querySelector('.protyle-wysiwyg[data-doc-type="NodeDocument"]') as HTMLElement | null) ?? null;
}

/** IProtyle 或它的 element → protyle.element */
const elementOf = (protyle: IProtyle | HTMLElement | null | undefined): HTMLElement | null => {
    if (!protyle) return null;
    return (protyle as HTMLElement).nodeType === 1 ? (protyle as HTMLElement) : ((protyle as IProtyle).element as HTMLElement | undefined) ?? null;
};

function originOf(st: LayerState): Pt {
    const r = st.layer.getBoundingClientRect();
    return { x: r.left, y: r.top };
}

/** 藏着的编辑器（后台页签、display:none）量出来全是 0，排了也全堆到左上角：不排，显示出来再说 */
function visibleEnough(st: LayerState): boolean {
    return st.scroller.clientHeight > 0 && st.wysiwyg.getBoundingClientRect().width > 0;
}

type TimerKey = "fade" | "settle" | "mutation" | "scroll";

function clearTimer(st: LayerState, key: TimerKey) {
    const t = st.timers[key];
    if (t != null) clearTimeout(t);
    st.timers[key] = undefined;
}

function schedule(st: LayerState, key: TimerKey, ms: number, run: () => void) {
    clearTimer(st, key);
    st.timers[key] = setTimeout(() => {
        st.timers[key] = undefined;
        if (!st.disposed) run();
    }, ms);
}

function fontPxOf(): number {
    const v = Number(commentBoxAnnoViewFontSize.get());
    return Math.min(22, Math.max(12, Number.isFinite(v) && v > 0 ? v : 13));
}

/** 正文元素的计算字号（px）；量不出来（没有排版引擎）回 0 */
function bodyFontSize(body: HTMLElement): number {
    const fs = parseFloat(getComputedStyle(body).fontSize);
    return Number.isFinite(fs) ? fs : 0;
}

/** ResizeObserver 盯着的元素上一回的尺寸。w/h＝主尺寸：新引擎是边框盒（borderBoxSize），老引擎是内容盒（contentRect）；
 *  fromRO＝这数是观察器自己报的（之后拿它和下一回报比，永远是同一种盒），否则是挂层时用 getBoundingClientRect 量的边框盒
 *  （只能和新引擎报的边框盒比）。cw＝内容盒宽：只有观察器报过以后才有（挂层时没量内边距），拿它前后比 */
interface RoBase {
    w: number;
    h: number;
    cw: number;
    fromRO: boolean;
}

/** 观察器这一回报的尺寸。主尺寸：新引擎（Electron 44、现代浏览器）带 borderBoxSize＝边框盒，老引擎只有 contentRect＝内容盒
 *  （规范 w3c/TR/resize-observer：宽高是 content width/height）。cw＝内容盒宽，哪种引擎都有。
 *  思源正文栏 box-sizing: border-box 且有左右内边距，内容盒比边框盒窄一截——两种盒的数不能直接比；而且正文栏铺满
 *  滚动容器的布局下（响应式内边距），全宽切换只改内边距、边框盒一个像素不动，只有内容盒变 */
function roSize(ent: ResizeObserverEntry): { w: number; h: number; cw: number; borderBox: boolean } {
    const cr = ent.contentRect;
    const cw = Number.isFinite(cr?.width) ? cr.width : NaN;
    const bb = ent.borderBoxSize?.[0];
    if (bb && Number.isFinite(bb.inlineSize) && Number.isFinite(bb.blockSize)) return { w: bb.inlineSize, h: bb.blockSize, cw, borderBox: true };
    return { w: cw, h: Number.isFinite(cr?.height) ? cr.height : NaN, cw, borderBox: false };
}

function applyFont(st: LayerState) {
    st.fontPx = fontPxOf();
    st.layer.style.setProperty(NOTE_FS_VAR, `${st.fontPx}px`);
}

/** 把设置里的「卡片不透明度」写到层上：卡片和引线按它画；压在字上的兜底卡封顶，不盖死底下的字 */
function applyOpacity(st: LayerState) {
    const v = cardOpacityOf(commentBoxAnnoCardOpacity.get()) / 100;
    st.layer.style.setProperty(NOTE_OPACITY_VAR, String(v));
    st.layer.style.setProperty(OVERLAY_OPACITY_VAR, String(Math.min(OVERLAY_OPACITY_MAX, v)));
}

function makeCardEl(rec: { id: string; color: string | null; html: string }): HTMLDivElement {
    const el = document.createElement("div");
    el.className = ANNO_NOTE_CLASS;
    el.setAttribute("data-anno-id", rec.id);
    el.setAttribute("data-place", "free");
    el.setAttribute("data-expand", "none");
    if (rec.color) el.style.setProperty(NOTE_COLOR_VAR, rec.color);
    el.innerHTML = rec.html;
    return el;
}

/** 量一批批注在三档宽度下各多高（不截断）。真排版给不出高（0）就按字数估 */
function measureHeights(st: LayerState, items: { id: string; text: string }[]): Map<string, { natural: number[]; sizes: AnnoCardSize[] }> {
    const out = new Map<string, { natural: number[]; sizes: AnnoCardSize[] }>();
    if (items.length === 0) return out;
    const probes = items.map((it) => {
        const p = makeCardEl({ id: it.id, color: null, html: annoTextToHtml(it.text) });
        p.classList.add(ANNO_NOTE_MEASURE_CLASS);
        st.layer.appendChild(p);
        return p;
    });
    const natural = items.map(() => CARD_WIDTHS.map(() => 0));
    for (let w = 0; w < CARD_WIDTHS.length; w++) {
        const width = CARD_WIDTHS[w];
        for (const p of probes) p.style.width = `${width}px`;
        probes.forEach((p, j) => {
            const h = p.offsetHeight;
            // 不截断时的高（鼠标移上去展开要用），封顶 4 行在 sizes 里做
            natural[j][w] = h > 0 ? h : estimateCardLines(items[j].text, width, st.fontPx) * st.fontPx * CARD_LINE_H + CARD_PAD_Y + 2 * CARD_BORDER;
        });
    }
    const max = cardMaxHeight(st.fontPx);
    items.forEach((it, j) => {
        out.set(it.id, { natural: natural[j], sizes: CARD_WIDTHS.map((width, w) => ({ width, height: Math.min(natural[j][w], max) })) });
    });
    for (const p of probes) p.remove();
    return out;
}

/** 现在哪一档引线样式生效（装载时、设置或 Pro 状态一变就重算；卡片不用重排，只重画引线） */
let leaderStyle: LeaderStyle = "curve";

const refreshLeaderStyle = () => {
    leaderStyle = effectiveLeaderStyle(commentBoxAnnoLeaderStyle.get(), lastVerifyResult() === true);
    for (const st of layers.values()) {
        for (const c of st.cards.values()) drawLeader(c);
    }
};

/** data-style 写的是生效的那一档（实测脚本靠它读数；虚线的 stroke-dasharray 在样式表里看它） */
function drawLeader(c: CardRec) {
    c.geom = leaderGeom(c.anchor, c.rect, leaderStyle);
    c.path.setAttribute("d", leaderD(c.geom));
    c.path.setAttribute("data-style", leaderStyle);
    c.path.classList.toggle(ANNO_LEADER_FADED_CLASS, c.faded);
}

function applyFade(st: LayerState, ids: ReadonlySet<string>) {
    for (const c of st.cards.values()) {
        const faded = ids.has(c.id);
        if (c.faded === faded) continue;
        c.faded = faded;
        c.el.classList.toggle(ANNO_NOTE_FADED_CLASS, faded);
        c.path.classList.toggle(ANNO_LEADER_FADED_CLASS, faded);
    }
    // 变透明的卡片退出醒目：它已经几乎看不见，正文标记再加重就对不上了
    if (st.active.some((id) => ids.has(id))) setActive(st, st.active.filter((id) => !ids.has(id)));
}

function removeCard(st: LayerState, c: CardRec) {
    // 醒目途中这张卡没了（批注删了、窗口变了重排）：先把正文标记上的醒目类摘掉，再拆
    if (st.active.includes(c.id)) setActive(st, st.active.filter((id) => id !== c.id));
    c.el.remove();
    c.path.remove();
    st.cards.delete(c.id);
}

/** 锚点没挪（半像素内） */
function sameAnchor(a: Rect, b: Rect): boolean {
    return Math.abs(a.left - b.left) <= 0.5 && Math.abs(a.top - b.top) <= 0.5
        && Math.abs(a.right - b.right) <= 0.5 && Math.abs(a.bottom - b.bottom) <= 0.5;
}

/** 样式表里的长度（px）：量不出来（没有排版引擎、别人替的样式对象）当 0 */
function cssPx(v: string | undefined): number {
    const n = typeof v === "string" ? parseFloat(v) : NaN;
    return Number.isFinite(n) && n > 0 ? n : 0;
}

/** 范围外（滚出去了）的这张卡片还留得住吗：锚点没挪、批注文字没改、（就近空白的）没压到字 */
function canStay(c: CardRec, a: AnnoAnchor, occupied: readonly Rect[]): boolean {
    if (c.text !== a.entry.text) return false;
    if (!sameAnchor(c.anchor, a.rect)) return false;
    if (c.mode === "free" && occupied.some((o) => rectsOverlap(c.rect, o, 0.5))) return false;
    return true;
}

type LayoutMode = "full" | "repair" | "missing";

/**
 * 排一遍。范围里的卡片每次都从头找（线短的先挑）——哪个时机来排，结果都一样。
 * full＝窗口变了之后的整排：范围外的旧卡片一并拆掉（它们是按旧尺寸找的位置），滚到时再排；
 * repair＝不是本人打字造成的变化、打完字淡回来；missing＝只排范围里还没排过的（滚动）
 */
function layout(st: LayerState, mode: LayoutMode) {
    if (st.disposed) return;
    try {
        if (!visibleEnough(st)) return;
        const origin = originOf(st);
        const { anchors, missing } = collectAnnoAnchors(st.wysiwyg, origin);
        st.missing = missing;
        const band = visibleBand(st.scroller.scrollTop, st.scroller.clientHeight);
        const inWin = anchors.filter((a) => a.rect.bottom > band.top && a.rect.top < band.bottom);
        if (mode === "missing") {
            // 范围里有没排过的、批注文字改了的、锚点挪了位的（上方的正文增删后内容坐标整体平移），才值得排
            const fresh = inWin.some((a) => {
                const c = st.cards.get(a.id);
                return !c || c.text !== a.entry.text || !sameAnchor(c.anchor, a.rect);
            });
            if (!fresh) return;
        }
        const occupied = measureOccupied(st.wysiwyg, origin);
        const box = toContent(st.wysiwyg.getBoundingClientRect(), origin);
        // 「正文栏」是字占的那一栏＝内容盒。思源正文栏 box-sizing: border-box、带左右内边距；正文栏铺满滚动容器的
        // 布局（响应式内边距）下，两侧那一百多像素的内边距就是页边。拿边框盒当正文栏，页边带宽度就成了 0，
        // 排在页边里的卡片全记成 free，「就近 → 页边 → 叠放」实际只剩「就近 → 叠放」
        const cs = getComputedStyle(st.wysiwyg);
        const insetL = cssPx(cs.borderLeftWidth) + cssPx(cs.paddingLeft);
        const insetR = cssPx(cs.borderRightWidth) + cssPx(cs.paddingRight);
        const col = { left: box.left + insetL, right: box.right - insetR };
        const scrollerW = st.scroller.clientWidth;
        // 两侧页边带：左边让出块柄那条带；放不下最窄一档（140）的带子 buildAnnoGrid 自己会判落不下
        const leftBand = col.left - GUTTER_W;
        const rightBand = scrollerW - col.right;
        const marginLeft = leftBand > 0 ? { left: 0, right: leftBand, top: band.top, bottom: band.bottom } : undefined;
        const marginRight = rightBand > 0 ? { left: col.right, right: scrollerW, top: band.top, bottom: band.bottom } : undefined;
        const grid = buildAnnoGrid({
            column: { left: col.left, right: col.right, top: band.top, bottom: band.bottom },
            // 正文顶：往锚点上方找空白时不能越过它。可找范围从视口上方一屏起，正文第一行的批注往上找会找到
            // 正文顶上头——那是标题区，字没量进 occupied，卡片排上去就压着标题
            bodyTop: box.top,
            marginLeft,
            marginRight,
            occupied: occupied.filter((r) => r.bottom > band.top && r.top < band.bottom),
        });
        // 层高＝正文全长。层自己也是滚动容器的子节点、会撑大 scrollHeight：先把自己的高归零再量，
        // 不然正文变短（同一个页签换了篇短文档）之后层缩不回去，文末留出一段能滚进去的空白
        st.layer.style.height = "0px";
        const layerH = st.scroller.scrollHeight;
        st.layer.style.height = `${layerH}px`;

        // 范围外的旧卡片：锚点没挪、没压字的留着，范围里的让开它；挪了位的拆掉，滚到它时按现在的页面重新排。
        // 整排时一并拆掉（它们是按旧尺寸找的位置）
        const inBand = new Set(inWin.map((a) => a.id));
        const anchorsById = new Map(anchors.map((a) => [a.id, a] as const));
        const extra: Rect[] = [];
        for (const [id, c] of [...st.cards]) {
            const a = anchorsById.get(id);
            if (!a) {
                removeCard(st, c); // 批注删了、标记没了
                continue;
            }
            if (inBand.has(id)) continue;
            if (mode !== "full" && canStay(c, a, occupied)) extra.push(c.rect);
            else removeCard(st, c);
        }
        // 范围里的每一张都从头找。不搞「能留的留、其余重找」：留下的卡占着位置，挪了位的只好往后找，
        // 就近空白里找不到了就掉进叠放——同一段字、同样窗口，淡回来时排出来的比整排一遍的差
        const heights = measureHeights(st, inWin.map((a) => ({ id: a.id, text: a.entry.text })));
        const plan = planAnnoCards(
            grid,
            inWin.map((a) => ({ id: a.id, rect: a.rect, sizes: heights.get(a.id)?.sizes ?? [] })),
            extra,
        );
        for (const a of inWin) {
            const r = plan.get(a.id);
            if (!r) continue;
            let c = st.cards.get(a.id);
            if (!c) {
                const el = makeCardEl({ id: a.id, color: null, html: "" });
                const path = document.createElementNS(SVG_NS, "path") as SVGPathElement;
                path.setAttribute("class", ANNO_LEADER_CLASS);
                path.setAttribute("data-anno-id", a.id);
                path.setAttribute("fill", "none");
                st.svg.appendChild(path);
                st.layer.appendChild(el);
                c = {
                    id: a.id, entry: a.entry, text: "", anchor: a.rect, hosts: a.hosts, clickTarget: a.clickTarget, rect: r.rect, mode: r.mode,
                    naturalH: 0, el, path, faded: false, blockLevel: a.entry.sel == null, geom: null,
                };
                st.cards.set(a.id, c);
                attachCardEvents(st, c);
            }
            c.entry = a.entry;
            c.blockLevel = a.entry.sel == null;
            c.anchor = a.rect;
            c.hosts = a.hosts;
            c.clickTarget = a.clickTarget;
            c.rect = r.rect;
            c.mode = r.mode;
            const h = heights.get(a.id);
            const idx = r.sizeIndex;
            c.naturalH = h ? h.natural[idx] : Math.max(c.naturalH, r.rect.bottom - r.rect.top);
            if (c.text !== a.entry.text) {
                c.text = a.entry.text;
                c.el.innerHTML = annoTextToHtml(c.text);
            }
            const color = annoColorOf(a.entry.color);
            // 这条批注自己的颜色：卡片色条和引线同色；没有就用样式表里的缺省（番茄橙）
            for (const node of [c.el, c.path]) {
                if (color) node.style.setProperty(NOTE_COLOR_VAR, color);
                else node.style.removeProperty(NOTE_COLOR_VAR);
            }
            c.el.setAttribute("data-place", r.mode);
            c.el.style.left = `${r.rect.left}px`;
            c.el.style.top = `${r.rect.top}px`;
            c.el.style.width = `${r.rect.right - r.rect.left}px`;
            c.el.style.height = `${r.rect.bottom - r.rect.top}px`;
            // 向上展开要钉住底边：底边到层底的距离
            c.el.style.setProperty(NOTE_BOTTOM_VAR, `${layerH - r.rect.bottom}px`);
            drawLeader(c);
        }
    } catch (e) {
        debugLog("anno_layer", `layout failed: ${String(e)}`, "anno");
    }
}

function attachCardEvents(st: LayerState, c: CardRec) {
    const el = c.el;
    el.addEventListener("mouseenter", () => {
        // 平时鼠标一进卡片，正文区上的 mousemove 就认出它了；重排之后卡片挪到了停着不动的鼠标底下，
        // 只会来这一下 mouseenter——所以这里也走醒目
        if (!c.faded) setActive(st, [c.id]);
    });
    el.addEventListener("click", (ev: MouseEvent) => {
        // 真实点击不往外冒（思源自己的 document 监听别把这一下当成「点到别处」）；再在正文里的标记上合成一次
        // click，走 Annotations.ts 现成的捕获监听弹查看气泡。那边的监听先于本处理跑过（捕获阶段），
        // 会把已经开着的气泡关掉，这里合成的这一下再把它打开——净效果就是「点卡片出气泡」
        ev.preventDefault();
        ev.stopPropagation();
        const target = c.clickTarget;
        if (!target || !target.isConnected) return;
        const r = target.getBoundingClientRect();
        const isSpan = target.matches(ANNO_SPAN_SEL);
        const clientX = isSpan ? r.left + Math.min(r.width / 2, 8) : r.left + 5;
        target.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX, clientY: r.top + r.height / 2 }));
    });
}

/** 卡片放不下全文时往哪边展开：原地展开、不重新找位置。放不下时看下面/上面哪边有空，向上扩靠 --tomato-anno-note-bottom
 *  钉住底边。卡片在视口里的位置用内容坐标减滚动距离算，不读布局（鼠标事件里少逼一次重排） */
function setExpand(st: LayerState, c: CardRec) {
    const h = c.rect.bottom - c.rect.top;
    if (!(c.naturalH > h + 0.5)) {
        c.el.setAttribute("data-expand", "none");
        return;
    }
    const scrollTop = st.scroller.scrollTop;
    const below = st.scroller.clientHeight - (c.rect.bottom - scrollTop);
    const above = c.rect.top - scrollTop;
    c.el.setAttribute("data-expand", below >= c.naturalH - h || below >= above ? "down" : "up");
}

/** 这条批注在正文里的每一片标记（一段加粗就能把它切成几片）；每次现查，不留旧元素 */
const marksOf = (st: LayerState, id: string) =>
    [...st.wysiwyg.querySelectorAll(ANNO_SPAN_SEL)].filter((s) => annoIdFromHref(s.getAttribute("data-href") ?? "") === id) as HTMLElement[];

const sameIds = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/** 段落上的醒目类跟着它上面还醒目的块级批注走：一条不剩才摘 */
function syncBlockActive(st: LayerState, host: Element) {
    const on = st.active.some((id) => {
        const c = st.cards.get(id);
        return !!c && c.blockLevel && c.hosts.includes(host as HTMLElement);
    });
    host.classList.toggle(ANNO_BLOCK_ACTIVE_CLASS, on);
}

/**
 * 让这几条批注醒目（pickActive 的结果）：卡片浮到最上层并展开全文，引线加粗、挪到上层（画在别的卡片上面），
 * 正文里的标记（块级批注是整个段落）加重。传进来的和现在一样就什么都不动——鼠标每动一下都会进来一次。
 * 正在打字变透明的卡片不收。
 */
function setActive(st: LayerState, ids: readonly string[]) {
    const next = ids.filter((id) => {
        const c = st.cards.get(id);
        return !!c && !c.faded;
    });
    if (sameIds(st.active, next)) return;
    const touched = new Set<Element>();
    const hostsOf = (c: CardRec) => {
        if (c.blockLevel) for (const h of c.hosts) touched.add(h);
    };
    for (const id of st.active) {
        if (next.includes(id)) continue;
        const c = st.cards.get(id);
        if (!c) continue;
        c.el.classList.remove(ANNO_NOTE_ACTIVE_CLASS);
        c.path.classList.remove(ANNO_LEADER_ACTIVE_CLASS);
        if (c.path.parentNode !== st.svg) st.svg.appendChild(c.path);
        for (const m of marksOf(st, id)) m.classList.remove(ANNO_MARK_ACTIVE_CLASS);
        hostsOf(c);
    }
    for (const id of next) {
        if (st.active.includes(id)) continue;
        const c = st.cards.get(id);
        if (!c) continue;
        c.el.classList.add(ANNO_NOTE_ACTIVE_CLASS);
        c.path.classList.add(ANNO_LEADER_ACTIVE_CLASS);
        if (c.path.parentNode !== st.svgTop) st.svgTop.appendChild(c.path);
        setExpand(st, c);
        for (const m of marksOf(st, id)) m.classList.add(ANNO_MARK_ACTIVE_CLASS);
        hostsOf(c);
    }
    st.active = next;
    for (const h of touched) syncBlockActive(st, h);
}

/** 正在改的那一块：光标所在的最近 data-node-id 块 */
function editingBlockOf(st: LayerState): HTMLElement | null {
    const n = document.getSelection()?.anchorNode;
    if (!n) return null;
    const el = (n.nodeType === 1 ? n : n.parentElement) as HTMLElement | null;
    if (!el || !st.wysiwyg.contains(el)) return null;
    return el.closest("[data-node-id]") as HTMLElement | null;
}

function fadeBack(st: LayerState) {
    clearTimer(st, "fade");
    st.editing = null;
    applyFade(st, new Set());
    layout(st, "repair");
}

function beginTyping(st: LayerState, block: HTMLElement) {
    const origin = originOf(st);
    const rect = toContent(block.getBoundingClientRect(), origin);
    const ids = cardsHitBy([...st.cards.values()], { rect, block });
    st.editing = { block, ids };
    applyFade(st, new Set(ids));
    schedule(st, "fade", TYPE_FADE_MS, () => fadeBack(st));
}

function settle(st: LayerState) {
    st.layer.classList.add(ANNO_LAYER_SETTLING_CLASS);
    schedule(st, "settle", SETTLE_MS, () => {
        layout(st, "full");
        st.layer.classList.remove(ANNO_LAYER_SETTLING_CLASS);
    });
}

function dispose(st: LayerState) {
    st.disposed = true;
    for (const k of ["fade", "settle", "mutation", "scroll"] as TimerKey[]) clearTimer(st, k);
    st.ro?.disconnect();
    st.mo?.disconnect();
    st.ro = null;
    st.mo = null;
    st.wysiwyg.removeEventListener("beforeinput", st.onBeforeInput);
    st.scroller.removeEventListener("scroll", st.onScroll);
    st.scroller.removeEventListener("mousemove", st.onMouseMove);
    st.scroller.removeEventListener("mouseleave", st.onMouseLeave);
    setActive(st, []); // 正文标记、段落上的醒目类留在正文里，层拆了要把它们摘掉
    st.layer.remove();
    st.cards.clear();
    st.editing = null;
    layers.delete(st.element);
}

function attach(protyle: IProtyle) {
    if (!enabled() || !isMainDocEditor(protyle)) return;
    const element = protyle.element as HTMLElement;
    const body = bodyWysiwyg(protyle);
    const scroller = body?.closest(".protyle-content") as HTMLElement | null;
    if (!element || !body || !scroller) return;
    const old = layers.get(element);
    if (old) {
        if (old.wysiwyg === body && old.scroller === scroller && element.contains(old.layer)) {
            refresh(protyle);
            return;
        }
        dispose(old);
    }
    const layer = document.createElement("div");
    layer.className = ANNO_LAYER_CLASS;
    const svg = document.createElementNS(SVG_NS, "svg") as SVGSVGElement;
    svg.setAttribute("class", ANNO_LEADER_SVG_CLASS);
    const svgTop = document.createElementNS(SVG_NS, "svg") as SVGSVGElement;
    svgTop.setAttribute("class", `${ANNO_LEADER_SVG_CLASS} ${ANNO_LEADER_SVG_TOP_CLASS}`);
    layer.appendChild(svg);
    layer.appendChild(svgTop);
    scroller.appendChild(layer);
    // absolute 层的包含块：滚动容器是 static 时会向上逃逸到别的定位祖先（有的引擎对 static 也回空串，一并当 static）
    const position = getComputedStyle(scroller).position;
    if (!position || position === "static") scroller.style.position = "relative";

    const st: LayerState = {
        protyle, element, wysiwyg: body, scroller, layer, svg, svgTop, cards: new Map(), missing: [], editing: null, active: [], timers: {},
        ro: null, mo: null, roBase: new Map(), bodyFontPx: bodyFontSize(body), disposed: false, fontPx: 13,
        onBeforeInput: () => undefined, onScroll: () => undefined, onMouseMove: () => undefined, onMouseLeave: () => undefined,
    };
    layers.set(element, st);
    applyFont(st);
    applyOpacity(st);
    // ResizeObserver 的基线＝此刻量的边框盒（见下面的回调）；内容盒宽没量，等观察器第一回报记
    for (const el of [scroller, body]) {
        const r = el.getBoundingClientRect();
        st.roBase.set(el, { w: r.width, h: r.height, cw: NaN, fromRO: false });
    }

    // 打字：只有真往里打字才有 beforeinput（别的设备同步过来的改动是内核直接换 DOM，不发这个事件）
    st.onBeforeInput = (ev: Event) => {
        if (!isTypingInput((ev as InputEvent).inputType)) return;
        const block = editingBlockOf(st);
        if (!block) return;
        if (st.editing && st.editing.block !== block) {
            // 换了一块接着打：原来那块先淡回来、按需重排
            clearTimer(st, "fade");
            st.editing = null;
            applyFade(st, new Set());
            layout(st, "repair");
        }
        beginTyping(st, block);
    };
    body.addEventListener("beforeinput", st.onBeforeInput);
    // 滚过去再排：只排看得到的和附近一两屏
    st.onScroll = () => schedule(st, "scroll", SCROLL_DEBOUNCE_MS, () => layout(st, "missing"));
    scroller.addEventListener("scroll", st.onScroll, { passive: true });
    // 醒目（2026-12-02 bear 定）：鼠标在正文区里移到哪儿，按 pickActive 认底下是卡片、标记、带块级批注的段落，还是离哪根引线够近。
    // 一个监听包办三样，鼠标在卡片、引线、标记之间来回走不会闪。底下的字照常收到鼠标事件（引线不接事件）
    st.onMouseMove = (ev: MouseEvent) => {
        if (st.disposed) return;
        if (st.layer.classList.contains(ANNO_LAYER_SETTLING_CLASS)) {
            setActive(st, []); // 整层淡出的过程中卡片看不见
            return;
        }
        const t = ev.target as Element | null;
        const card = t?.closest?.(`.${ANNO_NOTE_CLASS}`) as HTMLElement | null;
        const span = !card ? (t?.closest?.(ANNO_SPAN_SEL) as HTMLElement | null) : null;
        const block = !card && !span ? (t?.closest?.(`.${ANNO_BLOCK_CLASS}`) as HTMLElement | null) : null;
        const hints: HoverHints = {
            cardId: card?.getAttribute("data-anno-id") ?? null,
            markId: span ? annoIdFromHref(span.getAttribute("data-href") ?? "") : null,
            block,
        };
        // 底下有目标就不用量引线（也就不用读层的位置、逼一次排版）
        const o = !hints.cardId && !hints.markId && !block ? originOf(st) : null;
        const point = o ? { x: ev.clientX - o.x, y: ev.clientY - o.y } : null;
        setActive(st, pickActive(hints, [...st.cards.values()], point));
    };
    st.onMouseLeave = () => setActive(st, []);
    scroller.addEventListener("mousemove", st.onMouseMove, { passive: true });
    scroller.addEventListener("mouseleave", st.onMouseLeave);
    // 内容变了：自己正在打字就冻着（淡回来时再排）；否则是别的设备、新写/删/改批注、内核重画——防抖后直接归位
    st.mo = new MutationObserver(() => {
        if (st.editing) return;
        schedule(st, "mutation", MUTATION_DEBOUNCE_MS, () => layout(st, "repair"));
    });
    st.mo.observe(body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [ANNOTATIONS_ATTR, "data-href", "data-type"],
    });
    // 窗口变化：滚动容器尺寸变了、正文栏宽度变了（全宽切换）、正文字号变了（字号缩放——思源改的是 :root 上的
    // 字号变量，栏宽不变只有字变大，只能靠正文的 font-size 认出来）、窗口 resize。正文栏只是变高（多打了一行）不算
    if (typeof ResizeObserver !== "undefined") {
        // 基线在挂层时用 getBoundingClientRect 量的边框盒（见上面）。observe() 之后观察器必自带一回同尺寸的回报
        // （规范：元素在渲染、尺寸不是 0 就有）：新引擎报的 borderBoxSize 也是边框盒，对得上就不算；老引擎只报内容盒，
        // 和基线不是一个盒、没法比——那一回只记下来当基线。之后一律拿它自己的回报前后比（永远是同一种盒）。
        // 观察器默认盯的是内容盒（规范 box = "content-box"），内容盒一变就回报；所以正文栏除了比主尺寸的宽，还要比内容盒的宽：
        // 正文栏铺满滚动容器的布局下（思源响应式内边距），切全宽只把左右内边距收紧、边框盒不动，字却铺宽了
        st.ro = new ResizeObserver((ents) => {
            for (const ent of ents) {
                const t = ent.target;
                if (t !== scroller && t !== body) continue;
                const size = roSize(ent);
                const base = st.roBase.get(t);
                const comparable = base != null && Number.isFinite(size.w) && (base.fromRO || size.borderBox);
                // 滚动容器：宽高任一变了就算；正文栏：只看宽（高变了是多打了一行）
                const sizeChanged = comparable && base != null
                    && (Math.abs(size.w - base.w) >= 0.5 || (t !== body && Math.abs(size.h - base.h) >= 0.5));
                const contentChanged = base != null && base.fromRO && Number.isFinite(size.cw) && Number.isFinite(base.cw)
                    && Math.abs(size.cw - base.cw) >= 0.5;
                st.roBase.set(t, { w: size.w, h: size.h, cw: size.cw, fromRO: true });
                if (t === body) {
                    const fs = bodyFontSize(body);
                    const fontChanged = fs > 0 && Math.abs(fs - st.bodyFontPx) > 0.01;
                    if (fs > 0) st.bodyFontPx = fs;
                    if (sizeChanged || contentChanged || fontChanged) settle(st);
                } else if (sizeChanged || contentChanged) {
                    settle(st);
                }
            }
        });
        st.ro.observe(scroller);
        st.ro.observe(body);
    }
    layout(st, "full");
}

function refresh(protyle: IProtyle) {
    if (!enabled()) return;
    const element = elementOf(protyle);
    const st = element ? layers.get(element) : null;
    if (st) {
        layout(st, "repair");
        return;
    }
    attach(protyle);
}

function detach(protyle: IProtyle | HTMLElement | null | undefined) {
    const element = elementOf(protyle);
    const st = element ? layers.get(element) : null;
    if (st) dispose(st);
}

// 文档级监听：光标离开正在打字的那一块 → 立刻淡回来；窗口 resize → 各层先淡出
const onSelectionChange = () => {
    for (const st of layers.values()) {
        if (!st.editing || st.disposed) continue;
        if (editingBlockOf(st) === st.editing.block) continue;
        fadeBack(st);
    }
};
const onWindowResize = () => {
    for (const st of layers.values()) if (!st.disposed) settle(st);
};

let loaded = false;
let unsubs: Array<() => void> = [];

function startAll() {
    document.addEventListener("selectionchange", onSelectionChange);
    window.addEventListener("resize", onWindowResize);
    for (const p of getAllEditor() ?? []) attach(p?.protyle);
}

function stopAll() {
    for (const st of [...layers.values()]) dispose(st);
    document.removeEventListener("selectionchange", onSelectionChange);
    window.removeEventListener("resize", onWindowResize);
}

export const annoLayer = {
    /** 装载处调一次（Annotations.onload）：登记事件、订阅开关；开关开着就开工。
     *  这是加在批注链末尾的附加功能：这里出了岔子不能把前面的悬停、点击、气泡一起带倒，所以兜一层 */
    onload() {
        if (loaded) return;
        loaded = true;
        try {
            onloadInner();
        } catch (e) {
            debugLog("anno_layer", `onload failed: ${String(e)}`, "anno");
        }
    },
    /** 卸载、关插件（Annotations.unload）：层、监听、观察器、计时器全清 */
    unload() {
        if (!loaded) return;
        try {
            stopAll();
        } catch (e) {
            debugLog("anno_layer", `unload failed: ${String(e)}`, "anno");
        }
        for (const u of unsubs) u();
        unsubs = [];
        loaded = false;
        (globalThis as Record<string, unknown>)[CLEANUP_REG] = null;
    },
    /** 开关一改即时生效 */
    syncEnabled() {
        if (!loaded) return;
        if (enabled()) startAll();
        else stopAll();
    },
    /** 给一个编辑器建层（或已经在就重排）；只认主编辑器的正文 */
    attach(protyle: IProtyle) {
        attach(protyle);
    },
    /** 编辑器销毁：拆它的层 */
    detach(protyle: IProtyle | HTMLElement | null | undefined) {
        detach(protyle);
    },
    /** 文档加载好、切换页签：有层就重排，没有就建 */
    refresh(protyle: IProtyle) {
        refresh(protyle);
    },
    /** 读数用：这个编辑器现在画着哪些批注、哪些条目找不到锚点 */
    stateOf(element: IProtyle | HTMLElement | null | undefined): { ids: string[]; missing: string[] } | null {
        const el = elementOf(element);
        const st = el ? layers.get(el) : null;
        return st ? { ids: [...st.cards.keys()], missing: [...st.missing] } : null;
    },
    /** 鼠标停在这条锚点（正文里的批注标记，或带块级批注的段落）上时，它上面的批注是不是都有卡片正显示在屏幕里
     *  （2026-12-02 bear 定）。Annotations.ts 起悬停气泡前问这一句：有卡片在就不弹老气泡了，鼠标碰到标记时整组已经醒目。
     *  就近常显没开、整层淡出中、卡片正在打字变透明、滚出屏幕（露出的不到一半）、页面上没有这张卡的，都算没有 */
    isShown(anchor: HTMLElement): boolean {
        if (!anchor) return false;
        const st = [...layers.values()].find((s) => s.wysiwyg.contains(anchor));
        if (!st || st.layer.classList.contains(ANNO_LAYER_SETTLING_CLASS)) return false;
        let ids: string[];
        if (anchor.matches(ANNO_SPAN_SEL)) {
            const id = annoIdFromHref(anchor.getAttribute("data-href") ?? "");
            ids = id ? [id] : [];
        } else {
            // 块级宿主：和查看气泡一样，这一段上的块级批注一起算
            const holder = anchor.closest(`div[${ANNOTATIONS_ATTR}]`);
            ids = holder ? parseAnnotations(holder.getAttribute(ANNOTATIONS_ATTR)).filter((e) => e.sel == null).map((e) => e.id) : [];
        }
        return ids.length > 0 && ids.every((id) => {
            const c = st.cards.get(id);
            return !!c && !c.faded && cardOnScreen(c.rect, st.scroller.scrollTop, st.scroller.clientHeight);
        });
    },
};

function onloadInner() {
    // 插件重载时上一代没清干净的层壳（旧代的清理登记在模块顶部已经跑过，这里兜底）
    document.querySelectorAll(`.${ANNO_LAYER_CLASS}`).forEach((e) => e.remove());
    events.addListener(EVENTS_KEY, (eventType, detail) => {
        if (!enabled()) return;
        const protyle = (detail as { protyle?: IProtyle } | undefined)?.protyle ?? (detail as unknown as IProtyle | undefined);
        if (eventType === EventType.destroy_protyle) {
            detach(protyle);
            return;
        }
        if (eventType === EventType.loaded_protyle_static || eventType === EventType.loaded_protyle_dynamic || eventType === EventType.switch_protyle) {
            if (protyle) refresh(protyle);
        }
    });
    unsubs = [
        // 开关一改即时生效（本地面板勾选、他端改设置热更都走这个 store）；只此一条路
        commentBoxAnnoNearby.subscribe(() => {
            if (loaded) annoLayer.syncEnabled();
        }),
        commentBoxAnnoViewFontSize.subscribe(() => {
            for (const st of layers.values()) {
                applyFont(st);
                settle(st);
            }
        }),
        // 卡片不透明度：只改层上的变量，已有的卡片和引线立刻跟着变，不重排
        commentBoxAnnoCardOpacity.subscribe(() => {
            for (const st of layers.values()) applyOpacity(st);
        }),
        // 引线样式（弧线免费，直线、虚线 Pro）：设置一改、Pro 激活或过期，引线立刻跟着换，卡片不动
        commentBoxAnnoLeaderStyle.subscribe(refreshLeaderStyle),
        vipVerified.subscribe(refreshLeaderStyle),
    ];
    refreshLeaderStyle();
    // 插件重载是新一代模块：新代加载时按这个登记先调旧代的 unload（摘旧代挂在 document/window 上的监听）
    (globalThis as Record<string, unknown>)[CLEANUP_REG] = () => annoLayer.unload();
}
