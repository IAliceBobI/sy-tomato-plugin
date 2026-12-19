// 界面导航：打开文件/标签页管理/文档树定位/dock 取用。从原 docUtils.ts 拆出（2026-08 重构），
// docUtils.ts 现为 re-export 桶。
import { IProtyle, openMobileFileById, openTab, openWindow, Plugin, Tab, TProtyleAction } from "siyuan";
import { events } from "./Events";
import { siyuan } from "./utils";
import { ClassActive } from "./gconst";

export class SingleTab {
    private openedTab: Tab;
    private plugin: Plugin;
    constructor(plugin: Plugin) {
        this.plugin = plugin;
    }
    async open(id: string, position?: WindowOpenStyle, lastID?: string) {
        if (!id) return;
        this.openedTab?.close();
        // const arg = {
        //     app: this.plugin.app,
        //     doc: {
        //         id,
        //         zoomIn: false,
        //         action: ["cb-get-hl", "cb-get-context"],
        //     },
        // } as Parameters<typeof openTab>[0];
        this.openedTab = await OpenSyFile2(this.plugin, id, position, null, null, lastID);
    }
}

export async function focusSiyuan() {
    if (events.boxID) {
        // fballshort □9：同 docAction □6 缺口——boxID 非空但指向不存在笔记本（复刻/
        // 迁移空间）时内核 code 1 not found、siyuan.call 返 null，裸解构抛 TypeError。
        // 本函数全仓零调用（经 docUtils 桶 export 留作公共面），null 静默跳过即可
        const dailyNote = await siyuan.createDailyNote(events.boxID);
        if (dailyNote?.id) window.location.href = `siyuan://blocks/${dailyNote.id}`;
    }
}

/** 禁聚焦善后（bear 09-16 森林图反馈推广 t/p/r；project openDocNoFocus 80e8d2e7 同款）：
 *  思源 3.8.3 原生打开即聚焦——开文档=标题输入框获焦、块定位通道=光标落块（action 不防，
 *  文件树/?id= 原生通道同形实锤）。openTab 完成后归还键盘焦点+清选区，防误打误改
 *  （blur 先例=内核 openFile 开 PDF 同款）。双拍兜底：afterOpen 在新页签内容加载
 *  （onGet 落焦点）之前触发，晚拍 1100ms 覆盖慢加载窗口。OpenSyFile2 全部调用面
 *  （t 的图谱/复习/批注/日记等、p/r 跨插件导入）经此一处收口。 */
export function noFocusAfterOpen(afterOpen?: () => void): (model?: any) => void {
    // model 收域（review P1）：afterOpen 携带本次打开的 Editor model——善后只对
    // 该 protyle 容器内的焦点/选区出手，防 400/1100ms 窗口内误伤用户自己正编辑的
    // 其他文档（back 后台打开路径尤其：隐藏页签本无落焦，宽拍纯属打扰）；model 空
    // （pdf 加载中/跨窗口/asset·custom 页签）=无收域目标，跳过两拍
    let root: HTMLElement | undefined;
    return (model?: any) => {
        root = model?.editor?.protyle?.element;
        for (const delay of [400, 1100]) {
            setTimeout(() => {
                const ae = document.activeElement;
                if (root && ae instanceof HTMLElement && root.contains(ae)) ae.blur();
                const sel = window.getSelection();
                if (root && sel?.rangeCount && sel.anchorNode && root.contains(sel.anchorNode)) sel.removeAllRanges();
            }, delay);
        }
        afterOpen?.();
    };
}

/**
 * @param action ["cb-get-context", "cb-get-hl"]（默认；cb-get-focus 已按禁聚焦政策退役；
 *               09-16 起另织入 noFocusAfterOpen 双拍 blur 善后——action 只管滚动定位，
 *               归还焦点由善后拍兜底）
 * @param position nop 0, front 1, back 2, right 3, bottom 4, move 5
 * @param keepFocus 禁聚焦豁免（09-20 日记跳底）：true=action 落 cb-get-focus+cb-get-outline
 *               （光标钉目标块块尾可续写）且跳过 blur 善后。仅「打开即写」场景用（日记
 *               跳底），其余调用面维持禁聚焦政策
 * @returns
 */
