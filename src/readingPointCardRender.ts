// □1（rpcard 战役 2026-09-08）阅读点制卡 custom 卡——reading-point 渲染器。
// 注册面同 anno-chat：plugin.customBlockRenders["reading-point"] = { render({element, content}) }；
// element=DIV.custom-block__content（块 id 在宿主 [data-node-id]，内核已做编辑器事件隔离）；
// 旧内核（<3.8.3）无此注册面 → 不注册，官方 renderFallback <pre> 显围栏原文兜底。
// 卡面（设计拍板=老版原样）：身份行（阅读点家族 #iconBookmark+相对时间）+ excerpt 设点快照
// （超长 CSS 折叠可展开）+「回原文继续读」按钮（先关后跳=libs/cardNav，□8 起与 anno-note 共用；
// 来源行现查=libs/sourceQuery，与 anno-note/anno-chat 复习卡共用）。
// 思源 3.9.0 的新复习界面不跑官方的自绘块渲染：注册时顺手装卡面通道（libs/cardFaceRender），由它来调同一个 render。
// riff 3.9.0 v2 重写在途：升 3.9 前重验 addRiffCards/review 挂卡链（memory 预警）。
import type { EventBus } from "siyuan";
import { getTomatoPluginInstance } from "./libs/utils";
import { debugLog } from "./libs/logUtils";
import { tomatoI18n } from "./tomatoI18n";
import { RPCARD_BLOCK_TYPE } from "./libs/gconst";
import { parseRPCardContent, relativeTime } from "./libs/readingPointCore";
import { cardHostName, goOriginCloseFirst } from "./libs/cardNav";
import { fillSourceRow } from "./libs/sourceQuery";
import { installCardFaceRenderer } from "./libs/cardFaceRender";
import { watchReviewBox } from "./libs/reviewSurface";

/** 最小注册面接口（siyuan 1.2.5 类型声明无 customBlockRenders，结构化窄化避免 as any 满天飞） */
export interface CustomBlockPlugin {
    customBlockRenders?: Record<string, unknown>;
    /** 插件的事件总线：卡面通道的订阅挂在它上面，随总线销毁失效 */
    eventBus: EventBus;
}

/** 特性检测：3.8.3+ 且渲染器已注册（<3.8.3 设点链回落原文块直入卡，ai-grade 同款模式） */
export function supportsReadingPointBlock(): boolean {
    try {
        const renders = (getTomatoPluginInstance() as CustomBlockPlugin | null)?.customBlockRenders;
        return !!renders && typeof renders[RPCARD_BLOCK_TYPE] === "object";
    } catch {
        return false;
    }
}

export function registerReadingPointCardRender(plugin: CustomBlockPlugin): void {
    if (!plugin.customBlockRenders) return; // <3.8.3：不注册，官方 fallback 兜底
    plugin.customBlockRenders[RPCARD_BLOCK_TYPE] = {
        render: ({ element, content }: { element: HTMLElement; content: string }) => {
            renderCard(element, content);
        },
    };
    // 传整张表：三个渲染器（anno-chat、reading-point、anno-note）谁先注册谁装，同一条总线只装一次，返回值不用接
    installCardFaceRenderer(plugin.eventBus, plugin.customBlockRenders);
}

