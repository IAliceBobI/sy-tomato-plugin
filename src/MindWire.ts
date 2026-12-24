import { confirm, getAllEditor, IEventBusMap, IMenuItem, IProtyle, Protyle } from "siyuan";
import { mount, unmount } from "svelte";
import { mindWireBlockWire, mindWireCheckbox, mindWireColorfull, mindWireDocMenu, mindWireDynamicLine, mindWireEnable, mindWireGlobalMenu, mindWireHoverBar, mindWireLine, mindWireStarRefOnly, mindWireWidth, mindWireWordWire, } from "./libs/stores";
import { BaseTomatoPlugin } from "./libs/BaseTomatoPlugin";
import { events, EventType } from "./libs/Events";
import { dialogSearchEditors, getAttribute, getID, isEditor, isPopoverUI, isSearchUI, normalizeWordRange, popoverEditors, selectionBlankSide, siyuan } from "./libs/utils";
import { murmurHash3 } from "./libs/hash";
import { winHotkey } from "./libs/winHotkey";
import { gatedAddCommand } from "./libs/cmdGate";
import { LiteBlock, markTarget, rememberLiteProtyle } from "./libs/mindWireLite";
import { addIfVisible } from "./libs/menuManager";
import { tomatoI18n } from "./tomatoI18n";
import { lastVerifyResult, verifyKeyTomato } from "./libs/user";
import { debugLog, isDevPort } from "./libs/logUtils";
import { SegmentEnd, WordBox, arrowHeadLength, arrowHeadPath, blockWirePath, clampStubX, getEdgePoint, segmentLanes, shiftRect, stubAvoidShift, stubDir, stubEdgeShift, stubPos, toolbarAvoidShift, toolbarPos, toContentRect, wireViewState, wordWireGeometry } from "./libs/mindWireGeom";
import { ARROWS_ATTR, ContentMemo, DeletedWires, RELATIONS_ATTR, RELATION_COLOR, RelationKey, WORD_WIRE_HREF_PREFIX, WordWireItem, absentWireIds, arrowEndIndex, deletedWireIds, flipWireArrow, forgetDeletedWires, groupWordWires, makeWireId, mergeTipKeepHotkey, noteDeletedWires, orphanAttrPatch, parseArrows, parseRelations, PresenceMemo, presentWireIds, relationColor, toggleWireArrow, wireFragmentsJoined, wireIdFromHref, wirePresenceSql, wiresMissingFrom, wordClip, wordWireTip } from "./libs/mindWireData";
import { pickStubChipsToProbe, STUB_PROBE_BUDGET, BATCH_BUDGET_MS, budgetPrefix } from "./libs/mindWireStubProbe";
import { ADD_WHERES, AddSpot, AddWhere, CHAINS_ATTR, NODE_HREF_PREFIX, ChainModel, ChainNode, ChainRecord, NodeDeparture, RemovedNodes, appendChainNode, buildChainModels, chainNodesMissing, chainSegments, chainsWithNode, checkChainEnd, cleanupChains, dropLegacyEntries, flipChainArrow, groupNodeMarks, halfUpgradedLegacy, judgeLegacySelection, judgeSelection, legacyOnlyEndInDoc, legacySinglePlace, legacyUpgradePlan, linkFragmentsJoined, makeNodeId, markChainUpgraded, missingChainNodes, newChain, nodeFragmentsJoined, nodeIdFromHref, nodePresenceSql, nodesMissingFrom, noteRemovedNodes, parseChains, placeChainNode, reattachChainNodes, removeChain, removedNodeIds, resumableLegacyWires, reviveChainForNode, setChainRelation, toggleChainArrow, undoneChainNodes } from "./libs/mindWireChain";
import { composeBegin, composeEnd, redrawAllowed } from "./libs/mindWireRedraw";
import MindWirePending from "./MindWirePending.svelte";

const dlog = (msg: string) => debugLog("mindwire", msg, "mindwire");

export const MindWire启用或禁用思维导线 = winHotkey("ctrl+alt+enter", "MindWire global", "iconGlobalGraph", () => tomatoI18n.启用或禁用全局思维导线, false, mindWireGlobalMenu)
export const MindWire启用或禁用文档思维导线 = winHotkey("ctrl+alt+o", "MindWire doc", "iconWire", () => tomatoI18n.启用或禁用文档思维导线, false, mindWireDocMenu) // 2026-09-06 撞键清理：原 ctrl+shift+z 撞官方 redo；⌥⌘O（H 有 macOS 系统键嫌疑，见上）
// ⌥⌘L 撞官方 keymap editor.table.moveToLeft（e2e 实锤：官方分支先吞+幽灵 Enter 触发
// 全局导线开关）；官方 ⌥⌘ 字母仅 H/O/V/Y 空闲（H 有 macOS「隐藏其他」系统键嫌疑），
// 取 Y（Y 形分叉=连线意象；winHotkey 官方 keymap 对照是注释态，静态比对看不见这类撞）
export const MindWire划词连线 = winHotkey("ctrl+alt+y", "MindWire word", "iconWire", () => tomatoI18n.划词连线)
type TomatoMenu = IEventBusMap["click-blockicon"] & IEventBusMap["open-menu-content"];

// ---------------------------------------------------------------------------
// 渲染层地基（□1 · 内容坐标系，spec docs/tomato-mindwire-visual-spec.md §2）
// 层挂每个 protyle 的滚动容器内（absolute 随内容走），线全长一次画足、裁剪交给容器
// overflow，滚动期零重算；刷新走事件骨架 + MutationObserver/ResizeObserver，
// 旧「body 挂 svg + wheel 清空 200ms 重画 + 2s 轮询」整套退役。
// ---------------------------------------------------------------------------

const SVG_NS = "http://www.w3.org/2000/svg";
const LAYER_CLASS = "tomato-mind-wire-layer";
const SVG_CLASS = "tomato-mind-wire-svg";
const PATH_CLASS = "tomato-mind-wire-path";
const WORD_PATH_CLASS = "tomato-mind-wire-path--word";
const FLOW_CLASS = "tomato-mind-wire-path--flow";
const HIT_CLASS = "tomato-mind-wire-hit";
const HOT_CLASS = "tomato-mind-wire-hot";
const FLASH_CLASS = "tomato-mind-wire-flash";
const TOOLBAR_CLASS = "tomato-mind-wire-toolbar";
/** 箭头端的锚词类（藏掉 CSS ::after 圆点——箭头脚下不能剩圆点；clearWordMarks 重画前摘） */
const ARROW_CLASS = "tomato-mind-wire-arrow";
/** svg 箭头三角形（尖朝着词） */
const ARROWHEAD_CLASS = "tomato-mind-wire-arrowhead";
/** 浮窗里的正文区画出了线时给它挂的类：样式表里靠这个类在下面垫出一块空白（垫多少、为什么要 !important 见 index.scss） */
const POPOVER_PAD_CLASS = "tomato-mind-wire-popover-pad";
/** 迷你条「箭头」钮 */
const ARROW_BTN_CLASS = "tomato-mind-wire-arrow-btn";
/** 迷你条「调头」钮（箭头钮旁，只在箭头开着时出） */
const FLIP_BTN_CLASS = "tomato-mind-wire-flip-btn";
const STUB_CLASS = "tomato-mind-wire-stub";
/** 残端 chip 隐藏态（双端同屏/双端离屏）：visibility 保布局（挂载期 offsetWidth 可测），滚动期切换不触发重排 */
const STUB_OFF_CLASS = "tomato-mind-wire-stub--off";
/** chip 水平避让无可推位兜底态（□5 P1）：满行段落推不出 12px 间隙时毛玻璃紧凑态（背景 88%+blur2） */
const STUB_TIGHT_CLASS = "tomato-mind-wire-stub--tight";

/** 上置位判定还没做的 up chip → 锚点下沿（GitHub #85 第九轮审：视口外跳过判定的滚进来要补判）。
 *  键=chip 元素：懒探批里补判一次就从表里删；重画会重建 chip，旧键随 GC 走、新 chip 重新挂起从头判 */
const upFlipPending = new WeakMap<HTMLButtonElement, number>();
const CONTENT_ATTR = "tomato-mind-wire-content";
const ACCENT_VAR = "--tomato-mind-wire-accent";
/** 两步流菜单项 key（menuManager 隐藏集体系，spec §4.3） */
const WORD_MENU_KEY = "m.mindwire.wordwire";
/** 右键菜单「从线上去掉这个词」的 key（同上） */
const REMOVE_MENU_KEY = "m.mindwire.wordremove";
/** 「从线上去掉这个词」摘完标记之后，隔多久再补一回重画：索引是异步的，摘完那一回清理多半赶不上 */
const REMOVE_WORD_REDRAW_MS = 1500;
/** 划词工具条项名（二期 □1）=命令 langKey：共享 keymap.plugin 节点，键位改一处工具条/快捷键两通道同生效 */
const WORD_TOOLBAR_NAME = "MindWire word";
/** 一条线在 svg 里的分组（设计 2026-11-27-mindwire-chain-design.md「四、怎么画」）：线号、是不是旧线、节点列表、
 *  段数写在它的 data 属性上，每一段的 path 上带着线号、第几段、两头节点号——实测员从页面上读回线模型就靠这些 */
const CHAIN_CLASS = "tomato-mind-wire-chain";
/** 节点在线里的位置（画线用的那一页元素）：值＝节点号。旧线两头的节点号是临时号（legacy:线号:第几头） */
const NODE_ATTR = "data-mindnode";
/** 页面上两种连线标记：旧线号的链接、新记法的节点标记（圆点、淡背景、重画前清痕迹都按它找） */
const MARK_SELECTOR = `span[data-type~="a"][data-href^="${WORD_WIRE_HREF_PREFIX}"], span[data-type~="a"][data-href^="${NODE_HREF_PREFIX}"]`;
/** 小条上三个加词钮（设计 2026-11-27-mindwire-chain-design.md「五、怎么连」第 3 条）：钮上 data-add＝加在哪（head / tail / mid） */
const ADD_BTN_CLASS = "tomato-mind-wire-add-btn";
/** 亮着的线暂时挪进去的分组：挂在 svg 最末，后画的压在先画的上面（「四、怎么画」第 5 条：这条线提到最上层） */
const TOP_CLASS = "tomato-mind-wire-top";

/** 关系名 i18n getter（spec §4.7 六档；RELATION_COLOR 键序即渲染序） */
const RELATION_KEYS = Object.keys(RELATION_COLOR) as RelationKey[];
const RELATION_I18N: Record<RelationKey, () => string> = {
    related: () => tomatoI18n.关联,
    echo: () => tomatoI18n.首尾呼应,
    foreshadow: () => tomatoI18n.伏笔,
    metaphor: () => tomatoI18n.比喻,
    contrast: () => tomatoI18n.对比,
    cause: () => tomatoI18n.因果,
};
/** 加词三种落点（小条上三个钮的先后就是 ADD_WHERES）：label＝钮的提示，也是连线钮、右键菜单项跟着变成的文字；
 *  hint＝顶部小条的那句话。图标都是思源自带的（内核自己也常用，第三方图标包都带） */
const ADD_I18N: Record<AddWhere, { label: () => string; hint: () => string }> = {
    head: { label: () => tomatoI18n.加到线头, hint: () => tomatoI18n.选一个词加到线头 },
    tail: { label: () => tomatoI18n.加到线尾, hint: () => tomatoI18n.选一个词加到线尾 },
    mid: { label: () => tomatoI18n.插进这段中间, hint: () => tomatoI18n.选一个词插进这段中间 },
};
const ADD_ICON: Record<AddWhere, string> = { head: "iconLeft", tail: "iconRight", mid: "iconAdd" };

interface WireLayer {
    /** 宿主 protyle（词级交互：改关系/删除写文档根属性需要 rootID 与 toolbar） */
    protyle: IProtyle;
    /** 宿主 protyle.element（锚点查询范围） */
    element: HTMLElement;
    layer: HTMLDivElement;
    svg: SVGSVGElement;
    /** 滚动容器（层的挂载父，坐标换算原点） */
    scroller: HTMLElement;
    mo: MutationObserver;
    ro: ResizeObserver;
    timer: number | undefined;
    /** 输入法正在合成（compositionstart 到 compositionend 之间）：这期间的重画请求先记着不排（见 scheduleRedraw） */
    composing: boolean;
    /** 合成期间攒下的重画请求：合成结束时补排一次（compEnd） */
    pending: boolean;
    /** 输入法合成开始、更新、结束的监听（见 ensureLayer；disposeLayer 摘除） */
    compStart: () => void;
    compTick: () => void;
    compEnd: () => void;
    /** 合成开始后迟迟没有动静（既不更新也不结束）的兜底定时器（见 ensureLayer） */
    compGuard: number | undefined;
    /** 重画代际：await 门禁查询期间被新重画取代的旧代不再动 DOM */
    gen: number;
    /** 残端 chip 记录（□4 spec §4.2）：双 chip 挂层内锚词旁随内容走，滚动期只切显隐 */
    stubs: StubRec[];
    /** 懒探测的分帧循环（scheduleStubProbe 起的 rIC/rAF 链；队列空自停、dispose 一律取消） */
    stubProbeRaf: number;
    /** 同上：有 requestIdleCallback 环境挂的是 rIC（timeout 500ms 兜底），两个字段互斥在用 */
    stubProbeIdle: number;
    /** 滚动三态监听（rAF 节流切 chip 显隐；dispose 摘除） */
    scrollHandler: () => void;
    rafId: number;
    /** 亮着的线暂时挪进去的分组（topGroupOf）；重画清空 svg 之后它是废的，要重新建 */
    top: Element | null;
    /** 只画不写：副本里的编辑器（浮窗面板里的、搜索预览里的，见 isCopyEditor）。它加载的常常只是文档的一部分，照着页面上
     *  有什么去清理线、接着做升级、接回离开的节点，都会把没显示出来的那一头当成没了——这些自动的写一概不跑。当初不在
     *  这种副本里画线（评审 P1-2）防的就是这个；现在放进来画，靠这个标记守住。用户自己在线上点小条改颜色、开关箭头是
     *  明着点的，照常生效，不归它管 */
    readOnly: boolean;
}

/** 残端 chip 记录：ys=两端内容坐标纵向区间（滚动期纯数字判定免布局读取）；
 *  chips[0] 挂端1旁、chips[1] 挂端2旁（方向由内容序在挂载时定死）；
 *  probed=每端避让探没探过（GitHub #85 滚动冻结：视口外的 chip 不当场探——看不见探了也白探，
 *  还要对每个采样点逼一次强制布局；滚进来再懒探，见 pickStubChipsToProbe/scheduleStubProbe） */
interface StubRec {
    ys: [{ top: number; bottom: number }, { top: number; bottom: number }];
    chips: [HTMLButtonElement, HTMLButtonElement];
    probed?: [boolean, boolean];
}


/** key = protyle.element（每编辑器一份层）。正文的编辑器过 isEditor 守卫进表，数据库单元格那种副本不进；浮窗面板里的
 *  编辑器靠盯面板进表（见 watchPopovers），搜索预览里的靠事件进表（见 isCopyEditor） */
const wireLayers = new Map<HTMLElement, WireLayer>();

/** 浮窗面板的监视器（见 watchPopovers）：插件卸载时停 */
let popoverWatch: MutationObserver | null = null;
/** 浮窗里补画的代际：卸载时加一，还在等浮窗加载的那几份到此为止 */
let popoverGen = 0;
/** 正在盯着的面板 → 盯它的是哪一代（见 popoverGen）：同一个面板同一代只盯一份，总开关来回拨不叠加；
 *  插件重载换了代，重新盯 */
const popoverPolls = new Map<HTMLElement, number>();

/** 滚动容器：.protyle-content，无则 wysiwyg.parentElement 兜底（spec §2.1） */
function scrollerOf(protyle: IProtyle): HTMLElement | null {
    const el = protyle?.element as HTMLElement;
    if (!el) return null;
    return (el.querySelector(".protyle-content") as HTMLElement)
        ?? (protyle?.wysiwyg?.element?.parentElement ?? null);
}

/** 副本里的编辑器：浮窗面板里的（isPopoverUI）、搜索预览里的（isSearchUI）。只画不写，见 WireLayer.readOnly。
 *  搜索预览是思源搜索窗下半部分另起的一份编辑器（app/src/search/util.ts 的 getArticle 只取命中那一块附近的几块）：
 *  根元素 id=searchPreview，没有 data-id，也不在 .block__popover 里，isEditor 和盯浮窗那条路都认不出它（流动兔
 *  2026-12-02 反馈：搜索框里线上的词带着圆点、没有线）。它每回加载完，思源照常派「文档加载好」的事件，所以事件那条路
 *  放行就接得上，不用另外去盯 */
function isCopyEditor(protyle: IProtyle) {
    const p = { protyle } as Protyle;
    return isPopoverUI(p) || isSearchUI(p);
}

function clearAnchors(element: HTMLElement) {
    element?.querySelectorAll(`[${CONTENT_ATTR}]`).forEach((e: HTMLElement) => {
        e.removeAttribute(CONTENT_ATTR);
        e.style.border = "none";
    });
}

function disposeLayer(key: HTMLElement, wl: WireLayer) {
    // 代际加一：正等内核回话的那回重画回来看到对不上就停手，不再往页面上写（拆层之后层已经不在页面上了，
    // 浮窗正文区上垫底的类却还挂得上——卸载插件时撞上这一下，垫过的空白就没人收回去了）
    wl.gen++;
    wl.mo.disconnect();
    wl.ro.disconnect();
    if (wl.timer) clearTimeout(wl.timer);
    cancelAnimationFrame(wl.rafId);
    wl.scroller.removeEventListener("scroll", wl.scrollHandler);
    wl.protyle.wysiwyg?.element?.removeEventListener("compositionstart", wl.compStart, true);
    wl.protyle.wysiwyg?.element?.removeEventListener("compositionupdate", wl.compTick, true);
    wl.protyle.wysiwyg?.element?.removeEventListener("compositionend", wl.compEnd, true);
    if (wl.compGuard !== undefined) clearTimeout(wl.compGuard);
    if (wl.stubProbeRaf) cancelAnimationFrame(wl.stubProbeRaf); // 懒探测链随层拆掉
    if (wl.stubProbeIdle && typeof cancelIdleCallback === "function") cancelIdleCallback(wl.stubProbeIdle);
    wl.layer.remove(); // chip 挂层内随层移除，stubs 数组随 wl 丢弃
    removeWireToolbar(); // 单例迷你条（一指针同时刻只可能挂在本层）
    unpadPopover(wl);
    wireLayers.delete(key);
}

/** 浮窗正文区上垫底的类摘掉（见 drawWireLayer 末尾）。只画不写的层才有；别的层是空操作 */
function unpadPopover(wl: WireLayer) {
    if (wl.readOnly) wl.protyle.wysiwyg?.element?.classList.remove(POPOVER_PAD_CLASS);
}

function removeWireLayer(protyle: IProtyle) {
    const element = protyle?.element as HTMLElement;
    const wl = element && wireLayers.get(element);
    if (wl) disposeLayer(element, wl);
    clearAnchors(element);
}

/** 盯着页面上冒出来的浮窗面板（思源的 .block__popover，直接挂在 body 下：鼠标停在反链数字上弹出的反向链接、块引用的
 *  悬停预览等）。面板里的编辑器没有 data-id，isEditor 认不出。思源对两种浮窗不一样（3.8.12 源码核过，反链那种 2026-12-01
 *  真机实测）：块引用悬停的预览浮窗，编辑器是照常加载文档的，会派「文档加载好」的事件；反链数字的浮窗里的编辑器是带着
 *  现成内容建的（思源 app/src/protyle/index.ts 里「if (options.backlinkData)」那一段直接返回），不派，事件那条路接不上。
 *  所以面板一插进页面，就拿着面板元素自己去找它里面的编辑器画线（流动兔 2026-11-30 反馈：这种悬浮窗里线上的词带着圆点、
 *  却没有线）。只看 body 的直接子节点，页面别处的增删不惊动它 */
function watchPopovers() {
    if (popoverWatch) return;
    popoverWatch = new MutationObserver((muts) => {
        for (const m of muts) {
            for (const n of m.addedNodes) {
                if (n instanceof HTMLElement && n.classList.contains("block__popover")) void drawPopoverLater(n);
            }
        }
    });
    popoverWatch.observe(document.body, { childList: true });
}

/** 浮窗面板刚插进页面时，里面多半还没有加载完的编辑器：隔 100 毫秒看一次，哪个编辑器有了内容就给哪个画线
 *  （一个面板里可以有好几个）。头 8 秒这么看；之后改成每秒看一次、看到面板关了为止——钉住的反链浮窗里过一会儿再
 *  展开一个折叠的条目，思源会在同一个面板里另起一份编辑器（app/src/layout/dock/BacklinkContent.ts 的 toggleItem），
 *  这种编辑器不派事件，只能靠这里把它找出来。面板关了（从页面上摘掉）、总开关关着、插件卸载了就停。编辑器有了线层之后
 *  内容再变，由线层自己的监视器重画（见 ensureLayer） */
async function drawPopoverLater(panel: HTMLElement) {
    const gen = popoverGen;
    if (popoverPolls.get(panel) === gen) return;
    popoverPolls.set(panel, gen);
    const drawn = new Set<IProtyle>();
    try {
        for (let i = 0; ; i++) {
            if (gen !== popoverGen || !panel.isConnected || !mindWireEnable.get()) return;
            for (const protyle of popoverEditors(panel)) {
                if (drawn.has(protyle) || !protyle.wysiwyg?.element?.querySelector("[data-node-id]")) continue;
                drawn.add(protyle);
                redrawWire(protyle);
            }
            await new Promise((resolve) => setTimeout(resolve, i < 80 ? 100 : 1000));
        }
    } finally {
        // 期间换了一代、别的份已经在盯它了：登记留着
        if (popoverPolls.get(panel) === gen) popoverPolls.delete(panel);
    }
}

function ensureLayer(protyle: IProtyle): WireLayer | null {
    const element = protyle?.element as HTMLElement;
    const scroller = scrollerOf(protyle);
    if (!element || !scroller || !protyle?.wysiwyg?.element) return null;
    const old = wireLayers.get(element);
    if (old) return old;

    const layer = document.createElement("div");
    layer.className = LAYER_CLASS;
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", SVG_CLASS);
    layer.appendChild(svg);
    scroller.appendChild(layer);
    // absolute 层的 containing block：滚动容器 static 时会向上逃逸到别的定位祖先
    if (getComputedStyle(scroller).position === "static") scroller.style.position = "relative";

    // 词上单击的拦截不在这里：点词一律走 MindWire.onWordMarkClick（document 级 capture，见那里的注释）
    const wl: WireLayer = { protyle, element, layer, svg, scroller, mo: null, ro: null, timer: undefined, composing: false, pending: false, compStart: () => {}, compTick: () => {}, compEnd: () => {}, compGuard: undefined, gen: 0, stubs: [], stubProbeRaf: 0, stubProbeIdle: 0, scrollHandler: () => {}, rafId: 0, top: null, readOnly: isCopyEditor(protyle) };
    // 滚动三态（□4 spec §4.1.4）：只切残端 chip 显隐（rAF 节流合并滚动帧），
    // 线本体/裁剪零滚动监听（内容坐标系自然涌现）；chip 几何挂载时定死随内容走
    wl.scrollHandler = () => {
        if (wl.rafId) return;
        wl.rafId = requestAnimationFrame(() => {
            wl.rafId = 0;
            updateStubs(wl);
        });
    };
    scroller.addEventListener("scroll", wl.scrollHandler, { passive: true });
    // 输入法合成期间不重画（GitHub #85，2026-12-18：中文每上屏一个词思源就重建这个块、排一次重画，用户正接着打
    // 下一个词）。合成中来的重画请求先记着，合成结束再排（见 scheduleRedraw 和 libs/mindWireRedraw.ts）。
    // 挂在编辑区上；思源自己的合成处理也挂在这个元素上，两边的次序不影响结果：先到的是这边就把「合成中」放下，
    // 后到的是这边就把攒下的那笔补排
    wl.compStart = () => {
        composeBegin(wl);
        // 已经排着的那次撤掉（不留一个会在合成半路上响的）；撤了的合成结束时补
        if (wl.timer) {
            clearTimeout(wl.timer);
            wl.timer = undefined;
            wl.pending = true;
        }
        // 兜底：合成开始后迟迟没有结束事件（输入法点了别处、窗口失焦时个别输入法不发）也不能一直压着
        wl.compGuard = window.setTimeout(wl.compEnd, COMPOSE_GUARD_MS);
    };
    wl.compTick = () => {
        // 合成还在进行（一直在更新）：兜底定时器重新计时，不打断它
        if (!wl.composing) return;
        if (wl.compGuard !== undefined) clearTimeout(wl.compGuard);
        wl.compGuard = window.setTimeout(wl.compEnd, COMPOSE_GUARD_MS);
    };
    wl.compEnd = () => {
        if (wl.compGuard !== undefined) {
            clearTimeout(wl.compGuard);
            wl.compGuard = undefined;
        }
        if (composeEnd(wl)) scheduleRedraw(protyle, wl);
    };
    protyle.wysiwyg.element.addEventListener("compositionstart", wl.compStart, true);
    protyle.wysiwyg.element.addEventListener("compositionupdate", wl.compTick, true);
    protyle.wysiwyg.element.addEventListener("compositionend", wl.compEnd, true);
    // 刷新时机（spec §2.2）：内容增删/关键属性变更 debounce 200ms 全量重画；
    // attributeFilter 排除自身写入（CONTENT_ATTR/style），防自触发循环
    wl.mo = new MutationObserver(() => scheduleRedraw(protyle, wl));
    wl.mo.observe(protyle.wysiwyg.element, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-node-id", "data-type", "data-id", "data-href", "custom-lnk-my-id", "custom-lnk-to-ids", "custom-mindwire-enable"],
    });
    wl.ro = new ResizeObserver(() => scheduleRedraw(protyle, wl));
    wl.ro.observe(scroller);
    wireLayers.set(element, wl);
    return wl;
}

function scheduleRedraw(protyle: IProtyle, wl: WireLayer) {
    // 输入法合成中不排：记一笔，合成结束时 compEnd 来补（libs/mindWireRedraw.ts）
    if (!redrawAllowed(wl)) {
        if (wl.timer) clearTimeout(wl.timer);
        wl.timer = undefined;
        return;
    }
    if (wl.timer) clearTimeout(wl.timer);
    wl.timer = window.setTimeout(() => {
        wl.timer = undefined;
        // 定时器响起时恰好又开始合成了（compositionstart 撤定时器和这里差一拍）：同样记一笔，合成结束时补
        if (!redrawAllowed(wl)) return;
        drawWireLayer(protyle, wl);
    }, 200);
}

/** 问索引的回执保鲜多久（毫秒，libs/mindWireData.ts 的 PresenceMemo）：长文档里没渲染出来的节点每回重画都是
 *  同一批候选——刚出现的一组只信 3 秒（索引要过几秒才跟得上刚发生的删除，不能拖慢清理），存在满 10 秒的那组
 *  问到的才放心 30 秒 */
const INDEX_ANSWER_TTL_MS = 30_000;
const INDEX_ANSWER_FIRST_TTL_MS = 3_000;
const INDEX_ANSWER_STABLE_MS = 10_000;
const indexMemo = new PresenceMemo(INDEX_ANSWER_TTL_MS, INDEX_ANSWER_FIRST_TTL_MS, INDEX_ANSWER_STABLE_MS);
/** 输入法合成开始后多久没有动静就放行重画（毫秒）：合成在更新就一直往后推，只有卡住了（结束事件丢了）
 *  才到点照画 */
const COMPOSE_GUARD_MS = 5000;

/** 插件自己刚摘掉两端标记的线（删除钮），按文档分开记——为什么按文档分、多久过期见 mindWireData.ts
 *  的 noteDeletedWires。孤儿清理时这些线号不必走「问索引＋正文复核」那两级 */
const deletedWires: DeletedWires = new Map();
/** 右键「从线上去掉这个词」刚摘掉标记的节点（按文档分，只在内存里，见 mindWireChain.ts 的 noteRemovedNodes）：
 *  重画时清理认它们跳过索引那一级 */
const removedNodes: RemovedNodes = new Map();
/** 问索引时每批的线号数（一条语句里每个线号一个 LIKE，别一口气塞太多） */
const PRESENCE_CHUNK = 50;

/** 异步流程的代际：插件卸载（或重载）之后，卸载前起的流程不能再往下走——连线、删线、取消、点词拾回这些
 *  流程里都有 await，每个流程开工时记下当时的值，每次 await 回来看一眼，变了就停手（不再读写属性、
 *  不再提示、不碰新一轮的待连起点） */
let flowGen = 0;

/** 同一篇文档上「读属性 → 改线记录 → 写回」排队做，谁也不插谁的队：两次读-改-写交错着来，后写的会把它读
 *  之后别人写进去的线冲掉（连线、删线、取消、重画里的清理都会改这个属性）。fn 的结果原样交回 */
