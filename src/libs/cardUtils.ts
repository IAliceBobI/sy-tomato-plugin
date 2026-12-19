import { sleep } from "stonev5-utils";
import { tomatoI18n } from "../tomatoI18n";
import { events } from "./Events";
import { BUILTIN_DECK_ID, CUSTOM_RIFF_DECKS } from "./gconst";
import { debugLog } from "./logUtils";
import { deleteBlock, getAttribute, isValidNumber, siyuan, timeUtil } from "./utils";
import { withV2 } from "./flashMode";
import {
    THREE_SWITCHES_ON, addCards, dedupeByBlock, queryCardsByDoc, queryDueCards, removeCards,
    setDueByBlocksSpread, toLegacyCards, unmakeByBlocks, ymdHmsToMs,
} from "./flashApi";
import { markMissingCardMark, syncCardMark } from "./flashCardMarkDom";
import {
    activeReviewSurface, currentCardBlockID, dueCardsInSurfaceScope, isReviewSurfaceEditing, readSurfaceScope,
    type ReviewSurface,
} from "./reviewSurface";

export async function removeDocCards(docID: string) {
    if (!docID) return;
    // 思源 3.9.0 新机制（v2-active）下走新接口：这篇文档里的卡（带三开关，暂停、搁置中的也撤）按卡号撤掉，撤完改页面标记。
    // 别的模式走老路，原样。新路抛错原样往外抛：抛错时卡没撤、页面标记也没动（标记是撤完才改的）
    await withV2(async () => {
        const cs = await queryCardsByDoc(docID, { ...THREE_SWITCHES_ON });
        if (!cs.length) return;
        await removeCards(cs.map(c => c.cardID));
        syncCardMark(cs.map(c => c.blockID), false);
    }, async () => {
        const ids = (await siyuan.sql(`select block_id as id from attributes 
        where name="${CUSTOM_RIFF_DECKS}"
        and root_id="${docID}"
        limit 30000
    `)).map(row => row.id);
        await siyuan.removeRiffCards(ids);
    });
}

// issue #83：⇧F8 一键把当前文档内全部超级块制成闪卡（查缺补漏——已带 custom-riff-decks
// 的跳过）。超级块在 blocks 表 type='s'（内核 treenode/node.go NodeSuperBlock，issue 原文
// 'h' 为笔误——'h' 是标题块）；嵌套超级块每块一行天然全量，limit 30000 同 listUtils 口径
export async function addDocSuperCards(docID: string) {
    if (!docID) return;
    const all = (await siyuan.sql(`select id from blocks where type='s' and root_id="${docID}" limit 30000`)).map(row => row.id);
    // 已制卡集合：新机制下问新接口（带三开关，不含已删的卡——被摘过的块加得回去），别的模式照旧查属性
    const carded = await withV2(
        () => queryCardsByDoc(docID, { ...THREE_SWITCHES_ON }).then(cs => new Set(cs.map(c => c.blockID))),
        async () => new Set((await siyuan.sql(`select block_id as id from attributes
        where name="${CUSTOM_RIFF_DECKS}"
        and root_id="${docID}"
        limit 30000
    `)).map(row => row.id)),
    );
    const toAdd = all.filter(id => !carded.has(id));
    // 已经是卡的块里页面上还没卡源标记的顺手补上（番茄或老接口制的卡，金条和角标要重开文档才出；思源 3.9.0）。
    // 跳过的那几个也在内：它自己判模式，3.8 上什么都不做
    markMissingCardMark([...carded]);
    if (all.length == 0) {
        await siyuan.pushMsg(tomatoI18n.当前文档没有可制卡的超级块);
        return;
    }
    // 全部已制卡（如连按两下幂等复查）仍走「新增 0/跳过 M」——与空文档区分，跳过数可见
    if (toAdd.length == 0) {
        await siyuan.pushMsg(tomatoI18n.新增x张闪卡跳过x张(0, all.length));
        return;
    }
    // 两边都回「真做成卡的块数」。老路那半算出来的两个数和原来一字不差；新路上没做成的块（空白块被内核跳过、
    // 入集失败撤回了的）算进「跳过」里，不另弹提示，记一条日志写上块号和原因
    const made = await withV2(
        () => addCards(toAdd).then(r => {
            if (r.failed.length) {
                debugLog("CardBox", `addDocSuperCards：${r.failed.length} 个块没做成卡（${r.reason ?? "原因不明"}）：${r.failed.join(",")}`, "cardbox");
            }
            return r.added.length;
        }),
        () => siyuan.addRiffCards(toAdd).then(() => toAdd.length),
    );
    await siyuan.pushMsg(tomatoI18n.新增x张闪卡跳过x张(made, all.length - made));
}

