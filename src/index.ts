import { autoExitFocus } from "./libs/focusUtils";
import { Dialog, ICardData, Setting } from "siyuan";
import { ICONS } from "./icons";
import { linkBox } from "./LinkBox";
import { refCleanBox } from "./RefCleanBox";
import { schedule } from "./Schedule";
import { newID } from "stonev5-utils";
import { openChangelogDialog } from "./libs/changelogDialog";
import { reloadSelfPlugin } from "./libs/pluginReload";
import { startClaimHeartbeat } from "./libs/claimLease";
import { syncSettingsFromDisk } from "./libs/storageHotReload";
import { rebindTomatoConfigRefs } from "./libs/stores";
import { debugLog } from "./libs/logUtils";
import { migrateLegacyHotkeys } from "./libs/hotkeyCap";
import changelog2025 from "./changelog/2025.json";
import changelog2026 from "./changelog/2026.json";
import { openHelpDialog } from "./libs/helpDialog";
import helpDocs from "./help.json";
import pluginJson from "../plugin.json";
import { openHelpMenu } from "./libs/helpMenu";
import { buildSettingsHeader } from "./libs/settingsHeader";
import { readingPointBox } from "./ReadingPointBox";
import { EventType, events } from "./libs/Events";
import { STORAGE_SETTINGS } from "./constants";
import * as utils from "./libs/utils";
import * as tools from "./libs/tools";
import { imgOverlayBox } from "./ImgOverlayBox";
import { dailyNoteBox } from "./DailyNoteBox";
import { openBuyDialog } from "./BuyDialog";
import { cardPriorityBox } from "./CardPriorityBox";
import { siyuan, timeUtil } from "../../sy-tomato-plugin/src/libs/utils";
import { assetsApi } from "./libs/docUtils";
import { mixBox } from "./MixBox";
import { DATA_TYPE, TomatoPluginConfig, TomatoPluginInstance } from "./libs/gconst";
import { createFrontendToolCaller } from "./agentToolBridge";
import type { ToolCaller } from "./libs/agentTools";
import { tomatoI18n } from "./tomatoI18n";
import IndexConf from "./IndexConf.svelte";
import { preselectSettingsDomain } from "./libs/settingsDomain";
import { destroyPanelTip } from "./libs/panelTip";
import { DestroyManager } from "./libs/destroyer";
import { loadCss, uninstallOcclusionPeek } from "./cssStyle";
import { tomatoClock } from "./TomatoClock";
import { toolbarBox } from "./ToolbarBox";
import { cardBox, CardBox用选中的行创建超级块超级块制卡取消制卡 } from "./CardBox";
import { titleRiffBox } from "./TitleRiffBox";
import { riffNumberBox } from "./RiffNumberBox";
import { installReadonlyHotkeyBridge, uninstallReadonlyHotkeyBridge } from "./libs/readonlyHotkey";
import { cpBox } from "./CpBox";
import { pairBarBox } from "./PairBarBox";
import { backLinkBottomBox } from "./BackLinkBottomBox";
import { navFloatBox, NavFloatBox } from "./NavFloat";
import { tag2RefBox } from "./Tag2RefBox";
import { spaceRefBox } from "./SpaceRefBox";
import { punctTidyBox } from "./PunctTidyBox";
import { bindLifelogContentSync, getTargetID, noteBox, requestIdeaIntervalCalc } from "./NoteBox";
import { quickNoteBox } from "./QuickNote";
import { bindShorthandRelay, relayShorthands } from "./libs/shorthandRelay";
import { listBox } from "./ListBox";
import { aiBox } from "./AIBox";
import { agentBox } from "./AgentBox";
import { ensureTomatoAgentIcon } from "./agentIcon";
import { OpenAIClient, buildMessages, appendChunk, stripThinkTag, getOfficialConfig, diagnoseAIAsync } from "./libs/openAI";
import { imgBox } from "./ImgBox";
import { fastNoteBox } from "./FastNoteBox";
import * as plugin from "siyuan";
import { addSelectionBtnsDesktop, addSelectionBtnsMobile, aiBoxCheckbox, aiBoxMenuShow, aiBoxPrompts, aiPanelCheckbox, agentMaxTurns, agentReviewEdit, agentReviewRunJs, agentKnowledgeDocs, agentSkillDocs, agentHistoryMsgs, agentDocSnapshotLimit, punctTidyEnable, punctTidyExtRules, punctTidyCustomMap, auto_card_priority, avoiding_cloud_synchronization_conflicts, awaysExitFocusStore, back_link_concept_fold, back_link_copy, back_link_dailynote_off, back_link_default_off, back_link_embed, back_link_goto_bottom_btn, back_link_max_size, back_link_mention_count, back_link_move_here, back_link_move_to_dailynote, back_link_move_with_backlink, back_link_passup_heading, back_link_passup_quote, back_link_passup_super, back_link_protyle_height, back_link_ref, back_link_refresh_off, back_link_remove_refs, bk_refresh_interval_sec, bk_visible_only, bigReloadTopbar, back_link_show_path, back_link_follow_width, backLinkBottomBoxCheckbox, bk启用禁用文档的底部反链menu, card_priority_slider_hide, card_priority_stopBtn_hide, cardBoxAddConcepts, cardBoxCheckbox, cardBoxReviewDocMenu, cardBoxReviewTitleBtn, cardBoxRiffNumber, refCleanMenu, cardBoxSpradEvenlyPostpone, cardBoxDelayDays, cardBoxDeleteNoConfirm, cardBoxSuperCard, cardPriorityBoxAutoHide, cardPriorityBoxCheckbox, cardPriorityBoxPostponeCardMenu, cardPriorityBoxPriorityMenu, cardPriBarPos, cardPriorityBoxSpradDelayMenu, commentBoxAddFlashCard, commentBoxAnnoBg, commentBoxAnnoDraftNotebook, commentBoxAnnoLineType, commentBoxAnnoMarkStyle, commentBoxBackwardRef, commentBoxAnnotations, commentBoxCheckbox, commentBoxForwardRef, commentBoxAnnoUnderlineThickness, commentBoxMaxProtyleHeight, commentBoxMenu, commentBoxAnnoToolbar, commentBoxShowID, commentBoxStaticOutlink, commentBoxPanelSkin, commentBoxAnnoEditorMode, commentBoxAnnoEditorFontSize, commentBoxAnnoViewFontSize, commentBoxAnnoReplyFontSize, commentBoxAnnoQuoteFontSize, commentBoxAnnoNearby, commentBoxAnnoCardOpacity, commentBoxAnnoBelow, commentBoxAnnoBlock, commentBoxAnnoLeaderStyle, commentBoxVirtualRef,  cssFlashThoughts, cssFlashThoughtsTask, cssHomeEndIconLeft, cssListBackgound, cssNattyList, cssRefAsTags, cssRefEffect, cssRefSquareBrackets, cssRefStyle, cssShowFlashCardBlank, cssShowHomeEndIcon, cssShowMemo, uiCleanTabClose, uiCleanTabBarBtns, uiCleanTopbarStatus, uiCleanEmptyHelp, uiCleanDocTreeBadge, uiCleanDocTreeCompact, dailyNoteBoxCheckbox, dailyNoteCopyAnchorMode, dailyNoteCopyAnchorText, dailyNoteCopyFlashCard, dailyNoteCopyFlashMenu, dailyNoteCopyFragment, dailyNoteCopyFragmentPlain, dailyNoteCopyInsertPR, dailyNoteCopyMenu, dailyNoteCopyShowPath, dailyNoteCopySimple, dailyNoteCopyTarget, dailyNoteCopyTargetDoc, dailyNoteCopyUpdateBG, dailyNoteCopyUseRef, dailyNoteGoToBottom, dailyNoteGoToBottomMenu, dailyNoteMoveToBottom, dailyNotetopbarleft, dailyNotetopbarright, flashThoughtsBlurClose, dailyNoteReviewTopbar, quickNoteCheckbox, quickNoteOpenMode, quickNoteRect, dbBkBoxCheckbox, dbBkBoxHideDatetime, dbBkBoxMaxBacklinkSize, dbBkBoxRefreshMenu, dbBkBoxMenuTools, dont_break_list, fastNoteBoxAdd2Flashcard, fastNoteBoxCheckbox, fastNoteBoxDelAfterCreating, fastNoteBoxDisableBK, flash_thoughts_2_top, flash_thoughts_target_file, flashThoughtUseDialog, shorthandRelayEnabled, shorthandRelayMobileHinted, shorthandRelayPathTpl, flashStatTag, flashBlockForm, ideaIntervalMode, flashRelayByTime, graphAddTopbarIcon, graphBoxCheckbox, graphDefaultExpandLevel, graphHideStructEdges, graphMaxAllBlocks, graphMaxPBlocks, graph定位到图中的节点Menu, graph打开块关系图Menu, imgBoxCheckbox, imgBoxShowMenu, imgOverlayCheckbox, keepLazyLoadStore, linkBoxAttrIconOnHide, linkBoxBilinkMenu,  linkBoxLnkTitle,  linkBoxSyncBlockAuto, linkBoxSyncScanDeep, linkBoxSyncHref, linkBoxSyncRef, linkBoxUseLnkOrRef, pairBarEnabled, pairBarDefaultFunc, pairBarLastFunc, pairBarLastSrcID, pairBarEntryHotkey, pairBarEntryIconMenu, pairBarEntryMenu, pairBarEntryStatus, listBoxCheckbox, mindWireBlockWire, mindWireCheckbox, mindWireColorfull, mindWireDocMenu, mindWireDynamicLine, mindWireEnable, mindWireGlobalMenu, mindWireHoverBar, mindWireLine, mindWireStarRefOnly, mindWireWordWire, quickColorEnable, quickColor1, quickColor2, quickColor3, quickColor4, readingFloatBar, readingFloatBallHidden, readingAdd2Card, readingFloatBallPos, readingPointPerDoc, mixBoxCheckbox, mixBoxPinyin, noteBoxAllKinds, noteBoxCheckbox, noteBoxMobileSync, readingAddDeleteMenu, readingAddJumpMenu, readingAddRPmenu, readingPointBoxCheckbox, readingShowAllFolders, readingStatusBar, readingTopBar, showDocAttrs, spaceRefEnabled, spaceRefLinkType, storeCopyStdMD, storeFillMemoMenu, storeInsertXml, storeMergeDoc, storeMoveDocContentHere, storeNoteBox_fastnote, storeNoteBox_keep, storeNoteBox_noteAreaText, storeNoteBox_pin, storeNoteBox_recentText, storeNoteBox_selectedNotebook, storeNoteBox_selectedNoteType, storeOpenRefsClick, storeOpenRefsMenu, storeRefreshStaticBkLnk, tag2RefBoxCheckbox, tag2RefSearchLnk, tag2RefSearchRef, tag_to_ref_add_card, tag_to_ref_add_pinyin, tomato_clocks, tomato_clocks_change_bg, tomato_clocks_change_bg_dark, tomato_clocks_force_dialog, tomato_clocks_force_notice, tomato_clocks_opacity, tomato_clocks_position_right, tomato_clocks_loop, tomato_clocks_break, tomato_clocks_notice, tomato_clocks_focus, tomato_microbreak, tomato_microbreak_min, tomato_microbreak_max, tomato_microbreak_duration, tomato_microbreak_dialog, tomato_microbreak_notice, tomato_microbreak_notification, tomatoClockCheckbox, copyIdCheckbox, foldCmdCheckbox, toolbarEN2CHBtn, toolbarlocatedoc, toolbarrefreshVr, toolbarspacerepeat, toolbarTidy, userID, userToken, licenseCloudSynced, claimActive, annoCollectScope, annoCollectDest, annoCollectTargetDoc, annoCollectAnchor, annoCollectColor, annoAutoArchive, mindWireWidth, cssSuperBlockBorder, cardPrioritySetPriInterval, foldTypes, foldTypesSuperBlock, foldTypesBLOCKQUOTE, foldTypesNODE_LIST, foldTypesNODE_TABLE, foldTypesNODE_HEADING, tomato_clocks_audio, exportPath, exportIntervalSec, exportCleanFiles, markdownExportBoxCheckbox, exportWhiteList, exportBlackList, hiddenMenuItems, commandToggles, markdownExportPics, exportCleanPath, exportIntervalSecOn, exportCleanFilesOn, floatingballEnable, floatingballDocList, floatingballKeyboardList, floatingballBallList, floatingballDocMenu, prefixArticlesEnable, prefixArticlesMenu, dailyNoteMoveLeaveLnk, prefixArticlesSoftLimit, fastNoteBoxDocPrefix, floatingballDocTabMenu, floatingballDocOpenBottom, floatingballKeepBall, prefixArticlesTagsShow, prefixArticlesTagsGroup, exportPathWin, knowledgeBoxCheckbox, knowledgeMenu, exportFilesMenu, knowledgeAutoSyncMin, zhipuApiKey, zhipuKbName, cardBoxSettingsShow, cardBoxCardtab, card_refresh_visible_only, foldTypesNODE_listITEM, deleteBlocksMenu, toolbarTidyExt, superRefBoxCheckBox, superRefBoxGlobalFixMenu, superRefBoxGlobalLnkMenu, blockEditorMenu, blockEditorBox, qeFloatBall, qeBallPos, blockEditorSideLayout, blockEditorSideRatio, bkFloatPanelOpen, bkFloatBallHidden, graphFloatPanelOpen, graphFloatBallHidden, bkFloatPanelGeo, floatBallPos, navHistory, quickNoteDraft, exportWL4All, getNavSourceBlock, navSourceBlock, refEffectFromLegacy, anchorModeFromLegacy, settingsSaveAllowed, back_link_float, back_link_float_ball_stay, graph_float, graphFloatJumpClose, graphShowNumbers, graphShowAllViewModes, graph标记此块Menu, graphBlockMarkBar, nav_compass_desktop, nav_compass_mobile, nav_compass_scheme, nav_compass_flip, nav_compass_bf_balls, nav_compass_bf_keys } from "./libs/stores";import { dbBkBox } from "./DbBkBox";
import { graphBox } from "./GraphBox";
import { destroyGraphPreview } from "./libs/graphPreview";
import { resetKey, verifyKeyTomato, lastVerifyResult } from "./libs/user";
import { commentBox } from "./CommentBox";
import { teardownAnnoOverview } from "./annoOverviewBox";
import { annotations, applyAnnoVisual } from "./Annotations";
import { initAnnoDraftNotebookDefault } from "./libs/annoDraft";
import { registerAnnoChatRender } from "./annoChatRender";
import { registerReadingPointCardRender } from "./readingPointCardRender";
import { registerAnnoNoteRender } from "./annoNoteRender";
import { BaseTomatoPlugin } from "./libs/BaseTomatoPlugin";
import { addSelectionButton, exportAsOneFile, importMD, initDocNavigator, mergeDocMenuListener, addComment2Sup } from "./exportFiles";import { getDocTracer } from "./libs/docUtils";
import { addFoldCmd, addFoldingAttrBarBtns } from "./fold";
import { tomatoSettingsOpenHK, tomatoBigReloadHK, tomatoCommentSwitchHK } from "./libs/entryHotkeys";
import { gatedAddCommand } from "./libs/cmdGate";
import { pruneStaleCommandToggles } from "./libs/commandGroups";
import { mindWire } from "./MindWire";
import { quickColor } from "./QuickColor";
// winHotkey import 随注释切换常量迁 entryHotkeys.ts 退役（gfloatnav）
import { markdownExportBox } from "./MarkdownExportBox";
import { loadFloatingBall, sweepFloatingBalls } from "./FloatingBall";
import { setGlobal } from "stonev5-utils";
import { initPrefixArticles, prefixArticlesOnunload } from "./PrefixArticles";
import { initKnowledgeBox, knowledgeBoxOnunload } from "./KnowledgeBox";
import { mount, unmount } from "svelte";
import { superRefBox } from "./SuperRefBox";
import { blockEditor } from "./BlockEditor";

