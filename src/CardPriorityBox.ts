import { confirm, ICardData, IEventBusMap, Protyle } from "siyuan";
import { getAttribute, getID, isValidNumber, siyuan, stringToNumber, timeUtil, versionGreaterEqual, } from "./libs/utils";
import { CARD_PRIORITY, CARD_PRIORITY_STOP, CUSTOM_RIFF_DECKS, TOMATO_CONTROL_ELEMENT } from "./libs/gconst";
import { DialogText } from "./libs/DialogText";
import { EventType, events } from "./libs/Events";
import CardPriorityBar from "./CardPriorityBar.svelte";
import { doStopCards, getDueCardsInReviewScope, getIDFromCard } from "./libs/cardUtils";
import { isV2Active, onFlashModeChanged, withV2 } from "./libs/flashMode";
import { isCardBlockEl, cardBlockSelector, syncCardMark } from "./libs/flashCardMark";
import {
    THREE_SWITCHES_ON, cardIDToBlockID, dedupeByBlock, queryCards, queryCardsByBlocks, queryCardsByDoc, setDueByBlocks, toLegacyCards,
    unmakeByBlocks,
} from "./libs/flashApi";
import { activeReviewSurface } from "./libs/reviewSurface";
import { auto_card_priority, cardPriorityBoxCheckbox, cardPriorityBoxPostponeCardMenu, cardPriorityBoxPriorityMenu, cardPriorityBoxSpradDelayMenu, cardPrioritySetPriInterval } from "./libs/stores";
import { tomatoI18n } from "./tomatoI18n";
import { BaseTomatoPlugin } from "./libs/BaseTomatoPlugin";

export const CardPriorityBox修改文档中闪卡优先级 = winHotkey("F6", "cardPrioritySet")
export const CardPriorityBox分散推迟闪卡 = winHotkey("⌘⇧8", "delay all cards spread on x days", "iconSpreadEven", () => tomatoI18n.分散推迟闪卡, true, cardPriorityBoxSpradDelayMenu)
export const CardPriorityBox推迟闪卡 = winHotkey("⌘F9", "delay all cards")
export const CardPriority恢复所有暂停的闪卡 = winHotkey("⇧⌥Y", "resume all cards")
import { winHotkey } from "./libs/winHotkey";
import { gatedAddCommand } from "./libs/cmdGate";
import { addIfVisible } from "./libs/menuManager";
import { getGlobal, setGlobal, shuffleArray } from "stonev5-utils";
import { mount, unmount } from "svelte";
import { debugLog } from "./libs/logUtils";

// 按钮条组件 exports 登记（cardrenew □2）：Svelte 5 mount() 返回 exports，销毁必须
// unmount(x)——此前返回值直接丢弃，重挂只 removeChild 摘 DOM，旧组件实例的闭包/$effect
// 全部滞留（每次块重渲染泄一个）。key=按钮条容器 div 自身，WeakMap 随 DOM 回收
const barExports = new WeakMap<HTMLElement, Record<string, any>>();

// 组件+DOM 双清（幂等）：unload 重挂链、observer 摘除链、onunload 全量清理共用
function removeBar(bar: HTMLElement) {
    const ex = barExports.get(bar);
    if (ex) {
        unmount(ex);
        barExports.delete(bar);
        debugLog("CardPriority", `removeBar: unmount 旧组件（残留泄漏根修）`, "cardpri");
    }
    bar.parentElement?.removeChild(bar);
}

// 把直接挂在 node 自己身上的按钮条摘掉（组件 unmount + DOM 移除双清）。条挂在块的属性行里：条 → 属性行 → 块元素，
// 所以只认「上两层就是 node」的条。node 里面别的块（超级块、列表块自己制过卡，里面还有子块是卡）挂的条不连坐
function removeBarsOf(node: any) {
    if (!node || typeof node.querySelectorAll !== "function") return;
    node.querySelectorAll(`div[${TOMATO_CONTROL_ELEMENT}]`).forEach((bar: Element) => {
        if (bar.parentElement?.parentElement === node) removeBar(bar as HTMLElement);
    });
}

// ==================== 思源 3.9.0 新复习界面：评分后自动加减优先级 ====================
// 「官方复习界面移除卡以后页面标记的校正」原先也在这儿的 onload 里，收尾轮第二波挪去了 CardBox.ts（它还管编号盒的编号，
// 不能受「闪卡优先级」开关管）：记着「上一张卡」的那个变量、问接口、改标记都在那边，这儿不校正、不记。

/** 评分后优先级加不减（决策表 8 行）。学习中的卡又点了「重来」→ 1：对应老界面 click-flashcard-action 的 type "1" 且卡评分前
 *  的状态是 "1"（Learning）。其余 0（不动）。老代码另一支「简单减 1」的条件是卡评分前的状态等于 "4"——3.8.12 用的
 *  siyuan-note/riff 包里状态只有 0 新、1 学习中、2 复习、3 重学（store.go:138-143），没有 4，那一支升级前就不触发；新事件的
 *  beforeState.state 实测也只有 new、learning、review、relearning 四种。所以新路上它照旧不触发（02 落点 8 行），跟升级前一个样。 */
export function ratingPriorityDelta(rating: unknown, beforeState: unknown): 1 | 0 {
    if (rating === "again" && beforeState === "learning") return 1;
    return 0;
}

/** 页面上这个块的元素，找法跟 syncCardMark 一个样（flashCardMarkDom.ts：标题元素和正文块都算，跳过 .card__v2-session
 * 里面的卡面快照）——改完优先级补条找的就是这些。块号不拼进选择器（块号里带引号之类的怪字符会弄坏选择器）。
 *  CardBox.ts 里还有一份一模一样的（认卡校正用）：改这儿的时候看一眼那儿 */
function cardBlockElsOf(blockID: string): HTMLElement[] {
    const root = typeof document !== "undefined" ? document : null;
    const ret: HTMLElement[] = [];
    if (!root || !blockID) return ret;
    root.querySelectorAll(".protyle-title[data-node-id], .protyle-wysiwyg [data-node-id]").forEach((el) => {
        if (el.getAttribute("data-node-id") !== blockID) return;
        if (el.closest(".card__v2-session")) return;
        ret.push(el as HTMLElement);
    });
    return ret;
}

/** rating-completed 的 detail：flashMode.ts 补进事件类型表时没写 sessionID，可 3.9.0 发事件时带着（flashcardV2Session.ts:3122） */
type V2RatingCompletedDetail = IEventBusMap["flashcard-review-rating-completed"] & { sessionID?: string };

class CardPriorityBox {
    plugin: BaseTomatoPlugin;
    private observer: MutationObserver;
    /** onload 里挂上的订阅（模式变化、新复习界面的两个事件）的退订函数，onunload 里逐个调 */
    private unsubs: Array<() => void> = [];

    // setGlobal 定时器键（跨代清理模式：onload 清上一代残留，onunload 对称兜底）
    private static readonly scanTimerKey = "scanCard2addPriority 2025-6-7 00:03:48";

