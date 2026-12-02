<script lang="ts">
    // □3 批注气泡 + □4 增量：富文本正文（annoTextToHtml 只读子集渲染）与「编辑/问 AI/删除」foot handler。
    // 皮=docs/tomato-anno-visual-spec.md §7；定位=annoDom.popPosition（上方默认/翻下方/视口钳制）。
    // 挂 body 的瞬态浮层，由 Annotations 管理器经 annoPop store 驱动；三个按钮经 props 回调回编排层
    // （多条目共享挂点时点击条目聚焦，foot 按钮作用于聚焦条目，默认首条——spec §4 foot 单对按钮不动布局）。
    import { annoPop } from "./libs/annoPop";
    import { annoTextToHtml } from "./libs/annoKramdown";
    import { popPosition } from "./libs/annoDom";
    import { commentBoxAnnoReplyFontSize, commentBoxAnnoViewFontSize } from "./libs/stores";
    import type { TomatoAnnotation } from "./libs/annotationsAttr";
    import { ANNO_PALETTE, annoColorIndexOf, annoDotColor, annoStoredColor } from "./libs/annoColors";
    import { vipVerified } from "./libs/user";
    import { openUnlockDialog } from "./unlockDialog";
    import { siyuan } from "./libs/siyuanApi";
    import { tomatoI18n } from "./tomatoI18n";
    import TomatoVIP from "./TomatoVIP.svelte";

    interface Props {
        onEdit: (entry: TomatoAnnotation, anchor: HTMLElement) => void;
        onAsk: (entry: TomatoAnnotation, anchor: HTMLElement) => void;
        onDelete: (entry: TomatoAnnotation, anchor: HTMLElement) => void;
        onAppend: (entry: TomatoAnnotation, text: string, anchor: HTMLElement) => Promise<boolean>;
        /** 改这条批注自己的颜色（Pro）：null＝默认色 */
        onColor: (entry: TomatoAnnotation, color: string | null, anchor: HTMLElement) => Promise<boolean>;
    }
    let { onEdit, onAsk, onDelete, onAppend, onColor }: Props = $props();

    let root: HTMLDivElement | undefined = $state();
    let placed = $state(false);
    let focusedId = $state("");
    /** □9 追加输入行（就地展开轻链路，不走草稿块=秒开）；成功收起由 submitAppend 驱动 */
    let appending = $state(false);
    let replyText = $state("");
    let replyBusy = $state(false);
    /** 色板开没开（foot 的色点按钮切换；换了一条批注的气泡就收起）；colorBusy＝正在写颜色 */
    let paletteOpen = $state(false);
    let colorBusy = $state(false);
    /** 查看态字号（陆杰 09-16「希望能调大」）：气泡 foot A−/A+ 就近调、write 记忆，面板同源跟随 */
    let viewFs = $state(Math.min(22, Math.max(12, commentBoxAnnoViewFontSize.get() || 13)));
    function bumpFs(delta: number) {
        const next = Math.min(22, Math.max(12, viewFs + delta));
        if (next === viewFs) return;
        viewFs = next;
        commentBoxAnnoViewFontSize.write(next);
    }

    /** 聚焦那条批注在色板上的色号（0＝默认）：气泡头的小色块、色点按钮、色板的高亮都看它 */
    const focusedColor = $derived(annoColorIndexOf(focusedEntry()?.color));

    /** 色点（Pro）：没激活点了只提示＋弹解锁框，不写（置灰可点＋解释，思维导线实线同款）；激活了才真改 */
    async function pickColor(n: number) {
        const e = focusedEntry();
        if (!e || !$annoPop || colorBusy) return;
        if ($vipVerified !== true) {
            void siyuan.pushMsg(tomatoI18n.需要Pro(tomatoI18n.批注颜色));
            openUnlockDialog({ product: "tomato" });
            return;
        }
        colorBusy = true;
        try {
            await onColor(e, annoStoredColor(n), $annoPop.anchor);
        } finally {
            colorBusy = false;
        }
    }

    /** spec §5：绝对时间 MM-DD HH:mm，跨年补全年份，tabular-nums 由 CSS 管 */
    function fmt(ms: number): string {
        const d = new Date(ms);
        const n = new Date();
        const p = (x: number) => String(x).padStart(2, "0");
        const mdhm = `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
        return d.getFullYear() === n.getFullYear() ? mdhm : `${d.getFullYear()}-${mdhm}`;
    }

    /** 气泡会话身份（reasoning 复核 P1-1 残留）：锚点直点切换 A→B 不过 null（onDocClick
     *  直接 show(B)），按 entries 身份比对清追加草稿——普通变量勿 $state（防写进依赖集） */
    let prevSessionKey: string | null = null;

    $effect(() => {
        const s = $annoPop;
        placed = false;
        focusedId = s?.entries[0]?.id ?? ""; // 状态重置默认聚焦首条
        const key = s ? s.entries.map((e) => e.id).join(",") : null;
        if (key !== prevSessionKey && !replyBusy) {
            // 换了气泡会话（含收场 null 与 A→B 直切）：清追加草稿，防 A 的半截草稿
            // 带进 B 的输入行错落；在途提交（replyBusy）不清防误杀。色板也收起
            appending = false;
            replyText = "";
            paletteOpen = false;
        }
        prevSessionKey = key;
        if (!s || !root) return;
        // vision P1-1：钳制边界=视口 ∩ 锚点所在 protyle 容器（气泡不越编辑区盖常驻面板/侧栏）
        const pr = s.anchor?.closest?.(".protyle")?.getBoundingClientRect();
        const vl = pr ? Math.max(0, pr.left) : 0;
        const vr = pr ? Math.min(window.innerWidth, pr.right) : window.innerWidth;
        const p = popPosition(
            s.rect,
            { width: root.offsetWidth || 280, height: root.offsetHeight || 90 },
            { left: vl, width: Math.max(160, vr - vl), height: window.innerHeight },
        );
        root.style.left = `${p.left}px`;
        root.style.top = `${p.top}px`;
        root.style.setProperty("--tomato-anno-arrow-x", `${p.arrowLeft}px`);
        root.style.zIndex = String(s.zIndex);
        root.classList.toggle("tomato-anno-pop--flip", p.flip);
        requestAnimationFrame(() => {
            placed = true;
        });
    });

    function focusedEntry(): TomatoAnnotation | undefined {
        return $annoPop?.entries.find((e) => e.id === focusedId) ?? $annoPop?.entries[0];
    }

    function toggleAppend() {
        appending = !appending;
        replyText = "";
    }

    /** □9 提交追加：作用于聚焦条目；成功收起输入行（气泡由 doAppendReply 的 show 重开重渲染） */
    async function submitAppend() {
        const e = focusedEntry();
        if (!e || replyBusy || !replyText.trim() || !$annoPop) return;
        replyBusy = true;
        try {
            if (await onAppend(e, replyText, $annoPop.anchor)) {
                appending = false;
                replyText = "";
            }
        } finally {
            replyBusy = false;
        }
    }
</script>

{#if $annoPop}
    {#key $annoPop.mode + "|" + $annoPop.entries.map((e) => `${e.id}:${e.time}:${e.text.length}:${(e.replies ?? []).length}`).join(",")}
        <div
            class="tomato-anno-pop"
            class:tomato-anno-pop--preview={$annoPop.mode === "preview"}
            class:tomato-anno-pop--view={$annoPop.mode === "view"}
            class:is-show={placed}
            role={$annoPop.mode === "view" ? "dialog" : "tooltip"}
            style:--tomato-anno-view-fs="{viewFs}px"
            style:--tomato-anno-reply-fs="{Math.min(20, Math.max(11, commentBoxAnnoReplyFontSize.get() || 12))}px"
            style:--tomato-anno-color={annoDotColor(focusedColor)}
            bind:this={root}
        >
            {#if $annoPop.mode === "preview"}
                <ul class="tomato-anno-pop__list">
                    {#each $annoPop.entries as e (e.id)}
                        <li class="tomato-anno-pop__item">
                            <div class="tomato-anno-pop__meta">{fmt(e.time)}</div>
                            <div class="tomato-anno-pop__text">{@html annoTextToHtml(e.text)}</div>
                        </li>
                    {/each}
                </ul>
            {:else}
                <div class="tomato-anno-pop__head">
                    <span class="tomato-anno-pop__label">
                        {tomatoI18n.批注}{#if $annoPop.entries.length > 1}&thinsp;· {$annoPop.entries.length}{/if}
                    </span>
                    <span class="tomato-anno-pop__meta">
                        {fmt(Math.max(...$annoPop.entries.map((e) => e.time)))}
                    </span>
                </div>
                <div class="tomato-anno-pop__body">
                    {#each $annoPop.entries as e (e.id)}
                        <div
                            class="tomato-anno-pop__item"
                            class:is-focused={$annoPop.entries.length > 1 && e.id === focusedId}
                            class:is-selectable={$annoPop.entries.length > 1}
                            role={$annoPop.entries.length > 1 ? "button" : undefined}
                            onclick={() => (focusedId = e.id)}
                        >
                            {#if $annoPop.entries.length > 1}
                                <!-- 单条时 head 已有时间戳，body 不再重复（vision P1-1） -->
                                <div class="tomato-anno-pop__meta">{fmt(e.time)}</div>
                            {/if}
                            <div class="tomato-anno-pop__text">{@html annoTextToHtml(e.text)}</div>
                            {#if (e.replies ?? []).length > 0}
                                <div class="tomato-anno-pop__replies">
                                    {#each e.replies ?? [] as r, i (`${r.time}-${i}`)}
                                        <div class="tomato-anno-pop__reply">
                                            <span class="tomato-anno-pop__rtime">{fmt(r.time)}</span>
                                            <div class="tomato-anno-pop__rtext">{@html annoTextToHtml(r.text)}</div>
                                        </div>
                                    {/each}
                                </div>
                            {/if}
                        </div>
                    {/each}
                </div>
                {#if appending}
                    <div class="tomato-anno-pop__append">
                        <textarea
                            class="tomato-anno-pop__ata"
                            rows="2"
                            placeholder={tomatoI18n.追加内容}
                            bind:value={replyText}
                            disabled={replyBusy}
                        ></textarea>
                        <div class="tomato-anno-pop__arow">
                            <button class="tomato-anno-btn" type="button" disabled={replyBusy} onclick={toggleAppend}
                                >{tomatoI18n.取消}</button>
                            <button class="tomato-anno-btn tomato-anno-btn--append" type="button"
                                disabled={replyBusy || !replyText.trim()}
                                onclick={() => void submitAppend()}
                                >{replyBusy ? tomatoI18n.保存 + "…" : tomatoI18n.保存}</button>
                        </div>
                    </div>
                {/if}
                {#if paletteOpen}
                    <!-- 色板（Pro）：默认＋七个思源内置色。没激活 Pro 时色点置灰、旁边带皇冠，点了只提示＋弹解锁框 -->
                    <div class="tomato-anno-pop__palette" role="group" aria-label={tomatoI18n.批注颜色}>
                        {#each ANNO_PALETTE as n (n)}
                            <button
                                class="tomato-anno-dot"
                                class:is-on={focusedColor === n}
                                class:is-locked={$vipVerified !== true}
                                type="button"
                                style:--tomato-anno-dot={annoDotColor(n)}
                                aria-label={tomatoI18n.色板颜色名(n)}
                                aria-pressed={focusedColor === n}
                                disabled={colorBusy}
                                onclick={() => void pickColor(n)}
                            ></button>
                        {/each}
                        {#if $vipVerified !== true}
                            <TomatoVIP codeValid={false} />
                        {/if}
                    </div>
                {/if}
                <div class="tomato-anno-pop__foot">
                    <!-- 色点按钮：显示聚焦那条批注现在的颜色，点了展开/收起色板 -->
                    <button
                        class="tomato-anno-sw"
                        type="button"
                        class:is-active={paletteOpen}
                        aria-label={tomatoI18n.批注颜色}
                        aria-expanded={paletteOpen}
                        style:--tomato-anno-dot={annoDotColor(focusedColor)}
                        onclick={() => (paletteOpen = !paletteOpen)}
                    ><span class="tomato-anno-sw__dot" aria-hidden="true"></span></button>
                    <span class="tomato-anno-fsgroup">
                        <button class="tomato-anno-fsbtn" type="button"
                            aria-label={tomatoI18n.减小字号}
                            disabled={viewFs <= 12}
                            onclick={() => bumpFs(-1)}>A−</button>
                        <span class="tomato-anno-fsnum">{viewFs}</span>
                        <button class="tomato-anno-fsbtn" type="button"
                            aria-label={tomatoI18n.增大字号}
                            disabled={viewFs >= 22}
                            onclick={() => bumpFs(1)}>A+</button>
                    </span>
                    <span class="fn__flex-1"></span>
                    <button class="tomato-anno-btn" type="button" class:is-active={appending}
                        onclick={toggleAppend}>{tomatoI18n.追加}</button>
                    <button class="tomato-anno-btn" type="button"
                        onclick={() => {
                            const e = focusedEntry();
                            if (e && $annoPop) onEdit(e, $annoPop.anchor);
                        }}>{tomatoI18n.编辑}</button>
                    <!-- □3「问 AI」直开讨论区：三层深入口的最短路径（弹窗内工具行保留=双入口） -->
                    <button class="tomato-anno-btn" type="button"
                        onclick={() => {
                            const e = focusedEntry();
                            if (e && $annoPop) onAsk(e, $annoPop.anchor);
                        }}>{tomatoI18n.问AI}</button>
                    <button class="tomato-anno-btn tomato-anno-btn--danger" type="button"
                        onclick={() => {
                            const e = focusedEntry();
                            if (e && $annoPop) onDelete(e, $annoPop.anchor);
                        }}>{tomatoI18n.删除}</button>
                </div>
            {/if}
        </div>
    {/key}
{/if}