// 更新日志按年拆分存储（src/changelog/<年>.json，当年文件追加、往年冻结），此处组装倒序全集
const changelog = [...changelog2026, ...changelog2025];

// 开着的设置面板收尾登记：官方 destroyPlugin 清单不含插件 Dialog，重载残留由 onunload
// 主动摘（□2 e2e settings 场景照出，□3 修复）；关窗即摘登记
let settingsPanelCloser: (() => void) | null = null;

function loadStore(plugin: BaseTomatoPlugin) {
    userToken.load(plugin);
    userID.load(plugin);
    licenseCloudSynced.load(plugin);
    claimActive.load(plugin);
    navSourceBlock.load(plugin);
    blockEditorBox.load(plugin);
    blockEditorMenu.load(plugin);
    qeFloatBall.load(plugin);
    qeBallPos.load(plugin);
    // lsfix 2026-10-13 家族战役：块编辑器侧边布局/侧栏比例（原 localStorage，桌面端跨重启必丢）
    blockEditorSideLayout.load(plugin);
    blockEditorSideRatio.load(plugin);
    superRefBoxCheckBox.load(plugin);
    superRefBoxGlobalLnkMenu.load(plugin);
    superRefBoxGlobalFixMenu.load(plugin);
    toolbarTidyExt.load(plugin);
    punctTidyEnable.load(plugin);
    punctTidyExtRules.load(plugin);
    punctTidyCustomMap.load(plugin);
    deleteBlocksMenu.load(plugin);
    foldTypesNODE_listITEM.load(plugin);
    cardBoxSettingsShow.load(plugin);
    cardBoxCardtab.load(plugin);
    card_refresh_visible_only.load(plugin);
    floatingballDocTabMenu.load(plugin);
    prefixArticlesTagsShow.load(plugin);
    prefixArticlesTagsGroup.load(plugin);
    fastNoteBoxDocPrefix.load(plugin);
    prefixArticlesSoftLimit.load(plugin);
    dailyNoteMoveLeaveLnk.load(plugin);
    prefixArticlesMenu.load(plugin);
    prefixArticlesEnable.load(plugin);
    knowledgeBoxCheckbox.load(plugin);
    knowledgeMenu.load(plugin);
    exportFilesMenu.load(plugin);
    knowledgeAutoSyncMin.load(plugin);
    zhipuApiKey.load(plugin);
    zhipuKbName.load(plugin);
    floatingballDocMenu.load(plugin);
    floatingballKeyboardList.load(plugin);
    floatingballDocList.load(plugin);
    floatingballBallList.load(plugin);
    floatingballEnable.load(plugin);
    floatingballDocOpenBottom.load(plugin);
    floatingballKeepBall.load(plugin);
    readingFloatBar.load(plugin);
    readingFloatBallHidden.load(plugin);
    readingAdd2Card.load(plugin);
    readingPointPerDoc.load(plugin);
    readingFloatBallPos.load(plugin);
    // 速记器三键（qn-actions □2 补漏：checkbox/openMode 上一棒漏登记=set() 静默早退
    // 设置面板切换无效；rect=□2 三可调记忆）
    quickNoteCheckbox.load(plugin);
    quickNoteOpenMode.load(plugin);
    quickNoteRect.load(plugin);
    // lsfix 2026-10-13 家族战役：小窗草稿（原 localStorage quicknote-draft，经
    // BroadcastChannel 协议中转——quicknote.html 是零插件加载的独立小窗）
    quickNoteDraft.load(plugin);
    mindWireWordWire.load(plugin);
    mindWireBlockWire.load(plugin);
    mindWireHoverBar.load(plugin);
    // 划词快捷颜色（QuickColor.ts）五个设置项：漏登记=改了设置不生效、重启丢
    quickColorEnable.load(plugin);
    quickColor1.load(plugin);
    quickColor2.load(plugin);
    quickColor3.load(plugin);
    quickColor4.load(plugin);
    markdownExportPics.load(plugin);
    exportCleanPath.load(plugin);
    exportCleanFilesOn.load(plugin);
    exportIntervalSecOn.load(plugin);
    exportBlackList.load(plugin);
    exportWL4All.load(plugin);
    exportWhiteList.load(plugin);
    hiddenMenuItems.load(plugin);
    commandToggles.load(plugin);
    annoCollectScope.load(plugin);
    annoCollectDest.load(plugin);
    annoCollectTargetDoc.load(plugin);
    annoCollectAnchor.load(plugin);
    annoCollectColor.load(plugin);
    annoAutoArchive.load(plugin);
    exportIntervalSec.load(plugin);
    exportCleanFiles.load(plugin);
    exportPath.load(plugin);
    exportPathWin.load(plugin);
    tomato_clocks_audio.load(plugin);
    foldTypesNODE_HEADING.load(plugin);
    foldTypesNODE_TABLE.load(plugin);
    foldTypesBLOCKQUOTE.load(plugin);
    foldTypesNODE_LIST.load(plugin);
    foldTypesSuperBlock.load(plugin);
    cardPrioritySetPriInterval.load(plugin);
    foldTypes.load(plugin);
    mindWireColorfull.load(plugin);
    mindWireWidth.load(plugin);
    cssSuperBlockBorder.load(plugin);
    mindWireLine.load(plugin);
    mindWireDocMenu.load(plugin);
    mindWireGlobalMenu.load(plugin);
    mindWireEnable.load(plugin);
    mindWireStarRefOnly.load(plugin);
    mindWireDynamicLine.load(plugin);
    mindWireCheckbox.load(plugin);
    addSelectionBtnsMobile.load(plugin);
    addSelectionBtnsDesktop.load(plugin);
    cardBoxSuperCard.load(plugin);
    dailyNotetopbarleft.load(plugin);
    dailyNotetopbarright.load(plugin);
    // □4/□5 后补登记（2026-09-06 □5 e2e 实锤：漏登记=plugin 闭包不绑定，set/write 全
    // 静默跳过——□4 失焦自动关开关当时随写随丢、每次启动重置默认；粘滞目标落不了盘同因）
    flashThoughtsBlurClose.load(plugin);
    dailyNoteReviewTopbar.load(plugin);
    tag2RefSearchRef.load(plugin);
    toolbarlocatedoc.load(plugin);
    toolbarrefreshVr.load(plugin);
    tag2RefSearchLnk.load(plugin);
    toolbarspacerepeat.load(plugin);
    dbBkBoxRefreshMenu.load(plugin);
    dbBkBoxMenuTools.load(plugin);
    readingAddDeleteMenu.load(plugin);
    readingAddJumpMenu.load(plugin);
    readingAddRPmenu.load(plugin);
    bk启用禁用文档的底部反链menu.load(plugin);
    linkBoxBilinkMenu.load(plugin);
    graph定位到图中的节点Menu.load(plugin);
    graph打开块关系图Menu.load(plugin);
    graphAddTopbarIcon.load(plugin);
    dailyNoteCopyMenu.load(plugin);
    dailyNoteGoToBottomMenu.load(plugin);
    aiBoxMenuShow.load(plugin);
    imgBoxShowMenu.load(plugin);
    commentBoxMenu.load(plugin);
    commentBoxAnnoToolbar.load(plugin);
    cardPriorityBoxPostponeCardMenu.load(plugin);
    cardPriorityBoxPriorityMenu.load(plugin);
    cardPriorityBoxSpradDelayMenu.load(plugin);
    // 引用效果迁移：cssRefEffect 无存量值时从旧双开关推导（style 开→shadow、括号开→brackets、
    // 双开→shadow 与旧实际渲染一致）；.set 只写内存——未持久化也幂等，每次启动重跑无副作用
    const hasRefEffect = (plugin.settingCfg as any)?.cssRefEffect != null;
    cssRefStyle.load(plugin);
    cssRefSquareBrackets.load(plugin);
    cssRefEffect.load(plugin);
    if (!hasRefEffect) {
        cssRefEffect.set(refEffectFromLegacy(cssRefStyle.get() === true, cssRefSquareBrackets.get() === true));
    }
    showDocAttrs.load(plugin);
    cssNattyList.load(plugin);
    cssListBackgound.load(plugin);
    cssRefAsTags.load(plugin);
    cssShowMemo.load(plugin);
    cssShowFlashCardBlank.load(plugin);
    cssShowHomeEndIcon.load(plugin);
    cssHomeEndIconLeft.load(plugin);
    uiCleanTabClose.load(plugin);
    uiCleanTabBarBtns.load(plugin);
    uiCleanTopbarStatus.load(plugin);
    uiCleanEmptyHelp.load(plugin);
    uiCleanDocTreeBadge.load(plugin);
    uiCleanDocTreeCompact.load(plugin);
    keepLazyLoadStore.load(plugin);
    awaysExitFocusStore.load(plugin);
    graphBoxCheckbox.load(plugin);
    graphMaxPBlocks.load(plugin);
    graphMaxAllBlocks.load(plugin);
    graphHideStructEdges.load(plugin);
    graphShowNumbers.load(plugin);
    graphShowAllViewModes.load(plugin); // graphmind □6：视图收敛开关（漏登=set/write 全静默无效）
    graph标记此块Menu.load(plugin);
    graphBlockMarkBar.load(plugin);
    graph_float.load(plugin);
    graphFloatJumpClose.load(plugin);
    graphDefaultExpandLevel.load(plugin);
    // graphmind □4：graphDefaultExpandLevel 口径迁移（读时一次）——旧口径=折叠起点
    // （值 N 实显 N-1 级），新口径=「显示到第 N 级标题」（工具栏级数选择器同源）。
    // 合法旧数字 1/2/3 字面保留按新口径解释（新口径兑现「展开层级 N」的字面承诺，
    // 比旧实况多显一级=脑图骨架意图）；坏值归一默认档。.set 只写内存幂等
    // （cssRefEffect 迁移同款纪律）——任意设置保存搭车落盘。
    // graphrelayout □7：合法集加 "auto"（自适应最高标题级，新默认）；坏值归一目标
    // headings→auto 同步换挡。盘上有值的存量档（含显式 headings）一律尊重不迁移。
    {
        const lv = graphDefaultExpandLevel.get();
        if (!["auto", "1", "2", "3", "4", "5", "6", "all", "headings"].includes(lv)) {
            graphDefaultExpandLevel.set("auto");
        }
    }
    tomatoClockCheckbox.load(plugin);
    tomato_clocks.load(plugin);
    tomato_clocks_force_dialog.load(plugin);
    tomato_clocks_force_notice.load(plugin);
    tomato_clocks_change_bg.load(plugin);
    tomato_clocks_change_bg_dark.load(plugin);
    tomato_clocks_position_right.load(plugin);
    tomato_clocks_opacity.load(plugin);
    tomato_clocks_loop.load(plugin);
    tomato_clocks_break.load(plugin);
    tomato_clocks_notice.load(plugin);
    tomato_clocks_focus.load(plugin);
    tomato_microbreak.load(plugin);
    tomato_microbreak_min.load(plugin);
    tomato_microbreak_max.load(plugin);
    tomato_microbreak_duration.load(plugin);
    tomato_microbreak_dialog.load(plugin);
    tomato_microbreak_notice.load(plugin);
    tomato_microbreak_notification.load(plugin);
    toolbarEN2CHBtn.load(plugin);
    toolbarTidy.load(plugin);
    readingPointBoxCheckbox.load(plugin);
    readingTopBar.load(plugin);
    readingStatusBar.load(plugin);
    readingShowAllFolders.load(plugin);
    cardBoxCheckbox.load(plugin);
    cardBoxAddConcepts.load(plugin);
    cardBoxSpradEvenlyPostpone.load(plugin);
    cardBoxDelayDays.load(plugin);
    cardBoxDeleteNoConfirm.load(plugin);
    cardBoxReviewDocMenu.load(plugin);
    cardBoxReviewTitleBtn.load(plugin);
    cardBoxRiffNumber.load(plugin);
    refCleanMenu.load(plugin);
    cardPriorityBoxCheckbox.load(plugin);
    cardPriorityBoxAutoHide.load(plugin);
    cardPriBarPos.load(plugin);
    auto_card_priority.load(plugin);
    card_priority_slider_hide.load(plugin);
    card_priority_stopBtn_hide.load(plugin);
    linkBoxAttrIconOnHide.load(plugin);
    linkBoxSyncHref.load(plugin);
    linkBoxSyncRef.load(plugin);
    linkBoxSyncBlockAuto.load(plugin);
    linkBoxSyncScanDeep.load(plugin);
    linkBoxLnkTitle.load(plugin);
    linkBoxUseLnkOrRef.load(plugin);
    pairBarEnabled.load(plugin);
    pairBarDefaultFunc.load(plugin);
    pairBarLastFunc.load(plugin);
    pairBarLastSrcID.load(plugin);
    pairBarEntryHotkey.load(plugin);
    pairBarEntryStatus.load(plugin);
    pairBarEntryMenu.load(plugin);
    pairBarEntryIconMenu.load(plugin);
    dailyNoteBoxCheckbox.load(plugin);
    dailyNoteGoToBottom.load(plugin);
    dailyNoteMoveToBottom.load(plugin);
    dailyNoteCopySimple.load(plugin);
    dailyNoteCopyFragment.load(plugin);
    dailyNoteCopyAnchorText.load(plugin);
    dailyNoteCopyUseRef.load(plugin);
    // A3 锚三态迁移（A 组 2026-10-11）：旧布尔 → ref/href 一次性推导。has-stored 守卫必须
    // 在新键 load 之前取（load 会把默认值写进 cfg）；.set 只写内存幂等，未持久化也每次
    // 启动重跑无副作用，一旦用户在面板改过即持久化命中守卫（cssRefEffect 迁移同款）。
    // ⚠不回写旧键（dailyNoteCopyFlashCard 手法不适用）：布尔双真值无安全哨兵值，回写
    // false 会在用户改 none 后的下轮启动把档位顶回 href——旧键留盘只作读源
    const hasAnchorMode = (plugin.settingCfg as any)?.dailyNoteCopyAnchorMode != null;
    dailyNoteCopyAnchorMode.load(plugin);
    dailyNoteCopyTarget.load(plugin);
    dailyNoteCopyTargetDoc.load(plugin);
    dailyNoteCopyFragmentPlain.load(plugin);
    if (!hasAnchorMode) {
        dailyNoteCopyAnchorMode.set(anchorModeFromLegacy(dailyNoteCopyUseRef.get() === true));
    }
    dailyNoteCopyUpdateBG.load(plugin);
    dailyNoteCopyInsertPR.load(plugin);
    dailyNoteCopyShowPath.load(plugin);
    dailyNoteCopyFlashCard.load(plugin);
    dailyNoteCopyFlashMenu.load(plugin);
    // 一次性迁移（2026-10-04 双菜单改造，幂等）：老键 dailyNoteCopyFlashCard true → 开
    // 新键 dailyNoteCopyFlashMenu 并回写老键 false；不回写老键=用户日后关菜单项会被
    // 残留旧值顶回（下次启动再迁移回来）。loadStore 同步上下文，write 落盘 fire-and-forget
    if (dailyNoteCopyFlashCard.get()) {
        dailyNoteCopyFlashMenu.set(true);
        dailyNoteCopyFlashCard.set(false);
        void dailyNoteCopyFlashCard.write(false);
    }
    markdownExportBoxCheckbox.load(plugin);
    imgOverlayCheckbox.load(plugin);
    backLinkBottomBoxCheckbox.load(plugin);
    back_link_max_size.load(plugin);
    back_link_mention_count.load(plugin);
    back_link_default_off.load(plugin);
    back_link_dailynote_off.load(plugin);
    back_link_refresh_off.load(plugin);
    bk_refresh_interval_sec.load(plugin);
    bk_visible_only.load(plugin);
    bigReloadTopbar.load(plugin);
    copyIdCheckbox.load(plugin);
    foldCmdCheckbox.load(plugin);
    back_link_goto_bottom_btn.load(plugin);
    back_link_float.load(plugin);
    back_link_float_ball_stay.load(plugin);
    // lsfix 2026-10-13 家族战役：悬浮反链/悬浮图/罗盘族记忆迁移（原 localStorage 桌面端
    // 跨重启必丢）——面板开合重开态×2、球显隐意图×2、共用面板几何、三球位置字典
    //（floatBallPos 键=原 lsKey，BkFloatBall/NavCompass 调用方零改动；旧档收编在消费侧）
    bkFloatPanelOpen.load(plugin);
    bkFloatBallHidden.load(plugin);
    graphFloatPanelOpen.load(plugin);
    graphFloatBallHidden.load(plugin);
    bkFloatPanelGeo.load(plugin);
    floatBallPos.load(plugin);
    // navcompass（2026-10-11）：十字罗盘导航——分端启用+方向流派+翻页模式（设置四步第 3 步）
    nav_compass_desktop.load(plugin);
    nav_compass_mobile.load(plugin);
    nav_compass_scheme.load(plugin);
    nav_compass_flip.load(plugin);
    nav_compass_bf_balls.load(plugin);
    nav_compass_bf_keys.load(plugin);
    // lsfix 2026-10-13 家族战役：罗盘浏览轨迹（原 localStorage sy-tomato-plugin__nav-history-v1；
    // 写频高，消费侧 navHistory.ts 须防抖落盘——见 stores.ts navHistory 注释两难说明）
    navHistory.load(plugin);
    back_link_concept_fold.load(plugin);
    back_link_copy.load(plugin);
    back_link_move_to_dailynote.load(plugin);
    back_link_remove_refs.load(plugin);
    back_link_embed.load(plugin);
    back_link_ref.load(plugin);
    back_link_move_here.load(plugin);
    back_link_move_with_backlink.load(plugin);
    back_link_protyle_height.load(plugin);
    back_link_show_path.load(plugin);
    back_link_follow_width.load(plugin);
    back_link_passup_heading.load(plugin);
    back_link_passup_quote.load(plugin);
    back_link_passup_super.load(plugin);
    imgBoxCheckbox.load(plugin);
    dbBkBoxCheckbox.load(plugin);
    dbBkBoxMaxBacklinkSize.load(plugin);
    dbBkBoxHideDatetime.load(plugin);
    mixBoxCheckbox.load(plugin);
    mixBoxPinyin.load(plugin);
    storeMergeDoc.load(plugin);
    storeMoveDocContentHere.load(plugin);
    storeRefreshStaticBkLnk.load(plugin);
    storeInsertXml.load(plugin);
    storeFillMemoMenu.load(plugin);
    storeOpenRefsMenu.load(plugin);
    storeOpenRefsClick.load(plugin);
    storeCopyStdMD.load(plugin);
    tag2RefBoxCheckbox.load(plugin);
    spaceRefEnabled.load(plugin);
    spaceRefLinkType.load(plugin);
    tag_to_ref_add_card.load(plugin);
    tag_to_ref_add_pinyin.load(plugin);
    noteBoxCheckbox.load(plugin);
    noteBoxMobileSync.load(plugin);
    noteBoxAllKinds.load(plugin);
    avoiding_cloud_synchronization_conflicts.load(plugin);
    flash_thoughts_2_top.load(plugin);
    cssFlashThoughts.load(plugin);
    cssFlashThoughtsTask.load(plugin);
    flashThoughtUseDialog.load(plugin);
    flash_thoughts_target_file.load(plugin);
    shorthandRelayEnabled.load(plugin);
    shorthandRelayMobileHinted.load(plugin);
    shorthandRelayPathTpl.load(plugin);
    flashStatTag.load(plugin);
    flashBlockForm.load(plugin);
    ideaIntervalMode.load(plugin);
    flashRelayByTime.load(plugin);
    listBoxCheckbox.load(plugin);
    dont_break_list.load(plugin);
    aiBoxCheckbox.load(plugin);
    aiBoxPrompts.load(plugin);
    aiPanelCheckbox.load(plugin);
    agentMaxTurns.load(plugin);
    agentReviewEdit.load(plugin);
    agentReviewRunJs.load(plugin);
    agentKnowledgeDocs.load(plugin);
    agentSkillDocs.load(plugin);
    agentHistoryMsgs.load(plugin);
    agentDocSnapshotLimit.load(plugin);
    fastNoteBoxCheckbox.load(plugin);
    fastNoteBoxDisableBK.load(plugin);
    fastNoteBoxAdd2Flashcard.load(plugin);
    fastNoteBoxDelAfterCreating.load(plugin);
    commentBoxCheckbox.load(plugin);
    commentBoxMaxProtyleHeight.load(plugin);
    commentBoxAnnoUnderlineThickness.load(plugin);
    commentBoxAnnoMarkStyle.load(plugin);
    commentBoxAnnoLineType.load(plugin);
    commentBoxAnnoBg.load(plugin);
    applyAnnoVisual();
    commentBoxForwardRef.load(plugin);
    commentBoxBackwardRef.load(plugin);
    commentBoxVirtualRef.load(plugin);
    commentBoxAnnotations.load(plugin);
    commentBoxAddFlashCard.load(plugin);
    commentBoxShowID.load(plugin);
    commentBoxStaticOutlink.load(plugin);
    commentBoxPanelSkin.load(plugin);
    commentBoxAnnoEditorMode.load(plugin);
    commentBoxAnnoEditorFontSize.load(plugin);
    commentBoxAnnoViewFontSize.load(plugin);
    commentBoxAnnoReplyFontSize.load(plugin);
    commentBoxAnnoQuoteFontSize.load(plugin);
    commentBoxAnnoNearby.load(plugin);
    commentBoxAnnoLeaderStyle.load(plugin);
    commentBoxAnnoCardOpacity.load(plugin);
    commentBoxAnnoBelow.load(plugin);
    commentBoxAnnoBlock.load(plugin);

    storeNoteBox_selectedNoteType.load(plugin, plugin.settingCfg);
    storeNoteBox_keep.load(plugin, plugin.settingCfg);
    storeNoteBox_pin.load(plugin, plugin.settingCfg);
    storeNoteBox_recentText.load(plugin, plugin.settingCfg);
    storeNoteBox_noteAreaText.load(plugin, plugin.settingCfg);
    storeNoteBox_selectedNotebook.load(plugin, plugin.settingCfg);
    storeNoteBox_fastnote.load(plugin, plugin.settingCfg);
    commentBoxAnnoDraftNotebook.load(plugin, plugin.settingCfg);
}