const chainLocks = new Map<string, Promise<unknown>>();
function withChains<T>(rootId: string, fn: () => Promise<T>): Promise<T> {
    const run = (chainLocks.get(rootId) ?? Promise.resolve()).then(fn, fn);
    const tail = run.catch(() => undefined);
    chainLocks.set(rootId, tail);
    void tail.then(() => { if (chainLocks.get(rootId) === tail) chainLocks.delete(rootId); });
    return run;
}

/** 写文档根上的线记录属性，回「写成了没」。siyuan.setBlockAttrs 失败不抛也不报：内核回错误码、传输断了，
 *  siyuan.call 一律吞成 null / undefined，这里只认得出传输层的那一种（回 undefined）。内核回错误码的那一种
 *  认不出来——起点那一步靠下一步兜（finishWordWire 里「线记录没了就照着起点节点重建」） */
async function writeChainsAttr(rootId: string, value: string): Promise<boolean> {
    return (await siyuan.setBlockAttrs(rootId, { [CHAINS_ATTR]: value } as AttrType)) !== undefined;
}

/** 「读了接着写回去」的地方读文档根属性，一律走这里（画线、读回核对那些只读的不用）。读失败、读成空表都回 null。
 *  内核在文档没加载出来的时候回的是「成功、属性表是空的」（kernel/sql/block.go 的 GetBlockAttrs：树没读到就回
 *  空表；真机没碰到过）。照着它算写回值，文档里原有的线就全没了。文档根的属性表不可能是真的空的——内核每次落盘
 *  都给根节点写 id、type、title、updated（2026-11-29 在测试实例上读六篇文档核过）——所以「一个键都没有」就是没读到。
 *  不拿页面上的节点标记当旁证：不属于任何线的孤儿标记很常见（从别的文档粘来一段带标记的话、长文档里删线时
 *  没加载出来的词、连线写失败后按 Esc），拿它当证据会把真没有线的文档永远堵死 */
async function readChainsAttrs(rootId: string): Promise<AttrType | null> {
    const attr = await siyuan.getBlockAttrsOrNull(rootId);
    if (!attr) return null;
    if (!Object.keys(attr).length) {
        dlog(`chains attrs empty table root=${rootId}, not writing`);
        return null;
    }
    return attr;
}

/** 小条改色、箭头开关——新记法的线（「四、怎么画」第 6 条；「三、旧线怎么兼容」第 2 条：这两样不升级，新线写新属性、
 *  旧线写旧属性）：读属性 → 只改这一条 → 写回（排队，见 withChains）。patch 回 null＝没什么可写（线记录已经不在了、
 *  值不认识）。收尾同 setRelation：小条收掉、重画刷新线色 */
async function patchChain(protyle: IProtyle, patch: (chainsAttr: string | null | undefined) => string | null) {
    try {
        await withChains(protyle.block.rootID, async () => {
            const next = patch((await siyuan.getBlockAttrs(protyle.block.rootID))?.[CHAINS_ATTR]);
            if (next != null) await writeChainsAttr(protyle.block.rootID, next);
        });
    } catch (err) {
        dlog(`chain patch error ${err}`);
    } finally {
        removeWireToolbar();
        redrawWire(protyle);
    }
}

/** 正在升级的旧线（设计「三、旧线怎么兼容」第 5 条第 2 步，只在内存里）：升级流程记上、做完了才清掉。
 *  重画时的清理不碰这些线——第 3 步写完、标记还没换的线，记录里有页面上找不到的节点是正常的；
 *  重画时也不自己去接着做（同一次会话里做断的，等用户再点）。刷新页面、插件重载，这个标记跟着没了——那之后
 *  靠数据认出做到一半的线（drawWireLayer 里的 halfUpgradedLegacy），流程在 upgradeLegacyWire */
const upgradingWires = new Set<string>();

/** 这次页面会话里升完的旧线（按文档分，只在内存里）。升完之后同线号的旧链接又回到页面上，只可能是用户按 Ctrl+Z
 *  撤了换标记、或者粘回了旧内容——数据上和「升级做到一半刷新了页面」一模一样，不再当成做到一半去自动接着做：
 *  不然撤销一次就被重做一次，重做又往撤销栈里压一步，用户撤不到更早的操作。
 *  升完的记号现在也写在线记录里（ChainRecord.upgraded，升级第 6 步；halfUpgradedLegacy 和清理都认它），刷新之后照样管用。
 *  这里这份只留给这个版本之前升完的线（记录里没带记号的）：同一次会话里认得出它刚升完。撤销栈是编辑器实例自己内存里的
 *  （app/src/protyle/index.ts 构造器里 new Undo()），刷新之后是空的，所以刷新之后靠数据认的那一套（drawWireLayer
 *  里的 halfUpgradedLegacy）对没带记号的照旧，只把这里记着的排除。插件卸载跟着清 */
const upgradedWires = new Map<string, Set<string>>();
function noteUpgraded(rootId: string, wireId: string) {
    const done = upgradedWires.get(rootId);
    if (done) done.add(wireId);
    else upgradedWires.set(rootId, new Set([wireId]));
}
const isUpgraded = (rootId: string, wireId: string) => upgradedWires.get(rootId)?.has(wireId) ?? false;

/** 离开线的节点留下的记号（按文档、按线分，只在内存里；来龙去脉和接回的算法见 mindWireChain.ts「词挪了一下位置」）：
 *  清理把一个节点从线记录里去掉、写回属性成了，就记下这条线清理前的记录。之后哪回重画发现这个节点的标记回到了页面上、
 *  又不在任何一条线上，就照记号接回原来的位置（drawWireLayer 末尾、reattachDeparted）。用户用小条把这条线删了，
 *  它的记号作废（deleteChain）；插件卸载全清。不落盘：剪切之后刷新了页面再粘贴，接不回来。
 *  撤销到底、整条还原成旧线的也留记号，restored＝整条重建（重做一步只回来一个节点标记时，不能只记那一个） */
const leftChains = new Map<string, Map<string, NodeDeparture[]>>();
/** 同一条线的记号按离开的先后排着（线上的词接连着离开）：接的时候挨个来 */
function noteDeparted(rootId: string, wireId: string, record: ChainRecord, restored = false) {
    let byWire = leftChains.get(rootId);
    if (!byWire) leftChains.set(rootId, (byWire = new Map()));
    const list = byWire.get(wireId);
    const departure: NodeDeparture = restored ? { wireId, record, restored: true } : { wireId, record };
    if (list) list.push(departure);
    else byWire.set(wireId, [departure]);
}
function forgetDeparted(rootId: string, wireId: string) {
    const byWire = leftChains.get(rootId);
    if (!byWire) return;
    byWire.delete(wireId);
    if (!byWire.size) leftChains.delete(rootId);
}
/** 记号里已经没有要管的节点了 → 这条线的记号整个划掉；这篇文档一条都不剩 → 从表里拿掉 */
function dropEmptyDeparted(rootId: string, byWire: Map<string, NodeDeparture[]>, wireId: string) {
    if (byWire.get(wireId)?.length) return;
    byWire.delete(wireId);
    if (!byWire.size) leftChains.delete(rootId);
}

/** 清词级锚词痕迹（accent 变量+跨行类+hot/flash/降级藏点/箭头端残留+节点位置标记）：重画前/门禁拒绝态/单端孤儿
 *  统一还原（与块级 clearAnchors 同模式）。旧线号的链接和新记法的节点标记一起清 */
function clearWordMarks(element: HTMLElement) {
    element?.querySelectorAll(MARK_SELECTOR).forEach((e: HTMLElement) => {
        e.style.removeProperty(ACCENT_VAR);
        e.classList.remove("tomato-mind-wire-ml", "tomato-mind-wire-nodot", "tomato-mind-wire-top", ARROW_CLASS, HOT_CLASS, FLASH_CLASS);
        e.removeAttribute(NODE_ATTR);
    });
}

/** 门禁拒绝态：清空画（层壳与 observer 保留——custom-mindwire-enable 属性变更仍被
 *  监听，恢复 en 时 MutationObserver 可自行回画；dispose 只属于层生命周期终点） */
function blankLayer(wl: WireLayer) {
    wl.svg.innerHTML = "";
    wl.layer.style.height = "";
    removeStubs(wl);
    removeWireToolbar(); // 迷你条/chip 挂层（非 svg），须单独清
    clearAnchors(wl.element);
    clearWordMarks(wl.element);
    unpadPopover(wl); // 没线就不垫（见 drawWireLayer 末尾）
}

/** 全量重画：清锚点染色→收线对→逐对画线；锚点未渲染（虚拟滚动）跳过由下轮补。
 *  skipChainCleanup＝这一回不跑新记法的清理：清理写回属性后紧跟的那次重画传 true——不然「清理→重画→
 *  又发现同样的缺节点→再清理」能转成一个自己喂自己的环 */
async function drawWireLayer(protyle: IProtyle, wl: WireLayer, skipChainCleanup = false) {
    try {
        const element = protyle?.element as HTMLElement;
        if (!element || !document.contains(element)) {
            if (element) disposeLayer(element, wl);
            return;
        }
        const gen = ++wl.gen;
        // 这一回真画了：合成期间攒下的那笔就算数了（画的过程中内容再变会重新排）
        wl.pending = false;
        /** 只画不写（浮窗里的编辑器，见 WireLayer.readOnly）：清理、接着做升级、接回离开的节点都不跑 */
        const readOnly = wl.readOnly;
        // 全局导线关着就不必先问内核（GitHub #85：开关关着的时候每回重画白取一次文档属性）。门禁的另一半——
        // 文档级的 custom-mindwire-enable——只能从内核拿，还得问
        if (!mindWireEnable.get()) {
            dlog("draw skip gate enable=false");
            blankLayer(wl);
            return;
        }
        const attr = await siyuan.getBlockAttrs(protyle.block.rootID)
        if (wl.gen != gen) return;
        const en = attr?.["custom-mindwire-enable"]
        if (en == "di") {
            dlog(`draw skip gate enable=true en=${en}`);
            blankLayer(wl);
            return;
        }

        clearAnchors(element);
        clearWordMarks(element);
        wl.svg.innerHTML = "";
        wl.top = null; // 最上面那个分组随 svg 一起没了（亮着的痕迹也一并清掉：见 setChainHot）
        removeWireToolbar(); // 迷你条闭包引用旧 path/span，重画后必须重建
        removeStubs(wl); // 残端 chip 同理（与迷你条单例分开管理）
        const sc = wl.scroller;
        // 内容坐标原点 = 滚动容器视口左上 − 已滚距离（rect 差值只对齐容器视口顶，
        // 非 scrollTop=0 时重画必须补偿，否则线整体上偏 scrollTop）
        const origin = { left: sc.getBoundingClientRect().left, top: sc.getBoundingClientRect().top - sc.scrollTop };
        // 层高 = 内容全长（高度 100% 对 absolute 元素只是容器视口高，须显式铺满）
        wl.layer.style.height = sc.scrollHeight + "px";

        const set = new Set<string>();
        let n = 0;
        // 块级线独立开关（陆杰 09-16 反馈）：与词级 mindWireWordWire 对称；关时不扫不画
        // （锚框/残端 chip 亦不产生——clearAnchors 已在上方统一清过上一轮痕迹）
        if (mindWireBlockWire.get()) {
            for (const [id1, id2] of collectPairs(element)) {
                if (set.has(id1 + id2) || set.has(id2 + id1)) continue;
                set.add(id1 + id2);
                set.add(id2 + id1);
                drawOne(wl, origin, id1, id2);
                n++;
            }
        }
        // 词级线（□2 数据链，spec §3）：读线模型来画（设计 2026-11-27-mindwire-chain-design.md
        // 「一、架构」读的数据流、「四、怎么画」）——页面上的节点标记＋文档根属性 custom-mindwire-chains
        // 里的线记录合成线模型；旧线（旧线号链接＋两个旧属性）在内存里翻译成只有两个节点的线。
        // 关 mindWireWordWire 时不扫不清（功能关着不动数据）
        let nw = 0;
        /** 升级做到一半刷新了页面的旧线（设计「三」第 6 条，见下面 halfUpgradedLegacy 一处）：清理都做完再接着做 */
        const halfDone: string[] = [];
        /** 页面上出现过的节点号（接着做之前问内核要用，见本函数末尾） */
        let marksSeen = new Set<string>();
        wl.layer.removeAttribute("data-degrade");
        if (mindWireWordWire.get()) {
            const rootID = protyle.block.rootID;
            // 新记法的线在前、旧线在后；seen＝页面上出现过的旧线号（下面的孤儿清理要）、middles＝旧线里不是端点的片段
            // （藏圆点要）、relations＝旧属性里关系色的原值
            const { models, seen, middles, relations, nodesSeen } = readChainModels(element, attr);
            marksSeen = nodesSeen;
            // 升级做到一半刷新了页面（设计「三」第 6 条）：内存里的「正在升级」标记跟着刷新没了，靠数据认——这个线号的
            // 旧链接还在页面上、新属性里有同线号的记录、记录里有页面上找不到的节点。认出来的等下面的清理都做完了
            // 再接着做（见本函数末尾）：清理和它都会写那两个旧属性，先后做，别交错着写。同一次会话里做断的
            // （内存里记着正在升级）不认：那要等用户再点，不然每回重画都去试一遍。这次页面会话里刚升完的也不认
            // （upgradedWires）：旧链接回来是撤销，接着做就是把撤销重做一遍
            halfDone.push(...halfUpgradedLegacy({ chainsAttr: attr?.[CHAINS_ATTR], seen, nodesOnPage: nodesSeen })
                .filter((wireId) => !upgradingWires.has(wireId) && !isUpgraded(rootID, wireId)));
            // 删除钮记下的线（只要这一篇的；过期的顺手清掉）
            const knownDeleted = deletedWireIds(deletedWires, protyle.block.rootID);
            // 长文自动降级 D11（spec §4.1.5）：超过 120 段=砍装饰（流动+圆点）不砍功能
            // （整线/跳转/残端 chip/迷你条保留）；段数回落自动恢复。层属性=e2e 断言锚。
            // 按段数算、不按线数——新记法一条线可能有很多段（设计「四」第 9 条）。
            // 值必须写实 "1"：toggleAttribute 只设空串，[data-degrade="1"] 选择器与
            // 断言均不命中（□5 D11 造数补验实锤，CSS 藏点+断言此前恒假）
            const degraded = models.reduce((sum, m) => sum + chainSegments(m.nodes).length, 0) > 120;
            if (degraded) {
                wl.layer.setAttribute("data-degrade", "1");
            } else {
                wl.layer.removeAttribute("data-degrade");
            }
            const pass: DrawPass = {
                protyle, degraded, relations, painted: new Set(), forks: new Map(), endpoints: new Set(), inner: new Set(),
                dotEdge: new Map(), arrowEdges: new Map(), dots: [], anchors: new Map(), lanes: new Map(),
            };
            // 分道（流动兔 2026-11-29：几条线从同一个词出来，原先线头都在词的中心，到相近的两个词就大段重合成一条）：
            // 先把这一回要画的线各节点的位置都定下、交 给 segmentLanes，算出各对节点之间那一段两头各走第几道；
            // 位置记在 pass 里，下面画的时候不再量一遍
            const segments: { wire: string; from: SegmentEnd; to: SegmentEnd }[] = [];
            /** 线头所在的词片各编一个号：同一个节点号被切成几片、两条线各用一片时，线头本来就在不同的片上，不算共用 */
            const spots = new Map<Element, number>();
            const endOf = (a: NodeAnchor): SegmentEnd => {
                const pos = a.node.pos!;
                let group = spots.get(pos);
                if (group === undefined) spots.set(pos, group = spots.size);
                return { id: a.node.nodeId, box: a.box, group };
            };
            for (const m of models) {
                const anchors = m.nodes.map((node) => anchorOf(node, origin));
                pass.anchors.set(m, anchors);
                for (const seg of chainSegments(m.nodes)) {
                    const from = anchors[seg.i];
                    const to = anchors[seg.j];
                    if (from && to) segments.push({ wire: m.wireId, from: endOf(from), to: endOf(to) });
                }
            }
            pass.lanes = segmentLanes(segments);
            for (const m of models) {
                nw += drawChain(wl, origin, m, pass, middles.get(m.wireId) ?? []);
            }
            // 圆点收尾：一个词只挂得下一个 CSS 圆点，其余几头出线的圆点由 svg 补画——跨行词（CSS 点藏了）、
            // 出线缘不是 CSS 点那一缘（线穿过一个词：上一段从词顶进、下一段从词底出；两条线一上一下）、
            // 这个词的 CSS 点被箭头占了（箭头在词的另一头）。留到所有线画完再定：后面画的线也会占掉这个词的 CSS 点。
            // 箭头所在的那一缘不补：多段的线里同一个词既是这一段的箭头端、又是相邻那一段的端头，两段走同一缘
            // （同行、V 形、Λ 形）时补上去就叠在箭头三角形上。
            // 倒着插：每颗都插在自己那段线的紧后面，后插的会把先插的往后挤——倒着走完，次序才和登记时一样
            // （同一条线两头都补圆点：先第一头、后第二头，和改动前一样）
            // 同一个词片上同一个位置只补一颗：一条线穿过被别的线共用的词，它进、出这个词的两个线头都在正中
            const dotted = new Map<HTMLElement, Set<string>>();
            for (let k = pass.dots.length - 1; k >= 0; k--) {
                const d = pass.dots[k];
                // 箭头脚下不留圆点：同一个词片上、同一缘、线头离箭头不到 6px 的那一头跳过。分道以后别的线头已经让开了，
                // 只比缘会把它们一起跳过（改成比位置）
                if (pass.arrowEdges.get(d.span)?.some((a) => a.edge === d.edge && Math.abs(a.x - d.cx) < 6)) continue;
                const spot = `${d.edge}|${d.cx}`;
                let seen = dotted.get(d.span);
                if (!seen) dotted.set(d.span, seen = new Set());
                if (seen.has(spot)) continue;
                // 这个词片的 CSS 圆点被分道藏了（线头排开时给它加了 nodot 类）→ 由 svg 画在线头上，不管带不带箭头类；
                // 不分道的照旧看：折行的词、出线缘和 CSS 点那一缘对不上的，才补
                if (d.multiline || d.span.classList.contains("tomato-mind-wire-nodot") || pass.dotEdge.get(d.span) !== d.edge || d.span.classList.contains(ARROW_CLASS)) {
                    seen.add(spot);
                    d.path.parentNode!.insertBefore(svgDot(d), d.path.nextSibling);
                }
            }
            // 不是任何一段端点的词片藏圆点（被切开的词里不靠外的那几片、旧线里不是端点的片段）：留到所有线画完
            // 再判——同一个词切开的两片分属两条方向相反的线时，先画的那条不能把后画那条的端点藏掉
            for (const s of pass.inner) {
                if (!pass.endpoints.has(s)) s.classList.add("tomato-mind-wire-nodot");
            }
            // 孤儿清理（spec §3.2）：线真没了，属性条目才跟着删（关系色＋箭头并成一次写，一步撤销）。
            // 页面上没有 ≠ 线没了：长文档内核只加载一部分块，只看页面会把没加载的线全当孤儿——
            // 打开长文档这一下就删（2026-11-26 实例复现）。所以页面上没有的先当候选，内核两级确认
            // （wiresGoneFromDoc）后才删；没确认成的一条都不删
            const candidates = absentWireIds(seen, attr?.[RELATIONS_ATTR], attr?.[ARROWS_ATTR]);
            if (candidates.length && !readOnly) {
                const goneFromDoc = await wiresGoneFromDoc(protyle.block.rootID, candidates, attr?.updated);
                if (wl.gen != gen) return;
                if (goneFromDoc?.size || knownDeleted?.size) {
                    // 等内核回话期间属性可能被改过（点了箭头钮、别的编辑器连了新线）：按最新的属性算；
                    // 且只删问过的那批（goneFromDoc 只含上面这批候选，新添的线号不在里面）
                    const fresh = await siyuan.getBlockAttrs(protyle.block.rootID);
                    if (wl.gen != gen) return;
                    const patch = orphanAttrPatch({
                        relations: fresh[RELATIONS_ATTR],
                        arrows: fresh[ARROWS_ATTR],
                        seen,
                        goneFromDoc,
                        knownDeleted,
                    });
                    if (patch) {
                        const attrs = {} as AttrType;
                        if (patch.relations != null) attrs[RELATIONS_ATTR] = patch.relations;
                        if (patch.arrows != null) attrs[ARROWS_ATTR] = patch.arrows;
                        try {
                            await siyuan.setBlockAttrs(protyle.block.rootID, attrs);
                            dlog(`orphan cleanup root=${protyle.block.rootID} gone=${patch.gone.join(",")} relations="${patch.relations ?? ""}" arrows="${patch.arrows ?? ""}"`);
                            forgetDeletedWires(deletedWires, protyle.block.rootID, patch.gone);
                            // 旧线升级只剩第 5 步没做成的（两端都换成了节点标记、旧条目没删），条目在这儿被兜掉：
                            // 条目一删这条线就没有没收尾的了，「正在升级」的标记一并清掉——之后同线号再冒出旧链接
                            // 是后粘贴进来的副本，不按「升级没做完」去摘它
                            patch.gone.forEach((id) => upgradingWires.delete(id));
                            // 其中新属性里有同线号记录的（升级只剩第 5 步没做成、这会儿兜完的）：这次页面会话里算它升完了
                            // （见 upgradedWires）——之后再按 Ctrl+Z 撤回旧链接，不去自动接着做
                            const upgradedHere = parseChains(attr?.[CHAINS_ATTR]);
                            patch.gone.filter((id) => Object.hasOwn(upgradedHere, id)).forEach((id) => noteUpgraded(protyle.block.rootID, id));
                        } catch (err) {
                            dlog(`orphan cleanup error ${err}`);
                        }
                    }
                }
            }
            // 新记法的清理（设计「六、出错怎么办」第 1、2 条）：线上的词没了，记录里那个节点要跟着去掉——
            // 剩两个以上两头自然接上、剩一个当成没连完的起点、一个不剩整条线消失。页面上看不到一个词不等于
            // 它真没了（长文档内核只加载一部分块），所以页面上没有的节点只是候选：先问索引、再导出正文复核
            // （nodesGoneFromDoc，查的是节点标记），确认不在文档里了才删。确认之前线在那里断开（线模型本来就
            // 这么画），确认不成的一条都不删。一次重画里每条线只过一遍这里：缺几个节点并成一次问、一次写；
            // 正在升级的线、重画认出「做到一半」等着接着做的线、旧属性里还留着线号的线（升级没收尾）不碰。
            // 撤销（「六」第 4 条：撤销只撤正文）另算——升完之后用户按 Ctrl+Z，两头的节点标记换回旧链接、记录还在：
            // 带「升完了」记号、线号又在页面上挂着旧链接的线（wiresOnPage）不截短；撤到底（节点全没了、内核确认过）
            // 的整条还原成旧线，关系色和箭头写回两个旧属性（cleanupChains 的 restored）。
            // 清完写回属性、重画，两头的线接上
            if (!skipChainCleanup && !readOnly) {
                /** 问过内核才知道升级没收尾的旧线（见下面 cleanup）：这回也不碰 */
                let unfinished: string[] = [];
                /** 这回不碰的线：正在升级的、重画认出「做到一半」还等着接着做的（halfDone）、问过内核才知道没收尾的
                 *  （unfinished）。后两种记录里有页面上找不到的节点是正常的——那一头的旧链接还没换成节点标记；旧属性里
                 *  有它条目的靠条目也认得出，没有条目的（没改过色的旧线）只靠这两处。不然清理抢在接着做前面，把记录
                 *  删掉或截短，线当场断掉一头。算的那一刻的（等内核回话期间可能有别的升级开跑或者做完） */
                const skipNow = () => new Set<string>([...upgradingWires, ...halfDone, ...unfinished]);
                const missing = missingChainNodes({
                    chainsAttr: attr?.[CHAINS_ATTR],
                    seen: nodesSeen,
                    legacy: { relations: attr?.[RELATIONS_ATTR], arrows: attr?.[ARROWS_ATTR] },
                    wiresOnPage: seen,
                    skip: skipNow(),
                });
                /** 两级确认（「六」第 2 条）：缺的节点确实没了、又不属于升级没收尾的线才清掉。回要写回的；没确认成、
                 *  没什么可删 → null */
                const cleanup = async (): Promise<ReturnType<typeof cleanupChains>> => {
                    const goneInIndex = await missingInIndex(rootID, missing, nodePresenceSql);
                    if (wl.gen != gen || !goneInIndex) return null;
                    // 两样不等索引、正文说了算（索引是异步的，这一回重画多半赶不上）：
                    //   · 撤到底的候选（撤销把两头的标记都撤回去了）——等索引确认齐了，旧线要等到下一次重画（刷新）才回来
                    //     （2026-12-01 实例复测）；
                    //   · 右键「从线上去掉这个词」刚摘掉标记的节点（removedNodes）——实例实测索引 2.6 秒才跟上，线会断到
                    //     用户下一次操作。
                    // 普通清理照旧：索引说没了的才去读正文复核
                    const undone = undoneChainNodes({
                        chainsAttr: attr?.[CHAINS_ATTR],
                        seen: nodesSeen,
                        legacy: { relations: attr?.[RELATIONS_ATTR], arrows: attr?.[ARROWS_ATTR] },
                        wiresOnPage: seen,
                        skip: skipNow(),
                    });
                    const toCheck = [...new Set([...goneInIndex, ...undone, ...(removedNodeIds(removedNodes, rootID) ?? [])])];
                    if (!toCheck.length) return null;
                    const content = await docContent(rootID, attr?.updated);
                    if (wl.gen != gen || content === null) return null;
                    // 正文里也找不到才算没了（索引说没了的、撤到底的候选、插件自己刚摘掉标记的）
                    const goneNodes = new Set(nodesMissingFrom(content, toCheck));
                    if (!goneNodes.size) return null;
                    // 缺的节点确实没了，还要分清它所在的线是不是「升级没收尾」的旧线：没改过色的旧线旧属性里没有条目，
                    // 还挂着旧链接的那一头又在没加载出来的块里（页面上认不出「做到一半」），记录里缺的这个节点看着就是
                    // 「词没了」——按节点标记去问内核必然问不到。按线号再问一句：文档里还有这个线号的旧链接，这条线就
                    // 不碰，等那一头上页面了再接着做。页面上看得到它旧链接的不问（撤销换标记、做到一半都看得到），
                    // 那些交给上面的认法（halfDone、isUpgraded）。问不成也一条都不删（和两级确认一个规矩）。
                    // 只对记录里最多两个节点的线问：旧线升出来的记录只有两端两个节点，三个以上的不可能是「升级到一半」
                    // （升到一半画不出段、没有小条，加不了词），不用豁免——不然线里的词真删了、文档里别处又留着同线号的
                    // 旧副本（撤销换标记撤回来的、没摘掉的副本）时，死节点永远不清、每回重画都再问一遍内核
                    const wires = [...new Set(Object.entries(parseChains(attr?.[CHAINS_ATTR]))
                        .filter(([w, rec]) => rec.nodes.length <= 2 && !seen.has(w) && rec.nodes.some((n) => goneNodes.has(n))).map(([w]) => w))];
                    const legacyInIndex = await missingInIndex(rootID, wires, wirePresenceSql);
                    if (wl.gen != gen || !legacyInIndex) return null;
                    unfinished = wires.filter((w) => !wiresMissingFrom(content, wires).includes(w));
                    if (unfinished.length) dlog(`chain cleanup root=${rootID} upgrade not finished: ${unfinished.join(",")}`);
                    return withChains(rootID, async () => {
                        // 等内核回话期间属性可能被改过（点了删除、别的编辑器连了线）：按最新的属性算
                        const fresh = await siyuan.getBlockAttrs(rootID);
                        if (wl.gen != gen) return null;
                        const p = cleanupChains({
                            chainsAttr: fresh?.[CHAINS_ATTR],
                            seen: nodesSeen,
                            legacy: { relations: fresh?.[RELATIONS_ATTR], arrows: fresh?.[ARROWS_ATTR] },
                            goneFromDoc: goneNodes,
                            wiresOnPage: seen,
                            skip: skipNow(),
                        });
                        if (!p) return null;
                        // 清掉的节点离开之前那条线的记录记下来（见 leftChains）：词挪回了页面上，照它接回原来的位置
                        const before = parseChains(fresh?.[CHAINS_ATTR]);
                        try {
                            // 撤销到底还原成旧线的：两个旧属性和线记录并成一次写入
                            const attrs = { [CHAINS_ATTR]: p.chains } as AttrType;
                            if (p.legacy) {
                                attrs[RELATIONS_ATTR] = p.legacy.relations;
                                attrs[ARROWS_ATTR] = p.legacy.arrows;
                            }
                            if ((await siyuan.setBlockAttrs(rootID, attrs)) === undefined) return null;
                            for (const r of p.removed) {
                                if (before[r.wireId]) noteDeparted(rootID, r.wireId, before[r.wireId], r.restored);
                            }
                            if (p.legacy) dlog(`chain cleanup root=${rootID} restored to legacy: ${p.removed.filter((r) => r.restored).map((r) => r.wireId).join(",")}`);
                            return p;
                        } catch (err) {
                            dlog(`chain cleanup error ${err}`);
                            return null;
                        }
                    }).catch((err) => {
                        dlog(`chain cleanup error ${err}`);
                        return null;
                    });
                };
                const patch = missing.length ? await cleanup() : null;
                if (wl.gen != gen) return;
                if (patch) {
                    dlog(`chain cleanup root=${rootID} removed=${patch.removed.map((r) => `${r.wireId}:[${r.nodeIds.join(",")}]`).join(" ")}`);
                    redrawWire(protyle, true);
                    return;
                }
            }
            // 离开线的节点回到页面上了：接回原来的位置（见 leftChains）。清理之后紧跟着的那回重画（skipChainCleanup）
            // 也走到这里——词在清理等内核回话的当口回来了，清理照旧把它去掉，靠这一步接回来。写成了重画，这一回到此为止
            if (!readOnly && await reattachDeparted(protyle, wl, gen, attr?.[CHAINS_ATTR], marksSeen)) {
                redrawWire(protyle, true);
                return;
            }
        }
        // 浮窗的内容区刚好包住文字，同行弧要往下伸三十来像素，下半截会被它的滚动容器裁到可视区外（2026-12-01 实测：
        // 弧最低在内容区往下第 77 像素处、可视高度只有 59）。画出了线就给正文区挂个类，样式表里靠这个类在下面垫出这块
        // 地方；面板的高度思源定死了，垫出来的空间从面板原有的留白里出，面板不会变大。没画出线（blankLayer）、线层拆掉
        // （disposeLayer）时把类摘掉。不走内联样式：思源给这个元素写的是内联 padding，而且 resize 浮窗时会整个重写一遍
        // （app/src/protyle/util/resize.ts → setPadding），内联的值既压不过它、也会被它冲掉。只给浮窗垫：搜索预览的底部
        // 思源自己留了四十来像素，同行弧最深二十来像素，够用（2026-12-03 实测），样式表里那条规则也只认浮窗
        if (isPopoverUI({ protyle } as Protyle)) protyle.wysiwyg.element.classList.toggle(POPOVER_PAD_CLASS, n + nw > 0);
        dlog(`draw ok root=${protyle.block.rootID} pairs=${n} word=${nw} scrollTop=${sc.scrollTop}`);
        // 残端 chip 水平钳制（spec §4.2）+ 占位带避让（□5 P1）：挂载循环结束后统一测量
        // （免逐个交错读写强制回流）；visibility 隐藏态保布局，offsetWidth 可测。避让先于
        // 钳制（避让后的位置仍受层缘 8px 钳制约束）；最后按当前滚动位首判显隐
        const layerW = wl.layer.clientWidth;
        const view = { top: sc.scrollTop, bottom: sc.scrollTop + sc.clientHeight };
        const visible: HTMLButtonElement[] = [];
        for (const rec of wl.stubs) {
            rec.probed = [false, false];
            rec.chips.forEach((c, ci) => {
                // 视口外的先不探：看不见，避让给不给它都一样；提前一圈内的滚进来前由懒探补上
                // （GitHub #85：全量探＝每个采样点一次强制布局，100+ 线时一轮 1 秒级冻结）
                const y = rec.ys[ci];
                if (y.bottom < view.top || y.top > view.bottom) return;
                rec.probed[ci] = true;
                visible.push(c);
            });
        }
        probeAndAvoidChipBatch(wl, visible, layerW); // 视口内的当场探完（重画本来就在重活里，不设帧预算）
        updateStubs(wl);
        // 升级做到一半刷新了页面的旧线（设计「三」第 6 条）：认出来了就自动接着做完，不用用户再点——upgradeLegacyWire
        // 按现在的状态给方案，没有「正在升级」的标记时它给的就是「接着做」。词级开关关着不动数据。
        // 接着做之前先问内核一句（resumableLegacyWires）：页面上认出来的那三样，线其实早就升完了、一头滚出了页面、
        // 页面上又剩着一处同线号的旧链接（副本）时也全中——接着做会把副本的旧链接换成线上的节点标记，副本被并进线里。
        // 分得出的是「缺的那个节点的标记还在不在文档里」；内核没答上来就不接着做，等它答上来的那回重画
        // （没确认成不动，和清理一个规矩）。用户点了还挂着旧链接的那一头照常接着做，不过这一问
            if (!readOnly && wordWireOn() && halfDone.length) {
            const gone = await nodesGoneFromDoc(protyle.block.rootID, chainNodesMissing(attr?.[CHAINS_ATTR], halfDone, marksSeen), attr?.updated);
            if (wl.gen != gen) return;
            const ready = resumableLegacyWires(halfDone, attr?.[CHAINS_ATTR], marksSeen, gone);
            if (ready.length < halfDone.length) dlog(`half-upgraded not resumed root=${protyle.block.rootID} wires=${halfDone.filter((w) => !ready.includes(w)).join(",")}`);
            ready.forEach((wireId) => void upgradeLegacyWire(protyle, wireId));
        }
    } catch (err) {
        dlog(`draw error ${err}`);
    }
}

