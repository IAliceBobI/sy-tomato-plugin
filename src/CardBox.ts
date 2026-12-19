import { IEventBusMap, IProtyle, openTab, } from "siyuan";
import type { App, EventBus } from "siyuan";
import { isVisible, siyuan, } from "./libs/utils";
import "./index.scss";
import { EventType, events } from "./libs/Events";
import { addDocSuperCards, getIDFromCard, pressSkip, removeDocCards, skipThenRemoveCards } from "./libs/cardUtils";
import { CardSettingsID } from "./libs/gconst";
import { addFlashCard } from "./libs/listUtils";
import { cardBoxAddConcepts, cardBoxCheckbox, cardBoxReviewDocMenu, cardBoxSettingsShow, cardBoxSuperCard, cardBoxCardtab, card_refresh_visible_only, writableWithGet } from "./libs/stores";
import { tomatoI18n } from "./tomatoI18n";
import { getDocTracer, locTree, OpenSyFile2 } from "./libs/docUtils";
import { closeAllDialog } from "./libs/keyboard";
import { BaseTomatoPlugin } from "./libs/BaseTomatoPlugin";
import { winHotkey } from "./libs/winHotkey";
import { gatedAddCommand } from "./libs/cmdGate";
import { addIfVisible } from "./libs/menuManager";
import { verifyKeyTomato } from "./libs/user";
import { mount, unmount } from "svelte";
import CardBoxFloatSvelte from "./CardBoxFloat.svelte";
import { debugLog } from "./libs/logUtils";
import { setGlobal, shuffleArray } from "stonev5-utils";
import { isV2Active, onFlashModeChanged, peekFlashMode, preheatFlashMode, withV2 } from "./libs/flashMode";
import { listReviewSurfaces, onReviewSurfaceChange, pickActiveSurface, reviewDialogTopZ, type ReviewSurface } from "./libs/reviewSurface";
import { isCardBlock, isCardBlockEl, syncCardMark } from "./libs/flashCardMark";
import {
    cardIDToBlockID, hasReviewableCards, markEmptyReviewOpenedToday, queryCardsByBlocks, queryDueCards, readCardPriority, toLegacyCards,
    type FlashCard,
} from "./libs/flashApi";

export const CardBox用选中的行创建超级块超级块制卡取消制卡 = winHotkey("shift+ctrl+1", "addFlashCard", "iconRiffCard", () => tomatoI18n.用选中的行创建超级块超级块制卡取消制卡, false, cardBoxSuperCard)
export const CardBox复习时删除当前闪卡 = winHotkey("alt+F9", "delCard", "", () => tomatoI18n.复习时删除当前闪卡)
export const CardBox闪卡复习时打开闪卡设置 = winHotkey("⇧⌥U", "opensettings", "", () => tomatoI18n.闪卡复习时打开闪卡设置)
export const CardBox删除内容块 = winHotkey("⌘⇧9", "del card block", "", () => tomatoI18n.删除内容块)
export const CardBox复习时跳过当前闪卡 = winHotkey("shift+alt+8", "skipCard", "", () => tomatoI18n.复习时跳过当前闪卡)
export const CardBox取消当前文档内所有闪卡 = winHotkey("F8", "remove cards in doc", "", () => tomatoI18n.取消当前文档内所有闪卡)
// issue #83：与 F8「取消当前文档内所有闪卡」成对（F8 撤卡/⇧F8 补卡）；选键时四插件
// 声明 grep 仅 F8/⇧F8/⌘⇧F8 三键互异，⇧F8 空闲
export const CardBox当前文档内所有超级块制成闪卡 = winHotkey("⇧F8", "add cards in doc", "", () => tomatoI18n.当前文档内所有超级块制成闪卡)
// 清理所有失效的闪卡（⌘⇧7）已下架（2026-11-10）：内核 3.8.x 起读侧过滤失效卡
// （getRiffCards 不再返回）+写侧校验拦截删除（removeRiffCards code -1），工具双重失效
export const CardBox定位闪卡 = winHotkey("⌘⌥J", "jump to card", "", () => tomatoI18n.定位闪卡)

// ==================== 思源 3.9.0 新机制：带卡号清单开复习（按番茄的优先级排队） ====================

/** openTab 的 card 在思源 3.9.0 多出来的字段（siyuan 包的类型声明里没有；app/src/plugin/API.ts:180-205 读它们）。
 *  照 annoChatRender.ts「最小注册面接口」的办法在这里做一个窄类型，不改 types/siyuan.d.ts */
export interface IFlashcardTabOptionsV2 {
    app: App;
    card: {
        type: "all";
        /** 卡号清单。不带 = 全库会话；带上内核就严格照这个顺序排队（app/src/card/flashcardTab.ts:45-48：必须是正好非空的数组） */
        cardIDs?: string[];
        reviewMode?: "normal" | "reinforcement";
    };
    keepCursor?: boolean;
    removeCurrentTab?: boolean;
    openNewTab?: boolean;
}

/** 纯函数：按 custom-card-priority 整体降序，同优先级洗牌。规则从 CardPriorityBox.ts 的 updateCards 里原样抽出来
 *  （那是老复习界面的排队钩子，照旧留给 3.8 及更早、停在 Legacy 的思源用；这里是新界面「带卡号清单开会话」用的。
 *  两份规则重复约二十行，注释互相指路）：先洗牌，再稳定排序，同优先级的每次顺序不一样。
 *  入参是要开的卡；priorityOf 给块号回优先级（没属性、属性不合法都该回 50，flashApi.readCardPriority 就是这样）；回排好队的卡号。
 *  卡号是空的不要（带清单开会话，清单里混一个空串内核直接拒）。不改入参 */
export function sortCardsByPriority(items: FlashCard[], priorityOf: (blockID: string) => number): string[] {
    const rows = (items ?? [])
        .filter((c) => typeof c?.cardID === "string" && c.cardID.trim() !== "" && typeof c?.blockID === "string")
        .map((c) => ({ cardID: c.cardID, p: priorityOf(c.blockID) }));
    return shuffleArray(rows).sort((a, b) => b.p - a.p).map((c) => c.cardID);
}

// ---- 带卡号清单开的复习页签：清单只在开会话那一刻用一次（审读第 1 轮 blocking；设计点头 2026-12-15） ----

/** 带卡号清单开了复习页签以后，最多等「会话开始」事件多久；等不到也把清单从页签数据里抹掉。
 *  清单跟着页签数据存进布局（app/src/layout/util.ts:876-880 → saveUILayout，存的是内核配置 conf.uiLayout）。留在那里的坏处
 *  （3.9.0 实例上量过，读数在 M6-说明附件「实例/结论.md、结论-实验二.md」）：整页刷新、重启以后这张页签恢复出来，照的还是开页签
 *  那一刻的清单——只复习那一刻到期的卡，不是全库当天的卡；清单里的卡后来被撤掉、块被删了的，内核跳过它们、照清单里剩下的开；
 *  清单里有一个卡号根本没有实体记录的，整场会话开不出来、页签也不自己关，每回恢复都这样。
 *  所以会话真开出来了就把页签数据里的 review.cardIDs 置回 undefined（键留着）：清单只在开会话那一刻读一次
 *  （app/src/card/flashcardV2Session.ts:3414，startSession 请求里带上，整个文件只这一处读），抹掉不影响正在进行的会话；
 *  往后这张页签就是一张普通的全库复习页签——在它上面推迟（⌘F9）的范围是全库到期卡、恢复出来照当天的到期卡重开，
 *  都跟 3.8 一样（3.8 的页签本来就不带清单）。
 *  会话开不出来时没有事件（:3427-3431，页签形态连自己都不关），光等事件这份清单就一直留着——所以超时也抹。
 *  开页签到内核回 startSession 通常几百毫秒，这里照自动开页签那道保险取 10 秒。
 *  抹完还得让思源存一次布局（saveLayoutViaTab）：思源不是页签数据一变就存盘，只在切页签、开关页签那几处存。只在页面内存里抹的
 *  话，最常见的用法——点顶栏钮、在页签里复习、不切页签就整页刷新或退出——布局里那张页签照旧带着旧清单，每回恢复都只复习那一刻
 *  到期的卡，永远抹不掉（通审调用面接缝 blocking，实例上复现过，读数在「实例/结论-实验五」）。装载时再兜底扫一遍页面上已有的
 *  复习页签（sweepStaleCardListsOnLoad）：存盘前就关了页面的、装这一版以前存下的布局，靠它收干净 */
export const CARD_LIST_FORGET_MS = 10000;
/** 装载时等布局出来的保险丝：布局这么久还不出来（比如这个窗口本来就没有中部布局），就不再盯着布局容器了 */
export const CARD_LIST_LAYOUT_WATCH_MS = 30000;

/** 等着抹的清单：每带清单开一次页签记一份。思源存页签数据前给卡号去过重（app/src/plugin/API.ts:195），这里记的也是去过重的，
 *  跟页签数据里那份一模一样——靠「一模一样」认出是哪个页签 */
const cardListsToForget: Array<{ ids: string[]; timer: ReturnType<typeof setTimeout> }> = [];

/** 中部布局里的每个对象（布局、窗格、页签）叫一回 cb。从 window.siyuan.layout 一路找 children，写法照模块 4 的 findCardTabModel
 *  （libs/reviewSurface.ts:347-360）。别的窗口里的页签各归各的窗口（每个窗口各跑一份插件） */
function forEachLayoutItem(cb: (item: any) => void): void {
    const layout = (globalThis as any).window?.siyuan?.layout;
    const root = layout?.centerLayout || layout?.layout;
    if (!root || typeof root !== "object") return;
    const stack: unknown[] = [root];
    const seen = new Set<unknown>();
    while (stack.length) {
        const item = stack.pop();
        if (!item || typeof item !== "object" || seen.has(item)) continue;
        seen.add(item);
        cb(item as any);
        const children = (item as any).children;
        if (Array.isArray(children)) stack.push(...children);
    }
}

/** 这个窗口里的每个复习页签（model.type 是 siyuan-card 的页签对象，已经初始化了的）叫一回 cb。那边（模块 4）要的是 model，
 *  这里要的是页签对象本身（切页签要用它的 headElement 和 parent） */
function forEachCardTab(cb: (tab: any) => void): void {
    forEachLayoutItem((item) => {
        if (item.model?.type === "siyuan-card") cb(item);
    });
}

/** 页签数据里的卡号清单跟 ids 一模一样的那个复习页签：把 review.cardIDs 置回 undefined，回那个页签对象（待会儿让思源存布局
 *  要从它走）；没有回 null。键留着不删——布局里存的、恢复出来的是一张普通的全库复习页签。只动这一处：别的页签、这个页签的
 *  别的数据（cardType、id、reviewMode）都不碰。一模一样才抹：同一批卡换个顺序是另一次开的页签（每回洗牌），不归这份管 */
function forgetCardListTab(ids: string[]): any | null {
    let hit: any = null;
    forEachCardTab((tab) => {
        if (hit) return;
        const review = tab.model?.data?.review;
        const list = review?.cardIDs;
        if (!Array.isArray(list) || list.length !== ids.length || list.some((id: string, i: number) => id !== ids[i])) return;
        review.cardIDs = undefined;
        hit = tab;
    });
    return hit;
}

/** 抹卡号清单跟 ids 一模一样的那个复习页签的（见 forgetCardListTab）。找没找到回一声 */
export function forgetCardList(ids: string[]): boolean {
    return forgetCardListTab(ids) !== null;
}

/** 抹一份：定时器清掉、从等着抹的里头拿掉，再去页签数据里抹；抹到了就让思源存一次布局（会话开出来、等到超时、卸载插件三条路
 *  都走这里，所以三条都存） */
function takeCardList(entry: { ids: string[]; timer: ReturnType<typeof setTimeout> }, why: string): void {
    clearTimeout(entry.timer);
    const at = cardListsToForget.indexOf(entry);
    if (at < 0) return;    // 已经抹过
    cardListsToForget.splice(at, 1);
    const tab = forgetCardListTab(entry.ids);
    const saved = tab ? saveLayoutViaTab(tab) : false;
    debugLog("CardBox", `带清单开的复习页签：${why}，${tab ? "清单已从页签数据里抹掉" : "页面上没找到带这份清单的页签"}（${entry.ids.length} 张）`
        + (tab ? (saved ? "，思源已存布局" : "，可没能让思源存布局（那个窗格里没有带焦点的、已经初始化的页签）") : ""), "cardbox");
}

/** 带卡号清单开了复习页签以后叫一声。会话真开出来（收到「会话开始」事件，CardBox.onload 里无条件订着）就抹；
 *  一直等不到，超时也抹（见 CARD_LIST_FORGET_MS） */
export function armCardListForget(ids: string[]): void {
    const entry = { ids, timer: 0 as unknown as ReturnType<typeof setTimeout> };
    entry.timer = setTimeout(() => takeCardList(entry, "等到超时也没等到会话开始事件"), CARD_LIST_FORGET_MS);
    cardListsToForget.push(entry);
}

/** 单测用：还等着抹的清单有几份 */
export function __cardListsToForgetCountForTest(): number {
    return cardListsToForget.length;
}

/** 「会话开始」事件来了：抹等着抹的里头最早的一份（一场会话对一份）。事件上没有能对号的东西（detail 只有会话号、卡包号、
 *  模式、卡数），先后只能这么对；两份以上同时等着，只有用户连着点了两回、两场会话都还没开出来那一瞬间才会碰上 */
function forgetCardListOnSessionStarted(): void {
    const entry = cardListsToForget[0];
    if (entry) takeCardList(entry, "会话开出来了");
}

/** 让思源把布局存一次盘（页签数据是存在布局里的：内核配置 conf.uiLayout）。思源的 saveLayout 是它模块内部的函数，插件拿不到；
 *  够得着的只有页签所在窗格的 switchTab（app/src/layout/Wnd.ts:675）：对「这个窗格里本来就带着焦点的那个页签」调
 *  switchTab(页签头, false, false, false, true)——update=false 不更新面板、不聚焦编辑器，resize=false 不重排，isSaveLayout=true
 *  末尾存布局（:794-796）。调在本来就带着焦点的页签上，焦点不变。实例上量过（结论-实验五）：焦点页签、活动窗格、
 *  document.activeElement 调用前后都没变，动的只有页签头的 data-activetime 刷新成当前时刻；setUILayout 请求紧接着就发。
 *  窗格本来不是活动窗格的话会被设成活动窗格（util.ts:77 的 setPanelFocus；这条是照源码说的，没量）。
 *  不调的情形（都回 false）：页签对象上没有窗格、窗格上没有 switchTab；窗格里没有带焦点类的页签；带焦点的那张还没初始化（页签头上
 *  还挂着 data-initdata——对它调 switchTab 思源会就地把它初始化，:726-738）；带焦点的是带 keep-cursor 的编辑器页签（:750-777，
 *  调了会滚到、甚至另开那一块）。调的时候出错也回 false、记一条日志：这个函数会从「会话开始」事件的处理里被叫到，不能连累思源 */
