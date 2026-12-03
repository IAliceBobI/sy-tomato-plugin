// 批注「显示在段落下面」（纯文字，2026-12-03 bear 定）。开关 commentBoxAnnoBelow 开着时，每个带批注的段落下面
// 直接用文字显示它的批注，正文自动让位——不用点开、不压字；不靠鼠标、不量页面，手机上也一样能用。
//
// 做法（2026-12-03 mw-small 实测走通）：照批注颜色（annoColors.ts）的路子——按块 id 生成样式规则，写进页面里
// 唯一的一张样式表。批注文字放在规则的 content 里，靠伪元素（块的内容元素的 ::after）显示成段落下面的一块
// （长相在 index.scss「番茄批注 · 视觉层」）。不往页面结构里塞东西、不往块上写属性：内核每改一次块就重画
// 这一块，塞进去的东西会被冲掉；伪元素不在页面结构里，保存、复制都不会带上批注文字（实测：打字保存后内核里
// 的正文不带批注文字，选中整段、跨段也都不带）。块重画后规则按块 id 仍然命中，不用重画。
//
// 登记：Annotations.syncDiv 每回过带批注的块时调 syncBlock（装载、点编辑区、每次内容事务之后都会过一遍），
// 每次按这一块现在的条目重算；滚动加载出来的、浮窗里的副本靠开关开着时挂的内容监听兜底。删掉的批注留下的
// 规则没有元素能命中，无害。
//
// 悬停联动（两个方向，顶替就近常显那根引线）：
//   - 鼠标掠过正文里的批注标记 → 这段的批注行亮起来：纯样式，index.scss 里靠 :has() 认，不用脚本。
//   - 鼠标掠过批注行 → 正文里对应的标记加重：伪元素收不到鼠标事件，脚本按位置认（鼠标在这段最后一个字之下、
//     又在段的内容之内），给宿主块和标记各加一个类。一段里几条批注时是整段联动——批注行是一个整体，分不出哪一行。
//   点批注行＝在这段第一条带标记的批注的标记上合成一次 click，走 Annotations.ts 现成的查看气泡（块级批注合成到
//   宿主块，同就近常显点卡片的做法）。
//
// 和「就近常显」（annoLayer.ts）是二选一，两个同时开会重复显示：设置面板里开一个会关掉另一个（ConfAnno.svelte）。
// 批注总开关关着时这里也不出（就近常显漏过这一条，见 docs/checkpoints/README.md 的遗留②）。
import { annoColorOf } from "./annoColors";
import { annoTextToHtml } from "./annoKramdown";
import { ANNO_SPAN_SEL } from "./annoDom";
import { ANNOTATIONS_ATTR, ANNO_HREF_PREFIX, parseAnnotations, type TomatoAnnotation } from "./annotationsAttr";
import { commentBoxAnnoBelow, commentBoxAnnoViewFontSize, commentBoxCheckbox } from "./stores";
import { debugLog } from "./logUtils";

/** 样式表的 id（插件重载是新一代模块：按 id 复用同一张，不重复长） */
export const ANNO_INLINE_SHEET_ID = "tomato-anno-inline-rules";
/** 每条批注在段落下面最多露这么多字，超出的截掉加省略号（全文点批注行看） */
export const ANNO_INLINE_MAX_CHARS = 120;
/** 鼠标停在批注行上时挂在宿主块上的类：批注行自己亮（掠过正文标记时靠 :has()，走的是另一条选择器） */
export const ANNO_INLINE_HOST_HOVER_CLASS = "tomato-anno-below-hover";
/** 鼠标停在批注行上时挂在正文标记上的类：对应的字加重 */
export const ANNO_INLINE_MARK_HOVER_CLASS = "tomato-anno-below-mark";
/** 批注行字号跟「查看字号」，写在这个变量上（index.scss 读） */
const FS_VAR = "--tomato-anno-below-fs";
/** 鼠标离这段最后一个字的底至少这么多像素才算到了批注行上 */
const ROW_GAP_PX = 3;

