<script lang="ts">
    // 设置域组件（二期 14 域 2026-09-05）：批注——批注卡（翻新大功能上浮，自旧「AI 与
    // 批注」域拆出独立成域）。自 ConfAI.svelte 拆出（整卡迁入内部一行不动），
    // 共享样式见 IndexConf.css。
    import NotebookSelect from "./NotebookSelect.svelte";
    import {
        annoAutoArchive,
        annoCollectAnchor,
        annoCollectColor,
        commentBoxAnnoBg,
        commentBoxAnnoBelow,
        commentBoxAnnoBlock,
        commentBoxAnnoCardOpacity,
        commentBoxAnnoDraftNotebook,
        commentBoxAnnoLeaderStyle,
        commentBoxAnnoLineType,
        commentBoxAnnoMarkStyle,
        commentBoxAnnoNearby,
        commentBoxAnnoQuoteFontSize,
        commentBoxAnnoReplyFontSize,
        commentBoxAnnoUnderlineThickness,
        commentBoxCheckbox,
        commentBoxMenu,
        commentBoxAnnoToolbar,
        commentBoxPanelSkin,
        commentBoxShowID,
        commentBoxAnnoViewFontSize,
        hiddenMenuItems,
    } from "./libs/stores";
    // 引线样式哪一档生效（没激活 Pro 时直线、虚线都算弧线），和画层用的是同一个函数；
    // 卡片不透明度的取值规矩（出界拉回、坏值用默认）也和画层共用
    import { CARD_OPACITY_MAX, CARD_OPACITY_MIN, cardOpacityOf, effectiveLeaderStyle, type LeaderStyle } from "./libs/annoLayer";
    import { getAllEditor } from "siyuan";
    import { siyuan } from "./libs/siyuanApi";
    import { convertAnnosToBlocks } from "./libs/annoBlockSync";
    import { fetchCollectRows } from "./libs/annoCollect";
    import { CommentBox添加批注 } from "./CommentBox";
    import { tomatoI18n } from "./tomatoI18n";
    // 皇冠标签：没激活 Pro 时画在收费项旁边，点了弹解锁框
    import TomatoVIP from "./TomatoVIP.svelte";
    import { applyAnnoVisual } from "./Annotations";
    import HotkeyCap from "./HotkeyCap.svelte";
    import ConfHelpIcon from "./ConfHelpIcon.svelte";
    import {
        ANNO_CARD_MENU_ITEMS,
        menuItemSelected,
        nextHiddenKeys,
        type ManagedMenuItem,
    } from "./libs/menuItemRegistry";
    import { menuKeyHidden, menuHiddenKeys } from "./libs/menuManager";

    /** 激活态（IndexConf 传进来；验证结果回来之前可能先 false）：引线样式的直线、虚线要 Pro */
    let { codeValid }: { codeValid: boolean } = $props();

    // 引线样式三档（Pro，2026-12-02）：弧线免费，直线、虚线置灰带皇冠，没激活点了只提示（思维导线线型同款）。
    // 选中态看「生效的那一档」：没激活时设置里存着直线也显示弧线选中，和画出来的一致
    let leaderStyle: LeaderStyle = $derived(effectiveLeaderStyle($commentBoxAnnoLeaderStyle, codeValid));
    function pickLeaderStyle(s: LeaderStyle) {
        if (s !== "curve" && !codeValid) {
            void siyuan.pushMsg(tomatoI18n.Pro功能尾注);
            return;
        }
        commentBoxAnnoLeaderStyle.write(s);
    }

    // 卡片不透明度（%，2026-12-02 bear 定）：平时卡片和引线按这个值画，正文更突出；醒目时才完全不透明。
    // 滑杆显示的值跟着 store 走（他端改了设置也会对上），拖的时候见下面的 oninput
    let cardOpacity: number = $derived(cardOpacityOf($commentBoxAnnoCardOpacity));

    // 右键菜单项逐项显隐（□3 2026-09-04）：与 ConfGeneral 管理卡同款薄包装——三层合成
    // 判定与隐藏集变更在 menuItemRegistry 共享纯函数，勿在组件层复制；勾任一项自动开
    // 总开关（master）。toggle 只改内存，面板关闭由 IndexConf 统一落盘。
    let menuManageTick = $state(0);
    const itemShown = (item: ManagedMenuItem) => menuItemSelected(item, menuKeyHidden);
    function toggleMenuItem(item: ManagedMenuItem, ev: Event) {
        const target = ev.currentTarget as HTMLInputElement;
        const checked = target?.checked ?? !itemShown(item);
        hiddenMenuItems.set(nextHiddenKeys(menuHiddenKeys(), item.key, checked));
        if (checked) item.master?.set(true);
        menuManageTick++;
    }

    // 以前的批注转成块（批注存成文档里的块，2026-12-03 bear 定）：只转当前打开的这个文档，一条批注落一个块。
    // 转完页面上「段落下面」「就近常显」画的那些自己就收了——块 id 记回记录的广播会触发批注重画
    let converting = $state(false);
    async function convertOldAnnos() {
        if (converting) return;
        const docID = currentDocID();
        if (!docID) {
            void siyuan.pushMsg(tomatoI18n.请先打开一个文档);
            return;
        }
        converting = true;
        try {
            const n = await convertAnnosToBlocks(await fetchCollectRows("doc", docID));
            void siyuan.pushMsg(n > 0 ? tomatoI18n.已转成块的批注数(n) : tomatoI18n.没有要转的批注);
        } finally {
            converting = false;
        }
    }
    /** 当前打开的文档：激活窗口里可见的那个文档标题（标题元素身上带文档根块 id，Annotations.readonlyOf 同款定位；
     *  反链面板、浮窗里的编辑器没有标题元素，不会误选）。设置面板盖在编辑器上面，编辑器还在。
     *  2026-12-03 手测踩的坑：别拿「激活窗口里第一个 .protyle-wysiwyg」去编辑器列表里反查——它多半是标题下面
     *  那块属性编辑区（.protyle-wysiwyg--attr），不在编辑器列表里，反查出来是空 */
    function currentDocID(): string {
        const title = [...document.querySelectorAll(".layout__wnd--active .protyle-title[data-node-id]")]
            .find((t) => t.getClientRects().length > 0);
        const byTitle = title?.getAttribute("data-node-id") ?? "";
        if (byTitle) return byTitle;
        const active = (document.querySelector(".layout__wnd--active .protyle-wysiwyg:not(.protyle-wysiwyg--attr)")
            ?? document.querySelector(".protyle-wysiwyg:not(.protyle-wysiwyg--attr)")) as HTMLElement | null;
        const protyle = active ? getAllEditor().find((e) => e?.protyle?.wysiwyg?.element === active)?.protyle : undefined;
        return protyle?.block?.rootID ?? "";
    }