function saveLayoutViaTab(tab: any): boolean {
    const wnd = tab?.parent;
    if (!wnd || typeof wnd.switchTab !== "function" || !Array.isArray(wnd.children)) return false;
    const head: any = wnd.children.find((t: any) => t?.headElement?.classList?.contains("item--focus"))?.headElement;
    if (!head || head.getAttribute("data-initdata") || head.hasAttribute("keep-cursor")) return false;
    try {
        wnd.switchTab(head, false, false, false, true);
        return true;
    } catch (error) {
        debugLog("CardBox", `让思源存布局出错（清单已经抹了，只是布局没存盘）: ${error}`, "cardbox");
        return false;
    }
}

/** 页签数据是不是番茄带清单开出来的那种全库复习页签：cardType 是 all、没有文档号、没有标题（tomatoReviewTabInProgress 认的
 *  也是这一种）。官方界面开的页签带标题（app/src/card/openFlashcardReviewTab.ts:95-106 → flashcardOpenMode.ts:11-19）；官方
 *  「学习选中的卡」也是带卡号清单开的页签（flashcardV2Subset.ts:40-45），那份清单是它自己的复习范围、刷新后照旧恢复是思源的
 *  本意——不能当成旧清单抹掉 */
function isTomatoListTabData(data: any): boolean {
    return !!data && data.cardType === "all" && !data.id && !data.title;
}

/** 这个布局对象是不是复习页签、它的页签数据在哪：已经初始化的（有 model）数据在 model.data；没初始化的恢复页签没有 model，
 *  数据存在页签头 li 的 data-initdata 里（app/src/layout/util.ts:638，点开时思源才照它建模型、开会话，:727-733）——回那份 JSON
 *  解析出来的对象，待会儿改完写回用。不是复习页签、页签头上的 JSON 读不出来都回 null */
function cardTabDataOf(item: any): { data: any; initData?: any } | null {
    if (item.model) {
        return item.model.type === "siyuan-card" ? { data: item.model.data } : null;
    }
    const head: any = item.headElement;
    const raw = typeof head?.getAttribute === "function" ? head.getAttribute("data-initdata") : null;
    if (!raw) return null;
    try {
        const initData = JSON.parse(raw);
        return initData?.customModelType === "siyuan-card" ? { data: initData.customModelData, initData } : null;
    } catch {
        return null;
    }
}

/** 兜底：页面上已有的复习页签里，番茄带清单开出来的那种、数据里还留着卡号清单的，抹掉，回抹了几张；抹到了就让思源存一次布局。
 *  两种页签两种抹法：
 *  · 已初始化的：model.data.review.cardIDs 置回 undefined，键留着（跟会话开出来那一回抹的一样）；
 *  · 没初始化的：把页签头那份 JSON 里的 customModelData.review.cardIDs 删掉，再写回页签头属性（JSON 里没有 undefined，键只能删）。
 *  没清单的、官方开的（带标题）、文档范围的页签不动。只在装载的时候调（那会儿没有等着抹的清单，不会把刚开出来、会话还没开始
 *  的那份清单提前抹掉），什么时候调见 sweepStaleCardListsOnLoad。给了 why 且真抹到了就记一条日志 */
export function sweepStaleCardLists(why?: string): number {
    let swept = 0;
    let via: any = null;
    forEachLayoutItem((item) => {
        const found = cardTabDataOf(item);
        const data = found?.data;
        if (!isTomatoListTabData(data) || !Array.isArray(data.review?.cardIDs)) return;
        if (item.model) {
            data.review.cardIDs = undefined;
        } else {
            delete data.review.cardIDs;
            item.headElement.setAttribute("data-initdata", JSON.stringify(found.initData));
        }
        swept++;
        via ??= item;
    });
    const saved = swept ? saveLayoutViaTab(via) : false;
    if (why && swept) {
        debugLog("CardBox", `带清单开的复习页签：${why}，页面上已有的复习页签里有 ${swept} 张的数据里还留着旧清单，抹掉了`
            + (saved ? "，思源已存布局" : "，可没能让思源存布局（那个窗格里没有带焦点的、已经初始化的页签）"), "cardbox");
    }
    return swept;
}

/** 布局出来了没有：window.siyuan.layout.centerLayout 是思源建布局的时候给的（app/src/layout/util.ts:467；独立窗口里 app/src/window/init.ts:49） */
function hasCenterLayout(): boolean {
    return !!(globalThis as any).window?.siyuan?.layout?.centerLayout;
}

/** 盯布局容器那个观察器的收尾函数（拔观察器、清保险丝）；没在盯是 null */
let stopLayoutWatch: (() => void) | null = null;

/** 等布局出来了叫 done 一回。盯着页面上的布局容器 #layouts（思源建布局时把窗格、页签一样样挂进去，util.ts:496-502、
 *  layout/index.ts:83）：它里头一有增减就看一眼布局出来没有，出来了就不再盯、叫 done。页面上找不到布局容器、或者这个环境没有
 *  MutationObserver，就不盯（那一回扫不了）。卸载插件时收掉（CardBox.unload） */
function watchCenterLayout(done: () => void): void {
    stopLayoutWatch?.();
    const host = document.getElementById("layouts");
    if (!host || typeof MutationObserver !== "function") return;
    const observer = new MutationObserver(() => {
        if (!hasCenterLayout()) return;
        stopLayoutWatch?.();
        done();
    });
    const fuse = setTimeout(() => stopLayoutWatch?.(), CARD_LIST_LAYOUT_WATCH_MS);
    stopLayoutWatch = () => {
        stopLayoutWatch = null;
        clearTimeout(fuse);
        observer.disconnect();
    };
    observer.observe(host, { childList: true, subtree: true });
}

/** 装上插件的时候把页面上已有的复习页签扫一遍（通审调用面接缝 blocking 的兜底，扫什么见 sweepStaleCardLists）。只在 v2-active 下扫；
 *  模式还没确定（探针在路上）、或者确定不是，这回不扫，等模式通知来了、是 v2-active 再扫这一回（跟 onReviewSurfacesChanged 那道
 *  初扫一个写法）。时机分两种：
 *  · 只重载插件、不整页刷新：布局已经在页面上，当场扫；
 *  · 整页刷新（重启思源也是）：插件装载跑在建布局前面——思源 app/src/index.ts:362 的 loadPlugins 在 :380 建布局之前，实例上量到
 *    早约 95 毫秒（结论-实验五）——当场扫什么都没有。所以盯着布局容器，等布局出来了再扫一回（watchCenterLayout）。那一回扫在
 *    恢复出来的复习页签开会话之前：思源建布局是一口气同步建完的（util.ts:653 JSONToLayout），观察器是建完以后才被叫到；恢复出来
 *    的页签要等 getMigrationStatus 回来才开会话（card/flashcardV2.ts:445-459）。实例上量到：观察器 401 毫秒被叫到，那个页签
 *    417 毫秒才发 startSession——这一场恢复出来的就是全库会话，不是旧清单的 */
function sweepStaleCardListsOnLoad(eventBus: EventBus): void {
    const sweep = (why: string) => {
        try {
            sweepStaleCardLists(why);
        } catch (error) {
            // 布局出来那一回是从观察器的回调里叫来的：出错只记日志，不往外抛
            debugLog("CardBox", `扫页面上已有的复习页签、抹旧清单出错: ${error}`, "cardbox");
        }
    };
    const start = () => {
        if (hasCenterLayout()) {
            sweep("装上插件的时候");
            return;
        }
        watchCenterLayout(() => sweep("整页刷新、布局出来的时候"));
    };
    if (peekFlashMode() === "v2-active") {
        start();
        return;
    }
    const offMode = onFlashModeChanged(eventBus, (mode) => {
        if (mode !== "v2-active") return;
        offMode();    // 只等这一回
        start();
    });
}

/** 切到这个页签：照思源自己切已有页签的那两句（app/src/editor/util.ts:204-205）——调它所在窗格的 switchTab、showHeading。
 *  不重新调一次 openTab 让思源拿页签数据比自己切：整页刷新后恢复出来的页签，数据里值为 undefined 的键存盘时丢了，键数对不上、
 *  比不相等，思源就落到另开一个页签（util/functions.ts:99-108 的 objEquals 数键，editor/util.ts:398-401；3.9.0 实例上量过，
 *  读数在 M6-说明附件「实例/结论.md」）。页签对象上没有窗格、没有页签头（布局结构跟想的不一样）回 false */
function switchToCardTab(tab: any): boolean {
    const wnd = tab?.parent;
    if (!wnd || typeof wnd.switchTab !== "function" || !tab.headElement) return false;
    wnd.switchTab(tab.headElement);
    wnd.showHeading?.();
    return true;
}

/** 页面上番茄开的那种复习页签（页签数据是 all、没有文档号、没有标题，见 isTomatoListTabData），初始化了的、只有页签头的都算：回页签对象。
 *  已经初始化的数据在 model.data；整页刷新、重启以后恢复出来还没点开的没有 model，数据在页签头的 data-initdata 里（cardTabDataOf
 *  两种都认得） */
function tomatoReviewTabs(): any[] {
    // 照布局的先后排（先布局里头一个窗格、窗格里先开的页签）：几个都算的时候默认切头一个，得是个说得出道理的顺序。
    // 不用 forEachLayoutItem：它是拿栈 depth-first 走的，页签出来的次序是倒着的
    const layout = (globalThis as any).window?.siyuan?.layout;
    const root = layout?.centerLayout || layout?.layout;
    const tabs: any[] = [];
    const walk = (item: any) => {
        if (!item || typeof item !== "object") return;
        const found = cardTabDataOf(item);
        if (found && isTomatoListTabData(found.data)) tabs.push(item);
        if (Array.isArray(item.children)) item.children.forEach(walk);
    };
    if (root && typeof root === "object") walk(root);
    return tabs;
}

/** 番茄最近一回开复习页签（openReviewByPriority 末尾那一步）：开之前页面上已经有的番茄复习页签的号，和开的时刻。给下面
 *  tomatoTabAwaitingSession 认「哪一张是自己刚开出来的」。记开之前的名单、不记开出来那张的号：桌面端 openFile 建页签以前先过一道
 *  跨窗口检查（app/src/editor/util.ts:281-303，await 在 :290；要不要检查看 editor/openFileWindow.ts:1-8），open 那一句回来时
 *  页签还没进布局 */
let cardTabLastOpen: { known: Set<string>; at: number } | null = null;

/** 跟踪器里还没有它的面的番茄复习页签，算不算在复习中（tomatoReviewTabInProgress 的第⓪步问的）。两种：
 *  · 没初始化的恢复页签（整页刷新、重启以后恢复出来还没点开的，只有页签头）：算——点开时思源照页签数据开会话，是一张普通的
 *    全库复习页签；
 *  · 初始化了的：只认番茄自己刚开出来的那张——会话在路上那几百毫秒里再点一下，该切回它、不该另开一张。「自己刚开的」= 不在最近
 *    一回开之前的名单里，并且离那回开过去了不到 CARD_LIST_FORGET_MS。
 *    为什么要这道时限（换人审 major）：会话没开出来的时候思源只有嵌入形态关自己，页签形态不关
 *    （app/src/card/flashcardV2Session.ts:3427-3431）。3.9.0 实例上撞过（读数在 M6-附件/换人审/out/实验三-空白页签.json）：带一个不存在
 *    的卡号开页签，页面上留一张已初始化、页签面板是空的、页签数据跟正常页签一模一样的页签，永远不会有它的面。自动开复习页签那道
 *    防重入只看页面上有没有复习面的 DOM、有没有没初始化的页签头，认不出它。不设时限的话，这种页签在页面上时每一轮（20 秒）、点
 *    顶栏钮、⌥⌫ 都是切到这张空白页签、再也不开新的。时限过了就不算它，照常带清单另开。
 *    now 是现在的毫秒数（单测用假时钟给） */
function tomatoTabAwaitingSession(tab: any, now: number = Date.now()): boolean {
    if (!tab?.model) return true;
    const last = cardTabLastOpen;
    return !!last && now - last.at < CARD_LIST_FORGET_MS && !last.known.has(tab.id);
}

/** 页面上已经开着的、番茄开的那种全库复习页签里，还在复习中的那一个（几个里头挑用户正看着的）：页签对象；没有回 null。
 *  升级前思源开自定义页签前拿页签数据跟现有的比，相等就切过去（app/src/editor/util.ts:60-69、:199-216）；带清单的数据每回
 *  洗牌都不相等，不先看这一眼就落到另开一个页签、另起一场会话（:398-401；审读第 1 轮 major，3.9.0 实例上量过）。收尾轮又补了两种
 *  （都是真碰到的）：带清单刚开出来、会话还没开出来的那几百毫秒里再点一下顶栏钮，另开了一张；整页刷新、重启以后恢复出来还没点开过的
 *  番茄复习页签（数据里 review 只剩一个键），点顶栏钮也另开了一张。只认这些：
 *  · 页签数据是番茄经 openTab 交上去的那种：all、没有文档号、没有标题。官方界面开的页签带标题
 *    （app/src/card/openFlashcardReviewTab.ts:95-100 → flashcardOpenMode.ts:11-19），升级前跟番茄的数据比不相等，
 *    番茄点了另开一个——照旧。带不带卡号清单都算：清单是番茄自己排的队，抹不抹只看会话开没开出来；
 *  · 初始化了、跟踪器里也有它的面的：这个页签自己的面还在复习中才算——翻了收尾面的不算；收尾面上点「再练薄弱卡片」出来的
 *    嵌入会话不算（练的范围不是页签记的那一份，reviewSurface.readSurfaceScope 的说明）；
 *  · 跟踪器里还没有它的面的：没初始化的恢复页签算（点开时思源照页签数据开会话，是一张普通的全库复习页签）；初始化了的只认番茄
 *    自己刚开出来、还不到 CARD_LIST_FORGET_MS 的那张（刚开出来、会话在路上）——会话没开出来留下的空白页签不算，判法见
 *    tomatoTabAwaitingSession。浮窗没有页签可切，不在这个表里。
 *  只能在 v2-active 下调：listReviewSurfaces 读不出来会去问会话实体，模式不对会抛错 */
