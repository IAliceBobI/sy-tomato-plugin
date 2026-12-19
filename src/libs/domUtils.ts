// 纯 DOM/protyle/编辑器工具（不触网络 API）。从原 utils.ts 拆出（2026-08 重构），utils.ts 现为 re-export 桶。
import { Dialog, IProtyle, Protyle, getAllEditor } from "siyuan";
import * as gconst from "./gconst";
import { events } from "./Events";
import { DestroyManager } from "./destroyer";
import { cleanText } from "./strUtils";

export function closeTab(title: string) {
    return closeTabByTitle([{ title, id: "1" }], "2");
}

export function closeTabByTitle(tabs: AttrType[], excludeDocID: string) {
    let closed = false;
    if (tabs?.length > 0) {
        const openedTabs = [...document.querySelectorAll(`span.item__text`)];
        for (const tab of tabs) {
            if (tab.id === excludeDocID) continue;
            const f = openedTabs.find(o => o.textContent === tab.title);
            if (f) {
                (f.nextElementSibling as HTMLButtonElement)?.click();
                closed = true;
            }
        }
    }
    return closed;
}

/** 按 docID 关页签（$$dailynote 球等「页签标题≠绑定名」场景 closeTab 按标题恒 miss）。
 *  页签文档 id=tab.model.editor.protyle.block.rootID（model 本体差一层 .editor，直取
 *  model.protyle 恒 undefined）；走 layout 树递归，Tab.close() 官方通道 */
export function closeTabByDocID(docID: string) {
    if (!docID) return false;
    const walk = (o: any): boolean => {
        for (const c of o?.children ?? []) {
            if (c?.model?.editor?.protyle?.block?.rootID === docID) {
                c.close?.();
                return true;
            }
            if (walk(c)) return true;
        }
        return false;
    };
    return walk((window as any).siyuan?.layout);
}

export function getProtyleByDocID(docID: string) {
    return getAllEditor().filter(protyle => protyle.protyle.block.rootID === docID)
}

export function getOpenedEditors() {
    return getAllEditor().map(p => {
        return {
            ial: p?.protyle?.background?.ial as unknown as AttrType,
            protyle: p,
        }
    })
}

/**
 * 当前激活编辑器页签的 protyle。与思源官方 isCurrentEditor（app/src/editor/util.ts）
 * 同源：`.layout__wnd--active > .fn__flex > .layout-tab-bar > .item--focus` 拿激活
 * 页签 data-id，再从 getAllEditor 里匹配该页签的 protyle。
 * **按页签宿主（closest [data-id]）匹配**：块引浮窗/搜索预览等非页签 protyle 即使
 * rootID 相同也不命中——需要「排除浮窗劫持、只要真页签编辑器」的身份校验场景用本函数
 * （□8 P2-2 命令通道，只比 rootID 的旧写法会把浮窗预览同文档误当激活编辑器）。
 * 移动端无此 DOM 结构返回 null。
 */
export function getActiveProtyle(): IProtyle | null {
    if (events.isMobile) return null;
    const activeTab = document.querySelector(".layout__wnd--active > .fn__flex > .layout-tab-bar > .item--focus");
    const dataID = activeTab?.getAttribute("data-id");
    if (!dataID) return null;
    for (const p of getAllEditor()) {
        // 编辑器 protyle 所在 panel 与页签头共享 data-id；浮窗/搜索预览等非页签
        // protyle 的最近 [data-id] 祖先不等于激活页签 id，不会误命中
        const panel = p?.protyle?.element?.closest("[data-id]");
        if (panel?.getAttribute("data-id") === dataID) {
            return p?.protyle ?? null;
        }
    }
    return null;
}

/**
 * 当前激活编辑器页签里的文档 ID（getActiveProtyle 薄封装）。
 * 桌面端 events.docID 只在点击编辑器内容时更新（文档树点开文档不算），需要
 * 「眼前显示的文档」时用本函数；移动端无此 DOM 结构返回空串（events.docID
 * 随 loaded 事件更新，无此问题）。找不到（面板全关/结构变更）返回空串。
 */
export function getActiveDocID(): string {
    return getActiveProtyle()?.block?.rootID ?? "";
}

export function setAttribute(e: any, name: keyof AttrType, value: string) {
    if (e?.setAttribute) e.setAttribute(name, value);
}

export function getAttribute(e: any, name: keyof AttrType): string {
    if (e?.getAttribute) return e.getAttribute(name)
}

export function getChildElements(e: any): HTMLElement[] {
    if (e?.getAttribute && e.childNodes) {
        return [...e.childNodes]
            .filter((e: any) => e.getAttribute) as any
    }
    return []
}

export function removeAttribute(e: any, name: keyof AttrType) {
    if (e?.removeAttribute) return e.removeAttribute(name)
}