/** 词挪回了页面上：把它接回原来的线（见 leftChains）。chainsAttr＝这回重画开头读到的线记录，nodesOnPage＝这回扫到的
 *  节点号。记号里还在管的节点，已经在某条线上的先划掉（接上了，没什么可接的了）；剩下的在页面上、又不在任何一条线上
 *  的就是回来了的——按最新的属性一条线一条线地接（reattachChainNodes），并成一次写回。排队（withChains）、属性读不回来
 *  不动。写成了把接回去的节点从记号里划掉，回 true（调用方重画）；没写成的记号留着，下回重画再试 */
async function reattachDeparted(
    protyle: IProtyle, wl: WireLayer, gen: number, chainsAttr: string | null | undefined, nodesOnPage: ReadonlySet<string>,
): Promise<boolean> {
    const rootID = protyle.block.rootID;
    const byWire = leftChains.get(rootID);
    if (!byWire?.size) return false;
    /** 回来了的节点：记号里有它、在页面上、又不在任何一条线上 */
    const back = new Set<string>();
    for (const list of byWire.values()) {
        for (const d of list) {
            for (const n of d.record.nodes) if (nodesOnPage.has(n) && !chainsWithNode(chainsAttr, n).length) back.add(n);
        }
    }
    if (!back.size) return false;
    const fgen = flowGen;
    const result = await withChains(rootID, async () => {
        const fresh = await readChainsAttrs(rootID);
        if (fgen !== flowGen || wl.gen != gen || !fresh) return null;
        let attr = fresh[CHAINS_ATTR];
        const done: string[] = [];
        for (const list of byWire.values()) {
            for (const d of list) {
                const returning = d.record.nodes.filter((n) => back.has(n));
                const p = returning.length ? reattachChainNodes(attr, d, returning) : null;
                if (!p) continue;
                attr = p.chains;
                done.push(...returning);
            }
        }
        if (!done.length) return { attr, done };
        return (await writeChainsAttr(rootID, attr)) ? { attr, done } : null;
    }).catch((err) => {
        dlog(`chain reattach error ${err}`);
        return null;
    });
    if (fgen !== flowGen || wl.gen != gen || !result) return false;
    // 记号里的节点都已经在某条线上了（接回去了、或者本来就在）→ 这个记号没用了，划掉；还有没回来的节点，留着
    for (const [wireId, list] of byWire) {
        byWire.set(wireId, list.filter((d) => !d.record.nodes.every((n) => chainsWithNode(result.attr, n).length)));
        dropEmptyDeparted(rootID, byWire, wireId);
    }
    if (!result.done.length) return false;
    dlog(`chain reattach root=${rootID} nodes=${result.done.join(",")}`);
    return true;
}

/** 问索引的语句（旧线按线号、节点标记按节点号）和拿正文复核的判定，两级确认的两头各认一种标记 */
type PresenceSql = (rootId: string, ids: string[]) => string;
type MissingCheck = (content: string | null | undefined, ids: string[]) => string[];

/** 第一级：问索引。标记在 blocks.markdown 里是原样的；号多时分批。回「索引里没有的号」；
 *  没答上来（接口失败、返回异常、索引里没有这篇文档——这时「查不到」说明不了线没了）→ null。
 *  原先每回重画都真去问（当时觉得便宜）；长文档里没渲染出来的节点每回都是同一批候选，中文每上屏一个词
 *  就重画一回（GitHub #85），现在同一组候选保鲜期内直接用上回问到的（indexMemo） */
async function missingInIndex(rootID: string, ids: string[], sqlOf: PresenceSql): Promise<Set<string> | null> {
    const kind = sqlOf === nodePresenceSql ? "node" : "wire";
    const memo = indexMemo.get(rootID, kind, ids);
    if (memo) return memo;
    const missing = new Set<string>();
    for (let i = 0; i < ids.length; i += PRESENCE_CHUNK) {
        const chunk = ids.slice(i, i + PRESENCE_CHUNK);
        try {
            const present = presentWireIds(await siyuan.sql(sqlOf(rootID, chunk)), chunk);
            if (!present) return null;
            for (const id of chunk) {
                if (!present.has(id)) missing.add(id);
            }
        } catch (err) {
            dlog(`orphan presence error ${err}`);
            return null;
        }
    }
    indexMemo.put(rootID, kind, ids, missing);
    return missing;
}

/** 第二级的正文：读文档正文（exportMdContent）。索引是异步队列、会滞后（同步刚合并进来的新线、刚连好的线都可能
 *  还查不到）；正文是事务当时落盘的。没读到（接口失败）→ null；读到了但没有 content → undefined。
 *  updated＝这回重画开头读到的文档 updated，有就按它复用上回的正文（libs/mindWireData.ts 的 ContentMemo：
 *  文档没改过就不再导，原先每回重画都导一回）。
 *  显式传 refMode=0（原始文本）：复核只认正文里有没有 [词](#tomato-mindnode-号) 这种子串，不需要解析块引用。
 *  不传的话跟用户「导出设置 → 块引用模式」走，设成「脚注＋锚点哈希」时内核要逐个引用去取被引用的块再递归——
 *  一篇两百多个跨文档引用的文档本机实测一次 3.5～4.2 秒（其它模式 4 毫秒）；期间内核的别的请求全排队，
 *  思源自己的检索、菜单、集市一起转圈（GitHub #85 用户录制：两回导出各占住内核 3.4 秒、14 秒）。
 *  保鲜只给 2 分钟：编辑器里打字会刷文档的 updated（实例实测），可走 API 改块（别的插件重写块）不刷——那种情况下
 *  正文变了键没变，靠过期兜底，最多晚 2 分钟复核 */
const CONTENT_TTL_MS = 2 * 60_000;
const contentMemo = new ContentMemo(CONTENT_TTL_MS);

async function docContent(rootID: string, updated?: string | null): Promise<string | null | undefined> {
    const memo = contentMemo.get(rootID, updated);
    if (memo !== null) return memo;
    try {
        const exported = await siyuan.call("/api/export/exportMdContent", { id: rootID, refMode: 0 }) as { content?: string } | null | undefined;
        const content = exported?.content;
        if (typeof content === "string") contentMemo.put(rootID, updated, content);
        return content;
    } catch (err) {
        dlog(`orphan content check error ${err}`);
        return null;
    }
}

/** 内核两级确认：候选线号／节点号里，哪些的标记真的已经不在这篇文档里。返回「没了的」集合——只含传进来
 *  的号；没确认成（接口失败、返回异常、索引里没有这篇文档、正文没读到）→ null，调用方一条都不删 */
async function marksGoneFromDoc(rootID: string, ids: string[], sqlOf: PresenceSql, missingIn: MissingCheck, updated?: string | null): Promise<Set<string> | null> {
    const missing = await missingInIndex(rootID, ids, sqlOf);
    if (!missing?.size) return missing;
    const content = await docContent(rootID, updated);
    return content === null ? null : new Set(missingIn(content, [...missing]));
}

/** 旧线的孤儿清理（按线号查 [词](#tomato-mindwire-线号)） */
const wiresGoneFromDoc = (rootID: string, wireIds: string[], updated?: string | null) => marksGoneFromDoc(rootID, wireIds, wirePresenceSql, wiresMissingFrom, updated);
/** 新记法的清理（按节点号查 [词](#tomato-mindnode-节点号)，设计「六、出错怎么办」第 2 条：查的东西从线号换成节点标记） */
const nodesGoneFromDoc = (rootID: string, nodeIds: string[], updated?: string | null) => marksGoneFromDoc(rootID, nodeIds, nodePresenceSql, nodesMissingFrom, updated);

/** 线对收集：块引用 + 互链（均限定本编辑器内；跨编辑器锚点在内容坐标系下无法表达，跳过） */
function collectPairs(element: HTMLElement): [string, string][] {
    const pairs: [string, string][] = [];
    element.querySelectorAll(`span[data-type="block-ref"]`).forEach((e: HTMLElement) => {
        if (mindWireStarRefOnly.get() && e.textContent.trim() != "*") return;
        const id2 = getAttribute(e, "data-id");
        const id1 = getID(e);
        if (id1 && id2 && id1 != id2) pairs.push([id1, id2]);
    });
    element.querySelectorAll(`div[custom-lnk-my-id]`).forEach((e: HTMLElement) => {
        const id1 = getAttribute(e, "data-node-id");
        getAttribute(e, "custom-lnk-to-ids")
            ?.split(",")
            ?.forEach(lnk => {
                const t = element.querySelector(`div[custom-lnk-my-id="${lnk}"]`);
                const id2 = t ? getAttribute(t as HTMLElement, "data-node-id") : "";
                if (id1 && id2 && id1 != id2) pairs.push([id1, id2]);
            });
    });
    return pairs;
}

/** 扫页面上的链接标记片段：旧线号的链接、新记法的节点标记同一个扫法，只差前缀和「紧挨着」怎么判。
 *  前缀选择器天然不命中批注（#tomato-anno-）与普通链接。data-type 用 ~= 词匹配——
 *  内核把加粗等行内格式合并进锚 span 成复合词表（"strong a"），精确匹配漏带格式 run
 *  （anno 家族 09-16 同病已修，本族同款）。同一个 href 接连出现的两片标上「是不是紧挨着」：
 *  紧挨着＝同一个词被切开了，归类时先并成一个点 */
function collectMarkItems(element: HTMLElement, prefix: string, joined: (prev: Node, next: Node) => boolean): WordWireItem<HTMLElement>[] {
    const items: WordWireItem<HTMLElement>[] = [];
    const lastByHref = new Map<string, HTMLElement>();
    element.querySelectorAll(`span[data-type~="a"][data-href^="${prefix}"]`).forEach((e: HTMLElement) => {
        const href = getAttribute(e, "data-href");
        if (!href) return;
        const prev = lastByHref.get(href);
        items.push({ href, end: e, joined: prev ? joined(prev, e) : false });
        lastByHref.set(href, e);
    });
    return items;
}

/** 旧线号的链接片段（#tomato-mindwire-线号），按文档顺序 */
function collectWordWireItems(element: HTMLElement): WordWireItem<HTMLElement>[] {
    return collectMarkItems(element, WORD_WIRE_HREF_PREFIX, wireFragmentsJoined);
}

/** 词级线收集（spec §3）：本编辑器内旧线号的标记 span 按 wireId 分组配对 */
export function collectWordWires(element: HTMLElement) {
    return groupWordWires(collectWordWireItems(element));
}

/** 新记法的节点标记（#tomato-mindnode-节点号，mindWireChain.ts）：页面上出现的节点归类——
 *  每次出现按文档顺序记下，被切开的词的几片算一次出现 */
export function collectNodeMarks(element: HTMLElement) {
    return groupNodeMarks(collectMarkItems(element, NODE_HREF_PREFIX, nodeFragmentsJoined));
}

/** 读线模型（设计 2026-11-27-mindwire-chain-design.md「一、架构」读的数据流）：扫一遍页面上的两种标记，
 *  合上文档根属性——新属性 custom-mindwire-chains 里的线记录＋节点标记，旧线号的链接＋两个旧属性（关系色、
 *  箭头，设计 2026-11-25-mindwire-small-batch-design.md「一、箭头」；不认识的值读的时候当没有）。
 *  只读：不改页面、不改属性。models＝画线只认的线模型，新记法的线在前、旧线在后；
 *  seen＝页面上出现过的旧线号（含单端，旧线的孤儿清理要）；middles＝旧线里不是端点的片段（藏圆点要）；
 *  relations＝旧属性里关系色的原值（线模型里的关系是清洗过的）；nodesSeen＝页面上出现过的节点号（新记法的清理要） */
export function readChainModels(element: HTMLElement, attr: Record<string, string> | null | undefined) {
    const legacy = {
        items: collectWordWireItems(element),
        relations: parseRelations(attr?.[RELATIONS_ATTR]),
        arrows: parseArrows(attr?.[ARROWS_ATTR]),
    };
    const { seen, middles } = groupWordWires(legacy.items);
    const marks = collectNodeMarks(element);
    const models = buildChainModels({
        chainsAttr: attr?.[CHAINS_ATTR],
        marks,
        legacy,
    });
    return { models, seen, middles, relations: legacy.relations, nodesSeen: new Set(marks.at.keys()) };
}

/** 跨行 inline span 的 getBoundingClientRect 是联合盒（横向中心落在两行间空白），
 *  端点几何取 Range.getClientRects 的第一行 fragment（读序起点行）；无 range 时回退联合盒 */
function firstFragmentRect(s: HTMLElement): { rect: DOMRect; multiline: boolean } {
    try {
        const range = document.createRange();
        range.selectNodeContents(s);
        const rects = range.getClientRects();
        if (rects.length > 1) return { rect: rects[0], multiline: true };
        if (rects.length === 1) return { rect: rects[0], multiline: false };
    } catch { /* 回退联合盒 */ }
    return { rect: s.getBoundingClientRect(), multiline: false };
}

/** 词级线的颜色：关系色是 Pro 门禁（colorfull＋验签），关着时全线默认色 */
function wordColor(relation: string | undefined): string {
    return mindWireColorfull.get() && lastVerifyResult()
        ? relationColor(relation)
        : "var(--b3-font-color4)";
}

/** 线里一个节点在页面上的位置（一轮重画里算一次，这条线各段共用）：node.pos＝画线用的那一页元素 */
interface NodeAnchor {
    node: ChainNode<HTMLElement>;
    /** pos 那一页元素的内容坐标盒（wordWireGeometry 的入参） */
    box: WordBox;
    /** 词上方可用空间（顶缘出线距、去向小标签下置都要） */
    gapAbove: number;
    /** 这个词折了行（CSS 圆点藏掉、svg 补画） */
    multiline: boolean;
}

/** 一轮重画里各条线共用的状态 */
interface DrawPass {
    protyle: IProtyle;
    degraded: boolean;
    /** 旧属性里关系色的原值：小条色点的按下态按它比（线模型里的关系是清洗过的，不认识的值当「关联」） */
    relations: Record<string, string>;
    /** 已经上过色的节点号：一个节点在好几条线里，圆点和背景只取经过它的第一条线的颜色（「四」第 10 条） */
    painted: Set<string>;
    /** 同一对节点之间已经画过几条线：第几条就多垂一档（「四」第 8 条岔开） */
    forks: Map<string, number>;
    /** 当过段端点的词片 */
    endpoints: Set<HTMLElement>;
    /** 等所有线画完再藏圆点的词片：被切开的词里不是位置的那几片、旧线里不是端点的片段 */
    inner: Set<HTMLElement>;
    /** 每个当过端点的词，它的 CSS 圆点落在哪一缘：一个词只挂得下一个 CSS 圆点，第一次当端点时定下 */
    dotEdge: Map<HTMLElement, "bottom" | "top">;
    /** 每个带着箭头的词片，箭头落在它的哪一缘、哪个位置：同一缘同一位置的线头不再补 svg 圆点（箭头脚下不能剩圆点） */
    arrowEdges: Map<HTMLElement, { edge: "bottom" | "top"; x: number }[]>;
    /** 每一段两头待定的 svg 圆点：等所有线画完再定哪几头要补（见 drawWireLayer 收尾） */
    dots: SegDot[];
    /** 这回画的每条线各节点的位置（分道预处理时量的，画的时候不再量） */
    anchors: Map<ChainModel<HTMLElement>, (NodeAnchor | null)[]>;
    /** 分道：每条线在各节点上走第几道（见 mindWireGeom 的 segmentLanes） */
    lanes: Map<string, Map<string, number>>;
}

/** 一段线的一头可能要补的 svg 圆点 */
interface SegDot {
    span: HTMLElement;
    edge: "bottom" | "top";
    /** 这个词折了行（CSS 圆点藏了，这一头一定要 svg 补） */
    multiline: boolean;
    cx: number;
    dotY: number;
    color: string;
    /** 这一段的可见 path：圆点补在它后面（和改动前一样，在这条线自己的箭头、命中走廊之前） */
    path: SVGPathElement;
}

/** svg 圆点（跨行端点、一个词好几头出线时补画；CSS ::after 圆点挂实现定义 fragment 会与端点分离，P0-1） */
function svgDot(d: SegDot): SVGCircleElement {
    const dot = document.createElementNS(SVG_NS, "circle");
    dot.setAttribute("class", "tomato-mind-wire-dot");
    dot.setAttribute("cx", d.cx.toString());
    dot.setAttribute("cy", d.dotY.toString());
    dot.setAttribute("r", "2.5");
    dot.style.fill = d.color;
    dot.style.stroke = "var(--b3-theme-background)";
    dot.style.strokeWidth = "1px";
    return dot;
}

/** 给线里一个找得到的节点定页面位置。没渲染出来的（矩形全 0，虚拟滚动）这一轮先当没有，由下轮补 */
function anchorOf(node: ChainNode<HTMLElement>, origin: { left: number; top: number }): NodeAnchor | null {
    const pos = node.pos;
    if (!pos) return null;
    const frag = firstFragmentRect(pos);
    if (!frag.rect.width && !frag.rect.height) return null;
    const box = toContentRect(frag.rect, origin);
    return { node, box, gapAbove: availAboveOf(pos, box.top, origin.top), multiline: frag.multiline };
}

/** 画一条线（设计「四、怎么画」）：找得到、也渲染出来了的节点先各定下页面位置，相邻两个之间各画一段
 *  （drawWordOne），整条线一个颜色，包在一个 <g> 里。返回画了几段。
 *  找不到的节点把线断开（「四」第 3 条）：它两头各少一段，不把两头的词接起来；找得到两头照常上线色。
 *  只剩一个点（没连完的起点、别的词找不到或没渲染出来）不成线，和旧线的孤儿起点一样只留圆点。
 *  middles＝旧线里不是端点的片段（groupWordWires 的 middles）：线色照样写上、藏圆点，和改动前一样 */
function drawChain(
    wl: WireLayer, origin: { left: number; top: number }, chain: ChainModel<HTMLElement>, pass: DrawPass, middles: HTMLElement[] = [],
): number {
    // 节点位置：分道预处理时量好的（pass.anchors），不再量一遍
    const anchors = pass.anchors.get(chain) ?? chain.nodes.map((node) => anchorOf(node, origin));
    const drawn = anchors.filter((a): a is NodeAnchor => !!a);
    if (drawn.length < 2) return 0;
    // 小条上色点的按下态：旧线按旧属性里的原值比（手改成不认识的值时没有哪个色点算选中，和改动前一样）；
    // 新记法的线记录读的时候已经清洗过（不认识的值当「关联」）。线的颜色两边都按关系色查表，不认识的值落在「关联」上
    const relation = chain.legacy ? pass.relations[chain.wireId] : chain.relation;
    const color = wordColor(relation);
    // 节点身上的圆点和淡背景（「四」第 10 条）：取经过它的第一条线的颜色，这个词的所有片段一起上
    for (const a of drawn) {
        if (pass.painted.has(a.node.nodeId)) continue;
        pass.painted.add(a.node.nodeId);
        for (const f of a.node.frags) f.style.setProperty(ACCENT_VAR, color);
    }

    const group = document.createElementNS(SVG_NS, "g");
    group.setAttribute("class", CHAIN_CLASS);
    group.setAttribute("data-wire", chain.wireId);
    group.setAttribute("data-legacy", chain.legacy ? "1" : "0");
    group.setAttribute("data-nodes", chain.nodes.map((n) => n.nodeId).join(","));
    wl.svg.appendChild(group);
    // 箭头画在每一段的哪一头（「四」第 7 条）：fwd＝顺着词在线里的先后（每一段的第二头），rev 反过来；关着不画
    const arrowAt = arrowEndIndex(chain.arrow);
    // 悬停态（「四」第 5 条）：整条线的段、线上所有的词——鼠标移到任何一段上一起亮（setChainHot）
    const hot: ChainHot = { group, paths: [], words: [], order: [], on: false };
    let count = 0;
    for (const seg of chainSegments(chain.nodes)) {
        const from = anchors[seg.i];
        const to = anchors[seg.j];
        // 有一头没渲染出来：这一段先不画，等下一轮
        if (!from || !to) continue;
        // 同一对节点上的第几条线：正着连、反着连算同一对
        const pair = [from.node.nodeId, to.node.nodeId].sort().join("|");
        const spread = pass.forks.get(pair) ?? 0;
        pass.forks.set(pair, spread + 1);
        // 这一段两头各走第几道（分道）：这个词上还挂着别的线才排开，否则是 0
        const byNode = pass.lanes.get(chain.wireId);
        drawWordOne(wl, group, chain, relation, seg.i, from, to, color, pass, arrowAt, spread, [byNode?.get(from.node.nodeId) ?? 0, byNode?.get(to.node.nodeId) ?? 0], hot);
        count++;
    }
    group.setAttribute("data-segs", count.toString());

    for (const a of drawn) {
        a.node.pos!.setAttribute(NODE_ATTR, a.node.nodeId);
        // 被切开的词里不是位置的那几片：几片共用一个节点号、算一个点，只留位置那一片的圆点
        for (const f of a.node.frags) if (f !== a.node.pos) pass.inner.add(f);
    }
    // 线上所有的词：找得到位置的节点，全部片段都算（被切开的词整词一起亮）
    for (const n of chain.nodes) hot.words.push(...n.frags);
    for (const m of middles) {
        m.style.setProperty(ACCENT_VAR, color);
        pass.inner.add(m);
        hot.words.push(m);
    }
    // 残端 chip（□4）只挂线头线尾（「四」第 6 条：中间的节点不挂）：标签取对端词；点击与点线/锚词跳转共用 jumpWire。
    // □5 拍板：锚上方可用空间（到所在块上一有盒兄弟）<38px 时上态 chip 下置防贴碰
    const head = drawn[0];
    const tail = drawn[drawn.length - 1];
    attachStubs(wl, head.box, tail.box, head.node.pos!.textContent ?? "", tail.node.pos!.textContent ?? "", color,
        () => jumpWire(wl, head.node.pos!, tail.node.pos!), [head.gapAbove, tail.gapAbove]);
    return count;
}

/** 词级的一段（spec §4.1+§12）：线里相邻两个节点之间。方向感知锚点——同行双底缘 +8px 下出线（现状），
 *  跨行对端在上→本端顶缘出线；缘/端点/圆点几何全在 wordWireGeometry 一次判定。
 *  线色（accent）由 drawChain 写到节点的全部片段上（整条线一个颜色），这里只给当端点的这一片挂类。
 *  跨行词的 CSS ::after 圆点挂实现定义 fragment 会与端点分离（P0-1）：改由 svg circle
 *  画点（dotY=端点靠词一侧 3.5px，底/顶缘同构），CSS 点藏掉。
 *  □3：同 d 隐形命中走廊（pointer-events:stroke）挂交互——hover 高亮这一段两头/点线跳转/长按迷你条
 *  □4 D11：降级档（>120 段）不加流动、藏圆点（跨行 svg circle 同跳过——CSS 只藏 ::after 罩不到它）
 *  箭头（设计 2026-11-25-mindwire-small-batch-design.md「一、箭头」）：arrowAt＝这一段画箭头的那一头，画 svg
 *  三角形（尖=端点+长度×heads）、不画圆点——不画圆点分两步，缺一不可：一律给那端的 span 加类藏 CSS ::after
 *  点（线跨行而词没折行时圆点全靠它）；词折行时圆点改由 svg circle 画，这里按端跳过。降级档藏圆点但照画
 *  箭头（箭头表示方向）。
 *  spread＝同一对节点上这是第几条线（岔开）。lanes＝这一段两头各走第几道（分道：这个节点上还挂着别的去向的线
 *  才排开，见 mindWireGeom 的 LANE_X）。index＝这一段靠前那一头在线记录里是第几个节点（段号）；
 *  relation＝小条色点按下态比的那个值（见 drawChain）；hot＝整条线的悬停态（这一段并进去，见 setChainHot） */
