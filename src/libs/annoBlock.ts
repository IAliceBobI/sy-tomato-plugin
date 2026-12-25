// 批注存成文档里的块（2026-12-03 bear 定）：纯函数层——批注正文 ↔ 段落下面那个引述块的 markdown / kramdown、
// 新块找队尾、从思源的事务里挑出批注块的变化。零思源 API/DOM 依赖；取数与编排在 annoBlockSync.ts。
// 契约（tests/unit/annoBlock.test.ts 锁纯函数；tests/contract/anno-block-crud.test.ts 对着真内核验往返）：
// - 落块走 markdown 通道（insertBlock / updateBlock）：两个身份属性写在末尾顶格的属性行里，内核认、进索引表；
//   事务 BlockDOM 通道 custom-* 恒丢（annoCollect 踩坑表）。内核按字母排属性，读的时候不能假设顺序
// - 往返一致（3.8.12 实测）：彩字、自定义高亮、行内代码、公式、块引用、块链接、标签、下划线、上下标、
//   键盘键、嵌套引述、列表、代码围栏落一圈回来原样。两个例外，写进了帮助：指向不存在块的引用语法会被
//   内核解析掉（落成锚文本或裸 id）；代码块、行内代码里的字面属性行在「草稿壳剥除」那一头本来就会丢
// - 块里自带一行指向宿主的块引用（2026-12-25，用户642533 提）：批注块被引用、被嵌到别处时看得出说的是原文哪段。
//   写在正文下面、隔一个空行；读回正文时只剥「引用的是宿主块」的那一行——用户自己在批注里写的块引用
//   形态同款，靠 id 区分，不能按「所有 (( 行」剥。宿主块被删后内核把引用吃成裸 id，那一行也认
// - 块里自带一行指向宿主的块引用（2026-12-25，用户642533 提）：批注块被引用、被嵌到别处时看得出说的是原文哪段。
//   写在正文下面、隔一个空行；读回正文时只剥「引用的是宿主块」的那一行——用户自己在批注里写的块引用
//   形态同款，靠 id 区分，不能按「所有 (( 行」剥。宿主块被删后内核把引用吃成裸 id，那一行也认
// - 同一个锚点连插两块，新的排在旧的前面（内核行为）：要让同一段落的多条批注按写的先后排，
//   新块得插在「宿主 + 紧挨着的本宿主批注块」那一串的末尾
import { ANNO_BLOCK_HOST_ATTR, ANNO_BLOCK_ID_ATTR } from "./annotationsAttr";
import { IAL_INLINE_RE } from "./annoKramdown";

export { ANNO_BLOCK_HOST_ATTR, ANNO_BLOCK_ID_ATTR };

