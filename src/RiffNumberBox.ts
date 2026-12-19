// RiffNumberBox —— 闪卡编号（GitHub issue #84：卡多时方便定位与编辑）。
//
// 形态两处（单一开关 cardBoxRiffNumber「显示闪卡编号」控制，默认关）：
// 1. 块编号：每个闪卡块（IAL 有 custom-riff-decks；思源 3.9.0 新机制下另认块元素上的
//    data-flashcard-source，见文末「思源 3.9.0 新机制」一段）左上角小灰色圆圈序号。
//    编号=全文顺序号（#84 三轮修正）：打开文档时读 .sy 块树（/api/file/getFile）
//    DFS 滤持卡块得有序 id 表（Children 数组序=文档顺序，文档顺序唯一可靠源——
//    blocks 表 sort 列恒 10、getTreeRiffCards 卡序=deck 存储序，均不可用；.sy 每
//    块 Properties 即 IAL 直接判卡，子文档独立文件天然不含），在场块一律查表取
//    号。旧实现按在场 DOM 连号——编辑器动态加载只挂载视口附近块，长文档滚动换
//    批就重排错号（上滚接号、进度条跳转从 1 重编），查表后滚到哪段号都是全文
//    口径稳定号。失效：制卡属性突变（custom-riff-decks、data-flashcard-source；
//    制卡/删卡/属性行重写）标脏
//    重拉 + 在场号序非单调递增兜底（移动块不改属性、childList 与滚动加载同源不
//    可区分，靠序关系检测）。口径=一个闪卡块占一个号（不论该块几张卡）；嵌套闪
//    卡（列表父子块都是卡）按 DFS 序一并连号。仅编辑器内显示——复习界面/悬浮预
//    览/搜索预览/反链面板内的 protyle 走 TitleRiffBox 同款环境守卫链不挂
//    （isCardUI 判定复用）。
// 2. 标题栏总数：文档标题属性行（.protyle-title .protyle-attr）显示本文档闪卡
//    总数（iconNumber + N，tooltip 说明口径）。口径=内核 getTreeRiffCards 的
//    total（思源 3.9.0 新机制下换成 countCardsByDoc，口径相同）——官方复习界面「文档卡数」同款：含子文档、按张计数（一块可有多张卡：
//    图片挖空/一块多卡组）。#84 二轮修复：旧实现按 DOM 已挂载块数（noOf.size）
//    计数，长文档动态加载下未挂载块漏计+一块多卡按 1 计，双双偏少。总数与编号表
//    同一次异步拉取、同缓存条目，失效只看 rootID+标脏（#84 三轮：旧按 rootID+
//    挂载块数失效，动态加载滚一次挂载数变一次=滚动风暴重查，编号改查表后挂载数
//    不再参与失效）；块编号按块连号（定位用），编号上限可小于总数（按张计），两
//    口径刻意不同。显隐门复用 TitleRiffBox 同款：只读模式/加密笔记本/「显示书签
//    图标」关闭（属性行唯一 opacity:1 通道关闭）时不注入（跟 #82 复习按钮同一
//    套门）。
//
// DOM 注入配方（先例：CardPriorityBar 挂块 .protyle-attr=内核序列化安全区，DOM
// 不进内核保存链）：编号徽标挂块属性行首（prepend 恒居行最左），CSS 把含徽标的
// 属性行重锚块左上（cardPriBarPos left-top 档同构）；徽标样式全走 --b3-* 主题
// 变量（暗色主题自动跟随）。样式表本模块自管（带标记注入、onload 清旧重注、
// onunload 摘除），不进 cssStyle.ts 的 load_* 注册表——编号 CSS 不依赖开关值
// （选择器 :has(.tomato-riff-no) 限定，零徽标时零效果），开关只控徽标挂/摘。
//
// 重排触发：四个高频 protyle 事件（events 基建自带 per-protyle 300ms trailing
// debounce）+ MutationObserver（attributes custom-riff-decks / childList，全 body
// 深观察 attributeFilter 收窄同 CardPriorityBox；自派发回调 300ms trailing
// debounce 后对全部打开编辑器重排）。重排走 diff（同代徽标值不变零写入、跨代/
// 失宿主才摘挂），稳定态零 DOM 写入=observer 不自激。
//
// 思源 3.9.0 新机制（v2-active）下的分流（设计 01 的 3.1、02 的 22-24 行；3.8 及更早
// 一行不变，老路都是原代码原样包进箭头函数）：
//  · 页面上选卡块：不再写死 [custom-riff-decks]，换成 cardBlockSelector()——每次扫的时候
//    现取（判法跟着模式的结论走：新做的卡块上只有 data-flashcard-source="true"，没有旧属性）；
//    观察器 attributeFilter 多放行 data-flashcard-source（内核右键「块闪卡」制卡、官方取消制卡、
//    番茄自己改标记都只动这个属性，不放行的话制了卡编号和标题栏总数都不动）。
//  · 「哪些块是卡」、标题栏总数：.sy 文件的 Properties 里只有升级前的老属性，新接口制的卡
//    在里面看不出来——新路上改问接口（queryCardsByDoc / countCardsByDoc，带三开关：升级前按
//    属性连号、总数里暂停搁置的卡照样算，默认口径不回它们会断号）。.sy 的 DFS 照旧，只是
//    「在卡块集合里」才连号。
//  · 认卡照旧靠块元素上的属性、不另加订阅、不加校正（12-14 主会话定的）：官方复习界面移除卡
//    以后块上的标记要留到文档重渲染，纠错归模块 7（它改了标记 → 这边的观察器标脏 → 重排时
//    摘徽标、后面的号往前挪，编号表和标题栏总数趁这次重排重新问接口）。
import { IProtyle, Protyle } from "siyuan";
import type { EventBus } from "siyuan";
import { EventType, events } from "./libs/Events";
import { getOpenedEditors, icon, isBacklinkUI, isCardUI, isPopoverUI, isSearchUI } from "./libs/utils";
import { cardBoxCheckbox, cardBoxRiffNumber } from "./libs/stores";
import { tomatoI18n } from "./tomatoI18n";
import { debugLog } from "./libs/logUtils";
import { siyuan } from "./libs/siyuanApi";
import { CUSTOM_RIFF_DECKS, TOMATO_BK_IGNORE } from "./libs/gconst";
import { cardBlockSelector } from "./libs/flashCardMarkDom";
import { onFlashModeChanged, withV2 } from "./libs/flashMode";
import { countCardsByDoc, queryCardsByDoc, THREE_SWITCHES_ON } from "./libs/flashApi";

