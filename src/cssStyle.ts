import { DATA_NODE_ID, DocAttrShowKey, SPACE } from "./libs/gconst";
import { cardPriBarPos, cardPriorityBoxAutoHide, cardPriorityBoxCheckbox, cssFlashThoughts, cssFlashThoughtsTask, cssHomeEndIconLeft, cssListBackgound, cssNattyList, cssRefAsTags, cssRefEffect, cssShowFlashCardBlank, cssShowHomeEndIcon, cssShowMemo, cssSuperBlockBorder, dailyNoteCopyShowPath, graphBlockMarkBar, graphBoxCheckbox, showDocAttrs, uiCleanDocTreeBadge, uiCleanDocTreeCompact, uiCleanEmptyHelp, uiCleanTabBarBtns, uiCleanTabClose, uiCleanTopbarStatus } from "./libs/stores";
import { verifyKeyTomato } from "./libs/user";
import { getAttribute, Siyuan } from "./libs/utils";
import { BLOCK_MARK_ATTR } from "./libs/graphMarks";
// need-0926-10：纯文本类型排除规则的属性值单一事实源（与落块侧同源防漂移）
import { PLAIN_KIND } from "./libs/quicknoteCore";
import type { EventBus } from "siyuan";
// 新式挖空的悬浮监听只在 3.9.0 新机制（v2-active）下装，判模式、订模式变化用适配层的这两个函数。
// 这里可以静态引：flashMode.ts 顶层只有常量和函数定义、不碰 siyuanApi 的导出（不会把谁排到 siyuanApi 前头求值），
// 本文件也不在 siyuanApi.ts 的依赖闭包里（只有 index.ts 引它）
import { onFlashModeChanged, peekFlashMode } from "./libs/flashMode";

let observer: MutationObserver;
let _loaded = false;

// 本模块运行时注入的 style 统一打标：官方 destroyPlugin 只清插件资产 CSS，
// 不清 head 里运行时注入的 style——族缺口实锤 2026-09-12（超级块边框开关 OFF+保存
// 重载后旧规则残留继续生效）。loadCss 每轮先扫除旧标记样式再按当前开关值重注入=
// 关开关即生效，既有 15 个 load_* 开关同享（全关时重载后零注入=自然卸下）。
const STYLE_FLAG = "data-tomato-injected-style";

function appendTomatoStyle(css: string) {
    const style = document.createElement('style');
    style.setAttribute(STYLE_FLAG, "");
    style.innerText = css;
    document.head.appendChild(style);
}

export function loadCss() {
    navigator.locks.request("loadCss 2024-12-18 13:06:25", (lock) => {
        if (lock && !_loaded) {
            document.querySelectorAll(`style[${STYLE_FLAG}]`).forEach(el => el.remove());
            _loadCss();
            _loaded = true;
        }
    })
}

function _loadCss() {
    load_cardPriorityBoxCheckbox();

    load_cssRefEffect();

    load_superblock_border();

    load_cssFlashThoughts();

    load_cssShowMemo();

    load_cssShowFlashCardBlank();

    load_cssShowHomeEndIcon();

    load_cssHomeEndIconLeft();

    load_dailyNoteCopyShowPath();

    load_showDocAttrs();

    load_nattyList();

    load_listBackground();

    load_cssRefAsTags();

    load_blockMarkBar();

    load_uiClean();
}

// graphmark 期2：块级标记正文左边条——custom IAL 由内核渲染进块 DOM 属性（setBlockAttrs
// 即刷），属性选择器规则零 DOM 注入。inset box-shadow 形态：零布局位移（border 会
// 推字、padding 让位会缩进）且不与引述块 border-left 打架。色=主题主色：
// - 暗色 55% 混透明（vision 实拍：清晰可辨不刺眼，通过）；
// - 亮色 82%（vision P1：55% 混白后 ≈2.1:1 踩不过非文本 3:1 线，82%≈3.2:1 过线；
//   「淡色」档与对比度线冲突已呈 bear——回落 55% 只改此一个数值）。
// 与修订痕迹色条（渐进紫罗兰 #7c5bd6 家族）色相错开；随 --b3-theme-primary 自适应。
function load_blockMarkBar() {
    if (!graphBoxCheckbox.get()) return;
    if (!graphBlockMarkBar.get()) return;
    appendTomatoStyle(`
        .protyle-wysiwyg div[data-node-id][${BLOCK_MARK_ATTR}] {
            box-shadow: inset 3px 0 0 color-mix(in srgb, var(--b3-theme-primary) 55%, transparent);
        }
        html:not([data-theme-mode="dark"]) .protyle-wysiwyg div[data-node-id][${BLOCK_MARK_ATTR}] {
            box-shadow: inset 3px 0 0 color-mix(in srgb, var(--b3-theme-primary) 82%, transparent);
        }
    `)
}

