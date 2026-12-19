// 复习界面取法（libs/reviewSurface.ts）：在不在复习界面里、哪个面是用户正看着的、当前哪张卡、面一变通知谁、
// 这个面的范围是什么。番茄、渐进两个插件共用（渐进照老样子用相对路径引）。
// 思源 3.9.0 把闪卡整套重写：新复习界面（页签、浮窗、收尾面点「再练薄弱卡片」出来的嵌入面）和老界面（div.card__main）
// 并存，迁移停在 Legacy 时开的还是老界面——所以界面走新走旧一律看 DOM、不看模式（设计稿 01 的 0 节规矩 1）。
//
// 这个文件只读 DOM、不发请求。只有 readSurfaceScope、dueCardsInSurfaceScope 发请求，里面的请求都经 flashApi，
// 模式不是 v2-active 会抛错，所以这两个函数只能在 withV2 的新路里调（规矩 5）。
//
// ⚠文件顶层不碰 window：番茄的契约测试跑在 node 里。document 只有文件末尾那一句会碰——赶在复习面出现之前把全局
//   观察器挂上（假设 H3：整页刷新后复习面在文档起点后 588 毫秒就恢复出来，只比番茄实例装入晚 140 毫秒，等谁来调
//   就晚了），外面用 typeof document 包着，没有 document 就什么都不做。
//
// 新界面的结构（思源 app/src/card/flashcardV2Session.ts:394-446、:968-1040；点测 C1-C13、假设 H3、H4、H5）：
//   页签： .layout-tab-container > 面板[data-id=页签号] > 面根.card__v2-session-host > .card__v2-session
//   浮窗： .b3-dialog（外层带 data-flashcard-v2-review、data-key="dialog-opencard"）> … > .b3-dialog__body > 面根 > .card__v2-session
//   嵌入： 面根.card__v2-session-host > .card__v2-session（原会话，被加了 fn__none 藏着）> … > 活动容器
//          > 嵌入面根（div.fn__flex-column.fn__flex-1，带定位属性，没有宿主类）> .card__v2-session（嵌入会话）
//   预览： .card__v2-session.card__v2-preview（卡包管理里的预览面，不是复习面）
// 两种形态的面根都带 data-flashcard-v2-review 和 data-key 两个属性，拿属性分不出页签和浮窗（假设 H3、H4），
// form 按位置判：面根在 .b3-dialog 里面才是浮窗。
// 面根上挂着当前卡的源块 ID（data-flashcard-locate-block-id，flashcardLocate.ts）。出卡时先设这个属性、再发
// flashcard-review-card-shown（:1927、:1943）；翻页时先删后设（事实 C10，空档 4～17 毫秒）；收尾面上没有（:2048）。
// 这个属性不是新界面独有的：3.9.0 的老复习界面也往卡元素上写它（openCard.ts:201、:1007、:1024），所以列面一律
// 从 .card__v2-session 往上找，不从定位属性出发。
// 认面根除了设计稿写的「带宿主类或带定位属性」，多认一条「带 data-flashcard-v2-review」：嵌入会话的面根没有宿主类，
// 自己走到收尾面时定位属性又没了（:2048），只按前两条找，它会被当成「嵌在别的会话里、没有自己的面根」而列不出来。
// 复习属性是面根一直带着的（:1836），老界面不写它，多认这一条不影响 3.8 和老界面。
import type { EventBus } from "siyuan";
import { debugLog } from "./logUtils";
import {
    SY_FLASH_TRACKER_VERSION, getFlashMode, invalidateFlashMode, isEventBusAlive, isLegacyKernelConfirmed,
    onFlashModeChanged, peekFlashMode,
} from "./flashMode";
import {
    buildDocQuery, buildDueQuery, chunk, dedupeByBlock, queryCards, v2Call, type FlashCard, type FlashQuery,
} from "./flashApi";

export interface ReviewSurface {
    el: HTMLElement;            // 面根：带 data-flashcard-locate-block-id 的那层。页签、浮窗是 .card__v2-session-host；嵌入形态是另起的一层，没有宿主类
    session: HTMLElement;       // 面根里最外层的 .card__v2-session（会话根），每个面的观察器挂它身上
    host: HTMLElement | null;   // 从 el 往上（含自身）最近的 .card__v2-session-host；嵌入形态是外面那一层的宿主
    embedded: boolean;          // 嵌入形态 = true（el 自己没有 .card__v2-session-host 类）
    form: "tab" | "dialog";     // 按位置判：el 在 .b3-dialog 里面 = 浮窗，否则 = 页签
    tabID: string | null;       // 页签形态：面板元素的 data-id（.layout-tab-container 的直接子元素）
    blockID: string;            // 当前卡的源块 ID；收尾面、翻页的空档里是空串
    sessionID: string | null;   // 从事件 detail 记下来的；只重载插件不丢（跟踪器在 window 上），面上还没记到的时候才是 null
    visible: boolean;           // session 自己的盒子宽 > 0，并且 session 不在 .fn__none 里面
    editing: boolean;           // 卡面里开着内嵌编辑器
    complete: boolean;          // 收尾面
    gone: boolean;              // 这个面已经不在页面上了。只在回调参数里出现，提醒订阅方清场
}

/** 这个面的范围（给「复习界面里推迟只推迟这个范围」用）。面里在练的范围是什么，这里读出来的就是什么：
 *  新界面的会话范围全靠会话选项表达——卡包号、卡号清单、查询式（页签上在 model.data 里，浮窗在会话实体里），内核排卡照它们算
 *  （kernel/flashcard/session.go:188-246）。这里不替会话猜范围，照它的选项翻译 */
export type SurfaceScope =
    | { kind: "all" }
    | /** 页签数据里没带查询式的老数据，按 cardType + id 兜底。方向照官方 flashcardTabQuery（app/src/card/flashcardTab.ts:44-69）：
      *  doc 是「只本篇」（rootID 等于本篇），不含子孙文档 */
      { kind: "doc"; id: string }
    | { kind: "notebook"; id: string }
    | /** 卡号清单；另带了查询式的跟它取交集（内核排卡把 cardID in 和 query 并成 and，session.go:189-199） */
      { kind: "cardIDs"; ids: string[]; root?: FlashQuery }
    | /** 会话自带的查询式，原样用。只本篇的文档会话、含子孙文档的文档树会话、笔记本、自定义筛选都是这一种 */
      { kind: "query"; root: FlashQuery }
    | /** 卡包（内核叫复习集）的成员，一个或多个卡包取并集。会话选项里还带了卡号清单或查询式的，跟成员取交集——
      *  内核排卡也是这么算的（kernel/flashcard/session.go:196-246） */
      { kind: "reviewSet"; ids: string[]; cardIDs?: string[]; root?: FlashQuery }
    | { kind: "session"; sessionID: string }
    | { kind: "unknown" };     // 读不出来：调用方不推迟，提示「先翻一张卡再试」

const SESSION_SEL = ".card__v2-session";
const PREVIEW_CLASS = "card__v2-preview";
const HOST_CLASS = "card__v2-session-host";
const EDITING_CLASS = "card__v2-session--editing";
const COMPLETE_CLASS = "card__v2-session--complete";
const HIDDEN_CLASS = "fn__none";
const LOCATE_ATTR = "data-flashcard-locate-block-id";
/** 新复习面的面根都带它（flashcardV2Session.ts:1836，页签、浮窗、嵌入三种都设） */
const REVIEW_ATTR = "data-flashcard-v2-review";
const DIALOG_SEL = ".b3-dialog";
const TAB_CONTAINER_SEL = ".layout-tab-container";
const ACTIVE_WND_SEL = ".layout__wnd--active";

const CHANGE_EVENT = "sy-review-surface-change";
const DOM_EVENT = "sy-review-surface-dom";
const WIN_KEY = "__syReviewTracker";
const INVALIDATE_REASON = "复习面出现了";

/** 思源 3.9.0 复习界面的七个事件（flashcardV2Session.ts:915-918 逐个插件发到各自的 eventBus） */
const REVIEW_EVENTS = [
    "flashcard-review-session-started",
    "flashcard-review-card-shown",
    "flashcard-review-answer-revealed",
    "flashcard-review-rating-submitted",
    "flashcard-review-rating-completed",
    "flashcard-review-undone",
    "flashcard-review-session-ended",
] as const;