/** 块元素上的卡源标记（思源 3.9.0 新机制的页面标记，libs/flashCardMarkDom.ts 同名常量） */
const FLASHCARD_SOURCE_ATTR = "data-flashcard-source";

// 代际标记（TitleRiffBox.ts 同款配方）：插件 reload 整轮重跑模块顶层，旧实例
// in-flight（debounce 落地）handler 可能在新实例清场之后注入——徽标/总数带代际
// 属性，发现异代旧物就地摘除换新，防跨代残留（盐前缀键防跨插件撞名）。
const gGen = globalThis as { __tomato_zZmqus5PtYRi_riffNoGen?: number };
const RIFF_NO_GEN = String((gGen.__tomato_zZmqus5PtYRi_riffNoGen = (gGen.__tomato_zZmqus5PtYRi_riffNoGen ?? 0) + 1));

// 注入物 DOM 标记属性（幂等判定/全量清场用；单模块消费，不进 gconst 公共清单）
const RIFF_NO_ADD = "data-tomato-riff-no";    // 块编号徽标（值=代际；徽标序号走 dataset）
const RIFF_CNT_ADD = "data-tomato-riff-count"; // 标题栏总数（值=代际）
const RIFF_NO_STYLE = "data-tomato-riffno-style"; // 自管样式表标记

/** 全量摘除本插件注入的编号徽标与标题栏总数（任意代际）。onload 先清上一代残留、
 *  onunload 收尾、开关关闭即时生效共用 */
function removeAllRiffNumbers() {
    document.querySelectorAll(`[${RIFF_NO_ADD}],[${RIFF_CNT_ADD}]`).forEach(e => e.remove());
}

/** 本模块样式表自管（cssStyle.ts 的 appendTomatoStyle 是私有且走 load_* 注册表；
 *  这里独立标记注入/清场，生命周期与模块对齐） */