/** 引述块的一层前缀；嵌套引述（>>）只去一层 */
const QUOTE_PREFIX_RE = /^\s*>\s?/;
/** 整行块属性：列表项里段落的属性行带缩进，嵌套引述里的带多层前缀，都认 */
const IAL_LINE_RE = /^\s*(?:>\s*)*\{:\s.*\}$/;
/** 代码围栏的开闭行；带引述前缀的也认（`> ``` `、`>> ``` `） */
const FENCE_RE = /^\s*(?:>\s*)*(?:```|~~~)/;
/** 引述块容器自己的属性行：kramdown 的最后一行、顶格、不带 >（内容行都带前缀） */
const CONTAINER_IAL_RE = /^\{:\s.*\}$/;
/** 批注块容器自己的空引述行：顶格、单独一个 >。嵌套引述里的空行是 `> >`，不是它 */
const CONTAINER_BLANK_RE = /^>$/;
/** 容器属性行里的宿主块 id（内核按字母排属性、位置不固定，按键名取值） */
const HOST_ATTR_RE = new RegExp(`(?:^|\\s)${ANNO_BLOCK_HOST_ATTR}="(\\d{14}-[0-9a-z]{7})"`);
/** 空行，或只剩引述符号的空行 */
const BLANK_QUOTE_RE = /^[\s>]*$/;

/** 属性值进 `{: 名="值"}`：带引号、反斜杠、花括号、换行会写坏块，直接炸 */
function assertAttrValue(name: string, value: string): void {
    if (typeof value !== "string" || value === "" || /["\\{}\n\r]/.test(value)) {
        throw new Error(`annoBlockMarkdown: ${name} 不能为空、不能含引号、反斜杠、花括号或换行`);
    }
}

/** 宿主引用的锚文本上限：引用在界面上会自己截，存太长没意义 */
export const ANNO_HOST_ANCHOR_MAX = 200;

/** 宿主块的 kramdown → 引用锚文本：取它的纯文字（剥属性行、行内 id、markdown 标记、零宽字符），压空白，截到上限 */
export function annoHostAnchorOf(hostKramdown: string): string {
    const plain = (hostKramdown ?? "")
        .split("\n")
        .filter((l) => !IAL_LINE_RE.test(l) && !CONTAINER_IAL_RE.test(l.trim()))
        .join(" ")
        .replace(IAL_INLINE_RE, "")
        // 行内标记：加粗/斜体/删线/高亮/代码围栏符号、链接只留文字、引用只留锚文本
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/\(\([^\s)]*\s+("[^"]*"|'[^']*')\)\)/g, "$1")
        .replace(/\(\([^)]*\)\)/g, "")
        .replace(/[`*~=>#\-]+/g, " ")
        .replace(/[\u200b\u00a0]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    return [...plain].slice(0, ANNO_HOST_ANCHOR_MAX).join("");
}

/** 批注正文（草稿 kramdown）→ 引述块 markdown，末尾带身份属性行。首尾空白行先剥。
 *  hostText=宿主的锚文字（annoHostAnchorOf 的产物）：给了写静态引用，块里自带原文——批注块被嵌到别的文档、
 *  宿主不在那儿也看得出说的是哪段；没给退回动态引用。锚文字里的引号不能进引用语法，去掉 */
export function annoBlockMarkdown(text: string, annoId: string, hostId: string, hostText = ""): string {
    assertAttrValue(ANNO_BLOCK_ID_ATTR, annoId);
    assertAttrValue(ANNO_BLOCK_HOST_ATTR, hostId);
    const body = (text ?? "").replace(/^[\n\u200b]+|[\n\u200b]+$/g, "");
    const lines = (body === "" ? [] : body.split("\n")).map((l) => (l.trim() === "" ? ">" : `> ${l}`));
    // 正文下面隔一个空行，带一行指向宿主的块引用（空正文=纯划线不落块，不会只剩一条引用）
    const anchor = (hostText ?? "").replace(/["\n\r\u200b]/g, "").trim().slice(0, ANNO_HOST_ANCHOR_MAX);
    lines.push(">", anchor ? `> ((${hostId} "${anchor}"))` : `> ((${hostId}))`);
    lines.push(">");
    return `${lines.join("\n")}\n{: ${ANNO_BLOCK_ID_ATTR}="${annoId}" ${ANNO_BLOCK_HOST_ATTR}="${hostId}"}`;
}

/** 从批注块自己的 kramdown 里认出宿主块 id（容器属性行带着；读不出回空串） */
export function annoHostIdFromKramdown(kramdown: string): string {
    const m = (kramdown ?? "").match(HOST_ATTR_RE);
    return m?.[1] ?? "";
}

/** 去掉引述前缀后的一行，是不是我们写进去的那条宿主引用：`((宿主id …` 形态，或宿主被删后内核吃剩下的裸 id。
 *  引用的是别的块（用户自己写的引用）不算；零宽字符内核会随手加，比之前先清掉 */
function isHostRefLine(stripped: string, hostId: string): boolean {
    if (!hostId) return false;
    const s = stripped.replace(/[\u200b]/g, "").trim();
    return s.startsWith(`((${hostId}`) || s === hostId || s === `'${hostId}'` || s === `"${hostId}"`;
}

/** 批注块的 kramdown → 批注正文：去一层引述前缀，剥每一段和列表的属性行，剥行内带 id 的属性。
 *  末尾先摘容器自己的属性行和空引述行（它们一定在最后、顶格；嵌套引述里的 `> >` 空行是内容，留着）。
 *  再剥掉指向宿主的那一行引用和它前面的空引述行（宿主 id 从容器属性行读，见文件头）。
 *  代码围栏里的内容原样（字面属性行、> 开头的行都只是少了内核加的那一层前缀）；
 *  围栏没闭合时后面全当代码保护，只有容器自己的属性行照摘 */
export function annoTextFromBlockKramdown(kramdown: string): string {
    const lines = (kramdown ?? "").split("\n");
    const hostId = annoHostIdFromKramdown(kramdown);
    while (lines.length > 0 && lines[lines.length - 1].trim() === "") lines.pop();
    if (lines.length > 0 && CONTAINER_IAL_RE.test(lines[lines.length - 1].trim())) lines.pop();
    while (lines.length > 0 && CONTAINER_BLANK_RE.test(lines[lines.length - 1])) lines.pop();
    const out: string[] = [];
    let fence = false;
    for (const line of lines) {
        if (FENCE_RE.test(line)) {
            fence = !fence;
            out.push(line);
        } else if (fence) {
            out.push(line);
        } else if (isHostRefLine(line.replace(QUOTE_PREFIX_RE, ""), hostId)) {
            // 我们写的那条宿主引用：连前面紧挨着的空引述行一起摘掉，正文里不留尾巴
            if (out.length > 0 && CONTAINER_BLANK_RE.test(out[out.length - 1])) out.pop();
        } else if (!IAL_LINE_RE.test(line)) {
            out.push(line.replace(IAL_INLINE_RE, ""));
        }
    }
    const stripped = out.map((l) => l.replace(QUOTE_PREFIX_RE, ""));
    while (stripped.length > 0 && stripped[0].trim() === "") stripped.shift();
    while (stripped.length > 0 && stripped[stripped.length - 1].trim() === "") stripped.pop();
    return stripped.join("\n");
}

/** 正文规整：去行尾空白；连续的空行（含只剩引述符号的空行）折叠成一个；去首尾空行。
 *  只用于比较，不拿来存——草稿壳剥除会留下行尾空格、嵌套段后面多一个空引述行，内核落盘时又规整掉 */
export function normalizeAnnoText(text: string): string {
    const out: string[] = [];
    for (const raw of (text ?? "").split("\n")) {
        const line = raw.replace(/\s+$/, "");
        if (BLANK_QUOTE_RE.test(line)) {
            if (out.length > 0 && out[out.length - 1] !== "") out.push("");
            continue;
        }
        out.push(line);
    }
    while (out.length > 0 && out[out.length - 1] === "") out.pop();
    return out.join("\n");
}

/** 块里读回的正文和记录里的正文算不算一样（见 normalizeAnnoText）：不一样才回写记录 */
export function sameAnnoText(a: string, b: string): boolean {
    return normalizeAnnoText(a) === normalizeAnnoText(b);
}

/** 新批注块插在谁后面：宿主在同级块里的位置起，往后连续的「本宿主的批注块」的最后一块；没有就是宿主自己。
 *  宿主不在这串块里（被挪走、父块取错）也回宿主自己，交给内核兜底 */
export function annoInsertAnchor(children: readonly string[], hostId: string, isAnnoBlockOfHost: (id: string) => boolean): string {
    const i = children.indexOf(hostId);
    if (i < 0) return hostId;
    let last = hostId;
    for (let k = i + 1; k < children.length && isAnnoBlockOfHost(children[k]); k++) last = children[k];
    return last;
}

/** 正在被盯着的块：container=true 是批注块自己（引述块容器），false 是它里面的某一段 */
export interface AnnoWatch {
    annoId: string;
    container: boolean;
}

export interface AnnoBlockEvent {
    annoId: string;
    kind: "changed" | "removed";
}

export interface BlockOp {
    action?: string;
    id?: string;
    parentID?: string;
    previousID?: string;
    nextID?: string;
}

/**
 * 从一批事务操作里挑出批注块的变化，一条批注最多报一次：
 * - 批注块自己被改 → changed；被删 → removed（同一批里先删后插——剪切、拖动会这样——以删为准，
 *   调用方等一拍再核实块还在不在）；挪位置、只改属性 → 不算事
 * - 里面的某一段被改、被删，或者有新段落插进来 → changed（块还在，只是内容变了）
 * - 别的块插到批注块前后的兄弟位 → 不算事（只有插进批注块里面才算）
 */
export function annoBlockEvents(ops: readonly BlockOp[], watched: ReadonlyMap<string, AnnoWatch>): AnnoBlockEvent[] {
    const out = new Map<string, AnnoBlockEvent>();
    const emit = (annoId: string, kind: AnnoBlockEvent["kind"]): void => {
        if (out.get(annoId)?.kind === "removed") return;
        out.set(annoId, { annoId, kind });
    };
    for (const op of ops ?? []) {
        const own = op?.id ? watched.get(op.id) : undefined;
        if (own) {
            if (op.action === "delete") emit(own.annoId, own.container ? "removed" : "changed");
            else if (op.action === "update" || op.action === "insert") emit(own.annoId, "changed");
        }
        if (op?.action === "insert" && op.parentID) {
            const into = watched.get(op.parentID);
            if (into?.container) emit(into.annoId, "changed");
        }
    }
    return [...out.values()];
}