    onunload() {
        for (const unsub of this.unsubs) {
            try {
                unsub();
            } catch (error) {
                debugLog("CardPriority", `退订出错（继续卸载）: ${error}`, "cardpri");
            }
        }
        this.unsubs = [];
        this.observer?.disconnect();
        this.observer = null;
        // 对称清定时器：onload 的跨代清理只在「开关开+interval>0」路径执行——开关关掉或
        // interval 改 0 后重载，旧 timer 无人清=后台永跑（navigator.locks 只防并发不防僵尸）
        clearInterval(getGlobal(CardPriorityBox.scanTimerKey));
        // 全量摘现存按钮条：插件重载（配置热生效 A 层）后旧条 DOM 滞留页面，点击走已死
        // 旧闭包；摘净后 onload 重扫由新实例接管
        const bars = document.querySelectorAll(`div[${TOMATO_CONTROL_ELEMENT}]`);
        bars.forEach(e => removeBar(e as HTMLElement));
        debugLog("CardPriority", `onunload: observer 断开+定时器清理+摘按钮条 ${bars.length} 条`, "cardpri");
    }

    blockIconEvent(detail: IEventBusMap["click-blockicon"]) {
        if (!cardPriorityBoxCheckbox.get()) return;
        // 选区里有没有卡：看块元素上的两个属性（isCardBlockEl）。3.8 及更早的页面上只有 custom-riff-decks，
        // 等于原来那句 getAttribute(e, "custom-riff-decks")；3.9.0 新做的卡块上只有 data-flashcard-source，原来那句认不出
        const cards = detail?.blockElements?.filter(e => isCardBlockEl(e))
        if (cards?.length > 0) {
            // featgate □2 死角补口：块图标菜单两项补 gate——复用复习卡片菜单既有开关
            // （同一功能两入口一开关，ConfFlashcard 行已有，设置面板零新增行）
            addIfVisible(detail.menu, "m.cardPriority.setPri", {
                icon: "iconStar",
                label: tomatoI18n.为闪卡设置优先级,
                click: () => {
                    this.updatePrioritySelected(detail.blockElements);
                }
            }, cardPriorityBoxPriorityMenu.get());
            addIfVisible(detail.menu, "m.cardPriority.stop", {
                icon: "iconPause",
                label: tomatoI18n.推迟与取消推迟,
                click: (_e, event) => {
                    for (const e of detail.blockElements) {
                        this.stopCard(event, e);
                    }
                }
            }, cardPriorityBoxPostponeCardMenu.get());
        }
    }

    private async scanCard2addPriority() {
        return navigator.locks.request("lock scanCard2addPriority 2025-6-7 00:25:52", { ifAvailable: true }, async (lock) => {
            if (lock) {
                // 这是定时器里的后台任务，没人接错：出错只记日志（老接口的封装把内核错误吞成 null，本来就不抛；
                // 新接口的查卡会抛，不兜的话每轮定时器冒一个没接住的错）
                try {
                    // 取卡分新旧：新机制（v2-active）下走新接口全库查一遍，再换回老形状（下面读 c.ial、c.id）。
                    // 带三开关：升级前老接口的列表里暂停、搁置中的卡也在。老接口那条路原样包在 withV2 的老路里
                    let cards = await withV2(
                        () => queryCards(null, THREE_SWITCHES_ON).then(r => toLegacyCards(dedupeByBlock(r.cards))),
                        () => siyuan.getRiffCardsAllFlat(),
                    );
                    cards = cards.filter(c => c.ial != null && !c.ial["custom-card-priority"])
                    await siyuan.batchSetBlockAttrs(cards.map(c => {
                        return { id: c.id, attrs: { "custom-card-priority": "50" } }
                    }))
                } catch (error) {
                    debugLog("CardPriority", `给新卡补默认优先级这一轮没做成: ${error}`, "cardpri");
                }
            }
        })
    }

