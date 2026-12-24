// 引用文档创建（item2ref/createRefDoc）与拼音标注。从原 docUtils.ts 拆出（2026-08 重构），
// docUtils.ts 现为 re-export 桶。
import { IProtyle } from "siyuan";
import { siyuan, siyuanCache, cleanText, getContenteditableElement, sanitizeName, sqlQuoteStr } from "./utils";
import { BLOCK_REF, DATA_ID, DATA_NODE_ID, DATA_SUBTYPE, DATA_TYPE } from "./gconst";
import { pinyin } from "pinyin-pro";
import { storeAttrManager, tag_to_ref_add_card, tag_to_ref_add_pinyin } from "./stores";
import { verifyKeyTomato } from "./user";
import { debugLog } from "./logUtils";

/** 引用文档建档 hpath 拼装（纯函数）：保存目录前缀 path（getRefCreateSavePath 返回，
 *  是调用方故意拼的层级，原样不动）+ 名字。name 是用户可控字符串——item2ref 选中文本/
 *  空格分词（「设置/关于」整词含 /）、NoteBox·shorthandRelay 设置串自定义词、Tag2Ref·
 *  SpaceRef 命中词，五族 caller 共用 createRefDoc 入口。名字裸拼进 path 时内嵌 / 会被
 *  内核按层级静默劈两层文档（全程无报错），出口 sanitizePathTail 的 lastIndexOf 切点
 *  落在名字内部、只护得住末段——故名字先过 sanitizeName（/ → 全角／、控制符 → 空格，
 *  恒 1:1 幂等，与出口末段净化两级叠加安全）再拼。 */
export function buildRefDocPath(path: string, name: string): string {
    return path + sanitizeName(name);
}

export async function createRefDoc(notebookId: string, name: string, category?: string) {
    // 入口先净化 name（拼装约束见 buildRefDocPath 头注释），查库（content=）、建档 path、
    // 拼音 alias 三路同用净化后名字——内核落盘名即净化名，裸名查库查不中会让复用分支
    // 失效、退化为冗余建档往返；幂等，与 buildRefDocPath 内的再净化叠加安全
    name = sanitizeName(name);
    const updateAttr = async (id: string) => {
        if (!id) return;
        const attr = {} as AttrType;
        if (category)
            attr["custom-category"] = category;
        if (await addPinYin(name, id, attr) || category) {
            await siyuan.setBlockAttrs(id, attr);
        }
    };

    // name=用户配置的类型名，含单引号会炸 SQL（内核静默 null）——字面量转义
    const row = await siyuan.sqlOne(`select id from blocks where type='d' and content=${sqlQuoteStr(name)} limit 1`);
    if (row?.id) {
        await updateAttr(row.id);
        if (tag_to_ref_add_card.get()) {
            // 命中已有文档这一支加卡（02 的 38 行）：新机制（v2-active）走 addCards，其余原调用原样包进箭头函数。
            // 新机制下旧接口对「被取消过制卡的文档」说加成了、卡其实不回来（对表第 38 行），addCards 认得出这种块、把原卡救活；
            // 块上已经有活卡的它不动。addCards 自己不抛（没做成的块进 failed），这里不用兜。
            // 下面全新建文档那一支（新建的块不可能是被取消过制卡的）不动。
            // ⚠适配层（flashMode、flashApi）在这里懒 import，不能写在模块顶层：本文件在 siyuanApi.ts 的依赖闭包里
            //   （siyuanApi.ts → docUtils.ts 桶 → 本文件），顶层静态引 flashApi 会把 flashCardMarkDom 的模块顶层登记排到
            //   siyuanApi.ts 的 `let cardMarkSync` 之前，整个插件装不进来（单测里是一加载就抛「cardMarkSync 未初始化」）。
            //   懒 import 防循环，先例 writeTree.ts 的 realStorage。
            //   3.8 上这两句也执行（开关开着就走到，不分新老路）。单文件产物里它们只是取已经求过值的模块的引用、没有副作用，
            //   走哪条路由后面的 withV2 分。「单文件」不是动态导入自带的：这两句正处在循环依赖上，打包器（Vite 8 自带的
            //   Rolldown）默认会把它们拆成单独的分块文件（Events-*.cjs、flashMode-*.cjs）；思源只把 index.js 和 kernel.js 发给
            //   前端、页面上的 require 是 undefined，拆了包整个插件装不上，3.8 一样（loader.ts 的 requireFunc，12-15 实证）。
            //   现在不拆，靠的是两个插件 vite.config.ts 里 build.rollupOptions.output 的 codeSplitting: false——渐进也打进了
            //   本文件；这一行由 tests/unit/siyuanApiClosureGuard.test.ts 守着，构建以后另查产物里有没有 require("./。
            //   关了拆包不等于一定是单文件：本函数没人用的插件（仿写、工作台）里，Rolldown 仍会另吐一个没人引用的
            //   flashApi-*.cjs（12-19 实证），各插件 vite.config.ts 里的 singleFileOnly 在写盘前把它丢掉；成因见
            //   docs/agents/debugging/plugin-eng/tooling-build/chunk-splitting.md。
            const { withV2 } = await import("./flashMode");
            const { addCards } = await import("./flashApi");
            await withV2(
                async () => { await addCards([row.id]); },
                async () => { await siyuan.addRiffCards([row.id]); },
            );
        }
        return row.id;
    }

    const { path } = await siyuan.getRefCreateSavePath(notebookId);
    // addr-adapt B1 型2（tag2ref 扫描/闪念引用建档）：建档穷尽失败 throw → debugLog 留痕+
    // 返 ""（与旧吞错返 "" 同形，调用方 addRiffCards/add_ref 既有空值静默面承接），跳过本轮
    let id = "";
    try {
        id = await siyuanCache.createDocWithMdIfNotExists(5000, notebookId, buildRefDocPath(path, name), "");
    } catch (e) {
        debugLog("addr", `ref doc create failed notebook=${notebookId} name=${name}: ${e}`, "refdoc");
        return "";
    }
    if (tag_to_ref_add_card.get()) {
        await siyuan.addRiffCards([id]);
    }
    setTimeout(() => updateAttr(id), 5000);
    return id;
}