// □7 推迟时长显示单位阶梯化（spreaddelay 战役，2026-09-07 拍板）：大值小时读感差
// （2900 小时），贪心升档为高档单位。unit 与 tomatoI18n 单位词键同名，i18n 层直查。
export type DurationUnit = "分钟" | "小时" | "天" | "月" | "年";

// 月按 30 天、年按 365 天简化算；「能有高的单位就用高的」= 从高到低取第一个换算值 ≥1 的档
export function ladderDuration(hours: number): { value: string, unit: DurationUnit } {
    if (!isFinite(hours) || hours <= 0) return { value: "0", unit: "分钟" };
    const units: [DurationUnit, number][] = [
        ["年", 365 * 24],
        ["月", 30 * 24],
        ["天", 24],
        ["小时", 1],
        ["分钟", 1 / 60],
    ];
    for (const [unit, per] of units) {
        const v = hours / per;
        if (v >= 1) {
            // 一位小数四舍五入去尾零（4.03 月→4、100h→4.2 天）
            return { value: String(Math.round(v * 10) / 10), unit };
        }
    }
    return { value: "0", unit: "分钟" };
}

// 本地化时长串（「4 月」/"4 months"）：单位词走 tomatoI18n 同名键；CJK 语系无空格拼接
export function durationText(hours: number): string {
    const { value, unit } = ladderDuration(hours);
    const lang = tomatoI18n.lang;
    return lang === "zh_CN" || lang === "zh_CHT" || lang === "ja_JP"
        ? `${value}${tomatoI18n[unit]}`
        : `${value} ${tomatoI18n[unit]}`;
}

export async function doStopCards(days: string, blocks: GetCardRetBlock[], spread = false) {
    // if (spread) { // 通过代码使用的同学可以不用VIP
    //     if (!lastVerifyResult()) {
    //         await siyuan.pushMsg(tomatoI18n.此功能需要激活VIP)
    //     }
    // }
    if (!(blocks && blocks.length)) return;
    const numDays = Number(days);
    if (isValidNumber(numDays)) {
        function spreadByDays(idx: number) {
            return (idx + 1) * (numDays / blocks.length)
        }
        try {
            await siyuan.pushMsg(tomatoI18n.开始执行)
            await siyuan.batchSetBlockAttrs(blocks.map((b, idx) => {
                const newAttrs = {} as AttrType;
                if (numDays <= 0) {
                    newAttrs["custom-card-priority-stop"] = "";
                    // 书签已退役（2026-09-07 拍板）不再写入，恢复仍清 bookmark 兜底：
                    // 多端同步下旧版插件推迟的卡会把书签同步回来，恢复时顺手自愈
                    newAttrs.bookmark = "";
                } else {
                    let datetimeStr: string;
                    if (spread) {
                        datetimeStr = timeUtil.dateFormat(timeUtil.now(spreadByDays(idx) * 24 * 60 * 60));
                    } else {
                        datetimeStr = timeUtil.dateFormat(timeUtil.now(numDays * 24 * 60 * 60));
                    }
                    newAttrs["custom-card-priority-stop"] = datetimeStr;
                }
                newAttrs["custom-card-priority-id"] = b.ial.id;
                return { id: b.ial.id, attrs: newAttrs };
            }));

            // 改期这一刀分新旧：新机制下走新接口，到期时间就是下面算出来的那个（分散推迟按 idx，否则按 numDays），
            // 算完成毫秒再发；老代码手里是 14 位时间串，先经 ymdHmsToMs 换算。带 includePaused：对齐升级前，
            // 老的改期接口不管卡暂没暂停都改
            await withV2(
                () => setDueByBlocksSpread(blocks.map((b, idx) => {
                    let due: string;
                    if (spread) {
                        due = timeUtil.getYYYYMMDDHHmmss(timeUtil.nowts(spreadByDays(idx) * 24 * 60 * 60));
                    } else {
                        due = timeUtil.getYYYYMMDDHHmmss(timeUtil.nowts(numDays * 24 * 60 * 60));
                    }
                    return { blockID: b.ial.id, dueMs: ymdHmsToMs(due) };
                }), { includePaused: true }),
                () => siyuan.batchSetRiffCardsDueTimeByBlockID(blocks.map((b, idx) => {
                    let due: string;
                    if (spread) {
                        due = timeUtil.getYYYYMMDDHHmmss(timeUtil.nowts(spreadByDays(idx) * 24 * 60 * 60));
                    } else {
                        due = timeUtil.getYYYYMMDDHHmmss(timeUtil.nowts(numDays * 24 * 60 * 60));
                    }
                    return {
                        id: b.ial.id,
                        due,
                    };
                })),
            );

            setTimeout(() => {
                events.protyleReload();
            }, 500);
            await siyuan.pushMsg(tomatoI18n.推迟x个闪卡y时长(blocks.length, durationText(numDays * 24)));
        } catch (err) {
            // 大批量两步（写块属性/批量改期）中途断网或超时会停在半完成态（标记写了 due
            // 没改，或反之）——恢复链路按块属性扫可自愈；此处告知用户+Loki 打点留痕，
            // 再上抛给调用方（命令通道有自己的兜底语境）
            debugLog("CardBox", `doStopCards 失败（可能半完成）: ${err}`, "cardbox");
            await siyuan.pushMsg(tomatoI18n.推迟闪卡失败请重试);
            throw err;
        }
    }
}