    async onload(plugin: BaseTomatoPlugin) {
        if (!cardPriorityBoxCheckbox.get()) return;
        this.plugin = plugin;

        const interval = parseFloat(cardPrioritySetPriInterval.get())
        if (interval > 0) {
            clearInterval(setGlobal(CardPriorityBox.scanTimerKey, setInterval(() => {
                this.scanCard2addPriority();
            }, interval * 60 * 1000)));
        }

        const cardPrioritySet = async () => {
            // 检查间隔重复界面是否可见（活跃状态）。思源 3.9.0 的新复习界面也算「在复习界面里」：有露着的复习面
            // （activeReviewSurface，看的是会话根自己的盒子，后台开着的复习页签不算）就走改当前卡那条路——不然新界面上
            // 这一步恒判成「不在」，按 F6 改的是上次点过的那篇文档的卡。3.8 的页面上没有新界面的元素，等于原来的判断
            const cardMainElement = document.querySelector('div.card__main');
            const isCardReviewActive = cardMainElement && !cardMainElement.classList.contains('fn__none');

            const cardID = (isCardReviewActive || activeReviewSurface() !== null) ? await getIDFromCard() : null;
            if (cardID) {
                // 取卡分新旧：新机制（v2-active）下问新接口，再换回老形状、带上正文（对话框要列正文）。带三开关：升级前
                // 老接口回的是块上全部卡，官方暂停的也在。老接口那几句原样在下面 else 里
                // 跟下面按文档那条路一样，没用 withV2、写成「先判模式再二选一」：新接口的查卡会抛（老接口的封装把内核错误吞成 null、不抛），
                // 热键回调里没人接这个错。2026-12-18 真实例验收一-4：拦掉 /api/flashcard/ 请求以后在新复习界面里按 F6，冒一条没人接的
                // Failed to fetch、什么提示都没有（正文里按 F6 那条路早接住了，这条路漏了）。只把新路那几句包进 try/catch——出错就记日志、
                // 提示一句现成的「请求失败」，不弹对话框；老接口那一句原样，外面不多包任何东西
                let blocks: GetCardRetBlock[];
                if (await isV2Active()) {
                    try {
                        const cards = await queryCardsByBlocks([cardID], THREE_SWITCHES_ON);
                        blocks = await toLegacyCards([...cards.values()].flat(), { withContent: true });
                    } catch (error) {
                        debugLog("CardPriority", `取当前这张卡的卡失败，这次不改优先级: ${error}`, "cardpri");
                        await siyuan.pushMsg(tomatoI18n.请求失败);
                        return;
                    }
                } else {
                    blocks = await siyuan.getRiffCardsByBlockIDs([cardID])
                        .then(r => {
                            return [...r.values()].flat()
                        });
                }
                this.updateDocPriorityBatchDialog(blocks);
            } else {
                const docID = events.protyle?.protyle?.block?.rootID;
                if (!docID) return;
                // 这篇文档（含子孙文档）的全部卡。新机制下问新接口（带三开关，暂停、搁置的也认得出来），换回老形状、带正文；
                // 老接口原样。
                // 这里没用 withV2、写成「先判模式再二选一」（resumeCard 同款）：新接口的查卡会抛（老接口的封装把内核错误吞成 null、不抛），
                // 热键回调里没人接这个错。得只把新路那几句包进 try/catch——出错就记日志、提示一句现成的「请求失败」，不弹对话框；
                // 老接口那一句原样，外面不多包任何东西
                let blocks: GetCardRetBlock[];
                if (await isV2Active()) {
                    try {
                        blocks = await queryCardsByDoc(docID, { children: true, ...THREE_SWITCHES_ON })
                            .then(cs => toLegacyCards(cs, { withContent: true }));
                    } catch (error) {
                        debugLog("CardPriority", `取这篇文档的卡失败，这次不改优先级: ${error}`, "cardpri");
                        await siyuan.pushMsg(tomatoI18n.请求失败);
                        return;
                    }
                } else {
                    blocks = await siyuan.getTreeRiffCardsAll(docID);
                }
                this.updateDocPriorityBatchDialog(blocks);
            }
        }

        gatedAddCommand(this.plugin, CardPriorityBox修改文档中闪卡优先级.langKey, {
            langText: tomatoI18n.修改文档中闪卡优先级,
            hotkey: CardPriorityBox修改文档中闪卡优先级.m,
            callback: cardPrioritySet,
        });

        const delay = async (spread = false) => {
            let blocks: GetCardRetBlock[];
            // 「在不在复习界面里」多认一种：页面上有露着的思源 3.9.0 新复习面（activeReviewSurface，看会话根自己的盒子，
            // 后台开着的复习页签不算）。新界面上当前卡取不到（停在收尾面、翻页的空档）时也按会话范围取卡，不去动
            // 上次点过的那篇文档。3.8 的页面上没有新界面的元素，这一句等于原来的 if (await getIDFromCard())
            if (await getIDFromCard() || activeReviewSurface() !== null) {
                // 复习界面：按当前筛选作用域取到期卡（cardpostpone 09-16）——文档/笔记本
                // 闪卡复习=只推迟该作用域的到期卡（交集方案）；all（含卡包）/作用域拿不到
                // 合法 id 时兜底全库。老病=这里无条件 getRestCards() 全库到期卡，文档闪卡
                // 复习里一按 ⌘F9 全库遭殃（2026-09-16 群反馈）。到期过滤/绕限额语义在
                // getRestCards 内不变（2026-09-07 全量化修复），这里只收作用域
                blocks = await getDueCardsInReviewScope()
                // 思源 3.9.0 起这个函数会回 null：新复习界面里读不到范围（插件刚重载、还没翻卡），或者读范围、取卡出了错。
                // 这两种提示都已经发过了，不往下推迟。3.8 及更早它不回 null，这一句不起作用
                if (!blocks) return;
            } else {
                // 不在复习界面：上次点过的那篇文档（含子孙文档）的全部卡。新机制（v2-active）下问新接口（带三开关，
                // 官方暂停、搁置的卡升级前也推迟得到），换回老形状给 doStopCards 读 ial.id；老接口原样。
                // 老接口的封装把内核错误吞成 null、不抛，新接口的查卡会抛：接住，提示一句现成的「推迟闪卡失败请重试」，不往下推迟
                const docID = events.docID;
                try {
                    blocks = await withV2(
                        () => queryCardsByDoc(docID, { children: true, ...THREE_SWITCHES_ON }).then(cs => toLegacyCards(cs)),
                        () => siyuan.getTreeRiffCardsAll(docID),
                    );
                } catch (error) {
                    debugLog("CardPriority", `取这篇文档的卡失败，这次不推迟: ${error}`, "cardpri");
                    await siyuan.pushMsg(tomatoI18n.推迟闪卡失败请重试);
                    return;
                }
            }
            this.stopCards(blocks, spread)
        }

        gatedAddCommand(this.plugin, CardPriorityBox分散推迟闪卡.langKey, {
            langText: CardPriorityBox分散推迟闪卡.langText(),
            hotkey: CardPriorityBox分散推迟闪卡.m,
            callback: () => {
                if (CardPriorityBox分散推迟闪卡.cmd()) {
                    delay(true)
                }
            }
        });

        gatedAddCommand(this.plugin, CardPriorityBox推迟闪卡.langKey, {
            langText: tomatoI18n.推迟闪卡,
            hotkey: CardPriorityBox推迟闪卡.m,
            callback: () => delay(),
        });

        const resumeAll = async (detail: Protyle) => {
            const docID = detail?.protyle?.block?.rootID;
            if (!docID) return;
            const blocks = (await siyuan.sqlAttr(`select block_id from attributes where name="${CARD_PRIORITY_STOP}" limit 999999999999`))
                .map(attr => {
                    return { ial: { id: attr.block_id } };
                });
            confirm(tomatoI18n.恢复所有暂停的闪卡, `${tomatoI18n.数量} : ${blocks.length}`, () => {
                doStopCards("0", blocks as any);
            })
        }

        // □1b 恢复粒度（resume-granularity，2026-09-07 拍板）：按文档树恢复——内核
        // getTreeRiffCards 树语义自带「含子文档」递归与子块卡命中（卡块 root_id 即所在
        // 子文档，无需上爬），ial 携带全部自定义属性可直接按 stop 过滤；多选文档合并
        // 一次 confirm（各自取树后汇总张数）
        const resumeDocStops = async (docIDs: string[]) => {
            const stopped: GetCardRetBlock[] = [];
            for (const id of docIDs) {
                // 取这篇（含子孙文档）的卡。新机制（v2-active）下问新接口（带三开关：恢复的就是被官方暂停、搁置的卡），
                // 再换回老形状（下面按 ial 里的停止标记过滤，不用正文）；老接口原样。
                // 老接口的封装把内核错误吞成 null、不抛，新接口的查卡会抛：接住，提示一句现成的「推迟闪卡失败请重试」，不弹确认框
                let cards: GetCardRetBlock[];
                try {
                    cards = await withV2(
                        () => queryCardsByDoc(id, { children: true, ...THREE_SWITCHES_ON }).then(cs => toLegacyCards(cs)),
                        () => siyuan.getTreeRiffCardsAll(id),
                    );
                } catch (error) {
                    debugLog("CardPriority", `取文档 ${id} 的卡失败，这次不恢复: ${error}`, "cardpri");
                    await siyuan.pushMsg(tomatoI18n.推迟闪卡失败请重试);
                    return;
                }
                stopped.push(...cards.filter(c => c.ial?.[CARD_PRIORITY_STOP]));
            }
            if (!stopped.length) {
                await siyuan.pushMsg(tomatoI18n.此文档及子文档内没有暂停的闪卡);
                return;
            }
            confirm(tomatoI18n.恢复文档暂停闪卡, tomatoI18n.将恢复n张暂停闪卡含子文档(stopped.length), () => {
                doStopCards("0", stopped);
            })
        }

        gatedAddCommand(this.plugin, CardPriority恢复所有暂停的闪卡.langKey, {
            langText: tomatoI18n.恢复所有暂停的闪卡,
            hotkey: CardPriority恢复所有暂停的闪卡.m,
            callback: () => resumeAll(events.protyle),
        });

        // 文档级恢复命令（无默认键，留用户键位设置自绑——winHotkey 工厂 m 空即 throw
        // 故直传 langKey，CommentBox 命令化同款）；当前文档含子文档
        gatedAddCommand(this.plugin, "resume doc cards", {
            langText: tomatoI18n.恢复文档暂停闪卡,
            editorCallback: (protyle) => {
                void resumeDocStops([protyle.block.rootID]);
            },
        });

        this.plugin.eventBus.on("open-menu-content", ({ detail }) => {
            const menu = detail.menu;
            addIfVisible(menu, CardPriorityBox分散推迟闪卡.langKey, {
                label: CardPriorityBox分散推迟闪卡.langText(),
                icon: CardPriorityBox分散推迟闪卡.icon,
                accelerator: CardPriorityBox分散推迟闪卡.m,
                click: () => delay(true),
            }, CardPriorityBox分散推迟闪卡.menu());

            addIfVisible(menu, CardPriorityBox修改文档中闪卡优先级.langKey, {
                label: tomatoI18n.修改文档中闪卡优先级,
                icon: "iconRiffCard",
                accelerator: CardPriorityBox修改文档中闪卡优先级.m,
                click: cardPrioritySet,
            }, cardPriorityBoxPriorityMenu.get());

            addIfVisible(menu, CardPriorityBox推迟闪卡.langKey, {
                label: tomatoI18n.推迟闪卡,
                accelerator: CardPriorityBox推迟闪卡.m,
                icon: "iconClock",
                click: () => delay(),
            }, cardPriorityBoxPostponeCardMenu.get());

            // □1b：编辑器右键=当前文档（含子文档）；菜单 key 与文档树入口同一串
            // （menuManager 一处藏两处消）
            addIfVisible(menu, "m.cardPriority.resumeDoc", {
                label: tomatoI18n.恢复文档暂停闪卡,
                icon: "iconPlay",
                click: () => {
                    const docID = events.protyle?.protyle?.block?.rootID;
                    if (docID) void resumeDocStops([docID]);
                },
            }, cardPriorityBoxPostponeCardMenu.get());
        });

        // □1b：文档树右键=对着书/章节点恢复（用户主场景）；笔记本级节点无 data-node-id
        // 自然跳过，多选文档合并处理
        this.plugin.eventBus.on("open-menu-doctree", ({ detail }) => {
            const docIDs = [...detail.elements].map(e => (e as HTMLElement).getAttribute("data-node-id")).filter(Boolean) as string[];
            if (!docIDs.length) return;
            addIfVisible(detail.menu, "m.cardPriority.resumeDoc", {
                label: tomatoI18n.恢复文档暂停闪卡,
                icon: "iconPlay",
                click: () => void resumeDocStops(docIDs),
            }, cardPriorityBoxPostponeCardMenu.get());
        });

        this.observer = new MutationObserver((mutationsList) => {
            // 要补条的新做法卡块先记着，这一批记完再补（为什么不当场补见下面 CARD_PRIORITY 那一支）。两条来路：改了优先级；条被内核重画属性行拿走
            const lostBars = new Set<HTMLElement>();
            for (const mutation of mutationsList) {
                // 两个制卡属性哪个变了都进这一支：思源 3.9.0 新做的卡块上只有 data-flashcard-source、没有 custom-riff-decks，
                // 只认后者的话新卡永远不出条。3.8 及更早的页面上没有 data-flashcard-source，后半个条件永远不成立，等于原来那句
                if (mutation.type === "attributes"
                    && (mutation.attributeName === CUSTOM_RIFF_DECKS || mutation.attributeName === "data-flashcard-source")) {
                    if (isCardBlockEl(mutation.target as any)) {
                        this.addBtns(mutation.target as any);
                        this.resumeCards(mutation.target as any);
                    } else {
                        // 这个块已经不是卡了：把它自己挂着的按钮条摘掉。原先摘条只靠下面「官方重建属性行」那一支，
                        // 可思源取消一张新机制的卡是就地改标记、重画角标，不重建属性行（app/src/card/makeCard.ts:60-75）；
                        // 认卡校正（在 CardBox.ts 里，官方移除卡以后改页面标记）自己改标记更不会重建。没人摘，条就留在一个已经不是卡的块上。
                        // 这一支在 3.8 上也生效（custom-riff-decks 被拿掉就摘条，比原来靠重建属性行那一步更及时）：作者口径里认下的一处
                        removeBarsOf(mutation.target as any);
                    }
                } else if (mutation.type === "attributes" && mutation.attributeName === CARD_PRIORITY
                    && isCardBlockEl(mutation.target as any) && !(mutation.target as any).hasAttribute(CUSTOM_RIFF_DECKS)) {
                    // 优先级变了、是新做的卡块（算卡、又没有 custom-riff-decks）、还在页面上：缺条就补。
                    // 内核改完块属性会把属性行整个重画，条跟着旧内容一起没了（3.9.0 app/src/protyle/wysiwyg/transaction.ts 的
                    // updateAttrs 那一支：attrElement.innerHTML = …）。老做法的卡块（带 custom-riff-decks）内核会顺带把这个属性重设一遍，
                    // 上面那一支就把它挂回来了；新做的卡块这会儿只有 custom-card-priority 在变——块上的 data-flashcard-source 是内核
                    // 渲染时算出来的页面标记（kernel/model/flashcard_v2.go 的 flashcardSourceMarker），不是存着的块属性，重设的那一遍里没有它。
                    // 只盯那两个制卡属性的话没人补，条要重开文档、整页刷新才回来。
                    // 先记着、这一批记完再补：同一批里「改属性」记在前面、「重画属性行」记在后面，记到一半就补，补上的条会被同批后面的重画摘掉。
                    // 只补新做的卡块：老做法的卡块照旧走上面那一支，不多挂一遍；3.8 及更早的页面上没有 data-flashcard-source，这一支永远不进
                    const target = mutation.target as any;
                    if (target.isConnected) lostBars.add(target);
                }
                mutation.removedNodes.forEach((n) => {
                    const e = n as HTMLElement;
                    if (e.getAttribute) {
                        // 官方重建 protyle-attr 摘掉旧按钮条：组件 exports 随之 unmount
                        // （自身即按钮条或内嵌按钮条都收）
                        if (e.hasAttribute(TOMATO_CONTROL_ELEMENT)) {
                            removeBar(e);
                            // 条是从属性行里被拿走的、宿主块还是新做的卡（算卡、又没有 custom-riff-decks）、还在页面上：记下来，跟着这一批
                            // 记完以后的「缺条才补」走。内核走接口改块属性会把属性行整个重画（末了 attrElement.innerHTML = …），条跟着旧内容
                            // 一起没了。改过优先级的卡块有上面那一支接；没设过优先级的新做法卡块（定时补默认优先级的间隔默认是 0、不跑，新做的
                            // 卡都是这样）被别的功能改了别的属性（官方书签菜单移除书签、渐进插件改块属性都走 /api/attr/setBlockAttrs）时，
                            // 这一批里观察器放行的三个属性（两个制卡属性、优先级）一个都没变，只有这一句接得住。老做法的卡块带 custom-riff-decks，
                            // 内核顺带把它摘了又设，上面那一支会把条挂回来；3.8 及更早的卡块都带它，这一句永远进不去
                            const attrRow = mutation.target as HTMLElement | null;
                            const host = attrRow?.classList?.contains("protyle-attr") ? attrRow.parentElement : null;
                            if (host?.isConnected && isCardBlockEl(host) && !host.hasAttribute(CUSTOM_RIFF_DECKS)) lostBars.add(host);
                        }
                        e.querySelectorAll?.(`div[${TOMATO_CONTROL_ELEMENT}]`)?.forEach(b => removeBar(b as HTMLElement));
                        const c = getAttribute(e, "custom-card-priority-doc-id")
                        this.addBtns(document.getElementById(c), true);
                    }
                })
                mutation.addedNodes.forEach((n) => {
                    this.addBtns(n as any);
                    this.resumeCards(n as any);
                })
            }
            lostBars.forEach(el => this.addBtns(el, false, true));
        });
        // attributeFilter：attributes 通道只放行两个制卡属性和优先级——打字等一切块属性变化（updated
        // 等）原先进回调空跑，是全 body 深观察的最大噪音源。data-flashcard-source 是思源 3.9.0 的制卡标记
        // （回调里那个条件也并上了它，只改这里没用）；3.8 的页面上没有这个属性，等于没加。
        // custom-card-priority 是收尾轮加的：新做的卡块改优先级时只有它在变，回调里另有一支接它（只补新做的卡块）；
        // 3.8 上回调多进几步、什么都不做
        this.observer.observe(document.body, {
            attributes: true, attributeFilter: [CUSTOM_RIFF_DECKS, "data-flashcard-source", CARD_PRIORITY], childList: true, subtree: true
        });

        // 重载接管：onunload 已把旧代按钮条全量摘净，重扫现存卡块挂新条（新实例闭包）。
        // 开销=一次选择器扫全 DOM + 现存卡块数（通常个位数~几十）。
        // 找卡块的选择器每次扫的时候现取（cardBlockSelector）：它跟着模式的结论走——还没探到模式时按 v2 判，
        // 落定成别的判法会换选择器，别存成常量。3.8 的页面上它等于老选择器 [custom-riff-decks]
        document.querySelectorAll(cardBlockSelector()).forEach(e => this.addBtns(e as HTMLElement));

        // 模式一变（头一次从没探到探到也算）全页重扫：照当时的判法把按钮条补上、把不该在的摘掉——插件刚加载那几十毫秒
        // 还没有结论，那会儿扫出来的要等结论落定以后纠正
        this.unsubs.push(onFlashModeChanged(this.plugin.eventBus, () => this.rescanAll()));

        if (auto_card_priority.get()) {
            this.plugin.eventBus.on(EventType.click_flashcard_action as any, async ({ detail }: { detail: { type: string, card: DueCard } }) => {
                const id = detail?.card?.blockID;
                if (!id) return;
                // -1显示答案, -2上一步, -3跳过, 1重来, 2困难, 3良好, 4简单
                if (detail.type === "1" && String(detail.card.state) === "1") {
                    const attr = await siyuan.getBlockAttrs(id);
                    const p = readPriority(attr);
                    this.updateDocPriorityBatchDialog([{ ial: attr } as any], p + 1, false, () => { });
                } else if (detail.type === "4" && String(detail.card.state) === "4") {
                    const attr = await siyuan.getBlockAttrs(id);
                    const p = readPriority(attr);
                    this.updateDocPriorityBatchDialog([{ ial: attr } as any], p - 1, false, () => { });
                }
            });
        }

        // 思源 3.9.0 新复习界面上这个模块自己的两件事（老界面不发这些事件，3.8 及更早订了也不触发；两个回调开头都先判 v2-active：
        // 新界面的事件在别的模式下按读源码来不了，可那时新接口一律抛错，判模式那句留着无害——设计 01 的规矩 5）。
        // · card-shown：当前这张卡的推迟标记到期了就清（决策表 17 行）；
        // · rating-completed：「自动加减优先级」开关开着的话，按评分加减（决策表 8 行；老界面那个监听在上面，原样留着）。
        //   开关 auto_card_priority 跟它一样，装的时候读一次。
        // 「官方界面移除卡」以后的页面标记校正不在这儿：它还管编号盒的编号，收尾轮第二波挪去了 CardBox.onload（不看优先级开关）
        const bus = this.plugin.eventBus;
        const subscribe = <T extends "flashcard-review-card-shown" | "flashcard-review-rating-completed">(
            type: T, handler: (detail: IEventBusMap[T]) => void) => {
            const listener = (event: CustomEvent<IEventBusMap[T]>) => handler(event.detail);
            bus.on(type, listener);
            this.unsubs.push(() => bus.off(type, listener));
        };
        subscribe("flashcard-review-card-shown", (detail) => {
            this.clearExpiredStopOnShown(detail)
                .catch(error => { debugLog("CardPriority", `card-shown：处理出错（已吞）: ${error}`, "cardpri"); });
        });
        if (auto_card_priority.get()) {
            subscribe("flashcard-review-rating-completed", (detail) => {
                const d = detail as V2RatingCompletedDetail;
                this.autoPriorityAfterRating(d).catch(error => { debugLog("CardPriority", `评分后自动加减优先级没做成: ${error}`, "cardpri"); });
            });
        }
    }