const GET_ENTITY_URL = "/api/flashcard/getEntity";
const GET_QUEUE_URL = "/api/flashcard/getSessionQueue";
const PREVIEW_SET_URL = "/api/flashcard/previewReviewSet";
/** 翻页那一瞬间定位属性先被删后设，读到空隔这么多毫秒再读一次（事实 C10；假设 H4 量到空档 4～17 毫秒） */
const REREAD_MS = 16;

// ==================== 认面（纯 DOM） ====================

function doc(): Document | null {
    return typeof document !== "undefined" ? document : null;
}

function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/** 这一层是不是面根：带宿主类，或者带定位属性，或者带复习属性 */
function isSurfaceRoot(node: Element): boolean {
    return node.classList.contains(HOST_CLASS) || node.hasAttribute(LOCATE_ATTR) || node.hasAttribute(REVIEW_ATTR);
}

/** 会话根的面根：往上（不含会话根自己）找第一个带宿主类、带定位属性或带复习属性的那层 */
function surfaceRootOf(session: HTMLElement): HTMLElement | null {
    for (let node = session.parentElement; node; node = node.parentElement) {
        if (isSurfaceRoot(node)) return node as HTMLElement;
    }
    return null;
}

/** 面根所在的面板：往上找 .layout-tab-container 的那个直接子元素（页签面板自己，data-id 就是页签号） */
function tabPanelOf(el: HTMLElement): HTMLElement | null {
    for (let node: Element | null = el; node; node = node.parentElement) {
        const parent = node.parentElement;
        if (!parent) return null;
        if (parent.matches(TAB_CONTAINER_SEL)) return node as HTMLElement;
    }
    return null;
}

/** 露没露着：会话根自己的盒子有宽度，并且它不在 .fn__none 里面（自己带 fn__none 也算藏着） */
function isShown(session: HTMLElement): boolean {
    if (session.closest(`.${HIDDEN_CLASS}`)) return false;
    return session.getBoundingClientRect().width > 0;
}

/** 面根、会话根都认出来了，拼一份快照。gone 只有跟踪器报「面没了」时才是 true */
function snapshot(el: HTMLElement, session: HTMLElement, gone = false): ReviewSurface {
    const inDialog = !!el.closest(DIALOG_SEL);
    const panel = inDialog ? null : tabPanelOf(el);
    return {
        el,
        session,
        host: el.closest(`.${HOST_CLASS}`),
        embedded: !el.classList.contains(HOST_CLASS),
        form: inDialog ? "dialog" : "tab",
        tabID: panel?.getAttribute("data-id") || null,
        blockID: el.getAttribute(LOCATE_ATTR) || "",
        sessionID: trackerStore().surfaces.get(session)?.sessionID ?? null,
        visible: !gone && isShown(session),
        editing: session.classList.contains(EDITING_CLASS),
        complete: session.classList.contains(COMPLETE_CLASS),
        gone,
    };
}

/** 认一个会话根的面。嵌在别的会话里、却没有自己的面根的（面根里最外层的会话根不是它）回 null */
function describe(session: HTMLElement): ReviewSurface | null {
    const el = surfaceRootOf(session);
    if (!el || el === session) return null;
    if (el.querySelector(SESSION_SEL) !== session) return null;
    return snapshot(el, session);
}

/** 页面上全部复习面（预览面不算）。顺手给没登记过的面挂上观察器（4.4 的第 5 条） */
export function listReviewSurfaces(): ReviewSurface[] {
    const d = doc();
    if (!d) return [];
    const ret: ReviewSurface[] = [];
    for (const session of d.querySelectorAll<HTMLElement>(SESSION_SEL)) {
        if (session.classList.contains(PREVIEW_CLASS)) continue;
        const surface = describe(session);
        if (surface) ret.push(surface);
    }
    trackAll();
    return ret;
}

/** 纯函数：几个面里挑用户正看着的那个。都可见时优先 hint 所在的，再优先浮窗，再优先处在 .layout__wnd--active 里的，
 *  最后取第一个。一个都不可见回 null。
 *  停在收尾面的（卡翻完了那一屏，会话根带 card__v2-session--complete）排在最后：它露着不等于用户正看着它——一个浮窗
 *  停在收尾面没关、旁边页签形态的面还在复习，跳过、删卡要落在页签那个面上（对表第 76 行：收尾浮窗没关，旁边页签里
 *  按 ⌥F9、⌘⇧9 全成了空操作）。hint 指着它的照 hint（用户明确指着它）。
 *  ⚠露着的面全是收尾面时照旧回其中优先级最高的那个（complete 为 true），不回 null：调用处是拿「面为空」当「页面上一个
 *  新界面的面都没有」才退回老代码的——cardUtils.ts 的 getDueCardsInReviewScope 面为空就走老语义的全库到期卡（⌘F9 在收尾面
 *  上一按，本来只推迟这个面的范围，回了 null 就全库遭殃）；pressSkip、showCardAnswer 面为空会退回老代码去全页找钮，
 *  可能点到藏在后台页签里的那个面。调用处自己看 complete：跳过回 false、当前卡回空。 */
export function pickActiveSurface(surfaces: ReviewSurface[], hint?: Element): ReviewSurface | null {
    const shown = (surfaces ?? []).filter(s => s && !s.gone && s.visible);
    if (!shown.length) return null;
    if (hint) {
        const hit = shown.find(s => s.el.contains(hint));
        if (hit) return hit;
    }
    // 收尾面排最后：还有没收尾的面可挑就不挑它；全是收尾面才在它们里头挑
    const reviewing = shown.filter(s => !s.complete);
    const pool = reviewing.length ? reviewing : shown;
    return pool.find(s => s.form === "dialog")
        ?? pool.find(s => !!s.el.closest(ACTIVE_WND_SEL))
        ?? pool[0];
}

/** 用户正看着的那个复习面；没有（不在复习界面里，或者复习面都藏着）回 null */
export function activeReviewSurface(hint?: Element): ReviewSurface | null {
    return pickActiveSurface(listReviewSurfaces(), hint);
}

/** 从任意元素往上找最近的 .card__v2-session，再认它的面根。嵌入会话里的元素答嵌入那个面；预览面不算 */
export function surfaceOf(el: Element | null): ReviewSurface | null {
    if (!el || typeof el.closest !== "function") return null;
    const session = el.closest<HTMLElement>(SESSION_SEL);
    if (!session || session.classList.contains(PREVIEW_CLASS)) return null;
    return describe(session);
}

/** 在不在新复习界面这种东西里（复习面本身，或者卡面里开的内嵌编辑器）。给守卫用 */
export function isReviewV2UI(el?: Element | null): boolean {
    if (!el || typeof el.closest !== "function") return false;
    return !!el.closest(`${SESSION_SEL}, [data-flashcard-inline-editor]`);
}

/** 这个面现在是不是开着内嵌编辑器：现读会话根带不带 card__v2-session--editing 类（快照上的 editing 是拍那一下的，
 *  等它收掉的时候要现读）。开内嵌编辑器时内核把卡面、面头设成 inert，排期钮、显示答案钮都点不动
 *  （app/src/card/flashcardV2InlineEditor.ts:92-101 的 setEditing）；退出编辑的钮是
 *  [data-flashcard-inline-actions] 里的 button[data-type="resume-review"]（同文件 :86，文案 languages.continueReview1「继续复习」），
 *  点了它内核先保存、保存成了才去掉这个类并恢复复习（同文件 :122-159）。 */
export function isReviewSurfaceEditing(surface: Pick<ReviewSurface, "session">): boolean {
    return !!surface?.session?.classList?.contains(EDITING_CLASS);
}