export async function OpenSyFile2(
    plugin: Plugin,
    docID: string,
    position?: WindowOpenStyle,
    action?: TProtyleAction[],
    afterOpen?: () => void,
    originID?: string,
    keepFocus = false,
) {
    if (!docID) return
    if (position == "0" || position == "nop") {
        return;
    } else if (events.isMobile) {
        openMobileFileById(plugin.app, docID);
    } else {
        // bear 09-15 拍板全插件禁聚焦：打开文档只滚动定位（cb-get-hl），不落光标；
        // keepFocus 豁免：cb-get-focus 落光标 + cb-get-outline 令 focusBlock toStart=false
        // 光标落块尾（内核 selection.ts focusBlock 双分支实测语义）
        if (action == null) action = keepFocus
            ? ["cb-get-context", "cb-get-focus", "cb-get-outline"]
            : ["cb-get-context", "cb-get-hl"];
        let keepCursor = null;
        switch (position) {
            case "5":
            case "move":
                openWindow({ doc: { id: docID } })
                return;
            case "1":
            case "front":
            default:
                position = null;
                keepCursor = false;
                break;
            case "2":
            case "back":
                position = null;
                keepCursor = true;
                break;
            case "3":
            case "right":
                position = "right"
                keepCursor = true;
                break;
            case "4":
            case "bottom":
                position = "bottom"
                keepCursor = true;
                break;
            case "6":
            case "peek":
                position = null;
                keepCursor = false;
                const tmp = afterOpen;
                // 页签头要趁现在记：afterOpen 触发时聚焦的已经是摘抄文档的页签
                const back = peekBackTarget();
                afterOpen = () => {
                    if (back) {
                        if (back.head) setTimeout(() => {
                            back.head.click();
                            if (back.reviewTab) window.dispatchEvent(new CustomEvent(PeekReturnReviewEvent));
                        }, 1500);
                    } else if (originID) {
                        setTimeout(() => {
                            openTab({
                                app: plugin.app,
                                doc: { id: originID, action, zoomIn: false },
                                position: position as any,
                                keepCursor,
                                // peek 1500ms 后复原文档=又一次原生打开，同样吃善后
                                afterOpen: noFocusAfterOpen(),
                            })
                        }, 1500);
                    }
                    if (tmp) tmp();
                }
                break;
        }
        return openTab({
            app: plugin.app,
            doc: { id: docID, action, zoomIn: false },
            position: position as any,
            keepCursor,
            afterOpen: keepFocus ? afterOpen : noFocusAfterOpen(afterOpen),
        });
    }
}

// // recommand: ["cb-get-context", "cb-get-hl"]
// export async function OpenSyFile(plugin: Plugin, docID: string, action?: TProtyleAction[], zoomIn?: boolean, position?: "right" | "bottom", afterOpen?: () => void) {
//     if (events.isMobile) {
//         openMobileFileById(plugin.app, docID);
//     } else {
//         return openTab({
//             app: plugin.app,
//             doc: { id: docID, action, zoomIn },
//             position,
//             afterOpen,
//         });
//     }
// }

/** peek 从复习页签里发起、1500ms 后切回了复习页签时发这个事件（window 上）。
 *  切到非编辑器页签不触发编辑器的切换事件，刚才在前台打开的摘抄文档的浮条不会自己收、
 *  会一直盖在复习界面上——渐进监听它收浮条（DigestProgressiveBox.execDigest）。 */
export const PeekReturnReviewEvent = "tomato-peek-return-review";

/**
 * peek（瞄一眼）1500ms 后「回来」的去处。
 *
 * 老的复习界面下，来源文档自己开着页签，按来源块再开一次文档就等于切回去，返回 null=照旧。
 * 思源 3.9.0 起复习界面里双击卡面，是在复习面内部起一个编辑器（内嵌编辑器开着时复习面带
 * card__v2-session--editing 类），来源文档并没有页签——照旧开会多开一个原文档页签，人回不到
 * 复习界面（2026-12-10 群反馈）。这种情况改成记下此刻聚焦的页签头：复习开在页签里=那就是
 * 复习页签，复习开在浮窗里=背景页签原样还原（没有页签就什么都不点）。
 */