function injectRiffNoStyle() {
    document.querySelectorAll(`style[${RIFF_NO_STYLE}]`).forEach(e => e.remove());
    const style = document.createElement("style");
    style.setAttribute(RIFF_NO_STYLE, "");
    style.textContent = `
/* 含编号徽标的闪卡块属性行常显：内核属性行基线 opacity:0（_attr.scss:6，hover
   才显），徽标要求常显——父级透明度合成子元素无法穿透，必须整行 opacity:1；
   同行原生书签/命名图标随之常显的副作用与 cardPriBarPos 非默认档先例一致。
   下面三条规则都是「老选择器留着、并列加一份 div[data-flashcard-source="true"]」：
   思源 3.9.0 新机制下新做的卡块上只有这个卡源标记、没有 custom-riff-decks，只写老选择器
   的话徽标挂上了样式也不命中（不常显、不靠左）。样式表里写不了运行时的判法，不走
   cardBlockSelector()；3.8 及更早的页面上没有这个属性，并列的那份自然不命中。
   徽标只挂在卡块上（选择器里的 :has(.tomato-riff-no) 限定了），取消过制卡的块
   （data-flashcard-source="false"）上没有徽标，这两份都不命中 */
div[custom-riff-decks] > .protyle-attr:has(.tomato-riff-no),
div[data-flashcard-source="true"] > .protyle-attr:has(.tomato-riff-no) {
    opacity: 1 !important;
}
/* 重锚块左上恒定（#84 三轮）：left:0 right:auto，top 保持内核 -12px 悬空块上
   边线。旧版 :not(:has([cardPriBar])) 避让优先级条=行随条位置档跳位，用户实测
   开优先级后编号圈跑到右侧，位置不稳定不可接受——改恒左锚。同住属性行的
   CardPriorityBar 按钮条（mount 恒 appendChild 行尾）自然排在徽标右侧同处左上
   区，cardPriBarPos=left-top 档条规则与本品同向 left:0 无冲突；right 档（默认，
   零注入）下条随行到左上=该组合的已知行为变化 */
div[custom-riff-decks] > .protyle-attr:has(.tomato-riff-no),
div[data-flashcard-source="true"] > .protyle-attr:has(.tomato-riff-no) {
    left: 0 !important;
    right: auto !important;
}
/* 小灰色圆圈编号徽标：色值/底色全 --b3-* 主题变量（暗色自动跟随），等宽数字。
   居中配方（#84 三轮用户截图实锤数字偏左上后迭代）：不用 inline-flex——匿名
   文本 flex item 的墨迹盒在主轴贴 padding 左缘（justify-center 管不到字形墨迹）
   且 line-height:1 行盒内基线偏上；改 inline-block + text-align:center（行盒
   撑满内容区，字形水平居中）+ line-height 16px（行盒高于 15px 容器，字形随
   half-leading 下沉，Range 实测 topGap 3.0/bottomGap 2.0 视觉居中） */
div[custom-riff-decks] > .protyle-attr > .tomato-riff-no,
div[data-flashcard-source="true"] > .protyle-attr > .tomato-riff-no {
    display: inline-block;
    text-align: center;
    min-width: 15px;
    height: 15px;
    padding: 0 3px;
    border: 1px solid var(--b3-theme-on-surface-light);
    border-radius: 50%;
    color: var(--b3-theme-on-surface);
    font-size: 10px;
    line-height: 16px;
    font-variant-numeric: tabular-nums;
    background-color: var(--b3-theme-surface);
    user-select: none;
    cursor: default;
}
`;
    document.head.appendChild(style);
}

/** 内核 isEncryptedBox 同款（TitleRiffBox.ts 内同源复制）：只认笔记本静态加密标记 */
function isEncryptedBox(notebookId: string): boolean {
    if (!notebookId) return false;
    const notebooks = (window.siyuan as any)?.notebooks ?? [];
    return !!notebooks.find((n: any) => n?.id === notebookId && n?.encrypted);
}

function isDocFlow(detail: Protyle) {
    return (detail?.protyle?.element as HTMLElement)?.classList?.contains("docs-flow__protyle");
}

class RiffNumberBox {
    private observer: MutationObserver | null = null;
    /** 自派发 mutation 重排的 trailing debounce 定时器（onunload 清） */
    private sweepTimer: ReturnType<typeof setTimeout> | null = null;
    /** 开关 store 订阅注销器（onunload 收尾） */
    private unsubSwitch: (() => void) | null = null;
    /** 模式变化订阅注销器（onunload 收尾；插件卸载、重载时思源销毁总线，回调本来也会失效） */
    private unsubMode: (() => void) | null = null;
    /** onunload 置位：in-flight 总数请求落地前先查，卸载后不再触 DOM（防停用后回调
     *  把总数徽标又注回来；reload 场景另由模块代际守卫兜底） */
    private dead = false;
    /** 请求序号：同 rootID 后发请求顶掉先发（在途期间再标脏=旧响应作废） */
    private totalReqSeq = 0;
    /** 文档卡数据缓存（#84 三轮重构），键=编辑器元素（protyle.element）：count=标题
     *  栏总数（getTreeRiffCards 的 total，官方复习口径：含子文档按张计）；order=全文
     *  编号表（块 id→全文序号，SQL 全树 DFS 滤持卡块，不含子文档块）；dirty=标脏重拉；
     *  pending/seq=在途去重与顶掉。失效只看 rootID+dirty——旧版还比对挂载块数（制卡
     *  删卡的失效信号），但动态加载滚动也变挂载数=滚动风暴重查；编号改查表后卡集合/
     *  顺序变化走 attributes 标脏+单调性兜底，挂载数彻底退出失效链。按编辑器分键而非
     *  按 rootID——同文档多开分屏各自缓存互不顶（标脏全量置无妨）；页签关闭留残条随
     *  实例回收，量级=会话内开过的页签数 */
    private riffTotalCache = new Map<HTMLElement, { rootID: string; count: number | null; order: Map<string, number> | null; dirty: boolean; pending: boolean; seq: number }>();