export function strIncludeAttr(str: string, name: keyof AttrType) {
    return str?.includes(name);
}

export function setFocusToEditableDiv(editableDiv: HTMLElement) {
    editableDiv.focus();
    const range = document.createRange();
    range.selectNodeContents(editableDiv);
    range.collapse(false);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
}

export function moveCursor2HeadProtyle(protyle: IProtyle, id: string) {
    const newDIV = protyle.element.querySelector(`div[data-node-id="${id}"]`)
    if (newDIV) {
        document.getSelection().collapse(newDIV, 0);
    }
}

export function moveCursor2TailInProtyle(protyle: IProtyle, id: string) {
    const newDIV = protyle.element.querySelector(`div[data-node-id="${id}"]`)
    if (newDIV) {
        if (getAttribute(newDIV.nextElementSibling, "data-node-id")) {
            document.getSelection().collapse(newDIV.nextElementSibling, 0)
        } else {
            document.getSelection().collapse(newDIV, 1);
        }
    }
}

export function moveCursor2TailByDiv(newDIV: HTMLElement) {
    if (newDIV) document.getSelection().collapse(newDIV, 1);
}

export function moveCursor2Tail4List(id: string) {
    const newDIV = document.querySelector(`div[${gconst.DATA_NODE_ID}="${id}"] > div[contenteditable="true"]`);
    if (newDIV) document.getSelection().collapse(newDIV, 0);
}

export function getCursorElement() {
    const selection = document.getSelection();
    return getSyElement(selection?.focusNode as any) as HTMLElement;
}

/** 原生 range 覆盖的顶层块（文档序）。
    思源 3.8（issue 8554）起内容区拖蓝跨块保留文本选区、不再自动转块选，
    用它与 Esc 转块选后的 querySelectorAll 语义对齐：只认 wysiwyg 直接子级的
    data-node-id 块（嵌套块归容器整块），range 不在 container 内返回空。
    守卫须两端都在场：只认 startContainer 时跨面板拖蓝（起点在内终点在外）
    intersectsNode 对本编辑器全块恒真，会整锅端（□8 期3）。 */
export function blocksUnderRange(container: HTMLElement, range: Range): HTMLElement[] {
    if (!range || range.collapsed || !container.contains(range.startContainer) || !container.contains(range.endContainer)) return [];
    return [...container.children].filter(
        b => b.hasAttribute(gconst.DATA_NODE_ID) && range.intersectsNode(b)
    ) as HTMLElement[];
}

/** 拖蓝细粒度覆盖块（文档序）：blocksUnderRange 的细粒度版——range 只盖容器一部分时
    不整锅端容器，下钻到被盖的子块；整盖的块（含整个列表项）整块收以保结构语义；
    叶子块部分盖=整块收（块级消费方语义）。群反馈 650189（fbfeat □5）：列表/引述块
    内拖蓝两段，摘抄/制卡应收那两段而非整个容器。opt-in——tomato 顶层流消费方维持
    「嵌套块归容器」旧语义（blocksUnderRange），仅摘抄/制卡族经 selection.fine 进此通道。 */
export function fineBlocksUnderRange(container: HTMLElement, range: Range): HTMLElement[] {
    if (!range || range.collapsed || !container.contains(range.startContainer) || !container.contains(range.endContainer)) return [];
    // probe 端点须规范化进最深子孙：DOM 边界点全序里 (容器, 子节点数) 恒严格大于
    // 「块内末文本末位」（拖蓝终点几乎总落在后者），裸 selectNodeContents 比较会把
    // 「拖到块内容末尾」误判为未整盖（vitest 实锤：整盖列表项碎成裸段落）。
    const deepest = (n: Node, last: boolean): Node => {
        let c = n;
        while (true) {
            const next = last ? c.lastChild : c.firstChild;
            if (!next) break;
            c = next;
        }
        return c;
    };
    const endOffset = (n: Node) => n.nodeType === 3 ? (n as Text).length : n.childNodes.length;
    const fullyCovered = (b: Element) => {
        const r = document.createRange();
        r.selectNodeContents(b);
        if (b.firstChild) {
            r.setStart(deepest(b, false), 0);
            r.setEnd(deepest(b, true), endOffset(deepest(b, true)));
        }
        return range.compareBoundaryPoints(Range.START_TO_START, r) <= 0
            && range.compareBoundaryPoints(Range.END_TO_END, r) >= 0;
    };
    const out: HTMLElement[] = [];
    const walk = (parent: Element) => {
        for (const b of parent.children) {
            if (!(b instanceof HTMLElement) || !b.hasAttribute(gconst.DATA_NODE_ID)) continue;
            if (!range.intersectsNode(b)) continue;
            if (fullyCovered(b) || !b.querySelector(`[${gconst.DATA_NODE_ID}]`)) out.push(b);
            else walk(b);
        }
    };
    walk(container);
    return out;
}