/** 开着的浮窗形态复习面里最高的那个对话框层级；一个都没开回 0。给要盖在浮窗复习面上的东西用（浮窗形态的复习面开着时
 *  渐进的浮条被它整个盖住、按钮点不到）。浮窗复习面是思源的一个对话框，层级是开它的时候 ++window.siyuan.zIndex 给的
 *  （app/src/dialog/index.ts:112，写在 .b3-dialog 的行内样式上），一次比一次大、不能写死，所以每次面一变重读。
 *  纯函数，面从参数进（listReviewSurfaces 的结果）：只算露着的浮窗形态（面根在 .b3-dialog 里面的才是，form 就是这么判的），
 *  页签形态、藏着的、已经没了的不算。 */
export function reviewDialogTopZ(surfaces: ReviewSurface[]): number {
    let top = 0;
    for (const s of surfaces ?? []) {
        if (!s || s.gone || !s.visible) continue;
        const dialog = s.el?.closest?.(DIALOG_SEL) as HTMLElement | null;
        if (!dialog) continue;
        // 先读行内的；没写在行内（主题样式之类给的）再问浏览器算出来的是多少
        const inline = parseInt(dialog.style?.zIndex || "", 10);
        const z = Number.isFinite(inline) ? inline : parseInt(getComputedStyle(dialog).zIndex, 10);
        if (Number.isFinite(z) && z > top) top = z;
    }
    return top;
}

// ==================== 卡面里盯一个盒子的大小 ====================
// 给卡面上的自绘块量「溢没溢出」用（阅读点卡、批注卡、批注讨论区的「展开全文」钮）。面是在摘录放得下的宽度画的，
// 之后用「摆放」菜单把会话搬到页签右侧、或者只把窗口缩小，摘录被截断，可渲染器只在画的那一下量过一次，钮就不出来，
// 翻走再翻回才出（对表第 46、47、48 行）。所以盒子宽高一变就再量一次。
// 升级前的复习界面宽度不会中途变，普通文档里的自绘块也不靠它：box 不在新复习面里就什么都不盯。

/** 还盯着的盒子：观察器 → 盒子。跟踪器每整理完一轮变动清扫一次：盒子不在页面上的就断开 */
const watchedBoxes = new Map<ResizeObserver, HTMLElement>();

function sweepWatchedBoxes(): void {
    for (const [observer, box] of [...watchedBoxes]) {
        if (!box.isConnected) {
            observer.disconnect();
            watchedBoxes.delete(observer);
        }
    }
}

/** 盯卡面里一个盒子的大小，一变就叫 onResize（渲染器在里面重量溢没溢出）。返回的函数手动断开。
 *  什么都不盯的时候回空函数：没有 ResizeObserver、box 不在新复习面里（3.8 的页面、普通文档里的自绘块、预览面）——
 *  所以要在卡面挂到页面上以后再调（盒子不在页面上就认不出它在不在面里）。
 *  什么时候自己断开，不留空转的监听——盒子从页面上没了就断（翻页、关复习面、内核重绘卡面换了内容盒）。靠两手：
 *  ① 有的浏览器在元素离开页面那一下会报一次 0×0，回调里看到盒子不在页面上就断开、不叫 onResize；
 *  ② 跟踪器每整理完一轮变动（flush 的末尾）清扫一遍：面里的节点增删、面整个被拿掉，每面观察器、全局观察器都收得到，
 *  都会走到 flush，在那里把表里不在页面上的都断掉。不另订总线上的信号（同一条总线上每种监听还是只有装卡面通道的那一份）。
 *  表是模块级的，两个插件各一份，互不相干。 */
export function watchReviewBox(box: HTMLElement, onResize: () => void): () => void {
    if (!box || typeof box.addEventListener !== "function" || typeof ResizeObserver !== "function") return () => { };
    if (!surfaceOf(box)) return () => { };
    const observer = new ResizeObserver(() => {
        if (!box.isConnected) {
            observer.disconnect();
            watchedBoxes.delete(observer);
            return;
        }
        try {
            onResize();
        } catch (error) {
            // 回调是浏览器在排版以后调的：量溢出出错不能冒出去，断开这个盒子就算了
            debugLog("reviewSurface", `卡面盒子变大小以后重量溢出出错: ${error}`, "reviewsurface");
            observer.disconnect();
            watchedBoxes.delete(observer);
        }
    });
    watchedBoxes.set(observer, box);
    observer.observe(box);
    return () => {
        observer.disconnect();
        watchedBoxes.delete(observer);
    };
}

/** 只给测试用：还盯着的盒子数（看监听有没有断干净） */
export function __watchedReviewBoxCountForTest(): number {
    return watchedBoxes.size;
}

/** 新界面上「当前哪张卡」的那两步（getIDFromCard 的 ②③）。② 面根上的定位属性；③ 落空时面里的文档卡标记，
 *  再落空取面包屑第一个。读到空隔 16 毫秒重读一次（翻页那一瞬间属性先被删后设）。都空回空串。
 *  面包屑第一个对普通段落卡答的是它所在文档的 ID（假设 H4 的对照读数），所以 ③ 里两个来源的顺序别调换。
 *  收尾面直接回空、也不等：它没有当前卡，可面包屑里还留着上一张卡的路径——内核收尾时只是给面包屑加了 fn__none、
 *  没清里面的项（flashcardV2Session.ts:2062），照 ③ 走会把上一张卡所在文档的号当成当前卡。
 *  没有露着的复习面（3.8 的页面、不在复习界面里）也直接回空、不等。 */
export async function currentCardBlockID(): Promise<string> {
    const read = (surface: ReviewSurface): string => {
        if (surface.blockID) return surface.blockID;
        const ref = surface.session.querySelector('[data-flashcard-reference][data-flashcard-block-card="true"]');
        const refID = ref?.getAttribute("data-flashcard-reference") || "";
        if (refID) return refID;
        return surface.session.querySelector("[data-flashcard-path] button[data-id]")?.getAttribute("data-id") || "";
    };
    const surface = activeReviewSurface();
    if (!surface || surface.complete) return "";
    const first = read(surface);
    if (first) return first;
    await delay(REREAD_MS);
    const again = activeReviewSurface();
    return again && !again.complete ? read(again) : "";
}

// ==================== 这个面的范围 ====================

function cleanIDs(list: unknown): string[] {
    const src = Array.isArray(list) ? list : [];
    return [...new Set(src.filter((id): id is string => typeof id === "string" && id !== ""))];
}

/** 页签号 → 页签对象上的 model（window.siyuan.layout.centerLayout 的树里 id 对得上的那个） */
function findCardTabModel(tabID: string): any {
    const layout = (globalThis as any).window?.siyuan?.layout?.centerLayout;
    if (!layout || typeof layout !== "object") return null;
    const stack = [layout];
    const seen = new Set<unknown>();
    while (stack.length) {
        const item = stack.pop();
        if (!item || typeof item !== "object" || seen.has(item)) continue;
        seen.add(item);
        if (item.id === tabID) return item.model ?? null;
        if (Array.isArray(item.children)) stack.push(...item.children);
    }
    return null;
}

/** 一串卡包号：去空、去重。单个卡包是字符串，多选几个是数组，几种形状一起认 */
function cleanReviewSetIDs(...lists: unknown[]): string[] {
    const out: string[] = [];
    for (const list of lists) {
        const src = Array.isArray(list) ? list : typeof list === "string" ? [list] : [];
        for (const id of src) {
            if (typeof id === "string" && id !== "" && !out.includes(id)) out.push(id);
        }
    }
    return out;
}

/** 会话选项里的卡号清单、查询式（页签上叫 query，会话实体上叫 queryAST）。有哪个带哪个 */
function narrowOf(options: any): { cardIDs?: string[]; root?: FlashQuery } {
    const cardIDs = cleanIDs(options?.cardIDs);
    const root = options?.query?.root ?? options?.queryAST?.root;
    return {
        ...(cardIDs.length ? { cardIDs } : {}),
        ...(root && typeof root === "object" ? { root } : {}),
    };
}

/** 「卡号清单 + 另带的查询式」拼成范围。内核排卡把 cardID in 和 query 并成 and（kernel/flashcard/session.go:189-199）。
 *  调用前已经确认清单非空 */
function cardIDsScope(narrow: { cardIDs?: string[]; root?: FlashQuery }): SurfaceScope {
    return { kind: "cardIDs", ids: narrow.cardIDs ?? [], ...(narrow.root ? { root: narrow.root } : {}) };
}