    onload() {
        // 闪卡工具总开关（Checkbox 族=isStructuralKey 正则自动覆盖，改后保存自动整重载）
        if (!cardBoxCheckbox.get()) return;
        // 移动端形态本期不做（TitleRiffBox #82 先例：标题区 #toolbarName 无属性行）
        if (events.isMobile) return;
        // 无论开关状态，reload 后先清上一实例残留（in-flight 注入孤儿，TitleRiffBox 同款）
        removeAllRiffNumbers();
        injectRiffNoStyle();
        events.addListener("RiffNumberBox 2026-11-14", (eventType, detail) => {
            if (eventType == EventType.loaded_protyle_static
                || eventType == EventType.loaded_protyle_dynamic
                || eventType == EventType.switch_protyle
                || eventType == EventType.click_editorcontent
            ) {
                this.handleProtyle(detail, eventType);
            }
        });
        // 块级变化（制卡/取消制卡属性变化、插块/删块/内核重渲染重写属性行）→ 重排。
        // attributeFilter 只放行两个制卡属性收窄 attributes 噪音（CardPriorityBox 同款）；
        // 回调不区分目标区域——重排只对打开的页签编辑器做，复习界面/预览内的变化
        // 天然不消费；自挂徽标也触发 childList，diff 稳定态零写入即收敛。
        // attributes 突变=卡集合/顺序可能已变，编号表+总数全量标脏（#84 三轮：在场
        // DOM 推不出全文状态，必须重拉内核；mutation target 反查所属编辑器不可靠，
        // 制卡低频全量标脏代价可接受）。纯 childList（滚动加载/普通插删块）不标脏
        // ——新卡块由 renumber 单调性兜底，滚动零重查。
        // data-flashcard-source 是思源 3.9.0 的卡源标记：新机制下制卡、取消制卡（内核右键菜单、
        // 官方复习界面移除卡后的校正、番茄自己改标记）只动它、不动 custom-riff-decks，不放行的话
        // 页面上制了卡编号和标题栏总数都不动。3.8 及更早的块上没有这个属性，等于没加。
        // 回调不按属性名滤（attributeFilter 放行了就算），不用像 CardPriorityBox 那样改回调条件
        this.observer = new MutationObserver(muts => {
            if (!cardBoxRiffNumber.get()) return;
            if (muts.some(m => m.type === "attributes")) {
                for (const c of this.riffTotalCache.values()) c.dirty = true;
            }
            if (this.sweepTimer) clearTimeout(this.sweepTimer);
            this.sweepTimer = setTimeout(() => {
                this.sweepTimer = null;
                this.sweepOpenedEditors("mutation-sweep");
            }, 300);
        });
        this.observer.observe(document.body, {
            attributes: true, attributeFilter: [CUSTOM_RIFF_DECKS, FLASHCARD_SOURCE_ATTR], childList: true, subtree: true
        });
        // 认卡判法跟着模式的结论走（cardBlockSelector：还没结论时按 v2 判，落定成别的判法会换选择器；
        // 接口走哪条路同理）。插件刚加载那几十毫秒还没有结论，那会儿扫出来的、拉出来的要等结论落定
        // 以后纠正：模式一变（头一次从没探到探到也算）就把缓存全量标脏、重排一遍——renumber 按当时的
        // 判法把不该在的徽标摘掉，标脏的编号表和总数重问一遍。
        // onload() 不带插件实例（index.ts 的装载清单就是无参调的）：事件总线从 window 上番茄自己挂的
        // 插件实例拿（装载清单排在设置读完以后，那时已经挂好）。拿不到就不订，只少这一道重扫
        const bus = (window as { tomato_zZmqus5PtYRi?: { pluginInstance?: { eventBus?: EventBus } } })
            .tomato_zZmqus5PtYRi?.pluginInstance?.eventBus;
        if (bus) {
            this.unsubMode = onFlashModeChanged(bus, () => this.onFlashModeChanged());
        } else {
            debugLog("riffno.onload", "拿不到插件事件总线：不订模式变化（只少一道重扫）", "riffno");
        }
        // reload 清残留后主动补挂：不切页签/不点编辑器就没有 protyle 事件，编号不会
        // 自己回来（TitleRiffBox resweep 同款；属性行未就绪的编辑器随下次事件再试）
        this.sweepOpenedEditors("reload-resweep");
        // 开关即时生效（cardBoxRiffNumber 逐事件活读=非结构性键，不进 STRUCTURAL_KEYS）：
        // 关=立即全摘；开=对在场编辑器补挂（subscribe 订阅即回调，与上方 resweep 幂等重叠）
        this.unsubSwitch = cardBoxRiffNumber.subscribe(on => {
            if (!on) {
                removeAllRiffNumbers();
            } else {
                this.sweepOpenedEditors("switch-resweep");
            }
        });
        debugLog("riffno.onload", `gen=${RIFF_NO_GEN}`, "riffno");
    }