async function addPinYin(name: string, docID: string, attr: AttrType) {
    if (await verifyKeyTomato() && tag_to_ref_add_pinyin.get() && name && docID) {
        const { short } = pinyinLongShort(name);
        if (short != name) {
            const store = storeAttrManager();
            await store.loadList(docID, "alias")
            attr["custom-pinyin"] = "";
            store.addListString(short);
            attr.alias = store.get().alias;
            return true;
        }
    }
}

export function pinyinLongShort(name: string) {
    let long = "";
    let short = "";
    if (name) {
        const pyLong = pinyin(name, { toneType: "none", type: "array" });
        long = pyLong.join("");
        short = pyLong.map(i => i.charAt(0)).join("");
    }
    return { short, long };
}

export function pinyinAll(name: string, sep = "/") {
    if (name) {
        const pyLong = pinyin(name, { toneType: "symbol", multiple: true, type: "all" });
        const pys = pyLong
            .filter(i => {
                i.origin = cleanText(i.origin) ?? "";
                i.origin = i.origin.trim();
                return i.origin.length > 0;
            })
            .map(i => {
                const pys = i.polyphonic.filter(j => j != i.pinyin)
                pys.splice(0, 0, i.pinyin)
                return { origin: i.origin, pys }
            })
            .filter(({ pys }) => pys.filter(i => !!i).length > 0);

        const space = "     ";
        const allPY = pys.map(({ origin, pys }) => {
            return `${origin}${pys.join(sep)}`
        }).join(space);
        const onePY = pys.map(({ origin, pys }) => {
            return `${origin}${pys[0]}`
        }).join(space);
        const pyOnly = pys.map(({ pys }) => {
            return pys[0]
        }).join(space);
        const originOnly = pys.map(({ origin }) => {
            return origin
        }).join(space);
        return { allPY, onePY, pyOnly, originOnly };
    }
    return {}
}