// 入口快捷键常量已迁 libs/entryHotkeys.ts（featgate □1：注册表 commandGroups 引用需根除
// index↔IndexConf 循环 import），ConfGeneral 与 commandGroups 同道引用
// ctrl+alt+y 占用、H 撞 macOS hide-others），全仓 winHotkey 清单无冲突
// 注释切换常量同迁 entryHotkeys（gfloatnav 09-19：ConfEditorTools 键帽行引用避环）

export default class ThePlugin extends BaseTomatoPlugin {
    constructor(options: any) {
        super(options)
        setGlobal(TomatoPluginInstance, this)
        this.loadStore = loadStore;

        if (window.tomato_zZmqus5PtYRi == null)
            window.tomato_zZmqus5PtYRi = {} as any

        this.clean()

        // □5 review P2-6：首发 loadData 也吞 reject——垂死代 410 会把 taskCfg 打挂截断 onload 链
        this.taskCfg = this.loadData(STORAGE_SETTINGS).catch(() => undefined).then(async cfg => {
            // □1 annofeed0917（陆杰 09-17 反复失效反馈）：loadData 取数失败不 reject 而是
            // resolve 缓存空串（内核 API.ts 实锤：fetchPost 错误回调 resolve this.data[name]，
            // 首读=""），重装卸载窗口内核忙时瞬态失败会把整份设置打成 {} 全默认——批注总开关
            // 默认 false=面板/渲染链整族静默蒸发（用户形态：侧边栏丢失+快捷键无批注+锚点
            // 裸露原始串）。非对象读数按 150/400/1000ms 退避重试（review P2-5：内核忙窗口
            // 可能长于单次 300ms），重试本身吞 reject（review P2-1：垂死代 loadData 410
            // reject 会把 taskCfg 打挂截断 onload 链）；三连仍非对象才认默认并打点留痕。
            if (!utils.isObject(cfg)) {
                for (const delay of [150, 400, 1000]) {
                    debugLog("onload-chain", `settings 读数非对象（${typeof cfg}：${String(cfg).slice(0, 60)}），${delay}ms 后重试`);
                    await new Promise(r => setTimeout(r, delay));
                    cfg = await this.loadData(STORAGE_SETTINGS).catch(() => undefined);
                    if (utils.isObject(cfg)) break;
                }
                if (!utils.isObject(cfg)) {
                    debugLog("onload-chain", "settings 重试三连仍非对象——落全默认启动（批注等功能将静默关闭），排查 data/storage/petal/sy-tomato-plugin/tomato-settings.json");
                }
            }
            // □5 annofeed0917（□1 review P2-2 放大器收口）：装载成败标志——false 代（全默认启动）
            // 的整份保存会被 guardSaveSettings 拦下，防内存默认值覆盖盘上真设置
            this.settingsLoadedOk = utils.isObject(cfg);
            this.settingCfg = cfg;
            if (!utils.isObject(this.settingCfg)) {
                this.settingCfg = {} as TomatoSettings;
            }

            window.tomato_zZmqus5PtYRi['cardPriorityBox'] = cardPriorityBox;
            window.tomato_zZmqus5PtYRi.pairBar = pairBarBox;
            window.tomato_zZmqus5PtYRi.utils = utils;
            window.tomato_zZmqus5PtYRi.siyuan = siyuan;
            window.tomato_zZmqus5PtYRi.timeUtil = timeUtil;
            window.tomato_zZmqus5PtYRi.events = events;
            window.tomato_zZmqus5PtYRi.tools = tools;
            window.tomato_zZmqus5PtYRi.plugin = plugin;
            window.tomato_zZmqus5PtYRi.pluginInstance = this;
            window.tomato_zZmqus5PtYRi.agentTools = this.agentTools;
            window.tomato_zZmqus5PtYRi.pluginID = this.id;
            window.tomato_zZmqus5PtYRi.pluginConfig = this.settingCfg;
            window.tomato_zZmqus5PtYRi.api = {
                assets: assetsApi,
            };
            window.tomato_zZmqus5PtYRi.ai = {
                runAI: (text: string, anchorID: string) => aiBox.runAI(text, anchorID),
                buildMessages,
                createStream: (model: string, messages: any[]) => {
                    const aiCfg = getOfficialConfig();
                    if (!aiCfg) return null; // 未配置判空（getOfficialConfig 恒可 undefined，裸 .apiKey=TypeError）
                    const client = new OpenAIClient(aiCfg.apiKey, aiCfg.baseURL);
                    return client.createStreamPublic(model, messages);
                },
                appendChunk,
                stripThinkTag,
                diagnose: diagnoseAIAsync, // 问 AI 分态诊断（验收/排障通道）
            };
            loadStore(this);
            // 订单号信任制租约心跳（2026-09-25；2026-10-02 降频一天一查）：必须在 loadStore
            // 之后——userToken/claimActive 未灌值时启动会被「本地无码」守卫误拦（onload 同步段
            // 启动的旧位就是此竞态，首跳从未真正发出过）。到期续短码/转正换终身码；本地终身码、
            // claimActive !== true（严格门 2026-10-06：false=已探明无租约、null=历史残留用户
            // 零心跳——FC 探测流量费用主体清零）与终态（rejected/banned）不启动
            startClaimHeartbeat("tomato");
            setGlobal(TomatoPluginConfig, this.settingCfg)
            return this.settingCfg;
        });
        utils.tryFixCfg(this.name, STORAGE_SETTINGS);
    }