    onunload() {
        this.dead = true; // 先闸住 in-flight 总数回调，再清场
        this.unsubSwitch?.();
        this.unsubSwitch = null;
        this.unsubMode?.();
        this.unsubMode = null;
        this.observer?.disconnect();
        this.observer = null;
        if (this.sweepTimer) {
            clearTimeout(this.sweepTimer);
            this.sweepTimer = null;
        }
        removeAllRiffNumbers();
        document.querySelectorAll(`style[${RIFF_NO_STYLE}]`).forEach(e => e.remove());
        debugLog("riffno.onunload", "badges+counters swept");
    }

    private sweepOpenedEditors(eventType: string) {
        for (const ed of getOpenedEditors()) {
            this.handleProtyle(ed.protyle, eventType);
        }
    }

    /** 模式落定、或者变了（onFlashModeChanged 的回调；通知来的时候模式缓存已经是新值）：
     *  页面上选卡块的判法、接口走哪条路都跟着模式的结论走，没结论那会儿按 v2 判。所以把所有
     *  编辑器的缓存全量标脏、重排一遍——徽标按新判法该摘的摘（宿主不再是卡块），标脏的编号表
     *  和标题栏总数重问一遍。标脏那一下徽标会先全摘、新的表落地再挂回来（和制卡标脏同一个流程） */
    private onFlashModeChanged() {
        for (const c of this.riffTotalCache.values()) c.dirty = true;
        this.sweepOpenedEditors("flash-mode-changed");
        debugLog("riffno.mode", "模式变了：编号表和总数全量标脏重排", "riffno");
    }

    /** detail=事件 detail 或 Protyle 包装类（结构同构，均以 .protyle 取 IProtyle）。
     *  环境守卫链与 TitleRiffBox.handleProtyle 同款：复习界面（isCardUI）/悬浮预览/
     *  搜索预览/反链面板/弹窗内的自建 protyle 同样发 protyle 事件，不拦会把编号挂进
     *  复习界面与预览（issue #84 明确复习时不显示） */
    private handleProtyle(detail: Protyle, eventType = "") {
        if (!cardBoxRiffNumber.get()) return;
        const protyle: IProtyle = detail?.protyle;
        if (!protyle?.element) return;
        if (protyle.element.getAttribute(TOMATO_BK_IGNORE)) return;
        if (isPopoverUI(detail)) return;
        if (isBacklinkUI(detail)) return;
        if (isSearchUI(detail)) return;
        if (isCardUI(detail)) return;
        if (isDocFlow(detail)) return;
        this.renumber(protyle, eventType);
    }