/** 复习页签的 model.data → 范围。真页面上它有三种来路：
 *  ① 官方界面开的（app/src/card/openFlashcardReviewTab.ts:88-116 → flashcardOpenMode.ts:11-19）：cardType 一律是 "all"、id 是空串，
 *     范围全在页签数据里——全库的只有 review.reviewMode；只本篇、文档树、笔记本、自定义筛选的是 review.query；选了卡包的是 reviewSetID
 *  ② 插件经 openTab({card}) 开的（app/src/plugin/API.ts:180-200）：cardType 是传进来的 type，review.query 由 flashcardTabQuery 造——
 *     doc 就是「rootID 等于本篇」（只本篇）；另传了卡号清单的，cardIDs 和 query 一起带
 *  ③ 布局里存的老数据（app/src/card/newCardTab.ts:67）：先过 normalizeFlashcardTabData，没有 review 的补上 flashcardTabQuery 的结果
 *  所以先看 review：查询式是会话自己的范围，原样用。不看见 cardType 是 doc 就自己造一个「含子孙文档」的——新界面里「只本篇」
 *  （flashcardV2Query.ts:17-25）和「含子孙文档的文档树」（:27-36，入口 flashcardV2.ts:4480-4497，界面上叫「复习当前文档及子文档的闪卡」）
 *  是两种会话，靠 cardType、id 分不开 */
function scopeOfTabModel(model: any): SurfaceScope | null {
    if (!model || model.type !== "siyuan-card") return null;
    const data = model.data;
    if (!data || typeof data !== "object") return null;
    const review = data.review && typeof data.review === "object" ? data.review : {};
    // 选了卡包开的会话（官方入口点某个卡包是 data.reviewSetID，多选几个是 review.reviewSetIDs，app/src/card/flashcardOpenMode.ts:11-19、
    // flashcardV2.ts:4783-4787）：范围是卡包成员，内核排卡也是按它过滤的。必须排在最前面认——官方给这种页签写的 cardType 是 "all"，
    // 不先认会被读成全库，在卡包的会话里按 ⌘F9 推迟的就是全库到期的卡
    const setIDs = cleanReviewSetIDs(data.reviewSetID, review.reviewSetIDs);
    if (setIDs.length) return { kind: "reviewSet", ids: setIDs, ...narrowOf(review) };
    const narrow = narrowOf(review);
    // 带卡号清单开的会话最窄（番茄按优先级排队就是这么开的）。另带了查询式的跟它取交集——内核排卡把 cardID in 和 query 并成 and
    // （kernel/flashcard/session.go:189-199）；真页面上「按文档开、又带卡号清单」的页签就是两个一起带
    if (narrow.cardIDs?.length) return cardIDsScope(narrow);
    // 只有查询式：这就是会话自己的范围
    if (narrow.root) return { kind: "query", root: narrow.root };
    // 查询式、清单都没有：按 cardType + id 兜底，方向照官方 flashcardTabQuery（app/src/card/flashcardTab.ts:58-69）——doc 是只本篇
    if (data.cardType === "doc" && data.id) return { kind: "doc", id: data.id };
    if (data.cardType === "notebook" && data.id) return { kind: "notebook", id: data.id };
    if (data.cardType === "all") return { kind: "all" };
    return null;
}

/** 会话实体 payload（kernel/flashcard/domain.go:347-369 的 StudySession）→ 范围。会话实体上没有 cardType、id，范围只有卡包号、
 *  卡号清单、查询式（queryAST）这三样；三样都没有就是全库 */
function scopeOfSessionPayload(payload: any): SurfaceScope | null {
    if (!payload || typeof payload !== "object") return null;
    // 带卡包号的会话：范围是卡包成员，排在最前面认（道理同页签）
    const setIDs = cleanReviewSetIDs(payload.reviewSetID, payload.reviewSetIDs);
    if (setIDs.length) return { kind: "reviewSet", ids: setIDs, ...narrowOf(payload) };
    const narrow = narrowOf(payload);
    if (narrow.cardIDs?.length) return cardIDsScope(narrow);
    if (narrow.root) return { kind: "query", root: narrow.root };
    return { kind: "all" };
}

/** 读这个面的范围（01 的 4.5）。只能在 withV2 的新路里调：第二、三步发请求，经 flashApi，模式不对会抛错。
 *  页签形态读页签 model（不发请求，插件刚重载也读得到）；浮窗形态、或者页签里读不到，有会话号就读会话实体
 *  （查询型会话带 queryAST，卡号型带 cardIDs，卡包型带 reviewSetID，实验 p4）；有会话号但会话实体读不到，只推迟本轮剩下的；
 *  会话号是 null（面上还没记到会话号；跟踪器在 window 上，只重载插件不丢）读不出来，回 unknown——调用方不推迟、提示「先翻一张卡再试」。
 *  嵌入形态的面不读页签：它开在页签里时 form 还是 tab、tabID 是外面那个页签的号，页签 model 里记的是外层会话的范围
 *  （比如「全部」），不是这个嵌入会话自己的（收尾面点「再练薄弱卡片」出来的会话只带几张卡的卡号）。有会话号读会话实体，没有回 unknown */
export async function readSurfaceScope(surface: ReviewSurface): Promise<SurfaceScope> {
    if (!surface.embedded && surface.form === "tab" && surface.tabID) {
        const scope = scopeOfTabModel(findCardTabModel(surface.tabID));
        if (scope) return scope;
    }
    if (surface.sessionID) {
        const resp = await v2Call(GET_ENTITY_URL, { entityType: "studySession", entityID: surface.sessionID });
        const revision = resp.data?.revision;
        const payload = resp.code === 0 && resp.data?.found !== false && revision && !revision.deleted ? revision.payload : null;
        const scope = scopeOfSessionPayload(payload);
        if (scope) return scope;
        return { kind: "session", sessionID: surface.sessionID };
    }
    return { kind: "unknown" };
}

/** 「到期」和「没标稍后编辑」两个条件，前面有范围条件就并成 and */
function dueQuery(range: FlashQuery | null, now: number): FlashQuery {
    const due = buildDueQuery(now);
    return range ? { operator: "and", children: [range, ...(due.children ?? [])] } : due;
}

/** 一次 queryCards 查「范围 + 到期 + 没标稍后编辑」。不带三开关（这些卡今天本来也出不来） */
async function queryDue(range: FlashQuery | null): Promise<FlashCard[]> {
    return (await queryCards(dueQuery(range, Date.now()))).cards;
}

/** 按卡号查「清单 + 到期 + 没标稍后编辑」，另带查询式的跟清单取交集（内核排卡也是并成 and，kernel/flashcard/session.go:189-199） */
async function queryDueByCardIDs(cardIDs: string[], root?: FlashQuery): Promise<FlashCard[]> {
    // 空数组不发请求
    if (!cardIDs.length) return [];
    const ret: FlashCard[] = [];
    for (const part of chunk(cardIDs)) {
        const picked: FlashQuery = root
            ? { operator: "and", children: [{ operator: "predicate", field: "cardID", comparator: "in", value: part }, root] }
            : { operator: "predicate", field: "cardID", comparator: "in", value: part };
        ret.push(...(await queryDue(picked)));
    }
    return ret;
}

/** 一个卡包的成员里，符合查询式的卡的卡号。卡包成员 = 卡包自带查询式命中的 ∪ 手动纳入的 − 手动排除的
 *  （kernel/flashcard/query_sql.go:598-652），previewReviewSet 先按卡包算成员、再套查询式，不传 limit 回全部（fc390 实测）。
 *  ⚠只拿卡号、不拿卡：带 returnCards 它也会回 cards，可那些卡不带 sourceBlockID（fc390 实测 27 张 0 张带；同一批卡用
 *  queryCards 查 29 张全带），出口的按块去重会把块号为空的卡全丢掉。所以卡详情另外按卡号去 queryCards 取。
 *  ⚠别改成「翻成员关系表（listEntities reviewSetMembership）取卡号」：表里只有手动纳入、手动排除那两种关系，带查询式的
 *  卡包命中的卡不在表里（fc390 实测：一个带查询式的卡包，成员表 0 条，预览回 8 条）。
 *  选项不带三开关，跟内核排卡取成员用的是同一套口径（session.go:183-187、:231）；排卡那边多排掉的「标了稍后编辑」由查询式里
 *  的条件排掉（query_sql.go:294-295）。空卡包的 cardIDs 是 null */