async function load_listBackground() {
    if (!cssListBackgound.get()) return;
    appendTomatoStyle(`
        .protyle-wysiwyg div.list[data-subtype="u"] {
            background-color: var(--b3-font-background5);
        }
    `)
}

async function load_nattyList() {
    if (!cssNattyList.get()) return;
    appendTomatoStyle(`
        .protyle-wysiwyg {
            .li[data-subtype="u"]::before {
                content: none !important;
            }

            .li[data-subtype="u"]>.protyle-action[draggable="true"] {
                opacity: 0;
            }

            div[data-node-index][data-subtype="u"]>div>div {
                margin-left: 0 !important;
            }

            div[data-node-index][data-subtype="u"]>div>div.protyle-action {
                opacity: 0;
            }
        }
    `)
}

async function load_cardPriorityBoxCheckbox() {
    if (!cardPriorityBoxCheckbox.get()) return;
    load_cardPriBarPos();
    if (!cardPriorityBoxAutoHide.get()) return;
    if (!await verifyKeyTomato()) return;
    // !important 必带：按钮条组件 scoped 样式 .container>div{display:inline-flex}（cardrenew
    // □3 引入，约 0,2,2）压过这里的 display:none（0,1,1）——曾致 autoHide 静默失效（1548 □2
    // 实测：鼠标移出块条不隐藏）。两条同 important 时 hover 规则特异性更高，悬停显示仍赢。
    // 悬停那半条「老选择器留着、并列加一份 div[data-flashcard-source="true"]」（RiffNumberBox 的编号徽标规则同款）：思源 3.9.0 新机制下
    // 新做的卡块上只有这个卡源标记、没有 custom-riff-decks，只写老选择器的话新卡的条被下面那半条藏起来以后悬停也出不来。
    // 3.8 及更早的页面上没有这个属性，并列的那份不命中。并列前后特异性一样（都是 0,3,1），照旧压过藏条那半条
    appendTomatoStyle(`
        div[custom-riff-decks]:hover,
        div[data-flashcard-source="true"]:hover {
            div[cardPriBar] {
                display: inherit !important;
            }
        }
        div[cardPriBar] {
            display: none !important;
        }
    `)
}

// 按钮条位置档位（1548 □1 四形态下拉）：内核 _attr.scss 把 protyle-attr 钉死块右上
// （absolute right:0 top:-12px），宽视口下条离内容越远。非 right 档覆盖对齐；DOM 不动
// （protyle-attr=内核序列化安全区）。选择器限定含 cardPriBar 的卡块属性行，勿裸
// .protyle-attr（官方 id/memo/refcount 元素共用此类，用户开「显示块属性」时跟条同
// 属性行一起挪位，语义一致可接受）。opacity:1 因内核属性行默认 opacity:0，重定位后
// 不再依赖 --attr 内核修饰类恒常显；hover 显隐由 autoHide 的 display 规则正交控制
// 选择器也是「老选择器留着、后面并列加一份 div[data-flashcard-source="true"]」（悬停那半条同款；官方样式
// app/src/assets/scss/protyle/_attr.scss 就是 [data-flashcard-source="true"] > .protyle-attr）：思源 3.9.0 新机制下
// 新做的卡块上只有这个卡源标记、没有 custom-riff-decks，只写老选择器的话新卡的条选了档位不生效、留在内核默认的右上
// （换人审 major）。老卡块在 3.9 上两个属性都有、同时匹配两行，同一条规则只应用一次，显示不变；3.8 及更早的页面上
// 没有这个属性，并列的那行不命中
function load_cardPriBarPos() {
    const pos = cardPriBarPos.get();
    // 白名单外（默认 right 与手改 json 的野值）=内核原生块右上，零注入
    if (pos !== "left-top" && pos !== "block-tail" && pos !== "block-head") return;
    const attr = [
        `div[custom-riff-decks] > .protyle-attr:has(div[cardPriBar])`,
        `div[data-flashcard-source="true"] > .protyle-attr:has(div[cardPriBar])`,
    ].join(",\n");
    let css = "";
    if (pos === "left-top") {
        css = `${attr} { left: 0 !important; right: auto !important; }`;
    } else if (pos === "block-tail") {
        // 随内容流贴左：static 化脱钩内核 absolute（零遮挡零压字，每卡 +24px 高）
        css = `${attr} { left: 0 !important; right: auto !important; top: auto !important; position: static !important; opacity: 1 !important; }`;
    } else {
        // block-head：条仍 absolute 贴块容器 padding box 左上（top:0），块容器 padding-top
        // 腾出 24px 条高专属空间=左上的零遮挡版（悬空压字风险版见 left-top）
        const block = [
            `div[custom-riff-decks]:has(> .protyle-attr div[cardPriBar])`,
            `div[data-flashcard-source="true"]:has(> .protyle-attr div[cardPriBar])`,
        ].join(",\n");
        css = `${attr} { left: 0 !important; right: auto !important; top: 0 !important; opacity: 1 !important; }`
            + `${block} { padding-top: 24px; }`;
    }
    appendTomatoStyle(css)
}