/** 词级导线选区有效性（MindWire currentTextRange 提纯，二期 □1 工具条/快捷键通道复用）：
 *  非 collapsed + 有实文本 + 单块（setInlineMark 'a' 跨块静默失败）+ 非代码块。
 *  实文本剥零宽空格后判（内核同款语义 toolbar/index.ts:240——块重建后选区常落在
 *  ZWSP 上，不剥会被热键抓成空词起点）。工具条点击/快捷键触发时选区被顶掉，
 *  回退 protyle.toolbar.range 走同一判定。
 *  空白选区（2026-11 群反馈）：选中的只有真空白（空格/换行/制表）时，传了 blank 才按
 *  拖选方向改取紧挨的那个字（blankNeighborRange）；那一侧没有可用的字就换另一侧；只含
 *  零宽空格的不算（内核重建块后残留的假选区，照旧 null）。不传 blank 行为一个字不改。 */
export function normalizeWordRange(range: Range | null | undefined, blank?: WordBlankSide): Range | null {
    if (!range || range.collapsed) return null;
    // startContainer 已脱离文档 = 陈旧兜底 range（内核事务重建块 DOM 后 toolbar.range 残留
    // 旧引用，closest 在脱离子树上照样命中块 div 会误判有效——评审 P1-2；window 选区恒 connected 零误伤）
    if (!range.startContainer?.isConnected) return null;
    const text = range.toString().replace(/\u200b/g, "");
    if (!text.trim()) {
        if (!blank || !text) return null;
        return blankNeighborRange(range, blank) ?? blankNeighborRange(range, blank === "before" ? "after" : "before");
    }
    const asEl = (n: Node) => (n.nodeType === 3 ? n.parentElement : (n as HTMLElement));
    const startBlock = asEl(range.startContainer)?.closest?.("div[data-node-id]");
    const endBlock = asEl(range.endContainer)?.closest?.("div[data-node-id]");
    if (!startBlock || !endBlock || startBlock !== endBlock) return null;
    if (startBlock.getAttribute("data-type") === "NodeCodeBlock") return null;
    return range;
}

/** 空白选区取邻字的方向：before=选区左边那侧（从左往右拖），after=右边那侧 */
export type WordBlankSide = "before" | "after";

/** 邻字可带的行内类型（纯排版格式）：加粗、斜体、下划线、删除线、高亮、上下标、键盘、文字颜色
 *  （文字颜色/字号/字体在内核里都是 data-type="text" + style，Font.ts setFontStyle）。白名单——
 *  链接/别的线的锚词/批注（同为 a）、块引用、标签、行内公式、行内备注、行内代码，以及内核
 *  以后新增的类型一律不当成可用 */
const BLANK_NEIGHBOR_TYPES = new Set(["strong", "em", "u", "s", "mark", "sup", "sub", "kbd", "text"]);

/** 空白选区取邻字（单侧）：从 range 的起点（before）或终点（after）出发，在本块的正文里沿
 *  文本找第一个既非空白也非零宽字符的字（零宽空格；上标/下标/键盘/行内代码这类行内元素首部
 *  的词连接符 \u2060，内核 3.8.12 inlineElementMarker.ts:14-17），一个字＝一个 Unicode 码点。
 *  只认紧挨的第一个字，它必须能安全挂线才返回：到本块为止的祖先全是不带标记的元素，或
 *  data-type 全是纯排版格式的 span。给带含义标记的字写连线标记会把原标记顶掉，旧线当场断、
 *  按 Esc 也回不去（取消只摘新线的标记）——一次手滑只选到空格，不该弄断旁边已有的线。
 *  这一侧没有可用的字返回 null，换另一侧由调用方做。
 *  找的范围＝边界点所在的可编辑容器（到本块为止离得最近的那个带 contenteditable 的元素，或表格
 *  单元格）：段落是它的正文层，标注块标题是 callout-title，表格是所在的那一格——只有同一格里的字
 *  才能互为邻字（内核给链接类标记也要求同块同单元格，toolbar/index.ts setInlineMark）。
 *  字可不可编辑，看离它最近的那个 contenteditable：外层只读、里层又开了可编辑的也算（表格和标注块
 *  标题外面都套着一个只读容器）；块尾属性区、行内块引、只读模式的正文层取不到——那里本来就不该
 *  写标记。嵌套子块在正文容器之外，进不了范围；简化结构里它自带的块级 data-type 也过不了白名单。 */
