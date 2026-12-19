// 卡面上的自绘块（libs/cardFaceRender.ts）：思源 3.9.0 的新复习界面里，把插件自己画的块画出来——番茄的阅读点卡、批注卡、
// 批注讨论区，渐进的片尾卡、回访留言卡。番茄、渐进共用（渐进照老样子用相对路径引）。设计稿=01 的 5.1 到 5.4，03 修订 5-1 到 5-8。
//
// 为什么要有它：官方渲染自绘块的入口 customBlockRender(element) 要求两件事——元素往上找得到 .protyle-wysiwyg，并且这个根在
// rootContexts 里（protyle 注册过的）（app/src/plugin/customBlockRender.ts:207-213）。新卡面的根是 .card__block
// （app/src/card/flashcardV2Session.ts:1001），正面虽然带 .protyle-wysiwyg，可不是 protyle 注册的根，两头都不满足，
// 插件的 render 一次都不被调，卡面上只剩内核兜底的 <pre> 原文。所以换成卡面通道：还是调各插件已经注册好的
// plugin.customBlockRenders[块类型].render，只是由这里来调，画法照官方 renderCustomBlock（customBlockRender.ts:121-205）一步一步来。
//
// ⚠卡面上插件自己画的东西不做事件隔离（没照官方 isolateEditorEvents，customBlockRender.ts:59-61，给内容盒挂 stopPropagation）。
//   前提是这几种卡面（阅读点卡、批注卡、批注讨论区、片尾卡、回访留言卡）里带 click 的元素全是 button——内核开内嵌编辑器的
//   判定把 button、a、input 等几种排除在外（app/src/card/flashcardV2InlineEditor.ts:52-60）。以后谁往这几种卡面里加不是 button 的
//   可点元素（span、div 上挂 click），点了就会开内嵌编辑器，到那时照官方那张表（customBlockRender.ts:28-35）补 stopPropagation。
//   （假设 H1 实测：按钮连按钮内部点了 53 次，一次没误开；回访留言卡没量过，读源码是纯展示、没有一处点击监听）
//
// 画上去的东西不持久：开过内嵌编辑器再点「继续复习」，内核重绘卡面，内容盒又变回 <pre>。所以除了订「面变了」，还订
// 「面里的内容动了」（模块 4 的跟踪器），每次都看一眼内容盒，变回 <pre> 了就重画。
//
// 渲染器抛错以后不马上重画（通审接缝后的审读意见 1）：render 抛错时照官方退回原文——换一个新的内容盒、里面放 <pre>。
// 不记一笔的话停不下来：换盒子是卡面里的节点增删，模块 4 的每面观察器收得到，下一帧来一次「面里的内容动了」；新盒子
// 第一个子元素又是 <pre>，按幂等的判法该画，于是又画、又抛（审读员量过：1.1 秒里渲染器被调 68 次，正常是 1 次）。
// 所以画失败时新做的那个内容盒记进 failedBoxes，扫到它在名单里就跳过。什么时候解禁（liftFailures）：只认「这个面真的变了」
// ——「面变了」（换了卡、退出编辑、翻面、面露出来）和兜一手的两个事件。「面里的内容动了」不解禁：自己退回原文换盒子
// 就会来这个信号，拿它解禁等于没禁。内核重绘卡面把内容盒换了的话，新盒子不在名单里，不用等解禁就能重画。
//
// 装上的时候把页面上已经有的面扫一遍（审读意见 2）：重载插件、不整页刷新的时候，当前这张卡早就在页面上了，出卡事件、
// 「面变了」都不会再来，不扫的话它上面的自绘块停在原文，翻到下一张才画。扫的是同一个 renderCardFaceCustomBlocks，
// 「画没画过」看的还是内容盒现在的样子，跟信号来时画的是同一套，不会出双份。
// 模式把关（模块 1 的 peekFlashMode）：回 v2-active 才扫；模式还没确定（探针在路上）、或者确定不是 v2-active，这回不扫，
// 等模式通知来了、是 v2-active 再扫这一回。信号来时照旧画，不看模式（原来就这样，这次没动）。
//
// 藏着的块不画（真机验收的检查 1）：反面（点了「显示答案」才出来的那部分）的自绘块，出卡那一下就已经在卡面里了，只是被内核藏着
// ——卡面根带着 card__block--hidesb 这类类名，内核的样式把答案部分 display:none（app/src/assets/scss/business/_card.scss:269-294，
// 列表、超级块、引述块、callout、标题之后各一条）。以前照画：渲染器只在画的那一下的下一帧量一次高度（readingPointCardRender.ts:119-121、
// annoNoteRender.ts:127-129），藏着的时候 scrollHeight、clientHeight 都是 0，「展开全文」钮不出；点了「显示答案」块露出来，可内容盒
// 早就不是 <pre>、没人再画，钮一直不出（验收员量的：显示答案前 0/0，显示答案后 412/144，钮还是藏着；显示答案以后重画一次，钮就
// 出来了）。现在跟「藏着的面先不画」一个道理：盒子量出来宽高都是 0 的块这一轮跳过，留着一盒 <pre>。露出来那一下卡面根的类名变了
// （showFlashcardAnswer，app/src/card/flashcardMode.ts:99-104），模块 4 的每面观察器收得到，兜一手的
// flashcard-review-answer-revealed 也来（flashcardV2Session.ts:2217-2233），那时才画，量到的高度才是真的。
//
// 3.8 及更早的思源上没有新复习界面，这里订的事件一个都不会来，装上时那一遍扫描模式也不是 v2-active、根本不扫，官方渲染照旧。
// ⚠文件顶层不碰 window、document：番茄的契约测试跑在 node 里，顶层一碰就炸。本文件自己只读 DOM、不发请求
//   （peekFlashMode 在模式缓存过期时会让模块 1 顺手发一次探针，那是模块 1 的事）。
import type { EventBus } from "siyuan";
import { debugLog } from "./logUtils";
import { onFlashModeChanged, peekFlashMode, type FlashMode } from "./flashMode";
import {
    listReviewSurfaces, onReviewSurfaceChange, onReviewSurfaceDomChange, type ReviewSurface,
} from "./reviewSurface";