async function tomatoReviewTabInProgress(): Promise<any | null> {
    const surfaces = listReviewSurfaces();
    const reviewing: ReviewSurface[] = [];
    const tabs: any[] = [];
    for (const tab of tomatoReviewTabs()) {
        const own = surfaces.filter((s) => s && !s.embedded && s.tabID === tab.id);
        if (own.length) {
            if (!own.some((s) => !s.gone && !s.complete)) continue;
        } else if (!tomatoTabAwaitingSession(tab)) {
            continue;
        }
        tabs.push(tab);
        reviewing.push(...own);
    }
    if (!tabs.length) return null;
    const active = pickActiveSurface(reviewing);
    return tabs.find((tab) => reviewing.some((s) => s.tabID === tab.id && s === active)) ?? tabs[0];
}

/** 按番茄的优先级排好队再开复习。只能在思源 3.9.0 新机制（v2-active）下调：里面问的是新接口，模式不对 flashApi 会抛错。
 *  新复习界面不再调 plugin.updateCards，排队只能在开会话时交卡号清单：
 *  ⓪页面上已经有番茄开的、还在复习中的全库复习页签（带清单刚开出来、会话还没开的，和整页刷新后没点开的都算；会话没开出来
 *    留下的空白页签不算）：切过去就完，不重新取卡洗牌（升级前就是这样，见 tomatoReviewTabInProgress）；
 *  ①取到期卡（默认口径：暂停、搁置中的、标了「稍后编辑」的都不回，这些卡本来就进不了会话）；
 *  ②读这些块的属性，按 custom-card-priority 排好（老 updateCards 的规则）；
 *  ③把卡号清单交给 open 去开——开在前台还是后台这些其余参数由调用处照自己原来的调用加；带了清单就挂上「会话开出来以后
 *    把清单从页签数据里抹掉」（见 CARD_LIST_FORGET_MS）。
 *  三处坑（假设 H6，验证员、复核员各量一遍）：清单取完立刻开、别缓存——清单里只要有一个卡号在开会话那一刻已经不存在，
 *  整个会话开不出来，插件这边还从 openTab 拿不到报错；开之前不按卡号再校验一遍（挡不住这个时间差，还多一次请求）；
 *  清单为空别传空数组（内核把空数组当成不带清单，插件 openTab 那一层干脆直接抛）——0 张就不带 cardIDs，照旧开全库。
 *  查到期卡出错原样往外抛，由调用处决定怎么办，不退回不带清单的开法；读属性那一步失败（番茄的封装把内核错误吞成空）
 *  就当全是没有优先级，照样开。⓪那一步出错不挡开复习：记一条日志，照常往下走 */
export async function openReviewByPriority(app: App, open: (options: IFlashcardTabOptionsV2) => void): Promise<void> {
    let openedTab: any = null;
    try {
        openedTab = await tomatoReviewTabInProgress();
    } catch (error) {
        debugLog("CardBox", `看页面上有没有开着的全库复习页签出错，照常带清单开: ${error}`, "cardbox");
    }
    if (openedTab && switchToCardTab(openedTab)) return;
    const due = await queryDueCards();
    const blockIDs = [...new Set(due.map((c) => c.blockID).filter((id): id is string => typeof id === "string" && id !== ""))];
    const attrs = blockIDs.length ? await siyuan.batchGetBlockAttrs(blockIDs) : undefined;
    // 卡号去重：思源存页签数据前也去重（app/src/plugin/API.ts:195），两边存成一模一样的，等会儿才认得出是哪个页签
    const cardIDs = [...new Set(sortCardsByPriority(due, (blockID) => readCardPriority(attrs?.[blockID])))];
    // 开之前页面上已经有的番茄复习页签记一份名单：待会儿第⓪步靠它认「哪一张是这一回开出来的」（tomatoTabAwaitingSession）
    const known = new Set(tomatoReviewTabs().map((tab) => tab.id));
    const openedAt = Date.now();
    open(cardIDs.length
        ? { app, card: { type: "all", cardIDs, reviewMode: "normal" } }
        : { app, card: { type: "all" } });
    if (cardIDs.length) armCardListForget(cardIDs);
    cardTabLastOpen = { known, at: openedAt };
}

/** 面板里「修改文档中闪卡优先级」要的卡：这块上的全部卡，换成老卡对象的形状、带上正文（对话框读 b.id、b.content，01 §2.3 第 11 条）。
 *  思源 3.9.0 新机制（v2-active）下问新接口；3.8 及更早、停在 Legacy 的照原来那一句原样问旧接口。
 *  给 CardBoxFloat.svelte 的 setPri 用；写在组件外面是为了单测够得着 */
export async function cardsOfBlockForPriority(cardID: string): Promise<GetCardRetBlock[]> {
    return withV2(
        () => queryCardsByBlocks([cardID]).then((cs) => toLegacyCards([...cs.values()].flat(), { withContent: true })),
        () => siyuan.getRiffCardsByBlockIDs([cardID]).then((r) => {
            return [...r.values()].flat();
        }),
    );
}

// ==================== 思源 3.9.0 新复习界面：齿轮钮、闪卡工具面板挂上去 ====================

/** 番茄齿轮钮的标记。老界面那颗打在 wrapper div 和 fn__space 上（initSettingsBtn）；新界面工具条上这颗直接打在按钮本体上 */
const GEAR_MARK = "TomatoCardDelBtn";
/** 新界面齿轮钮上「谁挂的」：值是挂它的那份代码的号 */
const GEAR_OWNER_ATTR = "data-tomato-card-settings-owner";
/** 这一份代码的号。思源每加载一次插件就把整包代码重新求值一遍（app/src/plugin/loader.ts:45-48 的 runCode），只重载插件、
 *  不整页刷新时页面上留着上一个实例挂的齿轮——它点下去翻的是上一个实例的显示开关，新实例挂的面板不认，得换成新实例的 */