export function blankNeighborRange(range: Range, side: WordBlankSide): Range | null {
    const asEl = (n: Node) => (n.nodeType === 3 ? n.parentElement : (n as Element));
    const container = side === "before" ? range.startContainer : range.endContainer;
    const offset = side === "before" ? range.startOffset : range.endOffset;
    const block = asEl(container)?.closest?.("div[data-node-id]");
    if (!block || block.getAttribute("data-type") === "NodeCodeBlock") return null;
    // 元素对 contenteditable 的表态：没写算没表态，接着往上找
    const editableState = (el: Element) => el.getAttribute(gconst.CONTENT_EDITABLE);
    // 找的范围：从边界所在元素往上，第一个表态的元素或单元格；到本块都没表态（边界挂在块节点
    // 自身上、或没有正文容器的简化结构）就退回整块
    let scope: Element = block;
    for (let el = asEl(container); el && el !== block; el = el.parentElement) {
        if (editableState(el) !== null || el.tagName === "TD" || el.tagName === "TH") {
            scope = el;
            break;
        }
    }
    const texts: Text[] = [];
    const collect = (n: Node) => {
        if (n.nodeType === 3) {
            texts.push(n as Text);
            return;
        }
        [...n.childNodes].forEach(collect);
    };
    collect(scope);
    // 边界之前的文本长度与上面的节点表同一口径（Range.toString），据此定位到节点内偏移。
    // 不用 compareBoundaryPoints：同一位置的两种表示（元素容器 × 文本节点开头）它分不出来
    const cut = document.createRange();
    cut.setStart(scope, 0);
    cut.setEnd(container, offset);
    const pos = cut.toString().length;

    // 「字」的判据与内核同口径：空白、零宽空格、词连接符都不算（\ufeff 本就在 \s 里，
    // inlineElementBoundary.ts:12 的长文本判定用的是同一套）
    const isChar = (ch: string) => !/\s/.test(ch) && ch !== "\u200b" && ch !== "\u2060";
    const isLead = (code: number) => code >= 0xd800 && code <= 0xdbff;
    const isTrail = (code: number) => code >= 0xdc00 && code <= 0xdfff;
    // [0, to) 里从右往左、[from, 末尾) 里从左往右的第一个字；没有返回 -1
    const lastChar = (data: string, to: number) => {
        for (let k = to - 1; k >= 0; k--) {
            if (isChar(data[k])) return k;
        }
        return -1;
    };
    const firstChar = (data: string, from: number) => {
        for (let k = from; k < data.length; k++) {
            if (isChar(data[k])) return k;
        }
        return -1;
    };
    // 一个字＝一个 Unicode 码点：先碰到的若是代理对的后半截，起点往前并一个码元；
    // 起点是高代理且后半截也在可用段里，整个码点一起收
    const codeStart = (data: string, hit: number) =>
        hit > 0 && isTrail(data.charCodeAt(hit)) && isLead(data.charCodeAt(hit - 1)) ? hit - 1 : hit;
    const codeLength = (data: string, start: number, limit: number) =>
        start + 1 < limit && isLead(data.charCodeAt(start)) && isTrail(data.charCodeAt(start + 1)) ? 2 : 1;
    const isEditableText = (text: Text) => {
        // 可不可编辑看离它最近的那个表态；一路到本块都没表态=简化结构，当可编辑
        for (let el = text.parentElement; el; el = el.parentElement) {
            const state = editableState(el);
            if (state !== null) return state !== "false";
            if (el === block) return true;
        }
        return true;
    };
    const canHangWire = (text: Text) => {
        for (let el = text.parentElement; el && el !== scope; el = el.parentElement) {
            const types = el.getAttribute("data-type");
            if (!types) continue;
            if (el.tagName !== "SPAN") return false;
            if (!types.split(/\s+/).every(t => BLANK_NEIGHBOR_TYPES.has(t))) return false;
        }
        return true;
    };

    let total = 0;
    const starts = texts.map((text) => {
        const start = total;
        total += text.data.length;
        return start;
    });
    const backward = side === "before";
    for (let i = backward ? texts.length - 1 : 0; i >= 0 && i < texts.length; i += backward ? -1 : 1) {
        const text = texts[i];
        const data = text.data;
        // 该节点落在边界这一侧的可用段
        const from = backward ? 0 : Math.max(0, pos - starts[i]);
        const to = backward ? Math.min(data.length, pos - starts[i]) : data.length;
        if (from >= to) continue; // 整个节点在边界另一侧
        if (!isEditableText(text)) return null;
        const hit = backward ? lastChar(data, to) : firstChar(data, from);
        if (hit < 0) continue;
        if (!canHangWire(text)) return null;
        const start = backward ? codeStart(data, hit) : hit;
        const hitRange = document.createRange();
        hitRange.setStart(text, start);
        hitRange.setEnd(text, start + codeLength(data, start, backward ? to : data.length));
        return hitRange;
    }
    return null;
}

/** 拖选方向（空白选区取邻字用）：按下点（anchor）在松开点（focus）之前＝从左往右拖 → before，
 *  否则 after。两点按「选区公共祖先开头的文本长度」比文档序——按下点与 range 起点常是同一
 *  位置的两种表示（元素容器 × 文本节点），比节点身份会判反。没有选区 → before */