// 引用效果五档（2026-09-03 多档化，cssRefStyle/cssRefSquareBrackets 双开关合并）：
// none=思源默认 / brackets=淡显双方括号 / icon=去色半透明链接图标 / shadow=悬停浮起+色线（旧款精修）/
// highlight=悬停淡黄底色。颜色全走 --b3-* 主题变量，明暗模式自动适配；inline 元素禁布局位移
// （无 padding/margin/字号变化，方括号与图标的 ::before 宽度是既有档位的可接受代价）。
async function load_cssRefEffect() {
    const effect = cssRefEffect.get();
    if (effect === "none") return;
    const css: Record<string, string> = {
        // 0.2 在深色主题几乎隐形，0.3 两种模式稳定可辨；豁免行防与「渲染为标签」叠成 [["@xx]] 双重注记
        "brackets": `
            span[data-type="block-ref"]::before { content: "[["; opacity: 0.3; }
            span[data-type="block-ref"]::after { content: "]]"; opacity: 0.3; }
            span[tomato-ref-as-tag]::before { content: none; }
            span[tomato-ref-as-tag]::after { content: none; }
        `,
        // grayscale 去 emoji 彩色渲染（跨平台不一致且抢戏），克制度由颜色通道承担、字号保持同体系
        "icon": `
            span[data-type="block-ref"]::before {
                content: "🔗";
                opacity: 0.45;
                filter: grayscale(1);
                font-size: 0.9em;
            }
            span[tomato-ref-as-tag]::before { content: none; }
        `,
        // 旧款 2px 2px 4px 右下投影偏重且与下划线不同轴（观感「字发虚」）；精修为正下 1px+2px 模糊，
        // 与 box-shadow 色线同轴成「双线」，140ms 过渡消除 hover 闪现（静态外观零变化）
        "shadow": `
            span[data-type="block-ref"] {
                transition: text-shadow 140ms ease, box-shadow 140ms ease;
            }
            span[data-type="block-ref"]:hover {
                text-shadow: 0 1px 2px var(--b3-font-color2);
                box-shadow: 0 2px 0 var(--b3-font-color3);
            }
        `,
        // 淡黄底与思源划词标记同族（--b3-font-background2）；刻意不加 padding/border-radius 防撑开行内盒
        "highlight": `
            span[data-type="block-ref"] {
                transition: background-color 140ms ease;
            }
            span[data-type="block-ref"]:hover {
                background-color: var(--b3-font-background2);
            }
        `,
    };
    appendTomatoStyle(css[effect] ?? "")
}

async function load_cssRefAsTags() {
    const TAG = "tomato-ref-as-tag"
    if (!(await verifyKeyTomato())) return;
    const tags = cssRefAsTags.get()?.trim();
    if (!tags) return;
    const list = tags.trim().replaceAll("，", ",").split(",").map(i => i?.trim()).filter(i => !!i)
    if (list.length == 0) return;
    appendTomatoStyle(`
        span[${TAG}] {
            color: var(--b3-font-color5) !important;
            background-color: var(--b3-font-background5) !important;
            border-radius: var(--b3-border-radius) !important;
        }
    `)

    observer = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
            mutation.addedNodes.forEach(((e: HTMLElement) => {
                if (!e.getAttribute || !e.classList) return;
                if (!getAttribute(e, DATA_NODE_ID)) return
                if (getAttribute(e, "data-position")) return
                if (e.classList.contains("protyle-breadcrumb__item")) return
                e.querySelectorAll(`span[data-type="block-ref"]`).forEach((e: HTMLElement) => {
                    if (e.getAttribute(TAG)) return;
                    const txt = e.textContent
                    for (const t of list) {
                        if (txt.startsWith(t)) {
                            e.setAttribute(TAG, "1")
                        }
                    }
                });
            }))
        }
    });
    observer.observe(document.body, { attributes: true, childList: true, subtree: true });
}

function load_cssHomeEndIconLeft() {
    if (!cssHomeEndIconLeft.get()) return;
    appendTomatoStyle(`
        .protyle-scroll {
            left: 10px !important;
        }
    `)
}

function load_showDocAttrs() {
    if (!showDocAttrs.get()) return;
    appendTomatoStyle(`
        div[${DocAttrShowKey}]::after {
            content: attr(${DocAttrShowKey});
            color: var(--b3-font-color2);
            opacity: 0.7;
        }
    `)
}