export function showCardAnswer() {
    // 思源 3.9.0 新复习界面先找它的「显示答案」钮，找不到再找老的（3.8 的页面上新选择器选不到，走的就是原来那条）
    // 钮先从用户正看着的那个复习面里找：页面上一藏一露两个面时（后台页签 + 浮窗），全页取第一个拿到的是藏着的那个，
    // 点了是后台那个会话翻了面。有露着的面就只认它（它翻过面了就是不点，退回全页找又会点到藏着的）；没有露着的面才全页找
    const surface = activeReviewSurface();
    // 卡面里开着内嵌编辑器：显示答案钮在卡面里，被内核设成 inert，点了不翻面。回 false、不点，也不退回全页去点别的面里的；
    // 退出编辑、翻页交给紧跟在后面的 pressSkip（渐进那几条链是 showCardAnswer(); pressSkip() 连着调的）
    if (surface && isReviewSurfaceEditing(surface)) return false;
    const btnV2 = (surface
        ? surface.session.querySelector('[data-flashcard-action="reveal"]:not(.fn__none) button[data-type="show"]')
        : document.body.querySelector('[data-flashcard-action="reveal"]:not(.fn__none) button[data-type="show"]')) as HTMLButtonElement;
    if (btnV2) {
        btnV2.click();
        return true;
    }
    const btnSpace = document.body.querySelector('div.card__action:not(.fn__none) > button[data-type="-1"]') as HTMLButtonElement;
    if (btnSpace) {
        btnSpace.click();
        return true;
    }
    return false;
}

// 思源 3.9.0 新复习界面上「跳过」项的位置：不在复习面里，在全局那个常驻的菜单容器（#commonMenu）里，点排期钮后同步出现
const SKIP_ITEM_SELECTOR = 'button.b3-menu__item[data-id="flashcardV2Skip"]';
const SKIP_RETRY_STEP = 15;
const SKIP_RETRY_TIMEOUT = 1000;

// 露着的菜单里的「跳过」项；菜单关着（容器带 fn__none）或没有就回 null
function openSkipItem(): HTMLElement | null {
    const item = document.querySelector<HTMLElement>(SKIP_ITEM_SELECTOR);
    if (!item || item.closest(".b3-menu")?.classList.contains("fn__none")) return null;
    return item;
}

// 思源 3.9.0 新复习界面上「退出内嵌编辑」的钮（app/src/card/flashcardV2InlineEditor.ts:86；模板 flashcardV2Session.ts:1011，
// 文案 languages.continueReview1「继续复习」）。内核自己的退出编辑快捷键点的也是它（boot/globalEvent/commonHotkey.ts:219 附近、keydown.ts:1599）
const RESUME_REVIEW_SEL = '[data-flashcard-inline-actions] button[data-type="resume-review"]';
const EDIT_LEAVE_STEP = 15;
const EDIT_LEAVE_TIMEOUT = 2000;