function drawWordOne(
    wl: WireLayer, group: Element, chain: ChainModel<HTMLElement>, relation: string | undefined, index: number,
    from: NodeAnchor, to: NodeAnchor, color: string, pass: DrawPass, arrowAt: 0 | 1 | null, spread: number,
    lanes: readonly [number, number], hot: ChainHot,
) {
    const s1 = from.node.pos!;
    const s2 = to.node.pos!;
    const a1 = from.box;
    const a2 = to.box;
    const { degraded } = pass;
    pass.endpoints.add(s1);
    pass.endpoints.add(s2);
    s1.classList.toggle("tomato-mind-wire-ml", from.multiline);
    s2.classList.toggle("tomato-mind-wire-ml", to.multiline);
    s1.classList.toggle("tomato-mind-wire-nodot", degraded);
    s2.classList.toggle("tomato-mind-wire-nodot", degraded);
    // 分道排开的线头不在词的正中：CSS 圆点（挂在词的正中）藏掉，改由 svg 画在线头上（下面的 dots）。同一个词片被
    // 好几条线经过、只要有一条排开了，CSS 点就藏掉——走第 0 道的那条线头也在中心，同样由 svg 补（见收尾）
    if (lanes[0] !== 0) s1.classList.add("tomato-mind-wire-nodot");
    if (lanes[1] !== 0) s2.classList.add("tomato-mind-wire-nodot");
    if (arrowAt != null) (arrowAt === 0 ? s1 : s2).classList.add(ARROW_CLASS);

    // □3 方向感知锚点（spec §12）：跨行时对端在上→本端顶缘出线，几何（缘/端点/圆点）全在
    // wordWireGeometry 内一次判定；top 类名给 CSS ::after 圆点翻字顶（svg 路径走 ends.dotY）。
    // 一个词只挂得下一个 CSS 圆点：第一次当端点时定下落在哪一缘，之后再当端点、出线缘不一样的由 svg 补画
    const geo = wordWireGeometry(a1, a2, from.gapAbove, to.gapAbove, spread, lanes, arrowAt);
    for (const [s, end] of [[s1, geo.ends[0]], [s2, geo.ends[1]]] as const) {
        if (!pass.dotEdge.has(s)) pass.dotEdge.set(s, end.edge);
        s.classList.toggle("tomato-mind-wire-top", pass.dotEdge.get(s) === "top");
    }
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("class", `${PATH_CLASS} ${WORD_PATH_CLASS}`);
    path.setAttribute("d", geo.d);
    path.style.stroke = color;
    path.style.strokeWidth = mindWireWidth.get().toString() + "px";
    hot.paths.push(path);
    // 虚实/流动三档同块级；词级 dasharray 用 "6 4" 新值（块级保持 "10"，spec §4.1.3）
    if (mindWireLine.get() && lastVerifyResult()) {
        path.style.strokeDasharray = "none";
    } else {
        path.style.strokeDasharray = "6 4";
        if (mindWireDynamicLine.get() && !degraded) path.classList.add(FLOW_CLASS);
    }
    group.appendChild(path);

    // 圆点（dotY 按 缘：底缘=字底+4.5 / 顶缘=(top−eTop)+3.5，spec §12.3）：两头先记下、等所有线画完再定
    // 哪几头要 svg 补画（drawWireLayer 收尾）；降级档藏圆点时同跳过（线端点本身即视觉锚，spec §4.1.5）；
    // 箭头端不登记，同一个词在别的段里从箭头那一缘出线、又挨着箭头的线头，收尾时也跳过（箭头脚下不能剩圆点）
    // cx＝线头的 x（不分道就是词中心；分道排开后圆点跟着线头走）
    const ends = [
        { cx: geo.ends[0].x, end: geo.ends[0], ml: from.multiline },
        { cx: geo.ends[1].x, end: geo.ends[1], ml: to.multiline },
    ];
    if (!degraded) {
        for (const [i, { cx, end, ml }] of ends.entries()) {
            if (i === arrowAt) continue;
            pass.dots.push({ span: i === 0 ? s1 : s2, edge: end.edge, multiline: ml, cx, dotY: end.dotY, color, path });
        }
    }
    // 箭头：底边中点落在线端点，尖=端点+长度×head；长度按出线距（端点到字缘：底缘恒 11，
    // 顶缘 6~11）取——顶缘出线距被压小时箭头跟着缩短，不压进字里。隔离描边同圆点；
    // 尖角处收圆头（miter 会把尖再顶出 ~0.8px，顶缘压缩档就压进字里了）。
    // 降级档照画：箭头表示方向，不是装饰
    if (arrowAt != null) {
        const { cx, end } = ends[arrowAt];
        const box = arrowAt === 0 ? a1 : a2;
        const offset = end.edge === "top" ? box.top - end.y : end.y - box.bottom;
        // 记下箭头落在这个词的哪一缘：收尾补 svg 圆点时这一缘跳过（同一个词在相邻那段里也可能从这一缘出线）
        const arrowSpan = arrowAt === 0 ? s1 : s2;
        const arrows = pass.arrowEdges.get(arrowSpan) ?? [];
        arrows.push({ edge: end.edge, x: cx });
        pass.arrowEdges.set(arrowSpan, arrows);
        const head = document.createElementNS(SVG_NS, "path");
        head.setAttribute("class", ARROWHEAD_CLASS);
        head.setAttribute("d", arrowHeadPath({ x: cx, y: end.y }, geo.heads[arrowAt], arrowHeadLength(offset)).d);
        head.style.fill = color;
        head.style.stroke = "var(--b3-theme-background)";
        head.style.strokeWidth = "1px";
        head.style.strokeLinejoin = "round";
        group.appendChild(head);
    }

    // 命中走廊（□3 spec §4.5）：与可见 path 同 d、stroke:none + pointer-events:stroke
    const hit = document.createElementNS(SVG_NS, "path");
    hit.setAttribute("class", HIT_CLASS);
    hit.setAttribute("d", geo.d);
    group.appendChild(hit);
    // 段的身份：线号、第几段（段号）、两头节点号和它们在线记录里各是第几个——从页面上读回线模型用
    for (const el of [path, hit]) {
        el.setAttribute("data-wire", chain.wireId);
        el.setAttribute("data-seg", index.toString());
        el.setAttribute("data-from", from.node.nodeId);
        el.setAttribute("data-to", to.node.nodeId);
        el.setAttribute("data-from-ix", index.toString());
        el.setAttribute("data-to-ix", (index + 1).toString());
    }
    attachWireInteraction(wl, { protyle: pass.protyle, chain, index, path, hit, ends: [s1, s2], mid: geo.mid, relation, hot });
}

/** 锚词上方可用空间（内容坐标）：锚词 top 减所在块上一个有盒兄弟的底缘（文档
 *  顶/无兄弟时减 0=层顶）。零高度兄弟（hr 残影等）跳过继续上溯 */
function availAboveOf(span: HTMLElement, anchorTop: number, originTop: number): number {
    let prev = span.closest("div[data-node-id]")?.previousElementSibling as HTMLElement | null;
    while (prev && prev.getBoundingClientRect().height === 0) prev = prev.previousElementSibling as HTMLElement | null;
    const obstacleBottom = prev ? prev.getBoundingClientRect().bottom - originTop : 0;
    return anchorTop - obstacleBottom;
}

// ---------------------------------------------------------------------------
// 线交互（□3 · spec §4.5；一条线多个词之后见设计 2026-11-27-mindwire-chain-design.md「四、怎么画」第 5、6、11 条）：
// 走廊 hover＝整条线所有的段和线上的词一起亮、这条线提到最上层（setChainHot）/ 点哪一段跳到它另一头的词＋闪高亮 /
// 线中点迷你条（6 关系色点＋箭头钮＋三个加词钮＋×删除；触屏长按 350ms 唤出）；迷你条单例挂层内、重画/换线即重建。
// ---------------------------------------------------------------------------

/** 闪高亮重放（spec §4.6）：加类前先移除+强制 reflow，animationend 自摘；1.2s 兜底（后台 tab 不派发） */
function flashSpan(s: HTMLElement) {
    if (!s?.isConnected) return;
    s.classList.remove(FLASH_CLASS);
    void s.offsetWidth;
    s.classList.add(FLASH_CLASS);
    const off = () => s.classList.remove(FLASH_CLASS);
    s.addEventListener("animationend", off, { once: true });
    setTimeout(off, 1200);
}

/** 点线跳转（spec §4.5）：整线=两端闪；一端离屏=平滑滚到离屏端（block:center）+其词闪高亮 */
function jumpWire(wl: WireLayer, s1: HTMLElement, s2: HTMLElement) {
    if (!s1.isConnected || !s2.isConnected) return;
    const sc = wl.scroller.getBoundingClientRect();
    const off = (s: HTMLElement) => {
        const r = s.getBoundingClientRect();
        return r.bottom < sc.top || r.top > sc.bottom;
    };
    const away = [s1, s2].filter(off);
    if (away.length) away[away.length - 1].scrollIntoView({ behavior: "smooth", block: "center" });
    flashSpan(s1);
    flashSpan(s2);
}

/** 迷你条单例：一次只一条线的（spec §4.5），换线/重画/删线即拆 */
let wireToolbar: HTMLDivElement | null = null;
/** 常驻 dismiss 监听的成对摘除器（随单例生命周期：showToolbar 挂 / removeWireToolbar 摘） */
let toolbarDismissCleanup: (() => void) | null = null;
/** 迷你条常驻化（陆杰 09-16 反馈 3：300ms 自动隐藏在多线文档里转瞬即逝，色点够不着）：
 *  出现后不随 pointerleave 自动消失，点条/走廊外任意处或 Esc 才收。document 级 capture
 *  （先于内核各处 stopPropagation），点走廊本身=jumpWire 不算 dismiss */
const onToolbarDocClick = (e: Event) => {
    const t = e.target as Element | null;
    if (t?.closest?.(`.${TOOLBAR_CLASS}, .${HIT_CLASS}`)) return;
    removeWireToolbar();
};
const onToolbarKeydown = (e: KeyboardEvent) => {
    if (e.key === "Escape") removeWireToolbar();
};
function removeWireToolbar() {
    if (toolbarDismissCleanup) {
        toolbarDismissCleanup();
        toolbarDismissCleanup = null;
    }
    wireToolbar?.remove();
    wireToolbar = null;
}

/** 旧线的改色、箭头开关要整份写回旧属性（读回来改一条、再整份写回去）：读不回来、读成空表都回 null，调用方不写。
 *  文档根的属性表不可能是真的空的（见 readChainsAttrs），所以空表就是没读到——照空表写回去，别的旧线的关系色、
 *  箭头设置就全没了 */
async function readLegacyAttrs(protyle: IProtyle): Promise<AttrType | null> {
    const attr = await siyuan.getBlockAttrsOrNull(protyle.block.rootID);
    if (attr && !Object.keys(attr).length) {
        dlog(`legacy attrs empty table root=${protyle.block.rootID}, not writing`);
        return null;
    }
    return attr;
}

/** 关系写入（spec §3.2/D12）：只动文档根属性不碰标记 DOM，写后重画刷新两端 accent。属性读不回来就不写、提示再试一次 */
async function setRelation(protyle: IProtyle, wireId: string, key: RelationKey) {
    try {
        const attr = await readLegacyAttrs(protyle);
        if (!attr) {
            siyuan.pushMsg(tomatoI18n.没连上再试一次);
            return;
        }
        const map = parseRelations(attr[RELATIONS_ATTR]);
        map[wireId] = key;
        await siyuan.setBlockAttrs(protyle.block.rootID, { [RELATIONS_ATTR]: JSON.stringify(map) } as AttrType);
    } catch (err) {
        dlog(`setRelation error ${err}`);
    } finally {
        removeWireToolbar();
        redrawWire(protyle);
    }
}

/** 旧线的箭头开关、调头（迷你条「箭头」「调头」钮，设计 2026-11-25-mindwire-small-batch-design.md「一、箭头」）：
 *  读属性 → 按改法动这一条 → 写回，只动文档根属性不碰标记 DOM，收尾与 setRelation 相同；
 *  change＝旧线箭头属性的改法（开↔关 toggleWireArrow / 只翻方向 flipWireArrow）。
 *  写失败只记日志；属性读不回来就不写、提示再试一次 */
async function patchLegacyArrow(
    protyle: IProtyle, wireId: string, change: (arrowsAttr: string | null | undefined, wireId: string) => string,
) {
    try {
        const attr = await readLegacyAttrs(protyle);
        if (!attr) {
            siyuan.pushMsg(tomatoI18n.没连上再试一次);
            return;
        }
        const next = change(attr[ARROWS_ATTR], wireId);
        await siyuan.setBlockAttrs(protyle.block.rootID, { [ARROWS_ATTR]: next } as AttrType);
        dlog(`arrow patch ${wireId} ${next}`);
    } catch (err) {
        dlog(`arrow patch error ${err}`);
    } finally {
        removeWireToolbar();
        redrawWire(protyle);
    }
}

/** 删除线（spec §4.5 × 钮）。两种记法各走各的：
 *  旧线（legacy）——逐端反选摘除标记（事务可 Ctrl+Z）；每摘一端内核重建块 DOM，必须按 href 现查下一端
 *  （旧引用已 detach）；属性条目由重画的孤儿清理兜。不升级、不动线的结构，和改动前一样。
 *  新记法（设计「五、怎么连」第 6 条）——见 deleteChain。
 *  两种都照旧把这条线记进 deletedWires（按文档分）：重画清理时不必走「问索引＋正文复核」 */
async function deleteWordWire(protyle: IProtyle, wireId: string, legacy = true) {
    if (!legacy) {
        // 线记录删掉了才记（没删成的不算删过）；记在重画之前，紧跟着的清理就用得上
        if (await deleteChain(protyle, wireId)) noteDeletedWires(deletedWires, protyle.block.rootID, [wireId]);
        removeWireToolbar();
        redrawWire(protyle);
        dlog(`delete chain ${wireId}`);
        return;
    }
    // 记下来（按文档分）：重画清理时这条线不必走「问索引＋正文复核」（索引滞后几百毫秒，等它会让
    // 「删线后记录没了」变成看运气）
    noteDeletedWires(deletedWires, protyle.block.rootID, [wireId]);
    const href = WORD_WIRE_HREF_PREFIX + wireId;
    let guard = 0;
    while (guard++ < 4) {
        const span = protyle.element?.querySelector(`span[data-href="${href}"]`) as HTMLElement | null;
        if (!span || !span.isConnected) break;
        if (!removeWordMark(protyle, span)) break;
    }
    removeWireToolbar();
    redrawWire(protyle);
    dlog(`delete wire ${wireId}`);
}

/** 删一条新记法的线（设计「五、怎么连」第 6 条）：先把线记录删掉，再逐个摘只属于这条线的节点标记——
 *  同时属于别的线的节点不动。顺序是先记录、后正文，和加词相反：记录一删线当场就没了；标记没摘干净只是
 *  留下一个不画任何东西的孤立节点，不碍事。反过来先摘标记，记录还在的那一小会儿线还画着、词上的标记
 *  却没了，两头对不上。记录没删成（写入到了传输层就断了）就不摘标记——线还在。
 *  每摘一个内核重建那一块的页面结构，下一个要重新查（removeNodeMarks）。
 *  回「线记录删掉了没」。有一种先不删：页面上有只属于这条线的标记落在没右键过的表格单元格里（这会儿摘不掉，
 *  见 stuckInCell）——记录一删标记就永久留成孤立的了。提示先在那一格点右键，线原样，再点一次删除就成 */
async function deleteChain(protyle: IProtyle, wireId: string): Promise<boolean> {
    const rootID = protyle.block.rootID;
    const gen = flowGen;
    const removal = await withChains(rootID, async () => {
        const attr = await siyuan.getBlockAttrs(rootID);
        if (gen !== flowGen) return null;
        const r = removeChain(attr?.[CHAINS_ATTR], wireId);
        if (!r) return null;
        if (stuckInCell(protyle, r.exclusiveNodes)) {
            siyuan.pushMsg(tomatoI18n.表格单元格请先右键摘标记);
            dlog(`delete chain ${wireId} stuck: mark in unregistered cell`);
            return null;
        }
        return (await writeChainsAttr(rootID, r.chains)) ? r : null;
    }).catch((err) => {
        dlog(`delete chain error ${err}`);
        return null;
    });
    if (gen !== flowGen || !removal) return false;
    // 这条线用户删了：它留下的「离开线的节点」记号作废——词回来也不接，线都没了（见 leftChains）
    forgetDeparted(rootID, wireId);
    for (const nodeId of removal.exclusiveNodes) {
        if (!removeNodeMarks(protyle, nodeId)) dlog(`delete chain ${wireId} node ${nodeId} marks left`);
    }
    return true;
}

/** 这几个节点的标记里，有没有页面上看得见、这会儿又摘不掉的「落在没右键过的表格单元格里」的那种（markTarget 的
 *  block＝cell：内核只在这一格右键时把它的内层编辑器递给插件，没拿到就写不了，右键过就能摘）。只认这一种——
 *  它是「暂时摘不掉」；别处写不了的（列表脑图节点这类，右键过也写不了）不算，线不能因为一个永远摘不掉的标记
 *  就删不掉。不在页面上的（没加载出来）看不到，照设计留成孤立节点 */
function stuckInCell(protyle: IProtyle, nodeIds: readonly string[]): boolean {
    return nodeIds.some((nodeId) => nodeSpans(protyle, nodeId).some((span) => markTarget(span, protyle).block === "cell"));
}

/** 一条线的悬停态（设计 2026-11-27-mindwire-chain-design.md「四、怎么画」第 5 条）：鼠标移到这条线的任何一段上，
 *  整条线所有的段一起加粗、线上所有的词一起亮、这条线提到最上层；移开还原。画这条线时建好（drawChain），
 *  每一段的走廊交互共用同一个 */
interface ChainHot {
    /** 这条线在 svg 里的分组 */
    group: Element;
    /** 这条线画出来的可见段 */
    paths: SVGPathElement[];
    /** 线上所有的词：每个找得到位置的节点的全部片段＋旧线里不是端点的片段 */
    words: HTMLElement[];
    /** 提到最上层那一刻分组里孩子的次序：还原时照它挪回、排回（圆点是所有线画完才补的，所以不画的时候记） */
    order: Element[];
    on: boolean;
}

/** 线层最上面的那个分组：第一次有线要提到最上层时建，挂在 svg 最末（后画的压在先画的上面）。重画时随 svg 清空
 *  （drawWireLayer 把 wl.top 置空） */
function topGroupOf(wl: WireLayer): Element {
    if (!wl.top?.isConnected) {
        const top = document.createElementNS(SVG_NS, "g");
        top.setAttribute("class", TOP_CLASS);
        wl.svg.appendChild(top);
        wl.top = top;
    }
    return wl.top;
}

/** 整条线亮起来 / 还原（「四」第 5 条）。亮＝每一根可见段加粗一档、线上所有的词挂 hot 类；提到最上层＝把这条线
 *  可见的那些（段、箭头、补的圆点）挪进线层最上面的分组。命中走廊留在原地：鼠标正压在它上面，挪它会闪一下，
 *  别的线的走廊也该照常接得到鼠标。还原＝挪回自己的分组、排回原来的次序 */
function setChainHot(wl: WireLayer, hot: ChainHot, on: boolean) {
    if (hot.on === on) return;
    hot.on = on;
    for (const p of hot.paths) p.style.strokeWidth = (mindWireWidth.get() + (on ? 1 : 0)) + "px";
    for (const w of hot.words) w.classList.toggle(HOT_CLASS, on);
    if (on) {
        hot.order = Array.from(hot.group.children);
        for (const c of hot.order) if (!c.classList.contains(HIT_CLASS)) topGroupOf(wl).appendChild(c);
    } else {
        for (const c of hot.order) hot.group.appendChild(c);
    }
}

/** 一段线的交互要用的东西（drawWordOne 递给 attachWireInteraction） */
interface SegCtx {
    protyle: IProtyle;
    chain: ChainModel<HTMLElement>;
    /** 这段靠前那一头在线记录里是第几个节点：小条「插进这段中间」的落点（placeChainNode 的 seg） */
    index: number;
    path: SVGPathElement;
    hit: SVGPathElement;
    /** 这段的两头（画线用的那一页元素） */
    ends: [HTMLElement, HTMLElement];
    /** 这一段的中点（小条出在这儿，「四」第 6 条） */
    mid: { x: number; y: number };
    /** 小条色点按下态比的那个值（见 drawChain） */
    relation: string | undefined;
    /** 整条线的悬停态（「四」第 5 条） */
    hot: ChainHot;
}

/** 走廊交互挂接：桌面 pointerenter=整条线亮＋提到最上层＋迷你条、leave=还原（迷你条常驻，见 removeWireToolbar
 *  节 dismiss 机制）；触屏无 hover——长按 350ms 唤迷你条；click=点这一段跳到它另一头的词（拖选不触发 click）。
 *  小条（「四」第 6 条）从左到右：改色（六个关系色点，Pro 门禁关着时不显示）、箭头开关、调头（只在箭头开着时出）、
 *  加到线头、加到线尾、插进这段中间、删除。改色、箭头、调头、删除对两种记法各走各的（旧线不升级）；三个加词钮
 *  两种记法的线都出——旧线的点了先升级再加词（beginAddWord） */
function attachWireInteraction(wl: WireLayer, seg: SegCtx) {
    const { protyle, chain, path, hit, mid, relation, hot } = seg;
    const wireId = chain.wireId;
    const [s1, s2] = seg.ends;
    const setHot = (on: boolean) => setChainHot(wl, hot, on);
    const showToolbar = () => {
        removeWireToolbar();
        // viewTop=当前滚动位（□5 P2：中点贴视口顶时上浮会被容器 overflow 裁掉，翻 below）
        const pos = toolbarPos(mid, wl.scroller.scrollTop);
        const bar = document.createElement("div");
        bar.className = TOOLBAR_CLASS + (pos.below ? " tomato-mind-wire-toolbar--below" : "");
        bar.style.left = pos.left + "px";
        bar.style.top = pos.top + "px";
        const sep = () => {
            const s = document.createElement("span");
            s.className = "tomato-mind-wire-toolbar-sep";
            return s;
        };
        // 关系色点行：Pro 门禁（colorfull＋验签）关时不显示（spec §4.5）
        if (mindWireColorfull.get() && lastVerifyResult()) {
            for (const key of RELATION_KEYS) {
                const dot = document.createElement("button");
                dot.className = "tomato-mind-wire-rel-dot";
                dot.style.color = RELATION_COLOR[key];
                dot.setAttribute("aria-pressed", String(key === relation));
                dot.title = RELATION_I18N[key]();
                // 改色不升级（「三」第 2 条）：旧线写旧属性，新线只改线记录里的 relation
                dot.addEventListener("click", () => void (chain.legacy ? setRelation(protyle, wireId, key) : patchChain(protyle, (attr) => setChainRelation(attr, wireId, key))));
                bar.appendChild(dot);
            }
            bar.appendChild(sep());
        }
        // 「箭头」钮（分隔线之后、删除钮之前）：不分免费/Pro——拍板：属于连线的基础表达，
        // Pro 关着时迷你条由纯删除条变成「箭头＋删除」。开着时 aria-pressed="true"
        const arrowOn = arrowEndIndex(chain.arrow) != null;
        const arrowBtn = document.createElement("button");
        arrowBtn.className = ARROW_BTN_CLASS;
        arrowBtn.setAttribute("aria-pressed", String(arrowOn));
        arrowBtn.title = tomatoI18n.箭头;
        arrowBtn.setAttribute("aria-label", tomatoI18n.箭头);
        arrowBtn.innerHTML = `<svg><use xlink:href="#iconForward"></use></svg>`;
        // 开关拨的是开没开，方向不动；旧线写旧属性，新线只改线记录里的 arrow
        arrowBtn.addEventListener("click", () => void (chain.legacy ? patchLegacyArrow(protyle, wireId, toggleWireArrow) : patchChain(protyle, (attr) => toggleChainArrow(attr, wireId))));
        bar.appendChild(arrowBtn);
        // 「调头」钮（流动兔 2026-12-01 小件批）：紧跟箭头钮，只在这条线箭头开着时出——关着的线只有一个记下的方向，
        // 翻不翻看不见。点了只翻方向（顺着 ↔ 逆着），开没开不动、词的先后不动；旧线写旧属性，新线只改线记录里的 arrow
        if (arrowOn) {
            const flipBtn = document.createElement("button");
            flipBtn.className = FLIP_BTN_CLASS;
            flipBtn.title = tomatoI18n.调头;
            flipBtn.setAttribute("aria-label", tomatoI18n.调头);
            flipBtn.innerHTML = `<svg><use xlink:href="#iconRefresh"></use></svg>`;
            flipBtn.addEventListener("click", () => void (chain.legacy ? patchLegacyArrow(protyle, wireId, flipWireArrow) : patchChain(protyle, (attr) => flipChainArrow(attr, wireId))));
            bar.appendChild(flipBtn);
        }
        // 三个加词钮（「五、怎么连」第 3 条）。旧线的线也出（「三」第 1 条）：旧线只有一段，三个钮都出；
        // 点了先把这条旧线升级，再进入加词——见 beginAddWord
        bar.appendChild(sep());
        for (const where of ADD_WHERES) {
            const btn = document.createElement("button");
            btn.className = ADD_BTN_CLASS;
            btn.setAttribute("data-add", where);
            btn.title = ADD_I18N[where].label();
            btn.setAttribute("aria-label", ADD_I18N[where].label());
            btn.innerHTML = `<svg><use xlink:href="#${ADD_ICON[where]}"></use></svg>`;
            btn.addEventListener("click", () => beginAddWord(protyle, { wireId, where, seg: seg.index }, chain.legacy));
            bar.appendChild(btn);
        }
        bar.appendChild(sep());
        const x = document.createElement("button");
        x.className = "tomato-mind-wire-x";
        x.setAttribute("aria-label", tomatoI18n.删除导线);
        x.innerHTML = `<svg><use xlink:href="#iconClose"></use></svg>`;
        x.addEventListener("click", () => void deleteWordWire(protyle, wireId, chain.legacy));
        bar.appendChild(x);
        wl.layer.appendChild(bar);
        wireToolbar = bar;
        // 常驻 dismiss 监听（幂等挂：换线重建不重复挂）
        if (!toolbarDismissCleanup) {
            document.addEventListener("click", onToolbarDocClick, true);
            document.addEventListener("keydown", onToolbarKeydown, true);
            toolbarDismissCleanup = () => {
                document.removeEventListener("click", onToolbarDocClick, true);
                document.removeEventListener("keydown", onToolbarKeydown, true);
            };
        }
        // □5 P2 避弧：弧 bbox（细线近似为盒）与条相交时水平让位（近垂直弧下移无效，
        // vision □5 评审）——挂层后测实矩形换算内容坐标，让位后不再二次钳制（瞬态件）
        const bb = path.getBBox();
        if (bb.width || bb.height) {
            const lr = wl.layer.getBoundingClientRect();
            const br = bar.getBoundingClientRect();
            const dx = toolbarAvoidShift(
                { left: br.left - lr.left, right: br.right - lr.left, top: br.top - lr.top, bottom: br.bottom - lr.top },
                { left: bb.x, right: bb.x + bb.width, top: bb.y, bottom: bb.y + bb.height },
                wl.layer.clientWidth);
            if (dx) bar.style.left = parseFloat(bar.style.left) + dx + "px";
        }
    };

    hit.addEventListener("pointerenter", (e) => {
        if ((e as PointerEvent).pointerType === "touch") return;
        setHot(true);
        // 悬停弹条开关（bear 09-16 反馈：多线文档鼠标扫过频繁弹条）：关时只保留
        // 线加粗/锚词高亮不弹迷你条；触屏长按唤出（下方 pointerdown）不受此开关管
        if (mindWireHoverBar.get()) showToolbar();
    });
    hit.addEventListener("pointerleave", (e) => {
        if ((e as PointerEvent).pointerType === "touch") return;
        // 从这段挪到同一条线的另一段（接着进入的还是这条线分组里的走廊）：线还亮着，等真离开了再还原
        const to = (e as PointerEvent).relatedTarget as Node | null;
        if (to && hot.group.contains(to)) return;
        setHot(false);
    });
    let holdTimer: number | undefined;
    hit.addEventListener("pointerdown", (e) => {
        if ((e as PointerEvent).pointerType !== "touch") return;
        holdTimer = window.setTimeout(showToolbar, 350);
    });
    const cancelHold = () => {
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = undefined; }
    };
    hit.addEventListener("pointerup", cancelHold);
    hit.addEventListener("pointercancel", cancelHold);
    hit.addEventListener("click", () => jumpWire(wl, s1, s2));
}

// ---------------------------------------------------------------------------
// 滚动三态 + 线头残端（□4 · spec §4.1.4/§4.2）：双 chip 预建挂层内锚词旁
// （内容坐标随滚动走，方向由两端内容序定死——挂「较上端」的 chip 显示时必然是
// 下端离屏）；滚动事件 rAF 节流只切显隐，线本体/裁剪零滚动监听（D1 不破）。
// ---------------------------------------------------------------------------