/** 块 id、批注 id 的字符集（newID 的产物）；带别的字符的不进样式表（防手改属性往 CSS 里塞东西） */
const SAFE_ID = /^[0-9A-Za-z-]+$/;

// ---------------------------------------------------------------------------
// 纯函数
// ---------------------------------------------------------------------------

/** 块属性行（{: …}）：批注正文里不该有，有了也不显示 */
const IAL_LINE_RE = /^[ \t]*\{:[^}\n]*\}[ \t]*$/gm;
const WIKI_ALIAS_RE = /\[\[([^|\]\n]*)\|([^|\]\n]*)\]\]/g;
const WIKI_RE = /\[\[([^|\]\n]*)\]\]/g;
const REF_RE = /\(\(\d{14}-[0-9a-z]{7}\s+"([^"\n]*)"\)\)/g;
const REF_BARE_RE = /\(\(\d{14}-[0-9a-z]{7}\)\)/g;
const STRIKE_RE = /~~([^~\n]+)~~/g;
const MARK_RE = /==([^=\n]+)==/g;
const CODE_SPAN_RE = /`([^`\n]+)`/g;
/** 行内代码先换成这个占位，拍平别的标记后再放回来（代码里的 ~~、== 是字面，不能动）。
 *  不用 annoKramdown 的 \u0000N\u0000：它的还原正则会把别人的占位也当成自己的 */
const CODE_SLOT = "\u0001";

function flattenMarks(text: string): string {
    const codes: string[] = [];
    let out = text.replace(CODE_SPAN_RE, (_m, c: string) => {
        codes.push(c);
        return `${CODE_SLOT}${codes.length - 1}${CODE_SLOT}`;
    });
    out = out
        .replace(IAL_LINE_RE, "")
        .replace(WIKI_ALIAS_RE, "$2")
        .replace(WIKI_RE, "$1")
        .replace(REF_RE, "$1")
        .replace(REF_BARE_RE, "")
        .replace(STRIKE_RE, "$1")
        .replace(MARK_RE, "$1");
    return out.replace(/\u0001(\d+)\u0001/g, (_m, i: string) => codes[Number(i)] ?? "");
}

/** 有序列表给每项补上序号（先记成临时标记，免得下一步再给它加点）；其余的 <li> 前面补一个点；</li> 后面换行 */
function listText(html: string): string {
    const withNum = html.replace(/<ol>(.*?)<\/ol>/g, (_m, inner: string) => {
        let n = 0;
        return inner.replace(/<li>/g, () => `<li-num>${++n}. `);
    });
    return withNum
        .replace(/<li>/g, "· ")
        .replace(/<li-num>/g, "")
        .replace(/<\/li>/g, "\n");
}

/** 批注正文（kramdown）→ 纯文字：段落之间、段落里的换行都保留；列表项一行一个；标记全去掉 */
export function annoPlainText(text: string): string {
    const html = annoTextToHtml(flattenMarks(text ?? ""));
    return listText(html)
        .replace(/<br\s*\/?>/g, "\n")
        .replace(/<\/p>/g, "\n")
        .replace(/<\/?[a-z][^>]*>/gi, "")
        .replace(/\[([^\]\n]*)\]\(([^)\n]*)\)/g, "$1") // 白名单外的链接（siyuan:// 等）留文字去地址
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{2,}/g, "\n")
        .trim();
}

/** 文字进 CSS 的 content：外面包双引号，双引号、反斜杠转义，换行写成 \A 加一个空格，别的控制字符去掉 */
export function cssContentString(s: string): string {
    const body = s
        .replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"')
        .replace(/\n/g, "\\A ")
        .replace(/\t/g, " ")
        .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    return `"${body}"`;
}

/** 一条批注最多露 max 个字（按字数不按字节，emoji 不被劈开）；超出的截掉，末尾加省略号 */
export function clipAnnoLine(text: string, max: number = ANNO_INLINE_MAX_CHARS): string {
    const cps = [...text];
    if (cps.length <= max) return text;
    return cps.slice(0, max - 1).join("") + "…";
}

/**
 * 一个块的规则正文（进样式表的那一段；没有要显示的条目返回空串）。
 * 段落、标题、列表项里的段落、引述里的段落：规则按块 id 选中它的内容元素，这个块的批注全部拼在一条里、各占一行；
 * 第一条带颜色的批注的颜色写在变量上，段落左缘的色条跟它。
 * 表格：带批注的是整张表这个块，规则落到含那个标记的单元格上（td/th；表格里带「可编辑」属性的是整张 table，
 * 单元格自己没有），每条批注各一条（同一个单元格里几条时只显示最后一条）；整段的块级批注在表格上没有落的地方，不显示。
 * 已经存成文档里的块的批注（条目带 bid）不画：块本身就是它的正文、就在段落下面，再画就重了。
 */
export function annoInlineRule(blockId: string, blockType: string | null | undefined, allEntries: readonly TomatoAnnotation[]): string {
    if (!SAFE_ID.test(blockId)) return "";
    const entries = allEntries.filter((e) => e.bid == null);
    if (blockType === "NodeTable") {
        const rules: string[] = [];
        for (const e of entries) {
            if (e.sel == null || !SAFE_ID.test(e.id)) continue;
            const t = clipAnnoLine(annoPlainText(e.text));
            if (!t) continue;
            rules.push(
                `div[data-node-id="${blockId}"] :is(td,th):has(span[data-href="${ANNO_HREF_PREFIX}${e.id}"])::after{content:${cssContentString(t)}}`,
            );
        }
        return rules.join("\n");
    }
    const lines = entries.map((e) => clipAnnoLine(annoPlainText(e.text))).filter(Boolean);
    if (lines.length === 0) return "";
    const color = entries.map((e) => annoColorOf(e.color)).find((c) => c != null);
    return `div[data-node-id="${blockId}"] > [contenteditable="true"]::after{content:${cssContentString(lines.join("\n"))}${color ? `;--tomato-anno-color:${color}` : ""}}`;
}

/** 鼠标是不是停在批注行上：在这段最后一个字的底之下（留 ROW_GAP_PX 的空）、又在段的内容元素之内 */
export function isOnAnnoRow(mouseY: number, textBottom: number, contentBottom: number): boolean {
    return mouseY > textBottom + ROW_GAP_PX && mouseY <= contentBottom;
}

// ---------------------------------------------------------------------------
// 样式表登记
// ---------------------------------------------------------------------------

/** 块 id → 规则正文 */
const rules = new Map<string, string>();
let sheet: HTMLStyleElement | null = null;
let css = "";

/** 登记一个块里的批注（Annotations.syncBlock 每回都调）。每次按现在的条目重算；没变化不碰样式表 */
export function registerAnnoInline(blockId: string, blockType: string | null | undefined, entries: readonly TomatoAnnotation[]): void {
    const rule = annoInlineRule(blockId, blockType, entries);
    const old = rules.get(blockId) ?? "";
    if (old === rule) return;
    if (rule) rules.set(blockId, rule);
    else rules.delete(blockId);
    flush();
}

function flush(): void {
    css = [...rules.values()].join("\n");
    if (!css) {
        sheet?.remove();
        sheet = null;
        return;
    }
    if (!sheet) {
        // 插件重载后旧代的样式表还留在页面上（新一代模块的登记从空的开始）：按 id 摘掉旧的再建，页面里始终只有一张
        document.getElementById(ANNO_INLINE_SHEET_ID)?.remove();
        sheet = document.createElement("style");
        sheet.id = ANNO_INLINE_SHEET_ID;
        document.head.appendChild(sheet);
    }
    if (sheet.textContent !== css) sheet.textContent = css;
}

/** 页面上现在生效的规则（样式表里的原文） */
export function annoInlineCss(): string {
    return css;
}

/** 卸载：规则、样式表全清 */
export function resetAnnoInline(): void {
    rules.clear();
    css = "";
    sheet?.remove();
    sheet = null;
}

// ---------------------------------------------------------------------------
// 开关、页面监听
// ---------------------------------------------------------------------------

let loaded = false;
let running = false;
const unsubs: Array<() => void> = [];
let mo: MutationObserver | null = null;
let rebuildTimer: number | undefined;
let frame = 0;
/** 鼠标此刻停在哪一段的批注行上（宿主块）；不在任何批注行上=null */
let hovered: HTMLElement | null = null;

const enabled = () => loaded && commentBoxAnnoBelow.get() === true && commentBoxCheckbox.get() === true;

/** 开关开着才登记；关着时已有的规则顺手撤掉（开关是刚关上的情况） */
function syncBlock(div: HTMLElement): void {
    const blockId = div.getAttribute("data-node-id") ?? "";
    if (!enabled()) {
        if (rules.has(blockId)) registerAnnoInline(blockId, "", []);
        return;
    }
    registerAnnoInline(blockId, div.getAttribute("data-type"), parseAnnotations(div.getAttribute(ANNOTATIONS_ATTR)));
}

function syncAllBlocks(): void {
    document.querySelectorAll<HTMLElement>(`div[${ANNOTATIONS_ATTR}]`).forEach(syncBlock);
}

function textBottomOf(content: HTMLElement): number {
    // 这段正文内容的底＝最后一个字的底（伪元素不在页面结构里，量不到它，正好）。折叠到段末的 range 量的高度是 0，不能用
    let bottom = -Infinity;
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
        if (!node.textContent?.length) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        const rects = range.getClientRects();
        if (rects.length) bottom = Math.max(bottom, rects[rects.length - 1].bottom);
    }
    return bottom;
}

function clearHover(): void {
    if (!hovered) return;
    hovered.classList.remove(ANNO_INLINE_HOST_HOVER_CLASS);
    hovered.querySelectorAll(`.${ANNO_INLINE_MARK_HOVER_CLASS}`).forEach((m) => m.classList.remove(ANNO_INLINE_MARK_HOVER_CLASS));
    hovered = null;
}

/** 这个坐标底下是哪一段的批注行（宿主块）；不在批注行上=null */
function rowHostAt(x: number, y: number): HTMLElement | null {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    // 段落里取它的内容元素；表格里内容元素是整张 table（最后一个字在最后一行），要取鼠标所在的那个单元格
    const content = (el?.closest?.('[contenteditable="true"], td, th')) as HTMLElement | null;
    const host = (content?.closest(`div[${ANNOTATIONS_ATTR}]`) ?? null) as HTMLElement | null;
    if (!content || !host || !content.contains(el) || !rules.has(host.getAttribute("data-node-id") ?? "")) return null;
    return isOnAnnoRow(y, textBottomOf(content), content.getBoundingClientRect().bottom) ? host : null;
}

function onMove(ev: MouseEvent): void {
    if (frame) return;
    const {clientX, clientY} = ev;
    frame = requestAnimationFrame(() => {
        frame = 0;
        const hit = rowHostAt(clientX, clientY);
        if (hit === hovered) return;
        clearHover();
        if (!hit) return;
        hovered = hit;
        hit.classList.add(ANNO_INLINE_HOST_HOVER_CLASS);
        hit.querySelectorAll(ANNO_SPAN_SEL).forEach((m) => m.classList.add(ANNO_INLINE_MARK_HOVER_CLASS));
    });
}

/** 点批注行＝点这段第一条带标记的批注的标记（没有标记的块级批注合成到宿主块自己），走现成的查看气泡。
 *  鼠标其实已经不在批注行上（切走页签、滚过之后没动鼠标就点了别处）：先把留着的高亮清掉 */
function onClick(ev: MouseEvent): void {
    if (!ev.isTrusted) return;
    if (hovered && rowHostAt(ev.clientX, ev.clientY) !== hovered) clearHover();
    if (!hovered) return;
    const target = hovered.querySelector(ANNO_SPAN_SEL) ?? hovered;
    target.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true, clientX: ev.clientX, clientY: ev.clientY}));
}

function applyFontSize(): void {
    const fs = commentBoxAnnoViewFontSize.get();
    if (enabled() && typeof fs === "number" && fs > 0) document.documentElement.style.setProperty(FS_VAR, `${fs}px`);
    else document.documentElement.style.removeProperty(FS_VAR);
}

function start(): void {
    if (running) return;
    running = true;
    // 上一代模块（插件重载前）加在正文上的高亮类还留在页面里：新一代从空的开始，先摘掉
    document
        .querySelectorAll(`.${ANNO_INLINE_HOST_HOVER_CLASS}, .${ANNO_INLINE_MARK_HOVER_CLASS}`)
        .forEach((el) => el.classList.remove(ANNO_INLINE_HOST_HOVER_CLASS, ANNO_INLINE_MARK_HOVER_CLASS));
    mo = new MutationObserver(() => {
        clearTimeout(rebuildTimer);
        rebuildTimer = window.setTimeout(syncAllBlocks, 150);
    });
    mo.observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: [ANNOTATIONS_ATTR]});
    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("click", onClick, true);
    // 滚动、切走页签之后鼠标没动，底下已经不是那一段了：高亮不能留在原处
    document.addEventListener("scroll", clearHover, true);
    document.addEventListener("mouseleave", clearHover);
    window.addEventListener("blur", clearHover);
    applyFontSize();
    syncAllBlocks();
}

function stop(): void {
    if (!running) return;
    running = false;
    mo?.disconnect();
    mo = null;
    clearTimeout(rebuildTimer);
    cancelAnimationFrame(frame);
    frame = 0;
    document.removeEventListener("mousemove", onMove, true);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("scroll", clearHover, true);
    document.removeEventListener("mouseleave", clearHover);
    window.removeEventListener("blur", clearHover);
    clearHover();
    document.documentElement.style.removeProperty(FS_VAR);
    for (const id of [...rules.keys()]) registerAnnoInline(id, "", []);
}

/** 开关（本开关、批注总开关）一改即时生效 */
function onToggle(): void {
    if (!loaded) return;
    if (enabled()) start();
    else stop();
}

export const annoInline = {
    /** 装载处调一次（Annotations.onload）：订阅开关；开关开着就开工。
     *  这是加在批注链末尾的附加功能：这里出了岔子不能把前面的悬停、点击、气泡一起带倒，所以兜一层 */
    onload() {
        if (loaded) return;
        loaded = true;
        try {
            unsubs.push(
                commentBoxAnnoBelow.subscribe(onToggle),
                commentBoxCheckbox.subscribe(onToggle),
                commentBoxAnnoViewFontSize.subscribe(applyFontSize),
            );
            if (enabled()) start();
        } catch (e) {
            debugLog("anno_inline", `onload failed: ${String(e)}`, "anno");
        }
    },
    /** 卸载、关插件（Annotations.unload）：规则、样式表、监听、观察器全清 */
    unload() {
        if (!loaded) return;
        try {
            stop();
        } catch (e) {
            debugLog("anno_inline", `unload failed: ${String(e)}`, "anno");
        }
        for (const u of unsubs) u();
        unsubs.length = 0;
        resetAnnoInline();
        loaded = false;
    },
    /** 开关一改即时生效 */
    syncEnabled: onToggle,
    /** 一个块的条目变了（Annotations.syncDiv 每回都调）：按现在的条目重算这个块的规则 */
    syncBlock(div: HTMLElement) {
        try {
            syncBlock(div);
        } catch (e) {
            debugLog("anno_inline", `syncBlock failed: ${String(e)}`, "anno");
        }
    },
    /** 读数、排查用：开关现在算不算开着、样式表里有没有这个块 */
    isOn: enabled,
    has(blockId: string): boolean {
        return rules.has(blockId);
    },
};