function load_dailyNoteCopyShowPath() {
    if (!dailyNoteCopyShowPath.get()) return;
    appendTomatoStyle(`
        .protyle-wysiwyg div[custom-tomato-ref-hpath]::before {
            content: attr(custom-tomato-ref-hpath);
            opacity: 0.5;
            font-size: medium;
            color: var(--b3-font-color5);
            padding-left: 15px;
        }
    `)
}

function load_cssShowHomeEndIcon() {
    if (!cssShowHomeEndIcon.get()) return;
    appendTomatoStyle(`
        .protyle-scroll__down,.protyle-scroll__up {
            opacity: 1 !important;
            color: var(--b3-font-color1) !important;
        }
    `)
}

/** 「挖空显示」开关开着时装上（思源 3.9.0 新机制的新式挖空用）。
 *  挂在 globalThis 上：插件停用再启用、重载都是模块重新执行，模块级变量留不下来，可 document 上的监听还留着。
 *  下一轮装之前先把它叫一遍，旧的监听就卸掉了（RiffNumberBox 的代际键同款，盐前缀防跟别的插件撞名） */
const gOcclPeek = globalThis as { __tomato_zZmqus5PtYRi_occlPeek?: (() => void) | undefined };

/** 新式挖空的悬浮偷看（02 的 52 行；只在 v2-active 下装，见 syncOcclusionPeek）。思源 3.9.0 新机制下用内核接口「创建分组挖空」做的卡，卡面上的挖空是
 *  span.card__v2-occlusion：靠 color / -webkit-text-fill-color 透明藏字，还带着 inert（flashcardV2Render.ts 的
 *  hideTextOcclusion）。老式挖空那条规则靠 :hover 揭开，这里 :hover 压根不触发（inert 的元素不响应鼠标），
 *  纯 CSS 也没法知道鼠标压在哪一个挖空的矩形上。所以换成按鼠标位置加类：
 *  · document 上挂一个捕获阶段的 pointermove。不在新复习面（.card__v2-session）里的移动当场返回（一次 closest），
 *    开关默认是关的，关着时一个监听都没有；开着也只在 v2-active 下装，3.8 及更早、Legacy、Preparing 这些模式下没有新复习面，一个监听都不挂；
 *  · 在复习面里的，用坐标对面上每个挖空的矩形判一下（一帧最多判一次），压上的加 tomato-occl-peek，挪开摘掉；
 *    只揭鼠标压着的这一个，和老式挖空「逐个悬浮逐个揭」一样；
 *  · 鼠标离开文档、窗口失焦时全摘。翻卡以后旧卡面的元素没了，带着类也无妨。
 *  显示答案不用管：内核自己会揭开（revealTextOcclusion = 去掉 card__v2-occlusion 类和 inert），规则只认还带着
 *  card__v2-occlusion 的元素。事件落到 document 上这一步靠的是 inert 元素在命中测试里被跳过、事件派发给它后面的
 *  祖先（读规范和源码得出的，真页面上压过：见 build/实现/M9-说明.md）。 */
function installOcclusionPeek() {
    gOcclPeek.__tomato_zZmqus5PtYRi_occlPeek?.(); // 先卸上一轮留下的
    const PEEK = "tomato-occl-peek";
    const peered = new Set<HTMLElement>();
    let frame = 0;
    let pt: { x: number; y: number } | null = null;

    const update = () => {
        frame = 0;
        const hit = new Set<HTMLElement>();
        if (pt) {
            for (const face of document.querySelectorAll(".card__v2-session")) {
                // 藏着的面（后台页签、嵌入形态下被藏的原会面）里鼠标压不到
                if (face.getBoundingClientRect().width === 0) continue;
                for (const el of face.querySelectorAll(".card__v2-occlusion") as NodeListOf<HTMLElement>) {
                    // 逐行拿矩形（getClientRects）：挖空折在行尾时 getBoundingClientRect 给的是把两行圈在一起的大框，
                    // 会把同一行里旁边的挖空也圈进去，鼠标压着旁边那个时它也跟着揭开
                    let on = false;
                    for (const r of el.getClientRects()) {
                        if (r.width === 0 || r.height === 0) continue;
                        if (pt.x >= r.left && pt.x <= r.right && pt.y >= r.top && pt.y <= r.bottom) { on = true; break; }
                    }
                    if (on) hit.add(el);
                }
            }
        }
        for (const el of peered) {
            if (hit.has(el)) continue;
            el.classList.remove(PEEK);
            peered.delete(el);
        }
        for (const el of hit) {
            if (peered.has(el)) continue;
            el.classList.add(PEEK);
            peered.add(el);
        }
    };
    const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
        const target = e.target as Element | null;
        if (!target || typeof target.closest !== "function" || !target.closest(".card__v2-session")) {
            if (pt) { pt = null; schedule(); }
            return;
        }
        pt = { x: e.clientX, y: e.clientY };
        schedule();
    };
    const onLeave = () => {
        pt = null;
        schedule();
    };
    document.addEventListener("pointermove", onMove, true);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    const cleanup = () => {
        document.removeEventListener("pointermove", onMove, true);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("blur", onLeave);
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        pt = null;
        for (const el of peered) el.classList.remove(PEEK);
        peered.clear();
        // 只抹自己这一轮的登记（叫第二遍不会把后面新一轮的登记抹掉）
        if (gOcclPeek.__tomato_zZmqus5PtYRi_occlPeek === cleanup) gOcclPeek.__tomato_zZmqus5PtYRi_occlPeek = undefined;
    };
    gOcclPeek.__tomato_zZmqus5PtYRi_occlPeek = cleanup;
}