export function selectionBlankSide(sel: Selection | null | undefined): WordBlankSide {
    if (!sel || sel.rangeCount === 0 || !sel.anchorNode || !sel.focusNode) return "before";
    const common = sel.getRangeAt(0).commonAncestorContainer;
    const root = common.nodeType === 3 ? common.parentElement : (common as Element);
    if (!root) return "before";
    const textBefore = (node: Node, offset: number) => {
        const probe = document.createRange();
        probe.setStart(root, 0);
        probe.setEnd(node, offset);
        return probe.toString().length;
    };
    return textBefore(sel.anchorNode, sel.anchorOffset) <= textBefore(sel.focusNode, sel.focusOffset) ? "before" : "after";
}

/** 批注选区有效性（□4 划词工具条通道）：非 collapsed + 未脱离文档 + 落在本编辑器内。
 *  与 normalizeWordRange 的差异：批注允许跨块选区（blockSubRanges 逐块拆），不吃它的
 *  单块/非代码块约束；分屏守卫同款——别把 A 屏选区写进 B 屏（MindWire wordWireRange
 *  评审 P1-1）。protyle 缺省（无编辑器上下文）时只做前两档判定 */
export function annoRangeUsable(range: Range | null | undefined, protyle?: IProtyle): boolean {
    if (!range || range.collapsed) return false;
    // startContainer 已脱离文档 = 陈旧兜底 range（内核事务重建块 DOM 后 toolbar.range 残留
    // 旧引用，normalizeWordRange P1-2 同款），写回全局 selection 会造出幽灵选区
    if (!range.startContainer?.isConnected) return false;
    const el = protyle?.wysiwyg?.element;
    // 两端都在场（blocksUnderRange □8 期3 同族）：只认 startContainer 时跨面板拖蓝（起点
    // 在内终点在外）会放行，工具条钮误显+ensureAnnoSelection 不走 toolbar.range 恢复
    if (el && (!el.contains(range.startContainer) || !el.contains(range.endContainer))) return false;
    return true;
}

export function getID(e: HTMLElement | Element | Node, attrs?: string[]) {
    const s = getSyElement(e, attrs);
    if (s) {
        return s.getAttribute(gconst.DATA_NODE_ID);
    }
    return "";
}

export function getSyElement(e1: HTMLElement | Element | Node, attrs?: string[]) {
    const e = e1 as HTMLElement;
    if (!e) return;
    if (e.getAttribute) {
        const id = e.getAttribute(gconst.DATA_NODE_ID);
        if (id) {
            if (attrs) {
                for (const attr of attrs) if (e.hasAttribute(attr)) return e;
            } else {
                return e;
            }
        }
    }
    return getSyElement(e.parentElement, attrs);
}

export function getAllContentEditableElements(element: Element) {
    if (!element) return [];
    const result: Element[] = [];
    // 检查元素本身是否有 contenteditable 属性（不管是 true 还是 false，只读模式下是 false）
    const ce = element.getAttribute(gconst.CONTENT_EDITABLE);
    if (ce === "true" || ce === "false") {
        // 排除 protyle-attr 这类非内容元素
        if (!element.classList.contains("protyle-attr") && !element.classList.contains("protyle-wysiwyg")) {
            result.push(element);
        }
    }
    // 查找后代元素（包括 contenteditable="true" 和 "false"）
    const children = element.querySelectorAll(`[${gconst.CONTENT_EDITABLE}]`);
    for (const child of children) {
        // 排除 protyle-attr 这类非内容元素
        if (!child.classList.contains("protyle-attr")) {
            result.push(child);
        }
    }
    return result;
}

export function getAllText(element: Element[], join = "\n") {
    const txt = element
        .map(getAllContentEditableElements)
        .flat()
        .reduce((a, e) => {
            a.push(e.textContent ?? "");
            return a;
        }, [])
        .filter(i => !!i)
        .join(join);
    return cleanText(txt);
}

export function getAllContentEditableText(element: Element, join = "\n") {
    return getAllText([element], join);
}

/** 块自己的正文容器文本（断句/摘抄断句取文专用）：只认块的直接 [contenteditable]
 *  子层中「无 class」的正文容器。思源正文层恒为无 class 的 <div contenteditable
 *  spellcheck>，而官方 protyle-attr 与第三方插件注入的只读标注容器（如 enhance 块
 *  时间 enProtyleAttrContainer）恒带 class——不枚举类名、以结构特征分界（2026-09-15
 *  鸟反馈：断句把外来插件标注当正文拆出垃圾句）。⚠️不能只认 "true"：只读模式下
 *  正文层也是 false；摘抄克隆体经 cleanDivOnly 已把块内 false 统一翻 true（class
 *  不受影响）。判据失配（无 class 直子不存在）时退回 getAllContentEditableText
 *  老行为——宁混入不漏取。 */