/** 卡面上还没画的自绘块：内核给它留的只有 data-info（谁注册的哪种块） */
const BLOCK_SEL = '[data-type="NodeCustomBlock"][data-info]';
/** 卡面里开的内嵌编辑器的容器。没编辑时它也一直在（藏着、里面是空的）；里面的块官方渲染本来就好使，不归这里画 */
const INLINE_EDITOR_SEL = "[data-flashcard-inline-editor]";
const CONTENT_CLASS = "custom-block__content";
const ATTR_CLASS = "protyle-attr";
/** 卡面通道画上去以后记在块元素上的标记，值 = info + "|" + content。只给别的代码认「这块是谁画的」，幂等不看它 */
const MARK_ATTR = "data-tomato-cardface";
/** 画失败过的内容盒（render 抛错、退回原文时新做的那个，见文件头）。盒子还在这份名单里 = 这一块这一轮不再重画。
 *  WeakSet：盒子从页面上拿掉以后不用谁记得清 */
const failedBoxes = new WeakSet<HTMLElement>();

/** 渲染器的调用面（官方 ICustomBlockRenderOptions，customBlockRender.ts:1-7）。返回的卸载函数这里不接，理由见 paintBlock */
type BlockRender = (options: { element: HTMLElement; content: string; setContent: (content: string) => boolean }) => unknown;

/** 从 data-info 里取出块类型（照抄 customBlockRender.ts:40-54 的 decodeCustomBlockInfo）：形如
 *  encodeURIComponent(插件名) + "/" + encodeURIComponent(块类型)，中间有且只有一个斜杠。解析不出来回 undefined */
function blockTypeOf(info: string): string | undefined {
    const separator = info.indexOf("/");
    if (separator < 1 || separator !== info.lastIndexOf("/") || separator === info.length - 1) return undefined;
    try {
        const pluginName = decodeURIComponent(info.slice(0, separator));
        const blockType = decodeURIComponent(info.slice(separator + 1));
        if (pluginName && blockType) return blockType;
    } catch {
        return undefined;
    }
    return undefined;
}

/** 某个插件注册的渲染器里，画这种块的那个；没注册、或者注册的不是带 render 的对象，回 undefined */
function renderOf(renders: Record<string, unknown> | null | undefined, blockType: string): BlockRender | undefined {
    const entry = renders?.[blockType];
    const render = entry && typeof entry === "object" ? (entry as { render?: unknown }).render : undefined;
    return typeof render === "function" ? render as BlockRender : undefined;
}