/** 悬浮监听订「模式变化」拿到的退订函数：同一个模块实例里只订一次（插件重载=模块重新执行，这条留不下来） */
let unsubOcclPeek: (() => void) | undefined;

/** 按现在的模式装上或卸掉新式挖空的悬浮监听（「挖空显示」开关开着时才调）。新复习面只在 v2-active 下才有，
 *  别的模式下一个监听都不挂，跟升级前一样。
 *  插件加载时 loadCss 跑在探针前头（index.ts 里它排在 CardBox.onload 的预热之前），这会儿 peekFlashMode() 多半还是 null、
 *  或者占位的 legacy-kernel，光看当下会漏：所以订住 onFlashModeChanged，结论落成 v2-active 时补装一次，后来又变成别的就卸。
 *  已经装着就不重装：模式的结论「探不出来先顶着」再换回来也会通知一回，重装会把正揭着的挖空先合上。
 *  事件总线从 window 上番茄自己挂的插件实例拿（loadCss 在 index.ts 的装载清单里，排在设置读完以后，那时已经挂好；
 *  RiffNumberBox.onload 同款）；拿不到就只按当下的模式装，不补 */
function syncOcclusionPeek() {
    const installed = gOcclPeek.__tomato_zZmqus5PtYRi_occlPeek;
    if (peekFlashMode() === "v2-active") {
        if (!installed) installOcclusionPeek();
    } else {
        installed?.();
    }
    const bus = (globalThis as { window?: { tomato_zZmqus5PtYRi?: { pluginInstance?: { eventBus?: EventBus } } } })
        .window?.tomato_zZmqus5PtYRi?.pluginInstance?.eventBus;
    if (bus && !unsubOcclPeek) unsubOcclPeek = onFlashModeChanged(bus, () => syncOcclusionPeek());
}

/** 卸掉新式挖空的悬浮监听（document 上的 pointermove、documentElement 上的 pointerleave、window 上的 blur，连带没跑的那一帧和揭着的类）。
 *  番茄停用、重载时 onunload 调（index.ts）。原先只有下一轮重设样式、模式离开 v2-active 时才卸：停用番茄不整页刷新的话，
 *  新复习界面上的挖空照样一压就揭开。没装着就什么都不做，重复调不报错。
 *  「只在 v2-active 下装」不变（装不装见 syncOcclusionPeek）；「模式变化」的订阅不用退——思源卸载插件时把事件总线销毁，回调自动失效 */
export function uninstallOcclusionPeek() {
    gOcclPeek.__tomato_zZmqus5PtYRi_occlPeek?.();
}

function load_cssShowFlashCardBlank() {
    // 先卸上一轮装的悬浮监听：开关这轮是关的就到此为止，开着的话下面按模式重装
    gOcclPeek.__tomato_zZmqus5PtYRi_occlPeek?.();
    if (!cssShowFlashCardBlank.get()) return;
    appendTomatoStyle(`
        .card__block--hidemark span[data-type~=mark]:hover {
            font-size: ${Siyuan.config.editor.fontSize}px !important;
        }
        .card__block--hidemark span[data-type~=mark]:hover::before {
            content: "${SPACE + SPACE}";
        }
        /* 思源 3.9.0 新机制的新式挖空（分组挖空）：span 带 inert，:hover 不触发，类由 installOcclusionPeek 按鼠标位置加。
           内核的藏法在 _card.scss 的 .card__v2-occlusion（文字透明、金色底、内阴影，子元素 visibility:hidden），这里逐项揭开。
           3.8 及更早没有这个类，这两条等于不存在；显示答案以后内核去掉了 card__v2-occlusion 类，也不命中。
           加类的监听只在 v2-active 下装（syncOcclusionPeek），3.8 及更早上连监听都没有 */
        .card__v2-occlusion.tomato-occl-peek {
            color: inherit !important;
            -webkit-text-fill-color: inherit !important;
            background: transparent !important;
            box-shadow: none !important;
        }
        .card__v2-occlusion.tomato-occl-peek > * {
            visibility: visible;
        }
    `)
    syncOcclusionPeek();
}