    /** 对单个编辑器重排：在场闪卡块查全文编号表取号 + 更新标题栏总数。号=全文顺序
     *  号（#84 三轮），滚动/进度条跳转换批不变号；表未就绪/查不到号的块不挂（表落地
     *  后 sweep 补挂）。diff 语义不变：同代徽标号不变零写入（observer 自激收敛）；
     *  号变了/新卡块→写或挂；宿主已非卡块（取消制卡）或跨代残留→摘 */
    private renumber(protyle: IProtyle, eventType = "") {
        const wysiwyg = protyle.wysiwyg?.element;
        if (!wysiwyg) return;
        const edKey = protyle.element;
        const rootID = protyle.block?.rootID;
        const cached = edKey ? this.riffTotalCache.get(edKey) : undefined;
        const order = cached && cached.rootID === rootID && !cached.dirty ? cached.order : null;
        // 在场卡块按 data-node-id 查表取号（DOM 顺序遍历只取元素，号不来自 DOM 序）；
        // 同时校验在场号序随 DOM 序严格递增（动态加载=全文序的连续子序列，嵌套父子
        // 卡与截断边缘都保持单调）——非单调=全文顺序已变（移动块不改 custom-riff-
        // decks、childList 与滚动加载同源，attributes 标脏抓不到），置脏走重拉自愈。
        // 选卡块用 cardBlockSelector()、每次扫现取、不存成常量：判法跟着模式的结论走
        // （思源 3.9.0 新机制下新做的卡块上只有 data-flashcard-source="true"）。
        // 「宿主已经不是卡」也是靠它认的：没被选到的块不进 noOf，下面第 1 步就把徽标摘掉
        const noOf = new Map<HTMLElement, number>();
        let lastNo = 0, monotonic = true;
        for (const b of wysiwyg.querySelectorAll(cardBlockSelector()) as NodeListOf<HTMLElement>) {
            const id = b.getAttribute("data-node-id");
            const n = id && order ? order.get(id) : undefined;
            if (n == null) continue; // 表未就绪/新制卡未刷新/孤儿行，表到或刷新后 sweep 补挂
            if (n <= lastNo) monotonic = false;
            lastNo = n;
            noOf.set(b, n);
        }
        if (order && !monotonic) {
            if (cached) cached.dirty = true;
        }
        // 1. 在场徽标：宿主仍是卡块且同代→按需更新序号；否则摘（失宿主/异代）。
        //    宿主按 data-node-id 认（块固有属性恒在）——不能按 custom-riff-decks 认：
        //    嵌套父子卡中子块取消制卡时，子块徽标向上 closest 会误命中仍是卡块的
        //    父块，残留一个显示父块编号的错位徽标
        const seen = new Set<HTMLElement>();
        wysiwyg.querySelectorAll(`[${RIFF_NO_ADD}]`).forEach(el => {
            const badge = el as HTMLElement;
            const host = badge.closest("[data-node-id]") as HTMLElement | null;
            const n = host ? noOf.get(host) : undefined;
            if (n == null || Number(badge.getAttribute(RIFF_NO_ADD)) !== Number(RIFF_NO_GEN)) {
                badge.remove();
                return;
            }
            if (badge.dataset.no !== String(n)) {
                badge.dataset.no = String(n);
                badge.textContent = String(n);
            }
            seen.add(host);
        });
        // 2. 新卡块挂徽标：挂属性行首（prepend 恒居行最左，避让 CardPriorityBar 按钮条
        //    等同住客）；属性行未就绪（无 .protyle-attr 子元素）静默跳过，下次事件再试
        for (const [b, n] of noOf) {
            if (seen.has(b)) continue;
            const attr = b.lastElementChild;
            if (!attr?.classList?.contains("protyle-attr")) continue;
            const badge = document.createElement("div");
            badge.className = "tomato-riff-no";
            badge.setAttribute(RIFF_NO_ADD, RIFF_NO_GEN);
            badge.dataset.no = String(n);
            badge.textContent = String(n);
            attr.prepend(badge);
        }
        this.updateTitleCount(protyle);
        this.ensureDocRiff(protyle);
        debugLog("riffno.renumber", `doc=${rootID} mounted=${noOf.size}/${order?.size ?? "?"} mono=${monotonic} type=${eventType}`, "riffno");
    }

    /** 标题栏总数（纯展示，拉取入口在 ensureDocRiff）：注入点与显隐门复用 TitleRiffBox
     *  同款（.protyle-title 下属性行；聚焦隐藏标题/「显示书签图标」关闭（无 protyle-
     *  wysiwyg--attr 类=属性行唯一 opacity:1 通道关闭）/只读/加密笔记本时不注入，跟
     *  #82 复习按钮同一套门）。展示值：同文档缓存直读（在途/标脏沿用旧数，马上有新
     *  数落地 sweep 刷新），换文档/无缓存=占位（数位空、无 aria） */
    private updateTitleCount(protyle: IProtyle) {
        const titleEle = protyle.title?.element;
        if (!titleEle) return; // 卡片/预览等无标题 protyle 的结构兜底
        if (titleEle.classList.contains("fn__none")) return; // 聚焦态隐藏标题=不可见
        if (!titleEle.classList.contains("protyle-wysiwyg--attr")) return; // 属性行 opacity:0 幽灵交互区，不注入
        const attrRow = titleEle.querySelector(":scope > .protyle-attr");
        if (!attrRow) return; // 属性行未就绪，下次 protyle 事件再试
        if ((window.siyuan as any)?.config?.readonly) {
            attrRow.querySelector(`[${RIFF_CNT_ADD}]`)?.remove();
            return;
        }
        if (isEncryptedBox(protyle.notebookId)) {
            attrRow.querySelector(`[${RIFF_CNT_ADD}]`)?.remove();
            return;
        }
        const rootID = protyle.block?.rootID;
        if (!rootID) return; // 无根块 id=无查询键（异常结构），不注入
        const edKey = protyle.element;
        if (!edKey) return;
        const cached = this.riffTotalCache.get(edKey);
        this.renderTitleCount(attrRow, cached && cached.rootID === rootID ? cached.count : null);
    }

