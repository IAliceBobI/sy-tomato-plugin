import { IProtyle, Plugin } from "siyuan";
import { events } from "./Events";
import { BlockNodeEnum, CUSTOM_RIFF_DECKS, DATA_NODE_ID, DATA_TYPE } from "./gconst";
import { NewNodeID, cloneCleanDiv, count, dom2div, getAttribute, pmap, prepend_refs, siyuan } from "./utils";
import { mapLimit } from "./miscUtils";
import { domNewLine, DomSuperBlockBuilder, getSpans } from "./sydom";
import { DocTracer } from "./docUtils";
import { debugLog } from "./logUtils";
import { tomatoI18n } from "../tomatoI18n";
import { withV2 } from "./flashMode";
import { isCardBlock } from "./flashCardMark";
import { addCards, unmakeByBlocks } from "./flashApi";

export async function delAllchecked(docID: string) {
    if (!docID) return;
    const kramdowns = await mapLimit((await siyuan.sql(`select id from blocks
        where type='i' and subType='t' and root_id="${docID}"
        and (markdown like "* [X] %" or markdown like "- [X] %")
        limit 30000
    `)), 100, b => siyuan.getBlockKramdown(b.id));
    await siyuan.deleteBlocks(kramdowns.map(b => b.id));
    await siyuan.pushMsg(`removed ${kramdowns.length} todos`);
}

export async function uncheckAll(docID: string) {
    if (!docID) return;
    const doms = (await mapLimit((await siyuan.sql(`select id from blocks
        where type='i' and subType='t' and root_id="${docID}"
        and (markdown like "* [X] %" or markdown like "- [X] %")
        limit 30000
    `)), 100, b => siyuan.getBlockDOM(b.id))).filter(Boolean);
    await siyuan.updateBlocks(doms.map(({ id, dom }) => {
        const div = dom2div(dom);
        div.classList.remove("protyle-task--done");
        // 勾选语义真源是 data-task（NodeListItem 根 div），class-only 变更内核视为
        // 块无变化静默丢弃——class 与 data-task 必须同刀（audit □26）
        div.removeAttribute("data-task");
        return { id, domStr: div.outerHTML };
    }));
    setTimeout(() => {
        events.protyleReload();
    }, 1000);
    await siyuan.pushMsg(`unchecked ${doms.length} todos`);
}

export async function addFlashCard(protyle: IProtyle, docTracer: DocTracer, plugin: Plugin, addRef: boolean) {
    if (!protyle) return;
    const { selected, ids } = await events.selectedDivs(protyle);
    if (!selected || selected.length <= 0) return;
    if (!await pmap(ids, siyuan.checkBlockExist)
        .then(list => {
            return list.reduce((init, { v }) => init && v, true);
        })
    ) {
        return;
    }
    siyuan.pushMsg("create list")
    if (selected.length == 1) {
        const { id, found } = findElement(selected[0], true, (e) => {
            return getAttribute(e, "data-type") === BlockNodeEnum.NODE_SUPER_BLOCK
        });
        if (id) {
            // 是不是卡。新旧两条路在 withV2 两边各走各的（设计 02 的 28 行；范本 annoChatRender.ts 的 setupMakeCard）：
            //  · 新路（v2-active，思源 3.9.0 新机制）只问接口 isCardBlock：新机制下加卡不写 custom-riff-decks，读块元素上的属性
            //    认不出卡；官方界面「移除卡」以后块元素上的 data-flashcard-source="true" 还会留到文档重渲染，所以也不先看它
            //  · 老路（3.8 及更早）= 升级前读块元素 custom-riff-decks 的那一句原样包进箭头函数。不换成问旧接口：旧接口只认
            //    内置卡包，块只在用户自建卡包里时升级前算卡、走撤卡，问旧接口不算卡、会把它再加进内置卡包；读属性不发请求，断网时照常
            // 两边都回布尔
            let isCard: boolean;
            try {
                isCard = await withV2(
                    () => isCardBlock(id),
                    async () => !!getAttribute(found, "custom-riff-decks"),
                );
            } catch (e) {
                // 这个函数原来没有 try/catch，调用处（CardBox.ts）也不接：新路上问接口传不出去、内核回错会抛，这里接住，
                // 提示一句、块和卡都不动。老路读属性不抛，3.8 上走不到这里
                debugLog("CardBox", `⌘⇧1 判「这块是不是卡」出错，这次没动：${e}`, "cardbox");
                siyuan.pushMsg(tomatoI18n.请求失败)
                return;
            }
            if (isCard) {
                // 撤卡。新路上 unmakeByBlocks 查卡、撤卡出错会抛（抛错时卡没撤），照上面接住；老路的封装不抛、原样
                await withV2(
                    async () => {
                        try {
                            await unmakeByBlocks([id]);
                        } catch (e) {
                            debugLog("CardBox", `⌘⇧1 撤卡出错，没撤：${e}`, "cardbox");
                            siyuan.pushMsg(tomatoI18n.请求失败)
                        }
                    },
                    async () => { await siyuan.removeRiffCards([id]); },
                );
            } else {
                // 加卡。新路上 addCards 不抛，没做成的块在 failed 里、原因在 reason 里（空白块被内核跳过、入集失败撤回了的）；
                // 老路照原样（封装自己不抛，失败回 null 也不提示，升级前就是这样）
                await withV2(
                    async () => {
                        const r = await addCards([id]);
                        if (r.failed.length) {
                            debugLog("CardBox", `⌘⇧1 加卡没做成的块：${r.failed.join(",")}（${r.reason ?? "原因不明"}）`, "cardbox");
                            siyuan.pushMsg(r.reason ?? tomatoI18n.请求失败)
                        }
                    },
                    async () => { await siyuan.addRiffCards([id]); },
                );
            }
        } else {
            return await convert2list(selected, ids, docTracer, plugin, addRef);
        }
    } else {
        return await convert2list(selected, ids, docTracer, plugin, addRef);
    }
}