/** 块元素直接子元素里的内容盒；没有回 null */
function contentBoxOf(element: HTMLElement): HTMLElement | null {
    const box = Array.from(element.children).find(item => item.classList.contains(CONTENT_CLASS));
    return (box as HTMLElement | undefined) ?? null;
}

/** 找内容盒，没有就建一个、插在 .protyle-attr 前面（官方 getContentElement，customBlockRender.ts:63-73） */
function getContentElement(element: HTMLElement): HTMLElement {
    const found = contentBoxOf(element);
    if (found) return found;
    const contentElement = element.ownerDocument.createElement("div");
    contentElement.className = CONTENT_CLASS;
    const attrElement = Array.from(element.children).find(item => item.classList.contains(ATTR_CLASS));
    element.insertBefore(contentElement, attrElement || null);
    return contentElement;
}

/** 退回内核兜底的样子：换一个新的内容盒，里面放 <pre>content</pre>（官方 renderFallback，customBlockRender.ts:75-86、:105-110）。
 *  回新做的那个内容盒 */
function renderFallback(element: HTMLElement, content: string): HTMLElement {
    const attrElement = Array.from(element.children).find(item => item.classList.contains(ATTR_CLASS));
    Array.from(element.children).forEach(item => {
        if (item !== attrElement) {
            item.remove();
        }
    });
    const contentElement = element.ownerDocument.createElement("div");
    contentElement.className = CONTENT_CLASS;
    element.insertBefore(contentElement, attrElement || null);
    const preElement = element.ownerDocument.createElement("pre");
    preElement.textContent = content;
    contentElement.append(preElement);
    return contentElement;
}

/** 这个面真的变了（「面变了」、兜一手的两个事件）：它里面画失败过的块解禁，扫到会再试。
 *  按块元素现在的内容盒来解：名单里记的是盒子，盒子还是退回原文那一个才解得掉；内核已经换了盒子的话，新盒子本来就不在名单里 */
function liftFailures(session: HTMLElement): void {
    if (!session || typeof session.querySelectorAll !== "function") return;
    for (const element of Array.from(session.querySelectorAll<HTMLElement>(BLOCK_SEL))) {
        const box = contentBoxOf(element);
        if (box) failedBoxes.delete(box);
    }
}

/** 画一个块。画成了回 true。 */
function paintBlock(element: HTMLElement, render: BlockRender): boolean {
    const info = element.getAttribute("data-info") || "";
    const content = element.getAttribute("data-content") || ""; // 原样用，不解码，官方就是这么取的
    const contentElement = getContentElement(element);
    contentElement.replaceChildren();
    try {
        // setContent 回 false = 官方「根没准备好」时的行为（customBlockRender.ts:154-158）：卡面不是编辑器，改不了块内容。
        // render 返回的卸载函数不接：这里画的五个渲染器（reading-point、anno-note、anno-chat、tail-card、visit-note）注册的 render
        // 都不返回东西，没有可调的卸载函数。以后哪个渲染器的 render 返回了卸载函数，要记得回到这里接上，不然它不会被调
        render({ element: contentElement, content, setContent: () => false });
    } catch (error) {
        debugLog("cardFaceRender", `卡面上的自绘块 ${info} 画不出来，退回原文（等这个面真的变了再试）: ${error}`, "cardface");
        // 退回原文时新做的内容盒记进名单：下一帧「面里的内容动了」再来，扫到它不再画（见文件头）
        failedBoxes.add(renderFallback(element, content));
        // 这一块现在是内核兜底的样子，不是卡面通道画的：上一次画成功时记的标记别留着（有标记 = 现在是这里画的）
        element.removeAttribute(MARK_ATTR);
        return false;
    }
    element.setAttribute(MARK_ATTR, `${info}|${content}`);
    return true;
}

/** 这一块现在露不露着：盒子的宽、高都是 0 就是藏着（display:none 的元素量出来全是 0）。量的是块元素自己的盒子，不看它自己的样式：
 *  内核藏答案的办法有好几种（见文件头），有的藏的是外层容器（callout、列表那两种），块元素自己还是 display:block（3.9.0 上量过）。
 *  也不认内核的类名，以后再加一种藏法这里不用跟着改。宽、高有一项不是 0 就算露着——判成「藏着」的代价大（这一轮不画，得等
 *  下一个信号才补），判成「露着」最坏就是回到改之前的样子 */