/** chip 占位带文本探测（□5 P1）：box=层内容坐标拟占位矩形，3 点采样（横向 25/50/75%），
 *  命中 wysiwyg 内文本时返回该行行盒（Range.getClientRects 取含采样点的 rect，行级水平
 *  边界——块盒满宽会把段落末行右侧空白误判成无空隙）。采样带在视口外时同步虚拟滚动
 *  （设-探-恢复，scroll 事件异步派发，同步窗口内无监听执行=零闪烁）。层 pointer-events:none
 *  与 chip visibility:hidden 都被 elementFromPoint 穿透；弧 path 不在 wysiwyg 内天然排除 */
function probeChipObstacles(wl: WireLayer, box: { left: number; top: number; w: number; h: number }): { left: number; right: number; top: number; bottom: number }[] {
    const out: { left: number; right: number; top: number; bottom: number }[] = [];
    const seen = new Set<Element>();
    // 三个采样点共用同一个纵向位置，要不要虚拟滚动算一次就够（2026-12-19 审：原先在点循环里
    // 三算三设 scrollTop，每个采样点各逼一次强制布局；提出循环后一片 chip 一设一恢复）
    const lr = wl.layer.getBoundingClientRect();
    const vy = lr.top + box.top + box.h / 2;
    const needScroll = vy < 0 || vy > window.innerHeight;
    const saved = wl.scroller.scrollTop;
    if (needScroll) wl.scroller.scrollTop = saved + vy - window.innerHeight / 2;
    try {
        const lr2 = needScroll ? wl.layer.getBoundingClientRect() : lr;
        const y2 = vy - (lr.top - lr2.top);
        for (const xr of [0.25, 0.5, 0.75]) {
            const vx = lr.left + box.left + box.w * xr;
            const el = document.elementFromPoint(vx, y2);
            if (!el?.closest?.(".protyle-wysiwyg")) continue;
            if (!Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent ?? "").trim())) continue;
            if (seen.has(el)) continue;
            // 行盒=命中元素内与采样点同行的 text node 矩形联合（文字实宽；块盒满宽会把
            // 段落末行右侧空白误判成无空隙、窄标题误判成满行——selectNodeContents 整块
            // 在 Chromium 返回聚合块盒，不可用）
            const range = document.createRange();
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
            for (let n = walker.nextNode(); n; n = walker.nextNode()) {
                if (!(n.textContent ?? "").trim()) continue;
                range.selectNode(n);
                for (const r of range.getClientRects()) {
                    if (y2 >= r.top && y2 <= r.bottom && r.width > 0) {
                        left = Math.min(left, r.left);
                        right = Math.max(right, r.right);
                        top = Math.min(top, r.top);
                        bottom = Math.max(bottom, r.bottom);
                    }
                }
            }
            if (right < left) continue;
            seen.add(el);
            const org = wl.layer.getBoundingClientRect();
            out.push({ left: left - org.left, right: right - org.left, top: top - org.top, bottom: bottom - org.top });
        }
    } finally {
        if (needScroll) wl.scroller.scrollTop = saved;
    }
    return out;
}

/** 残端 chip 制造（spec §4.2 模板）：chevron+色点+目标词标签（8 字截断），
 *  accent=线色同源；点击=jumpWire（滚到离屏端+双端闪，离屏端检测在役）。
 *  availAbove=锚上方可用空间（词级；上态 <38px 下置防贴碰，spec §4.2 □5 拍板）。
 *  □5 P1：上置位拟占带内有字形（availAbove 块级测不到的块内上一行/贴邻窄块）也下置 */
function makeStub(
    wl: WireLayer, anchor: { cx: number; top: number; bottom: number }, dir: "down" | "up",
    word: string, color: string, onJump: () => void, availAbove = Infinity,
): HTMLButtonElement {
    const pos = stubPos(anchor, dir, availAbove);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `${STUB_CLASS} tomato-mind-wire-stub--${dir} ${STUB_OFF_CLASS}`;
    chip.style.left = pos.left + "px";
    chip.style.top = pos.top + "px";
    chip.style.setProperty(ACCENT_VAR, color);
    chip.innerHTML = `<svg class="tomato-mind-wire-stub-arrow"><use xlink:href="#iconArrowDown"></use></svg><span class="tomato-mind-wire-stub-dot"></span>`;
    const label = document.createElement("span");
    label.className = "tomato-mind-wire-stub-label";
    label.textContent = wordClip(word.trim(), 8);
    chip.appendChild(label);
    chip.setAttribute("aria-label", `${tomatoI18n.连到}：「${wordClip(word.trim(), 8)}」`);
    chip.addEventListener("click", onJump);
    wl.layer.appendChild(chip);
    if (dir === "up" && pos.top === anchor.top - 38) {
        // 上置位跳下置的判定也只在 chip 看得见时探（视口外的记一笔，滚进来由懒探批补判；
        // GitHub #85 冻结链＋第九轮审：不补的话它一直压着上一行的字）
        const sc = wl.scroller;
        const inView = pos.top >= sc.scrollTop && pos.top <= sc.scrollTop + sc.clientHeight;
        if (inView) {
            const w = chip.offsetWidth;
            if (w && probeChipObstacles(wl, { left: pos.left - w / 2, top: pos.top, w, h: 24 }).length) {
                chip.style.top = anchor.bottom + 14 + "px";
            }
        } else {
            upFlipPending.set(chip, anchor.bottom); // 视口外的先记着，懒探那一批里补判
        }
    }
    return chip;
}

/** 双 chip 挂接（词级/块级共用）：两端各一（锚自己旁、标签取对端词），
 *  rec.ys 预存内容坐标供滚动期纯数字判定；availAbove 可选 [端1,端2] 上方可用空间
 *  （词级传——上态贴碰下置用；块级不传，骑块顶是块级既有形态） */
function attachStubs(
    wl: WireLayer,
    a1: { cx: number; top: number; bottom: number }, a2: { cx: number; top: number; bottom: number },
    word1: string, word2: string, color: string,
    onJump: () => void, availAbove?: [number, number],
) {
    const c1 = makeStub(wl, a1, stubDir(a1, a2), word2, color, onJump, availAbove?.[0]);
    const c2 = makeStub(wl, a2, stubDir(a2, a1), word1, color, onJump, availAbove?.[1]);
    wl.stubs.push({
        ys: [{ top: a1.top, bottom: a1.bottom }, { top: a2.top, bottom: a2.bottom }],
        chips: [c1, c2],
    });
}

function removeStubs(wl: WireLayer) {
    for (const rec of wl.stubs) rec.chips.forEach((c) => c.remove());
    wl.stubs = [];
}

/** 三态显隐：视口=滚动容器 [scrollTop, scrollTop+clientHeight] 映射到内容坐标，
 *  wireViewState 判定后只切 --off 类（visibility 不触发重排）；
 *  □5 拍板：可见 chip 贴视口顶/底缘被裁时 marginTop 精确让位（stubEdgeShift） */
/** 一批 chip 的占位带探测＋避让＋层缘钳制，读写分离：先全读几何（一轮布局）、再逐个跑采样点探测
 *  （读，无样式写）、最后统一写避让/钳制——不再每个 chip 读写交错各逼一次强制布局。时间预算
 *  budgetMs（毫秒）由 now()（可注入，单测不看真时钟）把关：超时就停，没处理到的由调用方标回未探、
 *  下一帧再来。返回实际处理完的 chip 集合。layerW 传调用方已有的层宽，免重复读布局 */
function probeAndAvoidChipBatch(
    wl: WireLayer, chips: HTMLButtonElement[], layerW: number,
    now: () => number = () => performance.now(), budgetMs: number = Number.POSITIVE_INFINITY,
): Set<HTMLButtonElement> {
    // 读阶段：几何全量读（无写，一轮布局）
    const geo = chips.map((c) => ({
        c,
        half: c.offsetWidth / 2,
        left: parseFloat(c.style.left),
        top: parseFloat(c.style.top),
        h: c.offsetHeight || 24,
        obstacles: null as { left: number; right: number; top: number; bottom: number }[] | null,
    }));
    // 探阶段：逐个采样点（读为主；视口外采样的设 scrollTop-探-恢复在此段内）
    const start = now();
    const done = new Set<HTMLButtonElement>();
    for (const g of geo) {
        if (g.half <= 0) continue; // 没宽度的探不了也不算处理过（visibility 隐藏态保布局，正常都有宽）
        g.obstacles = probeChipObstacles(wl, { left: g.left - g.half, top: g.top, w: g.half * 2, h: g.h });
        done.add(g.c);
        if (now() - start > budgetMs) break; // 时间预算：真时钟兜底（预估截断见 stubProbeTick 的 budgetPrefix）
    }
    // 写阶段：统一避让＋钳制
    for (const g of geo) {
        if (!done.has(g.c)) continue;
        if (g.obstacles!.length) {
            const { dx, tight } = stubAvoidShift({ left: g.left - g.half, right: g.left + g.half, top: g.top, bottom: g.top + g.h }, g.obstacles!, layerW);
            if (tight) g.c.classList.add(STUB_TIGHT_CLASS);
            else if (dx) g.c.style.left = g.left + dx + "px";
        }
        g.c.style.left = clampStubX(parseFloat(g.c.style.left), g.half, layerW) + "px";
    }
    return done;
}

/** 懒探测分帧循环：每帧最多 STUB_PROBE_BUDGET 个 chip（带内＝视口＋提前一圈，近者优先），时间预算
 *  BATCH_BUDGET_MS 兜底；探完刷新显隐，没探完的下帧接着来；队列空自停（不常驻）。滚动/重画之后都
 *  从这里过一遍——滚动本身不改变谁挡着谁，已探过的不会重探；提前一圈（PRE_PROBE_RINGS）让正常速度
 *  滚动时 chip 滚进来之前就已避让到位（GitHub #85「先出后跳」） */
function scheduleStubProbe(wl: WireLayer) {
    if (wl.stubProbeRaf || wl.stubProbeIdle) return;
    // 圈内补探挪到浏览器空闲时做（2026-12-19 审）：rAF 链会撞上打字停手后的重画帧（实测帧峰 55–67ms）。
    // 有 requestIdleCallback 就挂空闲回调（timeout 500ms 保证一直忙也能轮到），预算取 deadline 剩余与
    // BATCH_BUDGET_MS 的小的；没有 rIC 的环境退回 rAF 链。两条路都记在层上，disposeLayer 一律取消
    const run = (deadline?: IdleDeadline) => {
        wl.stubProbeRaf = 0;
        wl.stubProbeIdle = 0;
        const top = wl.scroller.scrollTop;
        const view = { top, bottom: top + wl.scroller.clientHeight };
        const picks = pickStubChipsToProbe(wl.stubs, view, STUB_PROBE_BUDGET);
        if (!picks.length) return;
        // 数量预算之上按预估成本（每 chip 3 采样点 ≈1.2ms）再用时间预算截一道
        const n = budgetPrefix(picks.map(() => 1.2), BATCH_BUDGET_MS);
        const batch = picks.slice(0, Math.max(1, n)); // 至少做 1 个：数量预算兜底，别空转
        const chips = batch.map((p) => wl.stubs[p.rec]?.chips[p.chip]).filter(Boolean) as HTMLButtonElement[];
        const layerW = wl.layer.clientWidth;
        batch.forEach((p) => {
            const rec = wl.stubs[p.rec];
            if (!rec) return;
            rec.probed = rec.probed ?? [false, false];
            rec.probed[p.chip] = true;
        });
        const sliceMs = deadline ? Math.min(deadline.timeRemaining(), BATCH_BUDGET_MS) : BATCH_BUDGET_MS;
        // 上置位补判（第九轮审：视口外跳过判定的 up chip 在这里补——探完统一写 top 再进避让，
        // 先定上下置位再横向避让；判过就从挂起表删，重画重建 chip 后重新挂起从头判）
        const flips: [HTMLButtonElement, number][] = [];
        for (const c of chips) {
            const bottom = upFlipPending.get(c);
            if (bottom === undefined) continue;
            upFlipPending.delete(c);
            const w = c.offsetWidth, left = parseFloat(c.style.left), top = parseFloat(c.style.top);
            if (w && probeChipObstacles(wl, { left: left - w / 2, top, w, h: 24 }).length) flips.push([c, bottom]);
        }
        for (const [c, bottom] of flips) c.style.top = bottom + 14 + "px";
        const done = probeAndAvoidChipBatch(wl, chips, layerW, undefined, sliceMs);
        // 时间预算里没轮到的标回未探（下一片重进队列）
        picks.forEach((p) => {
            const rec = wl.stubs[p.rec];
            const chip = rec?.chips[p.chip];
            if (chip && !done.has(chip) && rec.probed) rec.probed[p.chip] = false;
        });
        updateStubs(wl);
        if (done.size < chips.length) scheduleStubProbe(wl); // 还有剩，下一片继续
    };
    if (typeof requestIdleCallback === "function") {
        wl.stubProbeIdle = requestIdleCallback((deadline) => run(deadline), { timeout: 500 });
    } else {
        wl.stubProbeRaf = requestAnimationFrame(() => run());
    }
}

function updateStubs(wl: WireLayer) {
    const top = wl.scroller.scrollTop;
    const view = { top, bottom: top + wl.scroller.clientHeight };
    for (const rec of wl.stubs) {
        const st = wireViewState(rec.ys[0], rec.ys[1], view);
        rec.chips.forEach((chip, i) => {
            const on = st.state === "stub" && st.visibleEnd === i;
            chip.classList.toggle(STUB_OFF_CLASS, !on);
            const mt = on ? stubEdgeShift(parseFloat(chip.style.top), view) : 0;
            const mtPx = mt + "px";
            if (chip.style.marginTop !== mtPx) chip.style.marginTop = mtPx;
        });
    }
    scheduleStubProbe(wl); // 滚进来还没探过的 chip 从这里进懒探队列（滚动不改变遮挡，已探的不重探）
}

// ---------------------------------------------------------------------------
// 划词两步流（□3 · spec §4.3/§4.4；新记法见设计 2026-11-27-mindwire-chain-design.md「五、怎么连」
// 「六、出错怎么办」第 3、6 条）：第一步「关联起点」先在词上写节点标记（正文）、写成了再写一条只有
// 一个节点的线记录（文档根属性），顶部小条提示；第二步「连到」同样先写节点标记（没有的话）、再把节点
// 接到线记录的最后。写的次序是先正文、后属性——线的记录里不该出现不存在的词；任何一处没写成，这次算
// 没连上，提示「没连上，再试一次」，已经连好的线一条不受影响。
// pending 期间状态芯片（MindWirePending，Esc/移动端 × 取消＝删掉这条只有一个节点的线记录，起点只属于
// 它的话节点标记也摘掉）。
// ---------------------------------------------------------------------------

/** 待连的起点（顶部小条挂着的那个）：新记法的一条只有一个节点的线——点了「关联起点」刚起的，或者点词拾回的。
 *  旧线的孤儿词点了也先升级成这样的线（设计「三、旧线怎么兼容」第 3 条），没有旧记法的待连起点 */
interface ChainPending {
    kind: "chain";
    wireId: string;
    /** 起点的节点号 */
    nodeId: string;
    /** 起点词全文（显示处 wordClip 截断） */
    word: string;
    rootId: string;
    /** 起点的节点是不是只属于这条线：取消、换起点时要不要顺手摘掉它的节点标记（同时属于别的线的不能摘） */
    exclusive: boolean;
}
/** 正在给一条已有的线加词（设计「五、怎么连」第 3 条，小条上三个加词钮进来的）：记住给哪条线加、加在哪；
 *  线本身没动过，等用户选词点连线钮（finishAddWord）。取消、被别的待办顶掉＝状态丢了就行，没什么要删的 */
interface AddPending {
    kind: "add";
    wireId: string;
    rootId: string;
    /** 加在哪：线头、线尾、还是插进第几段中间 */
    spot: AddSpot;
}
type WordPending = ChainPending | AddPending;
let pending: WordPending | null = null;
/** 正在把词往线上加的那个加词状态（finishAddWord 重入拦用）：属性读写在路上时它还没做完 */
let addInFlight: AddPending | null = null;
let pendingChip: { dismiss: () => void } | null = null;
/** 点词拾回的流水号：读了属性才知道拾不拾，连点两个词时只认最后那一下 */
let clickSeq = 0;

/** 划词选区判定（菜单项显隐与两步写入共用）：window 选区过词级有效性提纯
 *  （非 collapsed + 单块（a 类型跨块 setInlineMark 直接 return 静默失败，
 *  词粒度划选天然单块）+ 非代码块 + 有实文本，判定体在 domUtils normalizeWordRange）。
 *  选中的只有空白时按拖选方向取紧挨的那个字（空白选区，方向读自选区的按下点/松开点）；
 *  右键菜单入口和工具条钮显隐都走这里，三个入口一起受益 */
function currentTextRange(): Range | null {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return null;
    return normalizeWordRange(sel.getRangeAt(0), selectionBlankSide(sel));
}

/** 命令这条路（正文里的快捷键、命令面板，都经 editorCallback 进来）取选区：只认窗口里现在的选区，且要
 *  落在本编辑器的正文层里（分屏下别把 A 屏选区写进 B 屏事务，评审 P1-1）。不回退内核留存的
 *  protyle.toolbar.range——那份只在鼠标松开时刷新：在文档标题这类内层编辑器里选着字跑命令，回退它＝
 *  起点写进正文里上一次划的词；没选字只有光标时回退它＝给上一次划的词设起点（2026-11-27 复审发现；
 *  快捷颜色的命令通道同款，QuickColor applyFromCommand） */
function commandWordRange(protyle: IProtyle): Range | null {
    const sel = currentTextRange();
    return sel && protyle?.wysiwyg?.element?.contains(sel.startContainer) ? sel : null;
}

/** 划词工具条钮这条路（二期 □1）：点钮会吞选区（焦点漂移），窗口选区没了或者不在本编辑器里 → 回退
 *  protyle.toolbar.range——内核划词渲染时留存，与 setWordMark 的前置赋值同一通道，过同一有效性判定
 *  （含脱离文档拦截）。兜底 range 是内核留存的规范 range，没有拖选方向 → 当从左往右拖 */
function toolbarWordRange(protyle: IProtyle): Range | null {
    return commandWordRange(protyle) ?? normalizeWordRange(protyle?.toolbar?.range, "before");
}

/** 连线钮现在是哪个动作：没待办＝「关联起点」；待连的起点＝「连到：「词」」；正在给某条线加词＝「加到线头／线尾／
 *  插进这段中间」（设计「五、怎么连」第 3 条：划词工具条上连线钮的提示文字跟着变）。右键菜单、划词工具条两处同源 */
function connectTip(): string {
    const p = pending;
    return p?.kind === "add" ? ADD_I18N[p.spot.where].label() : wordWireTip(p?.word ?? null, tomatoI18n.关联起点, tomatoI18n.连到);
}

/** 词级连线的开关全开着（总开关、词级开关、思维导线开关） */
const wordWireOn = () => mindWireCheckbox.get() && mindWireWordWire.get() && mindWireEnable.get();

/** 划词工具条两态钮状态同步（二期 □1）：内核只在工具条构建/插件装载时收项、划词
 *  渲染不重调，挂 document selectionchange 补态——显隐=三层开关+选区落在本编辑器且
 *  有效；aria-label 两态换写（connectTip 同源右键菜单），保留内核拼的热键尾注 */
function syncWordWireToolbar() {
    const tip = connectTip();
    const selRange = currentTextRange();
    getAllEditor().forEach(({ protyle }) => {
        const btn = (protyle as any)?.toolbar?.element?.querySelector(`button[data-type="${WORD_TOOLBAR_NAME}"]`) as HTMLButtonElement | null;
        if (!btn) return;
        const gates = mindWireCheckbox.get() && mindWireWordWire.get() && mindWireEnable.get();
        const inEditor = !!selRange && !!protyle.wysiwyg?.element?.contains(selRange.startContainer);
        // 不用 fn__none：内核「条目可见性」设置同用 fn__none 管隐藏，互写会打架（评审 P1-4）；
        // style.display 独立通道，用户在外观设置里隐藏本钮后插件不再顶回
        btn.style.display = gates && inEditor ? "" : "none";
        btn.setAttribute("aria-label", mergeTipKeepHotkey(btn.getAttribute("aria-label") ?? "", tip));
    });
}

/** 写不了时按卡在哪一种内层编辑器里给话：单元格＝这句动作提示（这一格右键过就能写）；
 *  别处（文档标题、数据库富文本格、列表脑图节点）＝不支持连线 */
function liteBlockMsg(block: LiteBlock | null, cellMsg: string): string {
    return block === "cell" ? cellMsg : tomatoI18n.这里不支持连线;
}

/** 选区落在写不了的内层编辑器里（没右键过的单元格、文档标题等，见 markTarget）：回要提示的话；写得的了 → null。
 *  要动正文之前先问它——setWordMark 自己也会拦，但拦在写标记的半路上，那时该撇的旧起点、该定的节点号
 *  都已经动了 */
function unwritableMsg(range: Range, protyle: IProtyle): string | null {
    const block = markTarget(range.startContainer, protyle).block;
    return block ? liteBlockMsg(block, tomatoI18n.表格单元格请先右键连线) : null;
}

/** 选区的词文本：必须在写标记之前取（内核写标记会手术块 DOM，事后 range 指向脱离节点读出空串）；
 *  ZWSP 和内部换行一并剥净 */
const wordOf = (range: Range) => range.toString().replace(/[\u200b\n]/g, "").trim();

/** 划选出来的选区，边界常落在旁边的文本节点上：选「壬」，起点是前一个字的末尾、终点是「壬」所在文本节点的末尾。
 *  选区正好贴着一个链接标记的外沿（选的就是这个标记）→ 把这一头挪进标记里。这样选区正好铺满这个标记，内核动手前
 *  会把它扩到整个元素（toolbar/index.ts setInlineMark，issue #7200 那段），标记上原来的链接就地换成新地址——
 *  不挪的话内核在它外面再套一层，旧链接留在里面。选的是标记旁边的字：边界在它内侧，不满足下面的条件，不动 */
function snuggleMarkRange(range: Range): void {
    const isMark = (n: Node | null | undefined): n is HTMLElement =>
        !!n && n.nodeType === 1 && (n as HTMLElement).matches('span[data-type~="a"][data-href]');
    // 起点：文本节点的末尾（紧接着就是它）／元素里第 offset 个孩子
    const sc = range.startContainer;
    const next = sc.nodeType === 3
        ? (range.startOffset === (sc as Text).length ? sc.nextSibling : null)
        : sc.childNodes[range.startOffset] ?? null;
    if (isMark(next) && next.firstChild) range.setStart(next.firstChild, 0);
    // 终点：文本节点的开头（紧挨着它）／元素里第 offset−1 个孩子
    const ec = range.endContainer;
    const prev = ec.nodeType === 3
        ? (range.endOffset === 0 ? ec.previousSibling : null)
        : range.endOffset > 0 ? ec.childNodes[range.endOffset - 1] : null;
    if (isMark(prev) && prev.lastChild) range.setEnd(prev.lastChild, (prev.lastChild.textContent ?? "").length);
}

/** 写词级标记（批注同款 API，Annotations.ts:393 先例）；写后清菜单防 linkMenu 残留。
 *  选区落在表格单元格的内层编辑器里时改走内层那个（markTarget，mindWireLite.ts）：
 *  拿外层编辑器写=把内层的临时块 id 发给内核，内核报 block not found 弹「状态异常」。
 *  内层编辑器只有右键时内核才递给插件——没经右键的入口（命令面板等）拿不到，这时宁可不写
 *  也不能退回外层，提示用户先在那一格右键一下。落在别的内层编辑器里（文档标题等）同样不写，
 *  提示不支持 */
function setWordMark(protyle: IProtyle, range: Range, href: string): boolean {
    try {
        const { writer, block } = markTarget(range.startContainer, protyle);
        if (!writer) {
            dlog(`setWordMark skip: lite editor (${block}) not writable`);
            siyuan.pushMsg(liteBlockMsg(block, tomatoI18n.表格单元格请先右键连线));
            return false;
        }
        const mark = range.cloneRange();
        snuggleMarkRange(mark);
        writer.toolbar.range = mark;
        writer.toolbar.setInlineMark(writer, "a", "range", { type: "a", color: href });
        (globalThis as any).siyuan?.menus?.menu?.remove();
        return true;
    } catch (err) {
        dlog(`setWordMark error ${err}`);
        return false;
    }
}

/** 一片链接标记的整体选区（摘除用，spec §11 验证点 1）：range 须落在 span 的 text node 上
 *  （startContainer.nodeType===3）——rangeTypes 才会从 parent span 收到 data-type="a"，内核才认得是在动这一片。
 *  span 里首尾不是文本节点（格式元素裹在里面）→ null，这种片插件不摘 */
function wholeMarkRange(span: HTMLElement): Range | null {
    const first = span.firstChild;
    const last = span.lastChild;
    if (!first || !last || first.nodeType !== 3 || last.nodeType !== 3) return null;
    const range = document.createRange();
    range.setStart(first, 0);
    range.setEnd(last, (last.textContent ?? "").length);
    return range;
}

/** 拿 range 所在的那个编辑器把这一片标记动一下：href＝新地址就是换地址，href＝null 是摘除（不带 textObj 调用即走
 *  shouldRemove 移除路径，updateBatchTransaction 可 Ctrl+Z）。
 *  同写入：标记还在单元格的内层编辑器里就走它（取消/替换/删线/升级旧线都经过这里）；那一格没右键过就拿不到
 *  内层编辑器——不动，按 lite 提示（拿外层动同样弹「状态异常」） */
function rewriteWordMark(protyle: IProtyle, range: Range, href: string | null, liteMsg: string, tag: string): boolean {
    try {
        const { writer, block } = markTarget(range.startContainer, protyle);
        if (!writer) {
            dlog(`${tag} skip: lite editor (${block}) not writable`);
            siyuan.pushMsg(liteBlockMsg(block, liteMsg));
            return false;
        }
        writer.toolbar.range = range;
        if (href) writer.toolbar.setInlineMark(writer, "a", "range", { type: "a", color: href });
        else writer.toolbar.setInlineMark(writer, "a", "range");
        (globalThis as any).siyuan?.menus?.menu?.remove();
        return true;
    } catch (err) {
        dlog(`${tag} error ${err}`);
        return false;
    }
}

/** 反选摘除标记（spec §11 验证点 1）：选区落在 span 里的文本节点上，不带 textObj 调 setInlineMark */
function removeWordMark(protyle: IProtyle, span: HTMLElement): boolean {
    const range = wholeMarkRange(span);
    return !!range && rewriteWordMark(protyle, range, null, tomatoI18n.表格单元格请先右键摘标记, "removeWordMark");
}

/** 旧线升级第 4 步（设计「三、旧线怎么兼容」第 5 条）：把一片旧链接的地址换成节点标记。选区正好是这一片（整个
 *  span）→ 内核对已有的链接是就地改地址、一步完成（app/src/protyle/toolbar/index.ts setInlineMarkInBlock 的添加分支：
 *  选区里带着的行内元素原样拿回来、只换地址），加粗、上色都留着。摘除那条路的选区要落在文本节点上，这里不用——
 *  所以 span 里裹着加粗这类格式元素的也换得了 */
function retargetWordMark(protyle: IProtyle, span: HTMLElement, href: string): boolean {
    try {
        const range = document.createRange();
        range.selectNode(span);
        return rewriteWordMark(protyle, range, href, tomatoI18n.表格单元格请先右键连线, "retargetWordMark");
    } catch (err) {
        dlog(`retargetWordMark error ${err}`);
        return false;
    }
}

/** 编辑器里挂着这个 href 的全部标记片段，按文档顺序。href 是从页面上读来的，不往选择器里拼，只比相等 */
function spansWithHref(protyle: IProtyle, href: string): HTMLElement[] {
    const all = protyle?.element?.querySelectorAll?.('span[data-type~="a"][data-href]') ?? [];
    return [...all].filter((s) => getAttribute(s, "data-href") === href) as HTMLElement[];
}

/** 节点号 → 这个词在页面上的全部标记片段（被切开的那几片、复制出来的副本都算） */
const nodeSpans = (protyle: IProtyle, nodeId: string) => spansWithHref(protyle, NODE_HREF_PREFIX + nodeId);

/** 摘一个节点的标记，最多摘几片：切开的那几片、副本都在内。摘个没完＝内核每摘一次都没摘掉，别转死 */
const MAX_MARKS_PER_NODE = 20;

/** 把一个节点的标记从页面上全摘掉。每摘一片内核重建那一块的页面结构，之前的元素引用全部失效——
 *  每摘一片都重新查。有三种情况停下、回 false（没摘干净）：removeWordMark 没摘成（单元格没右键过，它已提示）；
 *  摘完这一片还原样挂在页面上（内核没摘动）；摘到上限了。剩下的标记不碍事——没有线记录引用它，不画任何东西 */
function removeNodeMarks(protyle: IProtyle, nodeId: string): boolean {
    const href = NODE_HREF_PREFIX + nodeId;
    for (let n = 0; n < MAX_MARKS_PER_NODE; n++) {
        const span = nodeSpans(protyle, nodeId)[0];
        if (!span) return true;
        if (!removeWordMark(protyle, span)) return false;
        if (span.isConnected && getAttribute(span, "data-href") === href) return false;
    }
    return false;
}

