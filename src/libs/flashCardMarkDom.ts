// 闪卡页面标记：看块元素上的属性认卡、加卡撤卡以后自己改页面标记。只看 DOM、不发请求。
// 为什么要它：思源 3.9.0 认卡改看块元素上的 data-flashcard-source（活卡 "true"、有 custom-riff-decks
// 可不是活卡 "false"、否则不写——kernel/model/flashcard_v2.go:80-88），3.8 及更早只有 custom-riff-decks。
// 判法按模式的结论分两档，两档都是两个属性一起看；3.8 的页面上没有 data-flashcard-source，自动等于原来的判据：
//  · 按 v2 判（探到 v2-active；还没探过；探不出来先顶着的占位值）："true" 算卡、"false" 不算卡；
//  · 按老判据（探到了确定的非 Active：3.8〔探针拿到的是「接口不存在」——HTTP 404，或者 200 加空正文〕、Legacy、
//    Preparing、LegacyDiverged）："false" 不认、当没有
//    这个属性——块上有 custom-riff-decks 就算卡。因为这个属性在非 Active 的 3.9.0 上不代表「不是卡」：内核闪卡
//    还在后台加载的那一小段里读进来的文档，块上全带 pending；加载完官方前端批量问一次 getSourceBlockIDs，
//    这个接口在非 Active 下一律回空（kernel/model/flashcard_v2.go:49-78），块上有 custom-riff-decks 的就被写成
//    "false"（app/src/card/flashcardV2Badge.ts:14-38、:156-163），编辑这块时官方还按块号把旧标记抄到新块上
//    （同文件 :135-146）。信了它，老卡就被判成不是卡。
// 只引同模块的 flashMode.ts（判模式要同步读一次缓存）和更底层的 siyuanApi.ts，不依赖后面的模块；接口层的 addCards、
// unmakeByBlocks 直接用这里的东西（libs/flashCardMark.ts 原样转出一份）。设计稿=01 的 3.1、3.2，03 修订 1-6。
// 发请求只有一处：syncCardMark 写完页面标记，让思源把角标重画一遍（见那个函数）。老接口封装（siyuanApi.ts 的
// addRiffCards、removeRiffCards）制卡、撤卡后要调 syncCardMark，可它不能引这个文件，所以这个文件加载时把自己登记到
// 它留的槽里（文件末尾）。
import { isLegacyKernelConfirmed, peekFlashMode } from "./flashMode";
import { registerCardMarkSync, siyuan } from "./siyuanApi";

const SOURCE_ATTR = "data-flashcard-source";
const DECKS_ATTR = "custom-riff-decks";

/** 按 v2 判的时候「全页面找卡块」的选择器：新卡（data-flashcard-source="true"）和老卡（有 custom-riff-decks）都选得到；
 *  data-flashcard-source="false" 的（有属性但不是卡的块，取消过制卡）选不到。 */
const SELECTOR_V2 = '[data-flashcard-source="true"], [custom-riff-decks]:not([data-flashcard-source="false"])';
/** 按老判据的时候的：等于 3.8 的老选择器，另外带上 data-flashcard-source="true" 的（和 cardMarkOf 认卡的口径对齐；
 *  3.8 的页面上没有这个属性，等于只有 [custom-riff-decks]）。 */
const SELECTOR_OLD = '[data-flashcard-source="true"], [custom-riff-decks]';

/** 是不是「探到了确定的、不是 v2-active 的结论」：3.8（探针拿到的是「接口不存在」——HTTP 404，或者 200 加空正文）、
 *  Legacy、Preparing / LegacyDiverged。
 *  下面两种不算，这会儿 cardMarkOf、cardBlockSelector 按 v2 判：
 *   · 还没探过（peekFlashMode() 是 null：插件刚加载、探针还没回来那一下，通常几十毫秒——内核刚启动时探针要等
 *     闪卡加载完才回，会久一些；缓存刚被作废也是 null）；
 *   · 探不出来先顶着的占位值（模式字符串是 legacy-kernel，可它不算确定的 3.8，isLegacyKernelConfirmed() 是 false）。
 *  为什么没结论时不按老判据：认卡这件事在 3.8 的页面上跟 data-flashcard-source 无关（页面上没有它），所以「没结论」
 *  不用退回老做法；3.9.0 上闪卡用户绝大多数时候是 Active，按 Active 猜最准。要是按老判据猜，Active 内核上每次
 *  刚加载的那一小段，取消过制卡的块（false 加旧属性）会被初扫捞进去——按钮条挂上去就没人摘（模块 7 的 addBtns
 *  只加不摘）。反过来（非 Active 内核、那一小段里按 v2 判）最多是启动那会儿读进来的老卡晚几十毫秒才认出来，
 *  模式一落定，订了 onFlashModeChanged 的重扫一遍就补上。 */