    /** card-shown（这个模块自己的那一份）：当前这张卡的推迟标记到期了就清（页面那条路是 resumeCards；原来复习时 updateCards 里
     *  顺手的那一下跟着老界面钩子一起不跑了，挪到这里）。读不到属性、没有停止标记、或者没过期，resumeCardsDeleteAttr 都什么都不写。
     *  每一步出错只记日志——回调挂在思源的事件总线上，错不能冒出去 */
    private async clearExpiredStopOnShown(detail: IEventBusMap["flashcard-review-card-shown"]) {
        if (!(await isV2Active())) return;
        const cardID = typeof detail?.cardID === "string" ? detail.cardID : "";
        if (!cardID) return;
        let blockID = "";
        try {
            // 事件载荷里没有块号，sourceID 也不是块号（是内核拿块号算出来的卡源号）：拿卡号换块号
            blockID = (await cardIDToBlockID([cardID])).get(cardID) ?? "";
        } catch (error) {
            debugLog("CardPriority", `card-shown：拿卡号换块号没成: ${error}`, "cardpri");
            return;
        }
        if (!blockID) return;
        try {
            const attr = await siyuan.getBlockAttrs(blockID);
            if (attr && attr[CARD_PRIORITY_STOP]) await resumeCardsDeleteAttr([attr]);
        } catch (error) {
            debugLog("CardPriority", `card-shown：清过期的推迟标记没成: ${error}`, "cardpri");
        }
    }