function isBlockShown(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 || rect.height > 0;
}

/** 把 scope 里还没画的自绘块画出来，返回这次画了几个。renders = 某个插件自己的 plugin.customBlockRenders。
 *  「还没画」看内容盒现在的样子：没有内容盒，或者内容盒的第一个子元素是内核兜底的 <pre>，才画；盒子里已经是别的（画上了
 *  插件的东西）就跳过。不看元素上的 data-tomato-cardface——内核重绘卡面以后标记还在，盒子里却变回了 <pre>，按标记跳过就
 *  再也没人画了（03 修订 5-1）。
 *  画失败过的内容盒（在 failedBoxes 里）也跳过：盒子里虽然是 <pre>，再画还是抛，等这个面真的变了（liftFailures）才再试。
 *  块类型不在这个插件的 renders 里、info 解析不出来的都不管（各管各的）。
 *  [data-flashcard-inline-editor] 里面的不碰：那里的官方渲染本来就好使。答案面里要是也有自绘块：露着的，同一次扫描会带到；
 *  还藏着的（反面在「显示答案」以前）这一轮不画，留着一盒 <pre>，等它露出来、下一个信号来了再画（见文件头） */
export function renderCardFaceCustomBlocks(scope: HTMLElement, renders: Record<string, unknown>): number {
    if (!scope || typeof scope.querySelectorAll !== "function" || !renders) return 0;
    let painted = 0;
    for (const element of Array.from(scope.querySelectorAll<HTMLElement>(BLOCK_SEL))) {
        if (element.closest(INLINE_EDITOR_SEL)) continue;
        const box = contentBoxOf(element);
        // 这个盒子是上一次画失败、退回原文时新做的：不再画，等这个面真的变了（liftFailures）才再试
        if (box && failedBoxes.has(box)) continue;
        // 盒子里已经有东西（不是 <pre>）就是画过了。盒子在、里面空着也算画过了，不去动它
        if (box && box.firstElementChild?.tagName !== "PRE") continue;
        const info = element.getAttribute("data-info") || "";
        const blockType = blockTypeOf(info);
        const render = blockType ? renderOf(renders, blockType) : undefined;
        if (!render) continue;
        // 藏着的块这一轮不画，等它露出来（见文件头）。排在查渲染器后面：不是这个插件画的块，不用为它去量盒子（量盒子要排版）
        if (!isBlockShown(element)) continue;
        if (paintBlock(element, render)) painted++;
    }
    return painted;
}

/** 对一批面各画一遍。没了的面跳过；藏着的面先不画——渲染器里量高度那一步要在露着的时候才量得到（readingPointCardRender.ts:119-121，
 *  renderCard 末尾那个 requestAnimationFrame，「展开全文」靠它），面露出来会再来一次「面变了」，那时才画。开着内嵌编辑器的面也不画：
 *  编辑的时候内核把整块卡面藏起来（[data-flashcard-face] 加 fn__none，flashcardV2InlineEditor.ts:108），同样量不到；退出时会话根的
 *  editing 类一去掉就有「面变了」，那时才画。「在不在编辑」只看会话根带不带 card__v2-session--editing 类，不看那个容器在不在
 *  （[data-flashcard-inline-editor] 没编辑时也一直在，03 修订 5-3）。面露着、面里有的块藏着（反面在「显示答案」以前）是同样的道理，
 *  那一层在 renderCardFaceCustomBlocks 里判（见文件头「藏着的块不画」）。
 *  lift = 这次算不算「这个面真的变了」：算的话，先把它里面画失败过的块解禁（liftFailures）再画。「面变了」、兜一手的两个事件
 *  传 true；「面里的内容动了」传 false（见文件头）。 */
function paintSurfaces(changed: ReviewSurface[], renders: Record<string, unknown>, lift: boolean): void {
    for (const surface of changed ?? []) {
        if (!surface || surface.gone || !surface.visible || surface.editing) continue;
        if (lift) liftFailures(surface.session);
        try {
            renderCardFaceCustomBlocks(surface.session, renders);
        } catch (error) {
            // 这个回调是从事件总线上来的：面里的东西画不出来，不能连累后面的事
            debugLog("cardFaceRender", `给复习面画自绘块出错: ${error}`, "cardface");
        }
    }
}