/** 卡面里开着内嵌编辑器时，先点「继续复习」把编辑收掉，等会话根上的 editing 类去掉再往下走。
 *  为什么要有它：编辑态下内核把面头设成 inert，排期钮点不动，以前 pressSkipV2 重试 1 秒回 false；调用处不看返回值照样
 *  撤卡、删块——⌥F9 卡撤了、面还停在这张卡上、编辑器还开着，⌘⇧9 更危险：块删了、编辑器还开着，接着打字字会打进同一篇
 *  文档的另一个块里（对表第 41、68 行）。
 *  怎么等：点一下钮以后内核先保存（挂了附件要等上传），保存成了才去掉 editing 类并恢复复习；保存失败它自己弹提示、把钮恢复
 *  可点、面留在编辑态（flashcardV2InlineEditor.ts:122-159）。所以这里只点一下，然后每 15 毫秒看一次 editing 类在不在，
 *  最多等 2000 毫秒——不重点：保存失败时每点一下内核弹一回提示。
 *  回 false = 面里没有这个钮、等满 2000 毫秒还在编辑态（保存慢、保存失败）、等的时候面从页面上没了 */
async function leaveInlineEditing(surface: ReviewSurface): Promise<boolean> {
    const btn = surface.session.querySelector<HTMLButtonElement>(RESUME_REVIEW_SEL);
    if (!btn) return false;
    btn.click();
    const deadline = Date.now() + EDIT_LEAVE_TIMEOUT;
    while (isReviewSurfaceEditing(surface)) {
        const remaining = deadline - Date.now();
        if (remaining <= 0) return false;
        await sleep(Math.min(EDIT_LEAVE_STEP, remaining));
        if (!surface.session.isConnected) return false;
    }
    return true;
}

// 思源 3.9.0 新复习界面上的跳过。回 true = 跳过请求已经发出去（翻页在二三十毫秒之后，回 true 不代表翻完了）；
// 回 false = 这个面在收尾上、卡面开着内嵌编辑器可退不出去、面里没有排期钮、或者重试到超时一直拿不到跳过项。哪种都不走老代码（调用处见 pressSkip）
async function pressSkipV2(surface: ReviewSurface): Promise<boolean> {
    // 收尾面上点排期钮不出菜单、不发请求
    if (surface.complete) return false;
    // 卡面里开着内嵌编辑器：先退出编辑，面头才点得动。退不出去就回 false，不让调用处往下撤卡、删块
    if (isReviewSurfaceEditing(surface) && !(await leaveInlineEditing(surface))) return false;
    // 排期钮只从这个面里取：页面上一藏一露两个面时，全页取第一个拿到的是藏着的那个，点了跳的是藏着的会话里的卡。
    // 不先翻面：挖空卡没显示答案也能跳
    const scheduleBtn = surface.session.querySelector('button[data-type="schedule"]') as HTMLButtonElement | null;
    // 面里没有排期钮（这种卡型不给排期）：直接回 false，什么都不点。不能让调用处退回老代码——
    // 老代码在新界面上会先点「显示答案」钮把卡翻一面、白等 300 毫秒，最后也找不到老界面的跳过钮：卡被翻了、还没跳过
    if (!scheduleBtn) return false;
    // 点一下排期钮、马上找跳过项。排期钮是开关：菜单本来就开着时点一下是关，所以拿不到再点一次再查
    const pressSchedule = () => {
        scheduleBtn.click();
        return openSkipItem();
    };
    let item = pressSchedule() ?? pressSchedule();
    // 评分后、上一次跳过后排期钮有一小段空窗（钮没禁用、点了也不理，实测二十几毫秒）：隔 15 毫秒重点一次，最多等到 1000 毫秒。
    // 重点不会连跳两张：上一回点出去就已经回 true 了，走不到这里
    const deadline = Date.now() + SKIP_RETRY_TIMEOUT;
    while (!item) {
        const remaining = deadline - Date.now();
        if (remaining <= 0) return false;
        await sleep(Math.min(SKIP_RETRY_STEP, remaining));
        item = pressSchedule();
    }
    // 对按钮本体点，别按坐标点：项右边那颗提示图标会拦下点击，只弹提示不跳过
    item.click();
    return true;
}