const CODE_TOKEN = `cardbox-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
/** 自动开复习页签以后，等多久以内来的「开会话」事件算是它开出来的那一场（开页签到内核回 startSession 通常几百毫秒） */
const AUTO_OPEN_SESSION_GRACE_MS = 10000;

/** 在一个新复习会面里挂齿轮钮，插在工具条「更多」钮后面（假设 H5：页签、浮窗、嵌入会面都挂得上，官方 5 个钮不丢不挤坏；
 *  类名照官方工具条钮的 button.block__icon.block__icon--show.ariaLabel，点它官方不出菜单不翻卡，提示文字靠 aria-label）。
 *  幂等看「这个会面里」有没有这份代码挂的齿轮——别写「页面上有齿轮就不挂」：嵌入形态下被藏的原会面上有一颗、可见的会面上
 *  没有，那么写会漏挂。别的实例挂的先摘掉换成本实例的（见 CODE_TOKEN）。工具条里选不到「更多」钮就不挂（预览面的工具条是
 *  「上一张、计数、下一张」，本来也不归这里）。回挂上的那颗钮；没挂回 null */
export function mountSettingsGear(session: HTMLElement, owner: string, onClick: () => void): HTMLButtonElement | null {
    if (!session || typeof session.querySelector !== "function") return null;
    const mine = session.querySelector<HTMLButtonElement>(`button[${GEAR_OWNER_ATTR}]`);
    if (mine?.getAttribute(GEAR_OWNER_ATTR) === owner) return mine;
    mine?.remove();
    const more = session.querySelector('[data-flashcard-toolbar] button[data-type="more"]');
    if (!more) return null;
    const btn = document.createElement("button");
    btn.type = "button";
    // data-type 照老界面那颗齿轮（initSettingsBtn），新界面的官方点击处理只认它自己的那几种 data-type，-100 落不到哪一支
    btn.setAttribute("data-type", "-100");
    btn.setAttribute(GEAR_MARK, "1");
    btn.setAttribute(GEAR_OWNER_ATTR, owner);
    btn.className = "block__icon block__icon--show ariaLabel";
    btn.title = `${tomatoI18n.闪卡复习时打开闪卡设置} ${CardBox闪卡复习时打开闪卡设置.w()}`;
    btn.setAttribute("aria-label", btn.title);
    btn.innerHTML = `<svg><use xlink:href="#iconSettings"></use></svg>`;
    btn.addEventListener("click", onClick);
    more.after(btn);
    return btn;
}

// ---- 闪卡工具面板别压住它所在复习面的标题区、评分行和面上能点的钮（换人验收附带观察 1；收尾轮第三轮） ----

/** 屏幕上的一个矩形，视口坐标，跟 getBoundingClientRect 一个口径 */
export interface CardPanelRect {
    left: number;
    top: number;
    right: number;
    bottom: number;
}

/** 面板离复习面、离视口边至少留的空 */
export const CARD_PANEL_GAP = 8;
/** 面板挪进复习面里面的时候，离复习面右缘留的空 */
export const CARD_PANEL_INSET = 12;
/** 复习面里能放面板的那一带比面板矮时，把面板压到那一带那么高（面板内容自己滚）；压完不到这个数就不压了 */
export const CARD_PANEL_MIN_HEIGHT = 160;
/** 一回挪位最多盯多少帧（见 settleCardPanel）。留到 180 帧（三秒）是照浮窗进场动画定的：打开 50 毫秒以后开始、150 毫秒走完
 *  （app/src/dialog/index.ts:143-147、component/_dialog.scss:142-144），搬进新开的浮窗时复习面在屏幕上的位置要变十几帧才停 */
export const CARD_PANEL_SETTLE_FRAMES = 180;
/** 停稳的判法：复习面、面板、面上的钮在屏幕上连着这么多帧一点没变，才算停稳、才跟钮比。刚从收尾面回到卡面那一下，卡面比「面变了」
 *  晚一帧才画出来（实例上量了十遍，11～16 毫秒，读数在 M6-附件/收尾轮/out/十遍汇总.json）——那之前评分行只有 24 高，那之后 122 高 */
export const CARD_PANEL_STABLE_FRAMES = 2;
/** 比过一回以后再盯这么多帧（60 赫兹下四分之三秒），中间没动静就收；有变动就再比一回。晚得更多的（卡面内容慢慢加载出来的）
 *  会再来「面变了」，CardBox 那一处会再发起一回 */
export const CARD_PANEL_IDLE_FRAMES = 45;

// ---- 面板的层级：跟着它伺候的那个复习面走（换人审 major） ----

/** 页签形态下面板的层级（面板在页面上跟谁比大小）。DialogSvelte 的面板套在一个全屏遮罩里面，遮罩自己是层叠上下文（position: fixed
 *  加层级），所以面板在页面上真正算数的层级是遮罩那个 = baseZIndex − 1；面板自己那个数只在遮罩里面比，遮罩里只有它
 *  （3.9.0 实例上拿旧构建的面板量过：遮罩 998、面板 999，body 下层级 997 的层压不住它、998 的压得住，读数在
 *  M6-附件/换人审/out/实验二B-会话根是不是层叠上下文.json）。
 *  思源的层级号 window.siyuan.zIndex 从 10 起、只增不减：对话框、菜单、弹层、提示这些动态层开一个 ++ 一次，最小的也是 11；布局里
 *  不走计数器的静态层最高是 #windowControls 的 9（app/src/assets/scss/main/_main.scss 头上的注释就是这张表：.fullscreen 8、
 *  #windowControls 9、window.siyuan.zIndex 10）。3.9.0 实例上量过（读数在 M6-附件/换人审/out/实验二-页签形态.json）：页签形态下
 *  复习面自己的标题条层级 5 直接在根层叠上下文里（会话根带 container-type: inline-size，可它不建层叠上下文），复习面里没有比它更高
 *  的静态层；body 下挂一个层级 10 的层，60 像素一格的整屏网格上还能压住它的只剩旧构建的番茄面板（998）和里面渐进那一截的钮。
 *  取 10：比布局里的静态层高、比思源所有动态层低——后开的对话框、右键菜单一定盖在面板上面。样式表里另有写死的比 10 高的层（.toolbar__window 502、.window-loading 503、.mermaidTooltip 304、pdf 那几层），那回网格上没碰到，跟面板矩形重叠时面板会被压住，没量。
 *  收尾轮以前面板挂进会话根、带 zIndexPlus 的 999：会话根不圈它，页签形态下那个 999 就是在根层叠上下文里（同一个读数量到的），
 *  面板本来就盖在思源的对话框、菜单上面——「面板挡对话框」的毛病页签形态下收尾轮以前就有，只是浮窗形态下那时被 .b3-dialog 圈着
 *  才没有。这一收回成 10 是照「跟着复习面走」一起理顺 */
export const CARD_PANEL_TAB_Z = 10;

/** 纯函数：面板该用哪个层级，回的是 DialogSvelte 的 baseZIndex（它的遮罩用这个数减一，面板在页面上算的就是遮罩那个）。
 *  · 浮窗形态：复习浮窗是思源的一个对话框，层级是开它的时候 ++window.siyuan.zIndex 给的（app/src/dialog/index.ts:112，写在
 *    .b3-dialog 的行内样式上），一次比一次大、不能写死。面板比它高 1 层：面板盖在浮窗上面、点得到，不管两边在 DOM 里谁排前后
 *    （先在页签里复习、面板已经挂好了，再点「在弹窗中打开」把面搬进浮窗——思源搬的是同一个面根、不重挂面板，浮窗这会儿才挂到
 *    body 末尾、排在面板后面：跟浮窗同一个层级号的话面板就被浮窗盖住了）。浮窗以后开的东西层级至少再大 1，盖在面板上面。
 *    光高 1 层还差一手：思源紧接着开的第一个对话框、第一个菜单拿到的号正好跟面板同一个，同层级谁在上面看谁在 DOM 里排后面——
 *    对话框先开着、面板换了伺候的面重挂到 body 末尾，面板压住对话框；右键菜单挂在 body 很靠前的地方，直接输给面板。3.9.0 实例上
 *    量过，读数在 M6-附件/换人审/out/实验一B-同层级.json（模式 A、B）；所以设完层级还要把思源的层级号抬一下，见 claimCardPanelZ。
 *    不取「跟浮窗同一个层级号」：那要靠面板在 DOM 里排在浮窗后面才盖得住，上面说的互搬就是这个反例。
 *    复核员给的写法 baseZIndex = 浮窗层级也不行：面板套在遮罩里面，那样面板算的是浮窗层级 − 1，被浮窗整个盖住
 *    （M6-附件/换人审/out/实验一-浮窗形态-刚开的浮窗.json 第 3 步）；
 *  · 页签形态、没给面：CARD_PANEL_TAB_Z。
 *  浮窗的层级用模块 4 的 reviewDialogTopZ 读；面藏在后台、已经没了的它读出 0，那就不当浮窗。回值 = 面板的层级 + 1 */
export function cardPanelBaseZ(host: ReviewSurface | null | undefined): number {
    const dialogZ = host ? reviewDialogTopZ([host]) : 0;
    return dialogZ > 0 ? dialogZ + 2 : CARD_PANEL_TAB_Z + 1;
}

/** 纯函数：面板在页面上用了 level 这一层以后，思源的层级号 window.siyuan.zIndex 该是多少。
 *  思源自己的层（对话框、菜单、弹层、提示）都是开的时候 ++ 这个号（app/src/dialog/index.ts:112、app/src/menus/Menu.ts:623），拿一次
 *  大一号、后来的盖住先来的。浮窗形态下面板用了「浮窗层级 + 1」，可计数器还停在浮窗那个号上——紧接着开的第一个对话框、第一个
 *  菜单会拿到跟面板一样的号，同层级谁在上面看谁在 DOM 里排后面（右键菜单挂在 body 很靠前的地方，输给面板；3.9.0 实例上量过，
 *  读数在 M6-附件/换人审/out/实验一B-同层级.json 模式 B；抬了号以后对话框、菜单都压得住面板，模式 C）。所以把计数器抬到不小于
 *  面板的层级——等于给面板也 ++ 了一次，跟思源自己的层一个拿法（思源自个儿也这么干：app/src/protyle/preview/image.ts:75 把看图器
 *  摆到最上面时顺手抬计数器）。只抬不降：计数器本来就不小于面板的层级（页签形态的 10、浮窗以后又开过别的层）就原样。
 *  counter 拿不到、不是数字也原样 */
export function claimCardPanelZ(level: number, counter: unknown): unknown {
    return typeof counter === "number" && Number.isFinite(counter) && counter < level ? level : counter;
}

/** 纯函数：面板停在 panel 这个位置（它记住的位置），它所在的复习面占 host，面上有两条不许被压的——bars.header（标题、计数、
 *  工具条、面包屑）和 bars.footer（评分行、撤销、稍后学、排期）。哪条都没压着回 null：记住的位置原样用，一点不动。
 *  压着了回面板该挪到的左上角，按顺序试：
 *  · 先看复习面外面。离面板近的那一侧的页边放得下就贴那一侧，不然看另一侧。浮窗形态下复习面居中、两边是思源遮出来的纯色，
 *    放在那儿什么都不压；不过复习面宽是 min(80vw, 1024px)，面板 301 宽的话窗口要到 1660 宽以上才放得下；
 *  · 外面放不下就挪进复习面的内容带（标题区下面到评分行上面）：贴着复习面右缘、停在评分行上方。卡面上的钮多在左上
 *    （标题下面的「再摘抄」），右下最空。内容带比面板矮，就把面板压到内容带那么高（maxHeight，内容自己滚）；压完不到
 *    CARD_PANEL_MIN_HEIGHT 就不压，顶到内容带上沿——实在放不下，评分行右边会被压一点，总比压着左边的撤销钮强。
 *  只算数、不碰 DOM。viewport 是视口的宽高 */
export function placeCardPanel(
    panel: CardPanelRect,
    host: CardPanelRect,
    bars: { header: CardPanelRect | null; footer: CardPanelRect | null },
    viewport: { width: number; height: number },
): { left: number; top: number; maxHeight: number | null } | null {
    const width = panel.right - panel.left;
    const height = panel.bottom - panel.top;
    if (!(width > 0 && height > 0)) return null;
    const covers = (bar: CardPanelRect | null) => !!bar && bar.right > bar.left && bar.bottom > bar.top &&
        panel.left < bar.right && panel.right > bar.left && panel.top < bar.bottom && panel.bottom > bar.top;
    if (!covers(bars.header) && !covers(bars.footer)) return null;
    const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
    const outside = (left: number) => ({
        left,
        top: clamp(panel.top, CARD_PANEL_GAP, Math.max(CARD_PANEL_GAP, viewport.height - height - CARD_PANEL_GAP)),
        maxHeight: null,
    });
    const outsideLeft = () => outside(host.left - CARD_PANEL_GAP - width);
    const outsideRight = () => outside(host.right + CARD_PANEL_GAP);
    const room = width + CARD_PANEL_GAP * 2;
    const leftFits = host.left >= room;
    const rightFits = viewport.width - host.right >= room;
    const panelNearerLeft = panel.left + panel.right < host.left + host.right;
    if (panelNearerLeft && leftFits) return outsideLeft();
    if (rightFits) return outsideRight();
    if (leftFits) return outsideLeft();
    const bandTop = (bars.header ? bars.header.bottom : host.top) + CARD_PANEL_GAP;
    const bandBottom = bars.footer ? bars.footer.top - CARD_PANEL_GAP : host.bottom;
    const bandHeight = bandBottom - bandTop;
    const maxHeight = height > bandHeight && bandHeight >= CARD_PANEL_MIN_HEIGHT ? Math.floor(bandHeight) : null;
    return {
        left: Math.max(host.left + CARD_PANEL_INSET, host.right - CARD_PANEL_INSET - width),
        top: clamp(panel.top, bandTop, Math.max(bandTop, bandBottom - (maxHeight ?? height))),
        maxHeight,
    };
}

/** 页面上那一份番茄闪卡工具面板的本体（DialogSvelte 显示时才渲染的 .prefix-dialog，里面带 .tomato-cardui），按内容认。
 *  思源 3.9.0 新复习界面上面板挂在 document.body 下，不在哪个复习面里面（见 CardBox.mountFloatUnderBody）。面板没显示、
 *  或者已经从页面上没了回 null */
export function findCardPanel(): HTMLElement | null {
    if (typeof document === "undefined") return null;
    for (const dialog of document.querySelectorAll<HTMLElement>(".prefix-dialog")) {
        if (dialog.isConnected && dialog.querySelector(".tomato-cardui")) return dialog;
    }
    return null;
}

/** 新复习面上「能点的钮」：面板不许压的东西。官方的评分钮、撤销、稍后学、排期、工具条上的钮都是 button；卡名、面包屑是链接；
 *  别的插件往面上加的钮（渐进的徽标、下一张、再摘抄）是 button 或 role=button。藏着的（fn__none、没排出来）量出来宽高是 0，不算 */
export const CARD_CONTROL_SELECTOR = [
    "button", "[role=\"button\"]", "[role=\"menuitem\"]", "[role=\"tab\"]", "[role=\"link\"]", "[role=\"checkbox\"]", "[role=\"switch\"]",
    "a[href]", "input:not([type=\"hidden\"])", "select", "textarea", "summary", ".protyle-breadcrumb__item",
].join(", ");

/** 复习面 session 上所有露着的能点的钮的矩形（视口坐标）。面板自己的钮不算（面板挂在 body 下，这儿是防着谁又把它塞回面里，
 *  那样面板会跟自己的钮比、自己躲自己）；没给复习面、或者它不是个元素回空表 */
export function cardControlsRects(session: HTMLElement | null | undefined): CardPanelRect[] {
    if (!(session instanceof HTMLElement)) return [];
    const rects: CardPanelRect[] = [];
    for (const el of session.querySelectorAll(CARD_CONTROL_SELECTOR)) {
        if (el.closest(".tomato-cardui")) continue;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        rects.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
    }
    return rects;
}

/** 面板这会儿在不在视口坐标系里——挪位的前提。面板是 fixed 全屏层里的 absolute 元素，挂在 document.body 下，平时它的 style.left/top
 *  就是视口坐标；可只要有祖先带着 transform，它就被圈进那个祖先里（CSS 的规矩：带 transform 的元素是 fixed 后代的包含块），跟着那个
 *  祖先缩放、平移，style.left/top 变成「相对那个祖先」的坐标。面板还挂在会话根里的时候（收尾轮以前）就是这样：思源的对话框进场时
 *  容器先 scale(.8) 再放大到 1（component/_dialog.scss:142-144），面板跟着浮窗一起冒出来时正好在动画里——这时量出来的矩形、
 *  写进去的坐标都不是视口的，挪了也白挪（换人验收第 2 轮：面板被挪到 142/679、下半截伸出窗口）。
 *  现在面板挂在 body 下、不在浮窗里面了，这道判法是用不上的保险：万一哪个祖先又带了 transform，照旧不写。
 *  判法：DialogSvelte 已经给它定过位置（style.left/top 不是空的），而且它的屏幕位置跟 style.left/top 对得上、屏幕大小跟布局大小
 *  （offsetWidth/offsetHeight，不受缩放影响）对得上。差不到 1 像素算对得上 */
export function isCardPanelInViewportSpace(dialog: HTMLElement): boolean {
    if (!(dialog instanceof HTMLElement) || !dialog.isConnected) return false;
    const left = parseFloat(dialog.style.left);
    const top = parseFloat(dialog.style.top);
    if (Number.isNaN(left) || Number.isNaN(top)) return false;
    const r = dialog.getBoundingClientRect();
    return Math.abs(r.left - left) < 1 && Math.abs(r.top - top) < 1 &&
        Math.abs(r.width - dialog.offsetWidth) < 1 && Math.abs(r.height - dialog.offsetHeight) < 1;
}

/** 一帧上量到的整个局面：复习面、面板、两条带（标题区、评分行）、面上能点的钮。挪位和「稳没稳」看的是同一份量出来的数 */
export interface CardPanelScene {
    host: CardPanelRect;
    panel: CardPanelRect;
    bars: { header: CardPanelRect | null; footer: CardPanelRect | null };
    controls: CardPanelRect[];
}

const boxOf = (el: Element): CardPanelRect => {
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
};

function measureCardPanelScene(session: HTMLElement, dialog: HTMLElement): CardPanelScene {
    // 藏着的行（fn__none、或者根本没排出来）宽高是 0，合并不进来
    const union = (selector: string): CardPanelRect | null => {
        const rects = [...session.querySelectorAll(selector)].map(boxOf).filter((r) => r.right > r.left && r.bottom > r.top);
        if (!rects.length) return null;
        return {
            left: Math.min(...rects.map((r) => r.left)),
            top: Math.min(...rects.map((r) => r.top)),
            right: Math.max(...rects.map((r) => r.right)),
            bottom: Math.max(...rects.map((r) => r.bottom)),
        };
    };
    return {
        host: boxOf(session),
        panel: boxOf(dialog),
        bars: {
            // 标题区：标题、计数、标记、工具条那一行，加下面一行面包屑（手机端是 info 那块）
            header: union(".card__v2-session-header, .card__v2-session-breadcrumb, .card__v2-session-info"),
            // 评分行，连同它上面偶尔冒出来的一两条操作条（内嵌编辑时的「继续复习」、跳过未完成）
            footer: union(".card__v2-session-footer, [data-flashcard-inline-actions], [data-flashcard-skip-recovery]"),
        },
        controls: cardControlsRects(session),
    };
}

/** 纯函数：面板停在 panel 这个位置，压着复习面 host 里不许压的矩形（blocked：面上能点的钮，可以连标题区、评分行一起给）——挪到不压的
 *  地方；一个都没压回 null。候选位置：
 *  · 复习面外面：左外侧、右外侧，窗口够宽才放得下（上下位置照旧，只钳在视口里）；面外面的位置不会压着面上的东西；
 *  · 复习面里面：横着贴右缘或贴左缘；竖着顶到面上沿，或者停在某一排钮下面。整个高放不下、可从那儿往下的空白有
 *    CARD_PANEL_MIN_HEIGHT 高的话，另有一个把面板压到那段空白那么高的候选（maxHeight，内容自己滚）。
 *  这么多候选里挑：压着的面积最少的；一样多是整个高放得下的；再一样是离面板现在位置最近的。没有一个候选是不压的（面上到处是钮）
 *  也挑压得最少的那个——比停在原地强。
 *  只算数、不碰 DOM。viewport 是视口的宽高 */
export function placeCardPanelOffControls(
    panel: CardPanelRect,
    host: CardPanelRect,
    blocked: CardPanelRect[],
    viewport: { width: number; height: number },
): { left: number; top: number; maxHeight: number | null } | null {
    const width = panel.right - panel.left;
    const height = panel.bottom - panel.top;
    if (!(width > 0 && height > 0)) return null;
    const shown = (blocked ?? []).filter((c) => c && c.right > c.left && c.bottom > c.top);
    const covered = (at: CardPanelRect) => shown.reduce((sum, c) => sum +
        Math.max(0, Math.min(at.right, c.right) - Math.max(at.left, c.left)) * Math.max(0, Math.min(at.bottom, c.bottom) - Math.max(at.top, c.top)), 0);
    if (!covered(panel)) return null;
    const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
    type Spot = { left: number; top: number; maxHeight: number | null };
    const spots: Spot[] = [];
    const room = width + CARD_PANEL_GAP * 2;
    const outsideTop = clamp(panel.top, CARD_PANEL_GAP, Math.max(CARD_PANEL_GAP, viewport.height - height - CARD_PANEL_GAP));
    if (host.left >= room) spots.push({ left: host.left - CARD_PANEL_GAP - width, top: outsideTop, maxHeight: null });
    if (viewport.width - host.right >= room) spots.push({ left: host.right + CARD_PANEL_GAP, top: outsideTop, maxHeight: null });
    const lefts = new Set([Math.max(host.left + CARD_PANEL_INSET, host.right - CARD_PANEL_INSET - width), host.left + CARD_PANEL_INSET]);
    const starts = [host.top, ...shown.map((c) => c.bottom + CARD_PANEL_GAP)];
    for (const left of lefts) {
        for (const start of starts) {
            if (start > host.top && start < host.bottom) {
                // 从 start 往下、跟面板横向重叠的那些矩形里最高的一颗：到它上沿这段空白有多高
                const ceiling = Math.min(host.bottom, ...shown.filter((c) => c.left < left + width && c.right > left && c.top >= start).map((c) => c.top));
                if (ceiling - start < height && ceiling - start >= CARD_PANEL_MIN_HEIGHT) {
                    spots.push({ left, top: start, maxHeight: Math.floor(ceiling - start) });
                }
            }
            spots.push({ left, top: clamp(start, host.top, Math.max(host.top, host.bottom - height)), maxHeight: null });
        }
    }
    const rank = (spot: Spot) => [
        covered({ left: spot.left, top: spot.top, right: spot.left + width, bottom: spot.top + (spot.maxHeight ?? height) }),
        spot.maxHeight != null ? 1 : 0,
        Math.abs(spot.top - panel.top) + Math.abs(spot.left - panel.left),
    ];
    const better = (a: number[], b: number[]) => {
        for (let i = 0; i < a.length; i++) {
            if (a[i] !== b[i]) return a[i] < b[i];
        }
        return false;
    };
    return spots.reduce((best, spot) => (better(rank(spot), rank(best)) ? spot : best), spots[0]) ?? null;
}

/** 把量到的局面落到面板上（只挑面板在视口坐标系里的时候调）：压着标题区、评分行，先照 placeCardPanel 挪；挪完（或者本来没压着
 *  两条带）还压着面上哪颗能点的钮，再照 placeCardPanelOffControls 挪。只改 left、top，内容带矮时另设 maxHeight（DialogSvelte 不存
 *  这个值，它只存 height）。回「从哪挪到哪」，没挪回 null */
function applyCardPanelScene(dialog: HTMLElement, scene: CardPanelScene): { from: CardPanelRect; to: CardPanelRect } | null {
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    const width = scene.panel.right - scene.panel.left;
    const height = scene.panel.bottom - scene.panel.top;
    const write = (place: { left: number; top: number; maxHeight: number | null }) => {
        dialog.style.left = `${place.left}px`;
        dialog.style.top = `${place.top}px`;
        dialog.style.maxHeight = place.maxHeight != null ? `${place.maxHeight}px` : "";
    };
    const place = placeCardPanel(scene.panel, scene.host, scene.bars, viewport);
    if (place) write(place);
    // 第一回没压着两条带、或者两条带挪完了：再拿面板这会儿该在的位置跟面上每一颗能点的钮比一回（两条带也一起算不许压的）
    const now = place
        ? { left: place.left, top: place.top, right: place.left + width, bottom: place.top + (place.maxHeight ?? height) }
        : scene.panel;
    const again = placeCardPanelOffControls(now, scene.host, [...scene.controls, scene.bars.header, scene.bars.footer].filter(Boolean), viewport);
    if (again) write(again);
    return place || again ? { from: scene.panel, to: boxOf(dialog) } : null;
}

/** 面板挪位（当场比、当场挪的那一刀；一般的调用走 settleCardPanel）。session 是面板伺候的复习面（会话根），dialog 是面板本体
 *  （findCardPanel 找到的那个）。压着复习面的标题区、评分行，或者面上任何一颗能点的钮就挪开；回「从哪挪到哪」，没挪回 null。
 *  这些情形回 null、什么都不动：没给复习面（3.8 及更早的面板挂在老界面 count 容器上，没有新复习面）、复习面从页面上没了
 *  （浮窗关了，面板还没来得及收）、面板没显示、面板不在视口坐标系里（见 isCardPanelInViewportSpace）。
 *  挪之前先把上一回挪位压矮面板的 maxHeight 清掉（窗口变高以后面板要长回去，再比）；用户要自己拉高的话那一下在 CardBoxFloat.svelte
 *  里让路（一碰缩放手柄就清掉） */
export function keepCardPanelOffControls(session: HTMLElement | null | undefined, dialog: HTMLElement | null): { from: CardPanelRect; to: CardPanelRect } | null {
    if (!(session instanceof HTMLElement) || !session.isConnected || !dialog || !isCardPanelInViewportSpace(dialog)) return null;
    if (dialog.style.maxHeight) dialog.style.maxHeight = "";
    return applyCardPanelScene(dialog, measureCardPanelScene(session, dialog));
}

/** 用户正抓着面板（拖标题栏、拉缩放手柄）的手指数：这会儿面板在屏幕上的变动是他自己弄的，挪位不抢。CardBoxFloat.svelte 在 document 上
 *  监听指针按下、抬起，调这两个 */
let cardPanelHolds = 0;
export function holdCardPanel(): void {
    cardPanelHolds++;
}
export function releaseCardPanel(): void {
    cardPanelHolds = 0;
}

/** 同一时刻只留一份挪位在盯：后发起的把先发起的顶掉（换一回卡来两三次「面变了」，加上窗口、复习面大小那两处，不必都盯） */
let cardPanelSettleSeq = 0;

/** 面板挪位：「盯着面板和它伺候的复习面一小会儿」。面板每次显示出来、窗口大小变了、复习面大小变了、每一回「面变了」（换卡、互搬、
 *  从收尾面回到卡面）都发起一回，四个入口都走这一个。每帧量一回局面（measureCardPanelScene）：
 *  · 复习面、面板、面上的钮在屏幕上连着 CARD_PANEL_STABLE_FRAMES 帧一点没变才算停稳，停稳了才比、才挪（keepCardPanelOffControls
 *    那一刀）。不等稳就挪会出两种事：搬进新开的浮窗时复习面正在进场动画里，量到的位置是半道的；刚回到卡面那一下卡面还没画出来，
 *    量到的评分行只有 24 高、压不着，挪位判成「不用挪」，下一帧评分行长到 122 高就压上了——收尾轮第三轮修的就是这个
 *    （十遍实测 7 遍坏，读数在 M6-附件/收尾轮/out/十遍汇总.json）；
 *  · 比过一回以后接着盯 CARD_PANEL_IDLE_FRAMES 帧，中间又有变动（卡面画出来了、评分行长高了）就再比一回；没动静就收。
 *  回这回盯的过程中最后一次「从哪挪到哪」，一回都没挪回 null。
 *  这些情形马上回话、不再盯：复习面从页面上没了（浮窗关了）；面板收了（没显示）；被后发起的顶掉。
 *  面板一直不在视口坐标系里（祖先一直带着 transform）：一帧都不写，盯满 maxFrames 回 null（默认 CARD_PANEL_SETTLE_FRAMES 帧）。
 *  用户正抓着面板的那段时间里的变动不算（holdCardPanel），松手以后也不补比——他刚把面板放到哪儿就放哪儿，下次换卡、搬动、改窗口再比。
 *  nextFrame 是「下一帧再跑这个」的函数，默认用浏览器的 requestAnimationFrame，单测里换成自己驱动的。
 *  只能在面板挂着的时候调：session 得是面板伺候的那个面，panelOf 每回现找面板（没显示回 null） */
export async function settleCardPanel(
    session: HTMLElement | null | undefined,
    panelOf: () => HTMLElement | null,
    nextFrame: (callback: () => void) => unknown = (callback) => requestAnimationFrame(callback),
    maxFrames: number = CARD_PANEL_SETTLE_FRAMES,
): Promise<{ from: CardPanelRect; to: CardPanelRect } | null> {
    const seq = ++cardPanelSettleSeq;
    return new Promise((resolve) => {
        let last: { from: CardPanelRect; to: CardPanelRect } | null = null;
        let prevKey = "";
        let stable = 0;        // 连着几帧没变
        let idle = 0;          // 自从上回比过以后连着几帧没变
        let pending = true;    // 有变动还没比
        let first = true;
        const tick = (framesLeft: number) => {
            if (seq !== cardPanelSettleSeq || !session?.isConnected) return resolve(last);
            const dialog = panelOf();
            if (!dialog || !dialog.isConnected) return resolve(last);
            const again = () => {
                if (framesLeft <= 0) return resolve(last);
                nextFrame(() => tick(framesLeft - 1));
            };
            if (!isCardPanelInViewportSpace(dialog)) {
                prevKey = "";
                stable = 0;
                return again();
            }
            if (first) {
                // 上一回挪位压矮面板的先放开：头一帧先清掉 maxHeight 再量，窗口变高以后面板才长得回去
                dialog.style.maxHeight = "";
                first = false;
            }
            const scene = measureCardPanelScene(session, dialog);
            const key = JSON.stringify(scene);
            if (key === prevKey) {
                stable++;
            } else {
                stable = 0;
                pending = true;
                prevKey = key;
            }
            if (cardPanelHolds) {
                pending = false;
                idle = 0;
                return again();
            }
            if (stable >= CARD_PANEL_STABLE_FRAMES && pending) {
                const moved = applyCardPanelScene(dialog, scene);
                if (moved) last = moved;
                pending = false;
                idle = 0;
            } else if (!pending) {
                idle++;
            }
            if (idle >= CARD_PANEL_IDLE_FRAMES) return resolve(last);
            again();
        };
        // 头一步排在下一帧：面板组件刚挂出来那一会儿 DialogSvelte 还没渲染、还没照存档定位置
        nextFrame(() => tick(maxFrames));
    });
}

/** 新复习面这张卡面上露着的文字（面板底部「路径 ➔ 卡面文字」那一行用）。对齐老界面 addBtns 取的「卡里各块正文的文字」：
 *  正面、反面两个编辑根里的文字，用两个空格连起来。反面没翻出来时是藏着的（带 fn__none，可一直在页面里），不算——
 *  老界面翻面之前反面根本不在页面上，路径里只有正面 */
function cardFaceText(session: HTMLElement): string {
    if (!session || typeof session.querySelectorAll !== "function") return "";
    return [...session.querySelectorAll(".card__v2-session-content [data-flashcard-face] .protyle-wysiwyg")]
        .filter((a) => !hiddenWithin(a, session))
        .map((a) => a.textContent).join("  ");
}

/** el 到 root（不含 root）这一段里有没有藏着的层（fn__none）。面根自己藏着不算：那是切到了后台页签，卡面露不露着跟它无关 */
function hiddenWithin(el: Element, root: HTMLElement): boolean {
    for (let node: Element | null = el; node && node !== root; node = node.parentElement) {
        if (node.classList.contains("fn__none")) return true;
    }
    return false;
}

/** 用户正看着、还在复习中的那个复习面：面板挂在它的会话根上，面板里的「当前卡」也是它的卡。这一轮变了的面（changed）里有
 *  这样的就只在它们里头挑——那是用户刚动过的面；另一个面没动，只是被切到了后台之类。一个都没有就在页面上全部的面里挑。
 *  收尾面（卡翻完了那一屏）不算：没有当前卡，面板里的按钮却直接拿当前卡的块号去调接口（删卡、删块、定位、推迟），所以
 *  翻到收尾面面板收掉——也对得上老界面，翻完了页签自己关、面板跟着没了。
 *  藏着的面（番茄自动在后台开出来的页签、用户切走的页签）也不挑：挂面板要它露着，用户切过去时会来一次「面变了」，到那时再挂。
 *  这不等于面板要收：面板挂着的那个面只是藏着的话别清场（03 修订模块 6：gone 为假的面别清场），见 onReviewSurfaceChanged。
 *  一个都没有回 null。
 *  几个里头怎么挑（浮窗优先、再优先当前窗格里的）是模块 4 的 pickActiveSurface：看的是会话根自己的盒子，嵌入形态下被藏的
 *  原会面不算。要不要「停在卡上」由调用处自己看 blockID——翻页那一瞬间定位属性先被删后设（事实 C10），那几毫秒不算换了面 */
export function pickReviewFocus(changed: ReviewSurface[], surfaces: ReviewSurface[]): ReviewSurface | null {
    const reviewing = (list: ReviewSurface[]) => (list ?? []).filter((s) => s && !s.gone && s.visible && !s.complete);
    const moved = reviewing(changed);
    return (moved.length ? pickActiveSurface(moved) : null) ?? pickActiveSurface(reviewing(surfaces));
}

// ==================== 思源 3.9.0 新复习界面：页面标记的认卡校正 ====================
// 页面上的东西（番茄的优先级条、编号盒的编号）照旧靠块元素上的属性认卡（isCardBlockEl，不发请求）。可官方复习界面
// 「移除卡」不发事件，开着的文档里那个块元素上的 data-flashcard-source="true" 要留到文档重渲染才没（2026-12-14 真浏览器实测，
// 13 分钟后还在；内核 111 毫秒就不认这个块了）。所以另加一道校正：按会话号记着「这个会话上一张露过面的卡」，下一张出来
// （card-shown）、或者会话结束（session-ended）时，上一张没评过分、块元素还带着卡的标记的，问一次 isCardBlock(块号)，
// 不是卡了就 syncCardMark(…, false) 把页面标记改掉：优先级条由 CardPriorityBox 的观察器当场摘、编号由编号盒重排时摘。
// 这一段原先装在 CardPriorityBox.onload 里、受「闪卡优先级」开关管（默认是关的）：只开编号、不开优先级的用户校正根本没装，
// 官方移除卡以后块上的编号一直留到文档重渲染——升级前是当场没的。所以挪到这儿，订在 CardBox.onload 的开关判断之前、
// 不看任何开关（收尾轮第二波）。只在 v2-active 下跑（三个回调开头都先判模式）；3.8 及更早不发这三个事件，那边一次都不会被叫到。
// 已知局限（这几种标记留到文档重渲染）：
//  · 多开窗口——文档开在别的窗口里，这个窗口的页面上找不到那个块；
//  · 番茄重新装载（停用再启用，或者改了设置保存以后番茄自己重载）的时候面上正停着一张卡：新实例没记着重载前露面的这张，
//    之后不翻卡直接把它移除，就没有「上一张」可校正；翻到下一张以后校正照常（2026-12-18 真实例验收量到，主会话定的当已知局限）；
//  · 移除的是会话最后一张：没有下一张的 card-shown，要等用户关掉这个复习面、内核发了 session-ended 才校正。

/** 一个会话上一张露过面的卡：卡号、块号、评过分数没有 */
interface LastShownCard { cardID: string; blockID: string; rated: boolean; }

/** 按 sessionID 记着「这个会话上一张露过面的卡」。页签、浮窗可以同时开两个会话，旧会话的 session-ended 会插进来，所以按会话号分开记 */
const lastShown = new Map<string, LastShownCard>();

/** 记着的那张要不要问接口：它没评过分（评过分的卡不会是被移除的），而且页面上还找得到带着卡的标记的块元素
 *  （块不在页面上、或者已经不带卡的标记，就没有看得见的旧状态，重开文档时内核给的是新值——不问） */
export function needsCardCheck(last: LastShownCard | undefined, cardMarkedOnPage: boolean): boolean {
    return !!last && !last.rated && cardMarkedOnPage;
}

/** 页面上这个块的元素，找法跟 syncCardMark 一个样（flashCardMarkDom.ts：标题元素和正文块都算，跳过 .card__v2-session
 * 里面的卡面快照）——校正改得到标记的，就是这里找出来的这些。块号不拼进选择器（块号里带引号之类的怪字符会弄坏选择器）。
 *  CardPriorityBox.ts 里还有一份一模一样的（改完优先级补条用）：改这儿的时候看一眼那儿 */
function cardBlockElsOf(blockID: string): HTMLElement[] {
    const root = typeof document !== "undefined" ? document : null;
    const ret: HTMLElement[] = [];
    if (!root || !blockID) return ret;
    root.querySelectorAll(".protyle-title[data-node-id], .protyle-wysiwyg [data-node-id]").forEach((el) => {
        if (el.getAttribute("data-node-id") !== blockID) return;
        if (el.closest(".card__v2-session")) return;
        ret.push(el as HTMLElement);
    });
    return ret;
}

/** 校正记着的那一张：该问才问；问出来不是卡了就把页面标记改成「不是卡」。接口出错什么都不动、不提示
 *  （这个事件回调挂在思源的事件总线上，思源发完接着走自己的流程，错不能冒出去）。调用处开头已经判过 v2-active */
async function correctRemovedCard(last: LastShownCard | undefined): Promise<void> {
    if (!last || !needsCardCheck(last, cardBlockElsOf(last.blockID).some(isCardBlockEl))) return;
    let stillCard: boolean;
    try {
        stillCard = await isCardBlock(last.blockID);
    } catch (error) {
        debugLog("CardBox", `校正上一张卡没问成，这次不动: ${error}`, "cardbox");
        return;
    }
    if (stillCard) return;
    debugLog("CardBox", `上一张卡已经不是卡了，改页面标记：块 ${last.blockID}`, "cardbox");
    syncCardMark([last.blockID], false);
}

/** rating-completed 的 detail：flashMode.ts 补进事件类型表时没写 sessionID，可 3.9.0 发事件时带着（flashcardV2Session.ts:3122） */
type V2RatingCompletedDetail = IEventBusMap["flashcard-review-rating-completed"] & { sessionID?: string };

function sessionIDOf(detail: unknown): string {
    const id = (detail as { sessionID?: unknown } | null | undefined)?.sessionID;
    return typeof id === "string" ? id : "";
}

class CardBox {
    private plugin: BaseTomatoPlugin;

    /** 认卡校正订的三个复习事件的退订函数，unload 里逐个调（见上面「认卡校正」那段） */
    private correctUnsubs: Array<() => void> = [];
    /** 同一个会话的复习事件串着处理：校正要等接口回来，这中间又来一个事件的话，记着的那张不能被读一半改掉 */
    private chains = new Map<string, Promise<void>>();

    blockIconEvent(detail: IEventBusMap["click-blockicon"]) {
        if (!cardBoxCheckbox.get()) return;
        addIfVisible(detail.menu, CardBox用选中的行创建超级块超级块制卡取消制卡.langKey, {
            accelerator: CardBox用选中的行创建超级块超级块制卡取消制卡.m,
            icon: CardBox用选中的行创建超级块超级块制卡取消制卡.icon,
            label: CardBox用选中的行创建超级块超级块制卡取消制卡.langText(),
            click: async () => {
                await addFlashCard(detail.protyle, await getDocTracer(), this.plugin, cardBoxAddConcepts.get())
            },
        }, CardBox用选中的行创建超级块超级块制卡取消制卡.menu());
    }

    async onload(plugin: BaseTomatoPlugin) {
        // 预热模式探针（01 的 1 节「预热」）：下面的右键菜单要同步读 peekFlashMode()，探针早一点发出去，用户头一回右键就是准的。
        // 放在「闪卡工具」开关判断之前，开关关着也预热；探针出不出得来不影响装载（失败它自己吞掉、走老路）
        void preheatFlashMode();
        // 带卡号清单开的复习页签：会话开出来了就把清单从页签数据里抹掉（见 CARD_LIST_FORGET_MS）。订在「闪卡工具」开关判断之前、
        // 无条件订：顶栏钮、⌥⌫ 那条路不受这个开关管，也会带清单开页签。这个事件 3.8 上不存在，那边一次都不会被叫到
        plugin.eventBus.on("flashcard-review-session-started", forgetCardListOnSessionStarted);
        // 同一桩事的兜底：页面上已有的复习页签里还留着旧清单的，装载的时候扫一遍抹掉、让思源存布局（通审调用面接缝 blocking）。
        // 同样不看「闪卡工具」开关。整页刷新的时候这里跑在建布局前面，函数自己会盯着布局容器、等布局出来再扫
        sweepStaleCardListsOnLoad(plugin.eventBus);
        // 页面标记的认卡校正（见上面「认卡校正」那段）：同样订在「闪卡工具」开关判断之前、不看任何开关——它还管编号盒的编号，
        // 只开编号的用户也得有。这个事件组 3.8 上不存在，那边一次都不会被叫到
        this.subscribeCardCorrection(plugin.eventBus);
        if (!cardBoxCheckbox.get()) return;
        await verifyKeyTomato();
        this.plugin = plugin;
        gatedAddCommand(this.plugin, CardBox用选中的行创建超级块超级块制卡取消制卡.langKey, {
            langText: CardBox用选中的行创建超级块超级块制卡取消制卡.langText(),
            hotkey: CardBox用选中的行创建超级块超级块制卡取消制卡.m,
            editorCallback: async (protyle: IProtyle) => {
                addFlashCard(protyle, await getDocTracer(), this.plugin, cardBoxAddConcepts.get());
            },
        });
        gatedAddCommand(this.plugin, CardBox取消当前文档内所有闪卡.langKey, {
            langText: CardBox取消当前文档内所有闪卡.langText(),
            hotkey: CardBox取消当前文档内所有闪卡.m,
            callback: () => {
                removeDocCards(events.docID);
            },
        });
        gatedAddCommand(this.plugin, CardBox当前文档内所有超级块制成闪卡.langKey, {
            langText: CardBox当前文档内所有超级块制成闪卡.langText(),
            hotkey: CardBox当前文档内所有超级块制成闪卡.m,
            callback: () => {
                addDocSuperCards(events.docID);
            },
        });
        gatedAddCommand(this.plugin, CardBox复习时删除当前闪卡.langKey, {
            langText: CardBox复习时删除当前闪卡.langText(),
            hotkey: CardBox复习时删除当前闪卡.m,
            callback: () => {
                this.delCard(false);
            },
        });
        gatedAddCommand(this.plugin, CardBox删除内容块.langKey, {
            langText: CardBox删除内容块.langText(),
            hotkey: CardBox删除内容块.m,
            callback: () => {
                this.delCard(true);
            },
        });
        gatedAddCommand(this.plugin, CardBox闪卡复习时打开闪卡设置.langKey, {
            langText: CardBox闪卡复习时打开闪卡设置.langText(),
            hotkey: CardBox闪卡复习时打开闪卡设置.m,
            callback: async () => {
                const cardID = await getIDFromCard();
                if (cardID) {
                    this.openSettings()
                }
            },
        });
        gatedAddCommand(this.plugin, CardBox复习时跳过当前闪卡.langKey, {
            langText: CardBox复习时跳过当前闪卡.langText(),
            hotkey: CardBox复习时跳过当前闪卡.m,
            callback: pressSkip,
        });
        gatedAddCommand(this.plugin, CardBox定位闪卡.langKey, {
            langText: CardBox定位闪卡.langText(),
            hotkey: CardBox定位闪卡.m,
            callback: () => {
                getIDFromCard().then(cardID => {
                    if (cardID) {
                        closeAllDialog();
                        OpenSyFile2(this.plugin, cardID);
                        locTree(cardID);
                    }
                })
            },
        });
        this.plugin.eventBus.on("open-menu-content", ({ detail }) => {
            const menu = detail.menu;
            addIfVisible(menu, CardBox用选中的行创建超级块超级块制卡取消制卡.langKey, {
                label: CardBox用选中的行创建超级块超级块制卡取消制卡.langText(),
                icon: CardBox用选中的行创建超级块超级块制卡取消制卡.icon,
                accelerator: CardBox用选中的行创建超级块超级块制卡取消制卡.m,
                click: async () => {
                    await addFlashCard(detail.protyle, await getDocTracer(), this.plugin, cardBoxAddConcepts.get())
                },
            }, CardBox用选中的行创建超级块超级块制卡取消制卡.menu());
            // □1（vipdoctree 2026-09-13）：编辑器内右键当前文档=页签式复习该文档子树
            // （menu key 与文档树入口同一串，menuManager 一处藏两处消）
            // 让位（决策表第 20 行）：思源 3.9.0 新机制（v2-active）下这一项开出来的只复习本篇、跟菜单名「及子文档」对不上，
            // 不显示，子文档复习交回原生（原生有「复习文档树（含子文档）」）；3.8 及更早、停在 Legacy 的照旧挂。
            // 这里只能同步读 peekFlashMode()：思源收插件菜单项是同步的，回调里 await 完再加项就加不进去。缓存还没探出来时
            // 它回 null，照旧挂
            addIfVisible(menu, "m.cardBox.reviewDoc", {
                label: tomatoI18n.复习此文档及子文档,
                icon: "iconRiffCard",
                click: () => {
                    const docID = detail.protyle?.block?.rootID;
                    if (docID) openTab({ app: this.plugin.app, card: { type: "doc", id: docID } });
                },
            }, cardBoxReviewDocMenu.get() && peekFlashMode() !== "v2-active");
        });
        // □1（vipdoctree 2026-09-13）：文档树右键单文档→页签式复习该文档子树（用户主场景）。
        // 通道=官方 openTab card type:"doc"（progressive openDocReview 同款：官方 tree 复习按
        // 文档子树递归）；type 守卫挡 notebook/docs 等其余形态（多选官方通道只收单 id 语义
        // 不成立），elements[0] 取值兜底。让位的判法同上面编辑器右键那处
        this.plugin.eventBus.on("open-menu-doctree", ({ detail }) => {
            if (detail.type !== "doc") return;
            const docID = detail.elements?.[0]?.getAttribute("data-node-id");
            if (!docID) return;
            addIfVisible(detail.menu, "m.cardBox.reviewDoc", {
                label: tomatoI18n.复习此文档及子文档,
                icon: "iconRiffCard",
                click: () => openTab({ app: this.plugin.app, card: { type: "doc", id: docID } }),
            }, cardBoxReviewDocMenu.get() && peekFlashMode() !== "v2-active");
        });
        events.addListener("CardBox2025-5-9 23:55:35", (eventType, detail) => {
            if (eventType == EventType.loaded_protyle_static
                || eventType == EventType.loaded_protyle_dynamic
                || eventType == EventType.switch_protyle
                || eventType == EventType.click_editorcontent
            ) {
                const protyle = detail.protyle as IProtyle;
                if (!protyle) return;
                if (protyle?.element?.classList?.contains("card__block")) {
                    navigator.locks.request("cardbox lock 2025-07-22 10:29:30", { ifAvailable: true }, (lock) => {
                        if (lock) this.addBtns(protyle)
                    })
                }
            }
        });
        // 思源 3.9.0 的新复习界面：卡面不是编辑器，上面那四个编辑器事件不会来（点测 C6）。改成订「面变了」——
        // 新面出现才挂齿轮和面板（工具条翻卡、翻面、互搬、进出全屏都不重建，假设 H5）；翻了卡只刷新面板里的当前卡；
        // 面从页面上没了清场。订阅挂在插件自己的事件总线上，卸载、重载时随总线失效。
        // 3.8 及更早的页面上没有新复习面，这条订阅一次都不会被叫到
        onReviewSurfaceChange(plugin.eventBus, (changed) => this.onReviewSurfacesChanged(changed));
        // 装上的时候页面上可能已经有复习面（只重载插件、不整页刷新）：出卡事件、「面变了」都不会再来，不扫一遍齿轮和面板就没有。
        // 回 v2-active 才扫；模式还没确定（探针在路上）、或者确定不是，这回不扫，等模式通知来了、是 v2-active 再扫这一回。
        // 面在装载之后才冒出来的（整页刷新后恢复出来的复习页签）走上面的订阅
        if (peekFlashMode() === "v2-active") {
            this.onReviewSurfacesChanged(listReviewSurfaces());
        } else {
            const offMode = onFlashModeChanged(plugin.eventBus, (mode) => {
                if (mode !== "v2-active") return;
                offMode();    // 只等这一回。以后页面上有的面交给上面的订阅
                this.onReviewSurfacesChanged(listReviewSurfaces());
            });
        }

        if (!events.isMobile) {
            if (cardBoxCardtab.get()) {
                // 那道保险的后一半（假设 H10）：今天的排期额度用完时，到期不少、自动开出来的会话却是 0 张，页签不会自己关、
                // 用户关掉它 20 秒后又开一个。所以自动开出来是空的就记一笔「今天开过空的」，换个日子之前不再自动开
                // （flashApi.hasReviewableCards 的第 ② 层认这一笔）。判空只能靠这个事件：0 张的会话里页面上没有卡数元素。
                // 只认自己刚自动开出来的那一场——用户自己开的会话 cardCount 也可能是 0（复习一篇没有到期卡的文档），
                // 那种不算，算了的话这一天全库的自动开复习都被它挡掉。这个事件 3.8 上不存在
                this.plugin.eventBus.on("flashcard-review-session-started", (e) => {
                    void this.noteEmptyAutoOpen(e.detail);
                });
                clearInterval(setGlobal("tomato open card 2025-07-24 10:07:05",
                    setInterval(async () => {
                        // issue #78: 仅当应用前台可见且有可见编辑器时才检查待复习卡片，
                        // 避免后台/无活动时空转打网络请求 + 误触发自动开页签。
                        if (card_refresh_visible_only.get()) {
                            if (document.visibilityState !== 'visible') return;
                            const hasVisibleEditor = [...document.querySelectorAll('.protyle:not(.card__block)')]
                                .some(el => isVisible(el));
                            if (!hasVisibleEditor) return;
                        }
                        // 防重入：老界面的评分行，加上思源 3.9.0 新复习面（页签、浮窗的面根和新会话根都算）。3.8 上后两个选不到东西
                        if (!document.querySelector(`.card__action, .card__v2-session, [data-flashcard-v2-review]`)) {
                            const existsCard = document.querySelectorAll(`li[data-initdata]`)
                                .values()
                                .toArray()
                                .map(li => li.getAttribute('data-initdata'))
                                .map(str => {
                                    try {
                                        return JSON.parse(str)
                                    } catch (e) { }
                                })
                                .filter(json => json?.["customModelType"] == "siyuan-card")
                                .length > 0;
                            if (!existsCard) {
                                // 「有没有卡」三层（flashApi.hasReviewableCards）：第 ① 层就是原来那三行判断（旧接口的到期数大于 0）；
                                // 3.8 及更早走完第 ① 层就回 false，跟原来一个样
                                if (await hasReviewableCards()) {
                                    if (await isV2Active()) {
                                        // 思源 3.9.0 新机制：带卡号清单开，清单按番茄的优先级排好队（新界面不再调 updateCards）。
                                        // 其余参数照原调用：开在后台、不抢焦点、不移除当前页签。排队那一步出错这轮就不开、记一条日志，
                                        // 不退回不带清单的开法（清单查到一半出错，不知道停在哪一步）。
                                        // 「自己刚开出来的」从开页签这一刻起算（取到期卡、读属性可能要好几秒）
                                        try {
                                            await openReviewByPriority(this.plugin.app, (options) => {
                                                this.autoOpenedAt = Date.now();
                                                openTab({
                                                    ...options,
                                                    keepCursor: true,
                                                    removeCurrentTab: false,
                                                    openNewTab: true,
                                                });
                                            });
                                        } catch (err) {
                                            this.autoOpenedAt = 0;
                                            debugLog("CardBox", `自动开复习页签失败（按优先级排队那一步出错）: ${err}`, "cardbox");
                                        }
                                    } else {
                                        await openTab({
                                            app: this.plugin.app,
                                            card: { type: "all" },
                                            keepCursor: true,
                                            removeCurrentTab: false,
                                            openNewTab: true,
                                        });
                                    }
                                }
                            }
                        }
                    }, 20000)
                ));
            }
        }
    }

    private cardID = writableWithGet("")
    private cardPath = writableWithGet("")
    private lastCardID = ""
    private floatComp: ReturnType<typeof mount> | null = null
    private floatObserver: MutationObserver | null = null
    // 思源 3.9.0 新复习界面那一路的状态：面板伺候哪个面（会话根）、面板里的当前卡是哪张、最近一次自动开复习页签的时刻（0 = 没开）
    private floatHost: HTMLElement | null = null
    /** 面板是怎么挂的：新界面挂在 document.body 下（mountFloatUnderBody）；老界面（3.8 及更早）挂在 count 容器里（mountFloat） */
    private floatUnderBody = false
    /** 新界面：面板伺候的那个面这会儿露着没（写进面板组件的 hostShown）。面板挂在 body 下，面被切到别的页签后面藏着的时候
     *  它不会跟着藏，得照这个收起——跟 3.8 面板跟着页签一起藏着一个样 */
    private floatShown = writableWithGet(true)
    /** 新界面：面板该用哪个层级（DialogSvelte 的 baseZIndex，算法见 cardPanelBaseZ）。浮窗形态跟着复习浮窗的层级走，所以是一份信号：
     *  互搬（页签 → 浮窗 → 页签）不重挂面板，层级得跟着面换地方 */
    private floatBaseZ = writableWithGet(cardPanelBaseZ(null))
    private v2CardID = ""
    private v2PathSeq = 0
    private autoOpenedAt = 0

    /** 「面变了」（模块 4 的跟踪器发）。changed = 这次变了的面：新出现的、换了卡、翻面、换地方、从藏着变露着的，外加 gone 的。
     *  回调会连发（翻页是 2～3 次），每一回都得是幂等的：
     *  · 齿轮：页面上每个复习面里「这个会面里」还没有本实例挂的齿轮才挂。新面出现才挂；翻卡、翻面、互搬、切页签来的不用动；
     *    gone 的面连着它的工具条一起从页面上没了，不用摘；
     *  · 面板：只一份，挂在用户正看着、还在复习中的那个面（pickReviewFocus）上。已经挂在它上面就不动；换了面才挪过去。
     *    这一轮没有这样的面，跟着面板挂着的那个面走（03 修订模块 6：gone 为假的面别清场）——那个面只是藏着（用户切到别的
     *    页签去了）就不收、不重挂，切回来还是原来那一份（面板跟着面一起藏着，见 syncFloatShown）；那个面翻到了
     *    收尾面（没有当前卡了）、或者从页面上没了（关页签、关浮窗）才收掉；
     *  · 当前卡：那个面停在卡上才换，没停在卡上（翻页那几毫秒）不动，等下一回；
     *  · 挪位：面板伺候的那个面在页面上，就跟它上面的钮比一回位置（settlePanel）——换卡、互搬、从收尾面回到卡面都打这儿过。
     *    收尾轮第三轮：回到卡面那一下，卡面比「面变了」晚一帧才画出来，光靠面板显示出来那一处挪位，挪在评分行长出来之前、
     *    等于没挪。
     *  只读 DOM、发一个读面包屑的老接口，所以不看模式（界面是新是旧看 DOM，设计 01 的 0 节规矩 1） */
    private onReviewSurfacesChanged(changed: ReviewSurface[]): void {
        try {
            const surfaces = listReviewSurfaces();
            for (const surface of surfaces) {
                mountSettingsGear(surface.session, CODE_TOKEN, () => this.openSettings());
            }
            const showing = pickReviewFocus(changed ?? [], surfaces);
            if (showing) {
                this.ensureFloatOn(showing);
                this.syncV2Card(showing);
            } else {
                const host = this.floatHostSurface(surfaces);
                if (!host || host.complete) {
                    this.unmountFloat();
                    return;
                }
            }
            this.syncFloatShown(surfaces);
            this.applyFloatBaseZ(this.floatHostSurface(surfaces));
            this.settlePanel();
        } catch (error) {
            // 这个回调是跟踪器从事件总线上叫来的：挂不上不能连累后面的事
            debugLog("CardBox", `给新复习面挂齿轮、面板出错: ${error}`, "cardbox");
        }
    }

    /** 面板伺候的面这会儿露着没，写进面板组件（只在新界面有这份，面板挂在 body 下）：没挂面板、面翻了收尾面不算露着；
     *  面只是藏着（切到别的页签后面去了，fn__none）也不算——面板跟着藏，切回来再出来。老界面的面板在 count 容器里，页签藏它自己就藏了 */
    private syncFloatShown(surfaces: ReviewSurface[]): void {
        const host = this.floatHostSurface(surfaces);
        this.floatShown.set(!!host && host.visible && !host.complete);
    }

    /** 定面板的层级写进面板组件：面板伺候的是 host 这个面（算法见 cardPanelBaseZ——浮窗形态比复习浮窗高 1 层，页签形态是
     *  CARD_PANEL_TAB_Z）；浮窗形态再把思源的层级号抬到不小于面板的层级（claimCardPanelZ：不抬的话紧接着开的对话框、右键菜单
     *  跟面板同层级，会输给面板）。每次「面变了」都定一回（新面出现、挂面板、互搬都打这儿过）：互搬不重挂面板，面从页签搬进浮窗、
     *  搬回来，层级得跟着换；抬层级号只在浮窗刚开、计数器还停在浮窗那个号上那回真会动，往后计数器不小于面板的层级，原样。
     *  没挂面板（老界面）定的是页签形态的数，组件那边不看 */
    private applyFloatBaseZ(host: ReviewSurface | null): void {
        this.floatBaseZ.set(cardPanelBaseZ(host));
        const app = (globalThis as any).window?.siyuan;
        if (app) app.zIndex = claimCardPanelZ(this.floatBaseZ.get() - 1, app.zIndex);
    }

    /** 跟面板伺候的那个复习面上的钮比一回位置（挪法见 settleCardPanel：它自己等复习面在屏幕上停稳再比、比完再盯一会儿，
     *  卡面晚一帧才画出来也接得住）。面板没挂、这会儿没显示（开关关着、面藏着）的时候它头一帧就回话，什么都不动 */
    private settlePanel(): void {
        if (!this.floatComp || !this.floatHost) return;
        void settleCardPanel(this.floatHost, findCardPanel);
    }

    /** 面板挂到 showing 那个面上：新界面挂在 document.body 下，不在会话根里（见 mountFloatUnderBody），组件靠 session 属性知道自己
     *  伺候哪个面。已经挂在它上面就不动（翻卡、互搬来的「面变了」不重挂：重挂面板里输的天数、正在开着的面板都会闪一下）；换了面
     *  就挪过去，挪的时候把面板里的当前卡先清掉——新面可能还没出卡，别拿上一个面的卡顶着。什么时候收面板见
     *  onReviewSurfacesChanged（这里只管挂和挪）；面从页面上没了时 mountFloatUnderBody 里那个观察器已经把组件收掉 */
    private ensureFloatOn(showing: ReviewSurface): void {
        if (this.floatComp && this.floatHost === showing.session) return;
        this.v2CardID = ""
        this.cardID.set("")
        this.cardPath.set("")
        this.mountFloatUnderBody(showing.session);
    }

    /** 面板此刻挂着的那个面还在不在页面上（gone 为假的才算在）；没挂面板、或者已经没了回 null。面从页面上没了以后
     *  mountFloat 里那个观察器多半已经把组件收掉，这里再认一回是防着事件比观察器先到 */
    private floatHostSurface(surfaces: ReviewSurface[]): ReviewSurface | null {
        if (!this.floatComp || !this.floatHost) return null;
        return (surfaces ?? []).find((s) => s && !s.gone && s.session === this.floatHost) ?? null;
    }

    /** 面板里的「当前卡」：用户正看着的那个面停在卡上，卡换了才换。翻页那一瞬间定位属性先被删后设（事实 C10），读到空的
     *  这一回不动，等下一回 */
    private syncV2Card(onCard: ReviewSurface | null): void {
        const id = onCard?.blockID || "";
        if (!id || id === this.v2CardID) return;
        this.v2CardID = id;
        this.cardID.set(id);
        this.setV2CardPath(id, onCard.session);
    }

    /** 新复习面上面板底部「路径 ➔ 卡面文字」那一行的路径：照老界面 addBtns 的做法读块的面包屑，后面接卡面文字。
     *  连着翻两页时两次回包可能倒着到，只认还是当前卡的那一次。面包屑读不到就只有卡面文字——番茄的封装不抛错：内核报错
     *  回 null、请求发不出去回 undefined，这里都当没有面包屑（老界面 addBtns 那里不设防，出错是这一行不刷） */
    private setV2CardPath(id: string, session: HTMLElement): void {
        const seq = ++this.v2PathSeq;
        const setPath = (names: string[]) => {
            if (seq !== this.v2PathSeq || id !== this.v2CardID) return;
            this.cardPath.set([...names, cardFaceText(session)].join(" ➔ ").slice(0, 400));
        };
        siyuan.getBlockBreadcrumb(id).then(
            (p) => setPath(Array.isArray(p) ? p.map((p) => p.name) : []),
            (err) => {
                debugLog("CardBox", `读卡 ${id} 的面包屑出错，面板路径只留卡面文字: ${err}`, "cardbox");
                setPath([]);
            },
        );
    }

    /** 自动开复习页签以后来的「开会话」事件：是它开出来的那一场、而且是空的，就记一笔「今天开过空的」（见 onload 里的说明）。
     *  这个回调是思源发事件的时候同步调的：「是不是自己刚开出来的」这一步得当场判完（时刻只认一次），判完再等模式 */
    private async noteEmptyAutoOpen(detail: IEventBusMap["flashcard-review-session-started"]): Promise<void> {
        if (!this.autoOpenedAt) return;
        const openedAt = this.autoOpenedAt;
        this.autoOpenedAt = 0;
        // 调 flashApi 之前先判模式（规矩 5）。这个事件按读源码只在 v2-active 下来，这句留着无害
        if (!(await isV2Active())) return;
        if (Date.now() - openedAt > AUTO_OPEN_SESSION_GRACE_MS) return;
        if (detail?.cardCount === 0) markEmptyReviewOpenedToday();
    }

    /** 页面标记的认卡校正的三条订阅（见上面「认卡校正」那段）。三个回调开头都先判 v2-active：新界面的事件在别的模式下
     *  按读源码来不了，可那时新接口一律抛错，判模式那句留着无害（设计 01 的规矩 5）。
     *  · card-shown：先校正上一张卡（官方「移除卡」不发事件，靠下一张出来当信号），再把记着的换成当前这张；
     *  · rating-completed：记着的那张正好是它就记成「评过分」（评过分的卡不会是被移除的）；
     *  · session-ended：移除的是会话里最后一张时没有下一张的 card-shown，会话结束再校正一次。 */
    private subscribeCardCorrection(bus: EventBus) {
        const subscribe = <T extends "flashcard-review-card-shown" | "flashcard-review-rating-completed" | "flashcard-review-session-ended">(
            type: T, handler: (detail: IEventBusMap[T]) => void) => {
            const listener = (event: CustomEvent<IEventBusMap[T]>) => handler(event.detail);
            bus.on(type, listener);
            this.correctUnsubs.push(() => bus.off(type, listener));
        };
        subscribe("flashcard-review-card-shown", (detail) => {
            this.enqueue(sessionIDOf(detail), () => this.onV2CardShown(detail));
        });
        subscribe("flashcard-review-rating-completed", (detail) => {
            const d = detail as V2RatingCompletedDetail;
            // 「记成评过分」也排进这个会话的队列：上一条 card-shown 那一趟要是还没跑完（记着的还没换成这张卡），
            // 这会儿同步去记就记不到这张卡上
            this.enqueue(sessionIDOf(d), () => { this.noteRated(d); });
        });
        subscribe("flashcard-review-session-ended", (detail) => {
            this.enqueue(sessionIDOf(detail), () => this.onV2SessionEnded(detail));
        });
    }

    /** 同一个会话的复习事件串着处理：校正要等接口回来，这中间又来一个事件的话，记着的那张不能读一半被改掉。
     *  处理出错只记日志——回调挂在思源的事件总线上，思源发完接着走自己的流程，错不能冒出去 */
    private enqueue(sessionID: string, task: () => void | Promise<void>) {
        const prev = this.chains.get(sessionID) ?? Promise.resolve();
        const next = prev
            .then(task)
            .catch(error => { debugLog("CardBox", `处理复习事件出错（已吞）: ${error}`, "cardbox"); })
            .finally(() => { if (this.chains.get(sessionID) === next) this.chains.delete(sessionID); });
        this.chains.set(sessionID, next);
    }

    /** card-shown：校正上一张 → 把记着的换成当前这张（为什么是这个顺序、上一张的块号从哪来，见上面「认卡校正」那段） */
    private async onV2CardShown(detail: IEventBusMap["flashcard-review-card-shown"]) {
        if (!(await isV2Active())) return;
        const sessionID = sessionIDOf(detail);
        await correctRemovedCard(sessionID ? lastShown.get(sessionID) : undefined);
        const cardID = typeof detail?.cardID === "string" ? detail.cardID : "";
        let blockID = "";
        if (cardID) {
            try {
                // 事件载荷里没有块号，sourceID 也不是块号（是内核拿块号算出来的卡源号）：拿卡号换块号
                blockID = (await cardIDToBlockID([cardID])).get(cardID) ?? "";
            } catch (error) {
                debugLog("CardBox", `card-shown：拿卡号换块号没成: ${error}`, "cardbox");
            }
        }
        // 取到空串就不记（没有块号的卡没法校正），旧的记录也别留着
        if (sessionID) {
            if (cardID && blockID) lastShown.set(sessionID, { cardID, blockID, rated: false });
            else lastShown.delete(sessionID);
        }
    }

    /** rating-completed：记着的那张正好是它（同一个会话、同一个卡号）就记成评过分 */
    private noteRated(detail: V2RatingCompletedDetail) {
        const sessionID = sessionIDOf(detail);
        const last = sessionID ? lastShown.get(sessionID) : undefined;
        if (last && detail?.cardID === last.cardID) last.rated = true;
    }

    /** session-ended：先校正这个会话记着的那张，再删掉。别的旧会话发的 session-ended 不碍事（没记着就什么都不做） */
    private async onV2SessionEnded(detail: IEventBusMap["flashcard-review-session-ended"]) {
        if (!(await isV2Active())) return;
        const sessionID = sessionIDOf(detail);
        const last = sessionID ? lastShown.get(sessionID) : undefined;
        if (!last) return;
        await correctRemovedCard(last);
        lastShown.delete(sessionID);
    }

    private addBtns(protyle: IProtyle) {
        // 页面上有思源 3.9.0 的新复习面就不走下面这条老路：新界面上齿轮、面板由 onReviewSurfacesChanged 挂在复习面的工具条和
        // 会话根上。老路的锚在新界面上有的还选得到（评分行里藏着的「简单」钮），走了会把齿轮插回评分行、把面板的当前卡认错。
        // 新界面的卡面不是编辑器，按事实 C6 这个函数在新界面上不会被叫到，这里是防着叫到了。
        // 3.8 及更早的页面上没有新复习面，原样往下
        const surfaces = listReviewSurfaces();
        if (surfaces.length) {
            this.onReviewSurfacesChanged(surfaces);
            return;
        }
        const id = protyle.block.id;
        if (!id) return;
        // 同卡且面板标记 div 仍在文档=一切就位：短路高频重入（click_editorcontent 每点一下
        // 都触发），省掉按钮全量重建与 getBlockBreadcrumb 网络往返。翻页换卡 id 会变；面板
        // DOM 被官方翻页重写（genCardCount 重写 count innerHTML）时标记 div 消失，均不短路
        if (id === this.lastCardID && document.getElementById(CardSettingsID)) return;
        this.lastCardID = id;
        this.initSettingsBtn();
        this.cardID.set(id)
        siyuan.getBlockBreadcrumb(id).then((p) => {
            const cardElement = protyle.contentElement.querySelectorAll(`div[data-node-id] > div[contenteditable="true"]`);
            const text = [...cardElement].map(a => a.textContent).join("  ")
            const path = p.map((p) => p.name);
            path.push(text)
            this.cardPath.set(path.join(" ➔ ").slice(0, 400))
        });
        const cardSvID = document.getElementById(CardSettingsID)
        if (!cardSvID) {
            const target = document.querySelector(`[data-type="count"]`);
            if (target) {
                this.mountFloat(target);
            }
        }
    }

    private mountFloat(target: Element) {
        // 复用场景（重开复习页签等）先清旧实例再挂新，防止孤儿累积
        this.unmountFloat();
        this.floatHost = target as HTMLElement;
        this.floatComp = mount(CardBoxFloatSvelte, {
            target,
            props: {
                id: this.cardID,
                cardPath: this.cardPath,
            }
        });
        // 官方翻页重写 count 容器 innerHTML、关页签摘整棵 DOM，组件自身无从感知——标记 div
        // （组件渲染产物 CardSettingsID）离开文档即 unmount，防孤儿组件滞留（store 订阅与
        // window resize 监听泄漏）；unmount 后下次 addBtns 事件重挂新实例
        this.floatObserver = new MutationObserver(() => {
            if (this.floatComp && !document.getElementById(CardSettingsID)) {
                this.unmountFloat();
            }
        });
        this.floatObserver.observe(document.body, { childList: true, subtree: true });
    }

    /** 思源 3.9.0 新复习界面那一路：面板挂在 document.body 下（收尾轮定的），组件靠 session 属性知道自己伺候哪个面、去量哪个面上的钮。
     *  不挂在会话根里的两个缘故：
     *  · 会话根带着容器查询（app/src/assets/scss/business/_card.scss 的 .card__v2-session：container: flashcard-review / inline-size）。
     *    面板是 fixed 全屏层里的 absolute 元素，带容器查询的祖先在有的浏览器里会把 fixed 后代圈在自己里面——那面板的「全屏层」
     *    就只有复习面那么大、坐标也是相对复习面的，位置再也没法按窗口算。挂在 body 下就没有这层祖宗关系，style.left/top 恒是
     *    视口坐标（isCardPanelInViewportSpace 是用不上的保险）；
     *  · 面板在会话根里时跟着复习浮窗一起冒出来，正好在思源对话框的进场动画里被缩放，得等它回到视口坐标系才能挪（换人验收第 2 轮）。
     *    挂在 body 下不跟着缩。
     *  位置照旧按窗口算（DialogSvelte 的存档位、拖动、窗口变化时的钳制都认 style.left/top），一点不受挂载点影响。
     *  层级（换人审 major）：面板挂在 body 下，直接跟思源自己的对话框、菜单比大小，不能再要 zIndexPlus 那个 999（比思源所有
     *  对话框都高，后开的对话框、右键菜单会被面板挡住）。跟它伺候的复习面走，算法见 cardPanelBaseZ；组件靠 baseZ 这份信号拿到数。
     *  组件跟着 body 上的观察器收：它伺候的会话根从页面上没了（关浮窗、关页签）就卸，不留孤儿；卸载插件时 unload 里也卸 */
    private mountFloatUnderBody(session: HTMLElement): void {
        // 复用场景（换了伺候的面）先清旧实例再挂新，防止孤儿累积
        this.unmountFloat();
        this.floatHost = session;
        this.floatUnderBody = true;
        this.floatShown.set(true);
        this.floatComp = mount(CardBoxFloatSvelte, {
            target: document.body,
            props: {
                id: this.cardID,
                cardPath: this.cardPath,
                session,
                hostShown: this.floatShown,
                baseZ: this.floatBaseZ,
            }
        });
        this.floatObserver = new MutationObserver(() => {
            if (this.floatComp && !this.panelStillHosted()) {
                this.unmountFloat();
            }
        });
        this.floatObserver.observe(document.body, { childList: true, subtree: true });
    }

    /** 面板还有地方待吗（mountFloat、mountFloatUnderBody 里那个观察器每回流都问）。老界面：面板组件留在 count 容器里的标记格子
     *  （CardSettingsID）还在文档里；新界面：面板挂在 body 下，看它伺候的会话根还在不在页面上 */
    private panelStillHosted(): boolean {
        return this.floatUnderBody ? !!this.floatHost?.isConnected : !!document.getElementById(CardSettingsID);
    }

    private unmountFloat() {
        if (this.floatComp) {
            try {
                unmount(this.floatComp);
            } catch { /* DOM 已被官方先行摘除的跨代残留，销毁失败无妨（PairBarBox 先例） */ }
            this.floatComp = null;
        }
        this.floatObserver?.disconnect();
        this.floatObserver = null;
        this.floatHost = null;
        this.floatUnderBody = false;
        // 面板没了就没人替「正抓着面板」那一手松开了：清掉，不然以后的挪位一直不比
        releaseCardPanel();
    }

    unload() {
        this.unmountFloat();
        this.lastCardID = "";
        this.v2CardID = "";
        // 还等着抹的清单当场抹掉、定时器清掉：只重载插件、不整页刷新时，等着的这几份是新实例不认的，不抹就一直留在页签数据里。
        // 从等着的里头拿掉是 takeCardList 自己做的事，这里只遍历一份拷贝——先 splice 清空再调它，它会当这份已经抹过
        for (const entry of [...cardListsToForget]) {
            takeCardList(entry, "卸载插件");
        }
        // 「上一回开复习页签」那笔账也清掉，一个道理：只重载插件的话新实例不认这笔账，装上以后自己重新记
        cardTabLastOpen = null;
        // 布局还没出来、还在盯着布局容器等它出来扫旧清单的：不盯了（保险丝也清掉）。只重载插件的话新实例装上时自己会再扫
        stopLayoutWatch?.();
        // 摘掉本实例挂在新复习面上的齿轮：停用插件以后，开着的复习面上不留这颗钮——留着的点下去翻的是已经卸掉的那个实例的
        // 显示开关。只重载插件的话新实例装上时初扫会重新挂。带别的实例记号的不动（不是这份代码挂的）
        for (const btn of document.querySelectorAll(`button[${GEAR_OWNER_ATTR}="${CODE_TOKEN}"]`)) {
            btn.remove();
        }
        // 认卡校正的三条订阅退掉、记着的「上一张卡」清掉：停用番茄以后开着的新复习界面再翻卡，不能让已经拆掉的那一代
        // 去问接口、改页面标记；只重载插件的话新实例装上时自己再订。事件总线随插件销毁本来也会失效，这儿多退一道：重载、
        // 单测里同一个实例卸了再装的时候总线还是同一条，不退就成了订两遍
        for (const unsub of this.correctUnsubs) {
            try {
                unsub();
            } catch (error) {
                debugLog("CardBox", `认卡校正的订阅退订出错（继续卸载）: ${error}`, "cardbox");
            }
        }
        this.correctUnsubs = [];
        this.chains.clear();
        lastShown.clear();
    }

    private async delCard(delBlock: boolean) {
        const cardID = await getIDFromCard();
        if (cardID) {
            // 新复习界面上跳不过（卡面开着内嵌编辑器退不出去）时卡没撤、块没删（见 skipThenRemoveCards）：那句「取消制卡」不出
            const removed = await skipThenRemoveCards(cardID, delBlock);
            if (removed) await siyuan.pushMsg(tomatoI18n.取消制卡);
        }
    }

    // Skip 注入钮已撤（2026-09-07 用户反馈）：官方评分行自带「跳过 (0)」评分钮（openCard
    // 模板 data-type="-3"），插件再注一个「跳过›」=同屏两个跳过+左列多占一行，破坏官方
    // 布局对称；跳过功能保留在命令/快捷键 ⌥⇧8（面板键帽小组可查）

    private openSettings() {
        cardBoxSettingsShow.write(!cardBoxSettingsShow.get())
    }

    private initSettingsBtn() {
        // data-type 值是官方实现细节、改版易变；「简单」评分钮的特征类 b3-button--success 兜底。
        // 两路都落空=官方复习界面结构已变：console.warn 留用户报障线索 + debugLog 打点，不再静默丢齿轮
        const btnPrevious = (document.body.querySelector('button[data-type="4"]')
            ?? document.body.querySelector('.card__action button.b3-button--success')) as HTMLButtonElement | null;
        if (!btnPrevious) {
            console.warn("[tomato] 闪卡齿轮未注入：未找到官方评分按钮（data-type=4 与 b3-button--success 均无），官方复习界面结构可能已改版");
            debugLog("CardBox", "initSettingsBtn: 评分按钮选择器双双落空，齿轮未注入", "cardbox");
            return;
        }
        const container = btnPrevious.parentElement?.parentElement;
        if (container) {
            container.querySelectorAll("[TomatoCardDelBtn]").forEach(e => e?.parentElement?.removeChild(e));

            // 创建一个新的 wrapper div，模仿其他评分按钮的结构
            const wrapper = document.createElement("div");
            wrapper.setAttribute("TomatoCardDelBtn", "1");

            // 官方评分钮 wrapper 的首槽=次复习间隔 label（翻页 JS 填），齿轮无间隔概念留空——
            // 「设置」文字进按钮内（emoji+文字与官方评分钮同构，2026-09-07 用户反馈回退：
            // icon-only 白钮与旁边评分卡形态割裂「跟旁边的按钮不一样」）
            const span = document.createElement("span");
            span.textContent = "";
            wrapper.appendChild(span);

            // 创建按钮：⚙️ emoji+「设置」文字+全抄「简单」钮类（success 绿）——与官方评分钮
            // 完全同构（用户反馈「老样子跟官方融合的挺好」）；tooltip/aria 保留修正版
            // （功能名+动态键位，原 getHK 5 行快捷键表系误挂）
            const btn = document.createElement("button");
            btn.title = `${tomatoI18n.闪卡复习时打开闪卡设置} ${CardBox闪卡复习时打开闪卡设置.w()}`;
            btn.setAttribute("aria-label", btn.title);
            btn.innerHTML = "<div class=\"card__icon\">⚙️</div> " + tomatoI18n.设置;
            btn.setAttribute("data-type", "-100");
            btn.classList.add(...btnPrevious.classList);
            btn.addEventListener("click", () => this.openSettings());

            // 把按钮放进 wrapper
            wrapper.appendChild(btn);

            // 在"简单(4)"按钮容器后面插入；间距走官方 fn__space span（与官方按钮间结构一致），
            // 不再硬编码 marginRight=8px
            const simpleContainer = btnPrevious.parentElement;
            simpleContainer.after(wrapper);
            const space = document.createElement("span");
            space.className = "fn__space";
            space.setAttribute("TomatoCardDelBtn", "1");
            wrapper.after(space);
        }
    }
}

export const cardBox = new CardBox();