// □1（3.8.3 升级战役）批注 AI 讨论区落盘自定义块——anno-chat 渲染器。
// 注册面（exp/apirenew-report.md 硬事实）：plugin.customBlockRenders["anno-chat"] =
// { render({element, content, setContent}) => dispose? }；element=DIV.custom-block__content
// （块 id 在宿主 [data-node-id]，内核对 content 元素已做 30 类编辑器事件隔离，卡内按钮不扰编辑器）；
// 事务/切页签 dispose→render 成对；旧内核（<3.8.3）无此注册面 → renderFallback <pre> 显围栏原文。
// 卡形态（设计拍板）：头行（标题+meta+制卡钮）+ 笔记层（记录员 markdown 简渲染，无 Pro 档缺省）
// + 讨论层（默认折叠，点击展开完整讨论）；制卡钮=加卡成功后按钮退场（3.8 及更早挂内建卡包，官方竖线标记自动出现；
// 3.9 新机制走接口加卡，页面标记和角标由 setupMakeCard 自己补）。
// 思源 3.9.0 的新复习界面不跑官方的自绘块渲染：注册时顺手装卡面通道（libs/cardFaceRender），由它来调同一个 render。
// 判「这块是不是卡」（setupMakeCard）在 withV2 两边各走各的：新机制下只问接口、不读块属性——加卡后块属性里没有
// custom-riff-decks 了，读属性的话正在复习的这张卡上还会出「制成闪卡」钮；3.8 及更早还是升级前读 custom-riff-decks 的原代码。
import type { EventBus } from "siyuan";
import { getTomatoPluginInstance, siyuan } from "./libs/utils";
import { debugLog } from "./libs/logUtils";
import { tomatoI18n } from "./tomatoI18n";
import { agentIconSymbolID } from "./agentIcon";
import { ANNO_CHAT_BLOCK_TYPE, parseAnnoChatContent, renderNoteLines, type AnnoChatBlockMsg } from "./libs/annoChatBlock";
import { excerptText, inlineHtml } from "./libs/annoKramdown";
import { cardHostName } from "./libs/cardNav";
import { fillSourceRow } from "./libs/sourceQuery";
import { installCardFaceRenderer } from "./libs/cardFaceRender";
import { addCards } from "./libs/flashApi";
import { withV2 } from "./libs/flashMode";
import { isCardBlock, syncCardMark } from "./libs/flashCardMark";
import { watchReviewBox } from "./libs/reviewSurface";

/** 最小注册面接口（siyuan 1.2.5 类型声明无 customBlockRenders，结构化窄化避免 as any 满天飞） */
export interface CustomBlockPlugin {
    customBlockRenders?: Record<string, unknown>;
    /** 插件的事件总线：卡面通道的订阅挂在它上面，随总线销毁失效 */
    eventBus: EventBus;
}

/** 特性检测：3.8.3+ 且渲染器已注册（旧内核=按钮隐藏防「沉淀黑洞」，AnnoChat 沉淀入口显隐判据） */
export function supportsAnnoChatBlock(): boolean {
    try {
        const renders = (getTomatoPluginInstance() as CustomBlockPlugin | null)?.customBlockRenders;
        return !!renders && typeof renders[ANNO_CHAT_BLOCK_TYPE] === "object";
    } catch {
        return false;
    }
}

export function registerAnnoChatRender(plugin: CustomBlockPlugin): void {
    if (!plugin.customBlockRenders) return; // <3.8.3：不注册，官方 fallback 兜底
    plugin.customBlockRenders[ANNO_CHAT_BLOCK_TYPE] = {
        // render 返回的函数，内核在块被重画、拿掉时调（app/src/plugin/customBlockRender.ts:88-99、:224-230）：制卡钮在上面
        // 订着「这块的卡变了」，跟着一起断开
        render: ({ element, content }: { element: HTMLElement; content: string }) => renderCard(element, content),
    };
    // 传整张表：三个渲染器（anno-chat、reading-point、anno-note）谁先注册谁装，同一条总线只装一次，返回值不用接
    installCardFaceRenderer(plugin.eventBus, plugin.customBlockRenders);
}