    // A 层工具前端门脸（ai-agent □1）：与 kernel MCP 同一份代码（src/libs/agentTools），
    // 装配即纯对象分配零 IO（构造期经 window 暴露即触发一次）；□5 内部面板与 window 命名空间共用
    private _agentTools?: ToolCaller;
    get agentTools(): ToolCaller {
        return this._agentTools ??= createFrontendToolCaller(this);
    }

    /** 官方划词工具条扩展（MindWire 后本仓第二用）：内核在插件构造（keymap 注册）与工具条
     *  构建/装载（applyPluginToolbar）两路调用，各 Box 恒附项——门禁与显隐交给各自的
     *  selectionchange 同步（MindWire syncWordWireToolbar / CommentBox syncAnnoToolbar /
     *  QuickColor syncQuickColorToolbar） */
    updateProtyleToolbar(toolbar: Array<string | plugin.IMenuItem>): Array<string | plugin.IMenuItem> {
        mindWire.updateProtyleToolbar(toolbar);
        // 快捷颜色四钮紧跟连线钮；手机、平板上不出现——它在 updateProtyleToolbar 里按前端形态自己
        // 决定追不追加（QuickColor.ts）
        quickColor.updateProtyleToolbar(toolbar);
        dailyNoteBox.updateProtyleToolbar(toolbar);
        return commentBox.updateProtyleToolbar(toolbar);
    }