function mergeAdjacentTextNodes(parentElement: Element) {
    for (let i = 0; i < parentElement.childNodes.length; i++) {
        const currentNode = parentElement.childNodes[i];
        // Check if the current and next nodes are text nodes
        if (currentNode.nodeType === Node.TEXT_NODE && i + 1 < parentElement.childNodes.length) {
            const nextNode = parentElement.childNodes[i + 1];
            if (nextNode.nodeType === Node.TEXT_NODE) {
                // Merge the text content
                currentNode.textContent = currentNode.textContent + nextNode.textContent;
                // Remove the next text node
                parentElement.removeChild(nextNode);
                // Since we removed a node, we need to adjust the index to avoid skipping the next node in the loop
                i--;
            }
        }
    }
}

export async function item2ref(protyle: IProtyle, boxID: string, elements: HTMLElement[], rangeText: string, category?: string) {
    const docID = protyle?.block?.rootID;
    if (!docID) return;
    if (category && !rangeText) {
        return siyuan.setBlockAttrs(docID, { "custom-category": category });
    }
    if (!rangeText) rangeText = "";
    rangeText = rangeText.trim();
    const ops = [];
    for (const e of elements) {
        const id = e?.getAttribute(DATA_NODE_ID);
        const edit = getContenteditableElement(e);
        if (!id || !edit?.textContent) continue;
        mergeAdjacentTextNodes(edit)
        const nodes = [...edit.childNodes]; // avoiding dead looping
        let i = 0;
        for (const t of nodes) {
            if (t.nodeType != 3) continue;  // text node
            if (rangeText) {
                const parts = t.textContent.split(new RegExp(rangeText, "g"));
                for (let i = 0; i < parts.length; i++) {
                    if (i == parts.length - 1) {
                        t.parentElement.insertBefore(document.createTextNode(parts[i]), t);
                        break;
                    }

                    const span = document.createElement("span") as HTMLElement;
                    span.setAttribute(DATA_TYPE, BLOCK_REF);
                    span.setAttribute(DATA_SUBTYPE, "d");
                    const newDocID = await createRefDoc(boxID, rangeText, category);
                    span.setAttribute(DATA_ID, newDocID);
                    span.textContent = rangeText;
                    t.parentElement.insertBefore(document.createTextNode(parts[i]), t);
                    t.parentElement.insertBefore(span, t);
                }
                t.parentNode.removeChild(t);
            } else {
                const parts = t.textContent.split(/##/g, 2);
                let inserted = false;
                for (const item of parts[0].split(/[ 　]/g)) {
                    if (!item) continue;
                    const span = document.createElement("span") as HTMLElement;
                    span.setAttribute(DATA_TYPE, BLOCK_REF);
                    span.setAttribute(DATA_SUBTYPE, "d");
                    const newDocID = await createRefDoc(boxID, item, category);
                    span.setAttribute(DATA_ID, newDocID);
                    span.textContent = item;
                    if (i++ > 0) t.parentElement.insertBefore(document.createTextNode(" "), t);
                    t.parentElement.insertBefore(span, t);
                    inserted = true;
                }
                if (inserted) {
                    if (parts.length > 1) {
                        let txt = parts.slice(1).join("").trim();
                        if (txt) {
                            txt = "## " + txt;
                            t.parentElement.insertBefore(document.createTextNode(txt), t);
                        }
                    }
                    t.parentNode.removeChild(t);
                }
            }
        }
        ops.push(...siyuan.transUpdateBlocks([{ id, domStr: e.outerHTML }]));
    }
    protyle.getInstance().transaction(ops);
}

export function quotationMark(txt: string) {
    const buffer: string[] = [];
    let cOne = 0;
    let cTwo = 0;
    const one = () => {
        if (cOne++ % 2 === 0) return "‘";
        return "’";
    };
    const two = () => {
        if (cTwo++ % 2 === 0) return "“";
        return "”";
    };
    for (const c of txt) {
        if (c === "'") {
            buffer.push(one());
        } else if (c === '"') {
            buffer.push(two());
        } else {
            buffer.push(c);
        }
    }
    return buffer.join("");
}