async function dueCardIDsOfReviewSet(reviewSetID: string, query: FlashQuery, now: number): Promise<string[]> {
    const resp = await v2Call(PREVIEW_SET_URL, { reviewSetID, query: { version: 1, root: query }, options: { now } });
    if (resp.code !== 0) throw new Error(`${PREVIEW_SET_URL} 回 code=${resp.code}${resp.msg ? `：${resp.msg}` : ""}`);
    return cleanIDs(resp.data?.cardIDs);
}

/** 只推迟本轮剩下的：队列里状态还是 queued 的卡。别假设会话里的卡都是 queued——取队列时内核会按那一刻的额度再筛一遍，
 *  超出的标成 skipped（假设 H6） */
async function queuedDueCards(sessionID: string): Promise<FlashCard[]> {
    const resp = await v2Call(GET_QUEUE_URL, { sessionID });
    if (resp.code !== 0) throw new Error(`${GET_QUEUE_URL} 回 code=${resp.code}${resp.msg ? `：${resp.msg}` : ""}`);
    const cards: any[] = Array.isArray(resp.data?.cards) ? resp.data.cards : [];
    return queryDueByCardIDs(cleanIDs(cards.filter(c => c?.sessionCard?.status === "queued").map(c => c?.card?.id)));
}

/** 这个面的范围里到期的卡（范围 + 到期 + 没标稍后编辑，三个条件的 and），一块多张卡只算一块。只能在 withV2 的新路里调。
 *  读不到范围回空数组、不发请求。known 是调用方手里已经读到的范围（cardUtils 读过一次、判过是不是 unknown），给了就不重读 */
export async function dueCardsInSurfaceScope(surface: ReviewSurface, known?: SurfaceScope): Promise<FlashCard[]> {
    const scope = known ?? await readSurfaceScope(surface);
    // 一块多张卡只留一张，对齐老界面按作用域取卡的 getRestCards：确认框上的数、分散推迟占的位置都按块算
    return dedupeByBlock(await cardsInScope(surface, scope));
}

async function cardsInScope(surface: ReviewSurface, scope: SurfaceScope): Promise<FlashCard[]> {
    switch (scope.kind) {
        case "all":
            return queryDue(null);
        case "doc":
            // 只本篇，跟官方给「没带查询式的 doc 页签」补的查询式一个样（flashcardTabQuery → rootID 等于本篇）。
            // 含子孙文档的是另一种会话（「复习当前文档及子文档的闪卡」），它自带查询式，走下面 case "query"
            return queryDue(buildDocQuery(scope.id, false));
        case "notebook":
            return queryDue({ operator: "predicate", field: "notebookID", comparator: "in", value: [scope.id] });
        case "query":
            // 会话自己的查询式原样用：面里在练什么，推迟的就是什么
            return queryDue(scope.root);
        case "cardIDs":
            return queryDueByCardIDs(scope.ids, scope.root);
        case "reviewSet": {
            const now = Date.now();
            const query = dueQuery(scope.root ?? null, now);
            let cardIDs: string[];
            try {
                const wanted = new Set<string>();
                // 多个卡包逐个问、取并集，同一张卡只算一次（官方前端对多卡包也是逐个问，app/src/card/flashcardV2ReinforceScope.ts:27-37）
                for (const id of scope.ids) {
                    for (const c of await dueCardIDsOfReviewSet(id, query, now)) wanted.add(c);
                }
                // 会话选项里另带了卡号清单：再跟它取交集（不并进查询式——in 查询内核有上限，清单长了得拆批发）
                const narrowed = scope.cardIDs?.length ? new Set(scope.cardIDs) : null;
                cardIDs = narrowed ? [...wanted].filter(c => narrowed.has(c)) : [...wanted];
            } catch (error) {
                // 取不到成员（卡包被删了、传不出去）：有会话号就退到「只推迟本轮剩下的」——队列是内核按这个卡包排的，不会越出范围；
                // 没有会话号就把错抛出去，由调用处提示「推迟闪卡失败请重试」。哪种都不退成全库
                debugLog("reviewSurface", `取卡包 ${scope.ids.join("、")} 里到期的卡出错: ${error}`, "reviewsurface");
                if (!surface.sessionID) throw error;
                return queuedDueCards(surface.sessionID);
            }
            // 卡号是空的（空卡包、或者成员里没有到期的）就不发查询
            return queryDueByCardIDs(cardIDs);
        }
        case "session":
            return queuedDueCards(scope.sessionID);
        default:
            return [];
    }
}

// ==================== 跟踪器：面一变，通知谁 ====================
// 挂在 window 上，两个插件共用（各打各的包，模块级变量每个包一份）。同样顶层不碰 window，第一次调函数才去取。

interface SurfaceRecord {
    el: HTMLElement;
    parent: Node | null;            // 面根的父节点（挂载位置）
    panel: HTMLElement | null;      // 页签形态的面所在的面板；浮窗、嵌入在浮窗里的是 null
    sig: string | null;             // 这个面的签名；刚登记、还没算过是 null
    sessionID: string | null;       // 从事件 detail 记下来的
    gone: boolean;                  // 已经从页面上消失、还没报出去
    observer: MutationObserver | null;
    panelObserver: MutationObserver | null;
}

interface SurfaceTracker {
    version: number;
    globalObserver: MutationObserver | null;
    surfaces: Map<HTMLElement, SurfaceRecord>;
    buses: Set<EventBus>;
    callbacks: Map<EventBus, Set<(changed: ReviewSurface[]) => void>>;       // 订「面变了」的
    domCallbacks: Map<EventBus, Set<(changed: ReviewSurface[]) => void>>;    // 订「面里的内容动了」的
    modeUnsubs: Map<EventBus, () => void>;    // 每条总线订「模式变化」拿到的退订函数
    /** 下面五个是「这一轮」的中间状态。番茄、渐进各打各的包，模块级变量每个包一份；它们必须跟着 window 上这一份走——
     *  分开放的后果：两份给同一个父节点编的号不一样，签名里「面根的父节点」被两份轮流改写，页面没动也每轮各报一次「面变了」
     *  （审读探针 5：两份实例每轮各报 1 次，只有一份时是 0 次） */
    pending: Set<HTMLElement>;                // 这一轮变过的面（会话根），下一个 requestAnimationFrame 统一发
    pendingSessionID: string;                 // 最近一个带会话号的事件带来的会话号，这一轮发完就清
    flushQueued: boolean;                     // 已经排了帧
    nodeIDs: WeakMap<Node, number>;           // 父节点的编号：签名里要写「挂载位置」，节点本身没法写进字符串
    nodeSeq: number;
}

type SurfaceCallback = (changed: ReviewSurface[]) => void;

/** 没有 window 时（契约测试跑在 node 里）用的模块级兜底 */
let fallbackTracker: SurfaceTracker | null = null;

function newTracker(): SurfaceTracker {
    return {
        version: SY_FLASH_TRACKER_VERSION,
        globalObserver: null,
        surfaces: new Map(),
        buses: new Set(),
        callbacks: new Map(),
        domCallbacks: new Map(),
        modeUnsubs: new Map(),
        pending: new Set(),
        pendingSessionID: "",
        flushQueued: false,
        nodeIDs: new WeakMap(),
        nodeSeq: 0,
    };
}

function windowHolder(): Record<string, unknown> | null {
    const win = (globalThis as { window?: unknown }).window;
    return win && typeof win === "object" ? win as Record<string, unknown> : null;
}

/** window 上那份版本号一样、可缺字段（两个插件发版不同步：谁改了跟踪器的结构又没升版本号，先装的那个建出来的就缺）：
 *  缺的补上默认值，别让后加载的插件一上来就在空值上抛。写法照 flashMode.ts 的 store() */