export async function pressSkip() {
    // 页面上有思源 3.9.0 的新复习界面就走新路（看 DOM 不看模式），直接回新路的 true 或 false，不落到下面的老代码——
    // 老代码在新界面上会先把卡翻一面、白等 300 毫秒。页面上是老界面（面为空）照旧走最下面这段原代码
    const surface = activeReviewSurface();
    if (surface) return pressSkipV2(surface);
    if (showCardAnswer()) await sleep(300);
    // 官方复习界面按窗口宽度渲染两套 .card__action 布局（隐藏套里同样有 -3 跳过钮）——
    // 文档序盲取第一个会拿到隐藏钮，click 无效（cardrenew □4 e2e 实锤：count 不动）。
    // 可见候选优先，全隐兜底原值（无复习界面时维持原语义）
    const btnSkip = ([...document.body.querySelectorAll('button[data-type="-3"]')] as HTMLButtonElement[])
        .find(b => b.offsetParent !== null)
        ?? document.body.querySelector('button[data-type="-3"]') as HTMLButtonElement;
    if (btnSkip) {
        btnSkip.click();
        return true;
    }
    return false;
}

export type SkipBeforeRemove = "skipped" | "legacy" | "blocked";

/** 删东西之前先把思源 3.9.0 新复习界面上正看着的那个面翻过去——渐进的四条删片链（片尾卡上的「删除并退出／换书／返回／下一片」）
 *  和下面的 skipThenRemoveCards 同一个规矩。为什么：编辑态下面头被内核设成 inert，pressSkip 会先点「继续复习」让内核保存卡面；
 *  以前渐进那几条链是先删文档、最后才翻页，保存落在文档已经删了以后（会怎样没人验过）。所以有新界面的面时先翻页，翻过去了再删。
 *  回 "skipped"：跳过请求已经发出去了（翻页在二三十毫秒之后，调用处等一下再删，后面别再翻页）；
 *  回 "legacy"：页面上没有新界面的面（3.8 及更早的老界面，或者根本不在复习）——什么都不点，调用处照原来的顺序；
 *  回 "blocked"：翻不过去（卡面开着内嵌编辑器退不出去、收尾面、面里没有排期钮、重试超时）——别删。还在编辑态才在这儿提示
 *  「先点继续复习退出编辑再删」；别的缘故跳不过不乱指路，调用处自己记日志 */
export async function skipBeforeRemove(): Promise<SkipBeforeRemove> {
    const surface = activeReviewSurface();
    if (!surface) return "legacy";
    if (await pressSkip()) return "skipped";
    if (isReviewSurfaceEditing(surface)) await siyuan.pushMsg(tomatoI18n.先点继续复习退出编辑再删);
    return "blocked";
}

// 复习界面删卡统一通道：必须先跳过翻页再删卡删块——内核 2026-08-14 起（f2800e2da）
// 校验块存在性，先删块会让后续 removeRiffCards/skipReviewRiffCard 报「不存在符合条件的内容块」。
// skip 后需等官方 skipReviewRiffCard 落地再删卡，避免两请求竞态撞同一校验。
// 回 true = 撤卡（和删块）做完了；回 false = 新复习界面上跳不过，卡没撤、块没删（见下面第一段）。3.8 老界面上不看 pressSkip
// 的返回值、照旧往下做：老界面上它回 false 只表示没找到跳过钮，升级前也是这样
export async function skipThenRemoveCards(blockID: string, delBlock = false) {
    // 新复习界面上跳不过（卡面开着内嵌编辑器退不出去、拿不到跳过项）就不往下撤卡、删块：面还停在这张卡上，撤了卡面留着，
    // 删了块编辑器还开着、接着打的字会落进同一篇文档别的块里（对表第 41 行 ⌥F9、⌘⇧9）。面为空是 3.8 老界面，照旧
    const pre = await skipBeforeRemove();
    if (pre === "blocked") {
        debugLog("CardBox", `跳不过当前卡，没撤卡、没删块: ${blockID}`, "cardbox");
        return false;
    }
    // 3.8 老界面：照旧先点翻面钮、跳过钮（pressSkip 回 false 只表示没找到跳过钮）
    if (pre === "legacy") await pressSkip();
    await sleep(400);
    // 撤卡这一步分新旧，顺序不变。新路上撤卡抛错不能接着删块（块删了卡源就成了孤儿），也不能让调用处那句
    // 「取消制卡」照出：提示一句现成的「请求失败」，把错原样上抛
    await withV2(async () => {
        try {
            await unmakeByBlocks([blockID]);
        } catch (err) {
            debugLog("CardBox", `撤卡失败，内容块没删: ${err}`, "cardbox");
            await siyuan.pushMsg(tomatoI18n.请求失败);
            throw err;
        }
    }, () => siyuan.removeRiffCards([blockID]));
    if (delBlock) {
        await deleteBlock(blockID);
    }
    return true;
}