    /** 编号表+总数唯一拉取入口：缓存有效（同文档非脏非在途）零请求——滚动加载不
     *  触发重拉（#84 三轮核心）；无缓存/换文档/标脏→置在途并异步拉（在途去重、后
     *  发顶先发），同文档已落地过的旧表/旧数沿用过渡（换文档不沿用） */
    private ensureDocRiff(protyle: IProtyle) {
        const edKey = protyle.element;
        const rootID = protyle.block?.rootID;
        if (!edKey || !rootID) return;
        const cached = this.riffTotalCache.get(edKey);
        if (cached && cached.rootID === rootID && !cached.dirty && !cached.pending) return;
        if (cached?.pending && cached.rootID === rootID) return; // 同文档在途，等落地
        const seq = ++this.totalReqSeq;
        const stale = cached && cached.rootID === rootID
            ? { count: cached.count, order: cached.order }
            : { count: null, order: null };
        this.riffTotalCache.set(edKey, { rootID, count: stale.count, order: stale.order, dirty: false, pending: true, seq });
        this.fetchDocRiff(edKey, rootID, seq);
    }

    /** 标题栏总数唯一 DOM 写入点（TitleRiffBox 同款幂等规则）：在场代更高=更新实例
     *  已挂载，不碰；同代=就地改数字/aria（data-count 未变零写入，observer 不自激）；
     *  低代/无代=摘除重建。count=null=占位态（数位空、无 aria），数到手同代就地补 */
    private renderTitleCount(attrRow: Element, count: number | null) {
        const old = attrRow.querySelector(`[${RIFF_CNT_ADD}]`);
        if (old) {
            const gen = Number(old.getAttribute(RIFF_CNT_ADD));
            if (gen > Number(RIFF_NO_GEN)) return; // 更新实例已挂载，旧 in-flight 不得改
            if (gen === Number(RIFF_NO_GEN)) {
                if (old.getAttribute("data-count") !== String(count)) {
                    old.setAttribute("data-count", String(count));
                    if (count == null) {
                        old.removeAttribute("aria-label");
                    } else {
                        old.setAttribute("aria-label", tomatoI18n.本文档闪卡共n张(count));
                    }
                    const num = old.querySelector(".tomato-riff-count-num");
                    if (num) num.textContent = count == null ? "" : String(count);
                }
                return;
            }
            old.remove(); // 低代/无代残留（旧实例 in-flight 注入）
        }
        const cnt = document.createElement("div");
        cnt.className = "tomato-riff-count ariaLabel";
        cnt.setAttribute(RIFF_CNT_ADD, RIFF_NO_GEN);
        cnt.setAttribute("data-count", String(count));
        cnt.setAttribute("role", "text");
        if (count != null) cnt.setAttribute("aria-label", tomatoI18n.本文档闪卡共n张(count));
        cnt.setAttribute("data-position", "north");
        cnt.innerHTML = icon("iconNumber", 12) + `<span class="tomato-riff-count-num">${count == null ? "" : count}</span>`;
        attrRow.appendChild(cnt);
    }