export function getBlockOwnEditableText(element: Element, join = "\n") {
    if (!element) return "";
    const bodies: string[] = [];
    for (const child of Array.from(element.children)) {
        if (child.hasAttribute(gconst.CONTENT_EDITABLE) && child.classList.length === 0) {
            const t = child.textContent ?? "";
            if (t) bodies.push(t);
        }
    }
    if (bodies.length === 0) return getAllContentEditableText(element, join);
    return cleanText(bodies.join(join));
}

/** 块数组版（tailbatch □6 第四消费面）：getAllText(elements) 的同签名替换——逐块
 *  getBlockOwnEditableText 再拼，外来插件只读标注容器不混入（enhance 块时间等）；
 *  单块判据失配自动回退老行为（宁混入不漏取，getBlockOwnEditableText 内建回退） */
export function getBlocksOwnText(elements: Element[], join = "\n") {
    return cleanText(elements.map(e => getBlockOwnEditableText(e, join)).filter(t => !!t).join(join));
}

export function getContenteditableElement(element: Element) {
    if (!element) return element;
    const ed = element.getAttribute(gconst.CONTENT_EDITABLE);
    if ((ed === "true" || ed === "false") && !element.classList.contains("protyle-wysiwyg")) return element;
    let e = element.querySelector(`[${gconst.CONTENT_EDITABLE}="true"]`);
    if (!e) e = element.querySelector(`[${gconst.CONTENT_EDITABLE}="false"]`);
    return e;
}

export function dom2div(dom: string) {
    const div = document.createElement("div") as HTMLElement;
    if (!dom) return div;
    div.innerHTML = dom;
    return div.firstElementChild as HTMLElement;
}

export function isSearchUI(protyle: Protyle) {
    const e = protyle?.protyle?.element as HTMLElement;
    // searchUnRefPreview=搜索「未引用块」预览，与 searchPreview 同场景（内核 search/util.ts:252/262）
    return e?.id === "searchPreview" || e?.id === "searchUnRefPreview"
}

/** 内核悬浮浮层（BlockPanel 容器 .block__popover，内核 Panel.ts 的构造函数里建）内的 protyle：块引用悬停的预览
 * 浮层加载时也 emit loaded-protyle-static（反链数字弹出的浮层不派，见 popoverEditors），守卫链不认会把完整反链面板
 * 挂进浮层、盖住真面板（2026-09-02 □1 实锤）。浮层编辑器容器一律带 block__edit 类（纯预览与可编辑浮窗无 DOM 二分），
 * 故只认 popover 容器祖先、不豁免 block__edit，一律无条件拦——「在悬浮窗内显示底部反链」设置项与 block__edit 判定
 * isFloatUI 恒等于 popover 内=死开关/死代码，已随 □7 a1（2026-09-02 用户拍板）整体退役。 */
export function isPopoverUI(protyle: Protyle) {
    const e = protyle?.protyle?.element as HTMLElement;
    return !!e?.closest(".block__popover");
}

// 复习卡宿主的编辑器：思源 3.8 及更早是卡面根（带 card__block 类）；3.9.0 的新复习界面里，卡面根在 .card__v2-session
// 下面，卡面里另开的内嵌编辑器在 [data-flashcard-inline-editor] 里，这两个容器不带 card__block，往上看祖先才认得出来
export function isCardUI(protyle: Protyle) {
    const e = protyle?.protyle?.element as HTMLElement;
    if (!e) return false;
    return e.classList?.contains("card__block")
        || !!e.closest(".card__v2-session")
        || !!e.closest("[data-flashcard-inline-editor]");
}

/** 内核反链面板（sy__backlink 三型容器）/对话框（b3-dialog）内的编辑器：不发
 * loaded-protyle 事件、事件守卫链覆盖不到，onload resweep（getAllEditor 全量）
 * 会给它们误挂面板（□10 评审 P1）；tomato 自家面板容器在页签编辑器内容区、
 * 不在其内。 */
export function isBacklinkUI(protyle: Protyle) {
    const e = protyle?.protyle?.element as HTMLElement;
    return !!e?.closest(".sy__backlink, .b3-dialog");
}

/** 面板容器的代际标记属性（□10 评审 P2①），常量单源 gconst.BKGEN_ADD。 */