    /** 评分后自动加减优先级（决策表 8 行，新界面）。对齐老界面 click-flashcard-action 那个监听：
     *  只有「学习中的卡又点重来」加 1（ratingPriorityDelta）；拿卡号换块号，再走原来那两步 */
    private async autoPriorityAfterRating(detail: V2RatingCompletedDetail) {
        // 强化会话不改排期（决策表 D12）
        if (detail?.reviewMode !== "normal") return;
        if (!(await isV2Active())) return;
        const delta = ratingPriorityDelta(detail.rating, detail.beforeState?.state);
        if (!delta) return;
        const cardID = typeof detail.cardID === "string" ? detail.cardID : "";
        if (!cardID) return;
        const blockID = (await cardIDToBlockID([cardID])).get(cardID);
        if (!blockID) return;
        const attr = await siyuan.getBlockAttrs(blockID);
        const p = readPriority(attr);
        await this.updateDocPriorityBatchDialog([{ id: blockID, ial: attr } as any], p + delta, false, () => { });
    }

    /** 全页重扫（模式一变）：照现在的判法把缺的按钮条补上、把宿主已经不是卡的条摘掉。已经在卡的块上的条不动
     *  （不重挂）——3.8 上判法落定前后是同一个判法，这一趟等于空跑 */
    private rescanAll() {
        document.querySelectorAll(cardBlockSelector()).forEach(e => this.addBtns(e as HTMLElement, false, true));
        document.querySelectorAll(`div[${TOMATO_CONTROL_ELEMENT}]`).forEach(bar => {
            // 条挂在块的属性行里：条 → 属性行 → 块元素
            const attrRow = bar.parentElement;
            if (!attrRow?.classList.contains("protyle-attr")) return;
            if (isCardBlockEl(attrRow.parentElement)) return;
            removeBar(bar as HTMLElement);
        });
    }