/** 闪这条线上的词（线成确认反馈）：按节点号现查（写标记后内核重建过块 DOM） */
function flashChainNodes(protyle: IProtyle, nodeIds: string[]) {
    for (const id of nodeIds) nodeSpans(protyle, id).forEach((s) => flashSpan(s));
}

function showPendingChip() {
    hidePendingChip();
    if (!pending) return;
    const app = mount(MindWirePending, {
        target: document.body,
        props: {
            // 正在给某条线加词：整句换成「选一个词，加到线尾」这类（设计「五」第 3 条）；待连的起点＝「已选「词」· 请选终点」
            word: pending.kind === "add" ? "" : wordClip(pending.word),
            hint: pending.kind === "add" ? ADD_I18N[pending.spot.where].hint() : null,
            accent: "var(--b3-font-color5)",
            isMobile: events.isMobile,
            oncancel: () => cancelPending(),
            onclosed: () => unmount(app),
        },
    });
    pendingChip = { dismiss: () => app.dismiss() };
}

function hidePendingChip() {
    pendingChip?.dismiss();
    pendingChip = null;
}

/** 取消 pending（Esc/芯片 ×）：芯片退场＋撇下这个起点（「六、出错怎么办」第 6 条——删掉这条只有一个节点
 *  的线记录；起点只属于它的话顺手摘掉标记）。span 不在 DOM（内核重建间隙/用户已删词）不再纯静默——dlog
 *  记命中态；线和标记都留在文档，点那个词能拾回再删（没有死路） */
function cancelPending() {
    const p = pending;
    pending = null;
    hidePendingChip();
    syncWordWireToolbar();
    if (!p) return;
    // 正在给某条线加词：线没动过，状态丢了就是取消，不用找编辑器
    if (p.kind === "add") {
        dlog(`add cancel ${p.wireId}`);
        return;
    }
    // fallback 收紧为同根才用（□2 P2-3）：异文档编辑器里找旧标记恒 miss，只产误导日志
    const prot = pendingProtyle(p.rootId, events.protyle?.protyle);
    if (!prot) {
        // 兜底也找不到（文档已关页签）：线和标记都留在文档，可拾回再删；无死路不打断芯片退场
        dlog(`pending cancel ${p.wireId} no-protyle`);
        return;
    }
    const tail = abandonChainPending(p, prot);
    if (tail) void tail();
    dlog(`pending cancel ${p.wireId} exclusive=${p.exclusive} tail=${tail ? 1 : 0}`);
}

/** 撇下一个新记法的待连起点，不再接它了（Esc 取消、换起点、被别的线拾回顶掉）：它那条只有一个节点的线
 *  删掉（「五、怎么连」第 8 条：不会多出一条空线）；起点的节点只属于它的话顺手摘掉节点标记。摘标记是写
 *  正文，当场摘（同步）；删线记录要读写属性，回一件收尾交给调用方自己 void 掉。
 *  回 null＝没什么可删的，或者标记没摘成（单元格没右键过，removeWordMark 已提示）——那就把线记录也留着：
 *  这个词还是一条没连完的起点，点它还能续连、能删，没有死路 */
function abandonChainPending(p: ChainPending, prot: IProtyle | null): (() => Promise<void>) | null {
    if (p.exclusive && prot && nodeSpans(prot, p.nodeId).length) {
        if (!removeNodeMarks(prot, p.nodeId)) return null;
        redrawWire(prot);
    }
    return () => dropSingleChain(p);
}

/** 删掉一条「只有这一个节点」的线记录。记录里已经不止一个节点、或者线号对不上了，就不是它了，不动 */
async function dropSingleChain(p: ChainPending): Promise<void> {
    const gen = flowGen;
    try {
        await withChains(p.rootId, async () => {
            const attr = await siyuan.getBlockAttrs(p.rootId);
            if (gen !== flowGen) return;
            const rec = parseChains(attr?.[CHAINS_ATTR])[p.wireId];
            if (!rec || rec.nodes.length !== 1 || rec.nodes[0] !== p.nodeId) return;
            const removal = removeChain(attr?.[CHAINS_ATTR], p.wireId);
            if (removal) await writeChainsAttr(p.rootId, removal.chains);
        });
    } catch (err) {
        dlog(`pending drop error ${err}`);
    }
}

/** 小条上的三个加词钮（设计「五、怎么连」第 3 条）：记住「正在给这条线加词、加在哪」。顶部小条换成「选一个词，加到线尾」
 *  这类，划词工具条上连线钮的提示（右键菜单项同一个来源）跟着变成「加到线尾」；线本身一个字不动，等用户选词点连线钮
 *  （finishAddWord）。Esc 取消走 cancelPending。
 *  旧线的线也走这里（设计「三、旧线怎么兼容」第 1 条）：先把这条旧线升级，升成了再进加词。升级没做成——长文档里
 *  另一头没显示出来、有一端写不了、中途失败——升级流程已经提示，什么都不进，原来有待连的起点也原样留着。
 *  legacy＝这条线是旧记法的 */
function beginAddWord(protyle: IProtyle, target: { wireId: string } & AddSpot, legacy = false) {
    if (!wordWireOn()) return;
    removeWireToolbar(); // 点的就是小条上的钮，点完收掉
    if (!legacy) {
        enterAddWord(protyle, target);
        return;
    }
    void upgradeLegacyWire(protyle, target.wireId).then((up) => {
        if (up.kind === "done") enterAddWord(protyle, target);
    });
}

/** 进「正在给这条线加词」的状态（beginAddWord 的后半；这条线已经是新记法的了）。
 *  已经有待连的起点、或者正在给别的线加词的：换成现在这个。待连的起点按换起点撇下（它那条单节点的线删掉、起点只属于
 *  它的话标记摘掉，见 abandonChainPending） */
function enterAddWord(protyle: IProtyle, target: { wireId: string } & AddSpot) {
    const prev = pending;
    let tail: (() => Promise<void>) | null = null;
    if (prev?.kind === "chain") tail = abandonChainPending(prev, pendingProtyle(prev.rootId, protyle));
    // 段号只有「插进这段中间」看；线头线尾记 0（和实测口子回给实测员的对得上）
    pending = { kind: "add", wireId: target.wireId, rootId: protyle.block.rootID, spot: { where: target.where, seg: target.where === "mid" ? target.seg : 0 } };
    removeWireToolbar();
    showPendingChip();
    syncWordWireToolbar();
    if (tail) void tail();
    dlog(`add begin ${target.wireId} where=${target.where} seg=${target.seg}`);
}

/** 找一篇文档的待连起点所在的编辑器（撇下它时要摘它的标记）：按 pending 的语义归属找；
 *  找不到、而递进来的编辑器正好是同一篇文档的 → 用它 */
const pendingProtyle = (rootId: string, hint?: IProtyle | null): IProtyle | null =>
    protyleByRootId(rootId) ?? (hint?.block?.rootID === rootId ? hint : null);

/** DOM 元素 → 所属编辑器（拾回点击定位目标 protyle；分屏下按 DOM 归属判，不依赖激活态）。
 *  isEditor 守卫（评审 P1-2）：反链面板/搜索预览等嵌入副本只渲染部分块——成线在其内
 *  会被数成单端误判孤儿，一律跳过只在真编辑器里判 */
function protyleByElement(el: HTMLElement): IProtyle | null {
    for (const { protyle } of getAllEditor()) {
        if (isEditor(protyle) && protyle?.element?.contains(el)) return protyle;
    }
    return null;
}

/** 文档根 id → 所属编辑器（cancelPending 摘标记定位）：events.protyle 是「最后点击的
 *  编辑器」——拾回点击 preventDefault 拦 click-editorcontent 后/冷启动未点过内容时为
 *  空或旧值（e2e 实锤芯片退场标记不摘），pending.rootId 才是摘除的语义归属 */
function protyleByRootId(rootId: string): IProtyle | null {
    for (const { protyle } of getAllEditor()) {
        if (isEditor(protyle) && protyle?.block?.rootID === rootId) return protyle;
    }
    return null;
}

// ---------------------------------------------------------------------------
// 升级旧线（设计「三、旧线怎么兼容」第 1、3～6 条）。旧线＝两个词挂着同一个线号的链接＋两个旧属性；升级＝两头的链接
// 换成节点标记、线写进新属性（线号沿用，关系色和箭头抄过去）、页面上这个线号的副本顺手摘掉旧链接、旧属性里的条目删掉。
// 每一步要写什么由 mindWireChain.ts 的 legacyUpgradePlan 按现在的状态算；这里照着方案做，做一步重新扫一遍页面、
// 重新拿方案（内核每写一次标记就重建那一块的页面结构，之前拿到的元素引用全部失效）——所以中断之后重试、
// 刷新之后接着做都是再走一遍这个流程，做过的步骤方案里自然没有。
// 两个入口：在旧线的词上点「关联起点」（MindWire.startWordWire → startLegacyWord）、旧线的小条上点加词钮
// （beginAddWord）；旧格式的孤儿点它续连也走这里（MindWire.clickLegacyWord）。第二步「连到」、给线加词选到旧线的词上
// 同样先升级（MindWire.finishWordWire / placeWord）。
// ---------------------------------------------------------------------------

/** 升级一条旧线的结果 */
type LegacyUpgradeResult =
    /** 升完了（或者它本来就是新记法的线、页面上剩的是副本）：nodes＝页面上第几个端 → 换成的节点号（这回没换的端不在里头） */
    { kind: "done"; nodes: string[] }
    /** 调用方选中的那一端这次不换（它是副本，方案里是要摘掉旧链接的）：什么都不写，那个词当新词 */
    | { kind: "copy" }
    /** 页面上只看得到一处、文档里别处还有这个线号：不升级（已提示「这条线的另一头还没显示出来，翻到它那里再连」） */
    | { kind: "unloaded" }
    /** 没做完（已提示）：有一端写不了、内核没确认成、哪一步写失败了。「正在升级」的标记留着，再点一次接着做 */
    | { kind: "failed" }
    /** 页面上已经没有这个线号的旧链接：没什么可升级的 */
    | { kind: "gone" };

/** 升级流程最多走多少步：一头被切成好几片、页面上又有好几处副本时一片一片换也要做得完；
 *  内核每写一次都没写动的话，到这儿就停（不能转死） */
const MAX_UPGRADE_STEPS = 64;

/** 同一条线的升级同时只跑一个（手快点了两下、重画认出来的和点击撞上）：后来的等前一个的结果。
 *  按文档分开记——内核复制出来的文档副本带着同一批线号 */
const upgradeFlights = new Map<string, Promise<LegacyUpgradeResult>>();

function upgradeLegacyWire(protyle: IProtyle, wireId: string, want?: number): Promise<LegacyUpgradeResult> {
    const key = `${protyle.block.rootID}\n${wireId}`;
    const running = upgradeFlights.get(key);
    if (running) return running;
    const flight = runLegacyUpgrade(protyle, wireId, want).finally(() => { upgradeFlights.delete(key); });
    upgradeFlights.set(key, flight);
    return flight;
}

/** 这条旧线现在在页面上的样子：还挂着旧链接的片段（按文档顺序，带「紧挨着」）＋ 页面上有过的节点号 */
function scanLegacyWire(protyle: IProtyle, wireId: string) {
    const href = WORD_WIRE_HREF_PREFIX + wireId;
    const frags = collectWordWireItems(protyle.element as HTMLElement).filter((it) => it.href === href);
    return { frags, nodesOnPage: new Set(collectNodeMarks(protyle.element as HTMLElement).at.keys()) };
}

/** 紧挨在这一片前面的那个带链接的片段（旧线号的链接、节点标记都算）：同一个块里、两片之间没有真字。没有 → null */
function linkBefore(span: HTMLElement): HTMLElement | null {
    const block = span.parentElement?.closest("[data-node-id], td, th");
    if (!block) return null;
    const links = Array.from(block.querySelectorAll<HTMLElement>('span[data-type~="a"][data-href]'));
    const i = links.indexOf(span);
    const prev = i > 0 ? links[i - 1] : null;
    return prev && linkFragmentsJoined(prev, span) ? prev : null;
}

/** legacyUpgradePlan 的 tailOf：这一端的第一片紧挨在一个节点标记后面 → 那个节点号。一个词被切成几片，前几片
 *  已经换成了节点标记、剩下的还挂着旧链接——剩下这几片是同一个节点的后半截，换的时候还用那个节点号 */
const tailOfEnd = (end: HTMLElement[]): string | null => {
    const prev = end.length ? linkBefore(end[0]) : null;
    return prev ? nodeIdFromHref(getAttribute(prev, "data-href")) : null;
};

/** 「三」第 4 条的两级确认（和孤儿清理同一个查法，结论在 mindWireChain.ts 的 legacyOnlyEndInDoc）：页面上只看得到一处的
 *  旧线，文档里是不是也就这一处。先问索引（便宜），索引答上来了再导出正文复核；哪一级没答上来 → null（没确认成） */
async function legacyOnlyEnd(rootID: string, wireId: string, pageFrags: number): Promise<boolean | null> {
    try {
        const indexed = await siyuan.sql(wirePresenceSql(rootID, [wireId]));
        if (!presentWireIds(indexed, [wireId])) return null;
        // refMode=0 的理由见 docContent（GitHub #85，2026-12-24）：跟用户导出设置走的话，脚注模式一次要几秒
        const exported = await siyuan.call("/api/export/exportMdContent", { id: rootID, refMode: 0 }) as { content?: string } | null | undefined;
        return legacyOnlyEndInDoc(wireId, pageFrags, indexed, exported?.content);
    } catch (err) {
        dlog(`upgrade presence error ${err}`);
        return null;
    }
}

/** 升级时现编节点号（legacyUpgradePlan 的 makeNodeId）：互不相同，也不撞这篇文档里已有的节点号。makeNodeId 是
 *  时间的 36 进制＋两位随机，同一个毫秒里连着编两个有 1/1296 撞上——撞上两头就成了一个词，线没了 */
function nodeIdMaker(taken: Iterable<string>): (i: number) => string {
    const used = new Set(taken);
    let bump = 0;
    return () => {
        let id = makeNodeId(Date.now() + bump);
        while (used.has(id)) id = makeNodeId(Date.now() + (++bump));
        used.add(id);
        return id;
    };
}

/** 升级一条旧线（设计「三、旧线怎么兼容」第 3～6 条）。六个步骤：先分清有几端（长文档里页面上只看得到一处的，两级确认
 *  说文档里也就这一处才升）→ 判每一端现在能不能写标记 → 记下「正在升级」→ 写新属性 → 逐端把旧链接换成节点标记
 *  （再摘副本的）→ 删旧属性里的两个条目 → 清掉标记、往线记录里写「升完了」的记号、重画。任何一步没做成：停下、提示
 *  「升级没完成，再试一次」，不回滚，「正在升级」的标记留着，用户再点一次接着做。先写新的、后删旧的——中途失败旧线还在。
 *  want＝调用方选中的是页面上第几个端：方案里它不换成节点标记（它是副本、要摘旧链接）的话就不升级、什么都不写，
 *  回 copy，调用方把那个词当新词 */
async function runLegacyUpgrade(protyle: IProtyle, wireId: string, want?: number): Promise<LegacyUpgradeResult> {
    const rootID = protyle.block.rootID;
    const gen = flowGen;
    const href = WORD_WIRE_HREF_PREFIX + wireId;
    /** 写过东西了：收尾要重画（内核没重建页面的那一种失败也得把半截画出来） */
    let touched = false;
    /** 两级确认的结论（只有第一次升级、页面上只看得到一处时才去问） */
    let onlyEnd: boolean | null | undefined;
    /** 第 1 步（能不能写标记）判过没有 */
    let checked = false;
    /** 副本的旧链接摘不动（那一格没右键过）：不再摘，别的照做 */
    let skipExtras = false;
    /** 调用方选中的那一端换不换成节点标记：方案第一次算出来时判一回（那时页面还没动，端的序号和调用方看到的一样。
     *  之后一片一片换，端会变少、序号跟着挪，不能再按序号对） */
    let wanted: boolean | undefined;
    /** 页面上第几个端 → 换成的节点号（写进记录的那份方案定的；这回不换的端不在里头） */
    let nodes: string[] = [];
    /** 停下：写过东西就重画，提示一句，回结果。插件卸载了（流程到此为止）不重画不提示 */
    const stop = (why: string, kind: "failed" | "unloaded", msg: string): LegacyUpgradeResult => {
        if (gen !== flowGen) return { kind: "failed" };
        if (touched) redrawWire(protyle);
        siyuan.pushMsg(msg);
        dlog(`upgrade ${kind} ${wireId} ${why} touched=${touched ? 1 : 0}`);
        return { kind };
    };
    const retry = (why: string) => stop(why, "failed", tomatoI18n.升级没完成再试一次);
    const elsewhere = (why: string) => stop(why, "unloaded", tomatoI18n.另一头还没显示出来翻到它那里再连);
    try {
        for (let step = 0; step < MAX_UPGRADE_STEPS; step++) {
            if (gen !== flowGen) return { kind: "failed" };
            const { frags, nodesOnPage } = scanLegacyWire(protyle, wireId);
            // 读不回来就不往下走（readChainsAttrs 回 null）：下面的方案是照着这份属性算「新属性写回什么」的，
            // 读失败、读空了当成「新属性里没有别的线、旧属性里没有条目」，写回去别的线就没了、关系色和箭头也被写成了默认值
            const attr = await readChainsAttrs(rootID);
            if (gen !== flowGen) return { kind: "failed" };
            if (!attr) return retry("attrs unreadable");
            /** 按一份属性＋现在这个页面拿方案（节点号不撞页面上和属性里已有的） */
            const planOf = (a: AttrType | null | undefined) => legacyUpgradePlan({
                wireId, frags, nodesOnPage,
                chainsAttr: a?.[CHAINS_ATTR], relationsAttr: a?.[RELATIONS_ATTR], arrowsAttr: a?.[ARROWS_ATTR],
                upgrading: upgradingWires.has(wireId), onlyEndInDoc: onlyEnd,
                makeNodeId: nodeIdMaker([...nodesOnPage, ...Object.values(parseChains(a?.[CHAINS_ATTR])).flatMap((r) => r.nodes)]),
                tailOf: tailOfEnd,
            });
            // 第 1 步前半（「三」第 4 条）：第一次升级、页面上只看得到一处——另一头可能只是在没加载出来的那部分里。
            // 问内核两级，文档里确实只有这一处才升；别处还有 / 没确认成 → 不升、什么都不改
            if (onlyEnd === undefined && !Object.hasOwn(parseChains(attr?.[CHAINS_ATTR]), wireId) && legacySinglePlace(frags)) {
                onlyEnd = await legacyOnlyEnd(rootID, wireId, frags.length);
                if (gen !== flowGen) return { kind: "failed" };
                if (onlyEnd === false) return elsewhere("other end in doc, not on screen");
                if (onlyEnd !== true) return retry("presence unknown");
            }
            const plan = planOf(attr);
            if (plan.kind === "blocked") {
                // unloaded＝记录里缺的节点比页面上的旧链接多、换得了的都换完了：还有一头挂着旧链接没显示出来，旧条目不能删
                if (plan.reason === "gone") return { kind: "gone" };
                if (plan.reason === "unloaded") return elsewhere("other end in doc, not on screen");
                return retry("plan blocked");
            }
            // 记录里的节点都在页面上、页面上又挂着同线号的旧链接：线已经是新记法的了，这些是副本，不并进线
            if (plan.kind === "copies") return want == null ? { kind: "done", nodes: [] } : { kind: "copy" };
            // 选中的那一端这次不换（它是副本，方案里要摘它的旧链接）：不升级，这个词当新词
            if (wanted === undefined) wanted = want == null || plan.swaps.some((_s, i) => i === want);
            if (!wanted) return { kind: "copy" };
            // 接着做的（记录已经在了＝第 3 步做过）：「正在升级」的记号这会儿就得在——后面哪一步没做成它都留着
            // （第 1 步就停下的那种也算：刷新之后重画靠数据认出来、自动接着做，第 1 步停下却不留记号，之后每回重画
            // 都再认出来一次、再试一遍、再提示一遍，用户每点一下正文、每敲一个字都弹）
            if (plan.kind === "resume") upgradingWires.add(wireId);
            // 第 1 步后半：要换的每一端现在能不能写标记（markTarget）。有一端写不了就停，什么都不改——赶在写任何东西之前。
            // 单元格里的那一端这一格没右键过就写不了：提示右键（光说「再试一次」，用户不知道该怎么办）
            if (!checked) {
                checked = true;
                const block = plan.swaps.flatMap((s) => s.frags).map((f) => markTarget(f, protyle).block).find((b) => b != null);
                if (block) {
                    return block === "cell"
                        ? stop("unwritable end in cell", "failed", liteBlockMsg(block, tomatoI18n.表格单元格请先右键连线))
                        : retry(`unwritable end (${block})`);
                }
            }
            // 第 2 步：记下「正在升级」——重画时的清理不碰它，重画也不自己接着做
            upgradingWires.add(wireId);
            if (!nodes.length) nodes = plan.swaps.map((s) => s.nodeId);
            if (plan.kind === "first") {
                // 第 3 步：写新属性（线号、每一端一个新节点号、关系、箭头）。排队做、按最新的属性算——等内核回话期间
                // 别的编辑器可能连了线
                const wrote = await withChains(rootID, async () => {
                    const fresh = await readChainsAttrs(rootID);
                    if (gen !== flowGen) return null;
                    // 重读这一下读不回来：不拿着上一眼看到的属性写（同上）
                    if (!fresh) return null;
                    const again = planOf(fresh);
                    // 等这一会儿别处已经把这条线记上了（或者它已经升完了）：不重写，接着做剩下的
                    if (again.kind === "resume" || again.kind === "copies") return [];
                    if (again.kind !== "first" || again.chains == null) return null;
                    if (!(await writeChainsAttr(rootID, again.chains))) return null;
                    // 读回来核一遍（finishWordWire 同款）：siyuan.call 把内核的错误码吞掉了，写入没存进去时回的也是成功
                    const back = parseChains((await siyuan.getBlockAttrs(rootID))?.[CHAINS_ATTR])[wireId];
                    if (gen !== flowGen) return null;
                    return JSON.stringify(back) === JSON.stringify(parseChains(again.chains)[wireId]) ? again.swaps.map((s) => s.nodeId) : null;
                }).catch((err) => {
                    dlog(`upgrade chains write error ${err}`);
                    return null;
                });
                if (gen !== flowGen) return { kind: "failed" };
                if (!wrote) return retry("chains write");
                touched = true;
                // 节点号以写进去的那份方案为准（它和上面那份是两次现编的）；这回没写（别处已经记上了）→ 下一轮按记录重新对
                nodes = wrote;
                dlog(`upgrade recorded ${wireId} nodes=${nodes.join(",")}`);
                continue;
            }
            // 第 4 步：逐端把旧链接换成节点标记，再摘副本的旧链接。一次只动一片——内核写一次就重建那一块的页面结构，
            // 下一片要重新扫（回到循环开头）。同一个词被切成几片的，换过的那几片成了节点标记，剩下那几片重扫后靠
            // 「紧挨在这个节点标记后面」认回来、还用那个节点号（tailOfEnd）。页面上这一片已经不在了（用户刚删了那个词）→ 也回去重新扫
            const swap = plan.swaps[0];
            if (swap) {
                const span = swap.frags[0];
                if (!span.isConnected || getAttribute(span, "data-href") !== href) continue;
                if (!retargetWordMark(protyle, span, NODE_HREF_PREFIX + swap.nodeId)) return retry("swap");
                // 内核没重建页面、这一片还原样挂着：没换动
                if (span.isConnected && getAttribute(span, "data-href") === href) return retry("swap left unchanged");
                touched = true;
                continue;
            }
            if (plan.extras.length && !skipExtras) {
                const extra = plan.extras[0];
                if (!extra.isConnected || getAttribute(extra, "data-href") !== href) continue;
                // 副本本来就不并进线里：摘不掉不碍事（那一格没右键过，removeWordMark 已提示）。剩下的不摘了，接着往下走
                if (!removeWordMark(protyle, extra) || (extra.isConnected && getAttribute(extra, "data-href") === href)) skipExtras = true;
                else touched = true;
                continue;
            }
            // 第 5 步：删旧属性里的两个条目（关系一处、箭头一处）。方案说这回还不能删（还有一头挂着旧链接没换）→ 都是 null
            if (plan.legacy.relations != null || plan.legacy.arrows != null) {
                const dropped = await withChains(rootID, async () => {
                    const fresh = await siyuan.getBlockAttrs(rootID);
                    if (gen !== flowGen) return false;
                    const drop = dropLegacyEntries(fresh?.[RELATIONS_ATTR], fresh?.[ARROWS_ATTR], wireId);
                    const attrs = {} as AttrType;
                    if (drop.relations != null) attrs[RELATIONS_ATTR] = drop.relations;
                    if (drop.arrows != null) attrs[ARROWS_ATTR] = drop.arrows;
                    if (!Object.keys(attrs).length) return true;
                    if ((await siyuan.setBlockAttrs(rootID, attrs)) === undefined) return false;
                    const back = await siyuan.getBlockAttrs(rootID);
                    return ![back?.[RELATIONS_ATTR], back?.[ARROWS_ATTR]].some((a) => Object.keys(parseRelations(a)).includes(wireId));
                }).catch((err) => {
                    dlog(`upgrade legacy drop error ${err}`);
                    return false;
                });
                if (gen !== flowGen) return { kind: "failed" };
                if (!dropped) return retry("legacy entries");
                touched = true;
                dlog(`upgrade entries dropped ${wireId}`);
                continue;
            }
            // 第 6 步：做完了——清掉「正在升级」的标记，记下「这次页面会话里升完了」（upgradedWires），往线记录里写「升完了」
            // 的记号（撤销时靠它：重画不自动重做、清理不截短，见 ChainRecord.upgraded），重画
            upgradingWires.delete(wireId);
            noteUpgraded(rootID, wireId);
            await markUpgraded(rootID, wireId);
            if (gen !== flowGen) return { kind: "failed" };
            redrawWire(protyle);
            dlog(`upgrade done ${wireId} nodes=${nodes.join(",")}`);
            return { kind: "done", nodes };
        }
        return retry("too many steps");
    } catch (err) {
        dlog(`upgrade error ${err}`);
        return retry(`error ${err}`);
    }
}

/** 升级第 6 步的后半：往线记录里写「升完了」的记号（markChainUpgraded）。排队做、按最新的属性算。没写成只记日志、不提示：
 *  线已经升完了，这个记号只管以后撤销的事；内存里的 upgradedWires 这次会话里照样管用 */
async function markUpgraded(rootID: string, wireId: string): Promise<void> {
    const gen = flowGen;
    try {
        await withChains(rootID, async () => {
            const fresh = await siyuan.getBlockAttrs(rootID);
            if (gen !== flowGen) return;
            const next = markChainUpgraded(fresh?.[CHAINS_ATTR], wireId);
            if (next != null && !(await writeChainsAttr(rootID, next))) dlog(`upgrade mark not written ${wireId}`);
        });
    } catch (err) {
        dlog(`upgrade mark error ${err}`);
    }
}

// ---------------------------------------------------------------------------
// 块级线（现役行为原样：直线/裸端点/hash 色，spec §4.9 块级现状不动）
// ---------------------------------------------------------------------------

/** 锚点五级回退（现役 getAnchor 原样迁移，查询范围从全编辑器收窄到本 element） */
function getAnchor(element: HTMLElement, id: string): HTMLElement | null {
    return element.querySelector(`div[data-node-id="${id}"] > div[contenteditable] > span[data-type="block-ref"]`)
        ?? element.querySelector(`div[data-node-id="${id}"] > div[contenteditable] > span[data-type="a"]`)
        ?? element.querySelector(`div[data-node-id="${id}"] > div[contenteditable] > span`)
        ?? element.querySelector(`div[data-node-id="${id}"] > div[contenteditable]`)
        ?? element.querySelector(`div[data-node-id="${id}"]`);
}

function wireColor(id1: string, id2: string) {
    if (mindWireColorfull.get() && lastVerifyResult()) {
        const hashcolor = murmurHash3(id1 + id2)
        return `var(--b3-font-color${1 + (hashcolor % 12)})`
    }
    return "var(--b3-font-color4)"
}

/** 锚块染色（现役 borderAndLine 的 border 侧，视觉照旧） */
function paintAnchor(e: HTMLElement, c: string) {
    e.setAttribute(CONTENT_ATTR, "1");
    e.style.borderColor = c;
    e.style.borderWidth = mindWireWidth.get().toString() + "px";
    if (mindWireLine.get() && lastVerifyResult()) {
        e.style.borderStyle = "solid";
    } else {
        e.style.borderStyle = "dashed";
    }
}