function load_cssShowMemo() {
    if (!cssShowMemo.get()) return;
    appendTomatoStyle(`
        .protyle-wysiwyg div[memo]:not([custom-prog-button]):not([custom-book-button])::before {
            content: "✒️" attr(memo);
            color: var(--b3-font-color4);
            background-color: var(--b3-font-background4);
        }
    `)
}

function load_superblock_border() {
    if (!cssSuperBlockBorder.get()) return;
    appendTomatoStyle(`
        .protyle-wysiwyg div[data-type="NodeSuperBlock"] {
            border: 1px solid var(--b3-font-color7);
        }
    `)
}

function load_cssFlashThoughts() {
    if (!cssFlashThoughts.get()) return;
    appendTomatoStyle(flashThoughtsCSS(cssFlashThoughtsTask.get()));
}

/** need-0926-12 ⑤⑦：闪念时间胶囊/间隔角标 CSS 产物纯函数（单测注入产物断言源）。
 *  taskTime=false 时追加任务项（📌→l/i subtype=t）排除规则：时间胶囊+间隔角标成对关。
 *  全局开关 cssFlashThoughts 语义不动（false=本函数不被调用，零注入）。
 *
 *  ⑦ 定位归一（行尾锚定）内核依据（siyuan _wysiwyg.scss，3.8.4 源码实测）：
 *  - `.protyle-wysiwyg [data-node-id].li::before`（≈:171）带 position:absolute + left:17px +
 *    top:calc(1.625em+12px)（列表竖线标记位）——本插件显示规则 (0,3,2) 只赢 content 系属性，
 *    未声明的 position/left/top 由内核 (0,3,1) 规则供值穿透 → **.li 形态（list/任务两步挂属性
 *    到 item，flashBlockForm.ts）时间胶囊被 absolute 拉离行首流位**（单行 .li 高≈34px，胶囊
 *    top≈38px 悬到内容行下方；li 内多块横排时落入第二行区域），而间隔 ::after 仍在流内行尾
 *    ——两伪元素锚点体系分裂（一 absolute 一流内），特定内容宽度/换行形态下几何交叉重叠
 *    （「1m 压 13:11 左上角」）。para（p 无内核伪元素 absolute 规则）/super（sb 同）形态不漂。
 *  - 归一=全部回行内流：::before 显式 position:static 拉回流内行首（.li 变体补 margin-left:34px
 *    让位勾选框——内核 `.li>[data-node-id]{margin-left:34px}` 只作用真实子块，伪元素须自带），
 *    ::after 显式 position:static + flex-shrink:0 + nowrap 钉死流内完整尾项（行尾锚定，防挤压
 *    换行/截断）；内容块 margin-left 归零防与 ::before 双重 34px 空档。
 *  特异性账（覆盖链逐条核对）：显示变体 (0,3,2) > 内核 .li::before (0,3,1)；归零规则
 *  (0,4,1) > 内核 `.li>[data-node-id]` (0,4,0)；排除规则 (0,4,2)（[data-subtype] 加档）压
 *  显示变体与内核 fold 变体 (0,4,1)；排除配套恢复 (0,5,1) 压归零规则（见下）。
 *
 *  need-0927-01 态稳收编：内核 --hl/--select/--select-mode::after 高亮框规则 (0,1,1) 的
 *  width:100%/height:100%/background-color 会穿透本函数的间隔角标 ::after（选择器只压
 *  content/position 系）——hover gutter（块挂 --hl）/框选（--select）时角标变 100% 宽
 *  不可收缩 flex 项，内容被挤成一字一行竖列（陆杰 09-27 反馈，6811 实锤）。修=间隔角标
 *  规则显式收编三值（width:auto/height:auto/background-color:transparent），横排对内核
 *  注入物恒稳；.protyle-attr 实测 absolute 钉角（块自带 position:relative）不参与 flex
 *  排布，无需收编。 */