    private clean() {
        window.tomato_zZmqus5PtYRi?.pluginInstance?.statusBarIcons?.forEach((e: HTMLElement) => {
            if (e.style) e.style.display = "none"
        });
        window.tomato_zZmqus5PtYRi?.pluginInstance?.topBarIcons?.forEach((e: HTMLElement) => {
            if (e.style) e.style.display = "none"
        });
        setTimeout(() => {
            const all = [...document.querySelectorAll(`div.dock__items > span[data-type^="${this.name}"]`)];
            const types = new Set(all.map(e => e.getAttribute(DATA_TYPE)));
            types.forEach(dt => {
                const dockIcons = [...document.querySelectorAll(`div.dock__items > span[data-type="${dt}"]`)]
                dockIcons.forEach((e: HTMLElement, idx) => {
                    if (e.style) {
                        if (idx == 0) {
                            e.style.display = ""
                        } else {
                            e.style.display = "none"
                            e.parentElement?.removeChild(e);
                        }
                    }
                });
            })
        }, 5000);
    }

    private blockIconEventBindThis = this.blockIconEvent.bind(this);

    /** □5 annofeed0917：设置装载成败（taskCfg then 定值；false=瞬态全默认代，保存须过闸） */
    settingsLoadedOk = true;

    /** □5 annofeed0917（□1 review P2-2 收口）：保存链守卫——读取曾失败的那代（settingsLoadedOk=false，
     *  内存 cfg 为全默认）在用户点「保存」时，先复读盘（□5 review P2-1：150/400/1000ms 同款退避，
     *  单发会被与装载期同款的瞬态空串击穿）：盘上真设置对象在世=拦截本次整份保存（防默认值覆盖
     *  真值）并就地热更自愈（syncSettingsFromDisk 灌回真值+刷 store——review P1-2：重开面板即真值态）；
     *  盘上无有效对象（真·全新/损坏）=放行建立基线并转正标志。两保存链（Setting confirmCallback /
     *  IndexConf save）+UpgradeBar onActivated 共用；65+ 单键写面走 settingFactory.write 的
     *  mergedSaveKey 合并通道（review P1-1，不硬拦单键意图）。 */
    async guardSaveSettings(): Promise<boolean> {
        if (this.settingsLoadedOk) return true;
        let disk: unknown;
        for (const delay of [0, 150, 400, 1000]) {
            if (delay) await new Promise(r => setTimeout(r, delay));
            disk = await this.loadData(STORAGE_SETTINGS).catch(() => undefined);
            if (disk !== null && typeof disk === "object" && !Array.isArray(disk)) break;
            debugLog("settings-guard", `复读盘非对象（${typeof disk}），退避后重试`);
        }
        if (settingsSaveAllowed(false, disk)) {
            debugLog("settings-guard", "读取曾失败且盘上无有效设置对象——放行本次保存作基线");
            this.settingsLoadedOk = true;
            return true;
        }
        debugLog("settings-guard", `读取曾失败且盘上真设置在世（${Object.keys(disk as object).length} 键）——已拦截本次保存，就地热更自愈`);
        await syncSettingsFromDisk(this, STORAGE_SETTINGS).catch(() => undefined);
        siyuan.pushMsg(tomatoI18n.设置读取异常未保存);
        return false;
    }