function renderCard(element: HTMLElement, content: string): void {
    const data = parseRPCardContent(content);
    const host = cardHostName(element);
    debugLog("rp_card_render", `ok=${!!data} host=${host}`, "readpoint");
    if (!data) {
        const tip = document.createElement("div");
        tip.className = "tomato-rp-card__broken";
        tip.textContent = tomatoI18n.卡面内容无法解析;
        element.append(tip);
        return;
    }
    const card = document.createElement("div");
    card.className = "tomato-rp-card";

    // ---- 身份行：阅读点家族图标 + 标题 + 相对时间（设点时刻快照）----
    // svg 图标一律 innerHTML 注入：DOM API setAttribute("xlink:href") 建的是字面冒号名
    // 属性（非 xlink 命名空间），<use> 解析不到=图标占位不画（vision P1 实锤；内核模板
    // 走 innerHTML 由 parser 自动映射命名空间故无恙）
    const head = document.createElement("div");
    head.className = "tomato-rp-card__head";
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.innerHTML = '<use xlink:href="#iconBookmark"></use>';
    const title = document.createElement("span");
    title.className = "tomato-rp-card__title";
    title.textContent = tomatoI18n.阅读点;
    const meta = document.createElement("span");
    meta.className = "tomato-rp-card__meta";
    meta.textContent = tomatoI18n.阅读点时间(relativeTime(data.ts, new Date()));
    head.append(icon, title, meta);
    card.append(head);

    // ---- 来源行（2026-09-09 群反馈）：仅复习界面宿主——《文档》· 小节 · /路径全显示。
    // 编辑器宿主卡就在原文下方，标题是噪音故不渲染。现查回填（存量卡零迁移、改名跟最新），
    // 查空（孤儿卡）/失败=静默不显
    if (host === "review") {
        const source = document.createElement("div");
        source.className = "tomato-rp-card__source";
        source.hidden = true; // 现查到才显，空行不占高
        card.append(source);
        void fillSourceRow(source, data.origin, "readpoint"); // label 保 rp 观测连续（共享抽取后事件名统一 card_source）
    }

    // ---- excerpt 快照：设点时原文全文（超长折叠，溢出才显展开钮）----
    const body = document.createElement("div");
    body.className = "tomato-rp-card__excerpt";
    body.textContent = data.excerpt;
    const more = document.createElement("button");
    more.className = "tomato-rp-card__more";
    more.hidden = true; // 溢出检测通过才显（rAF 后测 scrollHeight）
    const moreLabel = document.createElement("span");
    moreLabel.textContent = tomatoI18n.展开全文;
    more.append(moreLabel);
    more.addEventListener("click", () => {
        const open = !body.classList.contains("is-open");
        body.classList.toggle("is-open", open);
        moreLabel.textContent = open ? tomatoI18n.收起 : tomatoI18n.展开全文;
        if (!open) measure(); // 收起时展开着面已经变宽、摘录放得下了：盒子的高没变、观察器不会报，钮就靠这一下收
    });
    card.append(body, more);

    // ---- 回原文继续读：先关复习界面（官方正门）后跳原块 ----
    const go = document.createElement("button");
    go.className = "tomato-rp-card__go";
    go.setAttribute("aria-label", tomatoI18n.回原文继续读);
    const gIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    gIcon.innerHTML = '<use xlink:href="#iconForward"></use>';
    go.append(gIcon, document.createTextNode(tomatoI18n.回原文继续读));
    go.addEventListener("click", () => void goOriginCloseFirst(go, data.origin, "readpoint"));
    card.append(go);
    element.append(card);

    // 折叠溢出检测须在挂载后测（挂载前 scrollHeight 恒 0）。量法可重入：溢出才出钮、放得下就收
    const measure = () => {
        // 展开着不量、不动钮：点「展开全文」本身就把摘录盒撑高，观察器跟着报一次，这时量是「放得下」——照量就把「收起」钮藏了
        if (body.classList.contains("is-open")) return;
        more.hidden = !(body.scrollHeight > body.clientHeight + 4);
    };
    requestAnimationFrame(measure);
    // 思源 3.9.0 的新复习面：面是在摘录放得下的宽度画的，之后搬到页签右侧、窗口缩小，摘录被截断，只量这一下钮就不出来
    // （对表第 46 行）。盒子宽高一变再量；只在新复习面的卡面上盯（watchReviewBox 自己判，普通文档里什么都不做），
    // 盒子从页面上没了它自己断开
    watchReviewBox(body, measure);
}