/** 宿主块 id：content 元素自身不带，上爬最近 [data-node-id]（探针同款判法） */
function blockIdOf(element: HTMLElement): string {
    return element.closest("[data-node-id]")?.getAttribute("data-node-id") ?? "";
}

/** 摘录现查回填：宿主块 kramdown 经 excerptText（剥全部块 IAL+批注锚点链接，代码围栏
 *  保护——纯函数层 annoKramdown.ts）；查空/孤儿/渲染宿主已换=静默保持 hidden；
 * 回填后的下一帧调一次 afterFill（折叠溢出检测要挂载后测，rp excerpt 同款） */
async function fillExcerpt(body: HTMLElement, hostID: string, afterFill: () => void): Promise<void> {
    let text = "";
    try {
        const kd = (await siyuan.getBlockKramdown(hostID) as { kramdown?: string })?.kramdown ?? "";
        text = excerptText(kd);
    } catch { /* 取数失败=摘录缺席，卡面其余照常 */ }
    // ZWSP 空段判空（String.trim 剥不掉 \u200b，空块会渲染「看似空白的摘录框」）
    if (!text.replace(/[\s\u200b]/g, "") || !body.isConnected) return;
    body.textContent = text;
    body.hidden = false;
    requestAnimationFrame(afterFill);
}