export async function getRestCards() {
    // 全量取卡（2026-09-07 健壮性修复）：原通道 getRiffDueCards 的 cards 受每日新卡/复习
    // 上限过滤（内核 getDeckDueCards 限额），积压>限额时「分散推迟」只推限额子集=静默
    // 漏卡（推不完的第二天照常冒出，toast 数量看起来还正常）。改走 getRiffCardsAll 分页
    // 全量 + 到期过滤，显式限定 builtin deck（官方复习队列语义；deckID 空串=全部卡
    // 含自建卡包，范围过大）。
    // 到期判定必须逐块取当下时刻：New 态未调度卡（reps=0）的 due 是内核响应时动态
    // 生成的 now 而非静态存储值（e2e 实锤：同一卡两次响应 due 微秒互异），若在请求前
    // 取一次 now 比较，动态 due 恒晚于它=新卡恒漏（判定串 18F 零收卡）；判定发生在
    // await 响应之后，逐块取时刻则动态 due≤判定时刻恒成立。已评分卡 due 必在未来
    // （FSRS 间隔）、已改期卡为静态值，均天然不受影响，无需快照比 state。
    // 一块多卡按块去重（同块多张卡由 batchSetRiffCardsDueTimeByBlockID 展开为同 due）
    // 思源 3.9.0 新机制（v2-active）下改问新接口：到期卡（默认口径，也不含标了「稍后编辑」的）同样按块去重，
    // 再换回老形状给 doStopCards 读 ial.id；老界面那条路原样包在下面
    return withV2(() => queryDueCards().then(dedupeByBlock).then(cs => toLegacyCards(cs)), async () => {
        const all = await siyuan.getRiffCardsAllFlat(undefined, BUILTIN_DECK_ID);
        const byBlock = new Map<string, GetCardRetBlock>();
        for (const b of all) {
            if (b.riffCard && new Date(b.riffCard.due) <= new Date()) byBlock.set(b.id, b);
        }
        const ret = [...byBlock.values()].map(b => {
            return { ial: { id: b.id } } as unknown as GetCardRetBlock;
        });
        debugLog("CardBox", `getRestCards: 全量 ${all.length} 张、到期去重 ${ret.length} 块`, "cardbox");
        return ret;
    });
}

export async function getIDFromCard() {
    const blockInDocCard = document.querySelector(`div.card__main div[data-doc-type="NodeDocument"][custom-riff-decks] > div[data-node-id]`);
    const subBlockID = getAttribute(blockInDocCard as any, "data-node-id");
    let cardID = await siyuan.getDocIDByBlockID(subBlockID);

    if (!cardID) {
        const card = document.querySelector(`div.card__main div[data-node-id][custom-riff-decks]`);
        cardID = getAttribute(card as any, "data-node-id");
    }
    // 老选择器落空：页面上是思源 3.9.0 的新复习界面，看露着的那个复习面上当前那张卡。3.8 的页面上这一步
    // 立刻回空（没有新界面的元素），返回值跟改之前一样
    if (!cardID) {
        const v2ID = await currentCardBlockID();
        if (v2ID) cardID = v2ID;
    }
    return cardID;
}

// ── 复习界面推迟作用域（cardpostpone 战役，2026-09-16 群反馈 650189）──
// 老病：复习界面「推迟闪卡」（⌘F9/⌘⇧8）无条件走 getRestCards()=全库 builtin 到期卡，
// 文档闪卡复习里一按=全库遭殃。修法=交集：作用域内全量卡（树/笔记本分页全量）∩ 到期卡集。
// 作用域权威源=复习界面筛选钮 DOM（[data-type="filter"] 的 data-cardtype/data-id）——
// 用户中途切筛选只改这两个属性（内核 fetchNewRound 同款读法），tab.model.data 停留在
// 初始打开值跟不上切换；tab.model 通道弃用。