function drawOne(wl: WireLayer, origin: { left: number; top: number }, id1: string, id2: string) {
    const a1 = getAnchor(wl.element, id1);
    const a2 = getAnchor(wl.element, id2);
    if (!a1 || !a2) return;
    const r1 = shiftRect(a1.getBoundingClientRect(), origin);
    const r2 = shiftRect(a2.getBoundingClientRect(), origin);
    const p1 = getEdgePoint(r1, r2);
    const p2 = getEdgePoint(r2, r1);

    paintAnchor(a1, wireColor(id1, id2));
    paintAnchor(a2, wireColor(id1, id2));

    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("class", PATH_CLASS);
    path.setAttribute("d", blockWirePath(p1, p2));
    path.style.stroke = wireColor(id1, id2);
    path.style.strokeWidth = mindWireWidth.get().toString() + "px";
    // 虚实/流动三档（块级 dasharray 保持 "10" 现状，spec §4.1.3）
    if (mindWireLine.get() && lastVerifyResult()) {
        path.style.strokeDasharray = "none";
    } else {
        path.style.strokeDasharray = "10";
        if (mindWireDynamicLine.get()) path.classList.add(FLOW_CLASS);
    }
    wl.svg.appendChild(path);
    // 残端 chip（□4，块级同适用三态）：锚=块 rect 中心/上下缘，标签=对端文本前 8 字；
    //  星引用锚文本恒为「*」零信息（mindWireStarRefOnly 连线全是它），回退取所在块文本
    const c = wireColor(id1, id2);
    const blockWord = (a: HTMLElement) => {
        const t = (a.closest("div[data-node-id]")?.textContent ?? a.textContent ?? "").trim();
        return t || (a.textContent ?? "*").trim();
    };
    attachStubs(
        wl,
        { cx: (r1.left + r1.right) / 2, top: r1.top, bottom: r1.bottom },
        { cx: (r2.left + r2.right) / 2, top: r2.top, bottom: r2.bottom },
        blockWord(a1), blockWord(a2), c,
        () => jumpWire(wl, a1, a2),
    );
}

function redrawWire(protyle: IProtyle, skipChainCleanup = false) {
    const wl = ensureLayer(protyle);
    if (wl) drawWireLayer(protyle, wl, skipChainCleanup);
}

// ---------------------------------------------------------------------------
// 实测口子：只在开发实例上往 window 挂一个固定名字的对象，给自动化实测员留几个入口。实测员不能拖选、
// 不能悬停、不能按键，但要在真实例上读出线模型、看插件自己记的「已删线号」。正式实例（端口不在开发段的）
// 不挂——端口段是前端唯一认得出开发实例的办法（logUtils.ts isDevPort 的注释）。
// 连线本身（关联起点、连到）不留口子：走命令那条路（程序化选区＋直接调命令回调）。
// ---------------------------------------------------------------------------

/** 实测口子挂在 window 上的名字 */
export const MINDWIRE_SEAM = "__tomatoMindWire";

/** 一篇文档的线模型（readChainModels 的结果挑实测要看的字段，全是纯数据） */
export interface MindWireSeamModel {
    rootId: string;
    chains: {
        wireId: string;
        /** 旧记法的线：节点号是临时号（legacy:线号:第几头），不写进正文和属性 */
        legacy: boolean;
        relation: string;
        arrow: string;
        /** 线里的节点，照线记录里的先后。found＝页面上找得到这个词；text＝找得到时那个词的字 */
        nodes: { nodeId: string; found: boolean; text: string | null }[];
        /** 相邻两个节点都找得到的那一段：from/to＝两头在线记录里各是第几个节点（从 0 起） */
        segs: { from: number; to: number; fromNode: string; toNode: string }[];
    }[];
}

/** 加词状态：给哪篇文档的哪条线加、加在哪。seg＝「插进这段中间」时这段靠前那一头在线记录里是第几个节点
 *  （＝ model() 里这条线 segs[k].from）；线头线尾时是 0，不看 */
export interface MindWireSeamAddState {
    rootId: string;
    wireId: string;
    where: AddWhere;
    seg: number;
}

/** add() 进不去的原因：
 *  no-editor＝这篇文档没有打开着的编辑器；gate＝连线功能关着；no-chain＝这篇文档里没有这条线（旧线的线号已经不在页面上了也算）；
 *  no-seg＝这条线在页面上画不出一段（词都找不到、没渲染出来）；unloaded＝旧线的线、页面上只看得到一处、另一头在没加载出来的
 *  部分里（不升级）；upgrade＝旧线的线没升成（有一端写不了、内核没确认成、中途失败）；
 *  bad-seg＝seg 不是这条线哪一段的；bad-where＝where 不认识；not-adding＝要取消，可现在没有在加词 */
export type MindWireSeamRefusal =
    "no-editor" | "gate" | "no-chain" | "unloaded" | "upgrade" | "no-seg" | "bad-seg" | "bad-where" | "not-adding";

export interface MindWireSeamAddInput {
    /** 哪篇文档。不给＝最后点击的编辑器所在的文档，再不行＝第一个编辑器的（同 model） */
    rootId?: string;
    /** 哪条线 */
    wireId: string;
    /** 加在哪：head＝加到线头、mid＝插进 seg 那段中间、tail＝加到线尾（不给当它） */
    where?: AddWhere;
    /** where＝mid 时插进哪一段：这段靠前那一头在线记录里是第几个节点（＝ model() 里这条线 segs[k].from）。
     *  不给＝画出来的第一段（segs[0].from） */
    seg?: number;
}

export interface MindWireSeamAddResult {
    ok: boolean;
    /** 进去了：回进去的状态（和传进来的一样，seg 是传进来的那个；线头线尾时是 0） */
    state?: MindWireSeamAddState;
    /** 没进去：原因 */
    reason?: MindWireSeamRefusal;
    /** reason＝bad-seg 时：这条线画出来的各段，靠前那一头在线记录里各是第几个节点（能传的 seg 就在这里面） */
    segs?: number[];
    /** 取消了：退掉的那个加词状态 */
    cancelled?: MindWireSeamAddState;
    /** 旧线的线升成了新记法才有：页面上的第几个端（按文档顺序）→ 分到的节点号。和 model() 里这条线的 nodes 对得上 */
    upgraded?: string[];
}

export interface MindWireSeam {
    /** 读一篇文档现在的线模型：现读文档根属性、现扫页面。rootId 不给＝最后点击的编辑器所在的文档，
     *  再不行＝第一个编辑器的。找不到编辑器 → null */
    model(rootId?: string): Promise<MindWireSeamModel | null>;
    /** 插件自己删掉、还没忘掉的线号（30 秒过期，按文档分）。rootId 不给时找文档的办法同上 */
    deleted(rootId?: string): string[];
    /** 让插件进入「正在给某条线加词、加在哪」的状态（设计「五、怎么连」第 3 条）——等于鼠标移到这条线的一段上、
     *  点了小条上的加词钮：顶部小条换成「选一个词，加到线尾」这类，连线钮的提示跟着变；线本身不动。
     *  之后用 Range 选好词、调连线命令的回调，词就加进去了。传 null＝退掉现在的加词状态（只退加词的，
     *  别的待办不动；等于按 Esc）。回 Promise：旧线的线先升级成新记法才进得去（设计「三、旧线怎么兼容」第 1 条）——
     *  升成了回 upgraded（两端分到的节点号）；另一头没显示出来（unloaded）、没升成（upgrade）进不去，线原样 */
    add(target: MindWireSeamAddInput | null): Promise<MindWireSeamAddResult>;
}

/** 这篇文档的编辑器：给了 rootId 按它找；没给＝最后点击的编辑器，再不行＝第一个编辑器。只要真编辑器 */
function seamProtyle(rootId?: string): IProtyle | null {
    if (rootId) return protyleByRootId(rootId);
    const last = events.protyle?.protyle;
    if (last && isEditor(last) && last?.block?.rootID) return last;
    return getAllEditor().map((p) => p?.protyle).find((p) => isEditor(p) && p?.block?.rootID) ?? null;
}

/** 挂实测口子（只在开发实例上调） */
function installMindWireSeam() {
    const seam: MindWireSeam = {
        async model(rootId) {
            const protyle = seamProtyle(rootId);
            if (!protyle) return null;
            const rootID = protyle.block.rootID;
            const attr = await siyuan.getBlockAttrs(rootID);
            const { models } = readChainModels(protyle.element as HTMLElement, attr);
            return {
                rootId: rootID,
                chains: models.map((m) => ({
                    wireId: m.wireId,
                    legacy: m.legacy,
                    relation: m.relation,
                    arrow: m.arrow,
                    nodes: m.nodes.map((n) => ({ nodeId: n.nodeId, found: n.pos != null, text: n.pos?.textContent ?? null })),
                    segs: chainSegments(m.nodes).map((s) => ({ from: s.i, to: s.j, fromNode: s.from.nodeId, toNode: s.to.nodeId })),
                })),
            };
        },
        deleted(rootId) {
            const protyle = seamProtyle(rootId);
            return protyle ? [...(deletedWireIds(deletedWires, protyle.block.rootID) ?? [])] : [];
        },
        async add(target) {
            const addState = (p: AddPending): MindWireSeamAddState => ({ rootId: p.rootId, wireId: p.wireId, ...p.spot });
            if (!target) {
                const p = pending;
                if (p?.kind !== "add") return { ok: false, reason: "not-adding" };
                const state = addState(p);
                cancelPending();
                return { ok: true, cancelled: state };
            }
            const protyle = seamProtyle(target.rootId);
            if (!protyle) return { ok: false, reason: "no-editor" };
            if (!wordWireOn()) return { ok: false, reason: "gate" };
            const attr = await siyuan.getBlockAttrs(protyle.block.rootID);
            const { models } = readChainModels(protyle.element as HTMLElement, attr);
            const chain = models.find((m) => m.wireId === target.wireId);
            if (!chain) return { ok: false, reason: "no-chain" };
            const where = target.where ?? "tail";
            if (!(ADD_WHERES as readonly string[]).includes(where)) return { ok: false, reason: "bad-where" };
            // 鼠标能移上去的是线层里这条线分组下的那几段：各段靠前那一头在线记录里是第几个节点（path 的 data-from-ix）
            const group = Array.from(protyle.element.querySelectorAll(`g.${CHAIN_CLASS}`)).find((g) => g.getAttribute("data-wire") === target.wireId);
            const segs = group ? Array.from(group.querySelectorAll(`path.${WORD_PATH_CLASS}`), (path) => Number(path.getAttribute("data-from-ix"))) : [];
            if (!segs.length) return { ok: false, reason: "no-seg" };
            // seg 不给＝画出来的第一段（线头的词不在页面上时它不是线记录里的第 0 段）
            const seg = where === "mid" ? target.seg ?? segs[0] : 0;
            if (where === "mid" && !segs.includes(seg)) return { ok: false, reason: "bad-seg", segs };
            // 旧线的线（设计「三、旧线怎么兼容」第 1 条）：先升级，升成了再进加词
            if (chain.legacy) {
                const up = await upgradeLegacyWire(protyle, target.wireId);
                if (up.kind === "unloaded") return { ok: false, reason: "unloaded" };
                if (up.kind === "gone") return { ok: false, reason: "no-chain" };
                if (up.kind !== "done") return { ok: false, reason: "upgrade" };
                enterAddWord(protyle, { wireId: target.wireId, where, seg });
                const state: MindWireSeamAddState = { rootId: protyle.block.rootID, wireId: target.wireId, where, seg };
                return up.nodes.length ? { ok: true, state, upgraded: up.nodes } : { ok: true, state };
            }
            enterAddWord(protyle, { wireId: target.wireId, where, seg });
            return { ok: true, state: { rootId: protyle.block.rootID, wireId: target.wireId, where, seg } };
        },
    };
    (globalThis as any)[MINDWIRE_SEAM] = seam;
}

function removeMindWireSeam() {
    delete (globalThis as any)[MINDWIRE_SEAM];
}