function renderCard(element: HTMLElement, content: string): () => void {
    const data = parseAnnoChatContent(content);
    if (!data) {
        const tip = document.createElement("div");
        tip.className = "tomato-annochat-card__broken";
        tip.textContent = tomatoI18n.讨论内容无法解析;
        element.append(tip);
        return () => {};
    }
    // 渲染宿主被重画、拿掉时要收的东西：render 把「全部收掉」交给内核，内核到时候调
    const cleanup: Array<() => void> = [];
    const card = document.createElement("div");
    card.className = "tomato-annochat-card";
    // 摘录盒和它的量法：复习宿主才有；卡面挂到页面上以后拿它们去盯盒子大小（见函数末尾）
    let excerptBox: HTMLElement | null = null;
    let remeasure: (() => void) | null = null;

    // ---- 头行：图标+标题+meta（N 条消息）+ 制卡钮（已挂卡不显）----
    // svg 图标一律 innerHTML 注入：DOM API setAttribute("xlink:href") 建字面冒号名属性
    // （非 xlink 命名空间），<use> 解析不到=图标占位不画（rpcard □1 vision 实锤同病顺修）
    const head = document.createElement("div");
    head.className = "tomato-annochat-card__head";
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.innerHTML = `<use xlink:href="#${agentIconSymbolID()}"></use>`;
    const title = document.createElement("span");
    title.className = "tomato-annochat-card__title";
    title.textContent = tomatoI18n.讨论沉淀;
    const meta = document.createElement("span");
    meta.className = "tomato-annochat-card__meta";
    meta.textContent = tomatoI18n.条消息.replace("{n}", String(data.msgs.length));
    const mkBtn = document.createElement("button");
    mkBtn.className = "tomato-annochat-card__mk";
    mkBtn.setAttribute("aria-label", tomatoI18n.制成闪卡);
    mkBtn.hidden = true; // 已挂卡检测通过才显（挂过的卡按钮退场=拍板）
    const mkIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    mkIcon.innerHTML = '<use xlink:href="#iconRiffCard"></use>';
    mkBtn.append(mkIcon, document.createTextNode(tomatoI18n.制成闪卡));
    head.append(icon, title, meta, mkBtn);
    card.append(head);

    // ---- □8 来源行+原文摘录：仅复习界面宿主（编辑器宿主卡就在原文下方，重复是噪音；rp 同构）。
    // 来源行=hostID 现查回填（存量卡零迁移、改名跟最新、孤儿静默）；摘录=host 块 kramdown 经
    // excerptText 剥全部块 IAL+全部批注锚点链接（标记是 UI 非内容），超长 CSS 折叠
    if (cardHostName(element) === "review") {
        const source = document.createElement("div");
        source.className = "tomato-annochat-card__source";
        source.hidden = true; // 现查到才显，空行不占高
        card.append(source);
        void fillSourceRow(source, data.hostID);

        const excerptWrap = document.createElement("div");
        excerptWrap.className = "tomato-annochat-card__excerpt";
        excerptWrap.hidden = true; // 现查到文本才显
        const more = document.createElement("button");
        more.className = "tomato-annochat-card__more";
        more.hidden = true; // 溢出检测通过才显
        const moreLabel = document.createElement("span");
        moreLabel.textContent = tomatoI18n.展开全文;
        more.append(moreLabel);
        more.addEventListener("click", () => {
            const open = !excerptWrap.classList.contains("is-open");
            excerptWrap.classList.toggle("is-open", open);
            moreLabel.textContent = open ? tomatoI18n.收起 : tomatoI18n.展开全文;
            if (!open) measure(); // 收起时展开着面已经变宽、摘录放得下了：盒子的高没变、观察器不会报，钮就靠这一下收
        });
        card.append(excerptWrap, more);
        // 量法可重入：溢出才出钮、放得下就收；回填完的下一帧量一次
        const measure = () => {
            // 展开着不量、不动钮：点「展开全文」本身就把摘录盒撑高，观察器跟着报一次，这时量是「放得下」——照量就把「收起」钮藏了
            if (excerptWrap.classList.contains("is-open")) return;
            more.hidden = !(excerptWrap.scrollHeight > excerptWrap.clientHeight + 4);
        };
        excerptBox = excerptWrap;
        remeasure = measure;
        void fillExcerpt(excerptWrap, data.hostID, measure);
    }

    // ---- 笔记层（无 Pro 档=纯讨论档案卡，缺省不渲染）----
    if (data.note) {
        const note = document.createElement("div");
        note.className = "tomato-annochat-card__note";
        for (const line of renderNoteLines(data.note)) {
            const el = document.createElement(line.type === "li" ? "div" : line.type === "p" ? "div" : "span");
            el.className = `tomato-annochat-card__n-${line.type}`;
            // 行内 md 渲染（陆杰 09-16 反馈：`**` 星号字面显示）——inlineHtml 先转义后插标签，勿 innerHTML 裸灌原文
            el.innerHTML = inlineHtml(line.text ?? "");
            note.append(el);
        }
        card.append(note);
    }

    // ---- 讨论层（默认折叠；展开=完整讨论：角色标签+气泡静态流）----
    const msgsBox = document.createElement("div");
    msgsBox.className = "tomato-annochat-card__msgs";
    msgsBox.hidden = true;
    let prev: AnnoChatBlockMsg | undefined;
    for (const m of data.msgs) {
        const wrap = document.createElement("div");
        wrap.className = `tomato-annochat-card__m tomato-annochat-card__m--${m.role}`;
        // 角色标签：assistant 组首才显（连续同名合并，AnnoChat showRole 同语义；user 不带名）
        if (m.role === "assistant" && !(prev?.role === "assistant" && prev.name === m.name)) {
            const role = document.createElement("div");
            role.className = "tomato-annochat-card__mrole";
            role.textContent = m.name ?? "AI";
            wrap.append(role);
        }
        const text = document.createElement("div");
        text.className = "tomato-annochat-card__mtext";
        // 行内 md 渲染（与气泡观感对齐）；__m 的 pre-wrap 保 \n 换行，标签逐行不跨行
        text.innerHTML = inlineHtml(m.content);
        wrap.append(text);
        msgsBox.append(wrap);
        prev = m;
    }
    const toggle = document.createElement("button");
    toggle.className = "tomato-annochat-card__toggle";
    toggle.setAttribute("aria-expanded", "false");
    const tIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    tIcon.innerHTML = '<use xlink:href="#iconDown"></use>';
    const tLabel = document.createElement("span");
    tLabel.textContent = tomatoI18n.展开讨论;
    toggle.append(tIcon, tLabel);
    toggle.addEventListener("click", () => {
        const open = msgsBox.hidden;
        msgsBox.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        tLabel.textContent = open ? tomatoI18n.收起讨论 : tomatoI18n.展开讨论;
        tIcon.innerHTML = open ? '<use xlink:href="#iconUp"></use>' : '<use xlink:href="#iconDown"></use>';
    });
    card.append(toggle, msgsBox);
    element.append(card);

    // 思源 3.9.0 的新复习面：面是在摘录放得下的宽度画的，之后搬到页签右侧、窗口缩小，摘录被截断，只在回填那一下量的话
    // 「展开全文」钮不出来（对表第 48 行）。摘录盒宽高一变再量；只在新复习面的卡面上盯（watchReviewBox 自己判：卡面挂到
    // 页面上以后才认得出它在不在面里，所以放在 append 之后；普通文档里什么都不做），盒子从页面上没了它自己断开
    if (excerptBox && remeasure) watchReviewBox(excerptBox, remeasure);

    // ---- 制卡：加卡成功 → 按钮退场。新旧两条路在 setupMakeCard 里分流（3.9 新机制走接口层 addCards 再补页面标记和角标；
    // 3.8 及更早挂内建卡包 addRiffCards，官方竖线标记自动出现）----
    void setupMakeCard(mkBtn, blockIdOf(element), element, cleanup);
    return () => cleanup.splice(0).forEach(stop => stop());
}