export function flashThoughtsCSS(taskTime: boolean): string {
    const css = `
        /* □3 时间戳胶囊化：11px 等宽+1px 边框圆角胶囊（极淡主色底，与主面板 chips 同语言）、去浮雕阴影 */
        .protyle-wysiwyg div[custom-tomato-idea-time]::before,
        /* □4 列表项形态（fballfb 2026-09-21）：内核 .li::before 标记位规则特异性更高会盖掉
           attr 胶囊（content 显示 "" 实测）——并列 .li 变体抬一档特异性对齐段落/超块形态 */
        .protyle-wysiwyg div.li[custom-tomato-idea-time]::before {
            content: attr(custom-tomato-idea-time);
            font-size: 11px;
            font-weight: 500;
            font-variant-numeric: tabular-nums;
            border: 1px solid var(--b3-border-color);
            border-radius: 8px;
            background-color: var(--b3-theme-primary-lightest);
            padding: 1px 6px;
            margin-right: 6px;
            margin-top: 2px;
            align-self: flex-start;
            /* ⑦ 归一：显式压内核 .li::before 的 absolute 拉扯（p/sb 无害=默认值） */
            position: static;
        }
        /* ⑦ .li 形态 ::before 回流内后让位勾选框（内核 .protyle-action absolute 占 0~34px；
           伪元素不沾内核 [data-node-id] 子选择器让位规则，须自带同款 34px） */
        .protyle-wysiwyg div.li[custom-tomato-idea-time]::before {
            margin-left: 34px;
        }
        /* ⑦ .li 形态内容块让位归零（元素限定符抬一档压内核 .li>[data-node-id]{margin-left:34px}，
           防与 ::before 的 34px 让位叠加出双重空档；普通 .li 无速记属性不受影响） */
        .protyle-wysiwyg div.li[custom-tomato-idea-time] > [data-node-id] {
            margin-left: 0;
        }
        /* 间隔值：行尾 12px 淡灰字常显（无色块；09-07 用户反馈 10px 看不清调大，opacity 同步提一档）；
           垂直居中防悬空（vision P1）、左距 8px 防贴正文——flex row 下 ::after 为 flex 项不会被顶换行，最坏挤压内容盒；
           ⑦ 归一：显式 position:static（防任何内核/形态 absolute 伪元素规则）+ flex-shrink:0
           + nowrap（不收缩不折行=恒完整钉在行尾）。
           need-0926-18：:not([=""]) 兜底=模式切换/清残留时空串值（setBlockAttrs 清值后属性仍在）
           零渲染零 8px 占位。
           need-0927-01 态稳收编：内核选中/悬停态高亮框 .protyle-wysiwyg--hl/--select/--select-mode::after
           （_wysiwyg.scss ~762，(0,1,1)）声明 width:100%/height:100%/background-color——本规则
           (0,3,2) 只赢 content/position 系，未声明三值在 hover gutter（块挂 --hl）或框选
           （--select）时穿透：角标变 100% 宽 flex-shrink:0 的巨型 flex 项，同容器内容块被挤到
           min-content（一字一行竖列，专属实例 6811 实锤复现+修复验证）。显式收编三值=任意态下
           角标恒为行尾小字、容器 flex row 恒稳；代价=速记块上内核选中高亮框不可见（现状该高亮
           本就被角标独占 ::after 破坏成 570px 色条，收编后仅不再炸布局，非新增破坏面） */
        .protyle-wysiwyg div[custom-tomato-idea-interval]:not([custom-tomato-idea-interval=""])::after,
        /* □4 列表项形态：与 ::before 同款 .li 特异性变体（内核 li 伪元素规则防御） */
        .protyle-wysiwyg div.li[custom-tomato-idea-interval]:not([custom-tomato-idea-interval=""])::after {
            content: attr(custom-tomato-idea-interval);
            font-size: 12px;
            color: var(--b3-theme-on-surface);
            opacity: 0.65;
            margin-left: 8px;
            align-self: center;
            position: static;
            flex-shrink: 0;
            white-space: nowrap;
            width: auto;
            height: auto;
            background-color: transparent;
        }
        /* 容器恢复默认字色，flex row 保留（图片 compose 多行块横排） */
        .protyle-wysiwyg div[custom-tomato-idea-time] {
            display: flex !important;
            flex-direction: row !important;
        }
        /* need-0926-10：纯文本类型（custom-tomato-idea-type=PLAIN_KIND，陆杰 09-26 拍板方案 A
           「保留属性仅免显示」）不显示时间胶囊+间隔角标——机制同 need-12 任务项排除变体
           （[idea-type] 加一档特异性）：base 排除 (0,3,2)/(0,4,2) 压 base 显示变体
           (0,2,2)/(0,3,2)（para/super 形态属性挂 p/sb 本体）；.li 变体 (0,4,2)/(0,5,2) 压
           .li 显示变体 (0,3,2)/(0,4,2)（list 形态挂 item）。恒追加（类型固有语义，
           与 cssFlashThoughtsTask 开关正交）；cssFlashThoughts 全局关=本函数不被调用零注入 */
        .protyle-wysiwyg div[custom-tomato-idea-type="${PLAIN_KIND}"][custom-tomato-idea-time]::before,
        .protyle-wysiwyg div.li[custom-tomato-idea-type="${PLAIN_KIND}"][custom-tomato-idea-time]::before {
            content: none;
        }
        .protyle-wysiwyg div[custom-tomato-idea-type="${PLAIN_KIND}"][custom-tomato-idea-interval]:not([custom-tomato-idea-interval=""])::after,
        .protyle-wysiwyg div.li[custom-tomato-idea-type="${PLAIN_KIND}"][custom-tomato-idea-interval]:not([custom-tomato-idea-interval=""])::after {
            content: none;
        }
        /* need-0926-10 排除配套：.li 形态 ::before 无盒不占位后内容块回 34px 让位（普通列表
           圆点/勾选框 protyle-action absolute 占 0~34px，不恢复则内容贴左缘重叠）；恢复
           (0,5,1) 严格压归零规则 (0,4,1)（[idea-type] 加档，同 need-12 excludeRestore 手法） */
        .protyle-wysiwyg div.li[custom-tomato-idea-type="${PLAIN_KIND}"][custom-tomato-idea-time] > [data-node-id] {
            margin-left: 34px;
        }
    `;
    if (taskTime) return css;
    return css + `
        /* ⑤ 任务项（📌→l/i subtype=t）不显示时间标识：时间胶囊+间隔角标成对关。
           排除规则 (0,4,2)/(0,5,2) 压显示变体 (0,3,2)/(0,4,2，need-0926-18 加 :not 空串
           兜底后) 与内核 .li::before (0,3,1)/fold 变体 (0,4,1)——间隔排除侧同步带 :not
           保「严格高于」不落源序平级；单行任务项内核竖线 height 负值本就不显，content:none
           无可见副作用 */
        .protyle-wysiwyg div.li[data-subtype="t"][custom-tomato-idea-time]::before,
        .protyle-wysiwyg div.li[data-subtype="t"][custom-tomato-idea-interval]:not([custom-tomato-idea-interval=""])::after {
            content: none;
        }
        /* ⑤ 排除配套：::before 不占位后内容块让位恢复内核 34px（勾选框 absolute 占 0~34px，
           不恢复则内容贴左缘与勾选框重叠）；特异性 (0,5,1) 压上方归零规则 (0,4,1)。
           普通列表项（subtype=u）不命中——其时间胶囊仍在流内占位、归零规则自洽 */
        .protyle-wysiwyg div.li[data-subtype="t"][custom-tomato-idea-time] > [data-node-id] {
            margin-left: 34px;
        }
    `;
}