// id 形态防御：官方筛选菜单「文件树」选文档时 data-id 被写成文档名（getDisplayName
// 产物，思源 openCard.ts movePathTo 分支），而内核 getTreeRiffCards/getNotebookRiffCards
// 对 id 有 ValidateFlashcardBlockIDs 硬校验，非 id 形态必 code=-1——先本地拦截，非法
// 直接兜底全库（老语义），宁全勿炸
const SCOPE_ID_FORM = /^\d{14}(-[\w-]+)?$/;

export function getReviewFilterScope(): { cardType: string, id: string } | null {
    // 多复习页签并存时取可见者（单页签常态与 querySelector 首个一致）
    const filters = [...document.querySelectorAll('[data-type="filter"][data-cardtype]')] as HTMLElement[];
    const el = filters.find(f => f.offsetParent !== null) ?? filters[0];
    if (!el) return null;
    return { cardType: el.getAttribute("data-cardtype") || "", id: el.getAttribute("data-id") || "" };
}

// 复习界面到期卡·按当前筛选作用域取：doc=文档树卡∩到期、notebook=笔记本卡∩到期、
// all（含卡包）/拿不到合法作用域/作用域取卡失败=全库到期（老语义兜底）。不做每日限额
// （作用域内全量到期推走，符合「清掉这批复习」预期；getRestCards 全量化本身即
// 2026-09-07 为绕限额漏卡修的）
// 思源 3.9.0 起：页面上是新复习界面时回 null = 读不到范围（面上还没记到会话号——跟踪器在 window 上，只重载插件不丢，所以平时碰不到），
// 或者读范围、取卡出了错。这两种都不推迟，提示已经发过了，调用处拿到 null 就返回，别退成全库
// （读不到范围还退成全库，就是全库到期的卡全被改期）
export async function getDueCardsInReviewScope(): Promise<GetCardRetBlock[] | null> {
    // 页面上有思源 3.9.0 的新复习界面：只推迟这个面的范围里到期的卡。读范围、取卡要发新接口，所以包在 withV2 的新路里；
    // 模式不是 v2-active（新界面开不出来，这里照样防着）走老语义的全库到期卡。页面上是老界面（surface 为空）走最下面那段原逻辑
    const surface = activeReviewSurface();
    if (surface) {
        return withV2(async () => {
            try {
                const scope = await readSurfaceScope(surface);
                if (scope.kind === "unknown") {
                    await siyuan.pushMsg(tomatoI18n.先翻一张卡再试);
                    return null;
                }
                // 范围只读一次：读到的直接交给取卡那一步（它要再读一遍，插件刚重载、事件正好插在中间时两次读到的可能不一样）
                return toLegacyCards(await dueCardsInSurfaceScope(surface, scope));
            } catch (err) {
                // 读范围、取卡出错：既不退回全库，也不静默
                debugLog("CardBox", `复习作用域取卡失败，这次不推迟: ${err}`, "cardbox");
                await siyuan.pushMsg(tomatoI18n.推迟闪卡失败请重试);
                return null;
            }
        }, () => getRestCards());
    }
    const scope = getReviewFilterScope();
    if (scope && SCOPE_ID_FORM.test(scope.id)
        && (scope.cardType === "doc" || scope.cardType === "notebook")) {
        try {
            const scoped = scope.cardType === "doc"
                ? await siyuan.getTreeRiffCardsAll(scope.id)
                : await siyuan.getNotebookRiffCardsAll(scope.id);
            const rest = await getRestCards();
            const ids = new Set(scoped.map(c => c.ial?.id || c.id));
            const hit = rest.filter(b => ids.has(b.ial.id));
            debugLog("CardBox", `复习作用域交集：作用域卡 ${scoped.length}、全库到期 ${rest.length}、交集 ${hit.length}`, "cardbox");
            return hit;
        } catch (err) {
            debugLog("CardBox", `复习作用域取卡失败退全库: ${err}`, "cardbox");
        }
    }
    return getRestCards();
}