async function convert2list(selected: HTMLElement[], ids: string[], docTracer: DocTracer, _plugin: Plugin, addRef: boolean) {
    if (!(selected.length > 0)) return;

    // 2026-09-15 转免费（C 窗口清零）：带引用的列表转换撤「前 3 次免费」限次
    const spans = addRef ? await getSpans(selected, docTracer) : [];

    const sup = new DomSuperBlockBuilder();
    sup.setAttr("custom-super-card-box", "1")

    if (spans.length > 0) {
        const ref = domNewLine();
        prepend_refs(ref, spans)
        sup.append(ref)
    }

    selected.map((div,) => {
        const c = cloneCleanDiv(div);
        sup.append(c.div)
    })

    const domStr = sup.build().outerHTML;
    const ops = siyuan.transInsertBlocksAfter([domStr], ids[ids.length - 1])
    ops.push(...siyuan.transDeleteBlocks(ids))
    await siyuan.transactions(ops)
    // 2026-10-21 issue#81 撤制卡后定位：新超级块落原选中位置无需滚动，OpenSyFile2→openTab 恒 scrollPosition:"start" 会把块滚到视口顶+高亮闪屏
    return sup.id
}

export function findElement(e: HTMLElement, outerMost: boolean, predict: (e: HTMLElement) => boolean) {
    let id: string;
    let found: HTMLElement;
    for (; e; e = e.parentElement) {
        const tmpID = e.getAttribute(DATA_NODE_ID);
        if (tmpID && predict(e)) {
            found = e;
            id = tmpID;
            if (!outerMost) break;
        }
    }
    return { id, found };
}

export function findElementByAttr(e: HTMLElement, attrs: AttrType, outerMost = true) {
    let id: string;
    let found: HTMLElement;
    const attrList = [...Object.entries(attrs)];
    for (; e; e = e.parentElement) {
        const tmpID = e.getAttribute(DATA_NODE_ID);
        let pass = true;
        if (tmpID) {
            for (const [k, v] of attrList) {
                if (v == null) {
                    if (!e.getAttribute(k)) {
                        pass = false
                        break;
                    }
                } else {
                    if (e.getAttribute(k) !== v) {
                        pass = false
                        break;
                    }
                }
            }
            if (pass) {
                found = e;
                id = tmpID;
                if (!outerMost) break;
            }
        }
    }
    return { id, found };
}

/// 找到最外层的列表
export function findListTypeByElement(e: HTMLElement) {
    let id: string;
    let isCard: boolean;
    let found: HTMLElement;
    for (; e; e = e.parentElement) {
        const tmpID = e.getAttribute(DATA_NODE_ID);
        const dataType = e.getAttribute(DATA_TYPE);
        if (tmpID && dataType == BlockNodeEnum.NODE_LIST) {
            found = e;
            id = tmpID;
            isCard = e.hasAttribute(CUSTOM_RIFF_DECKS);
        }
    }
    return { id, isCard, found };
}

export class AttrBuilder {
    private list = [];
    private _id: string;
    public get id(): string {
        return this._id;
    }
    private set id(value: string) {
        this._id = value;
    }
    constructor(id = "", initID = false) {
        if (initID) {
            this.id = NewNodeID();
            this.list.push(`id="${this.id}"`);
        } else if (id) {
            this.id = id;
            this.list.push(`id="${this.id}"`);
        }
    }
    add(name: string, value: any) {
        if (name != null && value != null) {
            this.list.push(`${name}="${value}"`);
        }
        return this;
    }
    build() {
        if (this.list.length == 0) return "";
        return `{: ${this.list.join(" ")}}`; // nospace dont touch
    }
}

export function getDocListMd(text = "") {
    const id = NewNodeID();
    let attr = "";
    return {
        md: `* {: id="${NewNodeID()}"}${text}
  {: id="${NewNodeID()}"}
  {: id="${NewNodeID()}"}
  {: id="${NewNodeID()}"}
{: id="${id}"${attr}}`,
        id
    };
}

export function text2tab(text: string) {
    if (!text) return;
    text = text.trim()
    const tabList: string[][] = [];
    let maxCol = 0
    for (let line of text.split("\n")) {
        line = line.trim()
        if (!line) continue;
        const row = line.replaceAll("丨", "|").split("|");
        const rowList = []
        tabList.push(rowList)
        if (maxCol < row.length) maxCol = row.length
        for (const item of line.replaceAll("丨", "|").split("|")) {
            rowList.push(item)
        }
    }

    let firstRow = true
    const outList = []
    for (const row of tabList) {
        const add = maxCol - row.length;
        if (add > 0) {
            for (const _i of count(add)) {
                row.push("")
            }
        }
        outList.push(row.join("|"))
        if (firstRow) {
            firstRow = false;
            outList.push(row.map(_i => "---").join("|"))
        }
    }
    return outList.join("\n")
}