    /** 一次拉齐全文编号表+标题栏总数。总数=官方复习口径（含子文档、按张计）：老路取
     *  getTreeRiffCards 的 total（page=1/pageSize=1 只取 total 不拉卡列表）。编号表=SQL 查文档
     *  path（1 行轻查）+ /api/file/getFile 读 .sy 块树原文 DFS——文档顺序唯一可靠源（blocks 表
     *  sort 列恒 10 不承载顺序、getTreeRiffCards 卡序=deck 存储序，均不可用，2026-11-15 #84 三轮
     *  实测实锤）；「哪些块是卡」老路看 .sy 每块 Properties（即 IAL）里有没有 custom-riff-decks，
     *  不必再查 attributes 表。子文档是独立 .sy 文件天然不含（与在场 DOM 同域）。
     *  思源 3.9.0 新机制（v2-active）下这两样换问新接口，老路都是原代码原样包进 withV2：
     *  · 总数 countCardsByDoc（含子文档、按张、带三开关，对齐老 getTreeRiffCards 的 total）；
     *  · 「哪些块是卡」queryCardsByDoc 的块号集合——.sy 的 Properties 里只有升级前的老属性，
     *    新接口制的卡看不出来；新路上 DFS 照旧，块 ID 在集合里才连号（只有属性、不是卡的块不再有号）。
     *  新路抛错不退回老路（withV2 的规矩）：走下面同一个 catch，删缓存、下次事件重试。
     *  落地三重守卫：dead（onunload 后不触 DOM）、模块代际（reload 后新实例已清场
     *  重挂，旧实例 in-flight 落地会注回旧代徽标→丢弃）、seq（同编辑器更新请求已顶
     *  掉本次→交给新请求落地）。落地清 dirty（读的是落盘文件，事务提交即写）写缓存
     *  后 sweepOpenedEditors 重排——借 renumber 全套环境守卫（开关已关/只读态自动不
     *  注），同文档多开分屏各自上数；总数响应坏只摘占位徽标不动编号表（条目留缓存），
     *  异常整条删缓存下次 protyle 事件自然重试，失败不 sweep（立即重排会立刻重发请
     *  求，内核持续报错时死循环） */
    private async fetchDocRiff(edKey: HTMLElement, rootID: string, seq: number) {
        const gen = Number(RIFF_NO_GEN);
        try {
            const [totalRet, pathRows, cardBlockIDs] = await Promise.all([
                withV2(() => countCardsByDoc(rootID).then(total => ({ total })), () => siyuan.getTreeRiffCards(rootID, 1, 1)),
                siyuan.sql(`select box, path from blocks where id='${rootID}' limit 1`),
                // 老路回 null：buildRiffOrder 照原来的判法（.sy 的 Properties 里有没有 custom-riff-decks）
                withV2(() => queryCardsByDoc(rootID, THREE_SWITCHES_ON).then(cs => new Set(cs.map(c => c.blockID))), async () => null),
            ]);
            const pathRow = (pathRows ?? [])[0] as { box?: string; path?: string } | undefined;
            if (!pathRow?.box || !pathRow?.path) throw new Error(`no doc path row: ${JSON.stringify(pathRows)}`);
            // getFile 需前发结果，串行第二跳；失败（文档移动竞态）走 catch 删缓存重试。
            // ⚠️ 必须裸 fetch 不走 siyuan.call：getFile 响应体=.sy 内容本身（无 {code,data}
            // 信封），call 的「无 data 字段返回原始 Response」分支会把 Response 对象当
            // 树喂给 buildRiffOrder → 永远空表（2026-11-15 实测 order=0 实锤）
            const resp = await fetch("/api/file/getFile", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ path: `/data/${pathRow.box}${pathRow.path}` }),
            });
            const syTree = await resp.json();
            if (this.dead || gGen.__tomato_zZmqus5PtYRi_riffNoGen !== gen) return;
            const entry = this.riffTotalCache.get(edKey);
            if (!entry || entry.seq !== seq) return;
            const total = totalRet?.total;
            if (typeof total !== "number" || !Number.isFinite(total)) {
                this.riffTotalCache.delete(edKey);
                debugLog("riffno.total.bad", `doc=${rootID} resp=${JSON.stringify(totalRet)}`, "riffno");
                for (const ed of getOpenedEditors()) {
                    const p = ed.protyle?.protyle;
                    if (p?.block?.rootID !== rootID) continue;
                    p.title?.element?.querySelector(`:scope > .protyle-attr > [${RIFF_CNT_ADD}]`)?.remove();
                }
                return;
            }
            entry.count = total;
            entry.order = buildRiffOrder(syTree, cardBlockIDs);
            entry.pending = false;
            entry.dirty = false;
            debugLog("riffno.doc", `doc=${rootID} total=${total} order=${entry.order.size}`, "riffno");
            this.sweepOpenedEditors("riff-arrived");
        } catch (e) {
            if (this.dead || gGen.__tomato_zZmqus5PtYRi_riffNoGen !== gen) return;
            this.riffTotalCache.delete(edKey);
            debugLog("riffno.doc.err", `doc=${rootID} err=${e}`, "riffno");
        }
    }
}

/** 全文卡块有序表（纯函数，.sy 块树→id→全文序号）：Children 数组序即文档顺序（DOM
 *  树就是它的展开），DFS 滤卡块连号。嵌套父子卡天然父先子后；Properties 键原样存 IAL
 *  键名（连字符原样，2026-11-15 实测）。
 *  「哪些块是卡」两种判法：cardBlockIDs 传了集合（思源 3.9.0 新机制 v2-active，问接口得来的
 *  这篇文档的卡块号）就看块 ID 在不在集合里——.sy 的 Properties 里只有升级前的老属性，新接口
 *  制的卡看不出来；没传（null，3.8 及更早）照原来的判法：Properties 含 custom-riff-decks。
 *  导出给单测 */
export function buildRiffOrder(syTree: unknown, cardBlockIDs: Set<string> | null = null): Map<string, number> {
    const out = new Map<string, number>();
    const walk = (node: any) => {
        if (cardBlockIDs) {
            if (cardBlockIDs.has(String(node?.ID))) out.set(String(node.ID), out.size + 1);
        } else if (node?.Properties?.[CUSTOM_RIFF_DECKS] != null) out.set(String(node.ID), out.size + 1);
        for (const c of node?.Children ?? []) walk(c);
    };
    walk(syTree);
    return out;
}

export const riffNumberBox = new RiffNumberBox();