function fillTrackerFields(t: SurfaceTracker): SurfaceTracker {
    if (!(t.surfaces instanceof Map)) t.surfaces = new Map();
    if (!(t.buses instanceof Set)) t.buses = new Set();
    if (!(t.callbacks instanceof Map)) t.callbacks = new Map();
    if (!(t.domCallbacks instanceof Map)) t.domCallbacks = new Map();
    if (!(t.modeUnsubs instanceof Map)) t.modeUnsubs = new Map();
    if (!(t.pending instanceof Set)) t.pending = new Set();
    if (!(t.nodeIDs instanceof WeakMap)) t.nodeIDs = new WeakMap();
    if (typeof t.pendingSessionID !== "string") t.pendingSessionID = "";
    if (t.flushQueued !== true) t.flushQueued = false;
    if (!Number.isFinite(t.nodeSeq)) t.nodeSeq = 0;
    // 观察器只剩个坏壳子（没有 disconnect 可调）就当没有，syncGlobalObserver 会重挂
    if (t.globalObserver != null && typeof t.globalObserver.disconnect !== "function") t.globalObserver = null;
    return t;
}

/** 取 window 上那份跟踪器。两个插件谁先用谁建；版本号跟自己的不一样就按新代码重建（见 rebuildTracker）；
 *  版本号一样但缺字段的补上（见 fillTrackerFields） */
function trackerStore(): SurfaceTracker {
    const holder = windowHolder();
    let t = (holder ? holder[WIN_KEY] : fallbackTracker) as SurfaceTracker | undefined;
    if (!t || typeof t !== "object") {
        t = newTracker();
        putTracker(t);
        return t;
    }
    if (t.version !== SY_FLASH_TRACKER_VERSION) {
        t = rebuildTracker(t);
        putTracker(t);
    }
    return fillTrackerFields(t);
}

function putTracker(t: SurfaceTracker): void {
    const holder = windowHolder();
    if (holder) holder[WIN_KEY] = t;
    else fallbackTracker = t;
}

/** 新代码发现 window 上那份是别的版本建的。顺序定死：①旧的全局观察器、各个面上的观察器、页签面板观察器都断掉；
 *  ②把 modeUnsubs 里的退订函数挨个调掉（那是旧代码的回调，挂在还活着的总线上，不摘掉的话模式一变它还醒过来碰新结构）；
 *  ③按新代码重挂观察器（页签面板观察器也在这一步重挂），对 buses 里每条总线用新代码重订一次模式变化。
 *  buses、callbacks、domCallbacks 和各个面记下的 sessionID 原样保留——那里面挂着另一个插件的回调，它没重载、总线还活着。 */
function rebuildTracker(old: SurfaceTracker): SurfaceTracker {
    const t = newTracker();
    t.buses = old.buses instanceof Set ? old.buses : new Set();
    t.callbacks = old.callbacks instanceof Map ? old.callbacks : new Map();
    t.domCallbacks = old.domCallbacks instanceof Map ? old.domCallbacks : new Map();
    const oldUnsubs = old.modeUnsubs instanceof Map ? old.modeUnsubs : new Map();
    const oldSurfaces = old.surfaces instanceof Map ? old.surfaces : new Map();

    debugLog("reviewSurface", `跟踪器换版本：window 上那份是 ${old.version}，按 ${SY_FLASH_TRACKER_VERSION} 重建`, "reviewsurface");
    // ①
    try { old.globalObserver?.disconnect(); } catch { /* 旧观察器已经坏了就由它去 */ }
    for (const record of oldSurfaces.values()) {
        try { record?.observer?.disconnect(); record?.panelObserver?.disconnect(); } catch { /* 同上 */ }
    }
    // ②
    for (const unsub of oldUnsubs.values()) {
        try { unsub?.(); } catch (error) { debugLog("reviewSurface", `退订旧的模式变化监听出错: ${error}`, "reviewsurface"); }
    }
    // ③ 观察器
    putTracker(t);
    syncGlobalObserver();
    for (const [session, record] of oldSurfaces) {
        if (!session || !isInDocument(session)) continue;
        const fresh = registerSurface(t, session);
        if (fresh && record) fresh.sessionID = record.sessionID ?? null;
    }
    // ③ 模式变化
    for (const bus of [...t.buses]) {
        try {
            t.modeUnsubs.set(bus, onFlashModeChanged(bus, syncGlobalObserver));
        } catch (error) {
            debugLog("reviewSurface", `重订模式变化监听出错: ${error}`, "reviewsurface");
        }
    }
    return t;
}

function isInDocument(node: Node): boolean {
    const d = doc();
    return !!d && d.contains(node);
}

/** 每个面的签名，五项：定位属性的值 + 会话根的 class + 评分钮组可不可见 + 面根的父节点（挂载位置）+ 面露没露着。
 *  任何一项变了都叫「面变了」。父节点的编号表取自 window 上那份跟踪器（两份模块实例必须编出同一个号，见 SurfaceTracker） */
const SIG_SEP = "\u0000";
function signatureOf(t: SurfaceTracker, el: HTMLElement, session: HTMLElement): string {
    const ratingsShown = !!session.querySelector('[data-flashcard-action="ratings"]:not(.fn__none)');
    let parentKey = 0;
    const parent = el.parentNode;
    if (parent) {
        let id = t.nodeIDs.get(parent);
        if (!id) {
            id = ++t.nodeSeq;
            t.nodeIDs.set(parent, id);
        }
        parentKey = id;
    }
    return [el.getAttribute(LOCATE_ATTR) || "", session.className, ratingsShown ? "1" : "0", String(parentKey), isShown(session) ? "1" : "0"].join(SIG_SEP);
}

function locateOfSig(sig: string): string {
    const end = sig.indexOf(SIG_SEP);
    return end < 0 ? sig : sig.slice(0, end);
}

/** 每面观察器的配置写死：subtree 和「子树里任何元素的 class」都不能省——翻面那一下会话根自己的 class 不变、
 *  子树也没有增删节点，变的只是子树里别的元素的 class（假设 H3：宽配置四次都收到，窄配置四次都是 0 条） */
const SESSION_OBSERVE: MutationObserverInit = { attributes: true, attributeFilter: ["class"], childList: true, subtree: true };
const ROOT_OBSERVE: MutationObserverInit = { attributes: true, attributeFilter: [LOCATE_ATTR] };

/** 面根所在的面板上挂一条观察器，只看面板自己的 class、不带 subtree（很便宜）：页签面板的 fn__none 是在面的外面改的
 *  （后台开的页签一进来面板就带着它；切页签只改面板的 class），每面观察器看不到。面板 class 一变，挂在这个面板上的
 *  各个面重算签名，visible 变了走「面变了」。 */
function watchPanel(t: SurfaceTracker, record: SurfaceRecord): MutationObserver | null {
    record.panel = record.el.closest(DIALOG_SEL) ? null : tabPanelOf(record.el);
    const panel = record.panel;
    if (!panel || typeof MutationObserver !== "function") return null;
    const observer = new MutationObserver(() => {
        for (const [session, rec] of [...t.surfaces]) {
            if (rec.panel === panel) markDirty(session);
        }
    });
    observer.observe(panel, { attributes: true, attributeFilter: ["class"] });
    return observer;
}

/** 登记一个面：挂每面观察器和页签面板观察器，报一声「面变了」 */
function registerSurface(t: SurfaceTracker, session: HTMLElement): SurfaceRecord | null {
    const el = surfaceRootOf(session);
    if (!el || el.querySelector(SESSION_SEL) !== session) return null;
    const record: SurfaceRecord = {
        el, parent: el.parentNode, panel: null, sig: null, sessionID: null, gone: false, observer: null, panelObserver: null,
    };
    if (typeof MutationObserver === "function") {
        record.observer = new MutationObserver(() => markDirty(session));
        record.observer.observe(session, SESSION_OBSERVE);
        // 面根不是会话根自己时，再盯面根上的定位属性
        if (el !== session) record.observer.observe(el, ROOT_OBSERVE);
    }
    record.panelObserver = watchPanel(t, record);
    t.surfaces.set(session, record);
    // 1.4：页面上出现复习面而缓存不是 v2-active，立刻作废重探（用户中途迁移完，思源把复习界面换成了新的）
    if (peekFlashMode() !== "v2-active") invalidateFlashMode(INVALIDATE_REASON);
    markDirty(session);
    return record;
}