/** 制卡按钮装配：先异步判这块是不是卡（已是卡=保持 hidden 退场），未挂才显+绑点击。判法在 withV2 两边各走各的：
 *  · 新路（v2-active）只问接口、不看块元素上的属性：新机制（思源 3.9.0 迁移完）下加卡不写 custom-riff-decks，
 *    官方界面「移除卡」以后 data-flashcard-source="true" 又会留到文档重渲染——读属性两头都会判错（03 修订 5-5，理由同 3-1）。
 *  · 老路（3.8 及更早）=升级前读块属性 custom-riff-decks 的那两句原代码原样包进箭头函数，一行不改（3.8 行为不变的铁律）。
 *    不拿 isCardBlockData 的老路顶替：旧接口只认内置卡包，块只在用户自建卡包里时钮会出（原来不出）；它查不成还抛错，
 *    断网时钮会不出（原来 getBlockAttrs 回空、钮照出）。所以 3.8 上不问任何接口（flashCardMark.ts 文件头）。 */
async function setupMakeCard(btn: HTMLButtonElement, blockID: string, host: HTMLElement, cleanup: Array<() => void>): Promise<void> {
    if (!blockID) return;
    try {
        // 两边都回布尔。新路问接口：isCardBlock 回的就是布尔（判单个块别用 isCardBlockData，它回的集合空了也是真值）
        const isCard = await withV2(
            () => isCardBlock(blockID),
            async () => {
                const attrs = await siyuan.getBlockAttrs(blockID); // 读不成（断网、内核回错）回空，照「不是卡」走，不抛
                return !!attrs?.["custom-riff-decks"];
            },
        );
        if (!btn.isConnected) return; // 渲染宿主已被替换（dispose 后晚归）
        // 新路上订「这块的卡变了」：卡在别处被撤掉，钮要能回来；别处把它制成卡，钮要收起。已是卡的块也订——钮现在不出，
        // 就是为了以后卡被撤掉时能回来。只挂在编辑器里的块上（卡面是快照，卡面通道不调卸载函数，在那儿挂了没人收）。
        // 老路不订：3.8 上撤卡以后内核重画这个块，钮本来就重新出
        const inEditor = cardHostName(host) !== "review";
        void withV2(async () => {
            // 分流要等探针回来，等回来宿主可能已经被重画、拿掉了：那就不用挂
            if (inEditor && btn.isConnected) cleanup.push(watchCardChange(btn, host.closest("[data-node-id]"), blockID));
        }, async () => {});
        if (isCard) return; // 已是卡：按钮退场
    } catch {
        return; // 检测失败宁缺毋滥（按钮不显，刷新后重试）
    }
    btn.hidden = false;
    btn.addEventListener("click", async () => {
        btn.disabled = true;
        // viaV2：这次走的是新机制；already：点下去的时候这块已经是卡了（没新制卡）
        let viaV2 = false;
        let already = false;
        try {
            // siyuan.call 内核拒绝只 warn 不 throw（评审 P1-1）——判空防假成功（按钮退场后再无入口）
            // 新旧二选一，两边都回「成没成」：新机制下走接口层 addCards，其余原调用原样、只把回包换成真值
            // （withV2 两边要回同一个形状；下面判空的写法不变）
            const r = await withV2(
                async () => {
                    viaV2 = true;
                    // 点下去先看这块是不是已经成卡了——钮该退场却还在的时候（别处刚把它制成卡、这里的钮还没跟上），
                    // 点一下只把钮收起，不报错、不重复制卡
                    if (await isCardBlock(blockID)) {
                        already = true;
                        return true;
                    }
                    const x = await addCards([blockID]);
                    // 没新做卡、也没报失败的 = 这块本来就有活卡（addCards 对这种块不另做卡），也算成了。
                    // 以前只认「新做了卡」，这种块会被当成制卡失败
                    return x.added.length > 0 || x.failed.length === 0;
                },
                () => siyuan.addRiffCards([blockID]).then(x => !!x),
            );
            if (!r) throw new Error("addRiffCards rejected");
            if (viaV2) {
                btn.hidden = true; // 新路上钮留着不摘：卡以后在别处被撤掉，它要回来（watchCardChange）
            } else {
                btn.remove(); // 3.8：加卡成功按钮退场，原样
            }
            // 新机制下接口加卡后页面标记和角标要补（不补金条要重开文档才出）；它自己判模式，3.8 上什么都不写。
            // 点下去时已经是卡的那次没有新制卡，不用补
            if (!already) {
                syncCardMark([blockID], true);
                void siyuan.pushMsg(tomatoI18n.已加入闪卡复习).catch?.(() => {});
            }
            debugLog("anno_chat_block", `card_made id=${blockID}${already ? "（本来已是卡）" : ""}`, "anno");
        } catch {
            btn.disabled = false;
            void siyuan.pushMsg(tomatoI18n.闪卡创建失败).catch?.(() => {});
        }
    });
}