    /** navcompass（2026-10-11）：手机长按罗盘球 0.5s 的直达入口——预选十字罗盘设置域
     *  再开面板（IndexConf mount 恢复 navActive 即读到）；NavFloat 经 (plugin as any)
     *  调用，公开面 */
    public openNavCompassSettings() {
        preselectSettingsDomain("navcompass");
        this.openSettings();
    }

    private openSettings() {
        const dm = new DestroyManager();
        const id = newID();
        const dialog = new Dialog({
            title: " ", // 占位保住 header，真实标题按钮组创建后以节点形式挂入
            content: `<div id="${id}"></div>`,
            width: events.isMobile ? "90vw" : "min(700px, 92vw)",
            // 矮视口自适应上限（92vh）：固定 700px 在 <700px 高窗口上下裁切，保存 footer 只露边
            // （vision 实锤）——渐进 d070e212 min(880px,92vh) 同款
            height: events.isMobile ? "180svw" : "min(700px, 92vh)",
            destroyCallback: () => {
                dm.destroyBy("1")
                settingsPanelCloser = null;
            },
            hideCloseIcon: true,
        });
        // □3 统一 header：名+版本+Pro 徽标｜帮助菜单单图标钮+关闭钮；Help帮助/更新日志/
        // outline 保存钮退役（帮助收进菜单，保存走 footer「保存并关闭」）
        const header = buildSettingsHeader({
            title: tomatoI18n.番茄工具箱 + " · " + tomatoI18n.设置,
            version: "v" + pluginJson.version + "t",
            pro: lastVerifyResult() === true,
            onHelp: (e) => openHelpMenu(e, {
                usage: () => openHelpDialog("https://my.feishu.cn/docx/IWPcd438yoL3C6xHC0xcOXDKnmh?from=from_copylink", helpDocs),
                changelog: () => openChangelogDialog(changelog),
            }),
            onClose: () => dialog.destroy(),
        });
        dialog.element.querySelector(".b3-dialog__header")
            .replaceChildren(header.root);
        const d = mount(IndexConf, {
            target: dialog.element.querySelector("#" + id),
            props: {
                plugin: this,
                dm,
                proBadge: header.badge,
            }
        });
        dm.add("1", () => { dialog.destroy() })
        // Svelte 5 mount() 返回组件 exports——unmount 才真卸载 Svelte 树（子组件
        // onDestroy 从此真跑）；tip 摘除挂 dm 链兜底
        dm.add("2", () => { unmount(d) })
        dm.add("tip", destroyPanelTip)
        settingsPanelCloser = () => dm.destroyBy("plugin-unload");
    }

    async onLayoutReady() {
        // □4 时序统一：Box 注册已全部前移 async onload（框架保序 onload 完成后才
        // onLayoutReady）；此处再 await 一次为零成本防御，保住本簇的配置前提
        await this.taskCfg;

        if (userID.get()) {
            resetKey();
            await verifyKeyTomato();
        }
        // 轮询里 resetKey+重验对齐 progressive/recite 先例：换账号时防 _isValid 懒缓存
        // 旧账号的失败结果锁死整会话（□5 评审 P2-4；□5 修复后无数据损害，仅 VIP 态滞后）。
        // 注册须在启动验证之后：否则旧 id 的启动验证结果可能晚落进轮询 resetKey 后的缓存
        clearInterval(setGlobal("tomato index", setInterval(() => {
            const id = utils.Siyuan?.user?.userId;
            if (id && userID.get() !== id) {
                userID.write(id).then(async () => {
                    resetKey();
                    await verifyKeyTomato();
                });
            }
        }, 2000)));
        // NoteBox 的 Pro 门控强关（原双路 else 分支存量行为，□4 挪此）：verify 失败强关
        // 云同步冲突规避。放 auth 簇而非 NoteBox.onload——onload 注册链不掺网络往返
        if (!(await verifyKeyTomato())) {
            avoiding_cloud_synchronization_conflicts.set(false);
        }

        // 2026-09-06 撞键清理迁移：custom 仍是旧默认（用户从未改键）才写新默认，改过/删过的
        // 不动（幂等）；命令已在 onload 注册完毕（框架保序），keymap 条目就绪可查
        await migrateLegacyHotkeys("sy-tomato-plugin", [
            ["MindWire doc", "⇧⌘Z", "⌥⌘O"],
            ["复制文档为标准Markdown", "⌥⇧B", "⌥⌘V"],
        ]);

        loadFloatingBall();
        addSelectionButton();
        mergeDocMenuListener();
        importMD();
        exportAsOneFile();
        addFoldCmd(this);
        addFoldingAttrBarBtns()
        this.uninitNav = initDocNavigator();
    }