/** BKMaker.installed 的代际增强版：容器无代际标记（极老版本插件挂的残留）或
 * 代数**低于**当前模块实例（旧实例 in-flight handler 在新实例 removeAll() 之后
 * 落地挂载的孤儿，窗口≈一次 API 往返）→ 就地摘除并返回 false；旧实例轮询
 * interval 依 running()（getElementById）判活、摘除后自清。容器代**更高**＝更新
 * 实例已挂载（反向交错：旧 handler 恢复晚于新面板落地）→ 返回 true 让旧 handler
 * 自然跳过——双向字符串不等会把新面板摘掉、挂出旧闭包僵尸（评审 P1-2）；页内
 * 计数器单调递增、页 reload 归零必伴随 DOM 同灭，不存在「容器代更高却应被
 * 当前实例替换」的合法场景。 */
export function installedBkWithGen(bkDivID: string, gen: string): boolean {
    const el = document.querySelector(`div[${gconst.BKMAKER_ADD}="${bkDivID}"]`);
    if (el == null) return false;
    const cur = el.getAttribute(gconst.BKGEN_ADD);
    if (cur == null || Number(cur) < Number(gen)) {
        el.remove();
        return false;
    }
    return true;
}

/** 全量摘除底部反链的 DOM 残留（面板容器 BKMAKER_ADD / 入口条 BKENTRY_ADD）。
 * 插件 reload 把旧实例 Svelte 树打孤儿后，BKMaker.installed() 见残留容器跳过重挂
 * → 该文档面板永久僵尸、仅切页签自愈（□10 缺陷 A）。onload 时调用本函数清场；
 * 旧实例轮询 interval 依 running()（getElementById）判活，残留摘除后下个 tick 自清。
 * 属性名常量单源 gconst.ts（□10 评审 P2）。 */
export function removeBkDomResidue() {
    [...document.querySelectorAll(`[${gconst.BKMAKER_ADD}],div[${gconst.BKENTRY_ADD}]`)]
        .forEach(d => {
            if (d.hasAttribute(gconst.BKENTRY_ADD)) clearBkEntryFloor(d as HTMLElement);
            d.parentElement?.removeChild(d);
        });
}

/** 入口条流内保底的还原侧（09-17 回归修复）：删条前还原 wysiwyg 的 inline
 * min-height（挂载侧写，见 BackLinkBottomBox.applyBkEntryFloor）。不还原则
 * 文档内容被永久撑高。拓扑不变式：条=wysiwyg afterend 的紧邻弟弟。 */
export function clearBkEntryFloor(bar: HTMLElement) {
    const w = bar.previousElementSibling as HTMLElement | null;
    if (w?.hasAttribute?.(gconst.BK_ENTRY_FLOOR_ADD)) {
        w.style.minHeight = "";
        w.removeAttribute(gconst.BK_ENTRY_FLOOR_ADD);
    }
}

export function isCardByUpLook(e: HTMLElement) {
    if (!e) return false;
    if (e.classList?.contains("card__block") === true) {
        return true
    }
    return isCardByUpLook(e?.parentElement);
}

/**
 * 判断一个 DOM 元素当前是否对用户可见。
 *
 * 实测结论（2026-07，思源 3.7.1）：后台页签的 protyle 容器被设为
 * `display:none`（而非从 DOM 卸载），因此 `offsetParent === null` 且
 * `getBoundingClientRect().width === 0`。三者任一即可判定，组合最稳妥。
 */
export function isVisible(el: Element | null | undefined): boolean {
    if (!el || !el.isConnected) return false;
    // offsetParent === null 表示 display:none（或祖先为 fixed/sticky，下方排除）
    if ((el as HTMLElement).offsetParent === null) {
        const cs = getComputedStyle(el);
        // protyle 容器通常是普通定位，fixed/sticky 的极少，单独排除避免误判
        if (cs.position !== "fixed" && cs.position !== "sticky") return false;
    }
    // 兜底：宽高为 0 也算不可见
    const rect = (el as HTMLElement).getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
}

/**
 * 判断一个 protyle 编辑器当前是否对用户可见。
 * 手机端单页签始终可见；桌面端依赖 protyle.element 的可见性。
 */
export function isProtyleVisible(protyle: IProtyle | any): boolean {
    if (events.isMobile) return true;
    return isVisible(protyle?.element);
}

export function getDocLastElement(protyle: IProtyle) {
    return protyle?.wysiwyg?.element?.lastElementChild;
}

export function isEditor(protyle: IProtyle) {
    return !!getAttribute(protyle.element, "data-id") || events.isMobile
}

/** 思源浮窗面板（.block__popover，见 isPopoverUI）里的编辑器们：面板元素 → 登记在 window.siyuan.blockPanels 里的那个
 *  面板对象 → 它对外的 editors（思源 app/src/block/Panel.ts）。思源对两种浮窗不一样（2026-12-01 在 3.8.12 上实测）：
 *  块引用悬停的预览浮窗派「文档加载好」的事件；反链数字的浮窗不派（编辑器带着现成内容建，不走加载那条路），靠事件
 *  接不上的东西（思维导线画线）得拿着面板元素自己来问。面板已经关了、或者还没登记进去 → 空数组 */