/** 把页面上现有的复习面都过一遍：兜一手的两个事件来了、还有装上的时候，都走它。都按「真的变了」算，画失败过的块解禁。 */
function scanSurfaces(renders: Record<string, unknown>): void {
    try {
        paintSurfaces(listReviewSurfaces(), renders, true);
    } catch (error) {
        // 这个函数是思源发事件的时候同步调的（flashcardV2Session.ts:915-918）、插件 onload 里也调：出错不能冒回去
        debugLog("cardFaceRender", `列复习面出错，这一轮没画: ${error}`, "cardface");
    }
}

/** 装过的总线。同一条总线只装一次：番茄三个渲染器的注册函数各调一次，传的是同一条总线、同一张表，谁先注册谁装 */
const installedBuses = new WeakSet<EventBus>();

/** 装上：订「面变了」（onReviewSurfaceChange）和「面里的内容动了」（onReviewSurfaceDomChange），对每个变了的面调
 *  renderCardFaceCustomBlocks；另外直接订 flashcard-review-card-shown、flashcard-review-answer-revealed 兜一手
 *  （事件不带 DOM 元素，来了就把页面上露着的面都画一遍）。装的时候顺手把页面上已经有的面扫一遍（见文件头）。
 *  renders 传插件自己整张 customBlockRenders，所以这个插件注册的每种自绘块都带上，用的时候才按块类型去查，后注册的也来得及。
 *  同一条总线只装一次。订阅全挂在传进来的这条 eventBus 上：插件卸载、重载时思源销毁总线，回调自动失效——注册函数
 *  不用接返回值，也没有谁去调卸载函数；重载以后是一条新总线，会再装一次。返回的函数只给同一个实例里想中途不装的地方用。 */
export function installCardFaceRenderer(eventBus: EventBus, renders: Record<string, unknown>): () => void {
    if (!eventBus || typeof eventBus.on !== "function" || !renders) return () => { };
    if (installedBuses.has(eventBus)) {
        // 这条总线装过了：是同一个插件的另一个渲染器这时候才注册进来（番茄 index.ts:806-812 三个是挨着调的）。订阅不重复挂；
        // 但装的时候扫的那一遍还查不到它这种块（那会儿它没在表里），模式对得上就再扫一遍补上
        if (peekFlashMode() === "v2-active") scanSurfaces(renders);
        return () => { };
    }
    installedBuses.add(eventBus);
    const paintShown = () => scanSurfaces(renders);
    eventBus.on("flashcard-review-card-shown", paintShown);
    eventBus.on("flashcard-review-answer-revealed", paintShown);
    // 「面变了」= 换了卡、退出编辑、翻面、面露出来这些，算真的变了：画失败过的块解禁再画。
    // 「面里的内容动了」不解禁：自己退回原文换盒子也会来这个信号，拿它解禁又是每帧画一次（见文件头）
    const paintChanged = (changed: ReviewSurface[]) => paintSurfaces(changed, renders, true);
    const paintDom = (changed: ReviewSurface[]) => paintSurfaces(changed, renders, false);
    const offChange = onReviewSurfaceChange(eventBus, paintChanged);
    const offDom = onReviewSurfaceDomChange(eventBus, paintDom);
    // 装上的时候页面上已经有的面扫一遍，模式是 v2-active 才扫（见文件头）
    let offMode = (): void => { };
    if (peekFlashMode() === "v2-active") {
        scanSurfaces(renders);
    } else {
        // 模式还没确定（探针在路上）、或者确定不是 v2-active：这回不扫，等模式通知来了、是 v2-active 再扫。
        // 通知里的 v2-active 一定是确定结论：模块 1 的占位值只可能是 legacy-kernel，沿用旧值的那种不通知（flashMode.ts 的 applyOutcome）
        const onMode = (mode: FlashMode) => {
            if (mode !== "v2-active") return;
            offMode();    // 只等这一回。以后模式再来回变，页面上有的面交给信号那两条路
            scanSurfaces(renders);
        };
        offMode = onFlashModeChanged(eventBus, onMode);
    }
    return () => {
        offChange();
        offDom();
        offMode();
        eventBus.off("flashcard-review-card-shown", paintShown);
        eventBus.off("flashcard-review-answer-revealed", paintShown);
        installedBuses.delete(eventBus);
    };
}