    private uninitNav: Func;

    /** siyuan383 □3 多端热更：覆盖即自管（未覆盖=内核对他端每条 petal 写入自动整重载，
     *  多前端互相打断的根源）。他端 saveData 写设置 → 本端重读+diff+注册表刷 store
     *  （响应式 UI 无闪断热更）+重绑全局配置引用；结构性键命中才整重载兜底。 */
    async onDataChanged(reason?: string) {
        debugLog("onDataChanged", `${this.name} reason=${reason ?? "?"}`);
        try {
            const r = await syncSettingsFromDisk(this);
            if (r.changed.length) rebindTomatoConfigRefs(this);
            if (r.structural.length) await reloadSelfPlugin(this.name);
        } catch (e) {
            debugLog("onDataChanged", `${this.name} 热更失败回退整重载：${e}`);
            await reloadSelfPlugin(this.name);
        }
    }

    async onload() {
        // readonlyfix □8：只读态快捷键兜底桥推广——白名单只收制卡一条（拍板清单；LinkBox/
        // MixBox/CommentBox 等其余 editorCallback 命令族未审计，留在只读态照旧死）。首行
        // 安装语义同 progressive □5：handler LIVE 读 plugin.commands（制卡功能关=命令缺席=
        // 自动无命中），后续步骤抛错桥仍在。
        installReadonlyHotkeyBridge(this, { langKeys: [CardBox用选中的行创建超级块超级块制卡取消制卡.langKey] });
        this.addIcons(ICONS);
        events.onload(this);
        tomatoI18n.init();
        // agentqa □2：番茄自有 AI 图标 sprite（iconTomatoAgent，番茄红）——dock/块菜单/批注
        // 聊天钮全窗口共享，幂等；早于各 Box onload 注入
        ensureTomatoAgentIcon();
        // □1（3.8.3）批注讨论沉淀自定义块渲染器：<3.8.3 无 customBlockRenders 注册面，
        // 内部直接跳过（官方 fallback <pre> 显围栏原文兜底；沉淀按钮显隐=supportsAnnoChatBlock）
        registerAnnoChatRender(this);
        // □1（rpcard 战役 2026-09-08）阅读点 custom 卡渲染器：同上特性检测回落
        // （<3.8.3 设点链走原文块直入卡现状，不产 custom 块）
        registerReadingPointCardRender(this);
        // □8 批注卡块渲染器（anno-note）：挂卡链勾选闪卡时插块+挂卡，复习卡面现批注内容；
        // <3.8.3 无注册面 → doSave 挂卡链判 supportsAnnoNoteBlock 回落旧直挂行为
        registerAnnoNoteRender(this);

        this.setting = new Setting({
            confirmCallback: async () => {
                // □5 保存守卫：瞬态全默认代防覆盖盘上真设置（拦下时提示重开面板）
                if (!(await this.guardSaveSettings())) return;
                // await 落盘再热更：saveData 异步写被抢跑会掐断，文件保持旧值；
                // □3 与钩子/自绘面板保存链同款（diskBefore 通道+结构性键判定，见 IndexConf save）
                const diskBefore = await this.loadData(STORAGE_SETTINGS);
                await this.saveData(STORAGE_SETTINGS, this.settingCfg);
                const r = await syncSettingsFromDisk(this, STORAGE_SETTINGS, diskBefore);
                if (r.changed.length) rebindTomatoConfigRefs(this);
                if (r.structural.length) await reloadSelfPlugin();
            }
        });

        this.setting.addItem({
            title: tomatoSettingsOpenHK.langText(),
            createActionElement: () => {
                const btnaElement = document.createElement("button");
                btnaElement.className = "b3-button b3-button--outline fn__flex-center fn__size200";
                btnaElement.textContent = "open";
                btnaElement.addEventListener("click", () => {
                    this.openSettings();
                });
                return btnaElement;
            },
        });

        this.addCommand({
            langKey: tomatoSettingsOpenHK.langKey,
            langText: tomatoSettingsOpenHK.langText(),
            hotkey: tomatoSettingsOpenHK.m,
            callback: () => {
                this.openSettings();
            },
        });

        // need-0926-18：搬运后主动重算日记间隔（免等下次打开；真搬运成功才回调）
        bindShorthandRelay(this, getTargetID, (dayID) => requestIdeaIntervalCalc(dayID));

        this.eventBus.on(EventType.click_blockicon, this.blockIconEventBindThis);

        // 顶栏设置齿轮挂家族红（topbar-gear 战役 2026-09-08）：官方 iconSettings 形态不动零迁移，
        // 仅挂类着色与渐进火苗琥珀/仿写双页青绿构成三插件家族色——机制同 recite 顶栏
        // .recite-topbar-gear（线稿 stroke:currentColor，改 color 即改图标色），两档色在 index.scss
        this.addTopBar({
            icon: "iconSettings",
            title: tomatoSettingsOpenHK.langText() + tomatoSettingsOpenHK.w(),
            position: "left",
            callback: () => {
                this.openSettings();
            },
        }).classList.add("tomato-topbar-gear")

        // □4 时序统一：官方框架 await plugin.onload()（2023 年起两代内核均如此，事实源
        // docs/siyuan-plugin-lifecycle-async-loading.md）——配置就绪收进 onload，全部 Box
        // 集中于此顺序注册；onLayoutReady 只剩账号验证簇+布局轻活。各 Box 的「配置已到
        // 走同步/未到走异步」双路竞态消化已全部 flatten 退役（onload 体直接执行）
        await this.taskCfg;
        // 半死插件防线（09-17 陆杰「功能丢失」实锤）：onload 链任一环抛错=断点后全部
        // 功能静默蒸发（loader 只 console.error 不中断，链无重试；断链形态=「批注/思维
        // 导线不在运行，重启插件恢复」）。per-Box 吞错+Loki 打点：单 Box 崩只丢自己，
        // 链继续。与 QuickNote 的 languages 注册守卫互为双保险（本次触发面已根治，此处
        // 兜住其余任何单点——设置读取、上游 API、未来新 Box 的未知炸点）。
        const boxStep = async (name: string, fn: () => unknown) => {
            try {
                await fn();
            } catch (e) {
                debugLog("onload-chain", `Box ${name} onload 抛错（已隔离，链继续）：${(e as Error)?.stack ?? e}`);
            }
        };
        // 购买弹框命令入口（阶段 1.5）：老用户/已激活用户可随时通过命令面板回顾购买页；
        // featgate □1 试点：恒注册命令迁 gatedAddCommand（commandToggles 关=不注册）。
        // ⚠时序红线（review P0）：读 store 的条件注册必须在本行 await 之后——loadStore
        // 在 taskCfg 异步链内，之前读=模块默认值（commandToggles 恒 {}、开关形同虚设）
        gatedAddCommand(this, "openTomatoBuyDialog", {
            langText: tomatoI18n.打开番茄工具箱购买页,
            callback: async () => {
                // 主动验证而非读懒缓存：冷启动后无人触发过验证时 lastVerifyResult()
                // 是 null，购买页会误按未激活态渲染（含 isMe 取消激活按钮丢失）
                openBuyDialog("tomato", tomatoI18n.购买页, (await verifyKeyTomato()) === true);
            },
        });

        // □2 官方速记吸收的手动搬运命令（无默认键）：随 shorthandRelayEnabled 开关
        // （featgate □1：功能关=命令不注册，不走 commandToggles；bindShorthandRelay
        // 的 sync_end 自动搬运在上方事件时动态读，绑定不读 store 故不受时序红线约束）
        if (shorthandRelayEnabled.get()) {
            this.addCommand({
                langKey: "shorthandRelayManual",
                langText: tomatoI18n.搬运官方速记到日记,
                callback: () => {
                    void relayShorthands(true, getTargetID, (dayID) => requestIdeaIntervalCalc(dayID));
                },
            });
        }
        // need-0926-03：lifelog-content 编辑同步监听——无条件链（不随 NoteBox 面板开关走，
        // 速记块有多落块通道；见 NoteBox.ts bindLifelogContentSync 注释）
        bindLifelogContentSync(this);
        initPrefixArticles();
        initKnowledgeBox();
        await boxStep("clock", () => tomatoClock.onload(this));
        await boxStep("dailyNote", () => dailyNoteBox.onload(this));
        await boxStep("toolbar", () => toolbarBox.onload(this));
        await boxStep("note", () => noteBox.onload(this));
        await boxStep("quickNote", () => quickNoteBox.onload(this));
        await boxStep("readingPoint", () => readingPointBox.onload(this));
        await boxStep("graph", () => graphBox.onload(this));
        // commentBox 原专用 try-catch（annofeed0917 □1，打点后 rethrow）收编进 boxStep：
        // 吞错继续——commentBox 崩不再拖死其后全部 Box（批注域自身降级，打点仍在）
        await boxStep("comment", () => commentBox.onload(this));
        await boxStep("agent", () => agentBox.onload(this));

        // 大刷新（2026-09-06 seller 迁入）：整页硬刷新（window.location.reload，统一战役前
        // seller 顶栏钮的原始形态）。插件重载统一战役的「插件语境=插件级重载」不适用——本钮
        // 语义就是用户点名的「绝对大刷新」，与 changeLang 同列整页 reload 白名单（ToolbarBox
        // 注释同步改口）。桌面+移动同注册（移动端无 ⌘R，卡住时唯一出口）；开关改后保存→
        // 插件级重载生效（顶栏注册在 onload）；默认 ⇧⌘⌥R，键帽在通用域「快捷键」卡可改可删
        if (bigReloadTopbar.get()) {
            this.addTopBar({
                icon: tomatoBigReloadHK.icon,
                title: tomatoBigReloadHK.langText() + tomatoBigReloadHK.w(),
                position: "left",
                callback: () => {
                    window.location.reload();
                },
            });
        }
        // featgate □1 试点：命令本体迁 gatedAddCommand（commandToggles 关=命令+热键齐
        // 消失；顶栏钮显隐仍归 bigReloadTopbar 管开关在通用域）
        gatedAddCommand(this, tomatoBigReloadHK.langKey, {
            langText: tomatoBigReloadHK.langText(),
            hotkey: tomatoBigReloadHK.m,
            callback: () => {
                window.location.reload();
            },
        });

        // 注释切换（puncttidy □3 seller 迁入）：选区打包进带删除线的超级块，本体=addComment2Sup
        // （exportFiles，勿动）；seller 同名命令同步退役防同键双注册；editorCallback 拿编辑器 protyle
        this.addCommand({
            langKey: tomatoCommentSwitchHK.langKey,
            langText: tomatoCommentSwitchHK.langText(),
            hotkey: tomatoCommentSwitchHK.m,
            editorCallback: (protyle: plugin.IProtyle) => {
                addComment2Sup(protyle, this);
            },
        });

        loadCss();
        debugLog("onload-chain", "loadCss 完（CSS 已注入）");
        getNavSourceBlock()
        awaysExitFocusStore.load(this);
        // 批注草稿存放笔记本默认值注入（未配置→系统日记本，仅内存不落盘；不阻塞启动）
        void initAnnoDraftNotebookDefault(this);
        keepLazyLoadStore.load(this);
        events.addListener("keepload2024-9-20 16:12:30", (eventType, detail) => {
            if (eventType == EventType.loaded_protyle_static
                || eventType == EventType.loaded_protyle_dynamic
                || eventType == EventType.click_editorcontent
                || eventType == EventType.switch_protyle
            ) {
                navigator.locks.request("keeploadlock2024-9-20 16:14:42", { ifAvailable: true }, async (lock) => {
                    if (lock) {
                        const protyle: plugin.IProtyle = detail.protyle;
                        if (keepLazyLoadStore.get()) {
                            if (protyle?.scroll?.keepLazyLoad != null) {
                                protyle.scroll.keepLazyLoad = true
                            }
                        }
                        autoExitFocus();
                    }
                });
            }
        });

        await boxStep("schedule", () => schedule.onload());
        await boxStep("cardBox", () => cardBox.onload(this));
        await boxStep("titleRiff", () => titleRiffBox.onload(this));
        await boxStep("riffNumber", () => riffNumberBox.onload());
        await boxStep("cardPriority", () => cardPriorityBox.onload(this));
        await boxStep("cp", () => cpBox.onload(this));
        await boxStep("link", () => linkBox.onload(this));
        await boxStep("refClean", () => refCleanBox.onload(this));
        await boxStep("pairBar", () => pairBarBox.onload(this));
        await boxStep("imgOverlay", () => imgOverlayBox.onload(this));
        await boxStep("backLinkBottom", () => backLinkBottomBox.onload(this));
        await boxStep("mix", () => mixBox.onload(this));
        await boxStep("tag2Ref", () => tag2RefBox.onload(this));
        await boxStep("spaceRef", () => spaceRefBox.onload());
        await boxStep("list", () => listBox.onload(this));
        await boxStep("ai", () => aiBox.onload(this));
        await boxStep("mindWire", () => mindWire.onload(this));
        await boxStep("quickColor", () => quickColor.onload(this));
        await boxStep("markdownExport", () => markdownExportBox.onload());
        await boxStep("img", () => imgBox.onload(this));
        await boxStep("fastNote", () => fastNoteBox.onload(this));
        await boxStep("dbBk", () => dbBkBox.onload(this));
        await boxStep("docTracer", () => getDocTracer());
        await boxStep("superRef", () => superRefBox.onload());
        await boxStep("blockEditor", () => blockEditor.onload());
        await boxStep("punctTidy", () => punctTidyBox.onload());
        // navcompass（2026-10-11）：十字罗盘导航第四球——置于链尾：既有悬浮面板（反链/
        // 图）已挂 DOM，NavFloat 让位观察器才能一次收全（分端总开关 onload 读死）
        if (NavFloatBox.on()) {
            await boxStep("navcompass", () => navFloatBox.onload(this));
        }
        // featgate □6（review P2-B）：Box 链收尾清 commandToggles 陈旧键（退役命令残留，
        // 防 langKey 复用被静默禁用）——onload 期执行保证，不依赖用户访问「命令开关」域
        pruneStaleCommandToggles();
    }