/** 新路上订「这块的卡变了」：块元素上的页面标记（data-flashcard-source；升级前老卡的 custom-riff-decks）一改，就再问一次
 *  接口——是卡钮就收起，不是卡钮就回来。官方角标菜单「移除卡源」、闪卡管理里删卡、别处制卡撤卡都会改这个标记
 *  （app/src/card/flashcardV2Badge.ts 的 markFlashcardV2SourceBlock）。改了标记还是问接口、不直接信它，理由同 setupMakeCard
 *  头上那条（官方撤卡以后标记有时会留到文档重渲染）；反过来，有的撤卡入口不改标记，那种钮不会马上回来，要等这块重画。
 *  回的函数断开；钮、宿主块从页面上没了，下一次触发时自己断。问不成（断网）保持原样，下回标记再变再问。 */
function watchCardChange(btn: HTMLButtonElement, block: Element | null, blockID: string): () => void {
    if (!block || typeof MutationObserver !== "function") return () => {};
    let closed = false;
    let asking = false;
    const observer = new MutationObserver(() => { void ask(); });
    const close = () => {
        closed = true;
        observer.disconnect();
    };
    const ask = async () => {
        if (asking) return; // 上一回还没问回来：这回不重复问（回来的时候按那时的结果定钮）
        asking = true;
        try {
            const isCard = await isCardBlock(blockID);
            if (closed) return;
            if (!btn.isConnected || !block.isConnected) {
                close();
                return;
            }
            btn.hidden = isCard;
            if (!isCard) btn.disabled = false; // 钮回来要能点：制卡那一回点完它是禁用的
        } catch { /* 问不成保持原样 */ } finally {
            asking = false;
        }
    };
    observer.observe(block, { attributes: true, attributeFilter: ["data-flashcard-source", "custom-riff-decks"] });
    return close;
}