// 外观域·界面净化 6 开关（uiclean 2026-09-12，自 seller index.scss 写死规则迁移改造）。
// 选择器相对 seller 原版修正三处：
// ① aria-label 中文锚点（「引用」「修改图标」）换类名锚点——英文界面同样生效，且不受内核
//   「点击图标=展开」设置影响（内核 layout/dock/Files.ts:2073 计数角标=popover__block counter、
//   :2093 文档/笔记本行图标=b3-list-item__icon）；
// ② span[data-type="more"] 加 .layout-tab-bar--readonly 限定——裸选择器误伤收件箱/文件树等
//   面板头的 ⋯ 钮（内核 Wnd.ts:191 页签下拉与 Inbox.ts:67 面板头两处同名）；
// ③ 关闭钮与主页签条对齐加 :not(.layout-tab-bar--readonly) 限定（readonly 条本无关闭钮，防御性）。
// 文档图标用 .sy__file 容器限定（Files.ts:93 面板根独占类；.file-tree 是全体 dock 面板共用类，
// 会误伤书签/标签/反链面板的同名行图标）。
function load_uiClean() {
    const rules: string[] = [];
    if (uiCleanTabClose.get()) {
        rules.push(`ul.layout-tab-bar:not(.layout-tab-bar--readonly) span.item__close { display: none !important; }`);
    }
    if (uiCleanTabBarBtns.get()) {
        rules.push(`.layout-tab-bar--readonly span[data-type="new"],
.layout-tab-bar--readonly span[data-type="more"] { display: none !important; }`);
    }
    if (uiCleanTopbarStatus.get()) {
        rules.push(`span[data-type="inbox"], #statusHelp { display: none !important; }`);
    }
    if (uiCleanEmptyHelp.get()) {
        rules.push(`#editorEmptyHelp, #editorEmptyNewNotebook, #editorEmptyFile { display: none !important; }`);
    }
    if (uiCleanDocTreeBadge.get()) {
        // 计数角标全局隐藏（所有面板的 popover__block counter 与 seller 实效一致）；文档图标限文件树面板
        rules.push(`.popover__block.counter, .sy__file .b3-list-item__icon { display: none !important; }`);
    }
    if (uiCleanDocTreeCompact.get()) {
        // toggle 规则作用面含全部 b3-list 家族（seller 原样），设置文案按此写诚实
        rules.push(`.b3-list-item__toggle { margin: 0 !important; padding-top: 0 !important; padding-bottom: 0 !important; height: 26px !important; }
.b3-list-item[data-type="navigation-file"] { padding-left: 0 !important; }`);
    }
    if (!rules.length) return;
    appendTomatoStyle(rules.join("\n"));
}