/** 给页面上还没登记的复习面挂观察器；顺手排一次清点（回调发出之前把已经不在页面上、还没报过的面报出去） */
function trackAll(): void {
    const d = doc();
    if (!d) return;
    const t = trackerStore();
    for (const session of d.querySelectorAll<HTMLElement>(SESSION_SEL)) {
        if (session.classList.contains(PREVIEW_CLASS) || t.surfaces.has(session)) continue;
        registerSurface(t, session);
    }
    queueFlush();
}

function markDirty(session: HTMLElement): void {
    trackerStore().pending.add(session);
    queueFlush();
}

function queueFlush(): void {
    const t = trackerStore();
    if (t.flushQueued) return;
    t.flushQueued = true;
    // 收齐同一轮的变动，下一帧统一发。flush 里重新取跟踪器：这一帧可能是别的模块实例排的，window 上那份换了也得发新的
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => flush());
    else if (typeof setTimeout === "function") setTimeout(() => flush(), 0);
    else Promise.resolve().then(() => flush());
}

/** 死总线清掉：思源销毁总线以后在它上面 on、emit 都是空操作，留着无害，只是每次重载多一条 */
function pruneDeadBuses(t: SurfaceTracker): void {
    for (const bus of [...t.buses]) {
        if (isEventBusAlive(bus)) continue;
        const unsub = t.modeUnsubs.get(bus);
        t.buses.delete(bus);
        t.callbacks.delete(bus);
        t.domCallbacks.delete(bus);
        t.modeUnsubs.delete(bus);
        try { unsub?.(); } catch (error) { debugLog("reviewSurface", `退订已销毁总线的模式变化监听出错: ${error}`, "reviewsurface"); }
    }
}

/** 把这一轮的变动发出去：签名变了的、新冒出来的、报 gone 的走「面变了」；面里动了可签名没变的走「面里的内容动了」 */
function flush(): void {
    const t = trackerStore();
    t.flushQueued = false;
    try {
        pruneDeadBuses(t);
        // 回调发出之前清一遍登记表：已经不在页面上、还没报过的面标成 gone 一起报（兜住全局观察器没认出来的那种拿法）
        for (const [session, record] of t.surfaces) {
            if (!record.gone && !isInDocument(session)) {
                record.gone = true;
                t.pending.add(session);
            }
        }

        // 第一遍：重算签名
        const touched: Array<{ session: HTMLElement; record: SurfaceRecord; changed: boolean; fresh: boolean }> = [];
        for (const session of t.pending) {
            const record = t.surfaces.get(session);
            if (!record || record.gone) continue;
            const before = record.sig;
            // 互搬以后面根的父节点变了，面板可能跟着换（页签搬到浮窗就没有面板了，反过来就有了）：断掉旧的、挂新的
            const panel = record.el.closest(DIALOG_SEL) ? null : tabPanelOf(record.el);
            if (panel !== record.panel) {
                record.panelObserver?.disconnect();
                record.panelObserver = watchPanel(t, record);
            }
            record.parent = record.el.parentNode;
            const sig = signatureOf(t, record.el, session);
            if (sig === before) {
                touched.push({ session, record, changed: false, fresh: false });
                continue;
            }
            record.sig = sig;
            touched.push({ session, record, changed: true, fresh: before === null || locateOfSig(before) !== locateOfSig(sig) });
        }

        // 记会话号：card-shown、session-started 带 sessionID 可不带 DOM 元素。这一轮里「当前卡换了」或者「新冒出来」的面
        // 就是这次事件的面（card-shown 是先设定位属性再发事件，所以事件来的时候这一轮还没发过）；同一轮几个面都换了卡
        // 就每个都记（这种局面没测过，假设 H3）。一个都没有、可见的面又只有一个，就是它（比如会话实体早就建好、
        // 这会儿才发 session-started 的空会话，或者插件刚重载完头一下）
        if (t.pendingSessionID) {
            let located = 0;
            for (const item of touched) {
                if (!item.changed || !item.fresh) continue;
                item.record.sessionID = t.pendingSessionID;
                located++;
            }
            if (!located) {
                const shown = [...t.surfaces].filter(([session, record]) => !record.gone && isShown(session));
                if (shown.length === 1) shown[0][1].sessionID = t.pendingSessionID;
            }
        }

        const changed: ReviewSurface[] = [];
        const domChanged: ReviewSurface[] = [];
        for (const session of t.pending) {
            const record = t.surfaces.get(session);
            if (!record) continue;
            if (record.gone) changed.push(snapshot(record.el, session, true));
        }
        for (const item of touched) {
            (item.changed ? changed : domChanged).push(snapshot(item.record.el, item.session));
        }

        emit(t, CHANGE_EVENT, changed);
        emit(t, DOM_EVENT, domChanged);
        // 顺手把卡面上已经不在页面上的盒子的尺寸观察断开（watchReviewBox）：面里有增删、面被拿掉都会走到这里，
        // 哪怕这一轮面的签名没变、两个信号都没发
        sweepWatchedBoxes();

        // 报过 gone 的从登记表里删掉，它的每面观察器、页签面板观察器一并断掉
        for (const [session, record] of [...t.surfaces]) {
            if (!record.gone) continue;
            record.observer?.disconnect();
            record.panelObserver?.disconnect();
            t.surfaces.delete(session);
        }
    } catch (error) {
        debugLog("reviewSurface", `发复习面变动出错: ${error}`, "reviewsurface");
    } finally {
        t.pending.clear();
        t.pendingSessionID = "";
    }
}

function emit(t: SurfaceTracker, type: typeof CHANGE_EVENT | typeof DOM_EVENT, changed: ReviewSurface[]): void {
    if (!changed.length) return;
    for (const bus of [...t.buses]) {
        try {
            bus.emit(type, { changed });
        } catch (error) {
            // 通知不出去不能连累别的总线：各条总线各自发
            debugLog("reviewSurface", `「${type}」没通知出去: ${error}`, "reviewsurface");
        }
    }
}

/** 节点自己或者子树里的复习会话根（预览面不算） */
function collectSessions(nodes: NodeList, out: HTMLElement[]): void {
    for (const node of nodes) {
        if (!node || node.nodeType !== 1) continue;    // 文本节点、注释节点
        const el = node as HTMLElement;
        if (el.matches(SESSION_SEL) && !el.classList.contains(PREVIEW_CLASS)) out.push(el);
        for (const child of el.querySelectorAll<HTMLElement>(SESSION_SEL)) {
            if (!child.classList.contains(PREVIEW_CLASS)) out.push(child);
        }
    }
}

/** 全局观察器：只看 body 里的增删节点。它管的是事件和每面观察器管不到的几种情况——用「摆放」菜单在页签和浮窗之间搬
 *  （不出卡、没有事件）、插件重载后已经在页面上的面、收尾面冒出来的嵌入会话（它的面根没有宿主类）、直接关复习页签 */
function onGlobalMutations(records: MutationRecord[]): void {
    try {
        // 探针一落定是确定的 3.8 就把自己拆了（3.8 上新界面的选择器永远选不到东西，这条观察器是纯开销）
        if (isLegacyKernelConfirmed()) {
            detachGlobalObserver();
            return;
        }
        const added: HTMLElement[] = [];
        const removed: HTMLElement[] = [];
        for (const record of records) {
            collectSessions(record.addedNodes, added);
            collectSessions(record.removedNodes, removed);
        }
        const t = trackerStore();
        // 回调里的顺序定死：先处理新增的、后处理被拿掉的。互搬就是同一个元素被摘掉再插回去，同一个任务里两件事
        // 一起到；先登记、后查它还在不在，才不会把刚搬过去的面当成没了
        for (const session of added) {
            // 登记要查重：互搬时搬的就是那个元素，有时裹在对话框根、页签面板、分屏节点里一起出现，不查重每搬一次多挂一套
            if (t.surfaces.has(session)) markDirty(session);
            else registerSurface(t, session);
        }
        // 被拿掉的只当一次触发，不当结论：还在页面上的不标 gone（父节点变了走「面变了」），flush 里按 document.contains 判
        for (const session of removed) {
            if (t.surfaces.has(session)) markDirty(session);
        }
    } catch (error) {
        debugLog("reviewSurface", `全局观察器出错: ${error}`, "reviewsurface");
    }
}