    private resumeCards(element: HTMLElement) {
        if (!element.getAttribute || !element.lastElementChild) return;
        // 是不是卡看块元素上的两个属性（isCardBlockEl）：3.8 及更早的页面上等于原来那句读 custom-riff-decks；
        // 思源 3.9.0 新做的卡块上只有 data-flashcard-source
        if (!isCardBlockEl(element)) return;
        let id = getAttribute(element, "data-node-id");
        if (!id) {
            id = getAttribute(element, "custom-card-priority-id");
        }
        if (!id) {
            return;
        }
        const stop = getAttribute(element, "custom-card-priority-stop");
        if (!stop) return;
        resumeCardsDeleteAttr([{ "custom-card-priority-stop": stop, id }]);
    }

    private addBtns(element: HTMLElement, isDoc = false, keepExisting = false) {
        navigator.locks.request("card priority add btns 2024-12-8 11:18:07", (lock) => {
            if (lock) this._addBtns(element, isDoc, keepExisting);
        })
    }
    private _addBtns(element: HTMLElement, isDoc = false, keepExisting = false) {
        if (!element?.getAttribute || !element.lastElementChild) return;
        // 是不是卡看块元素上的两个属性（isCardBlockEl）：3.8 及更早的页面上等于原来那句读 custom-riff-decks；
        // 思源 3.9.0 新做的卡块上只有 data-flashcard-source，原来那句认不出，条挂不上去
        if (!isCardBlockEl(element)) return;
        if (!getAttribute(element, "data-node-id")) return;
        if (element.lastElementChild.classList.contains("protyle-attr")) {
            const oldCtrls = [...element.lastElementChild.querySelectorAll(`div[${TOMATO_CONTROL_ELEMENT}]`)] as HTMLElement[];
            // 刚挂上去的条也算已有。条的记号属性是组件挂上以后才打的：普通块当场打，文档标题上的条要先等一次接口往返
            // （CardPriorityBar.svelte 的 onMount）。内核重画属性行以后，「找回来」和「缺条才补」前后脚各排一次补条，光看记号，
            // 第二次看不见刚挂的那条，标题上就挂出两条三条（收尾轮换人审）。挂的时候条就登记进 barExports 了（只认 DOM 引用、
            // 不等记号），登记过、还没摘的都算
            for (const c of element.lastElementChild.children) {
                if (!oldCtrls.includes(c as HTMLElement) && barExports.has(c as HTMLElement)) oldCtrls.push(c as HTMLElement);
            }
            if (isDoc) {
                if (oldCtrls.length > 0) return;
            } else if (keepExisting) {
                // 全页重扫用的：这条已经在卡的块上了，留着不重挂
                if (oldCtrls.length > 0) return;
            } else {
                // 摘旧=组件 unmount+DOM 移除双清（原先只 removeChild，组件实例泄漏）
                oldCtrls.forEach(e => removeBar(e as HTMLElement));
            }
            const target = element.lastElementChild;
            const ex = mount(CardPriorityBar, { target, props: {
                cardElement: element,
                plugin: this.plugin,
            }});
            // mount 同步渲染，target.lastElementChild 即按钮条容器 div（其 TOMATO_CONTROL_
            // ELEMENT 标记属性由 onMount 异步打上，WeakMap key 只认 DOM 引用不依赖属性）
            barExports.set(target.lastElementChild as HTMLElement, ex);
        }
    }

    // getRestCards 类方法已退役（2026-09-07）：与 cardUtils.getRestCards 合一（全量取卡
    // 通道）；beforeReview 快照比 state 的过滤随全量通道天然满足（已评分卡 due 必在未来）


    async stopCard(event: MouseEvent, cardElement: HTMLElement) {
        event.stopPropagation();
        // 是不是卡只看这个块元素自己的两个属性，块号取它自己的 data-node-id。原来两句合在 getID(cardElement, [CUSTOM_RIFF_DECKS])：
        // 它往上找第一个既带 data-node-id 又带 custom-riff-decks 的祖先，思源 3.9.0 新做的卡块上没有 custom-riff-decks，
        // 回空串、直接返回，「取消推迟」永远点不动。3.8 及更早调用处传进来的都是带 data-node-id 的块元素，两句等价
        if (!isCardBlockEl(cardElement)) return;
        const id = getID(cardElement);
        if (!id) return;
        const attrs = await siyuan.getBlockAttrs(id);
        if (attrs[CARD_PRIORITY_STOP]) {
            await resumeCard([id], true);
            await siyuan.pushMsg(tomatoI18n.恢复闪卡);
        } else {
            await this.stopCards([{ ial: { id } }] as any);
        }
    }

    async stopCards(blocks: GetCardRetBlock[], spread = false, days = "") {
        let text: string;
        if (spread) {
            text = tomatoI18n.准备分散推迟x个闪卡(blocks.length)
        } else {
            text = tomatoI18n.准备推迟x个闪卡(blocks.length)
        }
        if (days) {
            await doStopCards(days, blocks, spread);
        } else {
            new DialogText(
                text,
                "2",
                async (days: string) => {
                    await doStopCards(days, blocks, spread);
                },
            );
        }
    }