function peekBackTarget(): { head: HTMLElement | null; reviewTab: boolean } | null {
    // 选法照思源自己找「当前页签」的写法（Tab.ts）：复习浮窗拿着焦点时页签所在的窗格不带
    // layout__wnd--active，只认它会落空，所以再兜一层不限窗格的
    const focusedHead = document.querySelector<HTMLElement>(".layout__wnd--active .layout-tab-bar .item--focus") ||
        document.querySelector<HTMLElement>(".layout-tab-bar .item--focus");
    // 开着内嵌编辑器的复习面可能不止一个（复习页签退到后台时它的编辑器还开着），只认当前露出来的那个
    for (const editing of document.querySelectorAll<HTMLElement>(".card__v2-session--editing")) {
        if (editing.closest(".b3-dialog")) {
            // 浮窗不挡鼠标，人也可能在浮窗外的文档里摘抄——光标/选区还在内嵌编辑器里才算它发起的
            if (editing.contains(document.activeElement) || editing.contains(getSelection()?.anchorNode ?? null)) {
                return { head: focusedHead, reviewTab: false };
            }
            continue;
        }
        const panel = editing.closest<HTMLElement>(".layout-tab-container > *");
        if (panel && focusedHead && panel.getAttribute("data-id") === focusedHead.getAttribute("data-id")) {
            return { head: focusedHead, reviewTab: true };
        }
    }
    return null;
}

export function getDockByType(type: string) {
    const layout: any = (window.siyuan as any)?.layout;
    if (layout?.leftDock?.data[type] != null) {
        return layout.leftDock.data[type]
    }
    if (layout?.rightDock?.data[type] != null) {
        return layout.rightDock.data[type]
    }
    if (layout?.bottomDock?.data[type] != null) {
        return layout.bottomDock.data[type]
    }
};

export async function locTree(cardID: string) {
    const tree = getDockByType("file");
    if (tree?.selectItem) {
        const info = await siyuan.getBlockInfo(cardID);
        if (info) {
            let notebookId = info.box;
            let path = info.path;
            docTreeOpenClose(false)
            tree.selectItem(notebookId, path);
        }
    }
}

export function gotoFile(lastPart?: HTMLElement) {
    const collapseBtn = document.querySelector('[data-type="collapse"]') as HTMLButtonElement;
    collapseBtn?.click();

    lastPart?.classList?.add(ClassActive);

    const focusBtn = document.querySelector('[data-type="focus"]') as HTMLButtonElement;
    focusBtn?.click();

    lastPart?.classList?.remove(ClassActive);
}

export function docTreeOpenClose(openOrClose = false) {
    const docTreeBtn = document.querySelector('[data-type="file"]') as HTMLButtonElement;
    if (openOrClose) {
        docTreeBtn?.click();
    } else {
        const opened = docTreeBtn.classList.contains("dock__item--active");
        if (!opened) {
            docTreeBtn.click();
        }
    }
}

export async function isReadonly(protyle: IProtyle) {
    return await siyuan.getBlockAttrs(protyle.block.rootID)
        .then(attr => attr["custom-sy-readonly"] ?? "false")
        .then(ro => String(ro));
}

export function locateDoc(lastPart?: HTMLElement, close = false) {
    const docTreeBtn = document.querySelector('[data-type="file"]') as HTMLButtonElement;
    if (docTreeBtn) {
        const opened = docTreeBtn.classList.contains("dock__item--active");
        if (!opened) {
            docTreeBtn.click();
            gotoFile(lastPart);
        } else {
            if (close) {
                docTreeBtn.click();
            } else {
                gotoFile(lastPart);
            }
        }
    }
}

export async function openFileByName(plugin: Plugin, name: string, goEnd = true) {
    const row = await siyuan.sqlOne(`select id from blocks where content="${name}" and type="d" limit 1`)
    if (row?.id) {
        if (goEnd) {
            return OpenSyFile2(plugin, await siyuan.getDocLastID(row.id));
        } else {
            return OpenSyFile2(plugin, row.id);
        }
    }
}