function detachGlobalObserver(): void {
    const t = trackerStore();
    try { t.globalObserver?.disconnect(); } catch { /* 已经坏了就由它去 */ }
    t.globalObserver = null;
}

/** 全局观察器挂上还是拆掉，幂等。三个时机会叫它：模块顶层（赶早）、模式一变、模块顶层那一句的探针一落定。
 *  3.8 上「先装后拆」：模块顶层照装（不能等模式探出来再装，探针要等一次网络往返，那会儿恢复出来的复习面已经错过了），
 *  探针确定是 3.8 内核才拆，模式变回 3.9.0 的任一种再装上。只在确定的时候拆：legacy-kernel 有两种来路——HTTP 404 的
 *  确定结论，和探不出来、又没有旧缓存时先顶 3 秒的占位值，peekFlashMode() 对两种回的是同一个字符串；占位值也拆的话，
 *  3.9.0 上探针瞬态失败一次（断网一下，或者内核闪卡还没加载完），这段时间里恢复出来的复习面就抓不到，「页面出现复习面
 *  就作废重探」那条自愈路也跟着断了。 */
export function syncGlobalObserver(): void {
    const d = doc();
    // 没有 document（契约测试跑在 node 里）
    if (!d || typeof MutationObserver !== "function") return;
    if (isLegacyKernelConfirmed()) {
        detachGlobalObserver();
        return;
    }
    const t = trackerStore();
    if (t.globalObserver) return;
    const observer = new MutationObserver(onGlobalMutations);
    observer.observe(d.body ?? d, { childList: true, subtree: true });
    t.globalObserver = observer;
}

/** 七个复习事件来了：事件不带 DOM 元素，把登记过的面都标一遍，签名变了的就是这次事件的面 */
function onReviewEvent(event: CustomEvent, type: typeof REVIEW_EVENTS[number]): void {
    try {
        const detail = (event as { detail?: { sessionID?: unknown } })?.detail;
        const sessionID = detail?.sessionID;
        if ((type === "flashcard-review-card-shown" || type === "flashcard-review-session-started") && typeof sessionID === "string" && sessionID) {
            trackerStore().pendingSessionID = sessionID;
        }
        for (const session of [...trackerStore().surfaces.keys()]) markDirty(session);
    } catch (error) {
        // 这个回调挂在插件的事件总线上，思源发完事件接着往下走自己的流程，不能让错冒出去
        debugLog("reviewSurface", `处理复习事件 ${type} 出错: ${error}`, "reviewsurface");
    }
}

/** 把一条插件事件总线交给跟踪器（第一次见到才登记）：跟踪器在它上面订七个复习事件、订模式变化 */
function registerBus(t: SurfaceTracker, bus: EventBus): void {
    if (!bus || typeof bus.on !== "function" || t.buses.has(bus)) return;
    t.buses.add(bus);
    for (const type of REVIEW_EVENTS) {
        bus.on(type, (event: CustomEvent) => onReviewEvent(event, type));
    }
    // 模式一变就拆/装全局观察器。同一条总线只订一次；退订函数记下来，跨版本重建、清死总线时要靠它把旧回调摘掉
    t.modeUnsubs.set(bus, onFlashModeChanged(bus, syncGlobalObserver));
}

/** 提前把自己的事件总线交给共用跟踪器（可选，插件 onload 里调）。不调也行：onReviewSurfaceChange 第一次见到
 *  一条总线时会自己登记。 */
export function bindReviewTracker(eventBus: EventBus): void {
    registerBus(trackerStore(), eventBus);
}

function subscribe(eventBus: EventBus, cb: SurfaceCallback, dom: boolean): () => void {
    const t = trackerStore();
    registerBus(t, eventBus);
    const map = dom ? t.domCallbacks : t.callbacks;
    let set = map.get(eventBus);
    if (!set) {
        set = new Set();
        map.set(eventBus, set);
    }
    // 同一条总线、同一个回调只挂一次
    if (set.has(cb)) return () => { };
    set.add(cb);
    const type = dom ? DOM_EVENT : CHANGE_EVENT;
    const handler = (event: CustomEvent<{ changed: ReviewSurface[] }>) => cb(event.detail.changed);
    // 回调挂在传进来的这条插件自己的总线上：插件卸载、重载时思源销毁总线，回调自动失效，不用谁记得退订
    eventBus.on(type, handler);
    return () => {
        eventBus.off(type, handler);
        map.get(eventBus)?.delete(cb);
    };
}

/** 订「面变了」。参数 changed = 这次变了的面：新出现的、签名变了的、换地方的、从藏着变成露着的（或者反过来），
 *  外加已经从页面上消失的（gone 为 true）。回调挂在传进来的 eventBus 上，总线销毁即失效；返回的函数只给同一个
 *  实例里想中途不订的地方用。回调会连发（翻页是 2～3 次），每次重做都得是幂等的。 */
export function onReviewSurfaceChange(eventBus: EventBus, cb: SurfaceCallback): () => void {
    return subscribe(eventBus, cb, false);
}

/** 订「面里的内容动了、面没变」（内核重绘了卡面之类的）。比「面变了」密（收尾面挂着时每秒都会来一次），只有要在面里
 *  保持自己画的东西的模块订它（模块 5 的卡面自绘块）。 */
export function onReviewSurfaceDomChange(eventBus: EventBus, cb: SurfaceCallback): () => void {
    return subscribe(eventBus, cb, true);
}

/** 只给测试用：断开全部观察器、把模式变化的退订函数都调掉、清空 window 上那份。单测里 import 之后全局观察器是
 *  真的挂上了的，每个用例收尾调它，不然会串到别的用例。 */
export function __resetReviewTrackerForTest(): void {
    for (const observer of watchedBoxes.keys()) {
        try { observer.disconnect(); } catch { /* 由它去 */ }
    }
    watchedBoxes.clear();
    const holder = windowHolder();
    const t = (holder ? holder[WIN_KEY] : fallbackTracker) as SurfaceTracker | undefined;
    if (t && typeof t === "object") {
        try { t.globalObserver?.disconnect(); } catch { /* 由它去 */ }
        for (const record of t.surfaces?.values?.() ?? []) {
            try { record?.observer?.disconnect(); record?.panelObserver?.disconnect(); } catch { /* 由它去 */ }
        }
        for (const unsub of t.modeUnsubs?.values?.() ?? []) {
            try { unsub?.(); } catch { /* 由它去 */ }
        }
    }
    if (holder) delete holder[WIN_KEY];
    else fallbackTracker = null;
}

// ==================== 模块顶层 ====================
// 赶在复习面出现之前把全局观察器挂上，必须在任何 await 之前（假设 H3）。挂完顺手等探针一落定就拆或装，
// 不等谁来订阅（这次施工的五个模块里没有人订阅复习面信号，靠订阅是等不到的）。落定的是占位值不拆。
// 两句各包一层：模块加载期抛出去整个插件都装不进来，出错只记日志；前一句抛了不能连累后一句——
// 探针落定后那一次是观察器挂失败以后自愈的机会。
if (typeof document !== "undefined") {
    try {
        syncGlobalObserver();
    } catch (error) {
        debugLog("reviewSurface", `模块加载时挂全局观察器出错: ${error}`, "reviewsurface");
    }
    try {
        void getFlashMode().then(syncGlobalObserver).catch(error => {
            debugLog("reviewSurface", `探针落定后同步全局观察器出错: ${error}`, "reviewsurface");
        });
    } catch (error) {
        debugLog("reviewSurface", `模块加载时排「探针落定后同步观察器」出错: ${error}`, "reviewsurface");
    }
}