    async updatePrioritySelected(elements: HTMLElement[], priority?: number, dialog?: boolean, cb?: Func) {
        return withV2(async () => {
            // 新路（思源 3.9.0 新机制）。老代码取块号用的是带属性参数的 getID(div, [CUSTOM_RIFF_DECKS])——往上找第一个既带
            // data-node-id 又带 custom-riff-decks 的祖先，新做的卡块上没有 custom-riff-decks，它回空串、被下一步扔掉，
            // 优先级条的 ±1、输入改、块图标菜单对升级以后新做的卡都会弹「找不到闪卡」。所以四步：
            // ① 只要卡块（菜单入口判的是「选区里有没有卡」，不是「每一块都是卡」——多选「一个卡块加两个普通块」只写卡块）
            const ids = [...new Set(elements.filter(el => isCardBlockEl(el)).map(el => getID(el)).filter(i => !!i))];
            // ② 取元素自己的块号（getID 不带属性参数）；③ 读块属性拼成老形状。外层的 id 是给 updateDocPriorityBatchDialog
            //    用的：块图标菜单那一路不带优先级进来，它要拿 b.id 再读一遍块属性，没有 id 发出去的就是 {"ids":[null]}，内核回 -1
            // ④ 一张都没有时不发请求，交给对话框那头提示「找不到闪卡」。读属性的老封装把内核错误吞成 null，也落到那头
            //    （老路这时是 Object.values(null) 抛 TypeError）
            const attrs = ids.length ? await siyuan.batchGetBlockAttrs(ids) : null;
            if (ids.length && !attrs) debugLog("CardPriority", `读 ${ids.length} 个块的属性没读回来: ${ids.join(",")}`, "cardpri");
            const blocks = Object.entries(attrs ?? {}).map(([id, ial]) => ({ id, ial }));
            return this.updateDocPriorityBatchDialog(blocks as any, priority, dialog, cb);
        }, async () => {
            let blocks: { ial: AttrType }[];
            if (versionGreaterEqual("3.1")) {
                blocks = await siyuan.batchGetBlockAttrs(elements.map(div => getID(div, [CUSTOM_RIFF_DECKS])).filter(i => !!i))
                    .then(data => Object.values(data).map(ial => {
                        return { ial };
                    }))
                    .then(ials => ials.filter(b => !!b.ial[CUSTOM_RIFF_DECKS]))
            } else {
                blocks = (await Promise.all(elements.map(div => {
                    return getID(div, [CUSTOM_RIFF_DECKS]);
                }).filter(i => !!i).map(id => siyuan.getBlockAttrs(id)))).map(ial => {
                    return { ial };
                }).filter(b => !!b.ial[CUSTOM_RIFF_DECKS]);
            }
            return this.updateDocPriorityBatchDialog(blocks as any, priority, dialog, cb);
        });
    }

    async updateDocPriorityBatchDialog(blocks: GetCardRetBlock[], priority?: number, dialog?: boolean, cb?: Func) {
        if (blocks.length == 0) {
            siyuan.pushMsg(tomatoI18n.找不到闪卡);
            return;
        }
        const txt = blocks.map(b => b.content).join("🧱")
        const validNum = isValidNumber(priority);
        if (dialog || !validNum) {
            if (!validNum) {
                priority = 50;
                await siyuan.batchGetBlockAttrs(blocks.map(b => b.id))
                    .then(allAttr => {
                        blocks.forEach(b => {
                            b.attrs = allAttr[b.id]
                            const p = b.attrs["custom-card-priority"];
                            if (p) {
                                priority = stringToNumber(p);
                            }
                        });
                    });
            }
            new DialogText(tomatoI18n.为x张卡输入新的优先级(blocks.length), String(priority), async (priorityTxt: string) => {
                const priority = Number(priorityTxt);
                if (isValidNumber(priority)) {
                    await this.updateDocPriorityLock(priority, blocks, cb, priorityTxt.startsWith("-") || priorityTxt.startsWith("+"));
                } else {
                    await siyuan.pushMsg(tomatoI18n.您的输入有误 + "：" + priorityTxt);
                }
            }, false, txt.slice(0, 50));
        } else {
            await this.updateDocPriorityLock(priority, blocks, cb);
        }
    }

    // update the entire doc cards
    private updateDocPriorityLock(newPriority: number, blocks: GetCardRetBlock[], cb?: Func, isDelta = false) {
        return navigator.locks.request("CardPriorityBox.updateDocPriorityLock", { ifAvailable: true }, async (lock) => {
            if (lock) {
                // await siyuan.pushMsg(tomatoI18n.设置闪卡优先级为 + `：${newPriority}`, 2000);
                const count = await this.updateDocPriority(newPriority, blocks, cb, isDelta);
                if (count > 1) {
                    await siyuan.pushMsg(tomatoI18n.已经调整了x个闪卡的优先级(count), 2000);
                }
            } else {
                await siyuan.pushMsg(tomatoI18n.正在修改优先级, 2000);
            }
        });
    }

    private async updateDocPriority(newPriority: number, blocks: GetCardRetBlock[], cb?: Func, isDelta = false) {
        const params = blocks.map(block => {
            const ial = block.ial as unknown as AttrType;
            const priority = readPriority(ial);
            if (isDelta) {
                const attrs = {} as AttrType;
                attrs["custom-card-priority"] = String(ensureValidPriority(priority + newPriority));
                return { id: ial.id, attrs };
            }

            newPriority = ensureValidPriority(newPriority);
            if (newPriority != priority) {
                const attrs = {} as AttrType;
                attrs["custom-card-priority"] = String(newPriority);
                return { id: ial.id, attrs };
            }
        }).filter(i => !!i);
        await siyuan.batchSetBlockAttrs(params);
        if (cb) {
            // ⚠️ 契约：cb 收到的是「目标值」仅在 !isDelta 成立——isDelta=true 时 newPriority
            // 是增量（±N），回调拿 delta 会算错。现行调用方（CardPriorityBar ±1 按钮）恒走
            // 绝对值路径不触发；将来若有 isDelta+cb 组合，此处须改传 ensure 后的绝对值
            cb(newPriority);
            // 过一会儿把这几块里新做法卡块的条补上。观察器那头也放行了 custom-card-priority，两头都做（为什么要两头见 ensureBarsLater）
            this.ensureBarsLater(params.map(p => p.id));
        } else {
            setTimeout(() => {
                events.protyleReload();
            }, 500);
        }
        return params.length;
    }

    /** 改完优先级过一会儿补条（收尾轮；跟观察器那头两头都做）。内核改完块属性会把属性行整个重画，条跟着没了。观察器那头现在两条来路都接：
     *  「重画属性行的同一批里 custom-card-priority 也在变」，和「条被内核重画属性行拿走」（见 onload 里的观察器）；这儿是第二道，
     *  不看属性变化，写完过一会儿直接看一眼缺不缺条。
     *  只找新做的卡块（算卡、又没有 custom-riff-decks，跟观察器那头的口径一样）、条在就不动：所以老做法的卡块、3.8 及更早等于没加这一句。
     *  等多久＝不带回调那条路重开编辑器前等的那 500 毫秒，给内核重画属性行留出时间 */
    private ensureBarsLater(blockIDs: string[]) {
        setTimeout(() => {
            // 这会儿已经卸载了（观察器断开了）就别再挂：挂上去的条点的是已经拆掉的那一代
            if (!this.observer) return;
            for (const id of blockIDs) {
                for (const el of cardBlockElsOf(id)) {
                    if (isCardBlockEl(el) && !el.hasAttribute(CUSTOM_RIFF_DECKS)) this.addBtns(el, false, true);
                }
            }
        }, 500);
    }

