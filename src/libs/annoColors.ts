// 批注自己的颜色（Pro，2026-12-02 bear 定「改颜色挂 Pro」）：色板、存下来的颜色值、正文里标记的跟色。
//
// 颜色存在每条批注自己的 color 字段里（块属性 custom-tomato-annotations 的 JSON），值是思源内置字色变量
// （var(--b3-font-colorN)，N=1~13）——跟主题明暗自动变，用户在思源「管理颜色」里改了色板也跟着变。
// 没存（或存了不认的写法）就是默认色番茄橙。改颜色的入口是批注气泡里的色点（AnnoBubble.svelte，Pro 门禁），
// 写入走 Annotations.doSetColor。
//
// 跟色的三处：就近常显的卡片色条和引线（annoLayer 读同一条 color）、正文里的标记（本文件）。
// 标记不往 span 上写行内样式：内核每改一次块就重画这一块，行内写的东西会被冲掉、等下一次同步再补回来，
// 颜色比收帽装饰显眼，会闪。改成按批注 id 生成样式规则，写进页面里唯一的一张样式表，内核重画多少次都在，
// 反链浮窗里同一段的副本也一起管到。块级批注没有标记，规则按宿主块的 id 命中整块（左缘色条、整段下划线）。
//
// 登记在 Annotations.syncDiv 里（装载、点编辑区、每次内容事务之后都会过一遍带批注的块）：每次按这一块现在的
// 条目重算，改回默认、换了颜色自然跟上。删掉的批注留下的规则没有元素能命中，无害，不用清。

import { ANNO_HREF_PREFIX, type TomatoAnnotation } from "./annotationsAttr";

/** 这条批注自己的颜色写在这个变量上；index.scss 里标记的下划线、微底色，块级色条都读它 */
export const ANNO_COLOR_VAR = "--tomato-anno-color";
/** 样式表的 id（插件重载是新一代模块：按 id 复用同一张，不重复长） */
export const ANNO_COLOR_SHEET_ID = "tomato-anno-color-rules";

const COLOR_OK = /^(#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([\d\s.,%/]+\)|var\(--[\w-]+\)|[a-z]+)$/i;
/** 批注 id、块 id 的字符集（newID 的产物）；带别的字符的不进样式表（防手改属性往 CSS 里塞东西） */
const SAFE_ID = /^[0-9A-Za-z-]+$/;

/** 批注自己的颜色：只放心得进 CSS 的写法（十六进制、rgb/hsl、var()、颜色名），别的一律回 null 用默认色 */
export function annoColorOf(color: string | null | undefined): string | null {
    if (typeof color !== "string") return null;
    const v = color.trim();
    return v && COLOR_OK.test(v) ? v : null;
}

/**
 * 色板：第一个 0＝默认（番茄橙），其余是思源内置字色号（思源 themes 目录各主题 theme.css 里的 --b3-font-colorN）：
 * 红 1、蓝 3、绿 4、品红 9、青 10、黄褐 12、灰 5。挑的是彼此拉得开、当标记下划线看得清的几个；
 * 橙 2、7 和默认色太近，13 是背景色，都不要
 */
export const ANNO_PALETTE: readonly number[] = [0, 1, 3, 4, 9, 10, 12, 5];

/** 色点上显示的颜色：默认色就是番茄橙 */
export function annoDotColor(n: number): string {
    return n === 0 ? "var(--b3-theme-secondary)" : `var(--b3-font-color${n})`;
}

/** 存进 color 字段的值：默认不存（null＝把这个键删掉） */
export function annoStoredColor(n: number): string | null {
    return ANNO_PALETTE.includes(n) && n !== 0 ? `var(--b3-font-color${n})` : null;
}

/** 存下来的颜色 → 色板上的色号（色点高亮用）；不在色板上的（手改的十六进制）、没存的都算默认 0 */
export function annoColorIndexOf(color: string | null | undefined): number {
    const m = /^var\(--b3-font-color(\d{1,2})\)$/.exec(annoColorOf(color) ?? "");
    return m && ANNO_PALETTE.includes(Number(m[1])) ? Number(m[1]) : 0;
}

/** 选区级：批注 id → 颜色 */
const spanColors = new Map<string, string>();
/** 块级：宿主块 id → 颜色 */
const blockColors = new Map<string, string>();
let sheet: HTMLStyleElement | null = null;
let css = "";

/**
 * 登记一个块里的批注颜色（Annotations.syncDiv 每回都调）：选区级的按批注 id 命中它的标记，块级的按这个块的
 * id 命中整块（好几条块级批注取第一条带颜色的）。每次按现在的条目重算：改回默认、换了颜色自然跟上。
 * 没变化不碰样式表。
 */
export function registerAnnoColors(blockId: string, entries: readonly TomatoAnnotation[]): void {
    let changed = false;
    let blockColor: string | null = null;
    for (const e of entries) {
        const c = annoColorOf(e.color);
        if (e.sel != null) {
            const old = spanColors.get(e.id);
            if (c == null || !SAFE_ID.test(e.id)) {
                if (old != null) {
                    spanColors.delete(e.id);
                    changed = true;
                }
            } else if (old !== c) {
                spanColors.set(e.id, c);
                changed = true;
            }
        } else if (c != null && blockColor == null && SAFE_ID.test(blockId)) {
            blockColor = c;
        }
    }
    const oldBlock = blockColors.get(blockId);
    if (blockColor == null) {
        if (oldBlock != null) {
            blockColors.delete(blockId);
            changed = true;
        }
    } else if (oldBlock !== blockColor) {
        blockColors.set(blockId, blockColor);
        changed = true;
    }
    if (changed) flush();
}

function flush(): void {
    const rules: string[] = [];
    for (const [id, c] of spanColors) {
        rules.push(`span[data-href="${ANNO_HREF_PREFIX}${id}"],a[href="${ANNO_HREF_PREFIX}${id}"]{${ANNO_COLOR_VAR}:${c}}`);
    }
    for (const [id, c] of blockColors) rules.push(`div[data-node-id="${id}"]{${ANNO_COLOR_VAR}:${c}}`);
    css = rules.join("");
    if (!css) {
        sheet?.remove();
        sheet = null;
        return;
    }
    if (!sheet) {
        // 插件重载后旧代的样式表还留在页面上（新一代模块的登记从空的开始）：按 id 摘掉旧的再建，页面里始终只有一张
        document.getElementById(ANNO_COLOR_SHEET_ID)?.remove();
        sheet = document.createElement("style");
        sheet.id = ANNO_COLOR_SHEET_ID;
        document.head.appendChild(sheet);
    }
    if (sheet.textContent !== css) sheet.textContent = css;
}

/** 页面上现在生效的规则（样式表里的原文） */
export function annoColorCss(): string {
    return css;
}

/** 卸载：规则、样式表全清 */
export function resetAnnoColors(): void {
    spanColors.clear();
    blockColors.clear();
    css = "";
    sheet?.remove();
    sheet = null;
}