</script>

    <!-- 批注 -->
    <div class="settingBox">
        <div class="section-title">
            <input type="checkbox" class="b3-switch" bind:checked={$commentBoxCheckbox} />
            {tomatoI18n.批注}
            <ConfHelpIcon token="Svq2dIQpaob0kKx0l38ciftRnXl" />
        </div>
        {#if $commentBoxCheckbox}
            <div>{tomatoI18n.menu不显示菜单不影响快捷键的使用}</div>
            <div>
                <input type="checkbox" class="b3-switch" bind:checked={$commentBoxMenu} />
                {tomatoI18n.menu添加右键菜单}
                <HotkeyCap hk={CommentBox添加批注} pluginName="sy-tomato-plugin"></HotkeyCap>
            </div>
            <!-- 右键菜单项逐项显隐（□3）：数据源 ANNO_CARD_MENU_ITEMS，样式沿用管理卡同款
                 （IndexConf.css 共享）；收集四项已是命令（无默认键，思源键位设置可自绑），
                 file 项的「有目标记忆才显示」是数据前提，开关只管用户意图 -->
            <div class="tomato-group-title">{tomatoI18n.右键菜单项}</div>
            {#key menuManageTick}
                {#each ANNO_CARD_MENU_ITEMS as item (item.key)}
                    <label class="fn__flex fn__flex-center tomato-menu-manage-item">
                        <input
                            type="checkbox"
                            class="b3-switch"
                            checked={itemShown(item)}
                            onchange={(ev) => toggleMenuItem(item, ev)}
                        />
                        <span class="fn__space"></span>
                        <span class="tomato-menu-manage-label">{item.label()}</span>
                    </label>
                {/each}
            {/key}
            <div class="helpText">{tomatoI18n.收集到文件项说明}</div>
            <div>
                <input type="checkbox" class="b3-switch" bind:checked={$commentBoxAnnoToolbar} />
                {tomatoI18n.划词工具条批注入口}
                <HotkeyCap hk={CommentBox添加批注} pluginName="sy-tomato-plugin"></HotkeyCap>
            </div>
            <div>
                {tomatoI18n.批注草稿存放笔记本}
                <NotebookSelect
                    bare
                    store={commentBoxAnnoDraftNotebook}
                    emptyLabel={() => tomatoI18n.草稿笔记本自动}
                    emptyTitle={() => tomatoI18n.草稿笔记本自动说明}
                ></NotebookSelect>
            </div>
            <div>{tomatoI18n.草稿笔记本自动说明}</div>
            <!-- 查看字号三档（陆杰 09-17「批注有点大/追加有点小/原文也想调」）：正文/追加/引文
                 各自独立选档，紧凑一行（bear 偏好：名称+控件一行）；正文档=气泡 A−/A+ 同源同键。
                 正文档位 12~22 对齐消费端 clamp（review P1-3：错配则选 11 无效/A+ 到 21 面板空白），
                 追加/引文 11~20；默认 13/12/12=现状基线零回归 -->
            <div class="anno-fs-row">
                <span class="anno-fs-row__label">{tomatoI18n.查看字号}</span>
                {tomatoI18n.批注}
                <select
                    class="b3-select anno-fs-row__sel"
                    value={String($commentBoxAnnoViewFontSize || 13)}
                    onchange={(e) => commentBoxAnnoViewFontSize.write(Number(e.currentTarget.value))}
                >
                    {#each Array.from({ length: 11 }, (_, i) => i + 12) as n (n)}
                        <option value={String(n)}>{n}</option>
                    {/each}
                </select>
                {tomatoI18n.追加}
                <select
                    class="b3-select anno-fs-row__sel"
                    value={String($commentBoxAnnoReplyFontSize || 12)}
                    onchange={(e) => commentBoxAnnoReplyFontSize.write(Number(e.currentTarget.value))}
                >
                    {#each Array.from({ length: 10 }, (_, i) => i + 11) as n (n)}
                        <option value={String(n)}>{n}</option>
                    {/each}
                </select>
                {tomatoI18n.引文}
                <select
                    class="b3-select anno-fs-row__sel"
                    value={String($commentBoxAnnoQuoteFontSize || 12)}
                    onchange={(e) => commentBoxAnnoQuoteFontSize.write(Number(e.currentTarget.value))}
                >
                    {#each Array.from({ length: 10 }, (_, i) => i + 11) as n (n)}
                        <option value={String(n)}>{n}</option>
                    {/each}
                </select>
            </div>
            <!-- 批注就近常显（2026-12-01，设计 docs/superpowers/specs/2026-12-01-anno-place-design.md「三」第 1 条）：
                 开着时每条批注是一张小卡片就近排在空白处、引线连回原文（libs/annoLayer.ts）。开关一改即时生效：
                 annoLayer 自己订阅这个 store，不走结构性重载；手机端无效。
                 和下面「显示在段落下面」二选一：开这个会关掉那个（两个都开会重复显示） -->
            <div>
                <input
                    type="checkbox"
                    class="b3-switch"
                    checked={$commentBoxAnnoNearby}
                    onchange={(e) => {
                        const on = e.currentTarget.checked;
                        if (on) commentBoxAnnoBelow.write(false);
                        commentBoxAnnoNearby.write(on);
                    }}
                />
                {tomatoI18n.批注就近常显}
            </div>
            <!-- 批注显示在段落下面（纯文字，2026-12-03 bear 定）：开着时每个带批注的段落下面直接用文字显示它的批注，
                 正文自动让位；掠过正文标记或批注行，两头互相亮（libs/annoInline.ts）。和就近常显二选一：开这个会
                 关掉就近常显。开关一改即时生效：annoInline 自己订阅这个 store -->
            <div>
                <input
                    type="checkbox"
                    class="b3-switch"
                    checked={$commentBoxAnnoBelow}
                    onchange={(e) => {
                        const on = e.currentTarget.checked;
                        if (on) commentBoxAnnoNearby.write(false);
                        commentBoxAnnoBelow.write(on);
                    }}
                />
                {tomatoI18n.批注显示在段落下面}
            </div>
            <!-- 批注存成文档里的块（2026-12-03 bear 定）：开着时新建批注会在被批的段落后面落一个引述块——块是文档里的
                 正经块，能被引用、能互相链接；块里改字记录跟着变，气泡里改块跟着变。关掉只是以后不落块，
                 已经落了的块照旧是批注。和上面两个显示开关可以同时开（落了块的批注那两个不再画）。
                 开关一改即时生效：新建批注时现读，不走结构性重载 -->
            <div>
                <input
                    type="checkbox"
                    class="b3-switch"
                    checked={$commentBoxAnnoBlock}
                    onchange={(e) => commentBoxAnnoBlock.write(e.currentTarget.checked)}
                />
                {tomatoI18n.批注存成文档里的块}
            </div>
            <div>
                <button type="button" class="b3-button b3-button--outline" disabled={converting} onclick={convertOldAnnos}>
                    {tomatoI18n.当前文档里以前的批注转成块}
                </button>
            </div>
            {#if $commentBoxAnnoNearby}
                <!-- 引线样式（Pro，2026-12-02 bear 定「改颜色、引线样式挂 Pro」）：弧线免费，直线、虚线置灰带皇冠，
                     没激活点了只提示（思维导线线型同款）。改了即时生效：annoLayer 自己订阅，只重画引线 -->
                <div>
                    {tomatoI18n.引线样式}
                    <div class="tomato-chip-row">
                        <button
                            class="tomato-chip"
                            class:tomato-chip--selected={leaderStyle === "curve"}
                            onclick={() => pickLeaderStyle("curve")}>{tomatoI18n.引线弧线}</button
                        >
                        <button
                            class="tomato-chip"
                            class:tomato-chip--selected={leaderStyle === "straight"}
                            class:tomato-chip--disabled={!codeValid}
                            onclick={() => pickLeaderStyle("straight")}>{tomatoI18n.引线直线}<TomatoVIP {codeValid}></TomatoVIP></button
                        >
                        <button
                            class="tomato-chip"
                            class:tomato-chip--selected={leaderStyle === "dashed"}
                            class:tomato-chip--disabled={!codeValid}
                            onclick={() => pickLeaderStyle("dashed")}>{tomatoI18n.引线虚线}<TomatoVIP {codeValid}></TomatoVIP></button
                        >
                    </div>
                </div>
                <!-- 卡片不透明度（2026-12-02 bear 定「默认有一点透明，更突出原文；鼠标碰到的整组才完全不透明」）：
                     拖的时候卡片和引线立刻跟着变（annoLayer 订阅同一个 store），松手落盘 -->
                <div class="tomato-input-row">
                    <input
                        class="b3-slider tomato-anno-opacity-slider"
                        type="range"
                        min={CARD_OPACITY_MIN}
                        max={CARD_OPACITY_MAX}
                        step="5"
                        value={cardOpacity}
                        oninput={(e) => commentBoxAnnoCardOpacity.set(Number(e.currentTarget.value))}
                        onchange={(e) => commentBoxAnnoCardOpacity.write(Number(e.currentTarget.value))}
                    />
                    <span class="tomato-bg-opacity-value">{cardOpacity}%</span>
                    <span class="tomato-row-label">{tomatoI18n.卡片不透明度}</span>
                </div>
            {/if}
            <div>
                <input type="checkbox" class="b3-switch" bind:checked={$annoAutoArchive} />
                {tomatoI18n.自动归档到日记}
            </div>
            <!-- 收集排版双开关（陆杰 09-16 □2）：锚/颜色同步，见 annoCollect sectionBlocks -->
            <div>
                <input type="checkbox" class="b3-switch" bind:checked={$annoCollectAnchor} />
                {tomatoI18n.收集带跳回锚}
            </div>
            <div>
                <input type="checkbox" class="b3-switch" bind:checked={$annoCollectColor} />
                {tomatoI18n.收集同步划线颜色}
            </div>
            <div>
                {tomatoI18n.批注标记形态}
                <select
                    class="b3-select"
                    value={$commentBoxAnnoMarkStyle}
                    onchange={(e) => {
                        commentBoxAnnoMarkStyle.write(e.currentTarget.value);
                        applyAnnoVisual();
                    }}
                >
                    <option value="underline">{tomatoI18n.形态下划线式}</option>
                    <option value="marker">{tomatoI18n.形态马克笔式}</option>
                    <option value="frame">{tomatoI18n.形态花边框}</option>
                </select>
            </div>
            {#if $commentBoxAnnoMarkStyle === "underline"}
                <div>
                    {tomatoI18n.批注线型}
                    <select
                        class="b3-select"
                        value={$commentBoxAnnoLineType}
                        onchange={(e) => {
                            const v = e.currentTarget.value;
                            // 圆圈串细档环宽不足半像素退化成实心点（spec §11.1.1）：自动升标准档
                            if (v === "ring-bead" && commentBoxAnnoUnderlineThickness.get() === 1) {
                                commentBoxAnnoUnderlineThickness.write(2);
                            }
                            commentBoxAnnoLineType.write(v);
                            applyAnnoVisual();
                        }}
                    >
                        <option value="solid">{tomatoI18n.线型实线}</option>
                        <option value="dashed">{tomatoI18n.线型虚线}</option>
                        <option value="dotted">{tomatoI18n.线型点线}</option>
                        <option value="wavy">{tomatoI18n.线型波浪线}</option>
                        <option value="double">{tomatoI18n.线型双线}</option>
                        <option value="dot-bead">{tomatoI18n.线型圆点串}</option>
                        <option
                            value="ring-bead"
                            disabled={$commentBoxAnnoUnderlineThickness === 1}
                        >{tomatoI18n.线型圆圈串}</option>
                    </select>
                </div>
                <div>
                    <input
                        type="checkbox"
                        class="b3-switch"
                        checked={$commentBoxAnnoBg}
                        onchange={(e) => {
                            commentBoxAnnoBg.write(e.currentTarget.checked);
                            applyAnnoVisual();
                        }}
                    />
                    {tomatoI18n.批注背景微底色}
                </div>
            {/if}
            {#if $commentBoxAnnoMarkStyle !== "frame"}
                <div>
                    {$commentBoxAnnoMarkStyle === "marker" ? tomatoI18n.批注底色厚度 : tomatoI18n.批注下划线粗细}
                    <select
                        class="b3-select"
                        value={String($commentBoxAnnoUnderlineThickness)}
                        onchange={(e) => {
                            const v = Number(e.currentTarget.value);
                            commentBoxAnnoUnderlineThickness.write(v);
                            applyAnnoVisual();
                        }}
                    >
                        <option
                            value="1"
                            disabled={$commentBoxAnnoMarkStyle === "underline" && $commentBoxAnnoLineType === "ring-bead"}
                        >{tomatoI18n.细}</option>
                        <option value="2">{tomatoI18n.标准}</option>
                        <option value="3">{tomatoI18n.粗}</option>
                    </select>
                </div>
            {/if}
            <div>
                <input type="checkbox" class="b3-switch" bind:checked={$commentBoxShowID} />
                {tomatoI18n.显示ID}
            </div>
            <div>
                {tomatoI18n.面板皮肤}
                <select
                    class="b3-select"
                    value={$commentBoxPanelSkin}
                    onchange={(e) => {
                        commentBoxPanelSkin.write(e.currentTarget.value);
                    }}
                >
                    <option value="classic">{tomatoI18n.皮肤经典}</option>
                    <option value="candy">{tomatoI18n.皮肤糖霜}</option>
                    <option value="paper">{tomatoI18n.皮肤纸墨}</option>
                    <option value="airy">{tomatoI18n.皮肤疏朗}</option>
                </select>
            </div>
        {:else}
            <!-- □1 annofeed0917（review P2-4）：渲染链恒挂后的开关语义明示 -->
            <div>{tomatoI18n.批注关闭提示}</div>
        {/if}
    </div>

<style>
    /* 终审 P2-c：AI 批注卡各下拉宽度随最宽 option 浮动（笔记本宽/线型窄），统一 min-width 对齐 */
    select.b3-select {
        min-width: 88px;
    }
    /* 查看字号三档紧凑行（陆杰 09-17）：三组「标签+select」内联一行不折行。
       select 宽度沿用通用款 88px（review P2-4：曾写 52px 窄款死规则——`select.b3-select`
       (0,2,1) 恒压过类选择器从未生效；vision 已按 88px 形态验收，从实） */
    .anno-fs-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 6px;
    }
    .anno-fs-row__label {
        margin-right: 2px;
    }
</style>