    async updateCards(options: ICardData) {
        if (!options?.cards?.length) return options;
        if (!this.plugin) return options;
        const OldLen = options.cards.length;
        if (OldLen <= 1) return options;

        let attrList: AttrType[];
        if (versionGreaterEqual("3.1")) {
            attrList = await siyuan.batchGetBlockAttrs(options.cards.map(card => card.blockID)).then(data => Object.values(data));
        } else {
            attrList = await Promise.all(options.cards.map(card => siyuan.getBlockAttrs(card.blockID)));
        }

        await resumeCardsDeleteAttr(attrList);

        type CARD = { card: typeof options.cards[0], p: number };
        const cardsMap = options.cards.reduce((m, c) => {
            m.set(c.blockID, { card: c, p: 0 });
            return m;
        }, new Map<string, CARD>());

        // （cardrenew □2 体检）原 reduce 的 stop Map 从未被写入、下游 skipReviewRiffCard
        // 恒空调用，属死代码已清——未到期 stop 的卡 due 被推到未来，官方队列天然不派发，
        // 无需 skip 清队；hasPiece 同为未用残留一并移除。另补 cardsMap 命中守卫（attrs
        // 返回与 cards 不一致时原代码 cardsMap.get(...).card 直接 TypeError）
        const review = new Map<string, CARD>();
        for (const attr of attrList) {
            const hit = attr?.id ? cardsMap.get(attr.id) : undefined;
            if (hit) review.set(attr.id, { card: hit.card, p: readPriority(attr) });
        }

        options.cards = [...review.values()].map((c) => c.card);
        options.cards = shuffleArray(options.cards)
        options.cards.sort((a, b) => review.get(b.blockID).p - review.get(a.blockID).p);
        debugLog("CardPriority", `updateCards: ${options.cards.length} 卡按优先级降序重排（首=${review.get(options.cards[0].blockID)?.p} 尾=${review.get(options.cards.at(-1)!.blockID)?.p}）`, "cardpri");
        // const len = options.cards.length;
        // const n = Math.floor(len * 5 / 100);
        // if (n > 0 && len > n) {
        //     const lastN = options.cards.slice(len - n);
        //     options.cards = options.cards.slice(0, len - n);
        //     for (const e of lastN) {
        //         const randPosition = Math.floor(Math.random() * (len / 3));
        //         options.cards.splice(randPosition, 0, e);
        //     }
        // }
        // beforeReview 快照已随 getRestCards 类方法退役（2026-09-07 全量取卡修复）：
        // 快照源 getRiffDueCards 受限额截断、又被官方队列（限额内）二次过滤，取卡端换成
        // 分页全量后该快照反而是漏卡源头
        return options;
    }

    public async resumeCardByIDs(blockIDs: string[], setDue = false) {
        return resumeCard(blockIDs, setDue);
    }
}

export async function resumeCard(blockIDs: string[], setDue = false) {
    if (blockIDs.length == 0) return;
    const newAttrs = {} as AttrType;
    newAttrs["custom-card-priority-stop"] = "";
    newAttrs.bookmark = "";
    await siyuan.batchSetBlockAttrs(blockIDs.map(b => {
        return { id: b, attrs: newAttrs };
    }));
    if (setDue) {
        const due = timeUtil.getYYYYMMDDHHmmss(timeUtil.nowts());
        // 改期分新旧。新机制（v2-active）下走新接口：到期就是现在（毫秒）；必须带 includePaused——恢复的就是被官方暂停、
        // 搁置的卡，默认口径查不到它们，那这些块只清标记、不改期。老接口那一趟先按块号查卡号，3.9.0 新机制下查不到，
        // 发出去的是空数组（内核当空操作），所以取消推迟在升级后只清标记不改期。
        // 这里没用 withV2、写成「先判模式再二选一」：标记在前面已经清了，新接口换卡号那一步要是抛了不能往上冒
        // （老接口出错时调用方从来不知道），得只把新路包进 try/catch；老接口那一句原样，外面不多包任何东西
        if (await isV2Active()) {
            try {
                await setDueByBlocks(blockIDs, Date.now(), { includePaused: true });
            } catch (error) {
                debugLog("CardPriority", `恢复时把到期拉回现在没成（标记已清）: ${error}`, "cardpri");
            }
        } else {
            await siyuan.batchSetRiffCardsDueTimeByBlockID(blockIDs.map((b) => {
                return {
                    id: b,
                    due,
                };
            }));
        }
    }
    if (blockIDs.length > 0) {
        setTimeout(() => {
            events.protyleReload();
        }, 500);
    }
}

/** 按钮条上「取消制卡」、确认以后的事（CardPriorityBar.svelte 的 removeCard 调它。原先写在组件里；单测环境编译不了 svelte，
 *  挪到这儿才测得到，做的事没变）。撤卡分新旧。老接口 removeRiffCards 收的是块号，只认旧卡包里的卡：思源 3.9.0 新机制（v2-active）
 *  下制的卡（块上只有 data-flashcard-source）它撤不掉还回成功，所以新机制下走适配层的 unmakeByBlocks（按块号查卡号再撤，
 *  撤成了顺手把页面标记改掉，条由 CardPriorityBox 的观察器摘）；块上本来就没卡（官方界面在别处移过了、页面标记还留着）时它
 *  什么都不做，这儿把残留的标记也清掉。老接口原样。
 *  回 true＝撤卡这一步做完了，调用处把条摘掉（老接口出错也照旧算做完——它的封装把内核错误吞成 null，升级前就是摘条）；
 *  回 false＝新路上出错，或者没有块号：记日志、提示一句现成的「请求失败」，页面标记没动、条也留着（卡多半还在，摘了条就没处再点）。
 *  只把新路那几句包进 try/catch：出错不往上冒，老接口那一句外面不多包任何东西 */
export async function unmakeCardFromBar(blockID: string): Promise<boolean> {
    // 没有块号什么都不发（/api/riff/removeRiffCards 收到空的是全删旧卡包的卡）
    if (!blockID) return false;
    let done = true;
    await withV2(async () => {
        try {
            const { removed } = await unmakeByBlocks([blockID]);
            // 撤成了的话 unmakeByBlocks 已经把这一块的页面标记重画过；只有「块上本来就没卡、标记还留着」它在里头直接回了，
            // 要在这儿把残留的标记清掉（收尾轮只读核对：原先这儿每回都再画一遍，同一块多发一次空属性重画）
            if (!removed.length) syncCardMark([blockID], false);
        } catch (error) {
            debugLog("CardPriority", `取消制卡没成，页面标记和条都没动: ${error}`, "cardpri");
            await siyuan.pushMsg(tomatoI18n.请求失败);
            done = false;
            return;
        }
    }, async () => {
        await siyuan.removeRiffCards([blockID]);
    });
    return done;
}

function resumeCardsDeleteAttr(attrList: AttrType[]) {
    const now = timeUtil.dateFormat();
    const ids = attrList.filter(attrList => {
        const date = attrList["custom-card-priority-stop"];
        if (date && now >= date) {
            delete attrList["custom-card-priority-stop"];
            return true;
        }
        return false;
    })
        .map(attrList => attrList.id).filter(i => !!i);
    return resumeCard(ids);
}

function readPriority(ial: AttrType) {
    if (!ial) return 50;
    let priority = Number(ial["custom-card-priority"]);
    if (!isValidNumber(priority)) {
        priority = 50;
    }
    return priority;
}

function ensureValidPriority(priority: number) {
    if (priority > 100) priority = 100;
    if (priority < 0) priority = 0;
    return priority;
}

export const cardPriorityBox = new CardPriorityBox();