function settledNotV2Active(): boolean {
    const mode = peekFlashMode();
    return mode === "v2-legacy" || mode === "v2-pending"
        || (mode === "legacy-kernel" && isLegacyKernelConfirmed());
}

/** 块元素上是什么标记（下面是按 v2 判时的答法；按老判据时只有 "false" 那一行不同，见最后一行）：
 *  "true"   data-flashcard-source="true"                                   → 算卡（3.9.0 Active 下的活卡，含升级前的老卡）
 *  "false"  data-flashcard-source="false"（有没有 custom-riff-decks 都一样）  → 不算卡（取消过制卡）
 *  "legacy" 没有 data-flashcard-source（或者是 "pending"），块上有 custom-riff-decks → 算卡（3.8 及更早、3.9.0 Legacy 状态、升级前的老卡）
 *  "none"   两个都算不上                                                     → 光看页面不知道（接口刚加了卡、文档还没重开；嵌入块里的卡）
 *  按老判据时 "false" 不认，当没有这个属性：块上有 custom-riff-decks 答 "legacy"，没有答 "none"。 */
export function cardMarkOf(el: Element | null): "true" | "false" | "legacy" | "none" {
    if (!el || typeof el.getAttribute !== "function") return "none";
    const source = el.getAttribute(SOURCE_ATTR);
    if (source === "true") return "true";
    // "false" 只有按 v2 判时才是真的「不是卡」（理由见文件头）
    if (source === "false" && !settledNotV2Active()) return "false";
    // 走到这儿的是：没有这个属性、是 "pending"、或者按老判据时的 "false"。都照「没有这个属性」答。
    // pending 是内核闪卡还没加载完的那几秒里渲染出来的块全带的值（kernel/model/render.go:334-355），前端随后批量问一次
    // getSourceBlockIDs 改成最终值（app/src/card/flashcardV2Badge.ts）。不许把 pending 当成「不是卡」——那几秒里老卡的金条会闪掉
    return el.hasAttribute(DECKS_ATTR) ? "legacy" : "none";
}

/** 块元素算不算卡：cardMarkOf 是 "true" 或 "legacy" 才算。 */
export function isCardBlockEl(el: Element | null): boolean {
    const mark = cardMarkOf(el);
    return mark === "true" || mark === "legacy";
}

/** 当前判法下「全页面找卡块」的选择器，观察器初扫、编号都用它。每次用的时候现取，别存起来——判法跟着模式的结论走，
 *  结论会变（现取很便宜，只读一下 window 上的缓存）。按 v2 判用 SELECTOR_V2，按老判据用 SELECTOR_OLD
 *  （等于 3.8 的老选择器）。不管哪种判法，它选到的和 isCardBlockEl 判是卡的永远是同一批。
 *  写死在样式表里的规则不用这个函数：照 02 的 24 行那样并列加（老规则留着，另加一条 data-flashcard-source="true" 的）。 */
export function cardBlockSelector(): string {
    return settledNotV2Active() ? SELECTOR_OLD : SELECTOR_V2;
}