    onunload() {
        uninstallReadonlyHotkeyBridge(this); // readonlyfix □8：兜底桥拆卸（首行——纯拆卸零依赖，后面步骤抛错不致泄漏监听器）
        uninstallOcclusionPeek();            // 收尾轮：停用番茄不整页刷新时，新复习界面上挖空偷看的三个监听不能再留着（cssStyle.ts；同样纯拆卸零依赖）
        debugLog("onload-chain", "onunload 开始（拆链）");
        events.clearDebounce();
        // fballfeedback □4b：悬浮球域收场——此前 onunload 摘了 20 个域唯独漏了球域，
        // 重载卸载期球 DOM+DM 键全量残留=幽灵球温床（FloatingBall.ts sweepFloatingBalls 注释）
        sweepFloatingBalls();
        settingsPanelCloser?.();   // 开着的设置面板整链收尾（Dialog+Svelte 树+tip）
        // □3 划线总览：禁用（非 reload）时拆在场浮层+摘桥——渐进右键不残留旧代闭包
        teardownAnnoOverview();
        // 卸载即摘底部反链 DOM（面板容器+入口条）；旧实例轮询 interval 依 running()
        // 判活下个 tick 自清（□10 评审 P2：disable 后无 onload，残留=死面板）
        utils.removeBkDomResidue();
        // 悬浮反链收尾（球/面板 unmount+状态栏钮 remove+statusBarIcons splice）
        backLinkBottomBox.onunload();
        // 十字罗盘收尾（球/罗盘 unmount+宿主容器/观察器/键盘事件监听全清）
        navFloatBox.unload();
        annotations.unload();
        commentBox.onunload();
        quickNoteBox.onunload();
        tomatoClock.onunload();
        blockEditor.unload();
        readingPointBox.unload();
        mindWire.onunload();
        quickColor.onunload();
        graphBox.destroy();
        destroyGraphPreview(); // graphrelayout □9：胶囊 hover 预览浮层单例卸载（unmount 正轨+宿主摘除）
        linkBox.onunload();
        pairBarBox.onunload();
        cardBox.unload();
        titleRiffBox.onunload();
        riffNumberBox.onunload();
        cardPriorityBox.onunload();
        toolbarBox.onunload();
        tag2RefBox.onunload();
        spaceRefBox.onunload();
        punctTidyBox.onunload();
        listBox.onunload();
        markdownExportBox.onunload();
        knowledgeBoxOnunload();
        prefixArticlesOnunload();
        this.uninitNav()
    }

    private blockIconEvent({ detail }: any) {
        cardBox.blockIconEvent(detail);
        readingPointBox.blockIconEvent(detail);
        linkBox.blockIconEvent(detail);
        cardPriorityBox.blockIconEvent(detail);
        imgOverlayBox.blockIconEvent(detail);
        dailyNoteBox.blockIconEvent(detail);
        mixBox.blockIconEvent(detail);
        aiBox.blockIconEvent(detail);
        imgBox.blockIconEvent(detail);
        dbBkBox.blockIconEvent(detail);
        graphBox.blockIconEvent(detail);
        commentBox.blockIconEvent(detail);
    }

    async updateCards(options: ICardData) {
        return cardPriorityBox.updateCards(options);
    }
}