class MindWire {
    plugin: BaseTomatoPlugin;
    /** 划词工具条补态监听（二期 □1）：document 级 selectionchange，onunload 摘除 */
    private onSelectionChange = () => syncWordWireToolbar();
    /** 词上单击的监听（设计「五、怎么连」第 7 条，实现侧决定第 8、12 条）：document click capture（先于内核
     *  各处的处理）。带节点标记的词单击一律拦下、不放给内核——内核 v3.8.12 会把 data-type="a" 的链接点击
     *  交给 openLink，# 开头的地址当外部链接去打开（app/src/protyle/wysiwyg/index.ts 的 click 处理里
     *  「if (aElement && …)」那一段）。拦下之后：身上有「只有一个节点的线」→ 拾回，回到连到一半的状态；
     *  没有 → 没反应。点词不跳转，跳转只靠点线段。
     *  旧线号的链接（设计「三、旧线怎么兼容」第 3 条）：这个线号在页面上只有一片＝看着像没连完的孤儿 → 先把这条
     *  旧线升级（clickLegacyWord），升成了再按节点标记的规矩拾回；紧挨着好几片的（分不清是一个词被切开还是两头
     *  正好挨着）点了不升级、不写数据，另一头其实在文档里、只是没显示出来的时候提示一句（hintSplitLegacyWord）；
     * 成线的词点了也只是拦下。
     *  拖选让位。onunload 摘除 */
    private onWordMarkClick = (e: MouseEvent) => {
        const span = (e.target as HTMLElement | null)?.closest?.(MARK_SELECTOR) as HTMLElement | null;
        if (!span || !span.isConnected) return;
        // 拖选让位（评审 P1-1）：按下即拖动选词 mouseup 仍派发 click 且选区非 collapsed——
        // 是选词手势不是点击
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed) return;
        const href = getAttribute(span, "data-href");
        const nodeId = nodeIdFromHref(href);
        // 旧线号的链接：功能开着才拦（和改动前一个样）；节点标记一律拦
        if (!nodeId && !(mindWireEnable.get() && mindWireWordWire.get())) return;
        e.preventDefault();
        e.stopPropagation();
        // 拾回属两步流功能族（wordWire）：门禁集合含 checkbox
        if (!(mindWireCheckbox.get() && mindWireWordWire.get() && mindWireEnable.get())) return;
        const protyle = protyleByElement(span);
        if (!protyle) return;
        if (nodeId) {
            void this.reviveNodeWire(protyle, span, nodeId);
            return;
        }
        // 单端判定：这个线号在页面上只有一片才是没连完的孤儿，去拾回（升级之后才拾——旧格式的孤儿不直接拾）。
        // 紧挨着好几片的不拾（评审修正 F9）：一个词被格式切开（「勇**气**」）和两头正好挨着的旧线（因连果）在页面上、
        // 正文里长得一模一样，升级方案分不清、按两头升——以前点了就悄悄升成两头的线，两半之间多出一条带箭头的线，
        // 还接不上。所以点了不升级、什么都不写，只拦下；要在这样的词上续连，选中其中一片点「关联起点」。
        // 只留一句提示（hintSplitLegacyWord，只问内核不写）：另一头其实在文档里、只是没显示出来的时候。
        // 两处以上的是成线的，点了也没反应
        const items = collectWordWireItems(protyle.element as HTMLElement).filter((it) => it.href === href);
        const wireId = wireIdFromHref(href);
        if (!wireId) return;
        if (items.length === 1) void this.clickLegacyWord(protyle, wireId);
        else if (legacySinglePlace(items)) void this.hintSplitLegacyWord(protyle, wireId, items.length);
    };

    private globalEnable() {
        if (mindWireEnable.get()) {
            mindWireEnable.write(false)
            siyuan.pushMsg(tomatoI18n.禁用思维导线)
        } else {
            mindWireEnable.write(true)
            siyuan.pushMsg(tomatoI18n.启用思维导线)
        }
        // 开关翻转即刻刷新可见编辑器（旧实现要等下一次点击/切换页签）
        getAllEditor().forEach(p => {
            if (isEditor(p.protyle)) {
                mindWireEnable.get() ? redrawWire(p.protyle) : removeWireLayer(p.protyle);
            }
        });
        // 开着的浮窗也一样：开了补画，关了拆线层
        document.querySelectorAll(".block__popover").forEach((panel) => {
            if (mindWireEnable.get()) {
                void drawPopoverLater(panel as HTMLElement);
            } else {
                popoverEditors(panel as HTMLElement).forEach(removeWireLayer);
            }
        });
        // 开着的搜索预览也一样。它不在 getAllEditor 里、也不在浮窗面板里，只能从已经建了层的那些里认：关的时候拆线层；
        // 开着时才打开的搜索窗还没有层，等它下回加载（思源派事件）再画
        for (const wl of [...wireLayers.values()]) {
            if (!isSearchUI({ protyle: wl.protyle } as Protyle)) continue;
            if (mindWireEnable.get()) redrawWire(wl.protyle);
            else removeWireLayer(wl.protyle);
        }
    }

    private mindMenu(detail: TomatoMenu) {
        const menu = detail.menu;
        addIfVisible(menu, MindWire启用或禁用思维导线.langKey, {
            label: MindWire启用或禁用思维导线.langText(),
            icon: MindWire启用或禁用思维导线.icon,
            accelerator: MindWire启用或禁用思维导线.m,
            click: () => this.globalEnable(),
        }, MindWire启用或禁用思维导线.menu());
        addIfVisible(menu, MindWire启用或禁用文档思维导线.langKey, {
            label: MindWire启用或禁用文档思维导线.langText(),
            icon: MindWire启用或禁用文档思维导线.icon,
            accelerator: MindWire启用或禁用文档思维导线.m,
            click: () => toggleDocMindWire(events.protyle?.protyle),
        }, MindWire启用或禁用文档思维导线.menu());
        this.wordWireMenu(menu);
    }

    /** 划词两步流菜单（□3 spec §4.3）：显隐=门禁链+划词选区有效（单块非空）；
     *  无 pending=「关联起点」一项；有 pending=「连到：××」（主意图在前）+
     *  「关联起点」（替换起点，芯片文案热更新）两项。
     *  选区整个落在一个带节点标记的词里时，末尾再多一项「从线上去掉这个词」（removeWordFromLines） */
    private wordWireMenu(menu: any) {
        if (!(mindWireCheckbox.get() && mindWireWordWire.get() && mindWireEnable.get())) return;
        const protyle = events.protyle?.protyle;
        if (!protyle) return;
        // 菜单构造时判定选区（划词右键选区仍在）；点击回调里再验一次防选区被菜单交互顶掉
        const range = currentTextRange();
        if (!range) return;
        // 选区落在文档标题、数据库富文本格、列表脑图节点这类内层编辑器里：写不了（拿外层写内核弹
        // 「状态异常」），连线项不出，省得点了报错。表格单元格不算——右键这一下内核已经把那一格的
        // 内层编辑器递给了插件（open-menu-content 里登记），照常能写
        if (markTarget(range.startContainer, protyle).block === "other") return;
        addIfVisible(menu, WORD_MENU_KEY, pending ? {
            label: connectTip(),
            icon: "iconWire",
            click: () => void this.finishWordWire(protyle),
        } : {
            label: tomatoI18n.关联起点,
            icon: "iconWire",
            click: () => this.startWordWire(protyle),
        });
        if (pending) {
            addIfVisible(menu, WORD_MENU_KEY, {
                label: tomatoI18n.关联起点,
                icon: "iconWire",
                click: () => this.startWordWire(protyle),
            });
        }
        // 「从线上去掉这个词」（流动兔 2026-12-01 小件批）：选的字整个落在一个带节点标记的词里才出
        const marked = judgeSelection(range, collectNodeMarks(protyle.element));
        if (marked.kind === "reuse") {
            addIfVisible(menu, REMOVE_MENU_KEY, {
                label: tomatoI18n.从线上去掉这个词,
                icon: "iconClose",
                click: () => void this.removeWordFromLines(protyle, marked.nodeId, wordOf(range)),
            });
        }
    }

    /** 右键菜单「从线上去掉这个词」点了：把这个节点在页面上的标记全摘掉（走内核的编辑事务，字还在；切开成几片的
     *  一起摘）。线记录不在这里动——重画时清理确认这个节点的标记不在文档里了，就把它从线上去掉，两头的线自己接上
     *  （「六、出错怎么办」第 1 条）。
     *  一个词同时在好几条线上的，几条线一起少掉它：先弹内核的确认框说清楚，确认了才摘；只挂着一条线的直接摘
     *  （这个仓里删整条线都不问）。不属于任何线的孤儿标记也照摘——那个点本来就不该在。摘不动（单元格没右键过）
     *  removeWordMark 已提示。索引要过几百毫秒才跟上，摘完那一回重画清理多半赶不上——隔一秒多补一回重画，
     *  别让线断着等用户再点一下 */
    private async removeWordFromLines(protyle: IProtyle, nodeId: string, word: string) {
        const gen = flowGen;
        let lines: string[] = [];
        try {
            lines = chainsWithNode((await siyuan.getBlockAttrs(protyle.block.rootID))?.[CHAINS_ATTR], nodeId);
        } catch (err) {
            dlog(`remove word lines error ${err}`);
        }
        if (gen !== flowGen) return;
        const remove = () => {
            if (gen !== flowGen || !removeNodeMarks(protyle, nodeId)) return;
            dlog(`remove word from lines root=${protyle.block.rootID} node=${nodeId} lines=${lines.join(",")}`);
            // 记在重画之前，紧跟着的清理就用得上（见 removedNodes）
            noteRemovedNodes(removedNodes, protyle.block.rootID, [nodeId]);
            redrawWire(protyle);
            setTimeout(() => { if (gen === flowGen) redrawWire(protyle); }, REMOVE_WORD_REDRAW_MS);
        };
        if (lines.length > 1) {
            confirm(tomatoI18n.从线上去掉这个词, tomatoI18n.这个词同时在几条线上(word, lines.length), remove);
            return;
        }
        remove();
    }

    /** 第一步「关联起点」（设计「五、怎么连」第 1、2、8、9 条）：选词判定 → 这个词还没有节点标记的先写
     *  节点标记 → 小条出场 → 写一条只有一个节点的线记录（「六、出错怎么办」第 3 条：先正文、后属性）。
     *  pending 期重复执行=换起点：把刚才那条只有一个节点的线删掉（那个词只属于它的话，节点标记也摘掉），
     *  再起新的一条，不会多出一条空线。
     *  选的词已经带着节点标记的那一支在 startMarkedWord（要读过属性才知道另不另起）。
     *  选的是旧线的词（旧线号的链接，设计「三、旧线怎么兼容」第 1 条）：先把那条旧线升级，再按带着节点标记的词起线
     *  （startLegacyWord）——原先这一下是把这个词改挂到新线上、旧线那一头悄悄断掉。
     *  preRange=工具条/快捷键通道传入的兜底选区（右键菜单路径不传，走现场选区）；
     *  skipLegacy＝选的词就算挂着旧线链接也当新词（startLegacyWord 认出来它是副本、不用升级时从头再走用的） */
    private startWordWire(protyle: IProtyle, preRange?: Range | null, skipLegacy = false) {
        const range = preRange ?? currentTextRange();
        if (!range) return;
        // 选词判定（「五」第 4 条）：选的字跨了节点边界的不行，什么都不动；跨了旧线词的边界同样不行
        const legacy = skipLegacy ? null : judgeLegacySelection(range, collectWordWireItems(protyle.element));
        if (legacy?.kind === "cross") {
            siyuan.pushMsg(tomatoI18n.这几个字已经有线了);
            return;
        }
        if (legacy?.kind === "word") {
            // 选的词写不了标记（没右键过的单元格、文档标题这类内层编辑器）：不升——赶在升级之前判，旧线不动
            const blocked = unwritableMsg(range, protyle);
            if (blocked) {
                siyuan.pushMsg(blocked);
                return;
            }
            // 词文本必须在升级之前取：升级写标记会重建块 DOM，事后 range 读出空串
            void this.startLegacyWord(protyle, range, legacy, wordOf(range));
            return;
        }
        const sel = judgeSelection(range, collectNodeMarks(protyle.element));
        if (sel.kind === "cross") {
            siyuan.pushMsg(tomatoI18n.这几个字已经有线了);
            return;
        }
        if (sel.kind === "reuse") {
            void this.startMarkedWord(protyle, wordOf(range), sel.nodeId);
            return;
        }
        // 新词要写标记：落在写不了的内层编辑器里就不写。赶在撇下旧起点之前判，旧起点不动
        const blocked = unwritableMsg(range, protyle);
        if (blocked) {
            siyuan.pushMsg(blocked);
            return;
        }
        const wireId = makeWireId();
        const nodeId = makeNodeId();
        const word = wordOf(range);
        // 有待连的起点＝换起点（「五」第 8 条）
        const prev = pending;
        let tail: (() => Promise<void>) | null = null;
        if (prev?.kind === "chain") tail = abandonChainPending(prev, pendingProtyle(prev.rootId, protyle));
        // 替换起点失败不留孤儿芯片（评审 P2-3：pending 已清而芯片还挂着旧词，Esc/× 变空操作）
        if (!setWordMark(protyle, range, NODE_HREF_PREFIX + nodeId)) {
            pending = null;
            hidePendingChip();
            syncWordWireToolbar();
            if (tail) void tail();
            return;
        }
        const start: ChainPending = { kind: "chain", wireId, nodeId, word, rootId: protyle.block.rootID, exclusive: true };
        pending = start;
        showPendingChip();
        syncWordWireToolbar();
        if (tail) void tail();
        dlog(`pending start ${wireId} node=${nodeId} word=${word}`);
        void this.recordStart(start);
    }

    /** 第一步的后半：写一条只有一个节点的线记录。节点标记已经写上了，线记录没写成（写入到了传输层就断了）
     *  不碍事：那个标记不画任何东西，重试时直接用上；这次算没连上，提示、小条退场（「六」第 3 条）。
     *  属性那一下读不回来、或者读成空表（readChainsAttrs 回 null）一样算没连上、
     *  不写：线记录是整份一个 JSON，照着读回来的算写回值，读失败当成「这篇文档没有线」写回去，原有的线就全没了 */
    private async recordStart(p: ChainPending) {
        const gen = flowGen;
        const ok = await withChains(p.rootId, async () => {
            const attr = await readChainsAttrs(p.rootId);
            if (gen !== flowGen) return true;
            if (!attr) return false;
            const next = newChain(attr[CHAINS_ATTR], p.wireId, p.nodeId);
            return next != null && writeChainsAttr(p.rootId, next);
        }).catch((err) => {
            dlog(`pending start write error ${err}`);
            return false;
        });
        if (gen !== flowGen || ok || pending !== p) return;
        pending = null;
        hidePendingChip();
        syncWordWireToolbar();
        siyuan.pushMsg(tomatoI18n.没连上再试一次);
        dlog(`pending start failed ${p.wireId}`);
    }

    /** 「关联起点」选在一个已经带着节点标记的词上（「五、怎么连」第 2 条）。这个词已经是一条「只有一个
     *  节点的线」的唯一节点（上次点了起点没连完）→ 直接接上那一条，不另起、不再攒新的；不然＝从这个词
     *  引出一条新线，原来的线不动（第 9 条）。是哪一种、这个节点是不是只属于新线（以后取消时要不要摘它的
     *  标记）都要读过属性才知道，所以这一支先读属性、后挂小条。属性读不回来（readChainsAttrs 回 null）
     *  就什么都不知道：什么都不换、什么都不摘，提示没连上——当它「不属于任何线」去换起点，Esc 一下就把
     *  别的线还在用的标记摘了。
     *  word＝选的词文本，调用方在读属性、写标记之前取好（旧线升级那一路进来时选区早就失效了） */
    private async startMarkedWord(protyle: IProtyle, word: string, nodeId: string) {
        const rootId = protyle.block.rootID;
        const gen = flowGen;
        // 选的就是现在的起点：什么都不换（不能摘自己的标记）——不用读属性
        const cur = pending;
        if (cur?.kind === "chain" && cur.rootId === rootId && cur.nodeId === nodeId) {
            dlog(`pending start idem ${cur.wireId}`);
            return;
        }
        const attr = await readChainsAttrs(rootId);
        if (gen !== flowGen) return;
        if (!attr) {
            siyuan.pushMsg(tomatoI18n.没连上再试一次);
            dlog(`pending start unreadable attrs node=${nodeId}`);
            return;
        }
        const adopt = reviveChainForNode(attr[CHAINS_ATTR], nodeId);
        if (cur?.kind === "chain") {
            const tail = abandonChainPending(cur, pendingProtyle(cur.rootId, protyle));
            if (tail) void tail();
        }
        const p: ChainPending = {
            kind: "chain", wireId: adopt ?? makeWireId(), nodeId, word, rootId,
            exclusive: chainsWithNode(attr[CHAINS_ATTR], nodeId).every((w) => w === adopt),
        };
        pending = p;
        showPendingChip();
        syncWordWireToolbar();
        if (adopt) {
            dlog(`pending adopt ${adopt} node=${nodeId} word=${word}`);
            return;
        }
        dlog(`pending start ${p.wireId} node=${nodeId} word=${word}`);
        void this.recordStart(p);
    }

    /** 「关联起点」选在旧线的词上（设计「三、旧线怎么兼容」第 1 条）：先把那条旧线升级（upgradeLegacyWire）；升成了
     *  这个词就带着节点标记，按「已经带着节点标记的词」起线（startMarkedWord：另起一条，或者接上它那条没连完的）——
     *  原来的线不动，这个词从此同时挂在两条线上。升级没做成（长文档里另一头没显示出来、有一端写不了、中途失败，
     *  升级流程已经提示）就什么都不起。
     *  选中的那一端方案里不换（它是副本）：旧线不动、页面没改、选区还有效——这个词当新词，从头再走一遍 */
    private async startLegacyWord(protyle: IProtyle, range: Range, legacy: { wireId: string; end: number }, word: string) {
        const gen = flowGen;
        const up = await upgradeLegacyWire(protyle, legacy.wireId, legacy.end);
        if (gen !== flowGen) return;
        if (up.kind === "copy") {
            this.startWordWire(protyle, range, true);
            return;
        }
        if (up.kind === "done" && up.nodes[legacy.end] != null) void this.startMarkedWord(protyle, word, up.nodes[legacy.end]);
        else if (up.kind === "done") dlog(`upgrade ${legacy.wireId} gave no node for end ${legacy.end}`);
    }

    /** 第二步「连到」（设计「五、怎么连」第 1、4 条）：选词判定 → 起点终点同一个词、不在同一篇文档这两条
     *  边界 → 写节点标记（这个词还没有的话）→ 把节点接到线记录的最后（「六」第 3 条：先正文、后属性）→
     *  重画、闪线上的词。边界不合只提示，pending 保留；线记录没写成提示「没连上，再试一次」，pending 照样
     *  保留——终点词上的节点标记已经写上了，再选一次词不重写，直接补线记录。
     *  终点选在旧线的词上（旧线号的链接，设计「三、旧线怎么兼容」第 1 条）：先把那条旧线升级，升完它就是带着
     *  节点标记的词、直接接上（「五」第 2 条：终点选到已经有线的词，那个词就同时属于两条线，不用让人选）——
     *  原先这一下是把这个词改挂到新线上、旧线那一头悄悄断掉 */
    private async finishWordWire(protyle: IProtyle, preRange?: Range | null) {
        const p = pending;
        if (!p) return;
        const range = preRange ?? currentTextRange();
        if (!range) return;
        if (p.kind === "add") {
            await this.finishAddWord(protyle, p, range);
            return;
        }
        // 选词判定（「五」第 4 条）：选的字跨了节点边界、跨了旧线词的边界都不行，什么都不动
        const legacy = judgeLegacySelection(range, collectWordWireItems(protyle.element));
        if (legacy.kind === "cross") {
            siyuan.pushMsg(tomatoI18n.这几个字已经有线了);
            return;
        }
        const sel = judgeSelection(range, collectNodeMarks(protyle.element));
        if (sel.kind === "cross") {
            siyuan.pushMsg(tomatoI18n.这几个字已经有线了);
            return;
        }
        let end = { nodeId: sel.kind === "reuse" ? sel.nodeId : null, rootId: protyle.block.rootID };
        // 起点终点是同一个词、不在同一篇文档：这两条不用读属性（待接的这条线只有起点这一个节点）；
        // 同词在前，和 checkWireEnd 的先后一致。不在同一篇文档的赶在升级旧线之前判——那头的旧线不升级
        const pre = checkChainEnd({ nodes: [p.nodeId], rootId: p.rootId }, end);
        if (pre === "same") {
            siyuan.pushMsg(tomatoI18n.起点终点相同);
            return;
        }
        if (pre === "crossdoc") {
            siyuan.pushMsg(tomatoI18n.词级导线仅限本文档);
            return;
        }
        const gen = flowGen;
        if (legacy.kind === "word") {
            const up = await upgradeLegacyWire(protyle, legacy.wireId, legacy.end);
            // 等这一会儿起点换了 / 取消了（Esc）、插件卸载了：不接了
            if (gen !== flowGen || pending !== p) return;
            if (up.kind === "done" && up.nodes[legacy.end] != null) end = { nodeId: up.nodes[legacy.end], rootId: protyle.block.rootID };
            // 选中的那一端是副本：升级流程没动它，页面没改、选区还有效——当新词，下面照常写节点标记。
            // 没升成（另一头没显示出来、写不了、中途失败；升级流程已经提示）：起点和芯片原样留着
            else if (up.kind !== "copy") return;
        }
        // 新词还没有节点标记：现编一个号，下面写标记
        const nodeId = end.nodeId ?? makeNodeId();
        // 先写正文上的节点标记（「六」第 3 条）。落在写不了的内层编辑器里（没右键过的单元格、文档标题等）
        // setWordMark 自己会拦下并提示——它排在读属性、写属性前面，起点和芯片原样留着
        if (!end.nodeId && !setWordMark(protyle, range, NODE_HREF_PREFIX + nodeId)) return;
        const done = await withChains(p.rootId, async (): Promise<{ kind: "ok"; nodes: string[] } | { kind: "inline" | "failed" }> => {
            // 属性读不回来 → 算没连上（起点和小条保留）：线记录是整份一个 JSON，读失败当成「线没了」照着起点
            // 重建再写回去，文档里别的线就全没了（getBlockAttrs 回的空对象分不出「读失败」和「没有」，所以走 readChainsAttrs）
            const attr = await readChainsAttrs(p.rootId);
            if (gen !== flowGen) return { kind: "failed" };
            if (!attr) return { kind: "failed" };
            const rec = parseChains(attr[CHAINS_ATTR])[p.wireId];
            // 这条线在属性里没有了（上一步的记录没写成，或者起点的词被删、清理掉了）：照着起点节点重建，起点不丢
            const next = rec
                ? appendChainNode(attr[CHAINS_ATTR], p.wireId, nodeId)
                : appendChainNode(newChain(attr[CHAINS_ATTR], p.wireId, p.nodeId), p.wireId, nodeId);
            // 回 null＝这个词已经在这条线上了（起点之后线记录被别处接过词）：一条线不绕成一个圈
            if (next == null) return { kind: "inline" };
            if (!(await writeChainsAttr(p.rootId, next))) return { kind: "failed" };
            // 读回来核一遍：siyuan.call 把内核的错误码吞掉了，写入没存进去时回的也是成功。这一步是线成形
            // 的那一步，属性里这条线的节点列表和要写的不一样就算没连上（起点那一步不核——它没写成的
            // 下一步会照着起点节点重建，见上）
            const want = [...(rec?.nodes ?? [p.nodeId]), nodeId];
            const back = parseChains((await siyuan.getBlockAttrs(p.rootId))?.[CHAINS_ATTR])[p.wireId];
            return back && back.nodes.join("\n") === want.join("\n") ? { kind: "ok", nodes: want } : { kind: "failed" };
        }).catch((err): { kind: "inline" | "failed" } => {
            dlog(`wire done error ${err}`);
            return { kind: "failed" };
        });
        if (gen !== flowGen) return;
        if (done.kind !== "ok") {
            siyuan.pushMsg(done.kind === "inline" ? tomatoI18n.这个词已经在这条线上了 : tomatoI18n.没连上再试一次);
            if (done.kind === "failed") dlog(`wire done failed ${p.wireId}`);
            return;
        }
        if (pending === p) pending = null;
        hidePendingChip();
        redrawWire(protyle);
        flashChainNodes(protyle, done.nodes);
        syncWordWireToolbar();
        dlog(`wire done ${p.wireId}`);
    }

    /** 把选中的词加到线上（设计「五、怎么连」第 3、4 条；「六、出错怎么办」第 3 条）：选词判定 → 起点终点同词、不在
     *  同一篇文档、这个词已经在这条线上了这几条边界 → 这个词还没有节点标记的先写节点标记（正文）→ 写成了再按落点
     *  接进线记录（属性）→ 重画、闪线上的词。连着的是哪条线、加在哪是小条上的钮定的（beginAddWord）。
     *  边界不合只提示，加词状态保留；线记录没写成（含内核收下了却没存进去）提示「没连上，再试一次」，状态照样保留——
     *  词上的节点标记已经写上了，再选一次词不重写，直接补线记录。进了加词状态之后线记录变了、段号对不上的也算没连上。
     *  这条线在属性里已经没了（别处删了、词删光了被清理掉）→ 同样提示没连上，但状态退掉：线都没了，没什么可加的。
     *  这条线现在的节点列表现读属性（进了加词状态之后别处可能动过它），排队读，读到的才是前面排着的写完之后的 */
    private async finishAddWord(protyle: IProtyle, p: AddPending, range: Range) {
        // 同一个加词状态上一回还没做完（属性读写在路上），这一回不来：不然两回各写一个节点号到同一个词上，
        // 线记录里多出一个对不上页面的节点（快捷键按住了自动重复、命令面板回车两下都会这样）。
        // 只拦同一个加词状态的：真卡死了，按 Esc 再点一次钮是另一个状态，照常能加
        if (addInFlight === p) return;
        addInFlight = p;
        try {
            await this.placeWord(protyle, p, range);
        } finally {
            if (addInFlight === p) addInFlight = null;
        }
    }

    /** finishAddWord 的正文（重入拦在外面）。属性读不回来（内核回错误码、传输断了）时 getBlockAttrs 回的是空对象，
     *  和「这篇文档没有线记录」分不开——按线没了处理：状态退掉、提示没连上，再点一次加词钮就行。头一回读的时候词上
     *  还没写标记，这条路上什么都没写。选到旧线的词上先升级那条旧线（设计「三、旧线怎么兼容」第 1 条） */
    private async placeWord(protyle: IProtyle, p: AddPending, range: Range) {
        // 选词判定（「五」第 4 条）：选的字跨了节点边界、跨了旧线词的边界都不行
        const legacy = judgeLegacySelection(range, collectWordWireItems(protyle.element));
        if (legacy.kind === "cross") {
            siyuan.pushMsg(tomatoI18n.这几个字已经有线了);
            return;
        }
        const sel = judgeSelection(range, collectNodeMarks(protyle.element));
        if (sel.kind === "cross") {
            siyuan.pushMsg(tomatoI18n.这几个字已经有线了);
            return;
        }
        let end = { nodeId: sel.kind === "reuse" ? sel.nodeId : null, rootId: protyle.block.rootID };
        const gen = flowGen;
        /** 线没了：加词状态退掉 */
        const giveUp = () => {
            if (pending === p) pending = null;
            hidePendingChip();
            syncWordWireToolbar();
            siyuan.pushMsg(tomatoI18n.没连上再试一次);
        };
        const rec = await withChains(p.rootId, async () => {
            const attr = await siyuan.getBlockAttrs(p.rootId);
            return gen !== flowGen ? undefined : parseChains(attr?.[CHAINS_ATTR])[p.wireId];
        }).catch((err) => {
            dlog(`add read error ${err}`);
            return undefined;
        });
        if (gen !== flowGen) return;
        if (!rec) {
            giveUp();
            dlog(`add gone ${p.wireId}`);
            return;
        }
        const check = checkChainEnd({ nodes: rec.nodes, rootId: p.rootId }, end);
        if (check === "same") {
            siyuan.pushMsg(tomatoI18n.起点终点相同);
            return;
        }
        if (check === "crossdoc") {
            siyuan.pushMsg(tomatoI18n.词级导线仅限本文档);
            return;
        }
        // 选到旧线的词（设计「三、旧线怎么兼容」第 1 条）：先把那条旧线升级，升完它就是带着节点标记的词、直接接上。
        // 不在同一篇文档的上面已经拦了——那头的旧线不升级
        if (legacy.kind === "word") {
            const up = await upgradeLegacyWire(protyle, legacy.wireId, legacy.end);
            // 等这一会儿加词状态没了（Esc）、换成别的了（又点了一次别的钮）、插件卸载了：不加了
            if (gen !== flowGen || pending !== p) return;
            if (up.kind === "done" && up.nodes[legacy.end] != null) end = { nodeId: up.nodes[legacy.end], rootId: protyle.block.rootID };
            // 选中的那一端是副本：升级流程没动它，页面没改、选区还有效——当新词。没升成（升级流程已经提示）：加词状态留着
            else if (up.kind !== "copy") return;
        }
        if (check === "inline") {
            siyuan.pushMsg(tomatoI18n.这个词已经在这条线上了);
            return;
        }
        // 新词还没有节点标记：现编一个号，下面写标记
        const nodeId = end.nodeId ?? makeNodeId();
        // 先写正文上的节点标记（「六」第 3 条）。落在写不了的内层编辑器里 setWordMark 自己会拦下并提示，加词状态留着
        if (!end.nodeId && !setWordMark(protyle, range, NODE_HREF_PREFIX + nodeId)) return;
        const done = await withChains(p.rootId, async (): Promise<{ kind: "ok"; nodes: string[] } | { kind: "inline" | "failed" | "gone" }> => {
            const attr = await siyuan.getBlockAttrs(p.rootId);
            if (gen !== flowGen) return { kind: "failed" };
            const placed = placeChainNode(attr?.[CHAINS_ATTR], p.wireId, nodeId, p.spot);
            if (!placed) {
                // 线不在了 / 这个词原来已经在这条线上了 / 段号对不上（线记录变短了）
                const now = parseChains(attr?.[CHAINS_ATTR])[p.wireId];
                return now ? { kind: now.nodes.includes(nodeId) ? "inline" : "failed" } : { kind: "gone" };
            }
            if (!(await writeChainsAttr(p.rootId, placed.chains))) return { kind: "failed" };
            // 读回来核一遍（finishWordWire 同款）：siyuan.call 把内核的错误码吞掉了，写入没存进去时回的也是成功
            const back = parseChains((await siyuan.getBlockAttrs(p.rootId))?.[CHAINS_ATTR])[p.wireId];
            return back && back.nodes.join("\n") === placed.nodes.join("\n") ? { kind: "ok", nodes: placed.nodes } : { kind: "failed" };
        }).catch((err): { kind: "inline" | "failed" | "gone" } => {
            dlog(`add write error ${err}`);
            return { kind: "failed" };
        });
        if (gen !== flowGen) return;
        if (done.kind !== "ok") {
            if (done.kind === "gone") giveUp();
            else siyuan.pushMsg(done.kind === "inline" ? tomatoI18n.这个词已经在这条线上了 : tomatoI18n.没连上再试一次);
            if (done.kind === "failed") dlog(`add failed ${p.wireId}`);
            return;
        }
        if (pending === p) pending = null;
        hidePendingChip();
        syncWordWireToolbar();
        // 闪线上的词（线成的确认反馈）要等重画画完再加：重画头一步 clearWordMarks 就把词上的痕迹清了（闪的类也在内），
        // 先闪后画等于没闪
        const wl = ensureLayer(protyle);
        if (wl) void drawWireLayer(protyle, wl).then(() => flashChainNodes(protyle, done.nodes));
        dlog(`add done ${p.wireId} where=${p.spot.where} seg=${p.spot.seg} node=${nodeId}`);
    }

    /** 点一个带节点标记的词（「五、怎么连」第 7 条，实现侧决定第 12 条）：它身上有「只有它一个节点的线」
     *  → 回到连到一半的状态，接的是那条线——哪怕它同时还属于别的线；有好几条接线号最大的那条（挑哪条在
     *  reviveChainForNode）。身上没有这种线的词点了没反应。调用方（onWordMarkClick）已经拦下单击 */
    private async reviveNodeWire(protyle: IProtyle, span: HTMLElement, nodeId: string) {
        const rootId = protyle.block.rootID;
        // 词文本剥 ZWSP+内部换行+trim，与 startWordWire 词快照同规
        const word = (span.textContent ?? "").replace(/[\u200b\n]/g, "").trim();
        const seq = ++clickSeq;
        const gen = flowGen;
        const attr = await siyuan.getBlockAttrs(rootId).catch(() => ({} as AttrType));
        if (seq !== clickSeq || gen !== flowGen) return;
        const wireId = reviveChainForNode(attr[CHAINS_ATTR], nodeId);
        if (!wireId || !word) return;
        // 同线同文档重拾幂等（点着的 span 就是起点本体，重挂芯片必闪出场动画）
        if (pending?.kind === "chain" && pending.wireId === wireId && pending.rootId === rootId) {
            dlog(`pending revive idem ${wireId}`);
            return;
        }
        const prev = pending;
        if (prev?.kind === "chain") {
            const tail = abandonChainPending(prev, pendingProtyle(prev.rootId, protyle));
            if (tail) void tail();
        }
        // 正在给某条线加词的那种（add）：线没动过，什么都不用撇
        pending = { kind: "chain", wireId, nodeId, word, rootId, exclusive: chainsWithNode(attr[CHAINS_ATTR], nodeId).length === 1 };
        showPendingChip();
        syncWordWireToolbar();
        dlog(`pending revive ${wireId} node=${nodeId} word=${word}`);
    }

    /** 点旧线的孤儿词（页面上只有这一片挂着这个线号，设计「三、旧线怎么兼容」第 3 条最后一条、「五、怎么连」第 7 条）：
     *  旧格式的孤儿点它续连也走升级——先把这条旧线升成只有一个节点的线（线号、关系色、箭头都是原来的），再按
     *  节点标记的规矩拾回（reviveNodeWire），回到连到一半的状态。
     *  页面上只看得到一处，不等于文档里只有这一端（长文档内核只加载一部分块）：升级流程先问内核两级，另一头其实在
     *  文档里的不升、提示「翻到它那里再连」；没确认成也不升。都没反应——顶部小条不出。
     *  调用方已保证开关在开 + 这一篇页面上只有这一片 */
    private async clickLegacyWord(protyle: IProtyle, wireId: string) {
        const seq = ++clickSeq;
        const gen = flowGen;
        const up = await upgradeLegacyWire(protyle, wireId);
        if (seq !== clickSeq || gen !== flowGen) return;
        // 没升成（已提示）、升出来是好几个节点的线（接着做的时候记录里不止一个节点——成线的词点了没反应）、
        // 它是一条升完的线的副本：都不拾回
        if (up.kind !== "done" || !up.nodes.length) return;
        const span = nodeSpans(protyle, up.nodes[0])[0];
        if (span) void this.reviveNodeWire(protyle, span, up.nodes[0]);
    }

    /** 点了紧挨着好几片的旧线词（评审修正 F9，见 onWordMarkClick：分不清是一个词被切开还是两头正好挨着，不升级、
     *  不写数据）：只问内核一句（legacyOnlyEnd，两级确认，只读）。另一头其实在文档里、只是没显示出来（长文档内核只
     *  加载一部分块，「三」第 4 条）→ 提示「翻到它那里再连」，免得用户点了没下文；文档里也就这一处（分不清的那种）、
     *  没问成 → 什么都不做。调用方已保证这几片全都紧挨着（页面上只看得到一处） */
    private async hintSplitLegacyWord(protyle: IProtyle, wireId: string, frags: number) {
        const seq = ++clickSeq;
        const gen = flowGen;
        const onlyEnd = await legacyOnlyEnd(protyle.block.rootID, wireId, frags);
        if (seq !== clickSeq || gen !== flowGen || onlyEnd !== false) return;
        siyuan.pushMsg(tomatoI18n.另一头还没显示出来翻到它那里再连);
        dlog(`legacy split click ${wireId}: other end in doc, not on screen`);
    }

    /** 入口三通道统一两态入口（二期 □1）：划词工具条项与命令快捷键共用（右键菜单
     *  仍走 wordWireMenu 双验路径）；无 pending=标起点，有 pending=连终点。选区由两条路各自取好
     *  递进来：命令=commandWordRange（只认窗口里现在的选区）、工具条钮=toolbarWordRange（会回退） */
    private wordWireAction(protyle: IProtyle, range: Range | null) {
        if (!(mindWireCheckbox.get() && mindWireWordWire.get() && mindWireEnable.get())) return;
        if (!range) return;
        if (pending) void this.finishWordWire(protyle, range);
        else this.startWordWire(protyle, range);
    }

    /** 官方划词工具条扩展（Plugin.updateProtyleToolbar 委托自 index.ts，二期 □1 本仓
     *  首用）：恒附项——插件构造期收项早于设置落库，门禁与两态交给 selectionchange
     *  同步（syncWordWireToolbar）；name=命令 langKey 共享 keymap 节点，键位可改 */
    updateProtyleToolbar(toolbar: Array<string | IMenuItem>): Array<string | IMenuItem> {
        toolbar.push({
            name: WORD_TOOLBAR_NAME,
            icon: "iconWire",
            tip: connectTip(),
            hotkey: MindWire划词连线.m,
            // 官方 click 实参=Protyle 包装类（ToolbarItem 调 getInstance()=>this），
            // toolbar/setInlineMark 在内层 .protyle（IProtyle）——e2e 实锤缺这层解包
            click: (protyle: Protyle) => this.wordWireAction(protyle.protyle, toolbarWordRange(protyle.protyle)),
        });
        return toolbar;
    }

    async onload(plugin: BaseTomatoPlugin) {
        dlog(`onload checkbox=${mindWireCheckbox.get()}`);
        // 补态监听先于总开关早退挂上（评审 P1-3）：工具条项恒附（构造期内核已收项），
        // checkbox 关闭态冷启动若无监听，按钮裸露成点击无反馈的死按钮；sync 的 gates
        // 含 checkbox，off 态自动隐藏；拾回点击同策略常驻（监听体内运行时 gate）
        document.addEventListener("selectionchange", this.onSelectionChange);
        document.addEventListener("click", this.onWordMarkClick, true);
        // 实测口子只在开发实例上挂（按端口段认，见 MINDWIRE_SEAM）；总开关关着也挂，实测员可能关着开关读
        if (isDevPort(globalThis.location?.port)) installMindWireSeam();
        if (!mindWireCheckbox.get()) return;
        this.plugin = plugin;

        // 事件监听须先于 verifyKeyTomato 的网络往返注册：loaded-protyle-* 在窗口期
        // 先发走会永久错过（旧实现靠 wheel 重画无意兜住此竞态，内容坐标系删 wheel 后裸露）
        events.addListener("mind wire events 2025-5-24 17:24:22", (eventType, detail: Protyle) => {
            // destroy 的 detail=IProtyle 本体（Events.ts setReadingPointMap 对其单独绕行）
            if (eventType == EventType.destroy_protyle) {
                removeWireLayer((detail as any)?.protyle ?? detail);
                return;
            }
            if (eventType == EventType.loaded_protyle_static || eventType == EventType.loaded_protyle_dynamic || eventType == EventType.click_editorcontent || eventType == EventType.switch_protyle) {
                navigator.locks.request("lock 2025-5-24 17:24:27", { ifAvailable: true }, async (lock) => {
                    const element = detail?.protyle?.element;
                    // 副本里的编辑器（isCopyEditor：浮窗、搜索预览）也画：反链数字上悬停弹出的反向链接、块引用的预览、
                    // 思源搜索窗的预览里，线上的词带着圆点却没有线（流动兔 2026-11-30、2026-12-02 两次反馈）。
                    // 块引用的预览浮窗和搜索预览靠这里（思源给它们派这个事件）；反链数字的浮窗思源不派，靠 watchPopovers。
                    // 几头进来的都是同一份层，只画不写，见 drawWireLayer 的 readOnly
                    if (lock && element && (isEditor(detail?.protyle) || isCopyEditor(detail.protyle))) {
                        if (mindWireEnable.get()) {
                            redrawWire(detail.protyle);
                        } else {
                            removeWireLayer(detail.protyle);
                        }
                    }
                });
            }
        });
        // 盯浮窗和上面的事件监听一样，赶在下面那次网络往返之前就开：等它的时候冒出来的浮窗也要接住
        watchPopovers();
        await verifyKeyTomato()

        // 插件重载跨代残留：window.eval 无模块缓存，旧层 DOM 会被本轮继承，先清扫
        document.querySelectorAll(`.${LAYER_CLASS}`).forEach(e => e.remove());
        // 上面一并摘掉的还有本轮的层：事件监听和盯浮窗都赶在上面那次网络往返之前就开了，等的那会儿已经有编辑器建起了层。
        // 内存里的记录跟着拆，不然补画时还画在那层已经不在页面上的壳里，线永远出不来
        for (const [element, wl] of [...wireLayers]) disposeLayer(element, wl);
        // 问索引的回执同理：上一代问到的不作数
        indexMemo.clear();
        contentMemo.clear();

        this.plugin.eventBus.on("open-menu-content", ({ detail }) => {
            // 单元格里右键时内核递来的是这一格的内层编辑器（events.protyle 记不到它），
            // 记下来，写/摘标记按选区位置取用（mindWireLite.ts）
            rememberLiteProtyle((detail as any)?.protyle);
            this.mindMenu(detail as any);
        });

        // □5 拍板：抑制思源原生链接 tooltip 对导线锚词泄露裸 wireId／节点号
        // （before-show-tooltip 官方钩子置空 message，批注 Annotations.ts 同款配方）。
        // 两种连线标记都拦（MARK_SELECTOR）：v5.27.9 这里只认旧线号的前缀，新记法的词悬停会露出 #tomato-mindnode-…
        this.plugin.eventBus.on("before-show-tooltip", (e) => {
            const t = (e as any).detail?.target;
            if (t?.closest?.(MARK_SELECTOR)) {
                (e as any).detail.message = "";
            }
        });

        gatedAddCommand(this.plugin, MindWire启用或禁用思维导线.langKey, {
            langText: MindWire启用或禁用思维导线.langText(),
            hotkey: MindWire启用或禁用思维导线.m,
            callback: () => this.globalEnable(),
        });

        gatedAddCommand(this.plugin, MindWire启用或禁用文档思维导线.langKey, {
            langText: MindWire启用或禁用文档思维导线.langText(),
            hotkey: MindWire启用或禁用文档思维导线.m,
            editorCallback: (protyle: IProtyle) => toggleDocMindWire(protyle),
        });

        // 二期 □1 入口三通道之一：命令快捷键一键两态（editorCallback 不弹菜单，
        // 选区不被顶掉，比右键菜单更稳；与工具条项共享 keymap 节点 WORD_TOOLBAR_NAME）
        gatedAddCommand(this.plugin, MindWire划词连线.langKey, {
            langText: MindWire划词连线.langText(),
            hotkey: MindWire划词连线.m,
            editorCallback: (protyle: IProtyle) => this.wordWireAction(protyle, commandWordRange(protyle)),
        });

        // 补画当前已打开的编辑器（deploy 钩子 setPetalEnabled 重载插件时 loaded 事件
        // 不会再发；onload 与文档加载的竞态也由此自愈）
        if (mindWireEnable.get()) {
            // rootID 空=编辑器尚未完成初始化（reload 竞态窗口），交还给 loaded 事件补
            getAllEditor().forEach(p => {
                if (isEditor(p.protyle) && p.protyle?.block?.rootID) redrawWire(p.protyle);
            });
            // 重载插件时已经开着的浮窗（钉住的那种）也补画
            document.querySelectorAll(".block__popover").forEach((panel) => void drawPopoverLater(panel as HTMLElement));
            // 重载插件时已经开着的搜索对话框也补画（它的预览靠事件，重载后事件不会再发；停靠成页签的搜索没有登记处可找，
            // 管不到）。还没加载出内容的预览不画，等它的「文档加载好」事件
            for (const protyle of dialogSearchEditors()) {
                if (protyle.block?.rootID && protyle.wysiwyg.element.querySelector("[data-node-id]")) redrawWire(protyle);
            }
        }
    }

    onunload() {
        // 卸载前起的异步流程（连线、删线、取消、拾回）到此为止，await 回来不再往下走
        flowGen++;
        popoverGen++;
        popoverWatch?.disconnect();
        popoverWatch = null;
        popoverPolls.clear(); // 旧代的那几份回来看到代际不对自己会停
        removeMindWireSeam();
        document.removeEventListener("selectionchange", this.onSelectionChange);
        document.removeEventListener("click", this.onWordMarkClick, true);
        // 两步流会话态收尾：芯片退场；pending 起点标记不摘（单端无害，数据侧 singles 语义）
        pending = null;
        addInFlight = null;
        hidePendingChip();
        removeWireToolbar();
        // 「正在升级」的标记只在内存里：卸载（重载）之后再重画，做到一半的线靠数据认出来接着做（设计「三」第 6 条）；
        // 「这次页面会话里升完的」那份记号跟着清——插件重载时编辑器的撤销栈也是新的
        upgradingWires.clear();
        upgradedWires.clear();
        // 「离开线的节点」的记号也只在内存里：卸载之后词回来了不接（已知限制，见 leftChains）
        leftChains.clear();
        removedNodes.clear();
        upgradeFlights.clear();
        for (const [element, wl] of [...wireLayers]) {
            disposeLayer(element, wl);
        }
    }
}

async function toggleDocMindWire(protyle: IProtyle) {
    const { docID } = events.getInfo(protyle)
    if (!docID) return;
    const oldAttr = await siyuan.getBlockAttrs(docID)
    const old = oldAttr["custom-mindwire-enable"]
    const attr = {} as AttrType
    if (!old || old == "en") {
        attr["custom-mindwire-enable"] = "di"
    } else {
        attr["custom-mindwire-enable"] = ""
    }
    await siyuan.setBlockAttrs(docID, attr)
    // 属性变更走 MutationObserver 有 200ms debounce，主动重画让菜单/快捷键即时反馈
    if (mindWireEnable.get()) redrawWire(protyle);
}

export const mindWire = new MindWire();