export function popoverEditors(panel: HTMLElement): IProtyle[] {
    const panels = (globalThis as { siyuan?: { blockPanels?: unknown[] } }).siyuan?.blockPanels ?? [];
    const out: IProtyle[] = [];
    for (const bp of panels as Array<{ element?: HTMLElement; editors?: Array<{ protyle?: IProtyle }> }>) {
        if (bp?.element !== panel) continue;
        for (const e of bp.editors ?? []) {
            const p = e?.protyle;
            if (p?.element && p.wysiwyg?.element && panel.contains(p.element)) out.push(p);
        }
    }
    return out;
}

/** 思源搜索对话框里的预览编辑器们（挂成对话框的全局搜索；停靠成页签的搜索没有公开的登记处，不在此列）：对话框登记在
 *  window.siyuan.dialogs 里，思源把两份预览编辑器挂在它的 editors 上（app/src/search/spread.ts）。它们不在 getAllEditor 里、
 *  也不在 blockPanels 里，「文档加载好」的事件没赶上的时候（插件重载）只能从这里找。对话框已经关了、还没登记 → 空数组 */
export function dialogSearchEditors(): IProtyle[] {
    const dialogs = (globalThis as { siyuan?: { dialogs?: unknown[] } }).siyuan?.dialogs ?? [];
    const out: IProtyle[] = [];
    for (const d of dialogs as Array<{ editors?: { edit?: Protyle; unRefEdit?: Protyle } }>) {
        for (const e of [d?.editors?.edit, d?.editors?.unRefEdit]) {
            const p = e?.protyle;
            if (p?.element && p.wysiwyg?.element && isSearchUI({ protyle: p } as Protyle)) out.push(p);
        }
    }
    return out;
}

export function getDialogContainer(dialog: Dialog) {
    return dialog?.element?.querySelector("div.b3-dialog > div.b3-dialog__container")
}

export function getProtylesByID(id: string) {
    return getAllEditor()
        ?.filter(protyle => {
            const e = protyle?.protyle?.element?.querySelector(`div[data-node-id="${id}"]`)
            return e != null
        }) ?? []
}

export function icon(name: string, size = 20) {
    if (name.startsWith("icon")) name = name.slice(4)
    if (size) {
        return `<svg width="${size}px" height="${size}px"><use xlink:href="#icon${name}"></use></svg>`;
    }
    return `<svg><use xlink:href="#icon${name}"></use></svg>`;
}

export function saveRestorePagePosition(scrollPositionKey: string, dm: DestroyManager, dialog: HTMLElement, focus = false) {
    if (!dialog || !dm) return;
    function handleScroll() {
        localStorage.setItem(scrollPositionKey, dialog.scrollTop.toString());
    };
    dialog.addEventListener("scroll", handleScroll);
    dm.add(scrollPositionKey, () =>
        dialog.removeEventListener("scroll", handleScroll),
    );
    const savedScroll = localStorage.getItem(scrollPositionKey);
    if (savedScroll) {
        dialog.scrollTop = parseInt(savedScroll, 10);
    }
    if (focus) {
        dialog.focus();
    }
}

/**
 * 同步组成员的页面活副本（□6 数据丢失链修复，2026-08-21）：按 super 块 ID 在本页 DOM 找
 * 带同步标记的可编辑副本，找不到返回 null（调用方回落内核 getBlockDiv）。
 * 共享子块 ID 模式（remap 关）下 blocktree 随传播翻转，编辑侧内核副本会停在旧内容——
 * 深检 classifyByDOM / 裁决 syncFromBlock 以内核 DOM 为源会被滞后快照骗（实测 2026-08-21：
 * 深检以停在旧内容的源为据 pending 编辑形自动传播，把新内容从全组回滚掉）。
 * embed 里的渲染副本不算（只读影子，内核 IAL 才是真身），super 块 ID 每副本唯一无需光标优先。
 */
export function liveSyncDiv(id: string): HTMLElement | null {
    const divs = document.querySelectorAll<HTMLElement>(`div[data-node-id="${id}"]`);
    for (const d of divs) {
        if (!d.getAttribute("custom-sync-block-id")) continue;
        if (d.closest('[data-type="NodeBlockQueryEmbed"]')) continue;
        return d;
    }
    return null;
}

/**
 * 兼容移动端的剪贴板写入：先走 Clipboard API，失败或不存在（思源移动端 webview）
 * 回落 execCommand。返回是否复制成功，调用方据此决定提示语。
 */
export async function copyToClipboard(text: string): Promise<boolean> {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch (e) {
        console.log("Clipboard API failed, falling back to execCommand");
    }
    try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0;";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        const success = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (success) return true;
    } catch (e) {
        console.error("execCommand copy failed:", e);
    }
    return false;
}