/** 加卡、撤卡之后自己改页面标记（接口加卡后页面上不会马上出标记，要重开文档才有），改完让思源把角标重画一遍。
 *  isCard 为 true：块元素设 data-flashcard-source="true"；
 *  isCard 为 false：v2-active 下、有 custom-riff-decks 就设 "false"，没有就删掉这个属性；不是 v2-active 一律删掉。
 *  对每个块号找标题元素（.protyle-title[data-node-id=X]）和正文块（.protyle-wysiwyg [data-node-id=X]），
 *  跳过 .card__v2-session 里面的（卡面是快照，不归这里管）——照抄官方制卡后的同步写法（app/src/card/makeCard.ts:60-75）。
 *  写标记只在 v2-active 下做（这儿要的是确定的 v2-active，没结论时不写）：3.8 的内核不认这个属性，写了撤卡以后
 *  没人清。清标记随时可以做：3.8 上块没有这个属性，等于没做——所以「有 custom-riff-decks 就设 false」那一小支
 *  也只在 v2-active 下做，别的模式下一律走「删掉」，3.8 上才真的什么都不写。
 *  角标（块右下角的闪卡小图标，点开是官方菜单）是思源自己画的，只认页面标记：标记写完让思源照新的标记重画一遍——
 *  加卡出角标，撤卡摘角标；思源不画的情形（精简模式、发布态、加密笔记本、嵌入块里）它自己不画，这里不管。
 *  只让页面上真找到、改过的块重画（没渲染出来的块没有角标可画），只在 v2-active 下叫（3.8 没有角标）。
 *  重画怎么叫、为什么这么叫见 siyuan.redrawFlashcardBadges。 */
export function syncCardMark(blockIDs: string[], isCard: boolean, scope?: ParentNode): void {
    const v2 = peekFlashMode() === "v2-active";
    if (isCard && !v2) return;
    const root = scope ?? (typeof document !== "undefined" ? document : null);
    if (!root) return;
    const ids = new Set((blockIDs ?? []).filter(id => !!id));
    if (ids.size === 0) return;
    // 页面上真找到、改过的块号：让思源重画角标只要这些
    const touched = new Set<string>();
    // 块号不拼进选择器（块号里带引号之类的怪字符会把选择器弄坏），先按范围查出来、再按 data-node-id 挑
    root.querySelectorAll(".protyle-title[data-node-id], .protyle-wysiwyg [data-node-id]").forEach(el => {
        if (!ids.has(el.getAttribute("data-node-id") ?? "")) return;
        if (el.closest(".card__v2-session")) return;    // 卡面是快照，不归这里管
        if (isCard) {
            el.setAttribute(SOURCE_ATTR, "true");
        } else if (v2 && el.hasAttribute(DECKS_ATTR)) {
            el.setAttribute(SOURCE_ATTR, "false");
        } else {
            el.removeAttribute(SOURCE_ATTR);
        }
        touched.add(el.getAttribute("data-node-id") ?? "");
    });
    if (v2 && touched.size > 0) void siyuan.redrawFlashcardBadges([...touched]);
}

/** 这些块已经是卡，可页面上还没卡源标记的，把标记补上（顺带让思源出角标）。⇧F8「整篇文档制卡」查缺补漏时用：已经是卡的
 *  块本来直接跳过，可它们里有番茄或老接口制的卡，页面标记当初没当场写上，金条和角标要重开文档才出。
 *  只在确定的 v2-active 下做；页面上已经有标记的块不动、不叫思源重画；没渲染出来的块不用管。 */
export function markMissingCardMark(blockIDs: string[]): void {
    if (peekFlashMode() !== "v2-active") return;
    const root = typeof document !== "undefined" ? document : null;
    if (!root) return;
    const ids = new Set((blockIDs ?? []).filter(id => !!id));
    if (ids.size === 0) return;
    const touched = new Set<string>();
    root.querySelectorAll(".protyle-title[data-node-id], .protyle-wysiwyg [data-node-id]").forEach(el => {
        const id = el.getAttribute("data-node-id") ?? "";
        if (!ids.has(id)) return;
        if (el.closest(".card__v2-session")) return;    // 卡面是快照，不归这里管
        if (el.getAttribute(SOURCE_ATTR) === "true") return;
        el.setAttribute(SOURCE_ATTR, "true");
        touched.add(id);
    });
    if (touched.size > 0) void siyuan.redrawFlashcardBadges([...touched]);
}

// 把自己登记给 siyuanApi.ts 的老接口封装：addRiffCards、removeRiffCards 制卡、撤卡成功后走这里补页面标记和角标。
// 只在确定的 v2-active 下做——3.8 上老接口制卡以后金条是内核自己出的，这里一个字不写，行为跟原来一样。
registerCardMarkSync((blockIDs, isCard) => {
    if (peekFlashMode() !== "v2-active") return;
    syncCardMark(blockIDs, isCard);
}, () => peekFlashMode() === "v2-active");
