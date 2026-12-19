import { TomatoI18nABC } from "./libs/text1";

export class TomatoI18n extends TomatoI18nABC {

    // 打字标点自动整理（puncttidy 战役 2026-09-10 seller 迁入）：设置开关行（punctcfg 起居独立域）
    public get 打字标点自动整理() {
        switch (this.lang) {
            case "zh_CN": return "打字标点自动整理";
            case "zh_CHT": return "打字標點自動整理";
            case "ja_JP": return "入力中の句読点自動整形";
            case "en_US":
            default: return "Auto-tidy punctuation while typing";
        }
    }
    public get 速记折叠标点规则() {
        switch (this.lang) {
            case "zh_CN": return "速记折叠标点规则";
            case "zh_CHT": return "速記折疊標點規則";
            case "ja_JP": return "メモ用句読点折りたたみルール";
            case "en_US":
            default: return "Shorthand punctuation collapse rules";
        }
    }
    // □7 自定义标点映射（2026-09-10）：设置文本框行（挂主开关下，默认空=零打扰）
    // punctcfg 升级（2026-09-10 bear 提议）：映射配置独立成设置域+结构化规则行编辑器
    public get 打字标点() {
        switch (this.lang) {
            case "zh_CN": return "打字标点";
            case "zh_CHT": return "打字標點";
            case "ja_JP": return "入力句読点";
            case "en_US":
            default: return "Typing punctuation";
        }
    }
    public get 添加映射() {
        switch (this.lang) {
            case "zh_CN": return "添加映射";
            case "zh_CHT": return "新增映射";
            case "ja_JP": return "マッピング追加";
            case "en_US":
            default: return "Add mapping";
        }
    }
    public get 删除映射() {
        switch (this.lang) {
            case "zh_CN": return "删除这条映射";
            case "zh_CHT": return "刪除這條映射";
            case "ja_JP": return "このマッピングを削除";
            case "en_US":
            default: return "Delete this mapping";
        }
    }
    public get 标点映射源() {
        switch (this.lang) {
            case "zh_CN": return "从";
            case "zh_CHT": return "從";
            case "ja_JP": return "変換元";
            case "en_US":
            default: return "From";
        }
    }
    public get 标点映射目标() {
        switch (this.lang) {
            case "zh_CN": return "到";
            case "zh_CHT": return "到";
            case "ja_JP": return "変換先";
            case "en_US":
            default: return "To";
        }
    }
    // 注释切换（puncttidy □3 seller 迁入）：选区打包进带删除线的超级块
    public get 注释切换() {
        switch (this.lang) {
            case "zh_CN": return "注释切换";
            case "zh_CHT": return "註釋切換";
            case "ja_JP": return "コメント切替";
            case "en_US":
            default: return "Toggle comment";
        }
    }

    // 块配对工具 □2 接力浮条 V1 新增键（2026-08-31）：四入口/状态机文案/设置段
    public get 块配对浮条() {
        switch (this.lang) {
            case "zh_CN": return "块配对浮条";
            case "zh_CHT": return "塊配對浮條";
            case "ja_JP": return "ブロックペア浮動バー";
            case "en_US":
            default: return "Block pairing bar";
        }
    }
    // R5 □1 总开关化（2026-09-01）：ConfBlocks 分区标题改名 + 三个子选项折叠区标题
    public get 块配对工具() {
        switch (this.lang) {
            case "zh_CN": return "块配对工具";
            case "zh_CHT": return "塊配對工具";
            case "ja_JP": return "ブロックペアツール";
            case "en_US":
            default: return "Block pairing tools";
        }
    }
    public get 同步块选项() {
        switch (this.lang) {
            case "zh_CN": return "同步块选项";
            case "zh_CHT": return "同步塊選項";
            case "ja_JP": return "同期ブロック設定";
            case "en_US":
            default: return "Sync block options";
        }
    }
    public get 互链与引用选项() {
        switch (this.lang) {
            case "zh_CN": return "互链与引用选项";
            case "zh_CHT": return "互鏈與引用選項";
            case "ja_JP": return "相互リンクと参照設定";
            case "en_US":
            default: return "Bilink & reference options";
        }
    }
    public get 长内容工具选项() {
        switch (this.lang) {
            case "zh_CN": return "长内容工具选项";
            case "zh_CHT": return "長內容工具選項";
            case "ja_JP": return "長文コンテンツツール設定";
            case "en_US":
            default: return "Long content tools";
        }
    }
    public get 默认功能() {
        switch (this.lang) {
            case "zh_CN": return "默认功能";
            case "zh_CHT": return "默認功能";
            case "ja_JP": return "デフォルト機能";
            case "en_US":
            default: return "Default action";
        }
    }
    public get 无默认() {
        switch (this.lang) {
            case "zh_CN": return "无默认（出场先选功能）";
            case "zh_CHT": return "無默認（出場先選功能）";
            case "ja_JP": return "なし（起動時に機能を選択）";
            case "en_US":
            default: return "None (pick an action on open)";
        }
    }
    public get 快捷键入口() {
        switch (this.lang) {
            case "zh_CN": return "快捷键入口";
            case "zh_CHT": return "快捷鍵入口";
            case "ja_JP": return "ショートカット入口";
            case "en_US":
            default: return "Hotkey entry";
        }
    }
    public get 状态栏入口() {
        switch (this.lang) {
            case "zh_CN": return "状态栏按钮入口";
            case "zh_CHT": return "狀態欄按鈕入口";
            case "ja_JP": return "ステータスバー入口";
            case "en_US":
            default: return "Status bar entry";
        }
    }
    public get 内容菜单入口() {
        switch (this.lang) {
            case "zh_CN": return "内容右键菜单入口";
            case "zh_CHT": return "內容右鍵選單入口";
            case "ja_JP": return "コンテキストメニュー入口";
            case "en_US":
            default: return "Content menu entry";
        }
    }
    public get 块图标菜单入口() {
        switch (this.lang) {
            // □11：块图标菜单=左键点块前小圆点唤出，非右键（2026-09-01 勘误去「右键」）
            case "zh_CN": return "块图标菜单入口";
            case "zh_CHT": return "塊圖標選單入口";
            case "ja_JP": return "ブロックアイコンメニュー入口";
            case "en_US":
            default: return "Block icon menu entry";
        }
    }
    public get 嵌入互链() {
        switch (this.lang) {
            case "zh_CN": return "嵌入互链";
            case "zh_CHT": return "嵌入互鏈";
            case "ja_JP": return "埋め込み相互リンク";
            case "en_US":
            default: return "Embed bilink";
        }
    }
    public get 关联两个块() {
        switch (this.lang) {
            case "zh_CN": return "关联两个块";
            case "zh_CHT": return "關聯兩個塊";
            case "ja_JP": return "2 ブロックを関連付け";
            case "en_US":
            default: return "Link two blocks (ref)";
        }
    }
    public get 互相插入引用() {
        switch (this.lang) {
            case "zh_CN": return "互相插入引用";
            case "zh_CHT": return "互相插入引用";
            case "ja_JP": return "相互に参照を挿入";
            case "en_US":
            default: return "Insert refs both ways";
        }
    }
    public get 搬运() {
        switch (this.lang) {
            case "zh_CN": return "搬运";
            case "zh_CHT": return "搬運";
            case "ja_JP": return "ブロック移動";
            case "en_US":
            default: return "Move blocks";
        }
    }
    // target 态键帽提示两段式（spec §2-A3）：键帽 span 嵌中间，接缝由 .pairbar-kbd margin 兜
    public get 等目标前段() {
        switch (this.lang) {
            case "zh_CN": return "在目标块上按";
            case "zh_CHT": return "在目標塊上按";
            case "ja_JP": return "目標ブロックで";
            case "en_US":
            default: return "Press";
        }
    }
    public get 目标与源相同() {
        switch (this.lang) {
            case "zh_CN": return "目标与源相同，请换个目标块";
            case "zh_CHT": return "目標與源相同，請換個目標塊";
            case "ja_JP": return "目標がソースと同じです";
            case "en_US":
            default: return "Target is the same as source";
        }
    }
    public 需要Pro(name: string) {
        switch (this.lang) {
            case "zh_CN": return `「${name}」需要 Pro`;
            case "zh_CHT": return `「${name}」需要 Pro`;
            case "ja_JP": return `「${name}」は Pro が必要です`;
            case "en_US":
            default: return `"${name}" requires Pro`;
        }
    }
    public get 配对完成() {
        switch (this.lang) {
            case "zh_CN": return "配对完成";
            case "zh_CHT": return "配對完成";
            case "ja_JP": return "ペアリング完了";
            case "en_US":
            default: return "Pairing done";
        }
    }
    public get 源块不可用() {
        switch (this.lang) {
            case "zh_CN": return "源块不可用（可能已被删除）";
            case "zh_CHT": return "源塊不可用（可能已被刪除）";
            case "ja_JP": return "ソースブロックが利用できません";
            case "en_US":
            default: return "Source block unavailable";
        }
    }
    public get 目标块不可用() {
        switch (this.lang) {
            case "zh_CN": return "目标块不可用（可能已被删除）";
            case "zh_CHT": return "目標塊不可用（可能已被刪除）";
            case "ja_JP": return "ターゲットブロックが利用できません";
            case "en_US":
            default: return "Target block unavailable";
        }
    }
    public get 请先打开文档() {
        switch (this.lang) {
            case "zh_CN": return "请先打开一个文档";
            case "zh_CHT": return "請先打開一個文檔";
            case "ja_JP": return "先にドキュメントを開いてください";
            case "en_US":
            default: return "Open a document first";
        }
    }

    // 块配对双槽浮条（二轮 □3）：槽标签/填槽提示/删槽/单源限制/目标块不可用
    public get 槽一() {
        switch (this.lang) {
            case "zh_CN": return "① 源块";
            case "zh_CHT": return "① 來源塊";
            case "ja_JP": return "① ソース";
            case "en_US":
            default: return "① Source";
        }
    }
    public get 槽二() {
        switch (this.lang) {
            case "zh_CN": return "② 目标块";
            case "zh_CHT": return "② 目標塊";
            case "ja_JP": return "② 目標";
            case "en_US":
            default: return "② Target";
        }
    }
    public get 填槽提示() {
        switch (this.lang) {
            case "zh_CN": return "点击或拖入块填入高亮槽位";
            case "zh_CHT": return "點擊或拖入塊填入高亮槽位";
            case "ja_JP": return "クリックまたはドラッグで強調スロットにブロックを入れる";
            case "en_US":
            default: return "Click or drop blocks into the highlighted slot";
        }
    }
    public get 删除槽块() {
        switch (this.lang) {
            case "zh_CN": return "删除该槽块";
            case "zh_CHT": return "刪除該槽塊";
            case "ja_JP": return "このスロットのブロックを削除";
            case "en_US":
            default: return "Clear this slot";
        }
    }
    public 仅支持单块源(name: string) {
        switch (this.lang) {
            case "zh_CN": return `「${name}」仅支持单个源块`;
            case "zh_CHT": return `「${name}」僅支援單個來源塊`;
            case "ja_JP": return `「${name}」はソース 1 個のみ対応です`;
            case "en_US":
            default: return `"${name}" supports a single source block only`;
        }
    }

    // 功能优先浮条 V4（R3 □2）：功能面板/三框标签/换功能/✓ 影响面/跨文档拦截
    /** 面板 hint 三态（R4）：无暂存 / 真选区暂存 / 「最近用过的块」伪预填（lastSrc 标记） */
    public 选择功能(stash?: { ids: string[]; lastSrc?: boolean } | null) {
        const has = (stash?.ids?.length ?? 0) > 0;
        switch (this.lang) {
            case "zh_CN": return !has ? "选择功能" : stash?.lastSrc ? "选择功能（上次源块将自动填入）" : "选择功能（当前选区将自动填入）";
            case "zh_CHT": return !has ? "選擇功能" : stash?.lastSrc ? "選擇功能（上次源塊將自動填入）" : "選擇功能（當前選區將自動填入）";
            case "ja_JP": return !has ? "機能を選択" : stash?.lastSrc ? "機能を選択（前回のソースを自動挿入）" : "機能を選択（現在の選択範囲を自動挿入）";
            case "en_US":
            default: return !has ? "Pick an action" : stash?.lastSrc ? "Pick an action (last source will auto-fill)" : "Pick an action (selection will auto-fill)";
        }
    }
    /** funcs 面板高亮上次功能的 tooltip 后缀（R4：直跳退役后 lastFunc 的残留价值） */
    public get 上次使用() {
        switch (this.lang) {
            case "zh_CN": return "上次使用";
            case "zh_CHT": return "上次使用";
            case "ja_JP": return "前回使用";
            case "en_US":
            default: return "Last used";
        }
    }
    // R5 □3 快捷键速查：⋯ 菜单子菜单标题+组名×2（同步块/长内容工具/选择复用基类现有裸键）+tooltip 键位行「创建」动词
    public get 快捷键速查() {
        switch (this.lang) {
            case "zh_CN": return "快捷键速查";
            case "zh_CHT": return "快捷鍵速查";
            case "ja_JP": return "ショートカット一覧";
            case "en_US":
            default: return "Hotkey cheatsheet";
        }
    }
    public get 互链族() {
        switch (this.lang) {
            case "zh_CN": return "互链族";
            case "zh_CHT": return "互鏈族";
            case "ja_JP": return "相互リンク";
            case "en_US":
            default: return "Bilinks";
        }
    }
    public get 创建() {
        switch (this.lang) {
            case "zh_CN": return "创建";
            case "zh_CHT": return "建立";
            case "ja_JP": return "作成";
            case "en_US":
            default: return "Create";
        }
    }
    public 换功能(name: string) {
        switch (this.lang) {
            case "zh_CN": return `更换功能（当前：${name}）`;
            case "zh_CHT": return `更換功能（當前：${name}）`;
            case "ja_JP": return `機能を変更（現在：${name}）`;
            case "en_US":
            default: return `Change action (current: ${name})`;
        }
    }
    public get 起始框() {
        switch (this.lang) {
            case "zh_CN": return "① 起始块";
            case "zh_CHT": return "① 起始塊";
            case "ja_JP": return "① 開始";
            case "en_US":
            default: return "① Start";
        }
    }
    public get 结束框() {
        switch (this.lang) {
            case "zh_CN": return "② 结束块";
            case "zh_CHT": return "② 結束塊";
            case "ja_JP": return "② 終了";
            case "en_US":
            default: return "② End";
        }
    }
    public get 三号框() {
        switch (this.lang) {
            case "zh_CN": return "③ 目标块";
            case "zh_CHT": return "③ 目標塊";
            case "ja_JP": return "③ 目標";
            case "en_US":
            default: return "③ Target";
        }
    }
    public get 起止须同文档() {
        switch (this.lang) {
            case "zh_CN": return "起始块与结束块须在同一文档";
            case "zh_CHT": return "起始塊與結束塊須在同一文件";
            case "ja_JP": return "開始ブロックと終了ブロックは同じドキュメント内にある必要があります";
            case "en_US":
            default: return "Start and end blocks must be in the same document";
        }
    }
    public 移动块数(n: number | null) {
        switch (this.lang) {
            case "zh_CN": return n == null ? "移动" : `移动 ${n} 块`;
            case "zh_CHT": return n == null ? "移動" : `移動 ${n} 塊`;
            case "ja_JP": return n == null ? "移動" : `${n} 個のブロックを移動`;
            case "en_US":
            default: return n == null ? "Move" : `Move ${n} block${n === 1 ? "" : "s"}`;
        }
    }
    public 复制块数(n: number | null) {
        switch (this.lang) {
            case "zh_CN": return n == null ? "复制" : `复制 ${n} 块`;
            case "zh_CHT": return n == null ? "複製" : `複製 ${n} 塊`;
            case "ja_JP": return n == null ? "複製" : `${n} 個のブロックを複製`;
            case "en_US":
            default: return n == null ? "Copy" : `Copy ${n} block${n === 1 ? "" : "s"}`;
        }
    }
    // R5 □2 搬运三档（2026-09-01）：删除档 ✓ 影响面预览 + 执行完成 toast（同源取数）
    public 删除块数(n: number | null) {
        switch (this.lang) {
            case "zh_CN": return n == null ? "删除" : `删除 ${n} 块`;
            case "zh_CHT": return n == null ? "刪除" : `刪除 ${n} 塊`;
            case "ja_JP": return n == null ? "削除" : `${n} 個のブロックを削除`;
            case "en_US":
            default: return n == null ? "Delete" : `Delete ${n} block${n === 1 ? "" : "s"}`;
        }
    }
    public 已删除块数(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已删除 ${n} 块`;
            case "zh_CHT": return `已刪除 ${n} 塊`;
            case "ja_JP": return `${n} 個のブロックを削除しました`;
            case "en_US":
            default: return `Deleted ${n} block${n === 1 ? "" : "s"}`;
        }
    }

    // 块配对工具 □1 配置归拢新增键（2026-08-31）：ConfBlocks 分区底部折叠区标题
    public get 高级单功能快捷键() {
        switch (this.lang) {
            case "zh_CN": return "高级：单功能快捷键";
            case "zh_CHT": return "進階：單功能快捷鍵";
            case "ja_JP": return "上級：単機能ショートカット";
            case "en_US":
            default: return "Advanced: individual hotkeys";
        }
    }

    // 批注草稿存放笔记本（2026-09-02）：默认跟随系统日记本，设置面板知情可选
    public get 批注草稿存放笔记本() {
        switch (this.lang) {
            case "zh_CN": return "批注草稿存放笔记本";
            case "zh_CHT": return "批註草稿存放筆記本";
            case "ja_JP": return "批注下書きの保存ノートブック";
            case "en_US":
            default: return "Annotation draft notebook";
        }
    }
    public get 草稿笔记本自动() {
        switch (this.lang) {
            case "zh_CN": return "自动（跟随日记本）";
            case "zh_CHT": return "自動（跟隨日記本）";
            case "ja_JP": return "自動（日記ノートブック）";
            case "en_US":
            default: return "Auto (daily notes)";
        }
    }
    public get 草稿笔记本自动说明() {
        switch (this.lang) {
            case "zh_CN": return "选择后批注收集「当天日记」也落此本；未选择时跟随日记本；草稿文件为最小干扰默认藏入日记的上一个月份目录，无害、可随时删除";
            case "zh_CHT": return "選擇後批註收集「當天日記」也落此本；未選擇時跟隨日記本；草稿文件為最小干擾預設藏入日記的上一個月份目錄，無害、可隨時刪除";
            case "ja_JP": return "選択すると注釈収集の「今日の日記」もこのノートブックに保存される。未選択の場合は日記ノートブックに従う。下書きファイルは干渉を最小にするため日記の前月ディレクトリに配置される（無害・いつでも削除可能）";
            case "en_US":
            default: return "When set, annotations collected to today's daily note also land in this notebook; follows the daily-note notebook when unset; the harmless draft doc is tucked into the previous month's daily-note folder (minimal intrusion) and safe to delete anytime";
        }
    }

    // □1 标记视觉扩展新增键（2026-08-31，spec §11：形态主档/线型七档/背景开关/底色厚度）
    public get 批注标记形态() {
        switch (this.lang) {
            case "zh_CN": return "标记形态";
            case "zh_CHT": return "標記形態";
            case "ja_JP": return "マーカーの形";
            case "en_US":
            default: return "Annotation style";
        }
    }
    /** □1 annofeed0917（review P2-4）：总开关关闭态提示——渲染链恒挂后语义=藏面板与
     *  入口、文档内既有批注标记与查看气泡保留，明示防「关了标记还在」误报 bug */
    public get 批注关闭提示() {
        switch (this.lang) {
            case "zh_CN": return "已关闭：隐藏面板与入口，文档内既有批注标记与查看气泡保留（可点击标记继续查看或删除）";
            case "zh_CHT": return "已關閉：隱藏面板與入口，文檔內既有批註標記與查看氣泡保留（可點擊標記繼續查看或刪除）";
            case "ja_JP": return "オフ：パネルと入口を隠します。ドキュメント内の既存の注釈マークと閲覧バブルは保持されます（マークをクリックして閲覧・削除可）";
            case "en_US":
            default: return "Off: hides the panel and entry points; existing annotation marks and their view bubbles stay in the document (click a mark to view or delete)";
        }
    }
    /** 批注「就近常显」开关（2026-12-01，设计 docs/superpowers/specs/2026-12-01-anno-place-design.md「三」第 1 条）：
     *  开着时每条批注是一张小卡片就近排在空白处、引线连回原文；手机端无效 */
    public get 批注就近常显() {
        switch (this.lang) {
            case "zh_CN": return "批注就近常显（卡片排在空白处，引线连回原文）";
            case "zh_CHT": return "批註就近常顯（卡片排在空白處，引線連回原文）";
            case "ja_JP": return "注釈を近くに常時表示（カードを空白に並べ、線で原文につなぐ）";
            case "en_US":
            default: return "Show annotations beside the text (cards in nearby blank space, linked back by a line)";
        }
    }
    /** 批注「显示在段落下面」开关（纯文字，2026-12-03 bear 定）：批注直接用文字显示在段落下面，正文自动让位；
     *  和就近常显二选一 */
    public get 批注显示在段落下面() {
        switch (this.lang) {
            case "zh_CN": return "批注显示在段落下面（纯文字，正文自动让位）";
            case "zh_CHT": return "批註顯示在段落下面（純文字，正文自動讓位）";
            case "ja_JP": return "注釈を段落の下に表示（テキストのみ、本文が自動的に空きを作る）";
            case "en_US":
            default: return "Show annotations as plain text under each paragraph (the text makes room automatically)";
        }
    }
    /** 批注「存成文档里的块」开关（2026-12-03 bear 定）：新建批注时在被批的段落后面落一个引述块 */
    public get 批注存成文档里的块() {
        switch (this.lang) {
            case "zh_CN": return "批注存成文档里的块（能被引用、能互相链接）";
            case "zh_CHT": return "批註存成文件裡的區塊（能被引用、能互相連結）";
            case "ja_JP": return "注釈をドキュメント内のブロックにする（参照・相互リンク可能）";
            case "en_US":
            default: return "Save annotations as blocks in the document (referenceable and linkable)";
        }
    }
    /** 开关下面的按钮：把当前文档里还没落块的批注逐条落成块 */
    public get 当前文档里以前的批注转成块() {
        switch (this.lang) {
            case "zh_CN": return "把当前文档里以前的批注转成块";
            case "zh_CHT": return "把目前文件裡以前的批註轉成區塊";
            case "ja_JP": return "このドキュメント内の以前の注釈をブロックに変換";
            case "en_US":
            default: return "Turn earlier annotations in this document into blocks";
        }
    }
    public 已转成块的批注数(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已把 ${n} 条批注转成块`;
            case "zh_CHT": return `已把 ${n} 條批註轉成區塊`;
            case "ja_JP": return `${n} 件の注釈をブロックに変換しました`;
            case "en_US":
            default: return `Turned ${n} annotation${n === 1 ? "" : "s"} into blocks`;
        }
    }
    public get 没有要转的批注() {
        switch (this.lang) {
            case "zh_CN": return "当前文档里没有要转的批注（已经是块的、正文是空的都不用转）";
            case "zh_CHT": return "目前文件裡沒有要轉的批註（已經是區塊的、正文是空的都不用轉）";
            case "ja_JP": return "変換する注釈はありません（すでにブロックのもの、本文が空のものは対象外です）";
            case "en_US":
            default: return "No annotations to convert here (ones that are already blocks, or have no text, are skipped)";
        }
    }
    // 批注自己的颜色（Pro，2026-12-02）：气泡 foot 的色点按钮和色板
    public get 批注颜色() {
        switch (this.lang) {
            case "zh_CN": return "批注颜色";
            case "zh_CHT": return "批註顏色";
            case "ja_JP": return "注釈の色";
            case "en_US":
            default: return "Annotation color";
        }
    }
    /** 色板上每个色点的名字，n 是 libs/annoColors.ts 的 ANNO_PALETTE 里的色号（0＝默认） */
    public 色板颜色名(n: number) {
        switch (this.lang) {
            case "zh_CN": return { 0: "默认颜色", 1: "红", 3: "蓝", 4: "绿", 9: "品红", 10: "青", 12: "黄褐", 5: "灰" }[n] ?? "";
            case "zh_CHT": return { 0: "預設顏色", 1: "紅", 3: "藍", 4: "綠", 9: "洋紅", 10: "青", 12: "黃褐", 5: "灰" }[n] ?? "";
            case "ja_JP": return { 0: "デフォルト", 1: "赤", 3: "青", 4: "緑", 9: "マゼンタ", 10: "ティール", 12: "黄褐", 5: "グレー" }[n] ?? "";
            case "en_US":
            default: return { 0: "Default color", 1: "Red", 3: "Blue", 4: "Green", 9: "Magenta", 10: "Teal", 12: "Olive", 5: "Gray" }[n] ?? "";
        }
    }
    // 就近常显的引线样式（Pro，2026-12-02）：弧线免费，直线、虚线要激活
    public get 引线样式() {
        switch (this.lang) {
            case "zh_CN": return "引线样式";
            case "zh_CHT": return "引線樣式";
            case "ja_JP": return "引線のスタイル";
            case "en_US":
            default: return "Leader line style";
        }
    }
    public get 引线弧线() {
        switch (this.lang) {
            case "zh_CN": return "弧线";
            case "zh_CHT": return "弧線";
            case "ja_JP": return "曲線";
            case "en_US":
            default: return "Curve";
        }
    }
    public get 引线直线() {
        switch (this.lang) {
            case "zh_CN": return "直线";
            case "zh_CHT": return "直線";
            case "ja_JP": return "直線";
            case "en_US":
            default: return "Straight";
        }
    }
    public get 引线虚线() {
        switch (this.lang) {
            case "zh_CN": return "虚线";
            case "zh_CHT": return "虛線";
            case "ja_JP": return "破線";
            case "en_US":
            default: return "Dashed";
        }
    }
    // 就近常显的卡片不透明度（2026-12-02 bear 定）：平时卡片和引线按这个值画，醒目时才完全不透明
    public get 卡片不透明度() {
        switch (this.lang) {
            case "zh_CN": return "卡片不透明度";
            case "zh_CHT": return "卡片不透明度";
            case "ja_JP": return "カードの不透明度";
            case "en_US":
            default: return "Card opacity";
        }
    }
    public get 形态下划线式() {
        switch (this.lang) {
            case "zh_CN": return "下划线式";
            case "zh_CHT": return "下劃線式";
            case "ja_JP": return "下線スタイル";
            case "en_US":
            default: return "Underline";
        }
    }
    public get 形态马克笔式() {
        switch (this.lang) {
            case "zh_CN": return "马克笔式";
            case "zh_CHT": return "馬克筆式";
            case "ja_JP": return "マーカー式";
            case "en_US":
            default: return "Marker";
        }
    }
    public get 形态花边框() {
        switch (this.lang) {
            case "zh_CN": return "花边框";
            case "zh_CHT": return "花邊框";
            case "ja_JP": return "花枠";
            case "en_US":
            default: return "Fancy frame";
        }
    }
    public get 批注线型() {
        switch (this.lang) {
            case "zh_CN": return "线型";
            case "zh_CHT": return "線型";
            case "ja_JP": return "線の種類";
            case "en_US":
            default: return "Line style";
        }
    }
    public get 线型实线() {
        switch (this.lang) {
            case "zh_CN": return "实线";
            case "zh_CHT": return "實線";
            case "ja_JP": return "実線";
            case "en_US":
            default: return "Solid";
        }
    }
    public get 线型虚线() {
        switch (this.lang) {
            case "zh_CN": return "虚线";
            case "zh_CHT": return "虛線";
            case "ja_JP": return "破線";
            case "en_US":
            default: return "Dashed";
        }
    }
    public get 线型点线() {
        switch (this.lang) {
            case "zh_CN": return "点线";
            case "zh_CHT": return "點線";
            case "ja_JP": return "点線";
            case "en_US":
            default: return "Dotted";
        }
    }
    public get 线型波浪线() {
        switch (this.lang) {
            case "zh_CN": return "波浪线";
            case "zh_CHT": return "波浪線";
            case "ja_JP": return "波線";
            case "en_US":
            default: return "Wavy";
        }
    }
    public get 线型双线() {
        switch (this.lang) {
            case "zh_CN": return "双线";
            case "zh_CHT": return "雙線";
            case "ja_JP": return "二重線";
            case "en_US":
            default: return "Double";
        }
    }
    public get 线型圆点串() {
        switch (this.lang) {
            case "zh_CN": return "圆点串";
            case "zh_CHT": return "圓點串";
            case "ja_JP": return "ビーズドット";
            case "en_US":
            default: return "Beaded dots";
        }
    }
    public get 线型圆圈串() {
        switch (this.lang) {
            case "zh_CN": return "圆圈串";
            case "zh_CHT": return "圓圈串";
            case "ja_JP": return "ビーズリング";
            case "en_US":
            default: return "Beaded rings";
        }
    }
    public get 批注背景微底色() {
        switch (this.lang) {
            case "zh_CN": return "背景微底色";
            case "zh_CHT": return "背景微底色";
            case "ja_JP": return "薄い背景色";
            case "en_US":
            default: return "Soft background tint";
        }
    }
    public get 批注底色厚度() {
        switch (this.lang) {
            case "zh_CN": return "底色厚度";
            case "zh_CHT": return "底色厚度";
            case "ja_JP": return "マーカーの太さ";
            case "en_US":
            default: return "Highlight thickness";
        }
    }

    // 批注翻新（2026-08-31 □3）新增键
    public get 添加批注() {
        switch (this.lang) {
            case "zh_CN": return "添加批注";
            case "zh_CHT": return "添加批註";
            case "ja_JP": return "注釈を追加";
            case "en_US":
            default: return "Add annotation";
        }
    }
    public get 批注内容为空() {
        switch (this.lang) {
            case "zh_CN": return "批注内容为空";
            case "zh_CHT": return "批註內容為空";
            case "ja_JP": return "注釈が空です";
            case "en_US":
            default: return "Annotation is empty";
        }
    }
    public get 批注写入失败() {
        switch (this.lang) {
            case "zh_CN": return "批注写入失败，请重试";
            case "zh_CHT": return "批註寫入失敗，請重試";
            case "ja_JP": return "注釈の書き込みに失敗しました";
            case "en_US":
            default: return "Failed to save annotation, please retry";
        }
    }
    public get 标记写入失败批注已保存() {
        switch (this.lang) {
            case "zh_CN": return "正文标记写入失败，批注已保存";
            case "zh_CHT": return "正文標記寫入失敗，批註已保存";
            case "ja_JP": return "本文のマーク付けに失敗しましたが、注釈は保存されました";
            case "en_US":
            default: return "Failed to mark text, the annotation itself was saved";
        }
    }
    public get 选区不含可标记文本() {
        switch (this.lang) {
            case "zh_CN": return "选区不含可标记的文本";
            case "zh_CHT": return "選區不含可標記的文本";
            case "ja_JP": return "選択範囲にマーク可能なテキストがありません";
            case "en_US":
            default: return "No markable text in the selection";
        }
    }
    public get 批注超过软限() {
        switch (this.lang) {
            case "zh_CN": return "批注超过";
            case "zh_CHT": return "批註超過";
            case "ja_JP": return "注釈が上限を超えています：";
            case "en_US":
            default: return "Annotation exceeds";
        }
    }

    // 面板翻新（2026-08-31 □7）新增键
    public get 收起卡片() {
        switch (this.lang) {
            case "zh_CN": return "折叠";
            case "zh_CHT": return "折疊";
            case "ja_JP": return "折りたたむ";
            case "en_US":
            default: return "Collapse";
        }
    }
    public get 展开卡片() {
        switch (this.lang) {
            case "zh_CN": return "展开";
            case "zh_CHT": return "展開";
            case "ja_JP": return "展開";
            case "en_US":
            default: return "Expand";
        }
    }
    public get 暂无引用() {
        switch (this.lang) {
            case "zh_CN": return "暂无引用";
            case "zh_CHT": return "暫無引用";
            case "ja_JP": return "参照はありません";
            case "en_US":
            default: return "No references";
        }
    }
    public get 暂无批注() {
        switch (this.lang) {
            case "zh_CN": return "暂无批注";
            case "zh_CHT": return "暫無批註";
            case "ja_JP": return "注釈はありません";
            case "en_US":
            default: return "No annotations";
        }
    }
    // 划词工具条批注入口（□4 2026-09-03）设置开关文案
    public get 划词工具条批注入口() {
        switch (this.lang) {
            case "zh_CN": return "划词工具条入口";
            case "zh_CHT": return "劃詞工具條入口";
            case "ja_JP": return "選択ツールバー入口";
            case "en_US":
            default: return "Text-selection toolbar entry";
        }
    }
    // 批注收集（2026-09-02）新增键：小窗/右键级联/命令/回执
    public get 收集批注() {
        switch (this.lang) {
            case "zh_CN": return "收集批注";
            case "zh_CHT": return "收集批註";
            case "ja_JP": return "注釈を収集";
            case "en_US":
            default: return "Collect annotations";
        }
    }
    public get 打开收集窗口() {
        switch (this.lang) {
            case "zh_CN": return "打开收集窗口…";
            case "zh_CHT": return "打開收集窗口…";
            case "ja_JP": return "収集ウィンドウを開く…";
            case "en_US":
            default: return "Open collect dialog…";
        }
    }
    public get 复制到剪贴板() {
        switch (this.lang) {
            case "zh_CN": return "复制到剪贴板";
            case "zh_CHT": return "複製到剪貼板";
            case "ja_JP": return "クリップボードにコピー";
            case "en_US":
            default: return "Copy to clipboard";
        }
    }
    public get 收集到当天日记() {
        switch (this.lang) {
            case "zh_CN": return "收集到当天日记";
            case "zh_CHT": return "收集到當天日記";
            case "ja_JP": return "今日の日記に収集";
            case "en_US":
            default: return "Collect to today's diary";
        }
    }
    public get 收集到文件() {
        switch (this.lang) {
            case "zh_CN": return "收集到文件";
            case "zh_CHT": return "收集到文件";
            case "ja_JP": return "ファイルに収集";
            case "en_US":
            default: return "Collect to file";
        }
    }
    // 陆杰 09-16 排版改造双开关（anno-round2 □2）
    public get 收集带跳回锚() {
        switch (this.lang) {
            case "zh_CN": return "收集带跳回原文锚";
            case "zh_CHT": return "收集帶跳回原文錨";
            case "ja_JP": return "収集に原文アンカー付き";
            case "en_US":
            default: return "Collect with back-to-source anchors";
        }
    }
    public get 收集同步划线颜色() {
        switch (this.lang) {
            case "zh_CN": return "收集同步划线颜色（纯划线行）";
            case "zh_CHT": return "收集同步劃線顏色（純劃線行）";
            case "ja_JP": return "収集時にマーカー色を同期（無記入行）";
            case "en_US":
            default: return "Sync highlight colors for plain marks";
        }
    }
    // □3 划线总览浮层（anno-round2）
    public get 全书划线总览() {
        switch (this.lang) {
            case "zh_CN": return "全书划线总览";
            case "zh_CHT": return "全書劃線總覽";
            case "ja_JP": return "划線と注釈の総覧";
            case "en_US":
            default: return "Highlights & notes";
        }
    }
    public get 全书划线总览说明() {
        switch (this.lang) {
            case "zh_CN": return "浏览全书的划线与批注：按颜色筛选、点击跳原文、勾选收集";
            case "zh_CHT": return "瀏覽全書的劃線與批註：按顏色篩選、點擊跳原文、勾選收集";
            case "ja_JP": return "全書の划線と注釈を見る：色で絞り込み、原文へジャンプ、選択して収集";
            case "en_US":
            default: return "Browse highlights & notes of the book: filter by color, jump to source, select to collect";
        }
    }
    public 已选条数(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已选 ${n} 条`;
            case "zh_CHT": return `已選 ${n} 條`;
            case "ja_JP": return `${n} 件選択中`;
            case "en_US":
            default: return `${n} selected`;
        }
    }
    public get 无色() {
        switch (this.lang) {
            case "zh_CN": return "无色";
            case "zh_CHT": return "無色";
            case "ja_JP": return "無色";
            case "en_US":
            default: return "No color";
        }
    }
    public get 本书暂无划线与批注() {
        switch (this.lang) {
            case "zh_CN": return "本书暂无划线与批注";
            case "zh_CHT": return "本書暫無劃線與批註";
            case "ja_JP": return "划線も注釈もまだありません";
            case "en_US":
            default: return "No highlights or notes yet";
        }
    }
    public get 收集范围() {
        switch (this.lang) {
            case "zh_CN": return "收集范围";
            case "zh_CHT": return "收集範圍";
            case "ja_JP": return "収集範囲";
            case "en_US":
            default: return "Scope";
        }
    }
    public get 当前文档() {
        switch (this.lang) {
            case "zh_CN": return "当前文档";
            case "zh_CHT": return "當前文檔";
            case "ja_JP": return "現在のドキュメント";
            case "en_US":
            default: return "Current document";
        }
    }
    public get 含子文档() {
        switch (this.lang) {
            case "zh_CN": return "含子文档";
            case "zh_CHT": return "含子文檔";
            case "ja_JP": return "子ドキュメントを含む";
            case "en_US":
            default: return "Include sub-docs";
        }
    }
    public get 收集到() {
        switch (this.lang) {
            case "zh_CN": return "收集到";
            case "zh_CHT": return "收集到";
            case "ja_JP": return "収集先";
            case "en_US":
            default: return "Destination";
        }
    }
    public get 剪贴板() {
        switch (this.lang) {
            case "zh_CN": return "剪贴板";
            case "zh_CHT": return "剪貼板";
            case "ja_JP": return "クリップボード";
            case "en_US":
            default: return "Clipboard";
        }
    }
    public get 当天日记() {
        switch (this.lang) {
            case "zh_CN": return "日记";
            case "zh_CHT": return "日記";
            case "ja_JP": return "日記";
            case "en_US":
            default: return "Daily note";
        }
    }
    public get 天日记() {
        switch (this.lang) {
            case "zh_CN": return "天日记";
            case "zh_CHT": return "天日記";
            case "ja_JP": return "日分の日記";
            case "es_ES": return "diarios";
            case "fr_FR": return "journaux";
            case "it_IT": return "diari";
            case "en_US":
            default: return "daily notes";
        }
    }
    public get 自动归档到日记() {
        switch (this.lang) {
            case "zh_CN": return "自动归档到日记";
            case "zh_CHT": return "自動歸檔到日記";
            case "ja_JP": return "日記に自動整理";
            case "es_ES": return "Archivar automáticamente en el diario";
            case "fr_FR": return "Archiver automatiquement dans le journal";
            case "it_IT": return "Archivia automaticamente nel diario";
            case "en_US":
            default: return "Auto-archive to daily notes";
        }
    }
    public get 指定文件() {
        switch (this.lang) {
            case "zh_CN": return "指定文件";
            case "zh_CHT": return "指定文件";
            case "ja_JP": return "指定ファイル";
            case "en_US":
            default: return "Specific file";
        }
    }
    public get 选择文档() {
        switch (this.lang) {
            case "zh_CN": return "选择文档…";
            case "zh_CHT": return "選擇文檔…";
            case "ja_JP": return "ドキュメントを選択…";
            case "en_US":
            default: return "Pick a doc…";
        }
    }
    public get 已收集() {
        switch (this.lang) {
            case "zh_CN": return "已收集";
            case "zh_CHT": return "已收集";
            case "ja_JP": return "収集済み";
            case "en_US":
            default: return "Collected";
        }
    }
    public get 条批注() {
        switch (this.lang) {
            case "zh_CN": return "条批注";
            case "zh_CHT": return "條批註";
            case "ja_JP": return "件の注釈";
            case "en_US":
            default: return "annotations";
        }
    }
    public get 未发现批注() {
        switch (this.lang) {
            case "zh_CN": return "未发现批注";
            case "zh_CHT": return "未發現批註";
            case "ja_JP": return "注釈が見つかりません";
            case "en_US":
            default: return "No annotations found";
        }
    }
    public get 未找到日记笔记本() {
        switch (this.lang) {
            case "zh_CN": return "未选择日记笔记本，可在 设置 → 批注 中指定";
            case "zh_CHT": return "未選擇日記筆記本，可在 設置 → 批註 中指定";
            case "ja_JP": return "日記ノートブックが未選択です。設定 → 注釈 で指定してください";
            case "en_US":
            default: return "No daily-note notebook picked; set one in Settings → Annotations";
        }
    }
    public get 收集目标已失效请重选() {
        switch (this.lang) {
            case "zh_CN": return "收集目标已失效，请重选文件";
            case "zh_CHT": return "收集目標已失效，請重選文件";
            case "ja_JP": return "収集先が無効になりました。選び直してください";
            case "en_US":
            default: return "Target file is gone; re-pick it";
        }
    }
    public get 收集失败() {
        switch (this.lang) {
            case "zh_CN": return "收集失败，请重试";
            case "zh_CHT": return "收集失敗，請重試";
            case "ja_JP": return "収集に失敗しました。再試行してください";
            case "en_US":
            default: return "Collect failed, retry";
        }
    }
    public get 收集批注说明() {
        switch (this.lang) {
            case "zh_CN": return "收集当前文档批注（可含子文档）到日记/文件/剪贴板";
            case "zh_CHT": return "收集當前文檔批註（可含子文檔）到日記/文件/剪貼板";
            case "ja_JP": return "この文書の注釈（子文書含む）を日記/ファイル/クリップボードに収集";
            case "en_US":
            default: return "Collect this doc's annotations (optionally sub-docs) to diary/file/clipboard";
        }
    }
    public get 收集到当天日记说明() {
        switch (this.lang) {
            case "zh_CN": return "一键收集：按批注最后修改日期归档到各自的日记（某天没有日记会自动补建；落「批注草稿存放笔记本」所选本，未选时跟随系统日记本）";
            case "zh_CHT": return "一鍵收集：按批註最後修改日期歸檔到各自的日記（某天沒有日記會自動補建；落「批註草稿存放筆記本」所選本，未選時跟隨系統日記本）";
            case "ja_JP": return "ワンクリック収集：注釈の最終更新日ごとに各日の日記へ整理（日記がなければ自動作成。「注釈下書きノートブック」選択ノートブック、未選択時はシステムの日記ノートブック）";
            case "en_US":
            default: return "Quick collect: archive annotations into each day's daily note by last-modified date (missing daily notes are created automatically; the annotation-draft notebook, or the system daily notebook when unset)";
        }
    }
    public get 收集到剪贴板说明() {
        switch (this.lang) {
            case "zh_CN": return "一键收集：按上次记忆的范围，复制为 markdown（粘贴回思源自动成活块引用）";
            case "zh_CHT": return "一鍵收集：按上次記憶的範圍，複製為 markdown（粘貼回思源自動成活塊引用）";
            case "ja_JP": return "ワンクリック収集：前回の範囲設定のまま、markdown としてコピー（SiYuan に貼り付けるとブロック参照として復元）";
            case "en_US":
            default: return "Quick collect: last-used scope, copied as markdown (pasting back into SiYuan revives live block refs)";
        }
    }
    public get 文档只读() {
        switch (this.lang) {
            case "zh_CN": return "文档为只读，无法添加批注";
            case "zh_CHT": return "文檔為唯讀，無法添加批註";
            case "ja_JP": return "読み取り専用ドキュメントのため注釈を追加できません";
            case "en_US":
            default: return "Document is readonly, cannot annotate";
        }
    }
    public get 编辑() {
        switch (this.lang) {
            case "zh_CN": return "编辑";
            case "zh_CHT": return "編輯";
            case "ja_JP": return "編集";
            case "en_US":
            default: return "Edit";
        }
    }
    public get 块级() {
        switch (this.lang) {
            case "zh_CN": return "块级批注";
            case "zh_CHT": return "塊級批註";
            case "ja_JP": return "ブロック注釈";
            case "en_US":
            default: return "Block annotation";
        }
    }
    public get 个块() {
        switch (this.lang) {
            case "zh_CN": return "个块";
            case "zh_CHT": return "個塊";
            case "ja_JP": return "ブロック";
            case "en_US":
            default: return "block(s)";
        }
    }
    /** 跨块批注徽标（anno-round2 □7：去重后单卡标出覆盖块数） */
    public 跨N块(n: number) {
        switch (this.lang) {
            case "zh_CN": return `跨 ${n} 块`;
            case "zh_CHT": return `跨 ${n} 塊`;
            case "ja_JP": return `${n} ブロックにまたがる`;
            case "en_US":
            default: return `${n} blocks`;
        }
    }
    /** 划线总览组头计数 aria（anno-round2 □7 顺手件：裸数字胶囊消歧） */
    public 共N条(n: number) {
        switch (this.lang) {
            case "zh_CN": return `共 ${n} 条`;
            case "zh_CHT": return `共 ${n} 條`;
            case "ja_JP": return `全 ${n} 件`;
            case "en_US":
            default: return `${n} items`;
        }
    }
    public get 批注下划线粗细() {
        switch (this.lang) {
            case "zh_CN": return "批注下划线粗细";
            case "zh_CHT": return "批註下劃線粗細";
            case "ja_JP": return "注釈の下線の太さ";
            case "en_US":
            default: return "Annotation underline thickness";
        }
    }
    public get 细() {
        switch (this.lang) {
            case "zh_CN": return "细";
            case "zh_CHT": return "細";
            case "ja_JP": return "細";
            case "en_US":
            default: return "Thin";
        }
    }
    public get 标准() {
        switch (this.lang) {
            case "zh_CN": return "标准";
            case "zh_CHT": return "標準";
            case "ja_JP": return "標準";
            case "en_US":
            default: return "Regular";
        }
    }
    public get 粗() {
        switch (this.lang) {
            case "zh_CN": return "粗";
            case "zh_CHT": return "粗";
            case "ja_JP": return "太";
            case "en_US":
            default: return "Bold";
        }
    }
    // □2 面板皮肤四档（2026-08-31，commentbox spec §10：classic/candy/paper/airy）
    public get 面板皮肤() {
        switch (this.lang) {
            case "zh_CN": return "面板皮肤";
            case "zh_CHT": return "面板皮膚";
            case "ja_JP": return "パネルスキン";
            case "en_US":
            default: return "Panel skin";
        }
    }
    public get 皮肤经典() {
        switch (this.lang) {
            case "zh_CN": return "经典";
            case "zh_CHT": return "經典";
            case "ja_JP": return "クラシック";
            case "en_US":
            default: return "Classic";
        }
    }
    public get 皮肤糖霜() {
        switch (this.lang) {
            case "zh_CN": return "糖霜";
            case "zh_CHT": return "糖霜";
            case "ja_JP": return "シュガー";
            case "en_US":
            default: return "Sugar";
        }
    }
    public get 皮肤纸墨() {
        switch (this.lang) {
            case "zh_CN": return "纸墨";
            case "zh_CHT": return "紙墨";
            case "ja_JP": return "紙墨";
            case "en_US":
            default: return "Paper Ink";
        }
    }
    public get 皮肤疏朗() {
        switch (this.lang) {
            case "zh_CN": return "疏朗";
            case "zh_CHT": return "疏朗";
            case "ja_JP": return "ゆったり";
            case "en_US":
            default: return "Airy";
        }
    }
    // 批注翻新（2026-08-31 □4 编辑/删除）新增键
    public get 编辑批注() {
        switch (this.lang) {
            case "zh_CN": return "编辑批注";
            case "zh_CHT": return "編輯批註";
            case "ja_JP": return "注釈を編集";
            case "en_US":
            default: return "Edit annotation";
        }
    }
    public get 确认删除批注() {
        switch (this.lang) {
            case "zh_CN": return "删除这条批注？";
            case "zh_CHT": return "刪除這條批註？";
            case "ja_JP": return "この注釈を削除しますか？";
            case "en_US":
            default: return "Delete this annotation?";
        }
    }
    public get 删除批注连带标记() {
        switch (this.lang) {
            case "zh_CN": return "正文中的标记将一并移除";
            case "zh_CHT": return "正文中的標記將一併移除";
            case "ja_JP": return "本文中のマークも一緒に削除されます";
            case "en_US":
            default: "Marks in the text will also be removed";
        }
    }
    public get 批注删除失败() {
        switch (this.lang) {
            case "zh_CN": return "批注删除失败，请重试";
            case "zh_CHT": return "批註刪除失敗，請重試";
            case "ja_JP": return "注釈の削除に失敗しました";
            case "en_US":
            default: return "Failed to delete annotation, please retry";
        }
    }
    public get 批注加载失败() {
        switch (this.lang) {
            case "zh_CN": return "批注加载失败，请重试";
            case "zh_CHT": return "批註載入失敗，請重試";
            case "ja_JP": return "注釈の読み込みに失敗しました";
            case "en_US":
            default: return "Failed to load annotation, please retry";
        }
    }
    /** 草稿本顺延提示（2026-12-01）：设置里指定的草稿笔记本已关闭，这次改用当前文档所在的笔记本——
     *  设置不动，只说一声。笔记本名是用户起的，原样带入 */
    public 草稿本已关闭改用当前本(closedName: string, curName: string) {
        switch (this.lang) {
            case "zh_CN": return `批注草稿笔记本「${closedName}」已关闭，这次改用当前文档所在的笔记本「${curName}」；要换请到 设置 → 批注 → 草稿存放笔记本`;
            case "zh_CHT": return `批註草稿筆記本「${closedName}」已關閉，這次改用目前文件所在的筆記本「${curName}」；要換請到 設定 → 批註 → 草稿存放筆記本`;
            case "ja_JP": return `注釈の下書きノート「${closedName}」は閉じられています。今回は現在のドキュメントのノート「${curName}」を使います。変更は 設定 → 注釈 → 下書き保存ノート から`;
            case "en_US":
            default: return `Annotation draft notebook "${closedName}" is closed, so the current document's notebook "${curName}" is used this time; change it in Settings → Annotations → Draft notebook`;
        }
    }
    /** 草稿文档建不成时的原因提示：reason 接内核原话（如「查询笔记本失败」），指路到设置 */
    public 草稿文档建不成(reason: string) {
        switch (this.lang) {
            case "zh_CN": return `批注草稿文档建不成：${reason}。请到 设置 → 批注 → 草稿存放笔记本 换一个开着的笔记本`;
            case "zh_CHT": return `批註草稿文件建不成：${reason}。請到 設定 → 批註 → 草稿存放筆記本 換一個開著的筆記本`;
            case "ja_JP": return `注釈の下書きドキュメントを作成できません：${reason}。設定 → 注釈 → 下書き保存ノート で開いているノートを選び直してください`;
            case "en_US":
            default: return `Could not create the annotation draft document: ${reason}. Pick an open notebook in Settings → Annotations → Draft notebook`;
        }
    }
    public get 批注编辑器加载中() {
        switch (this.lang) {
            case "zh_CN": return "正在准备编辑器…";
            case "zh_CHT": return "正在準備編輯器…";
            case "ja_JP": return "エディタを準備しています…";
            case "en_US":
            default: return "Preparing editor…";
        }
    }
    public get 切换为纯文本编辑器() {
        switch (this.lang) {
            case "zh_CN": return "切换为纯文本编辑器（打开更快）";
            case "zh_CHT": return "切換為純文本編輯器（打開更快）";
            case "ja_JP": return "プレーンテキストエディタに切り替え（高速）";
            case "en_US":
            default: return "Switch to plain text editor (faster)";
        }
    }
    public get 切换为富文本编辑器() {
        switch (this.lang) {
            case "zh_CN": return "切换为富文本编辑器";
            case "zh_CHT": return "切換為富文本編輯器";
            case "ja_JP": return "リッチテキストエディタに切り替え";
            case "en_US":
            default: return "Switch to rich text editor";
        }
    }
    public get 批注占位() {
        switch (this.lang) {
            case "zh_CN": return "输入批注内容…";
            case "zh_CHT": return "輸入批註內容…";
            case "ja_JP": return "注釈を入力…";
            case "en_US":
            default: return "Type annotation…";
        }
    }
    public get 富文本() {
        switch (this.lang) {
            case "zh_CN": return "富文本";
            case "zh_CHT": return "富文本";
            case "ja_JP": return "リッチテキスト";
            case "en_US":
            default: return "Rich text";
        }
    }
    public get 纯文本() {
        switch (this.lang) {
            case "zh_CN": return "纯文本";
            case "zh_CHT": return "純文本";
            case "ja_JP": return "プレーンテキスト";
            case "en_US":
            default: return "Plain text";
        }
    }
    public get 增大字号() {
        switch (this.lang) {
            case "zh_CN": return "增大字号（12~22）";
            case "zh_CHT": return "增大字號（12~22）";
            case "ja_JP": return "フォントサイズを大きく（12~22）";
            case "en_US":
            default: return "Increase font size (12-22)";
        }
    }
    public get 减小字号() {
        switch (this.lang) {
            case "zh_CN": return "减小字号（12~22）";
            case "zh_CHT": return "減小字號（12~22）";
            case "ja_JP": return "フォントサイズを小さく（12~22）";
            case "en_US":
            default: return "Decrease font size (12-22)";
        }
    }
    public get 批注已被删除() {
        switch (this.lang) {
            case "zh_CN": return "这条批注已被删除（可能在其他设备）";
            case "zh_CHT": return "這條批註已被刪除（可能在其他設備）";
            case "ja_JP": return "この注釈は削除されました（他のデバイスの可能性）";
            case "en_US":
            default: return "This annotation was deleted (possibly on another device)";
        }
    }

    // 渐进设置页卡片化（2026-08-24）新增的分区标题键。□11（2026-09-01）：区内除右键
    // 三项外还有块图标菜单与移动端菜单开关，标题宽化为「菜单入口」（各条目自说明入口类型）
    public get 菜单入口() {
        switch (this.lang) {
            case "zh_CN": return "菜单入口";
            case "es_ES": return "Entradas de menú";
            case "fr_FR": return "Entrées de menu";
            case "ja_JP": return "メニュー入口";
            case "zh_CHT": return "選單入口";
            case "it_IT": return "Voci di menu";
            case "de_DE": return "Menüeinträge";
            case "he_IL": return "כניסות תפריט";
            case "ru_RU": return "Элементы меню";
            case "pl_PL": return "Elementy menu";
            case "en_US": return "Menu entries";
            default: return "Menu entries";
        }
    }

    public get 基础设置() {
        switch (this.lang) {
            case "zh_CN": return "基础设置";
            case "es_ES": return "Configuración básica";
            case "fr_FR": return "Réglages de base";
            case "ja_JP": return "基本設定";
            case "zh_CHT": return "基礎設定";
            case "it_IT": return "Impostazioni di base";
            case "de_DE": return "Grundeinstellungen";
            case "he_IL": return "הגדרות בסיסיות";
            case "ru_RU": return "Основные настройки";
            case "pl_PL": return "Ustawienia podstawowe";
            case "en_US": return "Basic settings";
            default: return "Basic settings";
        }
    }

    public get 移动端浮条固定顶部() {
        switch (this.lang) {
            case "zh_CN": return "移动端浮条固定顶部";
            case "zh_CHT": return "行動端浮條固定頂部";
            default: return "Mobile floatbar pinned to top";
        }
    }

    public get 分片按钮组() {
        switch (this.lang) {
            case "zh_CN": return "分片按钮组";
            case "es_ES": return "Botones de fragmentos";
            case "fr_FR": return "Boutons de fragments";
            case "ja_JP": return "断片ボタン";
            case "zh_CHT": return "分片按鈕組";
            case "it_IT": return "Pulsanti frammento";
            case "de_DE": return "Fragment-Schaltflächen";
            case "he_IL": return "כפתורי קטעים";
            case "ru_RU": return "Кнопки фрагментов";
            case "pl_PL": return "Przyciski fragmentów";
            case "en_US": return "Fragment buttons";
            default: return "Fragment buttons";
        }
    }

    public get 分片都加入闪卡() {
        switch (this.lang) {
            case "zh_CN": return "分片都加入闪卡";
            case "es_ES": return "Añadir todas las fragmentaciones a las tarjetas";
            case "fr_FR": return "Ajouter toutes les partitions aux cartes mémoire";
            case "ja_JP": return "すべての断片をフラッシュカードに追加";
            case "zh_CHT": return "分片都加入閃卡";
            case "it_IT": return "Aggiungi tutte le partizioni alle flashcard";
            case "de_DE": return "Alle Segmente zu Flashcards hinzufügen";
            case "he_IL": return "הוסף את כל הקטעים לכרטיסיות פלאש";
            case "ru_RU": return "Добавить все фрагменты в карточки";
            case "pl_PL": return "Dodaj wszystkie fragmenty do fiszek";
            case "en_US": return "Add all segments to flashcards";
            default: return "Add all segments to flashcards";
        }
    }

    public get 所有() {
        switch (this.lang) {
            case "zh_CN": return "所有";
            case "es_ES": return "Todos";
            case "fr_FR": return "Tous";
            case "ja_JP": return "すべて";
            case "zh_CHT": return "所有";
            case "it_IT": return "Tutti";
            case "de_DE": return "Alle";
            case "he_IL": return "הכול";
            case "ru_RU": return "Все";
            case "pl_PL": return "Wszystkie";
            case "en_US":
            default:
                return "All";
        }
    }
    public get 创建所有分片() {
        switch (this.lang) {
            case "zh_CN": return "创建所有分片";
            case "es_ES": return "Crear todas las fragmentaciones";
            case "fr_FR": return "Créer toutes les fragments";
            case "ja_JP": return "すべてのシャードを作成";
            case "zh_CHT": return "創建所有分片";
            case "it_IT": return "Crea tutte le frammentazioni";
            case "de_DE": return "Alle Shards erstellen";
            case "he_IL": return "צור את כל הפיצולים";
            case "ru_RU": return "Создать все фрагменты";
            case "pl_PL": return "Utwórz wszystkie fragmenty";
            case "en_US":
            default: return "Create all shards";
        }
    }
    public get 立刻创建所有的分片() {
        switch (this.lang) {
            case "zh_CN": return "立刻创建所有的分片（耗时）";
            case "es_ES": return "Crear todas las fragmentaciones de inmediato (tiempo consumido)";
            case "fr_FR": return "Créer immédiatement toutes les fragments (prend du temps)";
            case "ja_JP": return "すべての断片をすぐに作成する（時間がかかります）";
            case "zh_CHT": return "立即創建所有分片（耗時）";
            case "it_IT": return "Crea immediatamente tutte le frammentazioni (richiede tempo)";
            case "de_DE": return "Sofort alle Fragmente erstellen (zeitaufwändig)";
            case "he_IL": return "צור מיד את כל השברים (מצריך זמן)";
            case "ru_RU": return "Создать все фрагменты сразу (занимает время)";
            case "pl_PL": return "Natychmiast utwórz wszystkie fragmenty (czasochłonne)";
            case "ar_SA": return "إنشاء جميع الأجزاء على الفور (يستغرق وقتًا)";
            case "pt_BR": return "Criar todas as fragmentações imediatamente (consome tempo)";
            case "en_US":
            default: return "Create all shards immediately (time-consuming)";
        }
    }

    public get 计划读完本书的天数() {
        switch (this.lang) {
            case "zh_CN": return "计划读完本书的天数，'0'为无计划";
            case "es_ES": return "Días planeados para terminar este libro, '0' significa sin plan";
            case "fr_FR": return "Jours prévus pour terminer ce livre, '0' signifie sans plan";
            case "ja_JP": return "この本を読み終える予定日数、'0'は計画なし";
            case "zh_CHT": return "計劃讀完本書的天數，'0'為無計劃";
            case "it_IT": return "Giorni previsti per finire questo libro, '0' significa nessun piano";
            case "de_DE": return "Geplante Tage zum Abschließen dieses Buches, '0' bedeutet kein Plan";
            case "he_IL": return "ימי התוכנית לסיום הספר הזה, '0' פירושו ללא תוכנית";
            case "ru_RU": return "Запланированное количество дней для прочтения этой книги, '0' означает без плана";
            case "pl_PL": return "Zaplanowane dni na przeczytanie tej książki, '0' oznacza brak planu";
            case "ar_SA": return "أيام المخطط لقراءة هذه الكتابة، '0' يعني بدون خطة";
            case "pt_BR": return "Dias planejados para terminar este livro, '0' significa sem plano";
            case "en_US":
            default: return "Days planned to finish this book, '0' means no plan";
        }
    }

    public get 按文本长度拆分() {
        switch (this.lang) {
            case "zh_CN": return "按文本长度拆分，'0'为不拆分";
            case "es_ES": return "Dividir por longitud de texto, '0' significa no dividir";
            case "fr_FR": return "Diviser par longueur de texte, '0' signifie ne pas diviser";
            case "ja_JP": return "テキスト長で分割、'0'は分割しない";
            case "zh_CHT": return "按文本長度拆分，'0'為不拆分";
            case "it_IT": return "Dividi per lunghezza del testo, '0' significa non dividere";
            case "de_DE": return "Nach Textlänge aufteilen, '0' bedeutet nicht aufteilen";
            case "he_IL": return "לחלק לפי אורך הטקסט, '0' פירושו לא לחלק";
            case "ru_RU": return "Разделить по длине текста, '0' означает не разделять";
            case "pl_PL": return "Podziel według długości tekstu, '0' oznacza nie dzielić";
            case "ar_SA": return "قسم حسب طول النص، '0' يعني عدم القسمة";
            case "pt_BR": return "Dividir por comprimento de texto, '0' significa não dividir";
            case "en_US":
            default: return "Split by text length, '0' means do not split";
        }
    }
    public get 分片数量() {
        switch (this.lang) {
            case "zh_CN": return "分片数量";
            case "es_ES": return "Número de fragmentos";
            case "fr_FR": return "Nombre de fragments";
            case "ja_JP": return "シャード数";
            case "zh_CHT": return "分片數量";
            case "it_IT": return "Numero di frammenti";
            case "de_DE": return "Fragmentanzahl";
            case "he_IL": return "מספר פיסות";
            case "ru_RU": return "Количество фрагментов";
            case "pl_PL": return "Liczba fragmentów";
            case "ar_SA": return "عدد الأجزاء";
            case "pt_BR": return "Número de fragmentos";
            case "en_US":
            default: return "Shard Count";
        }
    }

    public get 计算分片数量() {
        switch (this.lang) {
            case "zh_CN": return "计算分片数量";
            case "es_ES": return "Calcular número de fragmentos";
            case "fr_FR": return "Calculer le nombre de fragments";
            case "ja_JP": return "シャード数を計算";
            case "zh_CHT": return "計算分片數量";
            case "it_IT": return "Calcola il numero di frammenti";
            case "de_DE": return "Fragmentanzahl berechnen";
            case "he_IL": return "לחשב מספר פיסות";
            case "ru_RU": return "Вычислить количество фрагментов";
            case "pl_PL": return "Oblicz liczbę fragmentów";
            case "ar_SA": return "حساب عدد الأجزاء";
            case "pt_BR": return "Calcular número de fragmentos";
            case "en_US":
            default: return "Calculate Shard Count";
        }
    }
    public get 天数() {
        switch (this.lang) {
            case "zh_CN": return "天数";
            case "es_ES": return "Días";
            case "fr_FR": return "Jours";
            case "ja_JP": return "日数";
            case "zh_CHT": return "天數";
            case "it_IT": return "Giorni";
            case "de_DE": return "Tage";
            case "he_IL": return "ימים";
            case "ru_RU": return "Дни";
            case "pl_PL": return "Dni";
            case "ar_SA": return "أيام";
            case "pt_BR": return "Dias";
            case "en_US":
            default: return "Days";
        }
    }
    public get 已经激活() {
        switch (this.lang) {
            case "zh_CN": return "已经激活VIP";
            case "es_ES": return "VIP activado";
            case "fr_FR": return "VIP activé";
            case "ja_JP": return "VIPがアクティブです";
            case "zh_CHT": return "已激活VIP";
            case "it_IT": return "VIP attivato";
            case "de_DE": return "VIP aktiviert";
            case "he_IL": return "VIP הופעל";
            case "ru_RU": return "VIP активирован";
            case "pl_PL": return "VIP aktywowany";
            case "ar_SA": return "تم تنشيط VIP";
            case "pt_BR": return "VIP ativado";
            case "en_US":
            default:
                return "VIP activated";
        }
    }
    public 非VIP最多只能激活x个规划学习天数的书籍(x: number) {
        switch (this.lang) {
            case "zh_CN": return `非VIP最多只能激活${x}个规划学习天数的书籍`;
            case "es_ES": return `Los usuarios no VIP solo pueden activar como máximo ${x} libros con días de estudio programados`;
            case "fr_FR": return `Les utilisateurs non VIP ne peuvent activer qu'un maximum de ${x} livres avec des jours d'étude planifiés`;
            case "ja_JP": return `非VIPユーザーは最大${x}冊の学習日数が計画された書籍をアクティブにできます`;
            case "zh_CHT": return `非VIP最多只能啟用${x}個規劃學習天數的書籍`;
            case "it_IT": return `Gli utenti non VIP possono attivare al massimo ${x} libri con giorni di studio pianificati`;
            case "de_DE": return `Nicht-VIP-Benutzer können maximal ${x} Bücher mit geplanten Lern Tagen aktivieren`;
            case "he_IL": return `משתמשים שאינם VIP יכולים להפעיל לכל היותר ${x} ספרים עם ימי לימוד מתוכננים`;
            case "ru_RU": return `Невозможно активировать более ${x} книг с запланированными днями обучения для не-VIP пользователей`;
            case "pl_PL": return `Użytkownicy nie-VIP mogą aktywować maksymalnie ${x} książek z zaplanowanymi dniami nauki`;
            case "ar_SA": return `لا يمكن للمستخدمين غير الـVIP تنشيط أكثر من ${x} كتابًا مع أيام دراسة محددة`;
            case "pt_BR": return `Usuários não-VIP podem ativar no máximo ${x} livros com dias de estudo planejados`;
            case "en_US":
            default: return `Non-VIP users can activate up to ${x} books with planned study days`;
        }
    }
    public get 计划读书的分片由哪个前端自动创建() {
        switch (this.lang) {
            case "zh_CN": return "计划读书的分片由哪个前端自动创建";
            case "es_ES": return "¿Qué frontend crea automáticamente las particiones de lectura programadas?";
            case "fr_FR": return "Quel frontend crée automatiquement les partitions de lecture planifiées ?";
            case "ja_JP": return "計画された読書のシャードはどのフロントエンドによって自動的に作成されますか？";
            case "zh_CHT": return "計劃讀書的分片由哪個前端自動創建？";
            case "it_IT": return "Quale frontend crea automaticamente le partizioni della lettura programmata?";
            case "de_DE": return "Welches Frontend erstellt automatisch die Partitionen für geplantes Lesen?";
            case "he_IL": return "איזה פרונט-אנד יוצר אוטומטית את פיסות הקריאה המתוכננות?";
            case "ru_RU": return "Какой фронтенд автоматически создает фрагменты запланированного чтения?";
            case "pl_PL": return "Który frontend automatycznie tworzy partycje zaplanowanej czytania?";
            case "ar_SA": return "أي واجهة أمامية تقوم بإنشاء أجزاء القراءة المخطط لها تلقائيًا؟";
            case "pt_BR": return "Qual frontend cria automaticamente as partições de leitura planejadas?";
            case "en_US": return "Which frontend automatically creates the shards for scheduled reading?";
            default: return "Which frontend automatically creates the shards for scheduled reading?";
        }
    }
    public get 复习闪卡时隐藏分片按钮组() {
        switch (this.lang) {
            case "zh_CN": return "复习闪卡时隐藏分片按钮组";
            case "es_ES": return "Ocultar grupo de botones de fragmentos al revisar flashcards";
            case "fr_FR": return "Masquer le groupe de boutons de fractionnement lors de la révision des cartes mémoire";
            case "ja_JP": return "フラッシュカード復習時に分割ボタングループを非表示にする";
            case "zh_CHT": return "複習閃卡時隱藏分片按鈕組";
            case "it_IT": return "Nascondi il gruppo di pulsanti di suddivisione durante la revisione delle flashcard";
            case "de_DE": return "Gruppierung von Fragmentierungsschaltflächen beim Wiederholen von Lernkarten ausblenden";
            case "he_IL": return "הסתר את קבוצת כפתורי החלוקה בזמן סקירת כרטיסיות הלימוד";
            case "ru_RU": return "Скрывать группу кнопок фрагментации при повторении карточек";
            case "pl_PL": return "Ukryj grupę przycisków fragmentacji podczas powtarzania fiszek";
            case "ar_SA": return "إخفاء مجموعة أزرار التجزئة أثناء مراجعة البطاقات التعليمية";
            case "pt_BR": return "Ocultar grupo de botões de fragmentação ao revisar cartões";
            case "en_US":
            default: return "Hide fragment buttons group when reviewing flashcards";
        }
    }
    // 阅读曲线接管（1530 期1）：设置开关/说明/巡查频率档
    public get 阅读曲线接管实验() {
        switch (this.lang) {
            case "zh_CN": return "阅读曲线接管（实验）";
            case "es_ES": return "Toma de control de la curva de lectura (experimental)";
            case "fr_FR": return "Prise en charge de la courbe de lecture (expérimental)";
            case "ja_JP": return "読書カーブの引き継ぎ（実験）";
            case "zh_CHT": return "閱讀曲線接管（實驗）";
            case "it_IT": return "Presenza in carico della curva di lettura (sperimentale)";
            case "de_DE": return "Übernahme der Lesekurve (experimentell)";
            case "he_IL": return "השתלטות על עקומת הקריאה (ניסיוני)";
            case "ru_RU": return "Перехват кривой чтения (эксперимент)";
            case "pl_PL": return "Przejęcie krzywej czytania (eksperymentalne)";
            case "ar_SA": return "الاستحواذ على منحنى القراءة (تجريبي)";
            case "pt_BR": return "Assunção da curva de leitura (experimental)";
            case "en_US":
            default: return "Reading curve takeover (experimental)";
        }
    }
    public get tip设置阅读曲线() {
        switch (this.lang) {
            case "zh_CN": return "开启后：今天的下一片会出现在官方闪卡复习里；评分=读完确认（读完即摘卡）；文档树会出现预建的分片文档。关闭时自动清场";
            case "es_ES": return "Al activar: el próximo fragmento de hoy aparecerá en la revisión oficial de tarjetas; puntuar = confirmar lectura (la tarjeta se retira al terminar); verá documentos de fragmentos precreados en el árbol. Al desactivar se limpia todo";
            case "fr_FR": return "Activé : le prochain fragment du jour apparaît dans la révision officielle ; noter = confirmer la lecture (carte retirée une fois lue) ; des documents de fragments précréés apparaissent dans l'arbre. La désactivation nettoie tout";
            case "ja_JP": return "有効化時：今日の次の断片が公式フラッシュカード復習に表示されます；採点=読了確認（読了後カードは削除）；ドキュメントツリーに事前作成された断片が表示されます。無効化時に自動クリーンアップ";
            case "zh_CHT": return "開啟後：今天的下一片會出現在官方閃卡複習裡；評分=讀完確認（讀完即摘卡）；文檔樹會出現預建的分片文檔。關閉時自動清場";
            case "it_IT": return "Attivo: il prossimo frammento di oggi appare nella revisione ufficiale; valutare = confermare la lettura (carta rimossa a fine lettura); nel tree compaiono frammenti precreati. Disattivando si pulisce tutto";
            case "de_DE": return "Bei Aktivierung: Das nächste heutige Fragment erscheint in der offiziellen Kartenwiederholung; Bewertung = Gelesen-Bestätigung (Karte wird entfernt); vorgelegte Fragmentdokumente erscheinen im Baum. Beim Deaktivieren wird aufgeräumt";
            case "he_IL": return "בהפעלה: הפרגמנט הבא של היום יופיע בחזרה הרשמית; דירוג = אישור קריאה (הכרטיס יוסר בסיום); מסמכי פרגמנט מוכנים מראש יופיעו בעץ. בכיבוי מתבצע ניקוי";
            case "ru_RU": return "При включении: следующий фрагмент дня появится в официальном повторении; оценка = подтверждение прочтения (карта удаляется); в дереве появятся предсозданные фрагменты. При выключении всё очищается";
            case "pl_PL": return "Po włączeniu: dzisiejszy następny fragment pojawi się w oficjalnym powtarzaniu; ocena = potwierdzenie przeczytania (karta usuwana); w drzewie pojawią się utworzone z góry fragmenty. Wyłączenie czyści wszystko";
            case "ar_SA": return "عند التفعيل: الجزء التالي لليوم يظهر في المراجعة الرسمية؛ التقييم = تأكيد القراءة (تُزال البطاقة بعد القراءة)؛ ستظهر مستندات أجزاء مُنشأة مسبقًا في الشجرة. الإيقاف ينظف كل شيء";
            case "pt_BR": return "Ativado: o próximo fragmento de hoje aparece na revisão oficial; avaliar = confirmar leitura (carta removida ao terminar); documentos de fragmento pré-criados aparecem na árvore. Desativar limpa tudo";
            case "en_US":
            default: return "When on: today's next piece appears in the official flashcard review; rating = confirm read (card removed once read); pre-built piece docs appear in the doc tree. Turning off cleans up";
        }
    }
    public get 分片自动加入背诵闪卡() {
        switch (this.lang) {
            case "zh_CN": return "分片自动加入背诵闪卡";
            case "zh_CHT": return "分片自動加入背誦閃卡";
            case "en_US":
            default: return "Auto-add pieces to flashcards";
        }
    }
    public get tip设置分片自动制卡() {
        switch (this.lang) {
            case "zh_CN": return "分片自动制卡（含写作书槽片/素材首推）：与「阅读曲线接管」独立——接管关着也生效，分片自动建卡进官方闪卡复习；关=不再建新分片卡，存量走完自然毕业（接管开着也同此口径）。其余卡型（摘抄/阅读点/文档卡）仍归接管开关管";
            case "zh_CHT": return "分片自動製卡（含寫作書槽片/素材首推）：與「閱讀曲線接管」獨立——接管關著也生效，分片自動建卡進官方閃卡複習；關=不再建新分片卡，存量走完自然畢業（接管開著也同此口徑）。其餘卡型（摘抄/閱讀點/文檔卡）仍歸接管開關管";
            case "en_US":
            default: return "Auto-card pieces (incl. writing slots/material first-push): independent of reading-curve takeover — pieces enter official flashcard review even with takeover off; off = stop building piece cards (existing ones finish naturally, same under takeover). Other card types (digest/reading-point/doc cards) remain governed by the takeover switch";
        }
    }
    public get 巡查频率() {
        switch (this.lang) {
            case "zh_CN": return "巡查频率";
            case "es_ES": return "Frecuencia de inspección";
            case "fr_FR": return "Fréquence d'inspection";
            case "ja_JP": return "巡回頻度";
            case "zh_CHT": return "巡查頻率";
            case "it_IT": return "Frequenza di ispezione";
            case "de_DE": return "Prüffrequenz";
            case "he_IL": return "תדירות סיור";
            case "ru_RU": return "Частота проверки";
            case "pl_PL": return "Częstotliwość inspekcji";
            case "ar_SA": return "تكرار الفحص";
            case "pt_BR": return "Frequência de inspeção";
            case "en_US":
            default: return "Sweep frequency";
        }
    }
    public get tip巡查频率() {
        switch (this.lang) {
            case "zh_CN": return "每隔多久自动巡查一次分片卡投影；关闭=仅在读片、翻卡等操作时巡查";
            case "es_ES": return "Cada cuánto inspeccionar automáticamente la proyección de tarjetas de fragmento; desactivado = solo al leer fragmentos o voltear tarjetas";
            case "fr_FR": return "Fréquence d'inspection automatique de la projection des cartes de fragment ; désactivé = uniquement lors de la lecture ou du passage de cartes";
            case "ja_JP": return "断片カードの投影を自動巡回する間隔；無効=断片を読んだりカードをめくる際にのみ巡回";
            case "zh_CHT": return "每隔多久自動巡查一次分片卡投影；關閉=僅在讀片、翻卡等操作時巡查";
            case "it_IT": return "Ogni quanto ispezionare automaticamente la proiezione delle carte frammento; disattivato = solo leggendo frammenti o girando carte";
            case "de_DE": return "Wie oft die Fragmentkarten-Projektion automatisch geprüft wird; aus = nur beim Lesen von Fragmenten oder Kartenwenden";
            case "he_IL": return "באיזה תדירות לבדוק אוטומטית את הקרנת כרטיסי הפרגמנט; כבוי = רק בקריאת פרגמנט או הפיכת כרטיס";
            case "ru_RU": return "Как часто автоматически проверять проекцию карточек-фрагментов; выключено = только при чтении фрагментов или перелистывании карточек";
            case "pl_PL": return "Jak często automatycznie sprawdzać projekcję kart fragmentów; wyłączone = tylko przy czytaniu fragmentów lub przełączaniu kart";
            case "ar_SA": return "كم مرة يتم فحص إسقاط بطاقات الأجزاء تلقائيًا؛ معطل = فقط عند قراءة الأجزاء أو قلب البطاقات";
            case "pt_BR": return "Com que frequência inspecionar automaticamente a projeção de cartões de fragmento; desativado = apenas ao ler fragmentos ou virar cartões";
            case "en_US":
            default: return "How often to auto-sweep the piece-card projection; off = only when reading pieces or flipping cards";
        }
    }
    public get 下一张() {
        switch (this.lang) {
            case "zh_CN": return "下一张";
            case "es_ES": return "Siguiente";
            case "fr_FR": return "Suivant";
            case "ja_JP": return "次へ";
            case "zh_CHT": return "下一張";
            case "it_IT": return "Successiva";
            case "de_DE": return "Weiter";
            case "he_IL": return "הבא";
            case "ru_RU": return "Далее";
            case "pl_PL": return "Następna";
            case "ar_SA": return "التالي";
            case "pt_BR": return "Próxima";
            case "en_US":
            default: return "Next";
        }
    }
    public get tip下一张() {
        switch (this.lang) {
            case "zh_CN": return "读完确认并进入下一片（空格/回车等价）";
            case "es_ES": return "Confirmar lectura y pasar al siguiente fragmento (espacio/enter)";
            case "fr_FR": return "Confirmer la lecture et passer au fragment suivant (espace/entrée)";
            case "ja_JP": return "読了確認して次の断片へ（スペース/Enter）";
            case "zh_CHT": return "讀完確認並進入下一片（空格/回車等價）";
            case "it_IT": return "Conferma la lettura e passa al frammento successivo (spazio/invio)";
            case "de_DE": return "Gelesen bestätigen und zum nächsten Fragment (Leertaste/Enter)";
            case "he_IL": return "אשר קריאה ועבור לפרגמנט הבא (רווח/Enter)";
            case "ru_RU": return "Подтвердить прочтение и перейти к следующему фрагменту (пробел/Enter)";
            case "pl_PL": return "Potwierdź przeczytanie i przejdź do następnego fragmentu (spacja/enter)";
            case "ar_SA": return "تأكيد القراءة والانتقال إلى الجزء التالي (مسافة/Enter)";
            case "pt_BR": return "Confirmar leitura e ir ao próximo fragmento (espaço/enter)";
            case "en_US":
            default: return "Confirm read and move to the next piece (space/enter)";
        }
    }
    public get 渐进阅读() {
        switch (this.lang) {
            case "zh_CN": return "渐进阅读";
            case "es_ES": return "Lectura progresiva";
            case "fr_FR": return "Lecture progressive";
            case "ja_JP": return "段階的読書";
            case "zh_CHT": return "漸進閱讀";
            case "it_IT": return "Lettura progressiva";
            case "de_DE": return "Progressives Lesen";
            case "he_IL": return "קריאה הדרגתית";
            case "ru_RU": return "Прогрессивное чтение";
            case "pl_PL": return "Czytanie progresywne";
            case "ar_SA": return "القراءة التدريجية";
            case "pt_BR": return "Leitura progressiva";
            case "en_US":
            default: return "Progressive reading";
        }
    }
    public get 禁用初始化渐进学习浮动按钮() {
        switch (this.lang) {
            case "zh_CN": return "禁用初始化渐进学习浮动按钮";
            case "es_ES": return "Deshabilitar inicialización de botones flotantes de aprendizaje progresivo";
            case "fr_FR": return "Désactiver l'initialisation des boutons flottants d'apprentissage progressif";
            case "ja_JP": return "段階的学習フローティングボタンの初期化を無効化";
            case "zh_CHT": return "禁用初始化漸進學習浮動按鈕";
            case "it_IT": return "Disabilita inizializzazione pulsanti fluttuanti apprendimento progressivo";
            case "de_DE": return "Initialisierung der schwebenden Buttons für progressives Lernen deaktivieren";
            case "he_IL": return "השבת אתחול כפתורים צפים של למידה הדרגתית";
            case "ru_RU": return "Отключить инициализацию плавающих кнопок прогрессивного обучения";
            case "pl_PL": return "Wyłącz inicjalizację pływających przycisków progresywnego uczenia się";
            case "ar_SA": return "تعطيل تهيئة أزرار التعلم التدريجي العائمة";
            case "pt_BR": return "Desabilitar inicialização de botões flutuantes de aprendizado progressivo";
            case "en_US":
            default: return "Disable initialization of progressive learning floating buttons";
        }
    }
    public get 恢复笔记颜色() {
        switch (this.lang) {
            case "zh_CN": return "恢复笔记颜色";
            case "es_ES": return "Restaurar color de nota";
            case "fr_FR": return "Restaurer la couleur de la note";
            case "ja_JP": return "ノートの色を復元";
            case "zh_CHT": return "恢復筆記顏色";
            case "it_IT": return "Ripristina colore nota";
            case "de_DE": return "Notizfarbe wiederherstellen";
            case "he_IL": return "שחזר צבע הערה";
            case "ru_RU": return "Восстановить цвет заметки";
            case "pl_PL": return "Przywróć kolor notatki";
            case "ar_SA": return "استعادة لون الملاحظة";
            case "pt_BR": return "Restaurar cor da nota";
            case "en_US":
            default: return "Restore note color";
        }
    }
    public get 如果有闪卡可复习自动在后台打开() {
        switch (this.lang) {
            case "zh_CN": return "如果有闪卡可复习，自动在后台打开页签，不打断当前工作";
            case "es_ES": return "Si hay tarjetas flash para repasar, abre automáticamente la pestaña en segundo plano sin interrumpir el trabajo actual";
            case "fr_FR": return "Si des cartes flash sont à réviser, ouvre automatiquement l'onglet en arrière-plan sans interrompre le travail en cours";
            case "ja_JP": return "復習するフラッシュカードがある場合、現在の作業を中断せずにバックグラウンドで自動的にタブを開きます";
            case "zh_CHT": return "如果有閃卡可複習，自動在後台打開頁簽，不打斷當前工作";
            case "it_IT": return "Se ci sono flashcard da revisionare, apre automaticamente il tab in secondo piano senza interrompere il lavoro corrente";
            case "de_DE": return "Wenn es Flashcards zum Wiederholen gibt, wird der Tab automatisch im Hintergrund geöffnet, ohne die aktuelle Arbeit zu stören";
            case "he_IL": return "אם יש קלפי פלאש לשינון, תקבל אוטומטית את הלשונית ברקע ללא הפרעה לעבודת הנוכחית";
            case "ru_RU": return "Если есть флешкарты для повторения, автоматически открывается вкладка в фоновом режиме, не прерывая текущую работу";
            case "pl_PL": return "Jeśli istnieją fiszki do powtórzenia, automatycznie otwiera się zakładka w tle, nie przerywając bieżącej pracy";
            case "ar_SA": return "إذا كانت هناك بطاقات فلاش للتعلم، فسيتم فتح التبويب تلقائيًا في الخلفية دون إعاقة العمل الحالي";
            case "pt_BR": return "Se houver flashcards para revisar, abre automaticamente a guia em segundo plano sem interromper o trabalho atual";
            case "en_US": return "If there are flashcards to review, automatically open the tab in the background without interrupting current work";
            default: return "If there are flashcards to review, automatically open the tab in the background without interrupting current work";
        }
    }
    public get 如果无法拖动() {
        switch (this.lang) {
            case "zh_CN": return "如果无法拖动，请排除问题，切回官方主题、禁用其他插件再试试。";
            case "es_ES": return "Si no se puede arrastrar, por favor elimine el problema, vuelva al tema oficial y desactive otros complementos para probarlo.";
            case "fr_FR": return "Si vous ne pouvez pas faire glisser, veuillez résoudre le problème, revenir au thème officiel et désactiver les autres plugins pour essayer.";
            case "ja_JP": return "ドラッグできない場合は、問題を解消し、公式テーマに戻し、他のプラグインを無効にして試してみてください。";
            case "zh_CHT": return "如果無法拖動，請排除問題，切回官方主題、禁用其他外掛再試試。";
            case "it_IT": return "Se non è possibile trascinare, risolvi il problema, torna al tema ufficiale e disabilita gli altri plugin per provare.";
            case "de_DE": return "Wenn Sie nicht ziehen können, beheben Sie das Problem, wechseln Sie zurück zum offiziellen Thema und deaktivieren Sie andere Plugins, um es zu versuchen.";
            case "he_IL": return "אם לא ניתן לגרור, נא לפתור את הבעיה, לחזור לנושא הרשמי ולבטל פלגינים אחרים ולנסות.";
            case "ru_RU": return "Если не удается перетащить, устраните проблему, вернитесь к официальной теме и отключите другие плагины, чтобы попробовать.";
            case "pl_PL": return "Jeśli nie można przeciągnąć, rozwiąż problem, wróć do oficjalnego motywu i wyłącz inne wtyczki, aby spróbować.";
            case "ar_SA": return "إذا لم يكن بإمكانك السحب، يرجى حل المشكلة، والعودة إلى الموضوع الرسمي، وتعطيل البرامج الإضافية الأخرى للمحاولة.";
            case "pt_BR": return "Se não puder arrastar, resolva o problema, volte ao tema oficial e desative outros plugins para tentar.";
            case "en_US": return "If you can't drag, please fix the problem, switch back to the official theme, disable other plugins and try again.";
            default: return "If you can't drag, please fix the problem, switch back to the official theme, disable other plugins and try again.";
        }
    }

    public get 清理文档内容到子文档() {
        switch (this.lang) {
            case "zh_CN": return "清理文档内容到子文档";
            case "es_ES": return "Limpiar el contenido del documento a subdocumentos";
            case "fr_FR": return "Nettoyer le contenu du document vers des sous-documents";
            case "ja_JP": return "ドキュメント内容をサブドキュメントにクリーンアップ";
            case "zh_CHT": return "清理文檔內容到子文檔";
            case "it_IT": return "Pulisci il contenuto del documento nei sotto-documenti";
            case "de_DE": return "Dokumenteninhalt in Unterdokumente bereinigen";
            case "he_IL": return "נקה את תוכן המסמך למסמכים secundariים";
            case "ru_RU": return "Очистить содержимое документа в поддокументы";
            case "pl_PL": return "Wyczyść zawartość dokumentu do poddokumentów";
            case "ar_SA": return "تنظيف محتوى المستند إلى المستندات الفرعية";
            case "pt_BR": return "Limpar o conteúdo do documento para subdocumentos";
            case "en_US":
            default: return "Clean document content to subdocuments";
        }
    }

    public get 清理文档内容() {
        switch (this.lang) {
            case "zh_CN": return "清理文档内容";
            case "es_ES": return "Limpiar contenido del documento";
            case "fr_FR": return "Nettoyer le contenu du document";
            case "ja_JP": return "ドキュメント内容をクリーンアップ";
            case "zh_CHT": return "清理文檔內容";
            case "it_IT": return "Pulisci il contenuto del documento";
            case "de_DE": return "Dokumenteninhalt bereinigen";
            case "he_IL": return "נקה את תוכן המסמך";
            case "ru_RU": return "Очистить содержимое документа";
            case "pl_PL": return "Wyczyść zawartość dokumentu";
            case "ar_SA": return "تنظيف محتوى المستند";
            case "pt_BR": return "Limpar o conteúdo do documento";
            case "en_US":
            default: return "Clean document content";
        }
    }

    public get 补充文件后缀() {
        switch (this.lang) {
            case "zh_CN": return "补充文件后缀，空格隔开";
            case "es_ES": return "Extensiones de archivo complementarias, separadas por espacios";
            case "fr_FR": return "Extensions de fichiers supplémentaires, séparées par des espaces";
            case "ja_JP": return "補足ファイル拡張子、スペースで区切る";
            case "zh_CHT": return "補充文件後綴，空格隔開";
            case "it_IT": return "Estensioni file supplementari, separate da spazi";
            case "de_DE": return "Zusätzliche Dateierweiterungen, durch Leerzeichen getrennt";
            case "he_IL": return "סיומות קבצים משלימות, מופרדות ברווחים";
            case "ru_RU": return "Дополнительные расширения файлов, разделенные пробелами";
            case "pl_PL": return "Dodatkowe rozszerzenia plików, oddzielone spacjami";
            case "ar_SA": return "لواحق الملفات التكميلية، مفصولة بمسافات";
            case "pt_BR": return "Extensões de arquivo complementares, separadas por espaços";
            case "en_US":
            default: return "Supplementary file extensions, separated by spaces";
        }
    }

    public get 选择组别() {
        switch (this.lang) {
            case "zh_CN": return "选择组别";
            case "es_ES": return "Seleccionar grupo";
            case "fr_FR": return "Sélectionner un groupe";
            case "ja_JP": return "グループを選択";
            case "zh_CHT": return "選擇組別";
            case "it_IT": return "Seleziona gruppo";
            case "de_DE": return "Gruppe auswählen";
            case "he_IL": return "בחר קבוצה";
            case "ru_RU": return "Выбрать группу";
            case "pl_PL": return "Wybierz grupę";
            case "ar_SA": return "اختر مجموعة";
            case "pt_BR": return "Selecionar grupo";
            case "en_US":
            default: return "Select Group";
        }
    }
    public get 当前模式() {
        switch (this.lang) {
            case "zh_CN": return "当前模式";
            case "es_ES": return "Modo actual";
            case "fr_FR": return "Mode actuel";
            case "ja_JP": return "現在のモード";
            case "zh_CHT": return "當前模式";
            case "it_IT": return "Modalità corrente";
            case "de_DE": return "Aktueller Modus";
            case "he_IL": return "מצב נוכחי";
            case "ru_RU": return "Текущий режим";
            case "pl_PL": return "Bieżący tryb";
            case "ar_SA": return "الوضع الحالي";
            case "pt_BR": return "Modo atual";
            case "en_US":
            default: return "Current Mode";
        }
    }
    public get 分组() {
        switch (this.lang) {
            case "zh_CN": return "分组";
            case "es_ES": return "Agrupar";
            case "fr_FR": return "Grouper";
            case "ja_JP": return "グループ化";
            case "zh_CHT": return "分組";
            case "it_IT": return "Raggruppa";
            case "de_DE": return "Gruppieren";
            case "he_IL": return "קבץ";
            case "ru_RU": return "Группировать";
            case "pl_PL": return "Grupuj";
            case "ar_SA": return "تجميع";
            case "pt_BR": return "Agrupar";
            case "en_US":
            default: return "Group";
        }
    }
    public get 不分组() {
        switch (this.lang) {
            case "zh_CN": return "不分组";
            case "es_ES": return "No agrupar";
            case "fr_FR": return "Ne pas grouper";
            case "ja_JP": return "グループ化しない";
            case "zh_CHT": return "不分組";
            case "it_IT": return "Non raggruppare";
            case "de_DE": return "Nicht gruppieren";
            case "he_IL": return "אל תקבץ";
            case "ru_RU": return "Не группировать";
            case "pl_PL": return "Nie grupuj";
            case "ar_SA": return "لا تجمع";
            case "pt_BR": return "Não agrupar";
            case "en_US":
            default: return "Ungrouped";
        }
    }

    public get 全局修复文档引用() {
        switch (this.lang) {
            case "zh_CN": return "全局修复文档引用";
            case "es_ES": return "Reparar referencias de documentos globalmente";
            case "fr_FR": return "Réparer globalement les références de documents";
            case "ja_JP": return "ドキュメント参照をグローバルに修復";
            case "zh_CHT": return "全局修復文檔引用";
            case "it_IT": return "Ripara globalmente i riferimenti ai documenti";
            case "de_DE": return "Dokumentreferenzen global reparieren";
            case "he_IL": return "תקן הפניות מסמך גלובליות";
            case "ru_RU": return "Глобально исправить ссылки на документы";
            case "pl_PL": return "Napraw globalnie odniesienia do dokumentów";
            case "ar_SA": return "إصلاح مراجع المستندات عالميًا";
            case "pt_BR": return "Reparar referências de documentos globalmente";
            case "en_US":
            default: return "Globally repair document references";
        }
    }
    public get 全局加固文档引用() {
        switch (this.lang) {
            case "zh_CN": return "全局加固文档引用";
            case "es_ES": return "Reforzar referencias de documentos globalmente";
            case "fr_FR": return "Renforcer globalement les références de documents";
            case "ja_JP": return "ドキュメント参照をグローバルに強化";
            case "zh_CHT": return "全局加固文檔引用";
            case "it_IT": return "Rafforza globalmente i riferimenti ai documenti";
            case "de_DE": return "Dokumentreferenzen global stärken";
            case "he_IL": return "חיזוק הפניות מסמך גלובליות";
            case "ru_RU": return "Глобально усилить ссылки на документы";
            case "pl_PL": return "Wzmocnij globalnie odniesienia do dokumentów";
            case "ar_SA": return "تعزيز مراجع المستندات عالميًا";
            case "pt_BR": return "Reforçar referências de documentos globalmente";
            case "en_US":
            default: return "Globally reinforce document references";
        }
    }

    public get 删除双向链接() {
        switch (this.lang) {
            case "zh_CN": return "删除双向链接";
            case "es_ES": return "Eliminar enlace bidireccional";
            case "fr_FR": return "Supprimer le lien bidirectionnel";
            case "ja_JP": return "双方向リンクを削除";
            case "zh_CHT": return "刪除雙向連結";
            case "it_IT": return "Elimina collegamento bidirezionale";
            case "de_DE": return "Bidirektionalen Link löschen";
            case "he_IL": return "מחק קישור דו-כיווני";
            case "ru_RU": return "Удалить двунаправленную ссылку";
            case "pl_PL": return "Usuń link dwukierunkowy";
            case "ar_SA": return "حذف الرابط ثنائي الاتجاه";
            case "pt_BR": return "Excluir link bidirecional";
            case "en_US":
            default: return "Delete Bidirectional Link";
        }
    }

    public get 块编辑器() {
        switch (this.lang) {
            case "zh_CN": return "块编辑器";
            case "es_ES": return "Editor de bloques";
            case "fr_FR": return "Éditeur de blocs";
            case "ja_JP": return "ブロックエディター";
            case "zh_CHT": return "塊編輯器";
            case "it_IT": return "Editor di blocchi";
            case "de_DE": return "Block-Editor";
            case "he_IL": return "עורך בלוקים";
            case "ru_RU": return "Редактор блоков";
            case "pl_PL": return "Edytor bloków";
            case "ar_SA": return "محرر الكتل";
            case "pt_BR": return "Editor de blocos";
            case "en_US":
            default: return "Block Editor";
        }
    }

    public get 取消钉住() {
        switch (this.lang) {
            case "zh_CN": return "取消钉住，恢复跟随当前文档";
            case "es_ES": return "Quitar fijado, volver a seguir el documento actual";
            case "fr_FR": return "Détacher et suivre à nouveau le document actuel";
            case "ja_JP": return "ピン留めを解除して現在の文書に追従";
            case "zh_CHT": return "取消釘住，恢復跟隨當前文檔";
            case "it_IT": return "Sblocca e torna a seguire il documento corrente";
            case "de_DE": return "Anheften aufheben und dem aktuellen Dokument wieder folgen";
            case "he_IL": return "בטל נעיצה וחזור לעקוב אחר המסמך הנוכחי";
            case "ru_RU": return "Открепить и снова следовать за текущим документом";
            case "pl_PL": return "Odepnij i wróć do podążania za bieżącym dokumentem";
            case "ar_SA": return "إلغاء التثبيت والعودة لمتابعة المستند الحالي";
            case "pt_BR": return "Desafixar e voltar a seguir o documento atual";
            case "en_US":
            default: return "Unpin and follow the current document again";
        }
    }

    public get 显示块编辑器悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "显示块编辑器悬浮球（常驻收缩球，点击展开编辑器面板）";
            case "zh_CHT": return "顯示塊編輯器懸浮球（常駐收縮球，點擊展開編輯器面板）";
            case "ja_JP": return "ブロックエディタのフローティングボールを表示（常駐ボール、クリックでパネル展開）";
            case "es_ES": return "Mostrar el balón flotante del editor de bloques (balón permanente; clic para desplegar el panel)";
            case "fr_FR": return "Afficher la balle flottante de l'éditeur de blocs (balle permanente ; clic pour déplier le panneau)";
            case "it_IT": return "Mostra la palla flottante dell'editor di blocchi (palla persistente; clic per espandere il pannello)";
            case "de_DE": return "Schwebenden Ball des Block-Editors anzeigen (dauerhafter Ball; Klick klappt das Bedienfeld aus)";
            case "he_IL": return "הצג כדור צף של עורך הבלוקים (כדור קבוע; לחיצה מרחיבה את הפאנל)";
            case "ru_RU": return "Показывать плавающий шар блочного редактора (постоянный шар; клик разворачивает панель)";
            case "pl_PL": return "Pokaż pływającą kulę edytora bloków (stała kula; klik rozwija panel)";
            case "ar_SA": return "إظهار الكرة العائمة لمحرر الكتل (كرة دائمة؛ النقر يوسّع اللوحة)";
            case "pt_BR": return "Mostrar a bola flutuante do editor de blocos (bola permanente; clique expande o painel)";
            case "en_US":
            default: return "Show block editor floating ball (persistent ball; click to expand the panel)";
        }
    }

    public get 钉住当前文档() {
        switch (this.lang) {
            case "zh_CN": return "钉住当前文档";
            case "zh_CHT": return "釘住當前文檔";
            case "ja_JP": return "現在の文書をピン留め";
            case "es_ES": return "Fijar el documento actual";
            case "fr_FR": return "Épingler le document actuel";
            case "it_IT": return "Fissa il documento corrente";
            case "de_DE": return "Aktuelles Dokument anheften";
            case "he_IL": return "נעץ את המסמך הנוכחי";
            case "ru_RU": return "Закрепить текущий документ";
            case "pl_PL": return "Przypnij bieżący dokument";
            case "ar_SA": return "تثبيت المستند الحالي";
            case "pt_BR": return "Fixar o documento atual";
            case "en_US":
            default: return "Pin the current document";
        }
    }

    // 块编辑器二期期1（spec §1.1）：面板收起钮 aria-label——只折叠回球，非关闭
    public get 收起面板() {
        switch (this.lang) {
            case "zh_CN": return "收起面板，折叠为悬浮球";
            case "es_ES": return "Contraer el panel a una bola flotante";
            case "fr_FR": return "Réduire le panneau en balle flottante";
            case "ja_JP": return "パネルを折りたたんでフローティングボールにする";
            case "zh_CHT": return "收起面板，折疊為懸浮球";
            case "it_IT": return "Comprimi il pannello in una sfera flottante";
            case "de_DE": return "Panel zu schwebendem Ball einklappen";
            case "he_IL": return "צמצם את הפאנל לכדור צף";
            case "ru_RU": return "Свернуть панель в плавающий шар";
            case "pl_PL": return "Zwiń panel do pływającej kulki";
            case "ar_SA": return "تصغير اللوحة إلى كرة عائمة";
            case "pt_BR": return "Recolher o painel em uma bola flutuante";
            case "en_US":
            default: return "Collapse panel to floating ball";
        }
    }

    // 块编辑器节列表收/展（fballfeedback □6）：工具行行首钮 aria-label，按当前态二选一
    public get 收起节列表() {
        switch (this.lang) {
            case "zh_CN": return "收起目录列表，正文占满窗口";
            case "zh_CHT": return "收起目錄列表，正文佔滿窗口";
            case "ja_JP": return "目次リストを折りたたみ、本文を全画面に";
            case "es_ES": return "Plegar la lista de secciones, el contenido ocupa toda la ventana";
            case "fr_FR": return "Replier la liste des sections, le contenu occupe toute la fenêtre";
            case "it_IT": return "Comprimi l'elenco delle sezioni, il contenuto occupa tutta la finestra";
            case "de_DE": return "Abschnittsliste einklappen, Inhalt füllt das Fenster";
            case "he_IL": return "צמצם את רשימת הסעיפים, התוכן ממלא את החלון";
            case "ru_RU": return "Свернуть список разделов, содержимое займёт всё окно";
            case "pl_PL": return "Zwiń listę sekcji, treść zajmie całe okno";
            case "ar_SA": return "تصغير قائمة الأقسام ليملأ المحتوى النافذة";
            case "pt_BR": return "Recolher a lista de seções, o conteúdo ocupa toda a janela";
            case "en_US":
            default: return "Collapse section list, content fills the window";
        }
    }

    public get 展开节列表() {
        switch (this.lang) {
            case "zh_CN": return "展开目录列表";
            case "zh_CHT": return "展開目錄列表";
            case "ja_JP": return "目次リストを展開";
            case "es_ES": return "Desplegar la lista de secciones";
            case "fr_FR": return "Déplier la liste des sections";
            case "it_IT": return "Espandi l'elenco delle sezioni";
            case "de_DE": return "Abschnittsliste ausklappen";
            case "he_IL": return "הרחב את רשימת הסעיפים";
            case "ru_RU": return "Развернуть список разделов";
            case "pl_PL": return "Rozwiń listę sekcji";
            case "ar_SA": return "توسيع قائمة الأقسام";
            case "pt_BR": return "Expandir a lista de seções";
            case "en_US":
            default: return "Expand section list";
        }
    }

    // 块编辑器目录侧边化（blockside □2）：布局切换钮 aria-label，按当前态二选一（态显操作方向，
    // 与折叠钮 ▾收/▸展 同约定）。记忆走 localStorage 不进设置面板；移动端恒上下无此钮
    public get 切换为侧边布局() {
        switch (this.lang) {
            case "zh_CN": return "切换为侧边布局，目录在左、内容在右";
            case "zh_CHT": return "切換為側邊佈局，目錄在左、內容在右";
            case "ja_JP": return "サイドレイアウトに切り替え（目次左・本文右）";
            case "es_ES": return "Cambiar al diseño lateral, índice a la izquierda y contenido a la derecha";
            case "fr_FR": return "Passer en disposition latérale, sommaire à gauche et contenu à droite";
            case "it_IT": return "Passa al layout laterale, indice a sinistra e contenuto a destra";
            case "de_DE": return "Zum Seitenlayout wechseln, Verzeichnis links und Inhalt rechts";
            case "he_IL": return "מעבר לפריסת צד, תוכן עניינים משמאל ותוכן מימין";
            case "ru_RU": return "Переключить на боковую разметку: оглавление слева, содержимое справа";
            case "pl_PL": return "Przełącz na układ boczny, spis treści po lewej i treść po prawej";
            case "ar_SA": return "التبديل إلى تخطيط جانبي، الفهرس يسارًا والمحتوى يمينًا";
            case "pt_BR": return "Alternar para layout lateral, índice à esquerda e conteúdo à direita";
            case "en_US":
            default: return "Switch to side layout, outline on the left and content on the right";
        }
    }

    public get 切换为上下布局() {
        switch (this.lang) {
            case "zh_CN": return "切换为上下布局，目录在正文上方";
            case "zh_CHT": return "切換為上下佈局，目錄在正文上方";
            case "ja_JP": return "上下レイアウトに切り替え（目次は本文の上）";
            case "es_ES": return "Cambiar al diseño vertical, índice encima del contenido";
            case "fr_FR": return "Passer en disposition verticale, sommaire au-dessus du contenu";
            case "it_IT": return "Passa al layout verticale, indice sopra il contenuto";
            case "de_DE": return "Zum vertikalen Layout wechseln, Verzeichnis über dem Inhalt";
            case "he_IL": return "מעבר לפריסה אנכית, תוכן עניינים מעל התוכן";
            case "ru_RU": return "Переключить на вертикальную разметку: оглавление над содержимым";
            case "pl_PL": return "Przełącz na układ pionowy, spis treści nad treścią";
            case "ar_SA": return "التبديل إلى تخطيط عمودي، الفهرس أعلى المحتوى";
            case "pt_BR": return "Alternar para layout vertical, índice acima do conteúdo";
            case "en_US":
            default: return "Switch to vertical layout, outline above the content";
        }
    }

    // 侧边布局比例拖条（blockside □3）：separator aria-label
    public get 拖动调整目录栏宽度() {
        switch (this.lang) {
            case "zh_CN": return "拖动调整目录栏宽度";
            case "zh_CHT": return "拖動調整目錄欄寬度";
            case "ja_JP": return "ドラッグして目次欄の幅を調整";
            case "es_ES": return "Arrastre para ajustar el ancho de la columna del índice";
            case "fr_FR": return "Faites glisser pour ajuster la largeur de la colonne du sommaire";
            case "it_IT": return "Trascina per regolare la larghezza della colonna dell'indice";
            case "de_DE": return "Ziehen, um die Breite der Verzeichnisspalte anzupassen";
            case "he_IL": return "גרור כדי להתאים את רוחב עמודת תוכן העניינים";
            case "ru_RU": return "Перетащите, чтобы изменить ширину колонки оглавления";
            case "pl_PL": return "Przeciągnij, aby dostosować szerokość kolumny spisu treści";
            case "ar_SA": return "اسحب لضبط عرض عمود الفهرس";
            case "pt_BR": return "Arraste para ajustar a largura da coluna do índice";
            case "en_US":
            default: return "Drag to adjust outline column width";
        }
    }

    public get 白名单为空请先在文档树中右键添加文档() {
        switch (this.lang) {
            case "zh_CN": return "白名单为空，请在文档树中右键添加文件夹或文档";
            case "es_ES": return "La lista blanca está vacía, haga clic derecho en el árbol de documentos para agregar carpetas o documentos";
            case "fr_FR": return "La liste blanche est vide, faites un clic droit sur l'arbre des documents pour ajouter des dossiers ou des documents";
            case "ja_JP": return "ホワイトリストが空です。ドキュメントツリーで右クリックして、フォルダーまたはドキュメントを追加してください";
            case "zh_CHT": return "白名單為空，請在文件樹中右鍵添加資料夾或文件";
            case "it_IT": return "La whitelist è vuota, fare clic con il tasto destro sull'albero dei documenti per aggiungere cartelle o documenti";
            case "de_DE": return "Die Whitelist ist leer. Klicken Sie mit der rechten Maustaste auf den Dokumentbaum, um Ordner oder Dokumente hinzuzufügen";
            case "he_IL": return "הרשימה הלבנה ריקה, לחץ לחיצה ימנית על עץ המסמכים כדי להוסיף תיקיות או מסמכים";
            case "ru_RU": return "Белый список пуст, щелкните правой кнопкой мыши по дереву документов, чтобы добавить папки или документы";
            case "pl_PL": return "Biała lista jest pusta, kliknij prawym przyciskiem myszy drzewo dokumentów, aby dodać foldery lub dokumenty";
            case "ar_SA": return "القائمة البيضاء فارغة، يرجى النقر بزر الماوس الأيمن على شجرة المستندات لإضافة مجلدات أو مستندات";
            case "pt_BR": return "A lista branca está vazia, clique com o botão direito na árvore de documentos para adicionar pastas ou documentos";
            case "en_US":
            default: return "Whitelist is empty, please right-click in the document tree to add folders or documents";
        }
    }
    public get 黑名单为空可在文档树中右键添加() {
        switch (this.lang) {
            case "zh_CN": return "黑名单为空，可在文档树中右键添加文件夹或文档";
            case "es_ES": return "La lista negra está vacía, haga clic derecho en el árbol de documentos para agregar carpetas o documentos";
            case "fr_FR": return "La liste noire est vide, faites un clic droit sur l'arbre des documents pour ajouter des dossiers ou des documents";
            case "ja_JP": return "ブラックリストが空です。ドキュメントツリーで右クリックして、フォルダーまたはドキュメントを追加してください";
            case "zh_CHT": return "黑名單為空，可在文件樹中右鍵添加資料夾或文件";
            case "it_IT": return "La blacklist è vuota, fare clic con il tasto destro sull'albero dei documenti per aggiungere cartelle o documenti";
            case "de_DE": return "Die Blacklist ist leer, klicken Sie mit der rechten Maustaste auf den Dokumentbaum, um Ordner oder Dokumente hinzuzufügen";
            case "he_IL": return "הרשימה השחורה ריקה, לחץ לחיצה ימנית על עץ המסמכים כדי להוסיף תיקיות או מסמכים";
            case "ru_RU": return "Черный список пуст, щелкните правой кнопкой мыши по дереву документов, чтобы добавить папки или документы";
            case "pl_PL": return "Czarna lista jest pusta, kliknij prawym przyciskiem myszy drzewo dokumentów, aby dodać foldery lub dokumenty";
            case "ar_SA": return "القائمة السوداء فارغة، يرجى النقر بزر الماوس الأيمن على شجرة المستندات لإضافة مجلدات أو مستندات";
            case "pt_BR": return "A lista negra está vazia, clique com o botão direito na árvore de documentos para adicionar pastas ou documentos";
            case "en_US":
            default: return "Blacklist is empty, you can right-click in the document tree to add folders or documents";
        }
    }

    public get 导出所有文件() {
        switch (this.lang) {
            case "zh_CN": return "导出所有文件";
            case "es_ES": return "Exportar todos los archivos";
            case "fr_FR": return "Exporter tous les fichiers";
            case "ja_JP": return "すべてのファイルをエクスポート";
            case "zh_CHT": return "導出所有文件";
            case "it_IT": return "Esporta tutti i file";
            case "de_DE": return "Alle Dateien exportieren";
            case "he_IL": return "ייצא את כל הקבצים";
            case "ru_RU": return "Экспортировать все файлы";
            case "pl_PL": return "Eksportuj wszystkie pliki";
            case "ar_SA": return "تصدير جميع الملفات";
            case "pt_BR": return "Exportar todos os arquivos";
            case "en_US": return "Export all files";
            default: return "Export all files";
        }
    }

    public get 导入markdownOrText() {
        switch (this.lang) {
            case "zh_CN": return "导入markdown或者文本文件";
            case "es_ES": return "Importar archivos markdown o de texto";
            case "fr_FR": return "Importer des fichiers markdown ou texte";
            case "ja_JP": return "Markdownまたはテキストファイルをインポート";
            case "zh_CHT": return "匯入markdown或者文字檔案";
            case "it_IT": return "Importa file markdown o di testo";
            case "de_DE": return "Markdown- oder Textdateien importieren";
            case "he_IL": return "ייבוא קובצי markdown או טקסט";
            case "ru_RU": return "Импорт markdown или текстовых файлов";
            case "pl_PL": return "Importuj pliki markdown lub tekstowe";
            case "ar_SA": return "استيراد ملفات markdown أو النص";
            case "pt_BR": return "Importar arquivos markdown ou de texto";
            case "en_US":
            default: return "Import markdown or text files";
        }
    }

    public get 确认() {
        switch (this.lang) {
            case "zh_CN": return "确认";
            case "es_ES": return "Confirmar";
            case "fr_FR": return "Confirmer";
            case "ja_JP": return "確認";
            case "zh_CHT": return "確認";
            case "it_IT": return "Conferma";
            case "de_DE": return "Bestätigen";
            case "he_IL": return "אישור";
            case "ru_RU": return "Подтвердить";
            case "pl_PL": return "Potwierdź";
            case "ar_SA": return "تأكيد";
            case "pt_BR": return "Confirmar";
            case "en_US":
            default: return "Confirm";
        }
    }

    public get utf8Encoding() {
        switch (this.lang) {
            case "zh_CN": return "文件编码必须是utf8";
            case "es_ES": return "La codificación del archivo debe ser UTF-8";
            case "fr_FR": return "L'encodage du fichier doit être UTF-8";
            case "ja_JP": return "ファイルのエンコーディングはUTF-8である必要があります";
            case "zh_CHT": return "文件編碼必須是utf8";
            case "it_IT": return "La codifica del file deve essere UTF-8";
            case "de_DE": return "Die Dateikodierung muss UTF-8 sein";
            case "he_IL": return "קידוד הקובץ חייב להיות UTF-8";
            case "ru_RU": return "Кодировка файла должна быть UTF-8";
            case "pl_PL": return "Kodowanie pliku musi być UTF-8";
            case "ar_SA": return "يجب أن يكون ترميز الملف UTF-8";
            case "pt_BR": return "A codificação do arquivo deve ser UTF-8";
            case "en_US":
            default: return "File encoding must be UTF-8";
        }
    }

    public get 请填写文件的路径() {
        switch (this.lang) {
            case "zh_CN": return "请填写文件的路径";
            case "es_ES": return "Por favor, rellene la ruta del archivo";
            case "fr_FR": return "Veuillez remplir le chemin du fichier";
            case "ja_JP": return "ファイルのパスを入力してください";
            case "zh_CHT": return "請填寫文件的路徑";
            case "it_IT": return "Per favore, inserisci il percorso del file";
            case "de_DE": return "Bitte geben Sie den Dateipfad ein";
            case "he_IL": return "אנא מלא את נתיב הקובץ";
            case "ru_RU": return "Пожалуйста, заполните путь к файлу";
            case "pl_PL": return "Proszę wypełnić ścieżkę pliku";
            case "ar_SA": return "يرجى ملء مسار الملف";
            case "pt_BR": return "Por favor, preencha o caminho do arquivo";
            case "en_US":
            default: return "Please fill in the file path";
        }
    }

    public get 没有有效的摘抄内容() {
        switch (this.lang) {
            case "zh_CN": return "没有有效的摘抄内容";
            case "es_ES": return "No hay contenido de extracción válido";
            case "fr_FR": return "Aucun contenu d'extraction valide";
            case "ja_JP": return "有効な摘抄コンテンツがありません";
            case "zh_CHT": return "沒有有效的摘抄內容";
            case "it_IT": return "Nessun contenuto di estrazione valido";
            case "de_DE": return "Kein gültiger Extraktionsinhalt";
            case "he_IL": return "אין תוכן חילוץ חוקי";
            case "ru_RU": return "Нет действительного содержимого для извлечения";
            case "pl_PL": return "Brak ważnej zawartości ekstrakcji";
            case "ar_SA": return "لا يوجد محتوى استخراج صالح";
            case "pt_BR": return "Nenhum conteúdo de extração válido";
            case "en_US":
            default: return "No valid extraction content";
        }
    }

    public get docNotFound() {
        switch (this.lang) {
            case "zh_CN": return "无法找到文档";
            case "es_ES": return "Documento no encontrado";
            case "fr_FR": return "Document non trouvé";
            case "ja_JP": return "ドキュメントが見つかりません";
            case "zh_CHT": return "無法找到文檔";
            case "it_IT": return "Documento non trovato";
            case "de_DE": return "Dokument nicht gefunden";
            case "he_IL": return "מסמך לא נמצא";
            case "ru_RU": return "Документ не найден";
            case "pl_PL": return "Nie znaleziono dokumentu";
            case "ar_SA": return "المستند غير موجود";
            case "pt_BR": return "Documento não encontrado";
            case "en_US":
            default: return "Document not found";
        }
    }

    public get 需要开启闪卡优先级功能() {
        switch (this.lang) {
            case "zh_CN": return "需要开启闪卡优先级功能";
            case "es_ES": return "Necesita activar la función de prioridad de tarjetas";
            case "fr_FR": return "Besoin d'activer la fonction de priorité des cartes";
            case "ja_JP": return "フラッシュカードの優先度機能を有効にする必要があります";
            case "zh_CHT": return "需要開啟閃卡優先級功能";
            case "it_IT": return "È necessario abilitare la funzione di priorità delle flashcard";
            case "de_DE": return "Kartenprioritätsfunktion muss aktiviert werden";
            case "he_IL": return "צריך להפעיל את פונקציית עדיפות הכרטיס";
            case "ru_RU": return "Нужно включить функцию приоритета карточек";
            case "pl_PL": return "Trzeba włączyć funkcję priorytetu fiszek";
            case "ar_SA": return "بحاجة إلى تفعيل وظيفة أولوية البطاقة";
            case "pt_BR": return "Precisa ativar a função de prioridade do cartão";
            case "en_US":
            default: return "Need to enable card priority feature";
        }
    }
    public get 已激活() {
        switch (this.lang) {
            case "zh_CN": return "已激活";
            case "es_ES": return "Activado";
            case "fr_FR": return "Activé";
            case "ja_JP": return "有効化済み";
            case "zh_CHT": return "已激活";
            case "it_IT": return "Attivato";
            case "de_DE": return "Aktiviert";
            case "he_IL": return "הופעל";
            case "ru_RU": return "Активировано";
            case "pl_PL": return "Aktywowano";
            case "ar_SA": return "تم التفعيل";
            case "pt_BR": return "Ativado";
            case "en_US":
            default: return "Activated";
        }
    }
    public get 打开番茄工具箱购买页() {
        switch (this.lang) {
            case "zh_CN": return "打开番茄工具箱购买页";
            case "es_ES": return "Abrir la página de compra de la caja de herramientas Pomodoro";
            case "fr_FR": return "Ouvrir la page d'achat de la boîte à outils Pomodoro";
            case "ja_JP": return "トマトツールボックスの購入ページを開く";
            case "zh_CHT": return "打開番茄工具箱購買頁";
            case "it_IT": return "Apri la pagina di acquisto degli strumenti Pomodoro";
            case "de_DE": return "Kaufseite der Pomodoro-Werkzeugkasten öffnen";
            case "he_IL": return "פתח את דף הרכישה של תיבת כלים פומודורו";
            case "ru_RU": return "Открыть страницу покупки помидорного набора инструментов";
            case "pl_PL": return "Otwórz stronę zakupu narzędzi Pomodoro";
            case "ar_SA": return "افتح صفحة شراء صندوق أدوات بومودورو";
            case "pt_BR": return "Abrir a página de compra da caixa de ferramentas Pomodoro";
            case "en_US":
            default: return "Open the Pomodoro toolbox purchase page";
        }
    }
    public get 打开渐进学习购买页() {
        switch (this.lang) {
            case "zh_CN": return "打开渐进学习购买页";
            case "es_ES": return "Abrir la página de compra de aprendizaje progresivo";
            case "fr_FR": return "Ouvrir la page d'achat de l'apprentissage progressif";
            case "ja_JP": return "段階的学習の購入ページを開く";
            case "zh_CHT": return "打開漸進學習購買頁";
            case "it_IT": return "Apri la pagina di acquisto dell'apprendimento progressivo";
            case "de_DE": return "Kaufseite des progressiven Lernens öffnen";
            case "he_IL": return "פתח את דף הרכישה של למידה הדרגתית";
            case "ru_RU": return "Открыть страницу покупки прогрессивного обучения";
            case "pl_PL": return "Otwórz stronę zakupu progresywnego uczenia się";
            case "ar_SA": return "افتح صفحة شراء التعلم التدريجي";
            case "pt_BR": return "Abrir a página de compra do aprendizado progressivo";
            case "en_US":
            default: return "Open the progressive learning purchase page";
        }
    }
    public get 购买页() {
        switch (this.lang) {
            case "zh_CN": return "购买";
            case "es_ES": return "Comprar";
            case "fr_FR": return "Acheter";
            case "ja_JP": return "購入";
            case "zh_CHT": return "購買";
            case "it_IT": return "Acquista";
            case "de_DE": return "Kaufen";
            case "he_IL": return "רכישה";
            case "ru_RU": return "Купить";
            case "pl_PL": return "Kup";
            case "ar_SA": return "شراء";
            case "pt_BR": return "Comprar";
            case "en_US":
            default: return "Purchase";
        }
    }
    public get 复购或赠送() {
        switch (this.lang) {
            case "zh_CN": return "复购 / 赠送";
            case "es_ES": return "Recomprar / Regalar";
            case "fr_FR": return "Racheter / Offrir";
            case "ja_JP": return "再購入 / ギフト";
            case "zh_CHT": return "復購 / 贈送";
            case "it_IT": return "Riacquista / Regala";
            case "de_DE": return "Erneut kaufen / Verschenken";
            case "he_IL": return "רכישה חוזרת / מתנה";
            case "ru_RU": return "Купить снова / Подарить";
            case "pl_PL": return "Kup ponownie / Podaruj";
            case "ar_SA": return "إعادة الشراء / إهداء";
            case "pt_BR": return "Recomprar / Presentear";
            case "en_US":
            default: return "Buy again / Gift";
        }
    }
    public get 您已购买无需重复购买() {
        switch (this.lang) {
            case "zh_CN": return "您已购买，无需重复购买；如遇问题可联系客服。";
            case "es_ES": return "Ya lo ha comprado, no necesita comprar de nuevo; si tiene problemas, contacte con atención al cliente.";
            case "fr_FR": return "Vous avez déjà acheté, inutile de racheter ; en cas de problème, contactez le service client.";
            case "ja_JP": return "購入済みのため、再購入は不要です。問題がある場合はカスタマーサポートまで。";
            case "zh_CHT": return "您已購買，無需重複購買；如遇問題可聯繫客服。";
            case "it_IT": return "Hai già acquistato, non è necessario ricomprare; in caso di problemi contatta l'assistenza.";
            case "de_DE": return "Sie haben bereits gekauft, ein erneuter Kauf ist nicht nötig; bei Problemen wenden Sie sich an den Support.";
            case "he_IL": return "כבר רכשת, אין צורך לרכוש שוב; בבעיות פנה לשירות הלקוחות.";
            case "ru_RU": return "Вы уже купили, повторная покупка не требуется; при проблемах обратитесь в поддержку.";
            case "pl_PL": return "Już kupiłeś, nie musisz kupować ponownie; w razie problemów skontaktuj się z pomocą techniczną.";
            case "ar_SA": return "لقد اشتريت بالفعل، ولا حاجة للشراء مرة أخرى؛ في حال وجود مشاكل تواصل مع خدمة العملاء.";
            case "pt_BR": return "Você já comprou, não precisa comprar novamente; em caso de problemas, contate o suporte.";
            case "en_US":
            default: return "You have already purchased; no need to buy again. Contact support if you have issues.";
        }
    }

    // 快捷键就地修改（2026-08-24 □5）HotkeyCap 组件文案
    public get 点击修改快捷键() {
        switch (this.lang) {
            case "zh_CN": return "点击修改快捷键\nEsc 取消\nBackspace 删除";
            case "zh_CHT": return "點擊修改快捷鍵\nEsc 取消\nBackspace 刪除";
            case "es_ES": return "Clic para cambiar el atajo\nEsc para cancelar\nRetroceso para eliminar";
            case "fr_FR": return "Cliquer pour modifier le raccourci\nÉchap pour annuler\nRetour arrière pour supprimer";
            case "ja_JP": return "クリックでショートカットを変更\nEsc でキャンセル\nBackspace で削除";
            case "it_IT": return "Clicca per modificare\nEsc per annullare\nBackspace per eliminare";
            case "de_DE": return "Klicken zum Ändern\nEsc zum Abbrechen\nRücktaste zum Löschen";
            case "he_IL": return "לחץ לשינוי הקיצור\nEsc לביטול\nBackspace למחיקה";
            case "ru_RU": return "Нажмите, чтобы изменить\nEsc — отмена\nBackspace — удалить";
            case "pl_PL": return "Kliknij, aby zmienić\nEsc — anuluj\nBackspace — usuń";
            case "ar_SA": return "انقر لتغيير الاختصار\nEsc للإلغاء\nBackspace للحذف";
            case "pt_BR": return "Clique para alterar o atalho\nEsc para cancelar\nBackspace para excluir";
            case "en_US":
            default: return "Click to change hotkey\nEsc to cancel\nBackspace to remove";
        }
    }
    public get 按下新组合键() {
        switch (this.lang) {
            case "zh_CN": return "按下新组合键…";
            case "zh_CHT": return "按下新組合鍵…";
            case "es_ES": return "Pulsa la nueva combinación…";
            case "fr_FR": return "Appuyez sur la nouvelle combinaison…";
            case "ja_JP": return "新しい組み合わせを押してください…";
            case "it_IT": return "Premi la nuova combinazione…";
            case "de_DE": return "Neue Kombination drücken…";
            case "he_IL": return "הקש שילוב חדש…";
            case "ru_RU": return "Нажмите новую комбинацию…";
            case "pl_PL": return "Naciśnij nową kombinację…";
            case "ar_SA": return "اضغط التركيبة الجديدة…";
            case "pt_BR": return "Pressione a nova combinação…";
            case "en_US":
            default: return "Press new combination…";
        }
    }
    public 与其冲突的快捷键(x: string) {
        switch (this.lang) {
            case "zh_CN": return `冲突：${x}`;
            case "zh_CHT": return `衝突：${x}`;
            case "es_ES": return `Conflicto con: ${x}`;
            case "fr_FR": return `Conflit avec : ${x}`;
            case "ja_JP": return `競合：${x}`;
            case "it_IT": return `In conflitto con: ${x}`;
            case "de_DE": return `Konflikt mit: ${x}`;
            case "he_IL": return `התנגשות עם: ${x}`;
            case "ru_RU": return `Конфликтует с: ${x}`;
            case "pl_PL": return `Konflikt z: ${x}`;
            case "ar_SA": return `تعارض مع: ${x}`;
            case "pt_BR": return `Conflito com: ${x}`;
            case "en_US":
            default: return `Conflicts with: ${x}`;
        }
    }
    public 建议改用(x: string) {
        switch (this.lang) {
            case "zh_CN": return `建议改用 ${x}`;
            case "zh_CHT": return `建議改用 ${x}`;
            case "es_ES": return `Prueba ${x}`;
            case "fr_FR": return `Essayez ${x}`;
            case "ja_JP": return `${x} を推奨`;
            case "it_IT": return `Prova ${x}`;
            case "de_DE": return `Versuche ${x}`;
            case "he_IL": return `נסה ${x}`;
            case "ru_RU": return `Попробуйте ${x}`;
            case "pl_PL": return `Wypróbuj ${x}`;
            case "ar_SA": return `جرّب ${x}`;
            case "pt_BR": return `Tente ${x}`;
            case "en_US":
            default: return `Try ${x} instead`;
        }
    }
    public get 快捷键需要修饰键() {
        switch (this.lang) {
            case "zh_CN": return "单字符键会拦截输入，需搭配 ⌘/⌥/⌃ 修饰键";
            case "zh_CHT": return "單字元鍵會攔截輸入，需搭配 ⌘/⌥/⌃ 修飾鍵";
            case "es_ES": return "Las teclas simples bloquean la escritura; añade un modificador ⌘/⌥/⌃";
            case "fr_FR": return "Les touches seules bloquent la saisie ; ajoutez un modificateur ⌘/⌥/⌃";
            case "ja_JP": return "単一キーは入力を妨げます。⌘/⌥/⌃ 修飾キーを追加してください";
            case "it_IT": return "I tasti singoli bloccano la digitazione; aggiungi un modificatore ⌘/⌥/⌃";
            case "de_DE": return "Einzelne Tasten blockieren die Eingabe; füge ⌘/⌥/⌃ hinzu";
            case "he_IL": return "מקש בודד חוסם הקלדה; הוסף מקש החלפה ⌘/⌥/⌃";
            case "ru_RU": return "Одиночные клавиши мешают вводу; добавьте модификатор ⌘/⌥/⌃";
            case "pl_PL": return "Pojedyncze klawisze blokują pisanie; dodaj modyfikator ⌘/⌥/⌃";
            case "ar_SA": return "المفاتيح المفردة تعيق الكتابة؛ أضف مفتاح تعديل ⌘/⌥/⌃";
            case "pt_BR": return "Teclas simples bloqueiam a digitação; adicione um modificador ⌘/⌥/⌃";
            case "en_US":
            default: return "Single keys block typing; add a ⌘/⌥/⌃ modifier";
        }
    }
    public get 系统保留快捷键() {
        switch (this.lang) {
            case "zh_CN": return "系统保留快捷键，不可使用";
            case "zh_CHT": return "系統保留快捷鍵，不可使用";
            case "es_ES": return "Reservado por el sistema";
            case "fr_FR": return "Réservé par le système";
            case "ja_JP": return "システム予約のショートカットです";
            case "it_IT": return "Riservato dal sistema";
            case "de_DE": return "Vom System reserviert";
            case "he_IL": return "שמור למערכת";
            case "ru_RU": return "Зарезервировано системой";
            case "pl_PL": return "Zarezerwowane przez system";
            case "ar_SA": return "محجوز للنظام";
            case "pt_BR": return "Reservado pelo sistema";
            case "en_US":
            default: return "Reserved by the system";
        }
    }
    public get 已恢复默认() {
        switch (this.lang) {
            case "zh_CN": return "已恢复默认";
            case "zh_CHT": return "已恢復預設";
            case "es_ES": return "Restablecido";
            case "fr_FR": return "Réinitialisé";
            case "ja_JP": return "デフォルトに戻しました";
            case "it_IT": return "Ripristinato";
            case "de_DE": return "Zurückgesetzt";
            case "he_IL": return "אופס לברירת מחדל";
            case "ru_RU": return "Сброшено";
            case "pl_PL": return "Przywrócono domyślne";
            case "ar_SA": return "تمت الاستعادة";
            case "pt_BR": return "Redefinido";
            case "en_US":
            default: return "Reset to default";
        }
    }
    public get 已生效() {
        switch (this.lang) {
            case "zh_CN": return "已生效";
            case "zh_CHT": return "已生效";
            case "es_ES": return "Guardado";
            case "fr_FR": return "Enregistré";
            case "ja_JP": return "保存しました";
            case "it_IT": return "Salvato";
            case "de_DE": return "Gespeichert";
            case "he_IL": return "נשמר";
            case "ru_RU": return "Сохранено";
            case "pl_PL": return "Zapisano";
            case "ar_SA": return "تم الحفظ";
            case "pt_BR": return "Salvo";
            case "en_US":
            default: return "Saved";
        }
    }
    public get 随机可用快捷键() {
        switch (this.lang) {
            case "zh_CN": return "随机分配一个可用快捷键（优先短组合）";
            case "zh_CHT": return "隨機分配一個可用快捷鍵（優先短組合）";
            case "es_ES": return "Asignar aleatoriamente un atajo disponible (se prefieren cortos)";
            case "fr_FR": return "Attribuer aléatoirement un raccourci libre (courts privilégiés)";
            case "ja_JP": return "空いているショートカットをランダム割り当て（短い組み合わせを優先）";
            case "it_IT": return "Assegna casualmente una combinazione libera (preferite le corte)";
            case "de_DE": return "Zufällig eine freie Kombination zuweisen (kurze bevorzugt)";
            case "he_IL": return "הקצה אקראית קיצור פנוי (עדיפים קצרים)";
            case "ru_RU": return "Случайно назначить свободную комбинацию (короткие в приоритете)";
            case "pl_PL": return "Losowo przypisz wolny skrót (preferowane krótkie)";
            case "ar_SA": return "تعيين اختصار متاح عشوائيًا (تفضيل القصير)";
            case "pt_BR": return "Atribuir aleatoriamente um atalho livre (curtos preferidos)";
            case "en_US":
            default: return "Assign a random free hotkey (short combos preferred)";
        }
    }
    public get 删除快捷键() {
        switch (this.lang) {
            case "zh_CN": return "删除快捷键（不再响应键盘）";
            case "zh_CHT": return "刪除快捷鍵（不再回應鍵盤）";
            case "es_ES": return "Eliminar el atajo (dejará de responder)";
            case "fr_FR": return "Supprimer le raccourci (ne répondra plus)";
            case "ja_JP": return "ショートカットを削除（キーに反応しなくなります）";
            case "it_IT": return "Elimina la combinazione (non risponderà più)";
            case "de_DE": return "Kombination löschen (reagiert nicht mehr)";
            case "he_IL": return "מחק את הקיצור (לא יגיב יותר)";
            case "ru_RU": return "Удалить комбинацию (перестанет срабатывать)";
            case "pl_PL": return "Usuń skrót (przestanie działać)";
            case "ar_SA": return "حذف الاختصار (لن يستجيب)";
            case "pt_BR": return "Excluir o atalho (deixará de responder)";
            case "en_US":
            default: return "Remove the hotkey (stops responding)";
        }
    }
    public get 恢复默认快捷键() {
        switch (this.lang) {
            case "zh_CN": return "恢复默认键位";
            case "zh_CHT": return "恢復預設鍵位";
            case "es_ES": return "Restablecer el atajo predeterminado";
            case "fr_FR": return "Rétablir le raccourci par défaut";
            case "ja_JP": return "デフォルトのキーに戻す";
            case "it_IT": return "Ripristina la combinazione predefinita";
            case "de_DE": return "Standardkombination wiederherstellen";
            case "he_IL": return "שחזר את קיצור ברירת המחדל";
            case "ru_RU": return "Вернуть комбинацию по умолчанию";
            case "pl_PL": return "Przywróć domyślny skrót";
            case "ar_SA": return "استعادة الاختصار الافتراضي";
            case "pt_BR": return "Restaurar o atalho padrão";
            case "en_US":
            default: return "Restore default hotkey";
        }
    }
    public get 未设置快捷键() {
        switch (this.lang) {
            case "zh_CN": return "未设置";
            case "zh_CHT": return "未設定";
            case "es_ES": return "Sin asignar";
            case "fr_FR": return "Non défini";
            case "ja_JP": return "未設定";
            case "it_IT": return "Non impostato";
            case "de_DE": return "Nicht gesetzt";
            case "he_IL": return "לא מוגדר";
            case "ru_RU": return "Не задано";
            case "pl_PL": return "Nieustawione";
            case "ar_SA": return "غير معين";
            case "pt_BR": return "Não definido";
            case "en_US":
            default: return "Not set";
        }
    }
    public get 已删除() {
        switch (this.lang) {
            case "zh_CN": return "已删除";
            case "zh_CHT": return "已刪除";
            case "es_ES": return "Eliminado";
            case "fr_FR": return "Supprimé";
            case "ja_JP": return "削除しました";
            case "it_IT": return "Eliminato";
            case "de_DE": return "Gelöscht";
            case "he_IL": return "נמחק";
            case "ru_RU": return "Удалено";
            case "pl_PL": return "Usunięto";
            case "ar_SA": return "تم الحذف";
            case "pt_BR": return "Excluído";
            case "en_US":
            default: return "Removed";
        }
    }

    // 番茄钟老模块（TomatoClock/NoteBox/ReadingPointBox 等）从 JSON 轨迁入（2026-08-25 i18n 归一为 TS 轨）
    public get 请等待上个操作完成() {
        switch (this.lang) {
            case "zh_CN": return "请等待上个操作完成！";
            case "zh_CHT": return "請等待上個操作完成！";
            case "es_ES": return "¡espere a que finalice la operación anterior!";
            case "fr_FR": return "Veuillez attendre la fin de l'opération précédente !";
            case "ja_JP": return "前の操作が完了するまで待ってください！";
            case "en_US":
            default: return "Please wait for the previous operation to finish!";
        }
    }
    public get 番茄钟() {
        switch (this.lang) {
            case "zh_CN": return "番茄钟";
            case "zh_CHT": return "番茄鐘";
            case "es_ES": return "Temporizador de tomate";
            case "fr_FR": return "Chronomètre à tomates";
            case "ja_JP": return "トマトクロック";
            case "en_US":
            default: return "Tomato Timer";
        }
    }
    public get 添加图片遮挡层() {
        switch (this.lang) {
            case "zh_CN": return "添加图片遮挡层";
            case "zh_CHT": return "添加圖片遮擋層";
            case "es_ES": return "agregar capa de imagen";
            case "fr_FR": return "Ajouter un calque de masquage d'image";
            case "ja_JP": return "画像オーバーレイを追加";
            case "en_US":
            default: return "Add picture overlay";
        }
    }
    public get 休息一会儿吧() {
        switch (this.lang) {
            case "zh_CN": return "😊休息一会儿吧！";
            case "zh_CHT": return "😊休息一下吧！";
            case "es_ES": return "😊 Por favor, descansa un momento!";
            case "fr_FR": return "😊 Prenez une pause !";
            case "ja_JP": return "😊 しばらく休憩しましょう！";
            case "en_US":
            default: return "😊 Take a break!";
        }
    }
    public get 分钟后休息() {
        switch (this.lang) {
            case "zh_CN": return "分钟后休息";
            case "zh_CHT": return "分鐘後休息";
            case "es_ES": return "descansar después de minutos";
            case "fr_FR": return "pause après minutes";
            case "ja_JP": return "分後に休憩";
            case "en_US":
            default: return "Take a break after";
        }
    }
    public get 开始计时() {
        switch (this.lang) {
            case "zh_CN": return "开始计时";
            case "zh_CHT": return "開始計時";
            case "es_ES": return "iniciar cuenta regresiva";
            case "fr_FR": return "Démarrer le compte à rebours";
            case "ja_JP": return "カウントダウン開始";
            case "en_US":
            default: return "Start countdown";
        }
    }
    public get 分钟已到() {
        switch (this.lang) {
            case "zh_CN": return "分钟已到";
            case "zh_CHT": return "分鐘已到";
            case "es_ES": return "minutos terminados";
            case "fr_FR": return "minutes écoulées";
            case "ja_JP": return "分間働いた";
            case "en_US":
            default: return "Minutes up";
        }
    }
    public get 请先点击一个内容块() {
        switch (this.lang) {
            case "zh_CN": return "请先点击一个内容块";
            case "zh_CHT": return "請先點擊一個內容塊";
            case "es_ES": return "por favor, haga clic en un bloque de contenido primero";
            case "fr_FR": return "Veuillez cliquer d'abord sur un bloc de contenu";
            case "ja_JP": return "まず内容ブロックをクリックしてください";
            case "en_US":
            default: return "Please click on a block first";
        }
    }
    public get 取消上次的计时() {
        switch (this.lang) {
            case "zh_CN": return "取消上次的计时";
            case "zh_CHT": return "取消上次的計時";
            case "es_ES": return "cancelar la cuenta regresiva anterior";
            case "fr_FR": return "Annuler le compte à rebours précédent";
            case "ja_JP": return "前回のカウントダウンをキャンセル";
            case "en_US":
            default: return "Cancel last countdown";
        }
    }
    public get 取消计时() {
        switch (this.lang) {
            case "zh_CN": return "取消计时";
            case "zh_CHT": return "取消計時";
            case "es_ES": return "cancelar cuenta regresiva";
            case "fr_FR": return "Annuler le compte à rebours";
            case "ja_JP": return "カウントダウンキャンセル";
            case "en_US":
            default: return "Cancel countdown";
        }
    }
    // 番茄钟 □1（暂停/继续+自动循环+常驻倒计时，2026-08-29）；□5 打磨删括号——
    // 括号内容与下方 helpText（工作结束自动进入休息，休息结束回到工作）逐字重复
    public get 自动循环() {
        switch (this.lang) {
            case "zh_CN": return "工作/休息自动循环";
            case "zh_CHT": return "工作/休息自動循環";
            case "es_ES": return "Ciclo automático trabajo/descanso";
            case "fr_FR": return "Cycle automatique travail/pause";
            case "ja_JP": return "作業/休憩の自動サイクル";
            case "en_US":
            default: return "Auto work/break cycle";
        }
    }
    public get 休息时长分钟() {
        switch (this.lang) {
            case "zh_CN": return "休息时长（分钟）";
            case "zh_CHT": return "休息時長（分鐘）";
            case "es_ES": return "Duración del descanso (minutos)";
            case "fr_FR": return "Durée de la pause (minutes)";
            case "ja_JP": return "休憩時間（分）";
            case "en_US":
            default: return "Break length (minutes)";
        }
    }
    public get 暂停计时() {
        switch (this.lang) {
            case "zh_CN": return "暂停计时";
            case "zh_CHT": return "暫停計時";
            case "es_ES": return "Pausar cuenta regresiva";
            case "fr_FR": return "Mettre en pause";
            case "ja_JP": return "タイマーを一時停止";
            case "en_US":
            default: return "Pause timer";
        }
    }
    public get 继续计时() {
        switch (this.lang) {
            case "zh_CN": return "继续计时";
            case "zh_CHT": return "繼續計時";
            case "es_ES": return "Reanudar cuenta regresiva";
            case "fr_FR": return "Reprendre le compte à rebours";
            case "ja_JP": return "タイマーを再開";
            case "en_US":
            default: return "Resume timer";
        }
    }
    public 进入休息分钟(minute: number) {
        switch (this.lang) {
            case "zh_CN": return `🍅进入休息：${minute} 分钟`;
            case "zh_CHT": return `🍅進入休息：${minute} 分鐘`;
            case "es_ES": return `🍅Comienza el descanso: ${minute} minutos`;
            case "fr_FR": return `🍅Début de la pause : ${minute} minutes`;
            case "ja_JP": return `🍅休憩開始：${minute} 分`;
            case "en_US":
            default: return `🍅Break started: ${minute} minutes`;
        }
    }
    public 休息结束开始工作(minute: number) {
        switch (this.lang) {
            case "zh_CN": return `☕休息结束，开始工作：${minute} 分钟`;
            case "zh_CHT": return `☕休息結束，開始工作：${minute} 分鐘`;
            case "es_ES": return `☕Fin del descanso, vuelve al trabajo: ${minute} minutos`;
            case "fr_FR": return `☕Fin de la pause, au travail : ${minute} minutes`;
            case "ja_JP": return `☕休憩終了、作業開始：${minute} 分`;
            case "en_US":
            default: return `☕Break over, back to work: ${minute} minutes`;
        }
    }
    public 休息N分钟(minute: number) {
        switch (this.lang) {
            case "zh_CN": return `休息 ${minute} 分钟`;
            case "zh_CHT": return `休息 ${minute} 分鐘`;
            case "es_ES": return `Descanso de ${minute} minutos`;
            case "fr_FR": return `Pause de ${minute} minutes`;
            case "ja_JP": return `${minute} 分休憩`;
            case "en_US":
            default: return `${minute}-minute break`;
        }
    }
    public get 点击跳到下一阶段() {
        switch (this.lang) {
            case "zh_CN": return "点击跳到下一阶段（工作↔休息）";
            case "zh_CHT": return "點擊跳到下一階段（工作↔休息）";
            case "es_ES": return "Clic para saltar a la siguiente fase (trabajo↔descanso)";
            case "fr_FR": return "Cliquer pour passer à la phase suivante (travail↔pause)";
            case "ja_JP": return "クリックで次のフェーズへ（作業↔休憩）";
            case "en_US":
            default: return "Click to skip to the next phase (work↔break)";
        }
    }
    public get 专注时长写入文档() {
        switch (this.lang) {
            case "zh_CN": return "专注时长写入文档";
            case "zh_CHT": return "專注時長寫入文檔";
            case "es_ES": return "Escribir los minutos de concentración en el documento";
            case "fr_FR": return "Écrire les minutes de concentration dans le document";
            case "ja_JP": return "集中時間をドキュメントに書き込む";
            case "en_US":
            default: return "Write focus minutes to document";
        }
    }
    public get 到点提示音() {
        switch (this.lang) {
            case "zh_CN": return "到点提示音";
            case "zh_CHT": return "到點提示音";
            case "es_ES": return "Sonido al terminar";
            case "fr_FR": return "Son à la fin";
            case "ja_JP": return "終了時にサウンドを再生";
            case "en_US":
            default: return "Play sound on completion";
        }
    }
    public 今日番茄N个M分钟(pomo: number, min: number) {
        switch (this.lang) {
            case "zh_CN": return `今日 ${pomo} 番茄 · ${min} 分钟`;
            case "zh_CHT": return `今日 ${pomo} 番茄 · ${min} 分鐘`;
            case "es_ES": return `Hoy: ${pomo} pomodoros · ${min} minutos`;
            case "fr_FR": return `Aujourd'hui : ${pomo} pomodoros · ${min} minutes`;
            case "ja_JP": return `今日 ${pomo} ポモドーロ · ${min} 分`;
            case "en_US":
            default: return `Today: ${pomo} pomodoros · ${min} min`;
        }
    }

    // 微休息（devbatch □3，2026-09-16 陆杰）：工作时段内每随机 N 分钟插 10 秒小休息
    public get 微休息() {
        switch (this.lang) {
            case "zh_CN": return "微休息";
            case "zh_CHT": return "微休息";
            case "es_ES": return "Micro-pausa";
            case "fr_FR": return "Micro-pause";
            case "ja_JP": return "ミニ休憩";
            case "en_US":
            default: return "Micro-break";
        }
    }
    public get 微休息提示语() {
        switch (this.lang) {
            case "zh_CN": return "离开屏幕，看看远处";
            case "zh_CHT": return "離開屏幕，看看遠處";
            case "es_ES": return "Aparta la vista de la pantalla";
            case "fr_FR": return "Quitter l'écran des yeux";
            case "ja_JP": return "画面から目を離して遠くを見ましょう";
            case "en_US":
            default: return "Look away from the screen";
        }
    }
    public get 微休息开关帮助() {
        switch (this.lang) {
            case "zh_CN": return "工作时段内每随机间隔插入一次小休息，工作计时不受影响";
            case "zh_CHT": return "工作時段內每隨機間隔插入一次小休息，工作計時不受影響";
            case "es_ES": return "Inserta una micro-pausa a intervalos aleatorios durante el trabajo; el cronómetro sigue";
            case "fr_FR": return "Insère une micro-pause à intervalles aléatoires pendant le travail ; le minuteur continue";
            case "ja_JP": return "作業中にランダムな間隔でミニ休憩を挟みます。作業タイマーは影響を受けません";
            case "en_US":
            default: return "Insert a short break at random intervals during work; the work timer keeps running";
        }
    }
    public get 微休息间隔分钟() {
        switch (this.lang) {
            case "zh_CN": return "随机间隔（分钟，最小~最大）";
            case "zh_CHT": return "隨機間隔（分鐘，最小~最大）";
            case "es_ES": return "Intervalo aleatorio (min, de ~ a)";
            case "fr_FR": return "Intervalle aléatoire (min, de ~ à)";
            case "ja_JP": return "ランダム間隔（分、最小〜最大）";
            case "en_US":
            default: return "Random interval (min, low~high)";
        }
    }
    public get 微休息时长秒() {
        switch (this.lang) {
            case "zh_CN": return "时长（秒）";
            case "zh_CHT": return "時長（秒）";
            case "es_ES": return "Duración (segundos)";
            case "fr_FR": return "Durée (secondes)";
            case "ja_JP": return "時間（秒）";
            case "en_US":
            default: return "Duration (seconds)";
        }
    }
    public get 微休息弹窗() {
        switch (this.lang) {
            case "zh_CN": return "弹窗倒计时";
            case "zh_CHT": return "彈窗倒計時";
            case "es_ES": return "Ventana con cuenta regresiva";
            case "fr_FR": return "Fenêtre avec compte à rebours";
            case "ja_JP": return "カウントダウンウィンドウ";
            case "en_US":
            default: return "Countdown dialog";
        }
    }
    public get 微休息轻提示() {
        switch (this.lang) {
            case "zh_CN": return "轻提示（提示音）";
            case "zh_CHT": return "輕提示（提示音）";
            case "es_ES": return "Aviso ligero (sonido)";
            case "fr_FR": return "Avis léger (son)";
            case "ja_JP": return "軽い通知（サウンド）";
            case "en_US":
            default: return "Light notice (sound)";
        }
    }
    public get 微休息系统通知() {
        switch (this.lang) {
            case "zh_CN": return "系统通知";
            case "zh_CHT": return "系統通知";
            case "es_ES": return "Notificación del sistema";
            case "fr_FR": return "Notification système";
            case "ja_JP": return "システム通知";
            case "en_US":
            default: return "System notification";
        }
    }

    // 渐进学习文案从 progressive JSON 轨迁入（2026-08-25 i18n 归一为 TS 轨）
    public get 请等待索引建立() {
        switch (this.lang) {
            case "zh_CN": return "内容索引还在建立，稍等几秒再试";
            case "zh_CHT": return "內容索引還在建立，稍等幾秒再試";
            case "ja_JP": return "コンテンツのインデックス構築中です。数秒後に再試行してください";
            case "en_US":
            default: return "The content index is still building. Please try again in a few seconds";
        }
    }
    // □1 锁治理三键（2026-09-09 渐进跳片事故）：读片链持锁提示对齐真实语义——
    // 锁被占≠建索引；重试循环补中间反馈；租约到期放锁提示可重试
    public get 上一操作仍在进行中() {
        switch (this.lang) {
            case "zh_CN": return "上一个操作还在进行中，请稍候再试";
            case "zh_CHT": return "上一個操作還在進行中，請稍後再試";
            case "ja_JP": return "前の操作がまだ進行中です。しばらくしてから再試行してください";
            case "en_US":
            default: return "A previous operation is still in progress. Please try again shortly";
        }
    }
    public get 分片索引建立中() {
        switch (this.lang) {
            case "zh_CN": return "分片索引建立中，请稍候…";
            case "zh_CHT": return "分片索引建立中，請稍候…";
            case "ja_JP": return "分片インデックスを作成中です。少々お待ちください…";
            case "en_US":
            default: return "Building the piece index, please wait…";
        }
    }
    public get 操作超时未完成() {
        switch (this.lang) {
            case "zh_CN": return "操作超时未完成，请重试";
            case "zh_CHT": return "操作逾時未完成，請重試";
            case "ja_JP": return "操作がタイムアウトしました。再試行してください";
            case "en_US":
            default: return "The operation timed out. Please retry";
        }
    }
    public get 内容还在索引请稍后再分片() {
        switch (this.lang) {
            case "zh_CN": return "内容还在索引中，稍后再试分片";
            case "zh_CHT": return "內容還在索引中，稍後再試分片";
            case "ja_JP": return "コンテンツのインデックス構築中です。しばらくしてから分片を再試行してください";
            case "en_US":
            default: return "Content is still being indexed. Please try splitting again later";
        }
    }
    // progpush □2 暂停改造（忽略→暂停：引擎不动改词汇；旧键「重新推送本书/已经忽略
    // 本书」随之退役——消费面清零后删，勿复活）
    public get 已暂停本书() {
        switch (this.lang) {
            case "zh_CN": return "已暂停本书，右键书卡可恢复";
            case "zh_CHT": return "已暫停本書，右鍵書卡可恢復";
            case "en_US":
            default: return "Paused. Right-click the book card to resume";
        }
    }
    public get 已恢复推送() {
        switch (this.lang) {
            case "zh_CN": return "已恢复推送";
            case "zh_CHT": return "已恢復推送";
            case "en_US":
            default: return "Push resumed";
        }
    }
    // 暂停卡 chip（⏸ 前缀在模板侧）/说明行
    public get 已暂停() {
        switch (this.lang) {
            case "zh_CN": return "已暂停";
            case "zh_CHT": return "已暫停";
            case "en_US":
            default: return "Paused";
        }
    }
    public get 已暂停推送说明() {
        switch (this.lang) {
            case "zh_CN": return "已暂停推送，点击或右键书卡恢复";
            case "zh_CHT": return "已暫停推送，點擊或右鍵書卡恢復";
            case "en_US":
            default: return "Push paused. Click or right-click the card to resume";
        }
    }
    // 暂停态右键菜单首项（恢复=最高频动作置顶）
    public get 继续阅读() {
        switch (this.lang) {
            case "zh_CN": return "继续阅读";
            case "zh_CHT": return "繼續閱讀";
            case "en_US":
            default: return "Resume Reading";
        }
    }
    // 管理页暂停开关（switch：开=已暂停）
    public get 暂停() {
        switch (this.lang) {
            case "zh_CN": return "暂停";
            case "zh_CHT": return "暫停";
            case "en_US":
            default: return "Pause";
        }
    }
    // 火苗 tooltip 尾行（progpush □2；DebtSummary.totalRead=各日 read 全历史求和）
    public 累计已读N篇(n: number) {
        switch (this.lang) {
            case "zh_CN": return `累计已读 ${n} 篇`;
            case "zh_CHT": return `累計已讀 ${n} 篇`;
            case "en_US":
            default: return `${n} pieces read in total`;
        }
    }
    public get 自动制卡() {
        switch (this.lang) {
            case "zh_CN": return "自动制卡";
            case "zh_CHT": return "自動制卡";
            case "es_ES": return "crear tarjeta automáticamente";
            case "fr_FR": return "créer automatiquement une fiche";
            case "ja_JP": return "自動カード作成";
            case "en_US":
            default: return "Auto Make Card";
        }
    }
    public get 重新阅读从头() {
        switch (this.lang) {
            case "zh_CN": return "重新阅读（从头）";
            case "zh_CHT": return "重新閱讀（從頭）";
            case "es_ES": return "Releer (desde el principio)";
            case "fr_FR": return "Relire (dès le début)";
            case "ja_JP": return "最初から読み直す";
            case "en_US":
            default: return "Re-read (from Start)";
        }
    }
    /** manualfin 件2：手动书右键「标记已读完」（存储位 finishedManual，标后退出轮转） */
    public get 标记已读完() {
        switch (this.lang) {
            case "zh_CN": return "标记已读完";
            case "zh_CHT": return "標記已讀完";
            case "es_ES": return "Marcar como leído";
            case "fr_FR": return "Marquer comme lu";
            case "ja_JP": return "読み終えたとマーク";
            case "en_US":
            default: return "Mark as Finished";
        }
    }
    /** manualfin 件2：标记成功 toast（退出轮转=滚筒 finishedIDs 收编，撤销走「重新阅读（从头）」） */
    public get 已标记读完退出轮转() {
        switch (this.lang) {
            case "zh_CN": return "已标记读完，退出轮转";
            case "zh_CHT": return "已標記讀完，退出輪轉";
            case "es_ES": return "Marcado como leído, fuera de la rotación";
            case "fr_FR": return "Marqué comme lu, hors rotation";
            case "ja_JP": return "読了としてマークし、ローテーションから外れました";
            case "en_US":
            default: return "Marked as finished, removed from rotation";
        }
    }
    public get 从这里开始学() {
        switch (this.lang) {
            case "zh_CN": return "从这里开始学";
            case "zh_CHT": return "從這裡開始學";
            case "es_ES": return "Aprender desde aquí";
            case "fr_FR": return "Apprendre à partir d'ici";
            case "ja_JP": return "ここから学習を始める";
            case "en_US":
            default: return "Start Learning from Here";
        }
    }
    public get 重置到这个分片() {
        switch (this.lang) {
            case "zh_CN": return "重置到这个分片";
            case "zh_CHT": return "重置到這個分片";
            case "es_ES": return "Reiniciar en este fragmento";
            case "fr_FR": return "Reprendre à ce fragment";
            case "ja_JP": return "この断片から再開";
            case "en_US":
            default: return "Reset to This Piece";
        }
    }
    public get 重置到此片() {
        switch (this.lang) {
            case "zh_CN": return "重置到此片";
            case "zh_CHT": return "重置到此片";
            case "es_ES": return "Reiniciar aquí";
            case "fr_FR": return "Reprendre ici";
            case "ja_JP": return "ここから再開";
            case "en_US":
            default: return "Reset Here";
        }
    }
    public get tip重置到这个分片() {
        switch (this.lang) {
            case "zh_CN": return "把续读位置钉到当前分片——从文件树、搜索等翻到旧片时用（浮条「回看」钮自身就会移续读位置）；分片、摘抄与复习记录都不动";
            case "zh_CHT": return "把續讀位置釘到當前分片——從檔案樹、搜尋等翻到舊片時用（浮條「回看」鈕自身就會移續讀位置）；分片、摘抄與複習記錄都不動";
            case "es_ES": return "Fija la posición de lectura en este fragmento: úsalo al abrir un fragmento antiguo desde el árbol o la búsqueda (el botón «Atrás» de la barra ya mueve la posición); no toca fragmentos, extractos ni repaso";
            case "fr_FR": return "Épingle la position de lecture sur ce fragment : à utiliser en ouvrant un ancien fragment via l'arborescence ou la recherche (le bouton « Précédent » de la barre déplace déjà la position) ; ne touche ni aux fragments, ni aux extraits, ni aux révisions";
            case "ja_JP": return "続きの位置をこの断片に固定——ファイルツールや検索で古い断片を開いたときに使う（バーの「見返す」ボタン自体が位置を動かす）。断片・抜粋・復習の記録は変更されない";
            case "en_US":
            default: return "Pin the reading position to this piece — use when you opened an old piece via file tree or search (the bar's Back button already moves it); pieces, excerpts and review records stay untouched";
        }
    }
    public get 已重置到这个分片() {
        switch (this.lang) {
            case "zh_CN": return "已重置到这个分片，续读从这里继续";
            case "zh_CHT": return "已重置到這個分片，續讀從這裡繼續";
            case "es_ES": return "Reiniciado en este fragmento: seguirá desde aquí";
            case "fr_FR": return "Reprend à ce fragment : la suite continue d'ici";
            case "ja_JP": return "この断片から再開しました";
            case "en_US":
            default: return "Reset to this piece: reading continues from here";
        }
    }
    public get 本书已读完重新阅读吗() {
        switch (this.lang) {
            case "zh_CN": return "本书已读完。重新从头阅读吗？（分片、摘抄与复习记录都保留）";
            case "zh_CHT": return "本書已讀完。重新從頭閱讀嗎？（分片、摘錄與複習記錄都保留）";
            case "es_ES": return "Ya has terminado este libro. ¿Releerlo desde el principio? (Los fragmentos, extractos y repaso se conservan)";
            case "fr_FR": return "Ce livre est terminé. Le relire depuis le début ? (Fragments, extraits et révisions conservés)";
            case "ja_JP": return "この本は読み終えました。最初から読み直しますか？（断片・抜粋・復習の記録は保持されます）";
            case "en_US":
            default: return "This book is finished. Re-read from the beginning? (Pieces, excerpts and review records are kept)";
        }
    }
    public get 写作书没有阅读进度() {
        switch (this.lang) {
            case "zh_CN": return "写作书没有阅读进度，无需重置";
            case "zh_CHT": return "寫作書沒有閱讀進度，無需重置";
            case "es_ES": return "Los libros de escritura no tienen progreso de lectura que reiniciar";
            case "fr_FR": return "Les livres d'écriture n'ont pas de progression de lecture à réinitialiser";
            case "ja_JP": return "執筆本には読書進捗がないため、リセットは不要です";
            case "en_US":
            default: return "Writing books have no reading progress to reset";
        }
    }
    public get 已经是最后一页了() {
        switch (this.lang) {
            case "zh_CN": return "已经是最后一页了";
            case "zh_CHT": return "已經是最後一頁了";
            case "es_ES": return "ya es la última página";
            case "fr_FR": return "c'est déjà la dernière page";
            case "ja_JP": return "これが最後のページです";
            case "en_US":
            default: return "This is the Last Page";
        }
    }
    public get 已经是第一页了() {
        switch (this.lang) {
            case "zh_CN": return "已经是第一页了";
            case "zh_CHT": return "已經是第一頁了";
            case "es_ES": return "ya es la primera página";
            case "fr_FR": return "c'est déjà la première page";
            case "ja_JP": return "これが最初のページです";
            case "en_US":
            default: return "This is the First Page";
        }
    }
    public get 按标题拆分() {
        switch (this.lang) {
            case "zh_CN": return "标题级别1~6，b是粗体单独一行，逗号隔开，留空不拆分。";
            case "zh_CHT": return "標題級別1~6，b是粗體單獨一行，逗號隔開，留空不拆分。";
            case "es_ES": return "niveles de título 1~6, b es negrita en una línea separada, separados por comas, dejar en blanco para no dividir.";
            case "fr_FR": return "niveaux de titres 1~6, b pour gras sur une ligne séparée, séparés par des virgules, laisser vide pour ne pas diviser.";
            case "ja_JP": return "見出しレベル1〜6、bは太字で1行、カンマで区切り、空欄は分割しない。";
            case "en_US":
            default: return "Heading Levels 1~6, b for Bold on a Separate Line, Comma Separated, Leave Blank for No Split.";
        }
    }
    public get 渐进学习菜单() {
        switch (this.lang) {
            case "zh_CN": return "渐进学习菜单";
            case "zh_CHT": return "漸進學習菜單";
            case "es_ES": return "menú de aprendizaje progresivo";
            case "fr_FR": return "Menu d'apprentissage progressif";
            case "ja_JP": return "漸進学習メニュー";
            case "en_US":
            default: return "Progressive Reading Menu";
        }
    }
    public get 该分片内容已失效() {
        switch (this.lang) {
            case "zh_CN": return "该分片内容已失效（源块已被删除），已跳过";
            case "zh_CHT": return "該分片內容已失效（源塊已被刪除），已跳過";
            case "es_ES": return "este fragmento no está disponible (bloques de origen eliminados), omitido";
            case "fr_FR": return "cette pièce est indisponible (blocs sources supprimés), ignorée";
            case "ja_JP": return "このシャープは無効です（元ブロックが削除済み）、スキップしました";
            case "en_US":
            default: return "This Piece Is Unavailable (Source Blocks Deleted), Skipped";
        }
    }
    /** □7 空段落片自愈：永久空片跳点前进的用户告知（label=片名序号 [0000N]，与
     *  片文档名同数字，消除 1 起序数与 0 起片名的错位歧义 review P2-2） */
    public 分片无内容已跳过(label: string) {
        switch (this.lang) {
            case "zh_CN": return `片 ${label} 无内容，已跳过`;
            case "zh_CHT": return `片 ${label} 無內容，已跳過`;
            case "es_ES": return `La pieza ${label} está vacía, omitida`;
            case "fr_FR": return `La pièce ${label} est vide, ignorée`;
            case "ja_JP": return `シャープ ${label} に内容がなく、スキップしました`;
            case "en_US":
            default: return `Piece ${label} is empty, skipped`;
        }
    }
    /** □7 refillPiece 空片拦截：块活着只是无内容/混悬空，与「源块已被删除」区分（review P2-4） */
    public get 该分片没有可重插的内容() {
        switch (this.lang) {
            case "zh_CN": return "该分片没有可重插的内容";
            case "zh_CHT": return "該分片沒有可重插的內容";
            case "es_ES": return "Esta pieza no tiene contenido para reinsertar";
            case "fr_FR": return "Cette pièce n'a aucun contenu à réinsérer";
            case "ja_JP": return "このシャープに再挿入する内容がありません";
            case "en_US":
            default: return "This piece has no content to re-insert";
        }
    }
    /** □7 滤空块后全空段落文档的对症提示（review P2-5，重试不可能成功） */
    public get 该文档没有可分片的内容() {
        switch (this.lang) {
            case "zh_CN": return "该文档没有可分片的内容";
            case "zh_CHT": return "該文檔沒有可分片的內容";
            case "es_ES": return "Este documento no tiene contenido para fragmentar";
            case "fr_FR": return "Ce document n'a aucun contenu à fragmenter";
            case "ja_JP": return "このドキュメントに分割できる内容がありません";
            case "en_US":
            default: return "This document has no content to split into pieces";
        }
    }
    public get 正在为您打开文档片段() {
        switch (this.lang) {
            case "zh_CN": return "正在为您打开文档片段，请耐心等待……";
            case "zh_CHT": return "正在為您打開文檔片段，請耐心等待……";
            case "es_ES": return "abriendo el fragmento del documento para ti, por favor ten paciencia...";
            case "fr_FR": return "Ouverture de la pièce de document pour vous, veuillez patienter...";
            case "ja_JP": return "ドキュメントのシャープを開いています、お待ちください……";
            case "en_US":
            default: return "Opening Document Piece for You, Please Wait...";
        }
    }
    public get 请先打开一个文档() {
        switch (this.lang) {
            case "zh_CN": return "请先打开一个文档";
            case "zh_CHT": return "請先打開一個文檔";
            case "es_ES": return "por favor, abra primero un documento";
            case "fr_FR": return "Veuillez d'abord ouvrir un document";
            case "ja_JP": return "まずドキュメントを開いてください";
            case "en_US":
            default: return "Please Open a Document First";
        }
    }
    public get 取消自动文档制卡() {
        switch (this.lang) {
            case "zh_CN": return "取消自动文档制卡";
            case "zh_CHT": return "取消自動文檔制卡";
            case "es_ES": return "cancelar creación automática de tarjetas de documento";
            case "fr_FR": return "Annuler la création automatique de fiches de document";
            case "ja_JP": return "自動ドキュメントカード作成をキャンセル";
            case "en_US":
            default: return "Cancel Auto Document Card Making";
        }
    }
    public get 自动文档制卡() {
        switch (this.lang) {
            case "zh_CN": return "自动文档制卡";
            case "zh_CHT": return "自動文檔制卡";
            case "es_ES": return "crear tarjetas de documento automáticamente";
            case "fr_FR": return "Création automatique de fiches de document";
            case "ja_JP": return "自動ドキュメントカード作成";
            case "en_US":
            default: return "Auto Document Card Making";
        }
    }
    public get 似乎书本已被删除() {
        switch (this.lang) {
            case "zh_CN": return "似乎{bookID}已经被删除";
            case "zh_CHT": return "似乎{bookID}已經被刪除";
            case "es_ES": return "parece que {bookID} ha sido eliminado";
            case "fr_FR": return "Il semble que {bookID} ait été supprimé";
            case "ja_JP": return "{bookID}は削除された可能性があります";
            case "en_US":
            default: return "It Seems {bookID} Has Been Removed";
        }
    }
    public get 加书失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "加书失败，请重试";
            case "zh_CHT": return "加書失敗，請重試";
            case "es_ES": return "Error al añadir el libro, inténtelo de nuevo";
            case "fr_FR": return "Échec de l'ajout du livre, veuillez réessayer";
            case "ja_JP": return "本の追加に失敗しました。再試行してください";
            case "en_US":
            default: return "Failed to Add the Book, Please Retry";
        }
    }
    public get 找不到文档对应的笔记本() {
        switch (this.lang) {
            case "zh_CN": return "找不到文档对应的笔记本：";
            case "zh_CHT": return "找不到文檔對應的筆記本：";
            case "es_ES": return "no se puede encontrar la libreta correspondiente al documento:";
            case "fr_FR": return "Impossible de trouver le cahier correspondant au document :";
            case "ja_JP": return "対応するノートブックが見つかりません：";
            case "en_US":
            default: return "Cannot Find the Notebook Corresponding to the Document:";
        }
    }
    /** fballtail □7：$$dailynote 球在无可用笔记本（全新空间未开笔记本）时的对症提示——
     *  替代此前裸取 .id 的 TypeError 静默失败（球点击零反馈） */
    public get 无可用笔记本请先打开() {
        switch (this.lang) {
            case "zh_CN": return "没有可用的笔记本，请先打开一个笔记本";
            case "zh_CHT": return "沒有可用的筆記本，請先打開一個筆記本";
            case "es_ES": return "No hay libretas disponibles, abra primero una libreta";
            case "fr_FR": return "Aucun carnet disponible, veuillez d'abord en ouvrir un";
            case "ja_JP": return "利用可能なノートブックがないため、まずノートブックを開いてください";
            case "en_US":
            default: return "No notebook available, please open one first";
        }
    }
    public get 未找到文档请等待索引() {
        switch (this.lang) {
            case "zh_CN": return "文档索引还在建立，稍后再试";
            case "zh_CHT": return "文檔索引還在建立，稍後再試";
            case "ja_JP": return "ドキュメントのインデックス構築中です。しばらくしてから再試行してください";
            case "en_US":
            default: return "The document index is still building. Please try again shortly";
        }
    }
    /** □6（0954 档）：书壳终态不可达（笔记本被关/书被删）时轮询环停轮的对症提示——
     *  替代烧满预算后误导性的「请等待索引建立」/「该分片内容已失效」 */
    public get 本书或所在笔记本已关闭() {
        switch (this.lang) {
            case "zh_CN": return "本书或所在笔记本已关闭，无法继续推送分片";
            case "zh_CHT": return "本書或所在筆記本已關閉，無法繼續推送分片";
            case "es_ES": return "Este libro o su cuaderno está cerrado; no se pueden seguir repartiendo fragmentos";
            case "fr_FR": return "Ce livre ou son carnet est fermé ; impossible de continuer à distribuer les pièces";
            case "ja_JP": return "この本またはそのノートブックが閉じられているため、フラグメントを配信できません";
            case "en_US":
            default: return "This book or its notebook is closed; cannot continue dispatching pieces";
        }
    }
    public get 请先将此文档加入渐进学习列表() {
        switch (this.lang) {
            case "zh_CN": return "请先将此文档加入渐进学习列表";
            case "zh_CHT": return "請先將此文檔加入漸進學習列表";
            case "es_ES": return "por favor, agregue primero este documento a la lista de aprendizaje progresivo";
            case "fr_FR": return "Veuillez d'abord ajouter ce document à la liste d'apprentissage progressif";
            case "ja_JP": return "まずこのドキュメントを漸進学習リストに追加してください";
            case "en_US":
            default: return "Please Add This Document to the Progressive Reading List First";
        }
    }
    public get 添加文档到渐进阅读() {
        switch (this.lang) {
            case "zh_CN": return "添加文档/重新添加文档到渐进阅读";
            case "zh_CHT": return "添加文檔/重新添加文檔到漸進閱讀";
            case "es_ES": return "agregar documento/volver a agregar documento al aprendizaje progresivo";
            case "fr_FR": return "Ajouter/réajouter un document à la lecture progressive";
            case "ja_JP": return "ドキュメントを漸進読書に追加/再追加";
            case "en_US":
            default: return "Add/Re-add Document to Progressive Reading";
        }
    }
    public get 加入渐进阅读() {
        switch (this.lang) {
            case "zh_CN": return "加入渐进阅读";
            case "zh_CHT": return "加入漸進閱讀";
            case "es_ES": return "agregar a la lectura progresiva";
            case "fr_FR": return "Ajouter à la lecture progressive";
            case "ja_JP": return "漸進読書に追加";
            case "en_US":
            default: return "Add to Progressive Reading";
        }
    }
    public get 删除并下一个() {
        switch (this.lang) {
            case "zh_CN": return "🗑 ➡";
            case "zh_CHT": return "🗑 ➡";
            case "es_ES": return "🗑 ➡";
            case "fr_FR": return "🗑 ➡";
            case "ja_JP": return "🗑 ➡";
            case "en_US":
            default: return "🗑 ➡";
        }
    }
    public get 删除并返回() {
        switch (this.lang) {
            case "zh_CN": return "⬅ 🗑";
            case "zh_CHT": return "⬅ 🗑";
            case "es_ES": return "⬅ 🗑";
            case "fr_FR": return "⬅ 🗑";
            case "ja_JP": return "⬅ 🗑";
            case "en_US":
            default: return "⬅ 🗑";
        }
    }
    public get 您还没添加任何文档() {
        switch (this.lang) {
            case "zh_CN": return "您还没添加任何文档。";
            case "zh_CHT": return "您還沒添加任何文檔。";
            case "es_ES": return "aún no ha agregado ningún documento.";
            case "fr_FR": return "Vous n'avez encore ajouté aucun document.";
            case "ja_JP": return "まだドキュメントを追加していません。";
            case "en_US":
            default: return "You Haven't Added Any Documents Yet.";
        }
    }

    // v5 □4：问题/心得标记（thinkQueue 状态机）与摘抄对话框瘦身
    public get 摘抄并标问题() {
        switch (this.lang) {
            case "zh_CN": return "摘抄并标问题（定期重访直到弄懂）";
            case "es_ES": return "Extraer y marcar como pregunta";
            case "fr_FR": return "Extraire et marquer comme question";
            case "ja_JP": return "摘録して質問としてマーク";
            case "zh_CHT": return "摘抄並標問題";
            case "it_IT": return "Estrai e contrassegna come domanda";
            case "de_DE": return "Extrahieren und als Frage markieren";
            case "he_IL": return "חלץ וסמן כשאלה";
            case "ru_RU": return "Извлечь и пометить как вопрос";
            case "pl_PL": return "Wyodrębnij i oznacz jako pytanie";
            case "ar_SA": return "استخرج وعلّم كسؤال";
            case "pt_BR": return "Extrair e marcar como pergunta";
            case "en_US":
            default: return "Digest & mark as question";
        }
    }

    public get 问题已解决() {
        switch (this.lang) {
            case "zh_CN": return "已解决，转心得";
            case "es_ES": return "Resuelto, convertir en idea";
            case "fr_FR": return "Résolu, transformer en idée";
            case "ja_JP": return "解決、心得に変換";
            case "zh_CHT": return "已解決，轉心得";
            case "it_IT": return "Risolto, converti in idea";
            case "de_DE": return "Gelöst, in Einblick umwandeln";
            case "he_IL": return "נפתר, הפוך לתובנה";
            case "ru_RU": return "Решено, превратить в вывод";
            case "pl_PL": return "Rozwiązane, zamień w przemyślenie";
            case "ar_SA": return "تم الحل، حوّل إلى فكرة";
            case "pt_BR": return "Resolvido, transformar em insight";
            case "en_US":
            default: return "Resolved, turn into insight";
        }
    }

    public get 还没懂稍后再看() {
        switch (this.lang) {
            case "zh_CN": return "还没懂，稍后重访";
            case "es_ES": return "Aún no lo entiendo, revisitar luego";
            case "fr_FR": return "Pas encore compris, revisiter plus tard";
            case "ja_JP": return "まだ分かりません、後で再訪";
            case "zh_CHT": return "還沒懂，稍後重訪";
            case "it_IT": return "Non capito ancora, rivedrai più tardi";
            case "de_DE": return "Noch nicht verstanden, später wiederholen";
            case "he_IL": return "עוד לא הבנתי, אבקר שוב מאוחר יותר";
            case "ru_RU": return "Пока не понял, повторить позже";
            case "pl_PL": return "Jeszcze nie rozumiem, wróć później";
            case "ar_SA": return "لم أفهم بعد، أعد الزيارة لاحقًا";
            case "pt_BR": return "Ainda não entendi, revisitar depois";
            case "en_US":
            default: return "Still not understood, revisit later";
        }
    }

    public get 标为心得() {
        switch (this.lang) {
            case "zh_CN": return "标为心得";
            case "es_ES": return "Marcar como idea";
            case "fr_FR": return "Marquer comme idée";
            case "ja_JP": return "心得としてマーク";
            case "zh_CHT": return "標為心得";
            case "it_IT": return "Contrassegna come idea";
            case "de_DE": return "Als Einblick markieren";
            case "he_IL": return "סמן כתובנה";
            case "ru_RU": return "Пометить как вывод";
            case "pl_PL": return "Oznacz jako przemyślenie";
            case "ar_SA": return "علّم كفكرة";
            case "pt_BR": return "Marcar como insight";
            case "en_US":
            default: return "Mark as insight";
        }
    }

    public get 取消心得标记() {
        switch (this.lang) {
            case "zh_CN": return "取消心得标记";
            case "es_ES": return "Quitar marca de idea";
            case "fr_FR": return "Retirer la marque d'idée";
            case "ja_JP": return "心得マークを解除";
            case "zh_CHT": return "取消心得標記";
            case "it_IT": return "Rimuovi contrassegno idea";
            case "de_DE": return "Einblick-Markierung aufheben";
            case "he_IL": return "הסר סימון תובנה";
            case "ru_RU": return "Снять пометку вывода";
            case "pl_PL": return "Usuń oznaczenie przemyślenia";
            case "ar_SA": return "إزالة علامة الفكرة";
            case "pt_BR": return "Remover marca de insight";
            case "en_US":
            default: return "Unmark insight";
        }
    }

    // 菜单翻新（2026-09-02）：原右键一级「标为心得/取消心得标记」并入「重访调度…」子菜单的
    // 新文案键（心得=reviewQueue done 终态；zh+en 一等，同 □12 重访调度族惯例）
    public get 标为心得不再重访() {
        switch (this.lang) {
            case "zh_CN": return "标为心得（不再重访）";
            case "zh_CHT": return "標為心得（不再重訪）";
            case "en_US":
            default: return "Mark as insight (no more revisit)";
        }
    }

    public get 已标心得不再重访() {
        switch (this.lang) {
            case "zh_CN": return "已标心得（不再重访）";
            case "zh_CHT": return "已標心得（不再重訪）";
            case "en_US":
            default: return "Marked as insight (no more revisit)";
        }
    }

    public get 更多工具() {
        switch (this.lang) {
            case "zh_CN": return "更多工具";
            case "es_ES": return "Más herramientas";
            case "fr_FR": return "Plus d'outils";
            case "ja_JP": return "その他のツール";
            case "zh_CHT": return "更多工具";
            case "it_IT": return "Altri strumenti";
            case "de_DE": return "Weitere Werkzeuge";
            case "he_IL": return "כלים נוספים";
            case "ru_RU": return "Ещё инструменты";
            case "pl_PL": return "Więcej narzędzi";
            case "ar_SA": return "المزيد من الأدوات";
            case "pt_BR": return "Mais ferramentas";
            case "en_US":
            default: return "More tools";
        }
    }

    public get 已推迟重访() {
        switch (this.lang) {
            case "zh_CN": return "已推迟，N 天后重访";
            case "es_ES": return "Aplazado, revisita en N días";
            case "fr_FR": return "Reporté, revoir dans N jours";
            case "ja_JP": return "延期しました、N日後に再訪";
            case "zh_CHT": return "已推遲，N天後重訪";
            case "it_IT": return "Rinviato, rivedrai tra N giorni";
            case "de_DE": return "Verschoben, Wiederholung in N Tagen";
            case "he_IL": return "נדחה, ייבדק שוב בעוד N ימים";
            case "ru_RU": return "Отложено, повтор через N дней";
            case "pl_PL": return "Odroczone, powrót za N dni";
            case "ar_SA": return "تم التأجيل، إعادة زيارة بعد N يومًا";
            case "pt_BR": return "Adiado, revisita em N dias";
            case "en_US":
            default: return "Postponed, revisit in N days";
        }
    }

    // ============ v5 □12 重访调度通用化（zh+en 一等，其余落 en） ============

    public get 重访调度() {
        switch (this.lang) {
            case "zh_CN": return "重访调度…";
            case "zh_CHT": return "重訪調度…";
            case "en_US":
            default: return "Revisit schedule…";
        }
    }

    public get 曲线重访() {
        switch (this.lang) {
            case "zh_CN": return "曲线重访（3·6·12…60 天）";
            case "zh_CHT": return "曲線重訪（3·6·12…60 天）";
            case "en_US":
            default: return "Curve revisit (3·6·12…60d)";
        }
    }

    public 每N天重访(n: number) {
        switch (this.lang) {
            case "zh_CN": return `每 ${n} 天重访`;
            case "zh_CHT": return `每 ${n} 天重訪`;
            case "en_US":
            default: return `Revisit every ${n} days`;
        }
    }

    public get 移除重访调度() {
        switch (this.lang) {
            case "zh_CN": return "移除重访调度";
            case "zh_CHT": return "移除重訪調度";
            case "en_US":
            default: return "Remove revisit schedule";
        }
    }

    public get 推迟到明天() {
        switch (this.lang) {
            case "zh_CN": return "推迟到明天";
            case "zh_CHT": return "推遲到明天";
            case "en_US":
            default: return "Postpone to tomorrow";
        }
    }

    public get 本轮已完成() {
        switch (this.lang) {
            case "zh_CN": return "本轮已完成";
            case "zh_CHT": return "本輪已完成";
            case "en_US":
            default: return "Round done";
        }
    }

    public get 已完成转心得() {
        switch (this.lang) {
            case "zh_CN": return "已完成，转为心得";
            case "zh_CHT": return "已完成，轉為心得";
            case "en_US":
            default: return "Done, marked as insight";
        }
    }

    public 已完成重访(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已完成，${n} 天后重访`;
            case "zh_CHT": return `已完成，${n} 天後重訪`;
            case "en_US":
            default: return `Done, revisit in ${n} days`;
        }
    }

    public get 已设曲线重访() {
        switch (this.lang) {
            case "zh_CN": return "已设曲线重访，3 天后首次重访";
            case "zh_CHT": return "已設曲線重訪，3 天後首次重訪";
            case "en_US":
            default: return "Curve revisit set, first in 3 days";
        }
    }

    public 已设每N天重访(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已设每 ${n} 天重访`;
            case "zh_CHT": return `已設每 ${n} 天重訪`;
            case "en_US":
            default: return `Revisit every ${n} days set`;
        }
    }

    public get 调度已移除() {
        switch (this.lang) {
            case "zh_CN": return "已移除重访调度";
            case "zh_CHT": return "已移除重訪調度";
            case "en_US":
            default: return "Revisit schedule removed";
        }
    }

    public get 重访到期待办() {
        switch (this.lang) {
            case "zh_CN": return "重访到期待办";
            case "zh_CHT": return "重訪到期待辦";
            case "en_US":
            default: return "Due revisits";
        }
    }

    // ============ 期2 复访通道（滚动复习摘抄文档，zh+en 一等，其余落 en） ============

    public get 复访() {
        switch (this.lang) {
            case "zh_CN": return "复访";
            case "zh_CHT": return "複訪";
            case "en_US":
            default: return "Revisit";
        }
    }

    public get tip复访() {
        switch (this.lang) {
            case "zh_CN": return "摘抄并滚动复习：默认 3 天起步逐步拉长，到期出现在 ✧ 待办，永不结业";
            case "zh_CHT": return "摘抄並滾動複習：默認 3 天起步逐步拉長，到期出現在 ✧ 待辦，永不結業";
            case "en_US":
            default: return "Digest with rolling review: starts at 3 days, resurfaces in ✧ todo, never ends";
        }
    }

    public 已加入复访N天后回来(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已加入复访，${n} 天后再来`;
            case "zh_CHT": return `已加入複訪，${n} 天後再來`;
            case "en_US":
            default: return `Added to revisit, back in ${n} days`;
        }
    }

    public 已完成复访N天(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已完成本轮复访，${n} 天后再来`;
            case "zh_CHT": return `已完成本輪複訪，${n} 天後再來`;
            case "en_US":
            default: return `Revisit done, next in ${n} days`;
        }
    }

    public get 不再复访() {
        switch (this.lang) {
            case "zh_CN": return "不再复访（移除调度）";
            case "zh_CHT": return "不再複訪（移除調度）";
            case "en_US":
            default: return "Stop revisiting (remove)";
        }
    }

    public get 复访节奏() {
        switch (this.lang) {
            case "zh_CN": return "复访节奏…";
            case "zh_CHT": return "複訪節奏…";
            case "en_US":
            default: return "Revisit schedule…";
        }
    }

    public 今日还有N条到期摘抄(n: number) {
        switch (this.lang) {
            case "zh_CN": return `今日还有 ${n} 条到期摘抄`;
            case "zh_CHT": return `今日還有 ${n} 條到期摘抄`;
            case "en_US":
            default: return `${n} digest(s) due today`;
        }
    }

    // need-0924-01 到期复访「它来找你」：状态栏 ✧ 角标 + 单张卡片流（鸟 09-24 拍板）
    public get 到期复访() {
        switch (this.lang) {
            case "zh_CN": return "到期复访";
            case "zh_CHT": return "到期複訪";
            case "en_US":
            default: return "Due revisits";
        }
    }

    public 到期复访N条(n: number) {
        switch (this.lang) {
            case "zh_CN": return `到期复访 ${n} 条，点击逐张处理`;
            case "zh_CHT": return `到期複訪 ${n} 條，點擊逐張處理`;
            case "en_US":
            default: return `${n} revisit(s) due — click to process`;
        }
    }

    public 剩N张(n: number) {
        switch (this.lang) {
            case "zh_CN": return `剩 ${n} 张`;
            case "zh_CHT": return `剩 ${n} 張`;
            case "en_US":
            default: return `${n} left`;
        }
    }

    public 逾期N天(n: number) {
        switch (this.lang) {
            case "zh_CN": return `逾期 ${n} 天`;
            case "zh_CHT": return `逾期 ${n} 天`;
            case "en_US":
            default: return `${n} day(s) overdue`;
        }
    }

    public get 今天到期() {
        switch (this.lang) {
            case "zh_CN": return "今天到期";
            case "zh_CHT": return "今天到期";
            case "en_US":
            default: return "Due today";
        }
    }

    public get 复访已清空() {
        switch (this.lang) {
            case "zh_CN": return "复访已清空";
            case "zh_CHT": return "複訪已清空";
            case "en_US":
            default: return "All revisits cleared";
        }
    }

    public get 看原文() {
        switch (this.lang) {
            case "zh_CN": return "看原文";
            case "zh_CHT": return "看原文";
            case "en_US":
            default: return "View source";
        }
    }

    public get 无到期复访() {
        switch (this.lang) {
            case "zh_CN": return "无到期复访";
            case "zh_CHT": return "無到期複訪";
            case "en_US":
            default: return "No due revisits";
        }
    }

    public get 不再推送复访确认() {
        switch (this.lang) {
            case "zh_CN": return "移除该文档所有摘抄的复访调度？";
            case "zh_CHT": return "移除該文檔所有摘抄的複訪調度？";
            case "en_US":
            default: return "Remove revisit schedules of all digests from this document?";
        }
    }

    public get tip不再推送复访() {
        switch (this.lang) {
            case "zh_CN": return "该文档所有摘抄退出滚动复访（与书忽略互不影响）";
            case "zh_CHT": return "該文檔所有摘抄退出滾動複訪（與書忽略互不影響）";
            case "en_US":
            default: return "All digests of this doc exit rolling revisit (book ignore unaffected)";
        }
    }

    public 已移除N条复访(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已移除 ${n} 条复访调度`;
            case "zh_CHT": return `已移除 ${n} 條複訪調度`;
            case "en_US":
            default: return `Removed ${n} revisit schedule(s)`;
        }
    }

    public get 暂无复访摘抄() {
        switch (this.lang) {
            case "zh_CN": return "该文档暂无复访中的摘抄";
            case "zh_CHT": return "該文檔暫無複訪中的摘抄";
            case "en_US":
            default: return "No revisiting digests for this document";
        }
    }

    // □7 摘抄浮条 ✧ 复访动作组（digest 态主排钮+两态菜单）

    public get tip复访管理() {
        switch (this.lang) {
            case "zh_CN": return "本摘抄的滚动复访：加入 / 完成一轮 / 改节奏 / 退出，到期时按钮角亮红点";
            case "zh_CHT": return "本摘抄的滾動複訪：加入 / 完成一輪 / 改節奏 / 退出，到期時按鈕角亮紅點";
            case "en_US":
            default: return "Rolling revisit of this digest: join / finish a round / reschedule / leave; red dot when due";
        }
    }

    public 复访中标题(mode: string, days: number | null) {
        switch (this.lang) {
            case "zh_CN": return `复访中 · ${mode} · ${days == null ? "已到期" : `${days} 天后到期`}`;
            case "zh_CHT": return `複訪中 · ${mode} · ${days == null ? "已到期" : `${days} 天後到期`}`;
            case "en_US":
            default: return `Revisiting · ${mode} · ${days == null ? "due now" : `next in ${days}d`}`;
        }
    }

    // □9 ✧ 待办三段排期视图（已到期/未来 7 天/更远；zh+en 一等，其余落 en）

    public get 复习排期() {
        switch (this.lang) {
            case "zh_CN": return "复习排期";
            case "zh_CHT": return "複習排期";
            case "en_US":
            default: return "Review schedule";
        }
    }

    public 段已到期(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已到期（${n}）`;
            case "zh_CHT": return `已到期（${n}）`;
            case "en_US":
            default: return `Due (${n})`;
        }
    }

    public 段未来7天(n: number) {
        switch (this.lang) {
            case "zh_CN": return `未来 7 天（${n}）`;
            case "zh_CHT": return `未來 7 天（${n}）`;
            case "en_US":
            default: return `Next 7 days (${n})`;
        }
    }

    public 段更远(n: number) {
        switch (this.lang) {
            case "zh_CN": return `更远（${n}）`;
            case "zh_CHT": return `更遠（${n}）`;
            case "en_US":
            default: return `Later (${n})`;
        }
    }

    public N天后(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 天后`;
            case "zh_CHT": return `${n} 天後`;
            case "en_US":
            default: return `in ${n}d`;
        }
    }

    // ============ v5 □16 摘抄工作流深化（zh+en 一等，其余落 en） ============

    public get 整篇摘抄() {
        switch (this.lang) {
            case "zh_CN": return "整篇摘抄";
            case "zh_CHT": return "整篇摘抄";
            case "en_US":
            default: return "Digest whole doc";
        }
    }

    public get 分片已重建() {
        switch (this.lang) {
            case "zh_CN": return "分片已重建";
            case "zh_CHT": return "分片已重建";
            case "en_US":
            default: return "Piece rebuilt";
        }
    }

    public get 已定位到原文块() {
        switch (this.lang) {
            case "zh_CN": return "已定位到原文块";
            case "zh_CHT": return "已定位到原文塊";
            case "en_US":
            default: return "Located the source block in the book";
        }
    }

    public get 已回到分片() {
        switch (this.lang) {
            case "zh_CN": return "已回到分片";
            case "zh_CHT": return "已回到分片";
            case "en_US":
            default: return "Back to the piece";
        }
    }

    public get 已回到原书() {
        switch (this.lang) {
            case "zh_CN": return "已回到原书";
            case "zh_CHT": return "已回到原書";
            case "en_US":
            default: return "Back to the book";
        }
    }

    /** 舰队 lost 卡书名兜底（tailbatch □10）：原书已删、书名回落块 id 时的可读占位 */
    public get 原书已删除() {
        switch (this.lang) {
            case "zh_CN": return "（原书已删除）";
            case "zh_CHT": return "（原書已刪除）";
            case "es_ES": return "(libro eliminado)";
            case "fr_FR": return "(livre supprimé)";
            case "ja_JP": return "（原書は削除済み）";
            case "en_US":
            default: return "(book deleted)";
        }
    }

    public get 已回到发起文档() {
        switch (this.lang) {
            case "zh_CN": return "已回到发起文档";
            case "zh_CHT": return "已回到發起文檔";
            case "en_US":
            default: return "Back to the source doc";
        }
    }

    public get 暂无到期重访() {
        switch (this.lang) {
            case "zh_CN": return "暂无到期重访";
            case "zh_CHT": return "暫無到期重訪";
            case "en_US":
            default: return "No due revisits";
        }
    }

    // ============ v5 □5 浮条三态（docs/prog-v5-floatbar-design.md；zh+en 一等，其余落 en） ============

    public get 浮条() {
        switch (this.lang) {
            case "zh_CN": return "浮条";
            case "zh_CHT": return "浮條";
            case "en_US":
            default: return "Float bar";
        }
    }

    public get 收起() {
        switch (this.lang) {
            case "zh_CN": return "收起";
            case "zh_CHT": return "收起";
            case "en_US":
            default: return "Collapse";
        }
    }

    // □14b 平铺区折叠钮 tooltip（单行制：折叠/展开是自解释动作，无用法句无快捷键）
    public get 收起工具区() {
        switch (this.lang) {
            case "zh_CN": return "收起工具区";
            case "zh_CHT": return "收起工具區";
            case "en_US":
            default: return "Collapse the tray";
        }
    }

    public get 展开工具区() {
        switch (this.lang) {
            case "zh_CN": return "展开工具区";
            case "zh_CHT": return "展開工具區";
            case "en_US":
            default: return "Expand the tray";
        }
    }

    public get 浮条主排按钮提示() {
        switch (this.lang) {
            case "zh_CN": return "勾选的按钮站片态浮条首行，未勾的落首行下方平铺区小格（永不消失）；桌面也可在浮条上直接拖拽换位（含低频与高级钮），效果同勾选";
            case "zh_CHT": return "勾選的按鈕站片態浮條首行，未勾的落首行下方平鋪區小格（永不消失）；桌面也可在浮條上直接拖拽換位（含低頻與高級鈕），效果同勾選";
            case "en_US":
            default: return "Checked buttons sit on the first row; unchecked ones become small cells in the flat area below (never lost). On desktop you can also drag buttons directly on the bar, including low-frequency and advanced ones.";
        }
    }

    // □10 平铺区短标签（docs/prog-floatbar-ux-redesign.md □10 视觉规格 i18n 清单 2026-08-29）：
    // 只供格内文字（2-6 字），tooltip 全名走既有长文案 getter，两层互不挤占。
    // zh_CHT 由规格表给定，其余语种回落 en（缺翻译落英文既有哲学）。
    public get 换书() {
        switch (this.lang) {
            case "zh_CN": return "换书";
            case "zh_CHT": return "換書";
            case "en_US":
            default: return "Swap book";
        }
    }
    public get 下片删() {
        switch (this.lang) {
            // □2 文案拍板（2026-09-09 bear）：「下片删」动宾倒装读似「删掉下一片」，实义=
            // 读完当前片→删它→进下一片——值改键名不动（消费面零改动，孤儿化教训）
            case "zh_CN": return "读完删片";
            case "zh_CHT": return "讀完刪片";
            case "en_US":
            default: return "Read & delete";
        }
    }
    public get 回看() {
        switch (this.lang) {
            case "zh_CN": return "回看";
            case "zh_CHT": return "回看";
            case "en_US":
            default: return "Re-read";
        }
    }
    public get 上片删() {
        switch (this.lang) {
            // □2 同病顺手同改（bear 拍板）：实义=删本片→回上一片（带确认框），原「上片删」
            // 读似「删上一片」
            case "zh_CN": return "删片回上";
            case "zh_CHT": return "刪片回上";
            case "en_US":
            default: return "Delete & back";
        }
    }
    public get 重插() {
        switch (this.lang) {
            case "zh_CN": return "重插";
            case "zh_CHT": return "重插";
            case "en_US":
            default: return "Reinsert";
        }
    }
    public get 删原文() {
        switch (this.lang) {
            case "zh_CN": return "删原文";
            case "zh_CHT": return "刪原文";
            case "en_US":
            default: return "Del original";
        }
    }
    public get 删片退出() {
        switch (this.lang) {
            case "zh_CN": return "删片退出";
            case "zh_CHT": return "刪片退出";
            case "en_US":
            default: return "Del & exit";
        }
    }
    // delswap □1（650189 鸟反馈）：删本片+轮转下一本书（满额时也可用）
    public get 删片换书() {
        switch (this.lang) {
            case "zh_CN": return "删片换书";
            case "zh_CHT": return "刪片換書";
            case "en_US":
            default: return "Del & swap";
        }
    }
    public get 删片换书确认() {
        switch (this.lang) {
            case "zh_CN": return "删除本片并换下一本书？";
            case "zh_CHT": return "刪除本片並換下一本書？";
            case "en_US":
            default: return "Delete this piece and swap to the next book?";
        }
    }
    // progfix0922 □2 删片子文档守卫：片下挂了子文档（child 档误锚存量/用户手拖）时
    // removeDocByID 一发删整棵子树=连坐删摘抄，守卫拦删提示走文档树先处理
    public get 片下有子文档不可删() {
        switch (this.lang) {
            case "zh_CN": return "该片下有子文档，已阻止删除（防连坐）——请先在文档树处理子文档";
            case "zh_CHT": return "該片下有子文檔，已阻止刪除（防連坐）——請先在文檔樹處理子文檔";
            case "en_US":
            default: return "This piece has child docs; deletion blocked to protect them. Handle them in the doc tree first.";
        }
    }
    public get 不再推送() {
        switch (this.lang) {
            case "zh_CN": return "不再推送";
            case "zh_CHT": return "不再推送";
            case "en_US":
            default: return "Mute book";
        }
    }
    public get 原地制卡短() {
        switch (this.lang) {
            case "zh_CN": return "原地制卡";
            case "zh_CHT": return "原地製卡";
            case "en_US":
            default: return "Card here";
        }
    }
    public get 制卡无引用() {
        switch (this.lang) {
            case "zh_CN": return "制卡无引用";
            case "zh_CHT": return "製卡無引用";
            case "en_US":
            default: return "Card, no backtrace";
        }
    }
    public get 多行() {
        switch (this.lang) {
            case "zh_CN": return "多行";
            case "zh_CHT": return "多行";
            case "en_US":
            default: return "Multiline";
        }
    }
    public get 收集() {
        switch (this.lang) {
            case "zh_CN": return "收集";
            case "zh_CHT": return "收集";
            case "en_US":
            default: return "Collect";
        }
    }
    public get 移上一片() {
        switch (this.lang) {
            case "zh_CN": return "移上一片";
            case "zh_CHT": return "移上一片";
            case "en_US":
            default: return "Move prev";
        }
    }
    public get 移下一片() {
        switch (this.lang) {
            case "zh_CN": return "移下一片";
            case "zh_CHT": return "移下一片";
            case "en_US":
            default: return "Move next";
        }
    }
    public get 提取全部() {
        switch (this.lang) {
            case "zh_CN": return "提取全部";
            case "zh_CHT": return "提取全部";
            case "en_US":
            default: return "Extract all";
        }
    }
    public get 提取到底() {
        switch (this.lang) {
            case "zh_CN": return "提取到底";
            case "zh_CHT": return "提取到底";
            case "en_US":
            default: return "To bottom";
        }
    }
    public get 去色() {
        switch (this.lang) {
            case "zh_CN": return "去色";
            case "zh_CHT": return "去色";
            case "en_US":
            default: return "Uncolor";
        }
    }
    public get 恢复颜色() {
        switch (this.lang) {
            case "zh_CN": return "恢复颜色";
            case "zh_CHT": return "恢復顏色";
            case "en_US":
            default: return "Recolor";
        }
    }
    public get 合并() {
        switch (this.lang) {
            case "zh_CN": return "合并";
            case "zh_CHT": return "合併";
            case "en_US":
            default: return "Merge";
        }
    }
    /** □10 平铺区高级动作解析不到编辑器时的 toast（reasoning review P2） */
    public get 分片编辑器未就绪() {
        switch (this.lang) {
            case "zh_CN": return "未找到可用编辑器，请先打开分片文档";
            case "zh_CHT": return "未找到可用編輯器，請先打開分片文檔";
            case "en_US":
            default: return "No editor found; open the piece document first";
        }
    }

    public get 分片() {
        switch (this.lang) {
            case "zh_CN": return "分片";
            case "zh_CHT": return "分片";
            case "en_US":
            default: return "Piece";
        }
    }

    public get 摘抄() {
        switch (this.lang) {
            case "zh_CN": return "摘抄";
            case "zh_CHT": return "摘抄";
            case "en_US":
            default: return "Digest";
        }
    }

    /** □2 摘抄文档标题胶囊类型字标（片摘/书摘/札记三态，digestTagKind 判定） */
    public get 片摘() {
        switch (this.lang) {
            case "zh_CN": return "片摘";
            case "zh_CHT": return "片摘";
            case "en_US":
            default: return "Piece";
        }
    }

    public get 书摘() {
        switch (this.lang) {
            case "zh_CN": return "书摘";
            case "zh_CHT": return "書摘";
            case "en_US":
            default: return "Book";
        }
    }

    public get 札记徽章() {
        switch (this.lang) {
            case "zh_CN": return "札记";
            case "zh_CHT": return "札記";
            case "en_US":
            default: return "Note";
        }
    }

    /** 胶囊 hover 来源提示第二行（第一行=类型字标；name=来源文档名） */
    public 摘抄来源提示(name: string) {
        switch (this.lang) {
            case "zh_CN": return `来源：${name}`;
            case "zh_CHT": return `來源：${name}`;
            case "en_US":
            default: return `From: ${name}`;
        }
    }

    /** 胶囊 hover 来源提示的失败态（getBlockInfo null=源在关闭笔记本/已删；revsrcguard 批） */
    public get 来源不可达() {
        switch (this.lang) {
            case "zh_CN": return "来源不可达（可能在已关闭的笔记本中）";
            case "zh_CHT": return "來源不可達（可能在已關閉的筆記本中）";
            case "en_US":
            default: return "Source unreachable (notebook may be closed)";
        }
    }

    /** 来源胶囊 hover 小字提示：源在已关闭的笔记本（need-0925-02，revsrcguard 长条撤除后承接） */
    public get 来源在关闭的笔记本() {
        switch (this.lang) {
            case "zh_CN": return "来源在关闭的笔记本";
            case "zh_CHT": return "來源在關閉的筆記本";
            case "en_US":
            default: return "Source is in a closed notebook";
        }
    }

    /** 火苗 tooltip 尾行（revsrcguard 同批 650189 09-23 帖）：今日待轮转书数 */
    public 今日待轮转N本(n: number) {
        switch (this.lang) {
            case "zh_CN": return `今日待轮转 ${n} 本`;
            case "zh_CHT": return `今日待輪轉 ${n} 本`;
            case "en_US":
            default: return `${n} book${n === 1 ? "" : "s"} in rotation`;
        }
    }

    /** 多摘列表头部计数（可见性期1 □1 B）：N=去重后的摘抄文档数 */
    public 摘抄列表共(n: number) {
        switch (this.lang) {
            case "zh_CN": return `共 ${n} 条摘抄`;
            case "zh_CHT": return `共 ${n} 條摘抄`;
            case "en_US":
            default: return `${n} digest${n === 1 ? "" : "s"} in total`;
        }
    }

    /** 摘抄态 origin 钮（可见性期1 □1 C 跳分片改名）：四级链通常落片，「回原书」名不副实 */
    public get 回分片() {
        switch (this.lang) {
            case "zh_CN": return "回分片";
            case "zh_CHT": return "回分片";
            case "en_US":
            default: return "Back to piece";
        }
    }

    public get 本书附属卡() {
        switch (this.lang) {
            case "zh_CN": return "本书附属卡·到期 {N}";
            case "zh_CHT": return "本書附屬卡·到期 {N}";
            case "en_US":
            default: return "Book cards · {N} due";
        }
    }

    /** 附属卡（无到期占位）：设置面板按钮池等列名场景，占位版见 本书附属卡 */
    public get 附属卡() {
        switch (this.lang) {
            case "zh_CN": return "本书附属卡";
            case "zh_CHT": return "本書附屬卡";
            case "en_US":
            default: return "Book cards";
        }
    }

    public get 下一片删本片() {
        switch (this.lang) {
            case "zh_CN": return "下一片·删本片";
            case "zh_CHT": return "下一片·刪本片";
            case "en_US":
            default: return "Next piece (delete this)";
        }
    }

    public get 纯回看上一片() {
        switch (this.lang) {
            case "zh_CN": return "纯回看上一片";
            case "zh_CHT": return "純回看上一片";
            case "en_US":
            default: return "Re-read previous piece";
        }
    }

    public get 回原书() {
        switch (this.lang) {
            case "zh_CN": return "回原书";
            case "zh_CHT": return "回原書";
            case "en_US":
            default: return "Back to book";
        }
    }

    /** 复习卡「回原书」胶囊带书名：片摘/书摘统一显书名（ctime 通道，不看 parentID）。
        中文用间隔号非冒号——书名自带冒号（如「三体：黑暗森林」）会拼出双冒号 */
    public 回原书带书名(title: string) {
        switch (this.lang) {
            case "zh_CN": return `回原书 · ${title}`;
            case "zh_CHT": return `回原書 · ${title}`;
            case "en_US":
            default: return `Back to book: ${title}`;
        }
    }

    /** 素材档「回出处」胶囊带写作书名（回出处键头注：素材来源不一定是书） */
    public 回出处带名(name: string) {
        switch (this.lang) {
            case "zh_CN": return `回出处 · ${name}`;
            case "zh_CHT": return `回出處 · ${name}`;
            case "en_US":
            default: return `Back to source: ${name}`;
        }
    }

    public get 继续读() {
        switch (this.lang) {
            case "zh_CN": return "继续读（从断点开片）";
            case "zh_CHT": return "繼續讀（從斷點開片）";
            case "en_US":
            default: return "Continue reading";
        }
    }

    public get 摘抄汇总() {
        switch (this.lang) {
            case "zh_CN": return "摘抄汇总";
            case "zh_CHT": return "摘抄匯總";
            case "en_US":
            default: return "All digests of this book";
        }
    }

    public get 跳到分片() {
        switch (this.lang) {
            case "zh_CN": return "跳到分片";
            case "zh_CHT": return "跳到分片";
            case "en_US":
            default: return "Jump to piece";
        }
    }

    public get 归档本书() {
        switch (this.lang) {
            case "zh_CN": return "归档本书";
            case "zh_CHT": return "歸檔本書";
            case "en_US":
            default: return "Archive this book";
        }
    }

    public get 归档本书确认() {
        switch (this.lang) {
            case "zh_CN": return "归档《{name}》？原书将退出一切推送，摘抄永久留存。";
            case "zh_CHT": return "歸檔《{name}》？原書將退出一切推送，摘抄永久留存。";
            case "en_US":
            default: return "Archive \"{name}\"? The book stops being served; digests are kept forever.";
        }
    }

    public get 已归档本书() {
        switch (this.lang) {
            case "zh_CN": return "已归档本书";
            case "zh_CHT": return "已歸檔本書";
            case "en_US":
            default: return "Book archived";
        }
    }

    public get 送进仿写() {
        switch (this.lang) {
            case "zh_CN": return "送进仿写";
            case "zh_CHT": return "送進仿寫";
            case "en_US":
            default: return "Send to Recite";
        }
    }

    public get 仿写本片() {
        switch (this.lang) {
            case "zh_CN": return "仿写本片";
            case "zh_CHT": return "仿寫本片";
            case "en_US":
            default: return "Recite this piece";
        }
    }

    public get 摘抄选中内容() {
        switch (this.lang) {
            case "zh_CN": return "摘抄选中内容";
            case "zh_CHT": return "摘抄選中內容";
            case "en_US":
            default: return "Digest selection";
        }
    }

    public get 更多操作() {
        switch (this.lang) {
            case "zh_CN": return "更多操作";
            case "zh_CHT": return "更多操作";
            case "en_US":
            default: return "More";
        }
    }

    public get 留档() {
        switch (this.lang) {
            case "zh_CN": return "留档";
            case "zh_CHT": return "留檔";
            case "en_US":
            default: return "Keep (no schedule)";
        }
    }

    /** 摘抄四态名（可见性期2 □2 A 活状态图标，留档/思考中已有） */
    public get 背诵中() {
        switch (this.lang) {
            case "zh_CN": return "背诵中";
            case "zh_CHT": return "背誦中";
            case "en_US":
            default: return "Reciting";
        }
    }

    public get 复访中() {
        switch (this.lang) {
            case "zh_CN": return "复访中";
            case "zh_CHT": return "複訪中";
            case "en_US":
            default: return "Revisiting";
        }
    }

    /** 类型胶囊心得态（floatbar □1：think 全 done 的灰显短文案，区别于「已解决，转心得」动作语） */
    public get 心得() {
        switch (this.lang) {
            case "zh_CN": return "心得";
            case "zh_CHT": return "心得";
            case "en_US":
            default: return "Resolved";
        }
    }

    /** 清单行首类型微胶囊单字标（floatbar □1）：kind=digestBadge 六态 → 背/访/?/✓/档/仿；
     *  ?/✓ 语言无关符号，其余语种缺翻译回落 en 缩写（i18n 兜底哲学） */
    public 胶囊短标(kind: string) {
        switch (this.lang) {
            case "zh_CN":
            case "zh_CHT":
                switch (kind) {
                    case "review": return "访";
                    case "think": return "?";
                    case "insight": return "✓";
                    case "recite": return "背";
                    case "forRecite": return "仿";
                    default: return "档";
                }
            default:
                switch (kind) {
                    case "review": return "Rv";
                    case "think": return "?";
                    case "insight": return "✓";
                    case "recite": return "Rc";
                    case "forRecite": return "Rw";
                    default: return "Kp";
                }
        }
    }

    /** 复习计划面板行文案（可见性期3 □3）：模式/到期日距离 */
    public 计划每N天(n: number) {
        switch (this.lang) {
            case "zh_CN": return `每 ${n} 天`;
            case "zh_CHT": return `每 ${n} 天`;
            case "en_US":
            default: return `every ${n}d`;
        }
    }

    public 计划曲线N次(n: number) {
        switch (this.lang) {
            case "zh_CN": return `曲线 · 已 ${n} 次`;
            case "zh_CHT": return `曲線 · 已 ${n} 次`;
            case "en_US":
            default: return `curve · ${n} done`;
        }
    }

    /** 回访频率档位（渐进 □3）：对象级重现间隔快慢——低=间隔 ×1.5/中=默认 ×2/高=×0.7 */
    public 回访频率() {
        switch (this.lang) {
            case "zh_CN": return "回访频率";
            case "zh_CHT": return "回訪頻率";
            case "en_US":
            default: return "Revisit rate";
        }
    }

    public 回访频率档名(f: string) {
        switch (this.lang) {
            case "zh_CN":
            case "zh_CHT":
                return f === "l" ? "低" : f === "h" ? "高" : "中";
            case "en_US":
            default:
                return f === "l" ? "Slower" : f === "h" ? "Faster" : "Default";
        }
    }

    public 已设回访频率(label: string) {
        switch (this.lang) {
            case "zh_CN": return `回访频率已设为「${label}」`;
            case "zh_CHT": return `回訪頻率已設為「${label}」`;
            case "en_US":
            default: return `Revisit rate set to ${label}`;
        }
    }

    /** □6 产出率反哺（渐进）：30 天零摘抄零制卡自动放宽的透明面三键 */
    public 回访已自动放宽() {
        switch (this.lang) {
            case "zh_CN": return "30 天零摘抄，回访间隔已放宽";
            case "zh_CHT": return "30 天零摘抄，回訪間隔已放寬";
            case "en_US":
            default: return "Auto-relaxed after 30 days without digests or cards";
        }
    }
    public 已自动放宽() {
        switch (this.lang) {
            case "zh_CN": return "已自动放宽";
            case "zh_CHT": return "已自動放寬";
            case "en_US":
            default: return "Auto-relaxed";
        }
    }
    public 恢复默认回访() {
        switch (this.lang) {
            case "zh_CN": return "恢复默认回访频率";
            case "zh_CHT": return "恢復預設回訪頻率";
            case "en_US":
            default: return "Restore default revisit rate";
        }
    }
    public 恢复默认() {
        switch (this.lang) {
            case "zh_CN": return "恢复默认";
            case "zh_CHT": return "恢復預設";
            case "en_US":
            default: return "Default";
        }
    }

    /** □4 回访留言（渐进）：对象文档内的「给未来自己」内容块族 */
    public 留言() {
        switch (this.lang) {
            case "zh_CN": return "留言";
            case "zh_CHT": return "留言";
            case "en_US":
            default: return "Note";
        }
    }
    public 写留言() {
        switch (this.lang) {
            case "zh_CN": return "写留言";
            case "zh_CHT": return "寫留言";
            case "en_US":
            default: return "Leave a note";
        }
    }
    public 留言已添加() {
        switch (this.lang) {
            case "zh_CN": return "留言已添加到本文档末尾";
            case "zh_CHT": return "留言已添加到本文檔末尾";
            case "en_US":
            default: return "Note added to the end of this document";
        }
    }
    public 最近留言() {
        switch (this.lang) {
            case "zh_CN": return "最近留言";
            case "zh_CHT": return "最近留言";
            case "en_US":
            default: return "Latest note";
        }
    }
    public 留言取消() {
        switch (this.lang) {
            case "zh_CN": return "取消";
            case "zh_CHT": return "取消";
            case "en_US":
            default: return "Cancel";
        }
    }
    public 留言确认() {
        switch (this.lang) {
            case "zh_CN": return "确认";
            case "zh_CHT": return "確認";
            case "en_US":
            default: return "Confirm";
        }
    }
    public 留言占位() {
        switch (this.lang) {
            case "zh_CN": return "给未来回访这里的自己留一句（读到哪、想到什么）";
            case "zh_CHT": return "給未來回訪這裡的自己留一句（讀到哪、想到什麼）";
            case "en_US":
            default: return "A line to your future self on revisit (where you are, what you think)";
        }
    }

    public 计划逾期N(n: number) {
        switch (this.lang) {
            case "zh_CN": return `逾期 ${n} 天`;
            case "zh_CHT": return `逾期 ${n} 天`;
            case "en_US":
            default: return `${n}d overdue`;
        }
    }

    public get 计划今天() {
        switch (this.lang) {
            case "zh_CN": return "今天";
            case "zh_CHT": return "今天";
            case "en_US":
            default: return "today";
        }
    }

    public 计划N天后(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 天后`;
            case "zh_CHT": return `${n} 天後`;
            case "en_US":
            default: return `in ${n}d`;
        }
    }

    // ============ □5 今日清单日历投影（条带标签与预估分钟；zh+en 一等，余语种落 en） ============

    public 未来N天复习量(n: number) {
        switch (this.lang) {
            case "zh_CN": return `未来 ${n} 天复习量`;
            case "zh_CHT": return `未來 ${n} 天複習量`;
            case "en_US":
            default: return `${n}-day review load`;
        }
    }

    public get 条带明天() {
        switch (this.lang) {
            case "zh_CN": return "明天";
            case "zh_CHT": return "明天";
            case "en_US":
            default: return "tomorrow";
        }
    }

    /** 周历标签：n=1..7（周一=1 … 周日=7） */
    public 周N(n: number) {
        switch (this.lang) {
            case "zh_CN": return `周${"一二三四五六日"[n - 1] ?? n}`;
            case "zh_CHT": return `週${"一二三四五六日"[n - 1] ?? n}`;
            case "en_US":
            default: return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][n - 1] ?? String(n);
        }
    }

    public 约N分钟(n: number) {
        switch (this.lang) {
            case "zh_CN": return `约 ${n} 分钟`;
            case "zh_CHT": return `約 ${n} 分鐘`;
            case "en_US":
            default: return `~${n} min`;
        }
    }

    public get 该日无到期() {
        switch (this.lang) {
            case "zh_CN": return "该日无到期项";
            case "zh_CHT": return "該日無到期項";
            case "en_US":
            default: return "Nothing due this day";
        }
    }

    // ============ 阅读曲线接管·操作面与设置（1141 期4/期5；zh+en 一等，余语种落 en） ============

    public get 不再推() {
        switch (this.lang) {
            case "zh_CN": return "不再推";
            case "zh_CHT": return "不再推";
            case "en_US":
            default: return "Stop pushing";
        }
    }

    public get 每日写作目标() {
        switch (this.lang) {
            case "zh_CN": return "每日写作目标";
            case "zh_CHT": return "每日寫作目標";
            case "en_US":
            default: return "Daily writing goal";
        }
    }

    public 每日写作目标N片(n: number) {
        switch (this.lang) {
            case "zh_CN": return `每日写作目标 ${n} 片`;
            case "zh_CHT": return `每日寫作目標 ${n} 片`;
            case "en_US":
            default: return `Daily writing goal: ${n} piece(s)`;
        }
    }

    public get 再推一次() {
        switch (this.lang) {
            case "zh_CN": return "再推一次";
            case "zh_CHT": return "再推一次";
            case "en_US":
            default: return "Push again";
        }
    }

    public get 已重推稍后再见() {
        switch (this.lang) {
            case "zh_CN": return "已重推，稍后再见";
            case "zh_CHT": return "已重推，稍後再見";
            case "en_US":
            default: return "Re-pushed, see you soon";
        }
    }

    public get 再来一轮() {
        switch (this.lang) {
            case "zh_CN": return "再来一轮";
            case "zh_CHT": return "再來一輪";
            case "en_US":
            default: return "Another round";
        }
    }

    public get 未加入阅读推送() {
        switch (this.lang) {
            case "zh_CN": return "未加入阅读推送";
            case "zh_CHT": return "未加入閱讀推送";
            case "en_US":
            default: return "Not in reading push";
        }
    }

    public get 互转阅读推送() {
        switch (this.lang) {
            case "zh_CN": return "互转阅读推送";
            case "zh_CHT": return "互轉閱讀推送";
            case "en_US":
            default: return "Convert reading push";
        }
    }

    public get 转为记忆卡() {
        switch (this.lang) {
            case "zh_CN": return "转为记忆卡";
            case "zh_CHT": return "轉為記憶卡";
            case "en_US":
            default: return "Keep as memory card";
        }
    }

    public get 加入推送() {
        switch (this.lang) {
            case "zh_CN": return "加入推送";
            case "zh_CHT": return "加入推送";
            case "en_US":
            default: return "Add to push";
        }
    }

    public get 全部加入推送() {
        switch (this.lang) {
            case "zh_CN": return "全部加入推送";
            case "zh_CHT": return "全部加入推送";
            case "en_US":
            default: return "Add all to push";
        }
    }

    public get 阅读推送() {
        switch (this.lang) {
            case "zh_CN": return "阅读推送…";
            case "zh_CHT": return "閱讀推送…";
            case "en_US":
            default: return "Reading push…";
        }
    }

    public get 每N天档位() {
        switch (this.lang) {
            case "zh_CN": return "每 N 天…";
            case "zh_CHT": return "每 N 天…";
            case "en_US":
            default: return "Every N days…";
        }
    }

    public get 已退出阅读推送() {
        switch (this.lang) {
            case "zh_CN": return "已退出阅读推送，可重新加入";
            case "zh_CHT": return "已退出閱讀推送，可重新加入";
            case "en_US":
            default: return "Removed from reading push, re-add anytime";
        }
    }

    public get 操作未生效() {
        switch (this.lang) {
            case "zh_CN": return "操作未生效，请稍后再试";
            case "zh_CHT": return "操作未生效，請稍後再試";
            case "en_US":
            default: return "Action failed, try again later";
        }
    }

    public get 接管未开启() {
        switch (this.lang) {
            case "zh_CN": return "阅读曲线接管未开启";
            case "zh_CHT": return "閱讀曲線接管未開啟";
            case "en_US":
            default: return "Reading curve takeover is off";
        }
    }

    public get 正在整理书籍() {
        switch (this.lang) {
            case "zh_CN": return "正在整理书籍，请稍后再试";
            case "zh_CHT": return "正在整理書籍，請稍後再試";
            case "en_US":
            default: return "Organizing books, try later";
        }
    }

    public get 已不再推送() {
        switch (this.lang) {
            case "zh_CN": return "已不再推送";
            case "zh_CHT": return "已不再推送";
            case "en_US":
            default: return "Push stopped";
        }
    }

    public get 已推迟到明天() {
        switch (this.lang) {
            case "zh_CN": return "已推迟到明天";
            case "zh_CHT": return "已推遲到明天";
            case "en_US":
            default: return "Deferred to tomorrow";
        }
    }

    public get 已转为记忆卡() {
        switch (this.lang) {
            case "zh_CN": return "已转为记忆卡，按官方节奏复习";
            case "zh_CHT": return "已轉為記憶卡，按官方節奏複習";
            case "en_US":
            default: return "Kept as memory card (official rhythm)";
        }
    }

    public get 已再来一轮() {
        switch (this.lang) {
            case "zh_CN": return "已再来一轮，3 天后再见";
            case "zh_CHT": return "已再來一輪，3 天後再見";
            case "en_US":
            default: return "Revived, next in 3d";
        }
    }

    public get 最后一见() {
        switch (this.lang) {
            case "zh_CN": return "最后一见";
            case "zh_CHT": return "最後一見";
            case "en_US":
            default: return "last time";
        }
    }

    public get 阅读卡曲线() {
        switch (this.lang) {
            case "zh_CN": return "曲线";
            case "zh_CHT": return "曲線";
            case "en_US":
            default: return "curve";
        }
    }

    public get 阅读卡分片() {
        switch (this.lang) {
            case "zh_CN": return "分片";
            case "zh_CHT": return "分片";
            case "en_US":
            default: return "piece";
        }
    }

    public get 阅读卡() {
        switch (this.lang) {
            case "zh_CN": return "阅读卡";
            case "zh_CHT": return "閱讀卡";
            case "en_US":
            default: return "reading card";
        }
    }

    public get 已毕业() {
        switch (this.lang) {
            case "zh_CN": return "已毕业";
            case "zh_CHT": return "已畢業";
            case "en_US":
            default: return "graduated";
        }
    }

    public get 阅读点卡() {
        switch (this.lang) {
            case "zh_CN": return "阅读点卡";
            case "zh_CHT": return "閱讀點卡";
            case "en_US":
            default: return "reading-point card";
        }
    }

    public get 阅读点与文档卡() {
        switch (this.lang) {
            case "zh_CN": return "阅读点与文档卡";
            case "zh_CHT": return "閱讀點與文檔卡";
            case "en_US":
            default: return "Reading points & doc cards";
        }
    }

    public get 计划搜索占位() {
        switch (this.lang) {
            case "zh_CN": return "搜索：摘抄内容 / 阅读卡…";
            case "zh_CHT": return "搜索：摘抄內容 / 閱讀卡…";
            case "en_US":
            default: return "Search: digest / reading cards…";
        }
    }

    public get 毕业五轮提示() {
        switch (this.lang) {
            case "zh_CN": return "已推完 5 轮毕业，想再推可在「复习计划」面板恢复";
            case "zh_CHT": return "已推完 5 輪畢業，想再推可在「複習計劃」面板恢復";
            case "en_US":
            default: return "All 5 rounds done — revive anytime in Review Plan";
        }
    }

    public get 节奏默认递增() {
        switch (this.lang) {
            case "zh_CN": return "默认（×2 递增）";
            case "zh_CHT": return "默認（×2 遞增）";
            case "en_US":
            default: return "Default (×2 growth)";
        }
    }

    public get 我的文档卡() {
        switch (this.lang) {
            case "zh_CN": return "我的文档卡";
            case "zh_CHT": return "我的文檔卡";
            case "en_US":
            default: return "My doc cards";
        }
    }

    public get tip推送分片() {
        switch (this.lang) {
            case "zh_CN": return "阅读推送·分片（含写作书槽片）：关=不再建新分片卡，存量分片卡每日重现走完自然毕业";
            case "zh_CHT": return "閱讀推送·分片（含寫作書槽片）：關=不再建新分片卡，存量分片卡每日重現走完自然畢業";
            case "en_US":
            default: return "Reading push pieces (incl. writing-book slots): off = stop building piece cards; existing cards finish naturally";
        }
    }

    public get tip推送素材() {
        switch (this.lang) {
            case "zh_CN": return "阅读推送·素材：关=素材不再首推建卡，存量曲线卡走完自然毕业；档位=新建卡的推送节奏（存量卡不变）";
            case "zh_CHT": return "閱讀推送·素材：關=素材不再首推建卡，存量曲線卡走完自然畢業；檔位=新建卡的推送節奏（存量卡不變）";
            case "en_US":
            default: return "Reading push materials: off = stop first-push cards; cadence applies to new cards only";
        }
    }

    public get tip推送摘抄() {
        switch (this.lang) {
            case "zh_CN": return "阅读推送·摘抄：关=不再为无键摘抄建阅读卡，存量走完自然毕业；档位=新建卡的推送节奏";
            case "zh_CHT": return "閱讀推送·摘抄：關=不再為無鍵摘抄建閱讀卡，存量走完自然畢業；檔位=新建卡的推送節奏";
            case "en_US":
            default: return "Reading push digests: off = stop building cards for untracked digests; cadence for new cards only";
        }
    }

    public get tip推送阅读点() {
        switch (this.lang) {
            case "zh_CN": return "阅读推送·阅读点卡：关=新阅读点卡块不再挂键接管（已接管走完曲线）；档位=新接管卡的节奏";
            case "zh_CHT": return "閱讀推送·閱讀點卡：關=新閱讀點卡塊不再掛鍵接管（已接管走完曲線）；檔位=新接管卡的節奏";
            case "en_US":
            default: return "Reading-point cards: off = stop adopting new ones; cadence for newly adopted cards";
        }
    }

    public get tip推送文档卡() {
        switch (this.lang) {
            case "zh_CN": return "「我的文档卡」开=自动收编全库文档块卡进阅读推送（默认关，关闸不清存量）；档位=新收编卡的节奏";
            case "zh_CHT": return "「我的文檔卡」開=自動收編全庫文檔塊卡進閱讀推送（默認關，關閘不清存量）；檔位=新收編卡的節奏";
            case "en_US":
            default: return "My doc cards: on = auto-adopt doc-block cards (off by default, existing cards unaffected); cadence for new adoptions";
        }
    }

    public 阅读卡第N天(n: number, total: number) {
        switch (this.lang) {
            case "zh_CN": return `第 ${n}/${total} 天`;
            case "zh_CHT": return `第 ${n}/${total} 天`;
            case "en_US":
            default: return `Day ${n}/${total}`;
        }
    }

    public 阅读卡第N次(n: number, total: number) {
        switch (this.lang) {
            case "zh_CN": return `第 ${n}/${total} 次`;
            case "zh_CHT": return `第 ${n}/${total} 次`;
            case "en_US":
            default: return `Round ${n}/${total}`;
        }
    }

    public 阅读卡进度N(n: number, total: number) {
        switch (this.lang) {
            case "zh_CN": return `${n}/${total}`;
            case "zh_CHT": return `${n}/${total}`;
            case "en_US":
            default: return `${n}/${total}`;
        }
    }

    public 已毕业推完N轮(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已毕业（推完 ${n} 轮）`;
            case "zh_CHT": return `已畢業（推完 ${n} 輪）`;
            case "en_US":
            default: return `Graduated (${n} rounds)`;
        }
    }

    public 已毕业N(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已毕业（${n}）`;
            case "zh_CHT": return `已畢業（${n}）`;
            case "en_US":
            default: return `Graduated (${n})`;
        }
    }

    public 天后再见(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 天后再见`;
            case "zh_CHT": return `${n} 天後再見`;
            case "en_US":
            default: return `see you in ${n}d`;
        }
    }

    public 已恢复N张阅读卡(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已恢复 ${n} 张阅读卡`;
            case "zh_CHT": return `已恢復 ${n} 張閱讀卡`;
            case "en_US":
            default: return `${n} cards re-added`;
        }
    }

    public 已改为每N天推送(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已改为每 ${n} 天推送`;
            case "zh_CHT": return `已改為每 ${n} 天推送`;
            case "en_US":
            default: return `Now every ${n}d`;
        }
    }

    public 已加入阅读推送(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已加入阅读推送，${n} 天后见`;
            case "zh_CHT": return `已加入閱讀推送，${n} 天後見`;
            case "en_US":
            default: return `Added, next in ${n}d`;
        }
    }

    public 没有匹配的条目(q: string) {
        switch (this.lang) {
            case "zh_CN": return `没有匹配「${q}」的条目`;
            case "zh_CHT": return `沒有匹配「${q}」的條目`;
            case "en_US":
            default: return `No entries matching "${q}"`;
        }
    }

    public get 复习计划() {
        switch (this.lang) {
            case "zh_CN": return "复习计划";
            case "zh_CHT": return "複習計劃";
            case "en_US":
            default: return "Review Plan";
        }
    }

    public get 计划空态标题() {
        switch (this.lang) {
            case "zh_CN": return "还没有任何复习计划";
            case "zh_CHT": return "還沒有任何複習計劃";
            case "en_US":
            default: return "No review schedule yet";
        }
    }

    public get 计划空态说明() {
        switch (this.lang) {
            case "zh_CN": return "摘抄时选 ✧ 复访或 ❓ 思考，摘抄就会按节奏回来找你";
            case "zh_CHT": return "摘抄時選 ✧ 複訪或 ❓ 思考，摘抄就會按節奏回來找你";
            case "en_US":
            default: return "Pick ✧ Revisit or ❓ Think when digesting, and your digests will come back on a rhythm";
        }
    }

    public 计划到期N条(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 条到期`;
            case "zh_CHT": return `${n} 條到期`;
            case "en_US":
            default: return `${n} due`;
        }
    }

    /** 可见性期4 □4 A：cardMode 全局默认三档（书 IAL custom-book-single-card 优先级链不动） */
    public get 摘抄制卡模式() {
        switch (this.lang) {
            case "zh_CN": return "摘抄制卡模式";
            case "zh_CHT": return "摘抄製卡模式";
            case "en_US":
            default: return "Digest card mode";
        }
    }
    public get tip设置制卡模式() {
        switch (this.lang) {
            case "zh_CN": return "全局默认：不入卡（纯留档）/ 只留最新一摘（新摘替换旧卡）/ 每摘皆卡；单本书可在书内单独设置覆盖。附属卡（本书附属卡）只含摘抄卡";
            case "zh_CHT": return "全局默認：不入卡（純留檔）/ 只留最新一摘（新摘替換舊卡）/ 每摘皆卡；單本書可在書內單獨設置覆蓋。附屬卡（本書附屬卡）只含摘抄卡";
            case "en_US":
            default: return "Global default: none (archive only) / latest only (new digest replaces old card) / every digest becomes a card; per-book IAL overrides. Book cards contain digest cards only";
        }
    }
    public get 制卡不入卡() {
        switch (this.lang) {
            case "zh_CN": return "不入卡（纯留档）";
            case "zh_CHT": return "不入卡（純留檔）";
            case "en_US":
            default: return "No cards (archive only)";
        }
    }
    public get 制卡只留最新() {
        switch (this.lang) {
            case "zh_CN": return "只留最新一摘";
            case "zh_CHT": return "只留最新一摘";
            case "en_US":
            default: return "Latest digest only";
        }
    }
    public get 制卡每摘皆卡() {
        switch (this.lang) {
            case "zh_CN": return "每摘皆卡";
            case "zh_CHT": return "每摘皆卡";
            case "en_US":
            default: return "Every digest becomes a card";
        }
    }
    public get menu整篇摘抄() {
        switch (this.lang) {
            case "zh_CN": return "整篇摘抄（整文档一次摘完）";
            case "zh_CHT": return "整篇摘抄（整文檔一次摘完）";
            case "en_US":
            default: return "digest whole document at once";
        }
    }
    public get menu重访调度() {
        switch (this.lang) {
            case "zh_CN": return "重访调度（块级思考曲线/日程）";
            case "zh_CHT": return "重訪調度（塊級思考曲線/日程）";
            case "en_US":
            default: return "block-level think schedule";
        }
    }
    public get menu复访节奏() {
        switch (this.lang) {
            case "zh_CN": return "复访节奏（摘抄文档级滚动复访）";
            case "zh_CHT": return "複訪節奏（摘抄文檔級滾動複訪）";
            case "en_US":
            default: return "digest-level revisit rhythm";
        }
    }

    public get 计划完成() {
        switch (this.lang) {
            case "zh_CN": return "完成";
            case "zh_CHT": return "完成";
            case "en_US":
            default: return "Done";
        }
    }

    public get 计划推迟() {
        switch (this.lang) {
            case "zh_CN": return "推迟";
            case "zh_CHT": return "推遲";
            case "en_US":
            default: return "Later";
        }
    }

    /** 复习计划面板未归书组名（札记匣等无书归属的摘抄） */
    public get 未归书() {
        switch (this.lang) {
            case "zh_CN": return "未归书";
            case "zh_CHT": return "未歸書";
            case "en_US":
            default: return "Unfiled";
        }
    }

    public get 思考() {
        switch (this.lang) {
            case "zh_CN": return "思考";
            case "zh_CHT": return "思考";
            case "en_US":
            default: return "Think";
        }
    }

    public get 背诵() {
        switch (this.lang) {
            case "zh_CN": return "背诵";
            case "zh_CHT": return "背誦";
            case "en_US":
            default: return "Recite";
        }
    }

    public get 单词() {
        switch (this.lang) {
            case "zh_CN": return "单词";
            case "zh_CHT": return "單詞";
            case "en_US":
            default: return "Word";
        }
    }

    public get 仿写() {
        switch (this.lang) {
            case "zh_CN": return "仿写";
            case "zh_CHT": return "仿寫";
            case "en_US":
            default: return "Rewrite";
        }
    }

    public get 多行挑选() {
        switch (this.lang) {
            case "zh_CN": return "多行挑选";
            case "zh_CHT": return "多行挑選";
            case "en_US":
            default: return "Pick lines";
        }
    }

    public get 请先选择要摘抄的块() {
        switch (this.lang) {
            case "zh_CN": return "请先选择要摘抄的块";
            case "zh_CHT": return "請先選擇要摘抄的塊";
            case "en_US":
            default: return "Select blocks to digest first";
        }
    }

    public get 请先选中文本() {
        switch (this.lang) {
            case "zh_CN": return "请先选中文本";
            case "zh_CHT": return "請先選中文本";
            case "en_US":
            default: return "Select text first";
        }
    }

    public get 本书还没有摘抄() {
        switch (this.lang) {
            case "zh_CN": return "本书还没有摘抄";
            case "zh_CHT": return "本書還沒有摘抄";
            case "en_US":
            default: return "No digests for this book yet";
        }
    }

    public get 未找到仿写插件功能() {
        switch (this.lang) {
            case "zh_CN": return "未找到仿写插件功能，请确认 recite 已安装启用";
            case "zh_CHT": return "未找到仿寫插件功能，請確認 recite 已安裝啟用";
            case "en_US":
            default: return "Recite plugin not available";
        }
    }

    public get 渐进学习浮条开关() {
        switch (this.lang) {
            case "zh_CN": return "浮条与悬浮球总开关";
            case "zh_CHT": return "浮條與懸浮球總開關";
            case "en_US":
            default: return "Toggle float bar & ball";
        }
    }

    // v5 □6 状态栏火苗 + 左 Dock 舰队总览（zh+en 一等，缺翻译落英文）
    public get 舰队总览() {
        switch (this.lang) {
            case "zh_CN": return "舰队总览";
            case "zh_CHT": return "艦隊總覽";
            case "en_US":
            default: return "Reading fleet";
        }
    }

    public get 今日阅读() {
        switch (this.lang) {
            case "zh_CN": return "今日阅读";
            case "zh_CHT": return "今日閱讀";
            case "en_US":
            default: return "Today";
        }
    }

    public 火苗提示(read: number, quota: number, todayGap: number, histDebt: number, digestDue = 0) {
        // □4⑤ 来源拆分（治「读 9/3·欠债 2」并存困惑）：今日缺口与历史欠债分开标注，
        // 读满显「已达标」、历史债显「历史欠债 N」——债从哪来一眼可读。
        // 期2 复访通道尾行：非阻塞提示（不占 quota 不进欠债），无到期不占行
        const due = digestDue > 0
            ? (this.lang === "zh_CN" ? `\n今日还有 ${digestDue} 条到期摘抄`
                : this.lang === "zh_CHT" ? `\n今日還有 ${digestDue} 條到期摘抄`
                    : `\n${digestDue} digest(s) due today`)
            : "";
        const seg = (zh: string, cht: string, en: string) => this.lang === "zh_CN" ? zh : this.lang === "zh_CHT" ? cht : en;
        const parts: string[] = [];
        if (todayGap > 0) parts.push(seg(`今日缺 ${todayGap}`, `今日缺 ${todayGap}`, `${todayGap} to go`));
        else if (read >= quota && read > 0) parts.push(seg("已达标", "已達標", "goal met"));
        if (histDebt > 0) parts.push(seg(`历史欠债 ${histDebt}`, `歷史欠債 ${histDebt}`, `${histDebt} owed earlier`));
        const mid = parts.length ? ` · ${parts.join(" · ")}` : "";
        switch (this.lang) {
            case "zh_CN": return `今日已读 ${read}/${quota}${mid}${due}\n点击直达下一片`;
            case "zh_CHT": return `今日已讀 ${read}/${quota}${mid}${due}\n點擊直達下一片`;
            case "en_US":
            default: return `Today ${read}/${quota}${mid}${due}\nClick for next piece`;
        }
    }

    public get 火苗欠债标签() {
        switch (this.lang) {
            case "zh_CN": return "欠";
            case "zh_CHT": return "欠";
            case "en_US":
            default: return "debt";
        }
    }

    // 清零历史欠债（2026-11-23 鸟反馈）：档位一次调高没读完就永久挂债，此前没有出口。
    // 入口=状态栏火苗右键 / 舰队面板欠债胶囊 / 命令面板，三处共用一个确认菜单
    public get 清零历史欠债() {
        switch (this.lang) {
            case "zh_CN": return "清零历史欠债";
            case "zh_CHT": return "清零歷史欠債";
            case "en_US":
            default: return "Clear earlier debt";
        }
    }
    public 清零历史欠债N片(n: number) {
        switch (this.lang) {
            case "zh_CN": return `清零历史欠债（${n} 片）`;
            case "zh_CHT": return `清零歷史欠債（${n} 片）`;
            case "en_US":
            default: return `Clear ${n} owed earlier`;
        }
    }
    public 历史欠债N片点击清零(n: number) {
        switch (this.lang) {
            case "zh_CN": return `历史欠债 ${n} 片，点击清零`;
            case "zh_CHT": return `歷史欠債 ${n} 片，點擊清零`;
            case "en_US":
            default: return `${n} owed earlier, click to clear`;
        }
    }
    public get 右键火苗可清零历史欠债() {
        switch (this.lang) {
            case "zh_CN": return "右键火苗可清零历史欠债";
            case "zh_CHT": return "右鍵火苗可清零歷史欠債";
            case "en_US":
            default: return "Right-click the flame to clear earlier debt";
        }
    }
    public get 历史欠债已清零() {
        switch (this.lang) {
            case "zh_CN": return "历史欠债已清零";
            case "zh_CHT": return "歷史欠債已清零";
            case "en_US":
            default: return "Earlier debt cleared";
        }
    }
    public get 没有历史欠债() {
        switch (this.lang) {
            case "zh_CN": return "没有历史欠债";
            case "zh_CHT": return "沒有歷史欠債";
            case "en_US":
            default: return "No earlier debt";
        }
    }

    // □5 写作小火焰（写作量独立显示+点击直达写作现场）
    public get 写作火苗标签() {
        switch (this.lang) {
            case "zh_CN": return "写";
            case "zh_CHT": return "寫";
            case "en_US":
            default: return "wrote";
        }
    }

    // □9 Dock 档位胶囊行首身份标签（vision P1-2 真修：读/写两行同形防误点错行）
    public get 阅读行标签() {
        switch (this.lang) {
            case "zh_CN": return "读";
            case "zh_CHT": return "讀";
            case "en_US":
            default: return "Read";
        }
    }

    public get 写作行标签() {
        switch (this.lang) {
            case "zh_CN": return "写";
            case "zh_CHT": return "寫";
            case "en_US":
            default: return "Write";
        }
    }

    public get 暂无可用写作书() {
        switch (this.lang) {
            case "zh_CN": return "暂无可用写作书";
            case "zh_CHT": return "暫無可用寫作書";
            case "en_US":
            default: return "No writing book available";
        }
    }

    public get 纯收集书还没有素材() {
        switch (this.lang) {
            case "zh_CN": return "这本书还没有素材——先在原文里摘抄，今日阅读轮到时会逐篇推送";
            case "zh_CHT": return "這本書還沒有素材——先在原文裡摘抄，今日閱讀輪到時會逐篇推送";
            case "en_US":
            default: return "No materials yet — take some excerpts first; daily reading will serve them one by one";
        }
    }

    public get 请稍后再试() {
        switch (this.lang) {
            case "zh_CN": return "出错了，请稍后再试";
            case "zh_CHT": return "出錯了，請稍後再試";
            case "en_US":
            default: return "Something went wrong, try again later";
        }
    }

    public 写作火苗提示(today: number, bookName: string, slotTitle: string | null, materialUnread = 0, goal = 1) {
        switch (this.lang) {
            case "zh_CN": return slotTitle
                ? `今日已写 ${today}/${goal} 片${today >= goal ? " · 已达标" : ""} · 《${bookName}》「${slotTitle}」\n点击回到写作现场`
                : materialUnread > 0
                    ? `今日已写 ${today}/${goal} 片${today >= goal ? " · 已达标" : ""} · 《${bookName}》\n${materialUnread} 篇素材待读\n点击去消化素材`
                    : `今日已写 ${today}/${goal} 片${today >= goal ? " · 已达标" : ""} · 《${bookName}》\n点击查看（素材仍由今日阅读推送）`;
            case "zh_CHT": return slotTitle
                ? `今日已寫 ${today}/${goal} 片${today >= goal ? " · 已達標" : ""} · 《${bookName}》「${slotTitle}」\n點擊回到寫作現場`
                : materialUnread > 0
                    ? `今日已寫 ${today}/${goal} 片${today >= goal ? " · 已達標" : ""} · 《${bookName}》\n${materialUnread} 篇素材待讀\n點擊去消化素材`
                    : `今日已寫 ${today}/${goal} 片${today >= goal ? " · 已達標" : ""} · 《${bookName}》\n點擊查看（素材仍由今日閱讀推送）`;
            case "en_US":
            default: return slotTitle
                ? `Wrote ${today}/${goal} today${today >= goal ? " · goal met" : ""} · ${bookName} "${slotTitle}"\nClick to resume writing`
                : materialUnread > 0
                    ? `Wrote ${today}/${goal} today${today >= goal ? " · goal met" : ""} · ${bookName}\n${materialUnread} material(s) to read\nClick to digest materials`
                    : `Wrote ${today}/${goal} today${today >= goal ? " · goal met" : ""} · ${bookName}\nClick to view (materials still served by daily reading)`;
        }
    }

    public 欠N片(n: number) {
        switch (this.lang) {
            case "zh_CN": return `欠 ${n} 片`;
            case "zh_CHT": return `欠 ${n} 片`;
            case "en_US":
            default: return `${n} owed`;
        }
    }

    public get 每日目标() {
        switch (this.lang) {
            case "zh_CN": return "每日目标片数";
            case "zh_CHT": return "每日目標片數";
            case "en_US":
            default: return "Daily quota";
        }
    }

    public 每日目标N片(n: number) {
        switch (this.lang) {
            case "zh_CN": return `每日目标 ${n} 片`;
            case "zh_CHT": return `每日目標 ${n} 片`;
            case "en_US":
            default: return `Daily quota: ${n}`;
        }
    }

    public get 近14天阅读() {
        switch (this.lang) {
            case "zh_CN": return "近14天阅读";
            case "zh_CHT": return "近14天閱讀";
            case "en_US":
            default: return "Last 14 days";
        }
    }

    public get 开始今日阅读() {
        switch (this.lang) {
            case "zh_CN": return "开始今日阅读";
            case "zh_CHT": return "開始今日閱讀";
            case "en_US":
            default: return "Start today's reading";
        }
    }

    public get 加入第一本书() {
        switch (this.lang) {
            case "zh_CN": return "把当前文档加入渐进阅读";
            case "zh_CHT": return "把當前文檔加入漸進閱讀";
            case "en_US":
            default: return "Add current doc as first book";
        }
    }

    public get 管理书目() {
        switch (this.lang) {
            case "zh_CN": return "管理书目";
            case "zh_CHT": return "管理書目";
            case "en_US":
            default: return "Manage books";
        }
    }

    public get 已读完() {
        switch (this.lang) {
            case "zh_CN": return "已读完";
            case "zh_CHT": return "已讀完";
            case "en_US":
            default: return "Finished";
        }
    }

    public 共N本书(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 本书`;
            case "zh_CHT": return `${n} 本書`;
            case "en_US":
            default: return `${n} ${n === 1 ? "book" : "books"}`;
        }
    }

    public get 书架空空() {
        switch (this.lang) {
            case "zh_CN": return "书架空空，从一本书开始吧";
            case "zh_CHT": return "書架空空，從一本書開始吧";
            case "en_US":
            default: return "Empty shelf — start with a book";
        }
    }

    public get 书架空空说明() {
        switch (this.lang) {
            case "zh_CN": return "把长书切成分片，每日滚筒轮转，读完即删";
            case "zh_CHT": return "把長書切成分片，每日滾筒輪轉，讀完即刪";
            case "en_US":
            default: return "Slice a long book, rotate daily, delete as read";
        }
    }

    public get 加载中() {
        switch (this.lang) {
            case "zh_CN": return "加载中…";
            case "zh_CHT": return "載入中…";
            case "en_US":
            default: return "Loading…";
        }
    }

    public get 搜索书名() {
        switch (this.lang) {
            case "zh_CN": return "搜索书名…";
            case "zh_CHT": return "搜尋書名…";
            case "en_US":
            default: return "Search books…";
        }
    }

    public get 无匹配书目() {
        switch (this.lang) {
            case "zh_CN": return "无匹配书目";
            case "zh_CHT": return "無匹配書目";
            case "en_US":
            default: return "No matching books";
        }
    }

    // ===== 舰队管理 □2：书卡右键菜单+置顶/隐匿（label 自带三档语义短注——Menu item 无 tooltip 字段，
    //  文案风格对齐「路线书归档」说明族：忽略=退出推送/归档=彻底退场/隐匿=照推不显示） =====
    public get 置顶本书() {
        switch (this.lang) {
            case "zh_CN": return "置顶本书";
            case "zh_CHT": return "置頂本書";
            case "en_US":
            default: return "Pin this book";
        }
    }

    public get 取消置顶() {
        switch (this.lang) {
            case "zh_CN": return "取消置顶";
            case "zh_CHT": return "取消置頂";
            case "en_US":
            default: return "Unpin";
        }
    }

    public get 从总览隐匿() {
        switch (this.lang) {
            case "zh_CN": return "从总览隐匿（仍推送）";
            case "zh_CHT": return "從總覽隱匿（仍推送）";
            case "en_US":
            default: return "Hide from fleet (still scheduled)";
        }
    }

    public get 忽略本书菜单() {
        switch (this.lang) {
            case "zh_CN": return "暂停本书（沉底不推送）";
            case "zh_CHT": return "暫停本書（沉底不推送）";
            case "en_US":
            default: return "Pause This Book (parked, no push)";
        }
    }

    public get 归档本书菜单() {
        switch (this.lang) {
            case "zh_CN": return "归档（彻底退场，摘抄留存）";
            case "zh_CHT": return "歸檔（徹底退場，摘抄留存）";
            case "en_US":
            default: return "Archive (done, digests stay)";
        }
    }

    public get 已置顶本书() {
        switch (this.lang) {
            case "zh_CN": return "已置顶本书";
            case "zh_CHT": return "已置頂本書";
            case "en_US":
            default: return "Pinned";
        }
    }

    public get 已取消置顶本书() {
        switch (this.lang) {
            case "zh_CN": return "已取消置顶";
            case "zh_CHT": return "已取消置頂";
            case "en_US":
            default: return "Unpinned";
        }
    }

    public get 已在总览显示() {
        switch (this.lang) {
            case "zh_CN": return "已在总览显示";
            case "zh_CHT": return "已在總覽顯示";
            case "en_US":
            default: return "Shown in fleet again";
        }
    }

    public get 已隐匿此书() {
        switch (this.lang) {
            case "zh_CN": return "已隐匿（总览不显示，仍推送）";
            case "zh_CHT": return "已隱匿（總覽不顯示，仍推送）";
            case "en_US":
            default: return "Hidden (not in fleet, still scheduled)";
        }
    }

    public get 取消隐匿() {
        switch (this.lang) {
            case "zh_CN": return "取消隐匿";
            case "zh_CHT": return "取消隱匿";
            case "en_US":
            default: return "Unhide";
        }
    }

    public get 导流仿写已装() {
        switch (this.lang) {
            case "zh_CN": return "仿写练习（recite）";
            case "zh_CHT": return "仿寫練習（recite）";
            case "en_US":
            default: return "Recite practice";
        }
    }

    public get 导流仿写未装() {
        switch (this.lang) {
            case "zh_CN": return "仿写插件（recite）未安装";
            case "zh_CHT": return "仿寫插件（recite）未安裝";
            case "en_US":
            default: return "Recite plugin not installed";
        }
    }

    // ===== v5 □8 皮肤系统（2026-08-26，QQ 秀三维正交 + 参数微调） =====

    // 皮肤/形态/材质雅名：zh 为键（theme.ts 注册表 zhName），繁化/英译查表兜底原值。
    // 专有雅名不进六语种全翻（i18n 兜底哲学：非英语互混才是 bug，英语兜底可接受）
    private static readonly SKIN_ZH_CHT: Record<string, string> = {
        "青瓷黛蓝": "青瓷黛藍", "琉璃琥珀": "琉璃琥珀", "松烟黛紫": "松煙黛紫",
        "绯樱落霞": "緋櫻落霞", "苍山雾雪": "蒼山霧雪", "墨玉轻雾": "墨玉輕霧",
        "经典泪滴": "經典淚滴", "鹅毛笔羽焰": "鵝毛筆羽焰", "纸灯笼焰": "紙燈籠焰",
        "双芯双焰": "雙芯雙焰", "破浪焰": "破浪焰",
        "素面": "素面", "毛玻璃": "毛玻璃", "宣纸": "宣紙",
    };
    private static readonly SKIN_EN: Record<string, string> = {
        "青瓷黛蓝": "Celadon Azure", "琉璃琥珀": "Glass Amber", "松烟黛紫": "Pine-Smoke Plum",
        "绯樱落霞": "Sakura Sunset", "苍山雾雪": "Misty Mountains", "墨玉轻雾": "Ink Jade Mist",
        "经典泪滴": "Classic Teardrop", "鹅毛笔羽焰": "Quill Plume", "纸灯笼焰": "Paper Lantern",
        "双芯双焰": "Twin Flames", "破浪焰": "Breaking Wave",
        "素面": "Surface", "毛玻璃": "Frosted Glass", "宣纸": "Rice Paper",
    };

    public 皮肤名(zh: string) {
        switch (this.lang) {
            case "zh_CN": return zh;
            case "zh_CHT": return TomatoI18n.SKIN_ZH_CHT[zh] ?? zh;
            default: return TomatoI18n.SKIN_EN[zh] ?? zh;
        }
    }

    public get 皮肤外观() {
        switch (this.lang) {
            case "zh_CN": return "皮肤外观";
            case "zh_CHT": return "皮膚外觀";
            case "en_US":
            default: return "Appearance";
        }
    }

    // □14/□9 终稿口径（2026-08-30）：断句/生词 AI/收集与写作对比进 Pro，不再是「功能全免费」
    // □10 顺手项（vision P2）：「断句」字面可读成断句整体 Pro（与帮助文档 20 节「前两档免费」
    // 张力），收紧为「断句进阶档」
    public get Pro解锁说明() {
        switch (this.lang) {
            case "zh_CN": return "核心阅读流程免费；Pro 一个价解锁皮肤系统（三维混搭、参数微调与未来新皮）、断句进阶档、生词 AI 与收集/写作对比";
            case "zh_CHT": return "核心閱讀流程免費；Pro 一個價解鎖皮膚系統（三維混搭、參數微調與未來新皮）、斷句進階檔、生詞 AI 與收集/寫作對比";
            case "en_US":
            default: return "Core reading flow is free; one Pro purchase unlocks the skin system (3D mix, fine-tuning & future skins), advanced sentence splitting, word AI, and collect/compare tools";
        }
    }

    public get 配色主题() {
        switch (this.lang) {
            case "zh_CN": return "配色主题";
            case "zh_CHT": return "配色主題";
            case "en_US":
            default: return "Color theme";
        }
    }

    public get 火苗形态() {
        switch (this.lang) {
            case "zh_CN": return "火苗形态";
            case "zh_CHT": return "火苗形態";
            case "en_US":
            default: return "Flame shape";
        }
    }

    public get 容器材质() {
        switch (this.lang) {
            case "zh_CN": return "容器材质";
            case "zh_CHT": return "容器材質";
            case "en_US":
            default: return "Panel material";
        }
    }

    public get 参数微调() {
        switch (this.lang) {
            case "zh_CN": return "参数微调（基于选中配色）";
            case "zh_CHT": return "參數微調（基於選中配色）";
            case "en_US":
            default: return "Fine-tune (on selected theme)";
        }
    }

    public get 色相() {
        switch (this.lang) {
            case "zh_CN": return "色相";
            case "zh_CHT": return "色相";
            case "en_US":
            default: return "Hue";
        }
    }

    public get 亮度() {
        switch (this.lang) {
            case "zh_CN": return "亮度";
            case "zh_CHT": return "亮度";
            case "en_US":
            default: return "Brightness";
        }
    }

    // ===== 渐进 □2 设置选择化：新页签下拉选项 + 笔记本选择器（存量值 0-6 原样兼容） =====
    public get 打开方式不打开() {
        switch (this.lang) {
            case "zh_CN": return "不打开";
            case "zh_CHT": return "不開啟";
            case "en_US":
            default: return "Do not open";
        }
    }
    public get 打开方式前台页签() {
        switch (this.lang) {
            case "zh_CN": return "前台页签";
            case "zh_CHT": return "前台頁籤";
            case "en_US":
            default: return "Foreground tab";
        }
    }
    public get 打开方式后台页签() {
        switch (this.lang) {
            case "zh_CN": return "后台页签";
            case "zh_CHT": return "後台頁籤";
            case "en_US":
            default: return "Background tab";
        }
    }
    public get 打开方式右侧分屏() {
        switch (this.lang) {
            case "zh_CN": return "右侧分屏";
            case "zh_CHT": return "右側分割";
            case "en_US":
            default: return "Split right";
        }
    }
    public get 打开方式底部分屏() {
        switch (this.lang) {
            case "zh_CN": return "底部分屏";
            case "zh_CHT": return "底部分割";
            case "en_US":
            default: return "Split bottom";
        }
    }
    public get 打开方式独立窗口() {
        switch (this.lang) {
            case "zh_CN": return "独立窗口";
            case "zh_CHT": return "獨立視窗";
            case "en_US":
            default: return "Separate window";
        }
    }
    public get 打开方式瞄一眼自动返回() {
        switch (this.lang) {
            case "zh_CN": return "瞄一眼（1.5 秒后自动返回原文）";
            case "zh_CHT": return "瞄一眼（1.5 秒後自動返回原文）";
            case "en_US":
            default: return "Peek (auto-return in 1.5s)";
        }
    }
    public get 未设置跟随当前文档() {
        switch (this.lang) {
            case "zh_CN": return "未设置（跟随当前文档）";
            case "zh_CHT": return "未設定（跟隨當前文檔）";
            case "en_US":
            default: return "Not set (follow current document)";
        }
    }
    public get 已失效请重新选择() {
        switch (this.lang) {
            case "zh_CN": return "已失效（请重新选择）";
            case "zh_CHT": return "已失效（請重新選擇）";
            case "en_US":
            default: return "invalid — re-pick";
        }
    }

    public get 自定义名称() {
        switch (this.lang) {
            case "zh_CN": return "自定义名称（显示在主题卡上）";
            case "zh_CHT": return "自定義名稱（顯示在主題卡上）";
            case "en_US":
            default: return "Custom name (shown on theme card)";
        }
    }

    public get 重置微调() {
        switch (this.lang) {
            case "zh_CN": return "重置";
            case "zh_CHT": return "重置";
            case "en_US":
            default: return "Reset";
        }
    }

    public get 皮肤Pro提示() {
        switch (this.lang) {
            case "zh_CN": return "Pro 皮肤需激活解锁（功能不受影响）";
            case "zh_CHT": return "Pro 皮膚需啟用解鎖（功能不受影響）";
            case "en_US":
            default: return "Pro skin requires activation (features unaffected)";
        }
    }

    public get 微调Pro提示() {
        switch (this.lang) {
            case "zh_CN": return "参数微调是 Pro 功能";
            case "zh_CHT": return "參數微調是 Pro 功能";
            case "en_US":
            default: return "Fine-tuning is a Pro feature";
        }
    }

    // ===== □14 收费门恢复（2026-08-30）：断句整体 Pro + 生词 AI（收录免费，AI 拦+引导） =====
    public get 断句Pro提示() {
        switch (this.lang) {
            case "zh_CN": return "断句是 Pro 功能（段落/任务/列表三档），不断句免费；激活后可用";
            case "zh_CHT": return "斷句是 Pro 功能（段落/任務/列表三檔），不斷句免費；啟用後可用";
            case "es_ES": return "La segmentación de frases es una función Pro (párrafo/tarea/lista); sin segmentación es gratis; disponible tras activar";
            case "fr_FR": return "La découpe en phrases est une fonction Pro (paragraphe/tâche/liste) ; sans découpe c'est gratuit ; disponible après activation";
            case "ja_JP": return "文分割は Pro 機能です（段落/タスク/リスト）。分割なしは無料、有効化後に利用できます";
            case "en_US":
            default: return "Sentence splitting is a Pro feature (paragraph/task/list); no-split stays free; unlock by activating";
        }
    }

    public get 生词AIPro提示() {
        switch (this.lang) {
            case "zh_CN": return "生词 AI 翻译/造句是 Pro 功能，生词收录免费";
            case "zh_CHT": return "生詞 AI 翻譯/造句是 Pro 功能，生詞收錄免費";
            case "es_ES": return "La traducción/ejemplos con IA de palabras es Pro; recopilar palabras es gratis";
            case "fr_FR": return "La traduction/exemples IA des mots est Pro ; collecter des mots est gratuit";
            case "ja_JP": return "単語の AI 翻訳・例文は Pro 機能です。単語の収録は無料";
            case "en_US":
            default: return "Word AI translation/examples is a Pro feature; collecting words is free";
        }
    }

    // ===== 就地断句（2026-09-09 立项）：任意文档选中段落块原位拆句（Pro），浮条子排钮 =====
    public get 就地断句() {
        switch (this.lang) {
            case "zh_CN": return "就地断句";
            case "zh_CHT": return "就地斷句";
            case "es_ES": return "Dividir en frases";
            case "fr_FR": return "Scinder en phrases";
            case "ja_JP": return "その場で文分割";
            case "en_US":
            default: return "Split in place";
        }
    }

    public get tip就地断句() {
        switch (this.lang) {
            case "zh_CN": return "把选中（或光标）的段落块按句原地拆开，直接修改当前文档";
            case "zh_CHT": return "把選中（或游標）的段落塊按句原地拆開，直接修改當前文檔";
            case "es_ES": return "Divide el párrafo seleccionado (o con cursor) en frases en el sitio, editando el documento actual";
            case "fr_FR": return "Scinde le paragraphe sélectionné (ou sous curseur) en phrases sur place, en modifiant le document actuel";
            case "ja_JP": return "選択（またはカーソル位置）の段落ブロックをその場で文に分割し、現在のドキュメントを直接編集します";
            case "en_US":
            default: return "Split the selected (or cursor) paragraph block into sentences in place, editing the current document";
        }
    }

    public get 请先选择要断句的块() {
        switch (this.lang) {
            case "zh_CN": return "请先选择要断句的块";
            case "zh_CHT": return "請先選擇要斷句的塊";
            case "es_ES": return "Selecciona primero el bloque a dividir";
            case "fr_FR": return "Sélectionnez d'abord le bloc à scinder";
            case "ja_JP": return "まず分割するブロックを選択してください";
            case "en_US":
            default: return "Select a block to split first";
        }
    }

    public get 没有可断句的内容() {
        switch (this.lang) {
            case "zh_CN": return "没有可断句的内容（只拆段落块，且需多于一句）";
            case "zh_CHT": return "沒有可斷句的內容（只拆段落塊，且需多於一句）";
            case "es_ES": return "Nada que dividir (solo bloques de párrafo con más de una frase)";
            case "fr_FR": return "Rien à scinder (seulement les blocs de paragraphe de plus d'une phrase)";
            case "ja_JP": return "分割できる内容がありません（段落ブロックのみ、複数文必要）";
            case "en_US":
            default: return "Nothing to split (paragraph blocks with more than one sentence only)";
        }
    }

    public 断句完成N块M句(n: number, m: number) {
        switch (this.lang) {
            case "zh_CN": return `已断句：${n} 块拆成 ${m} 句`;
            case "zh_CHT": return `已斷句：${n} 塊拆成 ${m} 句`;
            case "es_ES": return `Dividido: ${n} bloques en ${m} frases`;
            case "fr_FR": return `Scindé : ${n} blocs en ${m} phrases`;
            case "ja_JP": return `分割済み：${n} ブロックを ${m} 文に`;
            case "en_US":
            default: return `Split: ${n} block(s) into ${m} sentence(s)`;
        }
    }

    // ===== 就地断句命令通道态位守卫（0914 □4，⌥= 快捷键）：书/分片文档引导拒绝 =====
    public get 原书不能就地断句() {
        switch (this.lang) {
            case "zh_CN": return "原书不做就地断句：改原书会让渐进的分片找不到块；可先摘抄，在摘抄文档上断句";
            case "zh_CHT": return "原書不做就地斷句：改原書會讓漸進的分片找不到塊；可先摘抄，在摘抄文檔上斷句";
            case "es_ES": return "No se divide en el libro original: editarlo rompería el rastreo de fragmentos; primero recopila y divide en el documento recopilado";
            case "fr_FR": return "Pas de scission sur le livre source : le modifier rendrait les fragments introuvables ; recopiez d'abord, puis scindez la copie";
            case "ja_JP": return "原書ではその場分割しません：原書を編集するとフラグメント追跡が壊れます。先に抜き書きし、その文書で分割してください";
            case "en_US":
            default: return "No in-place split on source books: edits would break piece tracking; digest first, then split the copy";
        }
    }

    public get 分片请用重插断句() {
        switch (this.lang) {
            case "zh_CN": return "分片上调整断句请用浮窗「重插」（重插菜单里可选断句档）";
            case "zh_CHT": return "分片上調整斷句請用浮窗「重插」（重插菜單裡可選斷句檔）";
            case "es_ES": return "En fragmentos, ajusta la segmentación con «Reinsertar» de la barra flotante (allí eliges el modo)";
            case "fr_FR": return "Sur les fragments, ajustez la découpe via « Réinsérer » de la barre flottante (choix du mode dans son menu)";
            case "ja_JP": return "フラグメントでの分割調整はフロートバーの「再挿入」を使ってください（メニューで分割モードを選択できます）";
            case "en_US":
            default: return "On pieces, adjust splitting via the float bar's Reinsert (split mode selectable in its menu)";
        }
    }

    // 写作槽（writingSlot）≠阅读分片：重插对写作槽被拦（删除类操作），指路重插=死路——
    // 槽文案只说在哪可用，不指入口（review P1-1）
    public get 写作槽不能就地断句() {
        switch (this.lang) {
            case "zh_CN": return "写作槽不支持就地断句；在普通文档或摘抄文档上可用";
            case "zh_CHT": return "寫作槽不支持就地斷句；在普通文檔或摘抄文檔上可用";
            case "es_ES": return "Las ranuras de escritura no admiten la división in situ; disponible en documentos normales o recopilados";
            case "fr_FR": return "Pas de scission in situ sur les emplacements d'écriture ; disponible sur les documents ordinaires ou recopiés";
            case "ja_JP": return "執筆スロットではその場分割はできません。通常の文書や抜き書き文書で利用できます";
            case "en_US":
            default: return "Writing slots don't support in-place splitting; available on ordinary or digest documents";
        }
    }

    // ===== □30 未激活态门禁可视化（2026-08-30）：浮条 Pro 钮 tooltip 尾注 + 点击引导 toast 共用 =====
    public get Pro功能尾注() {
        switch (this.lang) {
            case "zh_CN": return "Pro 功能，激活后可用";
            case "zh_CHT": return "Pro 功能，啟用後可用";
            case "es_ES": return "Función Pro, disponible tras activar";
            case "fr_FR": return "Fonction Pro, disponible après activation";
            case "ja_JP": return "Pro 機能です。有効化後に利用できます";
            case "en_US":
            default: return "Pro feature, unlock by activating";
        }
    }

    // ===== □19 生词 AI 入口接回（2026-08-30）：子排 wordai 钮名+用法句，门禁文案复用「生词AIPro提示」 =====
    public get 生词AI() {
        switch (this.lang) {
            case "zh_CN": return "生词AI";
            case "zh_CHT": return "生詞AI";
            case "es_ES": return "Palabra IA";
            case "fr_FR": return "Mot IA";
            case "ja_JP": return "単語AI";
            case "en_US":
            default: return "Word AI";
        }
    }

    public get tip生词AI() {
        switch (this.lang) {
            case "zh_CN": return "收录生词，并用思源 AI 翻译造句（AI 解释为 Pro，未激活仅收录）";
            case "zh_CHT": return "收錄生詞，並用思源 AI 翻譯造句（AI 解釋為 Pro，未激活僅收錄）";
            case "es_ES": return "Recopila la palabra y deja que la IA traduzca y cree frases (la IA es Pro; recopilar es gratis)";
            case "fr_FR": return "Collecte le mot et laisse l'IA traduire et créer des phrases (l'IA est Pro ; collecter est gratuit)";
            case "ja_JP": return "単語を収録し、SiYuan AI で翻訳・例文を作成（AI は Pro、収録は無料）";
            case "en_US":
            default: return "Collect the word, then SiYuan AI translates and makes sentences (AI part is Pro; collecting stays free)";
        }
    }

    // ===== 加书弹窗视觉翻新（渐进 □10，2026-08-30）新增键，方案=docs/prog-config-ui-revamp.md =====
    public get 文档统计() {
        switch (this.lang) {
            case "zh_CN": return "文档统计";
            case "zh_CHT": return "文檔統計";
            case "es_ES": return "Estadísticas del documento";
            case "fr_FR": return "Statistiques du document";
            case "ja_JP": return "文書の統計";
            case "en_US":
            default: return "Document stats";
        }
    }
    public get 切分设置() {
        switch (this.lang) {
            case "zh_CN": return "切分设置";
            case "zh_CHT": return "切分設置";
            case "es_ES": return "Ajustes de división";
            case "fr_FR": return "Réglages de découpage";
            case "ja_JP": return "分割設定";
            case "en_US":
            default: return "Split settings";
        }
    }
    public get 分片选项() {
        switch (this.lang) {
            case "zh_CN": return "分片选项";
            case "zh_CHT": return "分片選項";
            case "es_ES": return "Opciones de fragmentos";
            case "fr_FR": return "Options des fragments";
            case "ja_JP": return "断片オプション";
            case "en_US":
            default: return "Fragment options";
        }
    }
    public get 标题级别() {
        switch (this.lang) {
            case "zh_CN": return "标题级别";
            case "zh_CHT": return "標題級別";
            case "es_ES": return "Niveles de título";
            case "fr_FR": return "Niveaux de titres";
            case "ja_JP": return "見出しレベル";
            case "en_US":
            default: return "Heading levels";
        }
    }
    public get 每片字数() {
        switch (this.lang) {
            case "zh_CN": return "每片字数";
            case "zh_CHT": return "每片字數";
            case "es_ES": return "Palabras por fragmento";
            case "fr_FR": return "Mots par fragment";
            case "ja_JP": return "断片あたりの文字数";
            case "en_US":
            default: return "Words per piece";
        }
    }
    public get 为0时不拆分() {
        switch (this.lang) {
            case "zh_CN": return "为 0 时不拆分";
            case "zh_CHT": return "為 0 時不拆分";
            case "es_ES": return "0 significa no dividir por longitud";
            case "fr_FR": return "0 = pas de division par longueur";
            case "ja_JP": return "0 は長さで分割しない";
            case "en_US":
            default: return "0 = no split by length";
        }
    }
    public get 断句方式() {
        switch (this.lang) {
            case "zh_CN": return "断句方式";
            case "zh_CHT": return "斷句方式";
            case "es_ES": return "División de oraciones";
            case "fr_FR": return "Découpage des phrases";
            case "ja_JP": return "文の区切り方";
            case "en_US":
            default: return "Sentence splitting";
        }
    }
    public get 平均每标题块数() {
        switch (this.lang) {
            case "zh_CN": return "平均每标题块数";
            case "zh_CHT": return "平均每標題塊數";
            case "es_ES": return "Bloques por título";
            case "fr_FR": return "Blocs par titre";
            case "ja_JP": return "見出しあたりのブロック数";
            case "en_US":
            default: return "Blocks per heading";
        }
    }
    public get 平均每块字数() {
        switch (this.lang) {
            case "zh_CN": return "平均每块字数";
            case "zh_CHT": return "平均每塊字數";
            case "es_ES": return "Palabras por bloque";
            case "fr_FR": return "Mots par bloc";
            case "ja_JP": return "ブロックあたりの文字数";
            case "en_US":
            default: return "Words per block";
        }
    }
    public get 平均每块文本长度() {
        switch (this.lang) {
            case "zh_CN": return "平均每块文本长度";
            case "zh_CHT": return "平均每塊文本長度";
            case "es_ES": return "Longitud de texto por bloque";
            case "fr_FR": return "Longueur de texte par bloc";
            case "ja_JP": return "ブロックあたりのテキスト長";
            case "en_US":
            default: return "Text length per block";
        }
    }

    // ---- □4 统计步骤增强（2026-08-30）：即时预览三数/超标 legend/滑块/chips（方案=docs/prog-addbook-split-preview.md §8.3） ----
    public get 片长分布() {
        switch (this.lang) {
            case "zh_CN": return "片长分布";
            case "zh_CHT": return "片長分布";
            case "es_ES": return "Distribución de la longitud de los fragmentos";
            case "fr_FR": return "Distribution de la longueur des fragments";
            case "ja_JP": return "断片の文字数分布";
            case "en_US":
            default: return "Piece length distribution";
        }
    }
    public get 最短() {
        switch (this.lang) {
            case "zh_CN": return "最短";
            case "zh_CHT": return "最短";
            case "es_ES": return "Mínimo";
            case "fr_FR": return "Min";
            case "ja_JP": return "最短";
            case "en_US":
            default: return "Min";
        }
    }
    public get 中位() {
        switch (this.lang) {
            case "zh_CN": return "中位";
            case "zh_CHT": return "中位";
            case "es_ES": return "Mediana";
            case "fr_FR": return "Médiane";
            case "ja_JP": return "中央値";
            case "en_US":
            default: return "Median";
        }
    }
    public get 最长() {
        switch (this.lang) {
            case "zh_CN": return "最长";
            case "zh_CHT": return "最長";
            case "es_ES": return "Máximo";
            case "fr_FR": return "Max";
            case "ja_JP": return "最長";
            case "en_US":
            default: return "Max";
        }
    }
    public get 超长分片() {
        switch (this.lang) {
            case "zh_CN": return "超长分片";
            case "zh_CHT": return "超長分片";
            case "es_ES": return "Fragmentos demasiado largos";
            case "fr_FR": return "Fragments trop longs";
            case "ja_JP": return "過大な断片";
            case "en_US":
            default: return "Oversized pieces";
        }
    }
    public get 不限() {
        switch (this.lang) {
            case "zh_CN": return "不限";
            case "zh_CHT": return "不限";
            case "es_ES": return "Sin límite";
            case "fr_FR": return "Sans limite";
            case "ja_JP": return "無制限";
            case "en_US":
            default: return "Unlimited";
        }
    }
    public get 粗体() {
        switch (this.lang) {
            case "zh_CN": return "粗体";
            case "zh_CHT": return "粗體";
            case "es_ES": return "Negrita";
            case "fr_FR": return "Gras";
            case "ja_JP": return "太字";
            case "en_US":
            default: return "Bold";
        }
    }
    public get 点选参与切分的级别() {
        switch (this.lang) {
            case "zh_CN": return "点选参与切分的级别";
            case "zh_CHT": return "點選參與切分的級別";
            case "es_ES": return "Pulsa los niveles que participan en la división";
            case "fr_FR": return "Cliquez les niveaux à inclure dans le découpage";
            case "ja_JP": return "分割に含める見出しレベルを選択";
            case "en_US":
            default: return "Tap levels to include in splitting";
        }
    }
    public get 超出字数强制切段() {
        switch (this.lang) {
            case "zh_CN": return "超出字数强制切段";
            case "zh_CHT": return "超出字數強制切段";
            case "es_ES": return "Los fragmentos que superan el límite se dividen automáticamente";
            case "fr_FR": return "Les fragments au-dessus de la limite sont coupés automatiquement";
            case "ja_JP": return "上限を超えると自動的に分割されます";
            case "en_US":
            default: return "Pieces over the limit are force-split";
        }
    }

    // ===== 加书切分引导文案（2026-08-30 □1：级=边界、字数=兜底的分工表达，纯文案方案） =====

    public get 切分总纲() {
        switch (this.lang) {
            case "zh_CN": return "标题级决定在哪切，每片字数决定切多碎";
            case "zh_CHT": return "標題級決定在哪切，每片字數決定切多碎";
            case "es_ES": return "Los niveles de título deciden dónde cortar; el tamaño del fragmento decide qué tan fino";
            case "fr_FR": return "Les niveaux de titres décident où couper ; la taille du fragment décide la finesse";
            case "ja_JP": return "見出しレベルは「どこで切るか」を、1 片の文字数は「どれだけ細かく切るか」を決めます";
            case "en_US":
            default: return "Heading levels decide where to cut; piece size decides how fine";
        }
    }
    public get 切分级别提示() {
        switch (this.lang) {
            case "zh_CN": return "勾选作为切分边界的标题级，×N 为该级标题总数";
            case "zh_CHT": return "勾選作為切分邊界的標題級，×N 為該級標題總數";
            case "es_ES": return "Marca los niveles de título como fronteras de división; ×N = número total de títulos de ese nivel";
            case "fr_FR": return "Cochez les niveaux de titres comme frontières de découpage ; ×N = nombre total de titres de ce niveau";
            case "ja_JP": return "分割境界にする見出しレベルを選択。×N はそのレベルの見出しの総数です";
            case "en_US":
            default: return "Check heading levels as split boundaries; ×N = total headings of that level";
        }
    }
    public get 切分不限提示() {
        switch (this.lang) {
            case "zh_CN": return "仅按所选标题级切分，未选则整书一片";
            case "zh_CHT": return "僅按所選標題級切分，未選則整書一片";
            case "es_ES": return "Divide solo por los niveles de título seleccionados; sin selección, todo el libro es un fragmento";
            case "fr_FR": return "Découpe uniquement aux niveaux de titres choisis ; sans sélection, tout le livre forme un seul fragment";
            case "ja_JP": return "選択した見出しレベルのみで分割。未選択なら本全体を 1 断片にします";
            case "en_US":
            default: return "Split only at the selected heading levels; with none selected, the whole book is one piece";
        }
    }
    public get 切分字数提示() {
        switch (this.lang) {
            case "zh_CN": return "标题级分组，组内达到每片字数即切";
            case "zh_CHT": return "標題級分組，組內達到每片字數即切";
            case "es_ES": return "Agrupa por niveles de título; corta dentro del grupo al alcanzar el tamaño del fragmento";
            case "fr_FR": return "Groupe par niveaux de titres ; coupe dans le groupe quand la taille du fragment est atteinte";
            case "ja_JP": return "見出しレベルで区切り、各グループ内で上限文字数に達すると更に分割します";
            case "en_US":
            default: return "Group by heading levels; cut within each group once the piece size is reached";
        }
    }
    public get 勾选后以此为切分边界() {
        switch (this.lang) {
            case "zh_CN": return "勾选后以此为切分边界";
            case "zh_CHT": return "勾選後以此為切分邊界";
            case "es_ES": return "Marca para usar esto como frontera de división";
            case "fr_FR": return "Cochez pour utiliser ceci comme frontière de découpage";
            case "ja_JP": return "選択するとここを分割境界にします";
            case "en_US":
            default: return "Check to use this as a split boundary";
        }
    }

    // ===== v5 □9 收尾 i18n（2026-08-27，Dock 档位胶囊 + 数据管理区 + 书卡未分片） =====

    public 档位标签(q: number, max = 5) {
        switch (this.lang) {
            case "zh_CN": return q <= 1 ? "轻" : q >= max ? "冲" : "常";
            case "zh_CHT": return q <= 1 ? "輕" : q >= max ? "衝" : "常";
            case "en_US":
            default: return q <= 1 ? "Light" : q >= max ? "Burst" : "Steady";
        }
    }

    public get 未分片() {
        switch (this.lang) {
            case "zh_CN": return "未分片";
            case "zh_CHT": return "未分片";
            case "en_US":
            default: return "No pieces";
        }
    }

    public get 数据管理() {
        switch (this.lang) {
            case "zh_CN": return "数据管理";
            case "zh_CHT": return "數據管理";
            case "en_US":
            default: return "Data management";
        }
    }

    public get 归拢摘抄() {
        switch (this.lang) {
            case "zh_CN": return "归拢摘抄";
            case "zh_CHT": return "歸攏摘抄";
            case "en_US":
            default: return "Consolidate excerpts";
        }
    }

    public get progData未创建说明() {
        switch (this.lang) {
            case "zh_CN": return "未创建（首次产生摘抄时自动创建）";
            case "zh_CHT": return "未創建（首次產生摘抄時自動創建）";
            case "en_US":
            default: return "Not created yet (auto-created on first excerpt)";
        }
    }

    public get progData已创建索引中() {
        switch (this.lang) {
            case "zh_CN": return "已创建（位置索引建立中）";
            case "zh_CHT": return "已創建（位置索引建立中）";
            case "en_US":
            default: return "Created (index pending)";
        }
    }

    public get 归拢中() {
        switch (this.lang) {
            case "zh_CN": return "归拢中…";
            case "zh_CHT": return "歸攏中…";
            case "en_US":
            default: return "Consolidating…";
        }
    }

    public get 找不到可用笔记本() {
        switch (this.lang) {
            case "zh_CN": return "找不到可用笔记本";
            case "zh_CHT": return "找不到可用筆記本";
            case "en_US":
            default: return "No available notebook";
        }
    }

    public 归拢结果(moved: number, failed: number, cleaned: number, skipped: number) {
        switch (this.lang) {
            case "zh_CN":
            case "zh_CHT":
                return `归拢 ${moved} 个摘抄夹` +
                    (failed ? `（失败 ${failed}）` : "") +
                    `，清理空分片夹 ${cleaned} 个` +
                    (skipped ? `，日记摘抄 ${skipped} 篇未动` : "");
            case "en_US":
            default:
                return `Consolidated ${moved} excerpt folders` +
                    (failed ? ` (${failed} failed)` : "") +
                    `, cleaned ${cleaned} empty piece dirs` +
                    (skipped ? `, ${skipped} diary excerpts untouched` : "");
        }
    }

    // ===== need-0924-02 归拢后悔药：反向「放回源文档下」+ 落点联动搬迁确认 =====
    public get 放回源文档下() {
        switch (this.lang) {
            case "zh_CN": return "放回源文档下";
            case "zh_CHT": return "放回源文檔下";
            case "en_US":
            default: return "Restore to sources";
        }
    }
    public get 放回中() {
        switch (this.lang) {
            case "zh_CN": return "放回中…";
            case "zh_CHT": return "放回中…";
            case "en_US":
            default: return "Restoring…";
        }
    }
    public 放回结果(moved: number, names: string[]) {
        switch (this.lang) {
            case "zh_CN":
            case "zh_CHT":
                return `放回 ${moved} 个摘抄夹` +
                    (names.length ? `，未动 ${names.length} 个（无锚定或来源已删）：${names.join("、")}` : "");
            case "en_US":
            default:
                return `Restored ${moved} excerpt folders` +
                    (names.length ? `, ${names.length} untouched (no anchor or source gone): ${names.join(", ")}` : "");
        }
    }
    public get tip设置放回() {
        switch (this.lang) {
            case "zh_CN": return "把摘抄总夹里的摘抄夹按锚定的来源搬回各书/源文档正下方（与「归拢摘抄」反向）；无锚定或来源已删的夹不动";
            case "zh_CHT": return "把摘抄總夾裡的摘抄夾按錨定的來源搬回各書/源文檔正下方（與「歸攏摘抄」反向）；無錨定或來源已刪的夾不動";
            case "en_US":
            default: return "Move excerpt folders in the digest hub back under their anchored source books/docs (reverse of Consolidate); folders without an anchor or with a deleted source stay";
        }
    }
    public get 落点搬总夹确认() {
        switch (this.lang) {
            case "zh_CN": return "摘抄落点已改为集中归档。要把现有的摘抄夹一起搬进摘抄总夹吗？（不搬也可以，落点只管新摘抄的保存位置）";
            case "zh_CHT": return "摘抄落點已改為集中歸檔。要把現有的摘抄夾一起搬進摘抄總夾嗎？（不搬也可以，落點只管新摘抄的保存位置）";
            case "en_US":
            default: return "Digest landing changed to centralized. Move existing excerpt folders into the digest hub too? (Skipping is fine — landing only affects new excerpts)";
        }
    }
    public get 落点放回确认() {
        switch (this.lang) {
            case "zh_CN": return "摘抄落点已改为源文档下方。要把摘抄总夹里现有的摘抄夹一起放回各来源书/文档正下方吗？（不搬也可以，落点只管新摘抄的保存位置）";
            case "zh_CHT": return "摘抄落點已改為源文檔下方。要把摘抄總夾裡現有的摘抄夾一起放回各來源書/文檔正下方嗎？（不搬也可以，落點只管新摘抄的保存位置）";
            case "en_US":
            default: return "Digest landing changed to under source doc. Restore existing excerpt folders from the digest hub back under their sources too? (Skipping is fine — landing only affects new excerpts)";
        }
    }

    // ===== 书籍状态判定链（2026-08-28，死书/闭笔记本兜底 + 管理页重设计） =====

    public 本书还未分片(name: string) {
        switch (this.lang) {
            case "zh_CN": return `《${name}》还未分片`;
            case "zh_CHT": return `《${name}》還未分片`;
            case "en_US":
            default: return `"${name}" has no pieces yet`;
        }
    }

    public 本书还未分片立即重新分片吗(name: string) {
        switch (this.lang) {
            case "zh_CN": return `《${name}》还未分片，立即重新分片吗？`;
            case "zh_CHT": return `《${name}》還未分片，立即重新分片嗎？`;
            case "en_US":
            default: return `"${name}" has no pieces yet. Re-split now?`;
        }
    }

    public 书在已关闭的笔记本中(name: string) {
        switch (this.lang) {
            case "zh_CN": return `《${name}》在已关闭的笔记本中，打开笔记本后可继续阅读`;
            case "zh_CHT": return `《${name}》在已關閉的筆記本中，打開筆記本後可繼續閱讀`;
            case "en_US":
            default: return `"${name}" is in a closed notebook; reopen it to continue reading`;
        }
    }

    public 书原文档已不存在(name: string, fsUnavailable: boolean) {
        switch (this.lang) {
            case "zh_CN": return fsUnavailable
                ? `《${name}》的原文档找不到（也可能在已关闭的笔记本中）`
                : `《${name}》的原文档已不存在`;
            case "zh_CHT": return fsUnavailable
                ? `《${name}》的原文檔找不到（也可能在已關閉的筆記本中）`
                : `《${name}》的原文檔已不存在`;
            case "en_US":
            default: return fsUnavailable
                ? `"${name}" not found (it may be in a closed notebook)`
                : `"${name}" no longer exists`;
        }
    }

    public 清理该书渐进记录确认(name: string) {
        switch (this.lang) {
            case "zh_CN": return `清理《${name}》的渐进阅读记录？\n只删除记录与分片索引，不影响摘抄、心得、单词等沉淀物，也不删除任何文档。`;
            case "zh_CHT": return `清理《${name}》的漸進閱讀記錄？\n只刪除記錄與分片索引，不影響摘抄、心得、單詞等沉澱物，也不刪除任何文檔。`;
            case "en_US":
            default: return `Remove progressive-reading records of "${name}"?\nOnly the record and piece index are removed; excerpts, notes and vocabulary are untouched, and no document is deleted.`;
        }
    }

    public get 已清理该书记录() {
        switch (this.lang) {
            case "zh_CN": return "已清理该书记录";
            case "zh_CHT": return "已清理該書記錄";
            case "en_US":
            default: return "Records removed";
        }
    }

    public get 笔记本已关闭() {
        switch (this.lang) {
            case "zh_CN": return "笔记本已关闭";
            case "zh_CHT": return "筆記本已關閉";
            case "en_US":
            default: return "Notebook closed";
        }
    }

    public get 打开笔记本后自动恢复阅读() {
        switch (this.lang) {
            case "zh_CN": return "打开笔记本后自动恢复阅读";
            case "zh_CHT": return "打開筆記本後自動恢復閱讀";
            case "en_US":
            default: return "Reading resumes once the notebook is reopened";
        }
    }

    public get 疑似失效() {
        switch (this.lang) {
            case "zh_CN": return "疑似失效";
            case "zh_CHT": return "疑似失效";
            case "en_US":
            default: return "Missing";
        }
    }

    public get 文档已不存在可能已删除或移动() {
        switch (this.lang) {
            case "zh_CN": return "文档已不存在（可能已删除或移动）";
            case "zh_CHT": return "文檔已不存在（可能已刪除或移動）";
            case "en_US":
            default: return "Document not found (deleted or moved)";
        }
    }

    public get 清理记录() {
        switch (this.lang) {
            case "zh_CN": return "清理记录";
            case "zh_CHT": return "清理記錄";
            case "en_US":
            default: return "Remove records";
        }
    }

    public get 分片设置() {
        switch (this.lang) {
            case "zh_CN": return "分片设置";
            case "zh_CHT": return "分片設置";
            case "en_US":
            default: return "Piece settings";
        }
    }

    public get 未分片请先分片后再阅读() {
        switch (this.lang) {
            case "zh_CN": return "未分片——请先分片后再阅读";
            case "zh_CHT": return "未分片——請先分片後再閱讀";
            case "en_US":
            default: return "No pieces yet — split before reading";
        }
    }

    // □11 三行制 tooltip 用法句（docs/prog-floatbar-ux-redesign.md □11.3 清单 2026-08-29，vision-glm 产出）：
    // 42 个 tip 前缀 getter 只供 tooltip 第二行；按钮名复用 □10 短标签与既有长文案 getter。三语种，default 落 en。
    public get tip摘抄() {
        switch (this.lang) {
            case "zh_CN": return "展开子排选去向：摘选中块，或光标所在块";
            case "zh_CHT": return "展開子排選去向：摘選中塊，或游標所在塊";
            case "en_US":
            default: return "Open the destination row: digests selected blocks, or the cursor block";
        }
    }

    public get tip本书附属卡() {
        switch (this.lang) {
            case "zh_CN": return "打开本书摘抄闪卡复习（卡来自 ✂ 摘抄，非分片），胶囊为今日到期数";
            case "zh_CHT": return "打開本書摘抄閃卡複習（卡來自 ✂ 摘抄，非分片），膠囊為今日到期數";
            case "en_US":
            default: return "Review this book's digest flashcards (from ✂ digests, not fragments); badge counts those due today";
        }
    }

    public get tip换书() {
        switch (this.lang) {
            case "zh_CN": return "这本先放着：滚筒轮转，打开下一本书";
            case "zh_CHT": return "這本先放著：滾筒輪轉，打開下一本書";
            case "en_US":
            default: return "Set this book aside; rotation moves on and opens the next";
        }
    }

    public get tip下片删() {
        switch (this.lang) {
            // floatbar □3 tip 矩阵：读片五变体统一「删不删→去哪」同构句式（对照组：
            // 不删=下一个分片/关闭分片，删=本键/删片回上/删片退出）
            case "zh_CN": return "删本片，打开下一片";
            case "zh_CHT": return "刪本片，打開下一片";
            case "en_US":
            default: return "Delete this piece, open the next";
        }
    }

    public get tip回看() {
        switch (this.lang) {
            case "zh_CN": return "跳到上一个分片，不删除任何片";
            case "zh_CHT": return "跳到上一個分片，不刪除任何片";
            case "en_US":
            default: return "Go back to the previous fragment; nothing is deleted";
        }
    }

    public get tip下一个分片() {
        switch (this.lang) {
            case "zh_CN": return "不删，打开下一片";
            case "zh_CHT": return "不刪，打開下一片";
            case "en_US":
            default: return "Keep this piece, open the next";
        }
    }

    // ===== □4② 写作书槽导航（回看/下一槽按钮的槽语境形态——阅读书的片在写作书=槽，
    // 导航语义同构但绝不能删槽；槽间浏览是纯导航不计数） =====
    public get 上一槽() {
        switch (this.lang) {
            case "zh_CN": return "上一槽";
            case "zh_CHT": return "上一槽";
            case "en_US":
            default: return "Prev slot";
        }
    }

    public get 下一槽() {
        switch (this.lang) {
            case "zh_CN": return "下一槽";
            case "zh_CHT": return "下一槽";
            case "en_US":
            default: return "Next slot";
        }
    }

    public get tip上一槽() {
        switch (this.lang) {
            case "zh_CN": return "跳到上一个槽，不删除任何内容";
            case "zh_CHT": return "跳到上一個槽，不刪除任何內容";
            case "en_US":
            default: return "Go to the previous slot; nothing is deleted";
        }
    }

    public get tip下一槽() {
        switch (this.lang) {
            case "zh_CN": return "跳到下一个槽，不删除任何内容";
            case "zh_CHT": return "跳到下一個槽，不刪除任何內容";
            case "en_US":
            default: return "Go to the next slot; nothing is deleted";
        }
    }

    public get 已是第一个槽() {
        switch (this.lang) {
            case "zh_CN": return "已是第一个槽";
            case "zh_CHT": return "已是第一個槽";
            case "en_US":
            default: return "Already the first slot";
        }
    }

    public get 已是最后一个槽() {
        switch (this.lang) {
            case "zh_CN": return "已是最后一个槽";
            case "zh_CHT": return "已是最後一個槽";
            case "en_US":
            default: return "Already the last slot";
        }
    }

    // ===== □4③ 写作语境换一本（浮条「换书」钮在写作书系文档的槽语境形态） =====
    public get tip换写作书() {
        switch (this.lang) {
            case "zh_CN": return "换到下一本写作书（现场跳转，不计数）";
            case "zh_CHT": return "換到下一本寫作書（現場跳轉，不計數）";
            case "en_US":
            default: return "Switch to the next writing book (navigation only, no count)";
        }
    }

    public get 没有其他写作书() {
        switch (this.lang) {
            case "zh_CN": return "没有其他写作书了";
            case "zh_CHT": return "沒有其他寫作書了";
            case "en_US":
            default: return "No other writing book";
        }
    }

    // ===== □4④ 本书槽列表（浮条「本书槽」格 → Menu 直达） =====
    public get 本书槽() {
        switch (this.lang) {
            case "zh_CN": return "本书槽";
            case "zh_CHT": return "本書槽";
            case "en_US":
            default: return "Slots";
        }
    }

    public get tip本书槽() {
        switch (this.lang) {
            case "zh_CN": return "列出本书全部写作槽（含定稿），点击直达";
            case "zh_CHT": return "列出本書全部寫作槽（含定稿），點擊直達";
            case "en_US":
            default: return "List all writing slots of this book (incl. finalized); click to jump";
        }
    }

    public 本书N槽M定稿(n: number, m: number) {
        switch (this.lang) {
            case "zh_CN": return `本书 ${n} 槽 · ${m} 定稿`;
            case "zh_CHT": return `本書 ${n} 槽 · ${m} 定稿`;
            case "en_US":
            default: return `${n} slot(s) · ${m} finalized`;
        }
    }

    public get 已定稿槽() {
        switch (this.lang) {
            case "zh_CN": return "已定稿";
            case "zh_CHT": return "已定稿";
            case "en_US":
            default: return "finalized";
        }
    }

    public get 当前槽() {
        switch (this.lang) {
            case "zh_CN": return "当前";
            case "zh_CHT": return "當前";
            case "en_US":
            default: return "current";
        }
    }

    public get 本书还没有槽() {
        switch (this.lang) {
            case "zh_CN": return "这本书还没有写作槽——先在目录里规划槽位";
            case "zh_CHT": return "這本書還沒有寫作槽——先在目錄裡規劃槽位";
            case "en_US":
            default: return "No writing slot yet — plan slots in the outline first";
        }
    }

    // need-0926-06 槽树面板（本书槽/入槽选槽三处同构）：搜索占位/收回钮/收回 tip
    public get 搜索槽名占位() {
        switch (this.lang) {
            case "zh_CN": return "搜索槽名…";
            case "zh_CHT": return "搜索槽名…";
            case "en_US":
            default: return "Search slots…";
        }
    }

    public get 槽树收回钮() {
        switch (this.lang) {
            case "zh_CN": return "收回";
            case "zh_CHT": return "收回";
            case "en_US":
            default: return "Reset";
        }
    }

    public get tip槽树收回() {
        switch (this.lang) {
            case "zh_CN": return "一键收回：折叠记忆清零，恢复只展开第一层";
            case "zh_CHT": return "一鍵收回：折疊記憶清零，恢復只展開第一層";
            case "en_US":
            default: return "Collapse all back to the first level (clears fold memory)";
        }
    }

    public get 写作槽不支持删除类操作() {
        switch (this.lang) {
            case "zh_CN": return "写作槽是定稿文档，不支持删除/重插类操作";
            case "zh_CHT": return "寫作槽是定稿文檔，不支持刪除/重插類操作";
            case "en_US":
            default: return "Writing slots are finalized docs; delete/refill actions don't apply";
        }
    }

    public get 当前后文档不是写作槽() {
        switch (this.lang) {
            case "zh_CN": return "当前文档不是这本书的写作槽";
            case "zh_CHT": return "當前文檔不是這本書的寫作槽";
            case "en_US":
            default: return "This document is not a writing slot of the book";
        }
    }

    public get tip上片删() {
        switch (this.lang) {
            case "zh_CN": return "删本片，回到上一片";
            case "zh_CHT": return "刪本片，回到上一片";
            case "en_US":
            default: return "Delete this piece, go back to the previous";
        }
    }

    public get tip关闭分片() {
        switch (this.lang) {
            case "zh_CN": return "不删，退出阅读";
            case "zh_CHT": return "不刪，退出閱讀";
            case "en_US":
            default: return "Keep this piece, exit reading";
        }
    }

    public get tip继续读() {
        switch (this.lang) {
            case "zh_CN": return "从上次断点接着读：打开本书下一分片";
            case "zh_CHT": return "從上次斷點接著讀：打開本書下一分片";
            case "en_US":
            default: return "Resume at your last breakpoint and open the next fragment";
        }
    }

    public get tip摘抄汇总() {
        switch (this.lang) {
            case "zh_CN": return "打开本书所有摘抄的汇总文档";
            case "zh_CHT": return "打開本書所有摘抄的彙總文檔";
            case "en_US":
            default: return "Open the document gathering all digests of this book";
        }
    }

    public get tip归档本书() {
        switch (this.lang) {
            case "zh_CN": return "本书移入归档、退出今日轮转，会先弹确认";
            case "zh_CHT": return "本書移入歸檔、退出今日輪轉，會先彈確認";
            case "en_US":
            default: return "Archives this book and skips it in rotation, after confirming";
        }
    }

    public get tip跳到分片() {
        switch (this.lang) {
            case "zh_CN": return "打开选中/光标块所在的分片并定位到该块；分片已删则按它现开一片（继续读＝全局断点，这是就地定位）";
            case "zh_CHT": return "打開選取/游標塊所在的分片並定位到該塊；分片已刪則按它現開一片（繼續讀＝全域斷點，這是就地定位）";
            case "en_US":
            default: return "Open the fragment containing the selected/cursor block and focus it; recreates the fragment if deleted (Resume = global breakpoint, this = in-place)";
        }
    }

    public get tip送进仿写() {
        switch (this.lang) {
            case "zh_CN": return "把这篇摘抄送进仿写练习插件练仿写";
            case "zh_CHT": return "把這篇摘抄送進仿寫練習插件練仿寫";
            case "en_US":
            default: return "Send this digest to the Recite plugin for imitation practice";
        }
    }

    public get tip仿写本片() {
        switch (this.lang) {
            case "zh_CN": return "一键把本片副本送进仿写：打字即批注、可抽取对比；副本永久留存不随删片丢失";
            case "zh_CHT": return "一鍵把本片副本送進仿寫：打字即批註、可抽取對比；副本永久留存不隨刪片丟失";
            case "en_US":
            default: return "Send a permanent copy of this piece to Recite: type to annotate, extract & compare; the copy survives piece deletion";
        }
    }

    public get tip回原书() {
        switch (this.lang) {
            case "zh_CN": return "定位到这条摘抄的原文位置并打开";
            case "zh_CHT": return "定位到這條摘抄的原文位置並打開";
            case "en_US":
            default: return "Jump to and open the source text of this digest";
        }
    }

    /** 摘抄态 origin 钮 tooltip（可见性期1 □1 C）：四级链语义（openOriginFromDigest 实序） */
    public get tip回分片() {
        switch (this.lang) {
            case "zh_CN": return "跳回摘抄来源：原文块在→跳原文；片在→跳片；片删→自动重切同片；兜底→书";
            case "zh_CHT": return "跳回摘抄來源：原文塊在→跳原文；片在→跳片；片刪→自動重切同片；兜底→書";
            case "en_US":
            default: return "Back to the digest's source: source block if alive → piece → auto-rebuild if deleted → book as last resort";
        }
    }

    public get tip片回原书() {
        switch (this.lang) {
            case "zh_CN": return "跳回原书，定位到本片起始处的原文位置";
            case "zh_CHT": return "跳回原書，定位到本片起始處的原文位置";
            case "en_US":
            default: return "Back to the book at this piece's source position";
        }
    }

    public get tip打开目录() {
        switch (this.lang) {
            case "zh_CN": return "打开本书分片目录树，可跳到任意分片";
            case "zh_CHT": return "打開本書分片目錄樹，可跳到任意分片";
            case "en_US":
            default: return "Open the fragment tree and jump to any fragment";
        }
    }

    public get tip重插() {
        switch (this.lang) {
            case "zh_CN": return "清空本片全部内容（含手写笔记）后重插原文，可选断句方式";
            case "zh_CHT": return "清空本片全部內容（含手寫筆記）後重插原文，可選斷句方式";
            case "en_US":
            default: return "Clear this fragment (notes included) and reinsert the original text, optionally re-split";
        }
    }

    // ===== □22 重插翻新（2026-08-30）：清空+可选断句，菜单/确认文案 =====
    /** □1 重插失真（2026-09-01）：no 档升首位且标签从「不断句」换「原样插回」——用户心智
     * 「重插=清空+抹痕迹+按原文原样插回」，断句三档在前易被当成默认档点中，产物结构重写 */
    public get 原样插回() {
        switch (this.lang) {
            case "zh_CN": return "原样插回";
            case "zh_CHT": return "原樣插回";
            case "es_ES": return "Restaurar tal cual";
            case "fr_FR": return "Restaurer tel quel";
            case "ja_JP": return "原文のまま再挿入";
            case "en_US":
            default: return "Restore as-is";
        }
    }

    public get 按书的断句设置() {
        switch (this.lang) {
            case "zh_CN": return "按书的断句设置";
            case "zh_CHT": return "按書的斷句設置";
            case "es_ES": return "Según los ajustes del libro";
            case "fr_FR": return "Selon les réglages du livre";
            case "ja_JP": return "本のフレーズ設定に従う";
            case "en_US":
            default: return "Use the book's split settings";
        }
    }

    public get 重插失败提示() {
        switch (this.lang) {
            case "zh_CN": return "重插中途失败，片内已清空；再点一次重插即可恢复";
            case "zh_CHT": return "重插中途失敗，片內已清空；再點一次重插即可恢復";
            case "es_ES": return "La reinserción falló a mitad de camino y el fragmento quedó vacío; vuelve a pulsar reinsertar para restaurarlo";
            case "fr_FR": return "La réinsertion a échoué en cours de route et le fragment a été vidé ; appuyez à nouveau sur réinsérer pour restaurer";
            case "ja_JP": return "再挿入の途中で失敗し、フラグメントが空になりました。もう一度再挿入を押すと復元できます";
            case "en_US":
            default: return "Reinsert failed midway and the fragment is now empty; press reinsert again to restore";
        }
    }

    public get 重插清空确认标题() {
        switch (this.lang) {
            case "zh_CN": return "清空并重插";
            case "zh_CHT": return "清空並重插";
            case "es_ES": return "Vaciar y reinsertar";
            case "fr_FR": return "Vider et réinsérer";
            case "ja_JP": return "空にして再挿入";
            case "en_US":
            default: return "Clear and reinsert";
        }
    }

    public get 重插清空确认内容() {
        switch (this.lang) {
            case "zh_CN": return "将清空本片全部旧内容（包括你手写的笔记），然后重新插入原文。此操作不可撤销。";
            case "zh_CHT": return "將清空本片全部舊內容（包括你手寫的筆記），然後重新插入原文。此操作不可撤銷。";
            case "es_ES": return "Se vaciará todo el contenido antiguo de este fragmento (tus notas manuscritas incluidas) y se reinsertará el original. No se puede deshacer.";
            case "fr_FR": return "Tout l'ancien contenu de ce fragment sera vidé (notes manuscrites comprises), puis l'original sera réinséré. Irréversible.";
            case "ja_JP": return "このフラグメントの旧内容（手書きノートを含む）をすべて消去し、原文を再挿入します。取り消せません。";
            case "en_US":
            default: return "All old content in this fragment (including your handwritten notes) will be cleared, then the original text reinserted. This cannot be undone.";
        }
    }

    // ===== 摘抄重插（2026-10-18 群反馈 650189）：digestRefill 中止提示/菜单确认/tip =====
    public get 该摘抄没有可重插的内容() {
        switch (this.lang) {
            case "zh_CN": return "该摘抄没有可重插的内容（行块无原文血缘或原文已删）";
            case "zh_CHT": return "該摘抄沒有可重插的內容（行塊無原文血緣或原文已刪）";
            case "ja_JP": return "この抜粋には再挿入できる内容がありません（行に原文への参照がないか、原文が削除済みです）";
            case "es_ES": return "Este excerpt no tiene contenido que reinsertar (las líneas no apuntan al original o este fue borrado)";
            case "fr_FR": return "Cet extrait n'a rien à réinsérer (les lignes ne pointent pas vers l'original ou il a été supprimé)";
            case "it_IT": return "Questo estratto non ha contenuto da reinserire (le righe non puntano all'originale o è stato eliminato)";
            case "en_US":
            default: return "This digest has nothing to reinsert (its lines carry no source link, or the source blocks are gone)";
        }
    }

    public get 摘抄重插确认标题() {
        switch (this.lang) {
            case "zh_CN": return "清空并重插摘抄";
            case "zh_CHT": return "清空並重插摘抄";
            case "ja_JP": return "抜粋を空にして再挿入";
            case "es_ES": return "Vaciar y reinsertar el excerpt";
            case "fr_FR": return "Vider et réinsérer l'extrait";
            case "it_IT": return "Svuota e reinserisci l'estratto";
            case "en_US":
            default: return "Clear and reinsert the digest";
        }
    }

    public get 摘抄重插确认内容() {
        switch (this.lang) {
            case "zh_CN": return "将清空本篇摘抄的全部内容（包括你手写的笔记）；挂有闪卡的行，闪卡与复习进度会一并清除；含截选文字的行将按整段恢复。然后按所选方式重插原文。此操作不可撤销。";
            case "zh_CHT": return "將清空本篇摘抄的全部內容（包括你手寫的筆記）；掛有閃卡的行，閃卡與複習進度會一併清除；含截選文字的行將按整段恢復。然後按所選方式重插原文。此操作不可撤銷。";
            case "ja_JP": return "この抜粋の全内容（手書きノートを含む）を消去します。フラッシュカードが付いた行は、カードと復習進捗も一緒に削除されます。一部だけ選択して摘録した行は行全体で復元されます。その後、選択した方法で原文を再挿入します。取り消せません。";
            case "es_ES": return "Se vaciará todo el contenido de este excerpt (tus notas manuscritas incluidas); las líneas con flashcards perderán también las tarjetas y su progreso de repaso; las líneas tomadas de una selección parcial se restaurarán como párrafo completo. Luego se reinsertará el original del modo elegido. No se puede deshacer.";
            case "fr_FR": return "Tout le contenu de cet extrait sera vidé (notes manuscrites comprises) ; les lignes portant des flashcards perdront aussi leurs cartes et leur progression de révision ; les lignes issues d'une sélection partielle seront restaurées paragraphe entier. L'original sera ensuite réinséré selon le mode choisi. Irréversible.";
            case "it_IT": return "Verrà svuotato tutto il contenuto di questo estratto (note scritte a mano incluse); le righe con flashcard perderanno anche le carte e i progressi di ripasso; le righe tratte da una selezione parziale saranno ripristinate per intero. L'originale sarà poi reinserito secondo la modalità scelta. Non si può annullare.";
            case "en_US":
            default: return "All content in this digest will be cleared (your handwritten notes included); lines with flashcards lose their cards and review progress too; lines taken from a partial selection will be restored as the full paragraph. The original text is then reinserted in the chosen mode. This cannot be undone.";
        }
    }

    public get tip重插摘抄() {
        switch (this.lang) {
            case "zh_CN": return "清空本篇摘抄后按所选断句方式重插原文；挂有闪卡会一并清除";
            case "zh_CHT": return "清空本篇摘抄後按所選斷句方式重插原文；掛有閃卡會一併清除";
            case "ja_JP": return "この抜粋を空にし、選んだフレーズ設定で原文を再挿入します。フラッシュカードも一緒に削除されます";
            case "es_ES": return "Vacía este excerpt y reinserta el original con la división elegida; las flashcards también se eliminan";
            case "fr_FR": return "Vide cet extrait et réinsère l'original selon le découpage choisi ; les flashcards sont aussi supprimées";
            case "it_IT": return "Svuota questo estratto e reinserisce l'originale con la suddivisione scelta; anche le flashcard vengono eliminate";
            case "en_US":
            default: return "Clear this digest and reinsert the original with the chosen split mode; attached flashcards are removed too";
        }
    }

    public get tip删原文() {
        switch (this.lang) {
            case "zh_CN": return "删除片内所有原文块，只留自己写的笔记";
            case "zh_CHT": return "刪除片內所有原文塊，只留自己寫的筆記";
            case "en_US":
            default: return "Delete all original blocks, keeping only your notes";
        }
    }

    public get tip删片退出() {
        switch (this.lang) {
            case "zh_CN": return "删本片，退出阅读";
            case "zh_CHT": return "刪本片，退出閱讀";
            case "en_US":
            default: return "Delete this piece, exit reading";
        }
    }

    // delswap □1（650189 鸟反馈）：句式沿读片五变体「删不删→去哪」同构（tip下片删矩阵）
    public get tip删片换书() {
        switch (this.lang) {
            case "zh_CN": return "删本片，换下一本书；本书今日满额也能用";
            case "zh_CHT": return "刪本片，換下一本書；本書今日滿額也能用";
            case "en_US":
            default: return "Delete this piece and open the next book; works even at today's limit";
        }
    }

    public get tip不再推送() {
        switch (this.lang) {
            case "zh_CN": return "本书不再出片，可在左 Dock 管理书目恢复";
            case "zh_CHT": return "本書不再出片，可在左 Dock 管理書目恢復";
            case "en_US":
            default: return "Mute this book for today; restore it in the left Dock";
        }
    }

    public get tip制卡() {
        switch (this.lang) {
            case "zh_CN": return "选中块制卡；未选中用光标块，拖蓝文字做填空。闪卡每天占用复习时间，只放真正要背的";
            case "zh_CHT": return "選中塊製卡；未選中用游標塊，拖藍文字做填空。閃卡每天佔用複習時間，只放真正要背的";
            case "en_US":
            default: return "Cards from selected/cursor blocks; cloze from selection. Review costs time daily — add sparingly";
        }
    }

    public get tip原地制卡() {
        switch (this.lang) {
            case "zh_CN": return "在选中块（或光标块）后方就地插入闪卡";
            case "zh_CHT": return "在選中塊（或游標塊）後方就地插入閃卡";
            case "en_US":
            default: return "Insert a card in place right after the selected or cursor block";
        }
    }


    public get tip制卡无引用() {
        switch (this.lang) {
            case "zh_CN": return "落点跟随制卡设置，但卡面不带回溯锚点";
            case "zh_CHT": return "落點跟隨製卡設定，但卡面不帶回溯錨點";
            case "en_US":
            default: return "Same landing doc as Make Card, but the card omits the backtrace anchor";
        }
    }

    public get tip多行() {
        switch (this.lang) {
            case "zh_CN": return "选中块批量挖空（可再点取消）；拖蓝时只挖选中文字";
            case "zh_CHT": return "選中塊批量挖空（可再點取消）；拖藍時只挖選中文字";
            case "en_US":
            default: return "Cloze selected blocks in bulk (toggle); a text selection clozes only itself";
        }
    }

    public get tip收集() {
        switch (this.lang) {
            case "zh_CN": return "把选中块复制进本书 summary-* 收集文件";
            case "zh_CHT": return "把選中塊複製進本書 summary-* 收集文件";
            case "en_US":
            default: return "Copy selected blocks into this book's summary file";
        }
    }

    public get tip移上一片() {
        switch (this.lang) {
            case "zh_CN": return "把选中块移到上一分片";
            case "zh_CHT": return "把選中塊移到上一分片";
            case "en_US":
            default: return "Move the selected blocks to the previous fragment";
        }
    }

    public get tip移下一片() {
        switch (this.lang) {
            case "zh_CN": return "把选中块移到下一分片";
            case "zh_CHT": return "把選中塊移到下一分片";
            case "en_US":
            default: return "Move the selected blocks to the next fragment";
        }
    }

    public get tip提取全部() {
        switch (this.lang) {
            case "zh_CN": return "把所有分片里的笔记提取到 keys- 文档";
            case "zh_CHT": return "把所有分片裡的筆記提取到 keys- 文檔";
            case "en_US":
            default: return "Extract notes from all fragments into the keys document";
        }
    }

    public get tip提取到底() {
        switch (this.lang) {
            case "zh_CN": return "把本片笔记聚合成一个块，放到文档底部";
            case "zh_CHT": return "把本片筆記聚合成一個塊，放到文檔底部";
            case "en_US":
            default: return "Gather this fragment's notes into one block at the bottom";
        }
    }

    public get tip提取笔记() {
        switch (this.lang) {
            case "zh_CN": return "把本片笔记提取到 keys- 文档";
            case "zh_CHT": return "把本片筆記提取到 keys- 文檔";
            case "en_US":
            default: return "Extract this fragment's notes into the keys document";
        }
    }

    public get tip去色() {
        switch (this.lang) {
            case "zh_CN": return "去掉本片笔记的颜色标记，内容不动";
            case "zh_CHT": return "去掉本片筆記的顏色標記，內容不動";
            case "en_US":
            default: return "Remove color marks on these notes; the text stays intact";
        }
    }

    public get tip恢复颜色() {
        switch (this.lang) {
            case "zh_CN": return "恢复被「去色」去掉的笔记颜色";
            case "zh_CHT": return "恢復被「去色」去掉的筆記顏色";
            case "en_US":
            default: return "Bring back the colors removed by Uncolor";
        }
    }

    public get tip合并() {
        switch (this.lang) {
            case "zh_CN": return "把所有分片合并成一个新文档，得到你的新版书";
            case "zh_CHT": return "把所有分片合併成一個新文檔，得到你的新版書";
            case "en_US":
            default: return "Merge all fragments into a new document of your own";
        }
    }

    public get tip留档() {
        switch (this.lang) {
            case "zh_CN": return "把选中（或光标）块摘进本书 digest- 文件夹";
            case "zh_CHT": return "把選中（或游標）塊摘進本書 digest- 文件夾";
            case "en_US":
            default: return "Digest selected or cursor blocks into this book's digest folder";
        }
    }

    // ===== writebook-next □4 落点变体（子排 tobook/tohub，去向级覆盖不落盘）=====

    public get 摘抄挂书侧() {
        switch (this.lang) {
            case "zh_CN": return "挂书侧";
            case "zh_CHT": return "掛書側";
            case "en_US":
            default: return "To book";
        }
    }

    public get tip摘抄挂书侧() {
        switch (this.lang) {
            case "zh_CN": return "本次落点挂所属书（普通文档挂源文档）digest- 夹，不改全局档";
            case "zh_CHT": return "本次落點掛所屬書（普通文檔掛源文檔）digest- 夾，不改全局檔";
            case "en_US":
            default: return "This one lands in the book's (or source doc's) digest folder; global setting untouched";
        }
    }

    public get 摘抄归总夹() {
        switch (this.lang) {
            case "zh_CN": return "归总夹";
            case "zh_CHT": return "歸總夾";
            case "en_US":
            default: return "To hub";
        }
    }

    public get tip摘抄归总夹() {
        switch (this.lang) {
            case "zh_CN": return "本次落点归摘抄总夹（书/非书统一），不改全局档";
            case "zh_CHT": return "本次落點歸摘抄總夾（書/非書統一），不改全局檔";
            case "en_US":
            default: return "This one lands in the digest hub (book and non-book alike); global setting untouched";
        }
    }

    // ===== writebook-next □6 摘抄顺序遍历（digest 态 prev/next 双钮，纯浏览不删）=====

    public get 上一条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "上一条摘抄";
            case "zh_CHT": return "上一條摘抄";
            case "en_US":
            default: return "Prev digest";
        }
    }

    public get tip上一条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "按摘抄先后走到更早的一条（不删）";
            case "zh_CHT": return "按摘抄先後走到更早的一條（不刪）";
            case "en_US":
            default: return "Walk to the earlier digest by ctime (no delete)";
        }
    }

    public get 下一条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "下一条摘抄";
            case "zh_CHT": return "下一條摘抄";
            case "en_US":
            default: return "Next digest";
        }
    }

    public get tip下一条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "按摘抄先后走到更新的一条（不删）";
            case "zh_CHT": return "按摘抄先後走到更新的一條（不刪）";
            case "en_US":
            default: return "Walk to the newer digest by ctime (no delete)";
        }
    }

    public get 已是最早一条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "已是最早一条摘抄";
            case "zh_CHT": return "已是最早一條摘抄";
            case "en_US":
            default: return "Already the earliest digest";
        }
    }

    public get 已是最新一条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "已是最新一条摘抄";
            case "zh_CHT": return "已是最新一條摘抄";
            case "en_US":
            default: return "Already the newest digest";
        }
    }

    // ===== need-0930-01 摘抄/素材导航首尾循环：边界环绕 toast（650189 拍板直接跳） =====

    public get 已到最新一条转入最早一条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "已到最新一条，转入最早一条摘抄";
            case "zh_CHT": return "已到最新一條，轉入最早一條摘抄";
            case "en_US":
            default: return "Newest digest reached, jumping to the earliest";
        }
    }

    public get 已到最早一条转入最新一条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "已到最早一条，转入最新一条摘抄";
            case "zh_CHT": return "已到最早一條，轉入最新一條摘抄";
            case "en_US":
            default: return "Earliest digest reached, jumping to the newest";
        }
    }

    public get 未找到本条摘抄() {
        switch (this.lang) {
            case "zh_CN": return "未找到本条摘抄";
            case "zh_CHT": return "未找到本條摘抄";
            case "en_US":
            default: return "This digest not found";
        }
    }

    // ===== matflow □1 素材文档浮条语境（isMaterialDoc 分支文案，鸟 09-14 21:01 帖）：
    // 素材文档（ctime 挂写作书的 digest 态）浮条按钮名/tooltip 换素材语境；
    // 阅读摘抄态照旧走上面 writebook-next 家族——分叉在 ProgressiveFloatBtns.svelte =====

    /** digest 态 ✂ 钮（素材分支）：子排=从本素材再摘（非书链路），「收集素材」取写作语境 */
    public get 收集素材() {
        switch (this.lang) {
            case "zh_CN": return "收集素材";
            case "zh_CHT": return "收集素材";
            case "en_US":
            default: return "Collect material";
        }
    }

    public get tip收集素材() {
        switch (this.lang) {
            case "zh_CN": return "展开子排选去向：摘选本素材中的选中块，或光标所在块";
            case "zh_CHT": return "展開子排選去向：摘選本素材中的選中塊，或游標所在塊";
            case "en_US":
            default: return "Open the destination row: digests selected blocks of this material, or the cursor block";
        }
    }

    public get 上一条素材() {
        switch (this.lang) {
            case "zh_CN": return "上一条素材";
            case "zh_CHT": return "上一條素材";
            case "en_US":
            default: return "Prev material";
        }
    }

    public get tip上一条素材() {
        switch (this.lang) {
            case "zh_CN": return "按素材先后走到更早的一条（不删）";
            case "zh_CHT": return "按素材先後走到更早的一條（不刪）";
            case "en_US":
            default: return "Walk to the earlier material by ctime (no delete)";
        }
    }

    public get 下一条素材() {
        switch (this.lang) {
            case "zh_CN": return "下一条素材";
            case "zh_CHT": return "下一條素材";
            case "en_US":
            default: return "Next material";
        }
    }

    public get tip下一条素材() {
        switch (this.lang) {
            case "zh_CN": return "按素材先后走到更新的一条（不删）";
            case "zh_CHT": return "按素材先後走到更新的一條（不刪）";
            case "en_US":
            default: return "Walk to the newer material by ctime (no delete)";
        }
    }

    public get 已是最早一条素材() {
        switch (this.lang) {
            case "zh_CN": return "已是最早一条素材";
            case "zh_CHT": return "已是最早一條素材";
            case "en_US":
            default: return "Already the earliest material";
        }
    }

    public get 已是最新一条素材() {
        switch (this.lang) {
            case "zh_CN": return "已是最新一条素材";
            case "zh_CHT": return "已是最新一條素材";
            case "en_US":
            default: return "Already the newest material";
        }
    }

    public get 已到最新一条转入最早一条素材() {
        switch (this.lang) {
            case "zh_CN": return "已到最新一条，转入最早一条素材";
            case "zh_CHT": return "已到最新一條，轉入最早一條素材";
            case "en_US":
            default: return "Newest material reached, jumping to the earliest";
        }
    }

    public get 已到最早一条转入最新一条素材() {
        switch (this.lang) {
            case "zh_CN": return "已到最早一条，转入最新一条素材";
            case "zh_CHT": return "已到最早一條，轉入最新一條素材";
            case "en_US":
            default: return "Earliest material reached, jumping to the newest";
        }
    }

    public get 未找到本条素材() {
        switch (this.lang) {
            case "zh_CN": return "未找到本条素材";
            case "zh_CHT": return "未找到本條素材";
            case "en_US":
            default: return "This material not found";
        }
    }

    /** digest 态 origin 钮（素材分支）：素材来源不一定是书，「回原书/回分片」名不副实 */
    public get 回出处() {
        switch (this.lang) {
            case "zh_CN": return "回出处";
            case "zh_CHT": return "回出處";
            case "en_US":
            default: return "Back to source";
        }
    }

    public get tip回出处() {
        switch (this.lang) {
            case "zh_CN": return "跳回这条素材的出处（定位到来源位置）";
            case "zh_CHT": return "跳回這條素材的出處（定位到來源位置）";
            case "en_US":
            default: return "Back to where this material came from (locates the source)";
        }
    }

    public get 素材汇总() {
        switch (this.lang) {
            case "zh_CN": return "素材汇总";
            case "zh_CHT": return "素材匯總";
            case "en_US":
            default: return "All materials of this book";
        }
    }

    public get tip素材汇总() {
        switch (this.lang) {
            case "zh_CN": return "打开本书素材池（全部素材的存放处）";
            case "zh_CHT": return "打開本書素材池（全部素材的存放處）";
            case "en_US":
            default: return "Open this book's material pool (where all its materials live)";
        }
    }

    /** 送进仿写/入槽钮名跨态共用（本身已是写作语境），仅 tooltip 的「摘抄」字样在素材分支换词 */
    public get tip送进仿写素材() {
        switch (this.lang) {
            case "zh_CN": return "把这篇素材送进仿写练习插件练仿写";
            case "zh_CHT": return "把這篇素材送進仿寫練習插件練仿寫";
            case "en_US":
            default: return "Send this material to the Recite plugin for imitation practice";
        }
    }

    public get tip入槽素材() {
        switch (this.lang) {
            case "zh_CN": return "把这条素材送进写作书的槽位（素材本体保留）";
            case "zh_CHT": return "把這條素材送進寫作書的槽位（素材本體保留）";
            case "en_US":
            default: return "Send this material into a slot of a writing book (the material itself stays)";
        }
    }

    /** matflow □2 素材文档平铺三钮改名（bear 拍板「改成符合语境」）：行为实况——
     *  换书=滚筒下一本阅读书 / 继续读=写作书调度推最老素材 / 归档本书=归档写作书 */
    public get 去读书() {
        switch (this.lang) {
            case "zh_CN": return "去读书";
            case "zh_CHT": return "去讀書";
            case "en_US":
            default: return "Next reading book";
        }
    }

    public get tip去读书() {
        switch (this.lang) {
            // reasoning 评审 P1-1：滚筒=阅读+写作混合轮转（活跃写作书是合法成员，轮到走
            // 写作分派推其素材/槽），「下一本阅读书」撒谎——去「阅读」限定并预告写作书分支
            case "zh_CN": return "跳去滚筒里的下一本书（本书不动；轮到写作书时推它的素材或槽）";
            case "zh_CHT": return "跳去滾筒裡的下一本書（本書不動；輪到寫作書時推它的素材或槽）";
            case "en_US":
            default: return "Jump to the next book in rotation (this one stays; a writing book serves its material or slots)";
        }
    }

    public get 读最早素材() {
        switch (this.lang) {
            case "zh_CN": return "读最早素材";
            case "zh_CHT": return "讀最早素材";
            case "en_US":
            default: return "Oldest material";
        }
    }

    public get tip读最早素材() {
        switch (this.lang) {
            // 评审 P2-1/P2-2：「翻素材」钮限槽片、素材文档语境不存在（删互文）；池清空
            // pickWritingDispatch 回落槽——如实预告
            case "zh_CN": return "按本书调度跳到最早收进未消化的素材；素材清空后回槽";
            case "zh_CHT": return "按本書調度跳到最早收進未消化的素材；素材清空後回槽";
            case "en_US":
            default: return "Book dispatch: jump to the oldest undigested material (back to slots once the pool empties)";
        }
    }

    public get tip归档写作书() {
        switch (this.lang) {
            case "zh_CN": return "归档这本写作书（素材与槽内容不动）、退出调度，会先弹确认";
            case "zh_CHT": return "歸檔這本寫作書（素材與槽內容不動）、退出調度，會先彈確認";
            case "en_US":
            default: return "Archives this writing book (slots and materials stay) out of rotation, after confirming";
        }
    }

    public get tip素材挂本书池() {
        switch (this.lang) {
            case "zh_CN": return "本次落点挂本书素材池，不改全局档";
            case "zh_CHT": return "本次落點掛本書素材池，不改全局檔";
            case "en_US":
            default: return "This one lands in this book's material pool; global setting untouched";
        }
    }

    /** matflow □2 评审修批：路线指引浮层 digest 态素材语境（P1-2 同钮异名）+
     *  summary 空态 toast（P1-3）+ 归档 confirm 写作语境（P2-3） */
    public get 路线指引素材() {
        switch (this.lang) {
            case "zh_CN": return "你在读一条素材";
            case "zh_CHT": return "你在讀一條素材";
            case "en_US":
            default: return "You are on a material";
        }
    }

    public get 路线素材读最早() {
        switch (this.lang) {
            case "zh_CN": return "读最早素材：按本书调度消化最早未读的素材";
            case "zh_CHT": return "讀最早素材：按本書調度消化最早未讀的素材";
            case "en_US":
            default: return "Oldest material: book dispatch digests the earliest unread material";
        }
    }

    public get 路线素材汇总() {
        switch (this.lang) {
            case "zh_CN": return "素材汇总：打开本书素材池";
            case "zh_CHT": return "素材匯總：打開本書素材池";
            case "en_US":
            default: return "Material summary: open this book's material pool";
        }
    }

    public get 路线素材去读书() {
        switch (this.lang) {
            case "zh_CN": return "去读书：滚筒轮转去下一本书";
            case "zh_CHT": return "去讀書：滾筒輪轉去下一本書";
            case "en_US":
            default: return "Next book: rotation moves on to the next book";
        }
    }

    public get 本书还没有素材() {
        switch (this.lang) {
            case "zh_CN": return "本书还没有素材";
            case "zh_CHT": return "本書還沒有素材";
            case "en_US":
            default: return "No materials in this book yet";
        }
    }

    public get 归档写作书确认() {
        switch (this.lang) {
            case "zh_CN": return "归档《{name}》？这本写作书将退出一切推送，素材与槽永久留存。";
            case "zh_CHT": return "歸檔《{name}》？這本寫作書將退出一切推送，素材與槽永久留存。";
            case "en_US":
            default: return "Archive \"{name}\"? This writing book stops being served; materials and slots are kept forever.";
        }
    }

    public get tip思考() {
        switch (this.lang) {
            case "zh_CN": return "摘下选中/光标块标为问题：3 天后重访，解决转心得";
            case "zh_CHT": return "摘下選中/游標塊標為問題：3 天後重訪，解決轉心得";
            case "en_US":
            default: return "Digest the block as a question; revisit in 3 days, resolution turns to insight";
        }
    }

    public get tip背诵() {
        switch (this.lang) {
            case "zh_CN": return "摘下选中（或光标）块并加入闪卡复习";
            case "zh_CHT": return "摘下選中（或游標）塊並加入閃卡複習";
            case "en_US":
            default: return "Digest selected or cursor blocks and add them to flashcard review";
        }
    }

    public get tip单词() {
        switch (this.lang) {
            case "zh_CN": return "把选中的单词或短语收进本书单词本";
            case "zh_CHT": return "把選中的單詞或短語收進本書單詞本";
            case "en_US":
            default: return "Add the selected word or phrase to this book's vocabulary";
        }
    }

    public get tip仿写() {
        switch (this.lang) {
            case "zh_CN": return "把当前文档送进仿写练习，开启仿写模式";
            case "zh_CHT": return "把當前文檔送進仿寫練習，開啟仿寫模式";
            case "en_US":
            default: return "Send the current document to Recite as an imitation drill";
        }
    }

    public get tip重访调度() {
        switch (this.lang) {
            case "zh_CN": return "为选中块设置或调整重访提醒的时间与频率";
            case "zh_CHT": return "為選中塊設置或調整重訪提醒的時間與頻率";
            case "en_US":
            default: return "Set or adjust revisit time and frequency for this block";
        }
    }

    public get tip整篇摘抄() {
        switch (this.lang) {
            case "zh_CN": return "把整片或整文一次摘走，无需先选中";
            case "zh_CHT": return "把整片或整文一次摘走，無需先選中";
            case "en_US":
            default: return "Digest the whole document in one go, no selection needed";
        }
    }

    public get tip多行挑选() {
        switch (this.lang) {
            case "zh_CN": return "打开多行选择面板，批量挑块摘抄";
            case "zh_CHT": return "打開多行選擇面板，批量挑塊摘抄";
            case "en_US":
            default: return "Open the line picker and digest blocks in batches";
        }
    }

    public get tip更多操作() {
        switch (this.lang) {
            case "zh_CN": return "打开完整的摘抄去向设置对话框";
            case "zh_CHT": return "打開完整的摘抄去向設置對話框";
            case "en_US":
            default: return "Open the full digest destination dialog";
        }
    }

    // ---- □11 浮条统一落地（2026-08-30）：自由态/浮层族/胶囊 ----
    public get 自由摘抄模式() {
        switch (this.lang) {
            case "zh_CN": return "自由摘抄模式：任意文档唤出浮条摘抄（⌥Z）";
            case "zh_CHT": return "自由摘抄模式：任意文檔喚出浮條摘抄（⌥Z）";
            case "en_US":
            default: return "Free digest mode: summon the float bar in any doc (⌥Z)";
        }
    }
    public get 加书() {
        switch (this.lang) {
            case "zh_CN": return "加书";
            case "zh_CHT": return "加書";
            case "en_US":
            default: return "Add book";
        }
    }
    public get tip加书() {
        switch (this.lang) {
            case "zh_CN": return "把当前文档加入渐进阅读，弹出分片设置；加完本会话内浮条变书态";
            case "zh_CHT": return "把當前文檔加入漸進閱讀，彈出分片設定；加完本會話內浮條變書態";
            case "en_US":
            default: return "Add the current doc to progressive reading via the split dialog; the bar becomes book mode afterwards";
        }
    }
    public get 路线图() {
        switch (this.lang) {
            case "zh_CN": return "路线图";
            case "zh_CHT": return "路線圖";
            case "en_US":
            default: return "Route map";
        }
    }
    public get tip路线图() {
        switch (this.lang) {
            case "zh_CN": return "查看本书全部摘抄树（支路→主干）与批注，点击跳转";
            case "zh_CHT": return "查看本書全部摘抄樹（支路→主幹）與批註，點擊跳轉";
            case "en_US":
            default: return "View the book's full digest tree (branch → trunk) and comments; click to jump";
        }
    }
    public get 路线指引() {
        switch (this.lang) {
            case "zh_CN": return "路线指引";
            case "zh_CHT": return "路線指引";
            case "en_US":
            default: return "Route guide";
        }
    }
    public get tip路线指引() {
        switch (this.lang) {
            case "zh_CN": return "你在这里——看当前文档上能做什么、能去哪";
            case "zh_CHT": return "你在這裡——看當前文檔上能做什麼、能去哪";
            case "en_US":
            default: return "You are here — see what you can do and where you can go from this doc";
        }
    }
    public get 本书摘抄() {
        switch (this.lang) {
            case "zh_CN": return "本书摘抄";
            case "zh_CHT": return "本書摘抄";
            case "en_US":
            default: return "Book digests";
        }
    }
    public get tip本书摘抄() {
        switch (this.lang) {
            case "zh_CN": return "查看本书摘抄清单与当前块所在分片，点击跳转";
            case "zh_CHT": return "查看本書摘抄清單與當前塊所在分片，點擊跳轉";
            case "en_US":
            default: return "View the book's digest list and the piece of the current block; click to jump";
        }
    }
    // free 态 traceUp 语义适配（群反馈 650189）：普通文档无书，「本书摘抄」→「关联摘抄」
    public get 关联摘抄() {
        switch (this.lang) {
            case "zh_CN": return "关联摘抄";
            case "zh_CHT": return "關聯摘抄";
            case "en_US":
            default: return "Linked digests";
        }
    }
    public get tip关联摘抄() {
        switch (this.lang) {
            case "zh_CN": return "查看本文档的关联摘抄清单，点击跳转";
            case "zh_CHT": return "查看本文檔的關聯摘抄清單，點擊跳轉";
            case "en_US":
            default: return "View digests linked to this doc; click to jump";
        }
    }
    public get 本文档的关联摘抄() {
        switch (this.lang) {
            case "zh_CN": return "本文档的关联摘抄";
            case "zh_CHT": return "本文檔的關聯摘抄";
            case "en_US":
            default: return "Digests linked to this doc";
        }
    }
    public get 本文档还没有摘抄() {
        switch (this.lang) {
            case "zh_CN": return "本文档还没有摘抄";
            case "zh_CHT": return "本文檔還沒有摘抄";
            case "en_US":
            default: return "No linked digests for this doc yet";
        }
    }
    public get 本文档摘抄清单() {
        switch (this.lang) {
            case "zh_CN": return "本文档摘抄清单";
            case "zh_CHT": return "本文檔摘抄清單";
            case "en_US":
            default: return "Doc digest list";
        }
    }
    public get tip路径胶囊() {
        switch (this.lang) {
            case "zh_CN": return "来自：点击回原文（选中行→定位该书原文块；未选中→定位首段；无引用→回片或发起文档→重切→书）";
            case "zh_CHT": return "來自：點擊回原文（選中行→定位該書原文塊；未選中→定位首段；無引用→回片或發起文檔→重切→書）";
            case "en_US":
            default: return "Came from: click to locate the source text (selected line → its source block; no selection → first passage; no refs → piece/origin doc → rebuild → book)";
        }
    }
    public get 摘抄树() {
        switch (this.lang) {
            case "zh_CN": return "摘抄树";
            case "zh_CHT": return "摘抄樹";
            case "en_US":
            default: return "Digest tree";
        }
    }
    public get 本书批注() {
        switch (this.lang) {
            case "zh_CN": return "本书批注";
            case "zh_CHT": return "本書批註";
            case "en_US":
            default: return "Book comments";
        }
    }
    public get 本书没有大纲标题() {
        switch (this.lang) {
            case "zh_CN": return "本书没有大纲标题";
            case "zh_CHT": return "本書沒有大綱標題";
            case "en_US":
            default: return "No headings in this book";
        }
    }
    public get 当前块所在分片() {
        switch (this.lang) {
            case "zh_CN": return "当前块所在分片";
            case "zh_CHT": return "當前塊所在分片";
            case "en_US":
            default: return "Piece of the current block";
        }
    }
    public 第N片(n: number) {
        switch (this.lang) {
            case "zh_CN": return `第 ${n} 片`;
            case "zh_CHT": return `第 ${n} 片`;
            case "en_US":
            default: return `Piece ${n}`;
        }
    }
    public get 跳到该分片() {
        switch (this.lang) {
            case "zh_CN": return "跳到该分片";
            case "zh_CHT": return "跳到該分片";
            case "en_US":
            default: return "Jump to this piece";
        }
    }
    public get 移动端菜单显示开始学习() {
        switch (this.lang) {
            case "zh_CN": return "移动端菜单显示";
            case "zh_CHT": return "行動端選單顯示";
            case "en_US":
            default: return "Mobile menu shows";
        }
    }
    // need-1001-02 移动端复访入口：渐进菜单「到期复访」项开关行（照上条开始学习形式）
    public get 移动端菜单显示到期复访() {
        switch (this.lang) {
            case "zh_CN": return "移动端菜单显示";
            case "zh_CHT": return "行動端選單顯示";
            case "en_US":
            default: return "Mobile menu shows";
        }
    }
    public get 移动端选块按钮() {
        switch (this.lang) {
            case "zh_CN": return "移动端选块按钮";
            case "zh_CHT": return "行動端選塊按鈕";
            case "en_US":
            default: return "Mobile block-selection buttons";
        }
    }
    public get 该块不在分片索引中() {
        switch (this.lang) {
            case "zh_CN": return "该块不在分片索引中（可能是新加入的内容）";
            case "zh_CHT": return "該塊不在分片索引中（可能是新加入的內容）";
            case "en_US":
            default: return "This block is not in the piece index (may be newly added)";
        }
    }
    public get 本书摘抄清单() {
        switch (this.lang) {
            case "zh_CN": return "本书摘抄清单";
            case "zh_CHT": return "本書摘抄清單";
            case "en_US":
            default: return "Digest list";
        }
    }

    // □29 摘抄清单大界面（浮层超量升级 Dialog）：截断提示/搜索/空结果三键
    public 查看全部N条(n: number) {
        switch (this.lang) {
            case "zh_CN": return `查看全部 ${n} 条`;
            case "zh_CHT": return `查看全部 ${n} 條`;
            case "en_US":
            default: return `View all ${n}`;
        }
    }
    public get 搜索摘抄() {
        switch (this.lang) {
            case "zh_CN": return "搜索摘抄标题…";
            case "zh_CHT": return "搜索摘抄標題…";
            case "en_US":
            default: return "Search digest titles…";
        }
    }
    public get 素材() {
        switch (this.lang) {
            case "zh_CN": return "素材";
            case "zh_CHT": return "素材";
            case "en_US":
            default: return "Materials";
        }
    }

    // revbadge3：素材卡徽标进度两态（B 主「剩 N 条」=matRemaining 真值含当前卡；
    // A 兜底「第 N 见」=count+1，查询未及/失败宁缺毋错回落）。带「素材」身份段——
    // 徽标全串「渐进阅读 · 素材 · 剩 N 条」与分片卡「渐进阅读 · 第 N/5 天」同量级
    public 素材剩N条(n: number) {
        switch (this.lang) {
            case "zh_CN": return `素材 · 剩 ${n} 条`;
            case "zh_CHT": return `素材 · 剩 ${n} 條`;
            case "en_US":
            default: return `Material · ${n} left`;
        }
    }

    public 素材第N见(n: number) {
        switch (this.lang) {
            case "zh_CN": return `素材 · 第 ${n} 见`;
            case "zh_CHT": return `素材 · 第 ${n} 見`;
            case "en_US":
            default: return `Material · seen ${n}×`;
        }
    }

    public get 已到期() {
        switch (this.lang) {
            case "zh_CN": return "已到期";
            case "zh_CHT": return "已到期";
            case "en_US":
            default: return "due";
        }
    }

    /** 阅读卡沉底尾标（dueRelOf）：FAR_DUE_DAYS 推远的存量卡不再裸显「99 天后」
     * （2026-11-22 陆杰反馈被误读为「99 天后才复习」），改显语义 */
    public get 暂不推送() {
        switch (this.lang) {
            case "zh_CN": return "暂不推送";
            case "zh_CHT": return "暫不推送";
            case "en_US":
            default: return "on hold";
        }
    }

    public get 没有匹配的摘抄() {
        switch (this.lang) {
            case "zh_CN": return "没有匹配的摘抄";
            case "zh_CHT": return "沒有匹配的摘抄";
            case "en_US":
            default: return "No matching digests";
        }
    }

    // 路线指引浮层四态文案（静态路线表，与帮助文档「使用路线图」章同源）
    public get 路线指引书() {
        switch (this.lang) {
            case "zh_CN": return "你在读一本书";
            case "zh_CHT": return "你在讀一本書";
            case "en_US":
            default: return "You are on a book";
        }
    }
    public get 路线书继续读() {
        switch (this.lang) {
            case "zh_CN": return "继续读：从断点切出下一片，进入阅读主循环";
            case "zh_CHT": return "繼續讀：從斷點切出下一片，進入閱讀主循環";
            case "en_US":
            default: return "Continue reading: cut the next piece";
        }
    }
    public get 路线书摘抄() {
        switch (this.lang) {
            case "zh_CN": return "摘抄：选中即摘，留档/思考/背诵/单词/送仿写";
            case "zh_CHT": return "摘抄：選中即摘，留檔/思考/背誦/單詞/送仿寫";
            case "en_US":
            default: return "Digest: keep / think / recite / word / send to recite";
        }
    }
    public get 路线书附属卡() {
        switch (this.lang) {
            case "zh_CN": return "附属卡：复习本书摘抄产生的闪卡";
            case "zh_CHT": return "附屬卡：複習本書摘抄產生的閃卡";
            case "en_US":
            default: return "Attached cards: review this book's flashcards";
        }
    }
    public get 路线书目录() {
        switch (this.lang) {
            case "zh_CN": return "目录：按大纲标题跳到对应分片";
            case "zh_CHT": return "目錄：按大綱標題跳到對應分片";
            case "en_US":
            default: return "Contents: jump to the piece of a heading";
        }
    }
    public get 路线书追溯() {
        switch (this.lang) {
            case "zh_CN": return "本书摘抄：清单+当前块所在分片";
            case "zh_CHT": return "本書摘抄：清單+當前塊所在分片";
            case "en_US":
            default: return "Book digests: list + the piece of the current block";
        }
    }
    public get 路线书归档() {
        switch (this.lang) {
            case "zh_CN": return "归档：读完了，退出推送、摘抄永久留存";
            case "zh_CHT": return "歸檔：讀完了，退出推送、摘抄永久留存";
            case "en_US":
            default: return "Archive: done reading — stop scheduling, digests stay";
        }
    }
    public get 路线指引片() {
        switch (this.lang) {
            case "zh_CN": return "你在一片上";
            case "zh_CHT": return "你在一片上";
            case "en_US":
            default: return "You are on a piece";
        }
    }
    // routemap □2 片态意图分组组头（读完这片/留点什么/去别处）
    public get 路线组读完这片() {
        switch (this.lang) {
            case "zh_CN": return "读完这片";
            case "zh_CHT": return "讀完這片";
            case "en_US":
            default: return "Finish this piece";
        }
    }
    public get 路线片下一片() {
        switch (this.lang) {
            case "zh_CN": return "下一片：删片前进，计入今日阅读（片是一次性餐具）";
            case "zh_CHT": return "下一片：刪片前進，計入今日閱讀（片是一次性餐具）";
            case "en_US":
            default: return "Next: delete this piece and move on, counts as read";
        }
    }
    public get 路线片下一片纯() {
        switch (this.lang) {
            case "zh_CN": return "下一个分片：翻页不删，片留作草稿，同样计数";
            case "zh_CHT": return "下一個分片：翻頁不刪，片留作草稿，同樣計數";
            case "en_US":
            default: return "Page on: keep this piece as draft, also counts";
        }
    }
    // need-0925-01 片尾「建下一片」（读满档位闸拦停的绕行）按钮族：label+tip+两 toast
    public get 建下一片() {
        switch (this.lang) {
            case "zh_CN": return "建下一片";
            case "zh_CHT": return "建下一片";
            case "en_US":
            default: return "Pre-build next";
        }
    }
    public get 路线片建下一片() {
        switch (this.lang) {
            case "zh_CN": return "建下一片：只建文档不打开不计读，读满被拦时可从文档树手动直达；明天轮转自动接上这篇";
            case "zh_CHT": return "建下一片：只建文檔不打開不計讀，讀滿被攔時可從文檔樹手動直達；明天輪轉自動接上這篇";
            case "en_US":
            default: return "Pre-build next piece: create only, no open, no count — reach it from the doc tree when gated; rotation picks it up tomorrow";
        }
    }
    public get 已建好下一片() {
        switch (this.lang) {
            case "zh_CN": return "已建好下一片，可从文档树打开";
            case "zh_CHT": return "已建好下一片，可從文檔樹打開";
            case "en_US":
            default: return "Next piece created — open it from the doc tree";
        }
    }
    public get 已是最后一片() {
        switch (this.lang) {
            case "zh_CN": return "已是最后一片";
            case "zh_CHT": return "已是最後一片";
            case "en_US":
            default: return "Already the last piece";
        }
    }
    public get 下一片暂未就绪() {
        switch (this.lang) {
            case "zh_CN": return "下一片暂未就绪，稍后再点";
            case "zh_CHT": return "下一片暫未就緒，稍後再點";
            case "en_US":
            default: return "Next piece not ready yet, try again later";
        }
    }
    public get 路线组留点什么() {
        switch (this.lang) {
            case "zh_CN": return "留点什么";
            case "zh_CHT": return "留點什麼";
            case "en_US":
            default: return "Keep something";
        }
    }
    public get 路线片回看() {
        switch (this.lang) {
            case "zh_CN": return "回看：回上一片，不删也不计数";
            case "zh_CHT": return "回看：回上一片，不刪也不計數";
            case "en_US":
            default: return "Back: previous piece, kept, not counted";
        }
    }
    public get 路线组去别处() {
        switch (this.lang) {
            case "zh_CN": return "去别处";
            case "zh_CHT": return "去別處";
            case "en_US":
            default: return "Go elsewhere";
        }
    }
    public get 路线片摘抄() {
        switch (this.lang) {
            case "zh_CN": return "摘抄：选中即摘，去向同书态";
            case "zh_CHT": return "摘抄：選中即摘，去向同書態";
            case "en_US":
            default: return "Digest: same destinations as on a book";
        }
    }
    public get 路线片原书() {
        switch (this.lang) {
            case "zh_CN": return "原书：跳回原书原文处";
            case "zh_CHT": return "原書：跳回原書原文處";
            case "en_US":
            default: return "Source: jump back to the original text";
        }
    }
    public get 路线片制卡() {
        switch (this.lang) {
            case "zh_CN": return "制卡：做闪卡进复习队列，每天占用复习时间";
            case "zh_CHT": return "製卡：做閃卡進複習隊列，每天佔用複習時間";
            case "en_US":
            default: return "Cards: flashcards enter review queue, costing daily time";
        }
    }
    public get 路线片收集提取() {
        switch (this.lang) {
            case "zh_CN": return "收集与提取：归拢片上笔记到新文档";
            case "zh_CHT": return "收集與提取：歸攏片上筆記到新文檔";
            case "en_US":
            default: return "Collect & extract: gather notes into new docs";
        }
    }
    public get 路线片换书() {
        switch (this.lang) {
            case "zh_CN": return "换书：滚筒跳到下一本书";
            case "zh_CHT": return "換書：滾筒跳到下一本書";
            case "en_US":
            default: return "Swap: roller jumps to the next book";
        }
    }
    public get 路线指引摘抄() {
        switch (this.lang) {
            case "zh_CN": return "你在读一篇摘抄";
            case "zh_CHT": return "你在讀一篇摘抄";
            case "en_US":
            default: return "You are on a digest";
        }
    }
    public get 片尾卡复习态() {
        switch (this.lang) {
            case "zh_CN": return "复习中 · 动作已收起";
            case "zh_CHT": return "複習中 · 動作已收起";
            case "en_US":
            default: return "Reviewing · actions hidden";
        }
    }
    public get 路线摘抄送仿写() {
        switch (this.lang) {
            case "zh_CN": return "送仿写：把这篇摘抄送进仿写练习";
            case "zh_CHT": return "送仿寫：把這篇摘抄送進仿寫練習";
            case "en_US":
            default: return "Recite: send this digest to recitation practice";
        }
    }
    public get 路线摘抄回原书() {
        switch (this.lang) {
            case "zh_CN": return "回分片：原文块→片→重切→书，自动降级";
            case "zh_CHT": return "回分片：原文塊→片→重切→書，自動降級";
            case "en_US":
            default: return "Back to source: block → piece → rebuild → book, auto fallback";
        }
    }
    public get 路线摘抄路线图() {
        switch (this.lang) {
            case "zh_CN": return "路线图：看全书摘抄树与批注";
            case "zh_CHT": return "路線圖：看全書摘抄樹與批註";
            case "en_US":
            default: return "Route map: the book's digest tree and comments";
        }
    }
    public get 路线摘抄汇总() {
        switch (this.lang) {
            case "zh_CN": return "摘抄汇总：打开本书摘抄文件夹";
            case "zh_CHT": return "摘抄匯總：打開本書摘抄文件夾";
            case "en_US":
            default: return "Summary: open the book's digest folder";
        }
    }
    public get 路线摘抄再摘抄() {
        switch (this.lang) {
            case "zh_CN": return "再摘抄：摘抄上再摘，落点随「摘抄落点」档";
            case "zh_CHT": return "再摘抄：摘抄上再摘，落點隨「摘抄落點」檔";
            case "en_US":
            default: return "Re-digest: digest a digest; landing follows the digest-landing setting";
        }
    }
    // □2 片尾收束卡（digest 尾卡「再摘抄」钮短标签，长说明走上面路线键）
    public get 再摘抄() {
        switch (this.lang) {
            case "zh_CN": return "再摘抄";
            case "zh_CHT": return "再摘抄";
            case "en_US":
            default: return "Re-digest";
        }
    }
    // □2 片尾收束卡今日配额胶囊（片态头行；readToday/quotaToday 来自滚筒日账）
    public 今日已读N片(read: number, quota: number) {
        switch (this.lang) {
            case "zh_CN": return `今日 ${read}/${quota}`;
            case "zh_CHT": return `今日 ${read}/${quota}`;
            case "en_US":
            default: return `Today ${read}/${quota}`;
        }
    }
    // 出片硬闸统一拦截提示（progpush □1；progfix0922 □7 口径翻新：N=明天续读起点
    // 片号——断点被「下一片」读完宣告推过后按新断点报，未宣告=报当前片。档位=每书日限）
    public 今日已满明天从第N片继续(name: string, quota: number, n: number) {
        switch (this.lang) {
            case "zh_CN": return `《${name}》今日已读满 ${quota} 片，明天从第 ${n} 片继续。想连读可直接打开原书`;
            case "zh_CHT": return `《${name}》今日已讀滿 ${quota} 片，明天從第 ${n} 片繼續。想連讀可直接打開原書`;
            case "en_US":
            default: return `"${name}": today's ${quota}-piece limit reached, resume from piece ${n} tomorrow. To keep reading, open the source doc directly`;
        }
    }
    // □2 片尾收束卡总开关（基础设置域）
    public get 片尾收束卡() {
        switch (this.lang) {
            case "zh_CN": return "片尾收束卡";
            case "zh_CHT": return "片尾收束卡";
            case "en_US":
            default: return "Piece tail action card";
        }
    }
    public get tip设置片尾收束卡() {
        switch (this.lang) {
            case "zh_CN": return "分片与摘抄文档末尾的动作收束卡（需思源 3.8.3+）。关闭后不再新建、不再补插，已有的卡降为一行细静条（可整块删除）；开关切换后已打开的文档下次事务/切换时生效";
            case "zh_CHT": return "分片與摘抄文檔末尾的動作收束卡（需思源 3.8.3+）。關閉後不再新建、不再補插，已有的卡降為一行細靜條（可整塊刪除）；開關切換後已打開的文檔下次事務/切換時生效";
            case "en_US":
            default: return "Action wrap-up card at the end of piece/digest docs (requires SiYuan 3.8.3+). Off: stop creating & retrofitting; existing cards become a thin static bar (deletable); already-open docs update on next transaction/switch";
        }
    }
    public get 路线指引自由() {
        switch (this.lang) {
            case "zh_CN": return "你在任意文档上（自由摘抄）";
            case "zh_CHT": return "你在任意文檔上（自由摘抄）";
            case "en_US":
            default: return "You are on any doc (free digest)";
        }
    }
    public get 路线自由摘抄() {
        switch (this.lang) {
            case "zh_CN": return "摘抄：摘当前文档，非书文本同落摘抄总夹";
            case "zh_CHT": return "摘抄：摘當前文檔，非書文本同落摘抄總夾";
            case "en_US":
            default: return "Digest: digests of non-book text land in the digest hub too";
        }
    }
    public get 路线自由加书() {
        switch (this.lang) {
            case "zh_CN": return "加书：把当前文档加入渐进阅读，开始分片读";
            case "zh_CHT": return "加書：把當前文檔加入漸進閱讀，開始分片讀";
            case "en_US":
            default: return "Add book: register this doc into progressive reading";
        }
    }

    // ---- □18 加书常驻各态浮条：AddBook 知情警告（reasoning review P1）+ 路线指引清单同步（P2）----
    public get 加书警告已注册() {
        switch (this.lang) {
            case "zh_CN": return "⚠ 本书已在渐进阅读中：确认将重置阅读进度，删除现有全部分片并按本次设置重新分片（片内如有手写内容请先转移）";
            case "zh_CHT": return "⚠ 本書已在漸進閱讀中：確認將重置閱讀進度，刪除現有全部分片並按本次設定重新分片（片內如有手寫內容請先轉移）";
            case "en_US":
            default: return "⚠ Already in progressive reading: confirming will reset progress, delete all existing pieces and re-split with current settings (move handwritten notes in pieces first)";
        }
    }
    // ---- □1 目录成书（书=文档集）：AddBook 成书方式选法 ----
    public get 成书方式() {
        switch (this.lang) {
            case "zh_CN": return "成书方式";
            case "zh_CHT": return "成書方式";
            case "en_US":
            default: return "Book source";
        }
    }
    public get 单篇成书() {
        switch (this.lang) {
            case "zh_CN": return "单篇成书";
            case "zh_CHT": return "單篇成書";
            case "en_US":
            default: return "Single document";
        }
    }
    /** {n}=直接子文档数 */
    public get 目录成书篇数() {
        switch (this.lang) {
            case "zh_CN": return "目录成书（{n} 篇）";
            case "zh_CHT": return "目錄成書（{n} 篇）";
            case "en_US":
            default: return "Folder ({n} docs)";
        }
    }
    public get 目录成书说明() {
        switch (this.lang) {
            case "zh_CN": return "子文档即文章，读书顺序=文件树顺序（拖动可调整）；分片挂各自文章下，序号全书连续";
            case "zh_CHT": return "子文檔即文章，讀書順序=文件樹順序（拖動可調整）；分片掛各自文章下，序號全書連續";
            case "en_US":
            default: return "Child docs are articles; reading order follows the doc tree (drag to reorder); pieces mount under their source doc with book-wide numbering";
        }
    }
    public get 单篇成书说明() {
        switch (this.lang) {
            case "zh_CN": return "将本文档自身作为一本书，与现有加书行为一致";
            case "zh_CHT": return "將本文檔自身作為一本書，與現有加書行為一致";
            case "en_US":
            default: return "Treat this document itself as one book, same as the current behavior";
        }
    }
    public get 目录书须自动分片() {
        switch (this.lang) {
            case "zh_CN": return "目录成书依赖自动切分，手动分片已关闭";
            case "zh_CHT": return "目錄成書依賴自動切分，手動分片已關閉";
            case "en_US":
            default: return "Folder books require auto-splitting; manual split is off";
        }
    }
    /** 重划分清旧片期间的反馈（2026-08-31 重划分删旧片，review P2-1） */
    public get 正在重建分片() {
        switch (this.lang) {
            case "zh_CN": return "正在清理旧分片并重建…";
            case "zh_CHT": return "正在清理舊分片並重建…";
            case "en_US":
            default: return "Cleaning old pieces and re-splitting…";
        }
    }
    public get 加书警告已分片() {
        switch (this.lang) {
            case "zh_CN": return "⚠ 本文档是某本书的分片：加书后将作为独立书籍注册，脱离原书的分片序列";
            case "zh_CHT": return "⚠ 本文檔是某本書的分片：加書後將作為獨立書籍註冊，脫離原書的分片序列";
            case "en_US":
            default: return "⚠ This doc is a piece of another book: adding it registers it as an independent book, detached from the original book's piece sequence";
        }
    }
    /** slotmerge □1：写作书加阅读硬拦（互斥警示；与上面 ⚠ 知情警告不同属禁止，
        表单照常显示但提交钮禁用，error 红条区分） */
    public get 加书硬拦写作书() {
        switch (this.lang) {
            case "zh_CN": return "⛔ 该书已是写作书：不能加入渐进阅读，按阅读语义重新分片会摧毁槽位结构（素材与定稿进度）";
            case "zh_CHT": return "⛔ 該書已是寫作書：不能加入漸進閱讀，按閱讀語義重新分片會摧毀槽位結構（素材與定稿進度）";
            case "ja_JP": return "⛔ この本は執筆ブックです：漸進読書には追加できません。読書用の再分割でスロット構造（素材・確定進捗）が破壊されます";
            case "es_ES": return "⛔ Este libro ya es un libro de escritura: no puede agregarse al aprendizaje progresivo; redividirlo con criterio de lectura destruiría su estructura de espacios (material y progreso)";
            case "fr_FR": return "⛔ Ce livre est déjà un livre d'écriture : il ne peut être ajouté à la lecture progressive ; le redécoupage en mode lecture détruirait sa structure d'emplacements (matériel et progression)";
            case "it_IT": return "⛔ Questo libro è già un libro di scrittura: non può essere aggiunto alla lettura progressiva; la risuddivisione in modalità lettura distruggerebbe la struttura degli slot (materiale e avanzamento)";
            case "en_US":
            default: return "⛔ This book is already a writing book: it cannot be added to progressive reading; re-splitting in reading mode would destroy its slot structure (material and finalization progress)";
        }
    }
    /** 巨块知情警告（2026-09-12 有偈品战役极限调研）：分片原子=块，超大块切不开，
        整本书会集中在少数几片里——知情 + 引导拆块/断句，不拦截 */
    public get 加书警告超大块() {
        switch (this.lang) {
            case "zh_CN": return "⚠ 本书有超大段落块（常见于 Word/PDF 导入未断段）：分片按块切分，超大块不会被拆开，整本书可能集中在少数几片里。建议先在文档里把大段落拆开再加书；片内阅读可配合下方「断句」改善";
            case "zh_CHT": return "⚠ 本書有超大段落塊（常見於 Word/PDF 導入未斷段）：分片按塊切分，超大塊不會被拆開，整本書可能集中在少數幾片裡。建議先在文檔裡把大段落拆開再加書；片內閱讀可配合下方「斷句」改善";
            case "en_US":
            default: return "⚠ This book has oversized paragraph blocks (common with Word/PDF imports): pieces are split by block and oversized blocks are never broken up, so the whole book may land in just a few pieces. Consider splitting large paragraphs before adding; the sentence-split option below can improve in-piece reading";
        }
    }
    // ---- □2 物理分卷：巨文档按标题层级切卷（菜单/命令/Dialog/AddBook 巨书建议条）；
    // 沿 □1 三语档模式（zh_CN/zh_CHT/en_US），其余语种落英文兜底 ----
    public get 物理分卷() {
        switch (this.lang) {
            case "zh_CN": return "物理分卷";
            case "zh_CHT": return "物理分卷";
            case "en_US":
            default: return "Split into Volumes";
        }
    }
    public get 物理分卷说明() {
        switch (this.lang) {
            case "zh_CN": return "把长文档按标题切分为多个子文档，便于查阅与保存。原文档保留为目录壳，正文移入各卷";
            case "zh_CHT": return "把長文檔按標題切分為多個子文檔，便於查閱與保存。原文檔保留為目錄殼，正文移入各卷";
            case "en_US":
            default: return "Split a long doc into child docs by headings for easier browsing and storage. The original doc stays as the folder shell; its content moves into volumes";
        }
    }
    /** □1 卷落点校验失配中止提示（飞书 2026-10 数据丢失事故防线）：建卷后逐卷验落点，
     *  失配立即中止不动原文——此文案=用户看到的行动指引（Dialog 依 VOL_LANDING_MISMATCH
     *  前缀识别推 toast，非通用失败文案） */
    public get 卷落点异常已中止() {
        switch (this.lang) {
            case "zh_CN": return "卷落点异常已中止，原文未动。已创建的卷可能在笔记本根部同名文档下，可手动移回；建议将书重命名后再试";
            case "zh_CHT": return "卷落點異常已中止，原文未動。已創建的卷可能在筆記本根部同名文檔下，可手動移回；建議將書重命名後再試";
            case "en_US":
            default: return "Volume landing mismatch, aborted — the original doc is untouched. Created volumes may sit under a same-named doc at the notebook root and can be moved back manually; renaming the book and retrying is recommended";
        }
    }
    public get 每卷字数上限() {
        switch (this.lang) {
            case "zh_CN": return "每卷字数上限";
            case "zh_CHT": return "每卷字數上限";
            case "en_US":
            default: return "Max chars per volume";
        }
    }
    /** 滑块档位单位（20万/30万…与数字拼接） */
    public get 万字() {
        switch (this.lang) {
            case "zh_CN": return "万";
            case "zh_CHT": return "萬";
            case "en_US":
            default: return "0k";
        }
    }
    public get 卷预览() {
        switch (this.lang) {
            case "zh_CN": return "卷预览";
            case "zh_CHT": return "卷預覽";
            case "en_US":
            default: return "Volume preview";
        }
    }
    /** {n}=预览卷数 */
    public get 切分为N卷() {
        switch (this.lang) {
            case "zh_CN": return "切分为 {n} 卷";
            case "zh_CHT": return "切分為 {n} 卷";
            case "en_US":
            default: return "Split into {n} volumes";
        }
    }
    /** {t}=全书字数 {m}=当前上限（万）——空态带数字行动导向（09-17 反馈改：旧文案无数字被误读成坏了） */
    public get 无需分卷() {
        switch (this.lang) {
            case "zh_CN": return "全书 {t} 字，一卷装得下（当前上限 {m} 万字），无需分卷";
            case "zh_CHT": return "全書 {t} 字，一卷裝得下（當前上限 {m} 萬字），無需分卷";
            case "en_US":
            default: return "The whole doc ({t} chars) fits in a single volume under the current cap ({m}0k) — no split needed";
        }
    }
    /** 无需分卷的调细建议句——仅当存在更低档可调时渲染（小书 ≤10 万时调低上限是死建议） */
    public get 无需分卷调细提示() {
        switch (this.lang) {
            case "zh_CN": return "。想拆得更细：调低每卷字数上限，或勾选更深的标题级";
            case "zh_CHT": return "。想拆得更細：調低每卷字數上限，或勾選更深的標題層級";
            case "en_US":
            default: return ". For smaller volumes: lower the cap or check deeper heading levels";
        }
    }
    // ============ □4 结构切分模式（09-17 分卷帖鸟诉求：一编一卷/每 N 个标题一卷） ============
    public get 切分方式() {
        switch (this.lang) {
            case "zh_CN": return "切分方式";
            case "zh_CHT": return "切分方式";
            case "en_US":
            default: return "Split by";
        }
    }
    public get 按体量() {
        switch (this.lang) {
            case "zh_CN": return "按体量";
            case "zh_CHT": return "按體量";
            case "en_US":
            default: return "Size";
        }
    }
    public get 按结构() {
        switch (this.lang) {
            case "zh_CN": return "按结构";
            case "zh_CHT": return "按結構";
            case "en_US":
            default: return "Structure";
        }
    }
    public get 每卷标题数() {
        switch (this.lang) {
            case "zh_CN": return "每卷标题数";
            case "zh_CHT": return "每卷標題數";
            case "en_US":
            default: return "Headings per volume";
        }
    }
    public get 结构模式提示() {
        switch (this.lang) {
            case "zh_CN": return "每卷固定段数，N=1 即一编一卷；前置内容（目录、序言）自动单独成卷；超参考体量仅标黄，不按字数拆";
            case "zh_CHT": return "每卷固定段數，N=1 即一編一卷；前置內容（目錄、序言）自動單獨成卷；超參考體量僅標黃，不按字數拆";
            case "en_US":
            default: return "A fixed number of sections per volume (N=1 = one part per volume); leading front-matter (TOC, prefaces) becomes its own volume; oversized volumes are only tinted, never split by char count";
        }
    }
    /** {c}=所选级标题总数 {n}=每卷标题数——结构模式的无需分卷空态 */
    public get 无需分卷结构() {
        switch (this.lang) {
            case "zh_CN": return "全书共 {c} 个所选标题，每 {n} 个一卷只够 1 卷，无需分卷。想拆开：调小每卷标题数";
            case "zh_CHT": return "全書共 {c} 個所選標題，每 {n} 個一卷只夠 1 卷，無需分卷。想拆開：調小每卷標題數";
            case "en_US":
            default: return "Only {c} headings at the selected level(s) — {n} per volume still fits in one, no split needed. To split: lower headings per volume";
        }
    }
    public get 切分中() {
        switch (this.lang) {
            case "zh_CN": return "切分中…";
            case "zh_CHT": return "切分中…";
            case "en_US":
            default: return "Splitting…";
        }
    }
    public get 切分完成即将加书() {
        switch (this.lang) {
            case "zh_CN": return "切分完成，即将打开加书弹窗";
            case "zh_CHT": return "切分完成，即將打開加書彈窗";
            case "en_US":
            default: return "Split done — opening the add-book dialog";
        }
    }
    public get 本文档已有子文档() {
        switch (this.lang) {
            case "zh_CN": return "⚠ 本文档已有子文档（或上次切分的残留卷）：请先在文件树清理后再分卷；若本就是目录结构，直接关闭本弹窗，去「加入渐进阅读」选「目录成书」";
            case "zh_CHT": return "⚠ 本文檔已有子文檔（或上次切分的殘留卷）：請先在文件樹清理後再分卷；若本就是目錄結構，直接關閉本彈窗，去「加入漸進閱讀」選「目錄成書」";
            case "en_US":
            default: return "⚠ This doc already has child docs (or leftover volumes from a previous split): clean them up in the doc tree first. If it is already a folder structure, close this dialog and use \"Add to progressive reading\" with the folder mode";
        }
    }
    public get 切分须知() {
        switch (this.lang) {
            case "zh_CN": return "确认后：① 逐卷建子文档（按 Markdown 复制，个别特殊块样式可能简化）② 清空原文档正文（可从文件历史恢复）③ 自动打开加书弹窗。已是渐进书籍的会按新结构重新分片（阅读进度重置）";
            case "zh_CHT": return "確認後：① 逐卷建子文檔（按 Markdown 複製，個別特殊塊樣式可能簡化）② 清空原文檔正文（可從文件歷史恢復）③ 自動打開加書彈窗。已是漸進書籍的會按新結構重新分片（閱讀進度重置）";
            case "en_US":
            default: return "On confirm: ① create volume child docs one by one (Markdown copy; a few exotic blocks may lose styling) ② clear the original doc's content (recoverable from file history) ③ open the add-book dialog. A doc already registered as a book gets re-split on the new structure (reading progress resets)";
        }
    }
    public get 巨书建议分卷() {
        switch (this.lang) {
            case "zh_CN": return "⚠ 本书超 50 万字：建议先「物理分卷」（文档树右键本文档）切成多个小卷再加书，打开与保存更快";
            case "zh_CHT": return "⚠ 本書超 50 萬字：建議先「物理分卷」（文檔樹右鍵本文檔）切成多個小卷再加書，打開與保存更快";
            case "en_US":
            default: return "⚠ This book exceeds 500k chars: consider \"Split into Volumes\" first (right-click the doc in the tree) so opening and saving stay fast";
        }
    }
    /** {n}=卷数 {c}=总字数（合计行） */
    public get 共N卷C字() {
        switch (this.lang) {
            case "zh_CN": return "共 {n} 卷 · {c} 字";
            case "zh_CHT": return "共 {n} 卷 · {c} 字";
            case "en_US":
            default: return "{n} volumes · {c} chars";
        }
    }
    public get 路线书加书() {
        switch (this.lang) {
            case "zh_CN": return "加书：把其他文档加入渐进阅读（对本书确认会重置进度）";
            case "zh_CHT": return "加書：把其他文檔加入漸進閱讀（對本書確認會重置進度）";
            case "en_US":
            default: return "Add book: register another doc into progressive reading (confirming on this book resets its progress)";
        }
    }
    public get 路线片加书() {
        switch (this.lang) {
            case "zh_CN": return "加书：把本片文档注册为独立书籍继续深读";
            case "zh_CHT": return "加書：把本片文檔註冊為獨立書籍繼續深讀";
            case "en_US":
            default: return "Add book: register this piece as an independent book to read deeper";
        }
    }

    // ---- digestpool □2 路线指引静态清单翻新（A 方案）：四态 +11 条，补 freepool/附属卡/□1
    // 池扩容后的能力面；沿路线族三语档（zh_CN/zh_CHT/en_US），其余语种落英文兜底 ----
    public get 路线摘抄继续读() {
        switch (this.lang) {
            case "zh_CN": return "继续读：回源书断点继续读";
            case "zh_CHT": return "繼續讀：回源書斷點繼續讀";
            case "en_US":
            default: return "Continue: resume reading at the source book's breakpoint";
        }
    }
    public get 路线摘抄复访() {
        switch (this.lang) {
            case "zh_CN": return "复访：安排这条摘抄的定期回看";
            case "zh_CHT": return "復訪：安排這條摘抄的定期回看";
            case "en_US":
            default: return "Revisit: schedule periodic reviews for this digest";
        }
    }
    public get 路线摘抄附属卡() {
        switch (this.lang) {
            case "zh_CN": return "附属卡：复习源书摘抄产生的闪卡";
            case "zh_CHT": return "附屬卡：複習源書摘抄產生的閃卡";
            case "en_US":
            default: return "Attached cards: review the source book's flashcards";
        }
    }
    public get 路线摘抄换书() {
        switch (this.lang) {
            case "zh_CN": return "换书：切换到滚筒里的下一本书";
            case "zh_CHT": return "換書：切換到滾筒裡的下一本書";
            case "en_US":
            default: return "Swap: rotation moves on to the next book";
        }
    }
    public get 路线摘抄制卡与收集() {
        switch (this.lang) {
            case "zh_CN": return "制卡与收集：把这条摘抄制成闪卡或复制进收集文件";
            case "zh_CHT": return "制卡與收集：把這條摘抄製成閃卡或複製進收集文件";
            case "en_US":
            default: return "Cards & collect: turn this digest into flashcards or copy it into the collection file";
        }
    }
    public get 路线自由整摘() {
        switch (this.lang) {
            case "zh_CN": return "整篇摘抄：整篇收进摘抄库";
            case "zh_CHT": return "整篇摘抄：整篇收進摘抄庫";
            case "en_US":
            default: return "Whole digest: save the whole doc into the digest library";
        }
    }
    public get 路线自由断句() {
        switch (this.lang) {
            case "zh_CN": return "就地断句：把这篇切成小片就地学";
            case "zh_CHT": return "就地斷句：把這篇切成小片就地學";
            case "en_US":
            default: return "Split in place: cut this doc into small pieces to learn here";
        }
    }
    public get 路线自由关联摘抄() {
        switch (this.lang) {
            case "zh_CN": return "关联摘抄：看这篇被摘过哪些";
            case "zh_CHT": return "關聯摘抄：看這篇被摘過哪些";
            case "en_US":
            default: return "Linked digests: see what has been digested from this doc";
        }
    }
    public get 路线自由目录() {
        switch (this.lang) {
            case "zh_CN": return "打开目录：弹这篇的目录浮层";
            case "zh_CHT": return "打開目錄：彈這篇的目錄浮層";
            case "en_US":
            default: return "Contents: open this doc's table of contents";
        }
    }
    public get 路线片仿写() {
        switch (this.lang) {
            case "zh_CN": return "仿写本片：拿这片开练仿写";
            case "zh_CHT": return "仿寫本片：拿這片開練仿寫";
            case "en_US":
            default: return "Recite: practice writing with this piece";
        }
    }
    public get 路线书换书() {
        switch (this.lang) {
            case "zh_CN": return "换书：切换到滚筒里的下一本书";
            case "zh_CHT": return "換書：切換到滾筒裡的下一本書";
            case "en_US":
            default: return "Swap: rotation moves on to the next book";
        }
    }
    /** digestpool □2 顺带项：平铺区「继续读」格内短标签（□10 规格 2-6 字）；
        长说明保留在 FLAT_TIPS 全名层与首行 tooltip（两处仍用 继续读 getter） */
    public get 继续读短() {
        switch (this.lang) {
            case "zh_CN": return "继续读";
            case "zh_CHT": return "繼續讀";
            case "en_US":
            default: return "Continue";
        }
    }

    // ---- 路线指引·仿写联动页脚（书态专属）：说明行 + 动作按钮（未装 toast / 已装转发命令）。
    // 三语档跟随路线指引家族（路线书加书等同款），其余语种落英文兜底 ----
    public get 仿写联动() {
        switch (this.lang) {
            case "zh_CN": return "仿写联动";
            case "zh_CHT": return "仿寫聯動";
            case "en_US":
            default: return "Recite integration";
        }
    }
    public get 仿写联动说明() {
        switch (this.lang) {
            case "zh_CN": return "把本书设为仿写练习的原文：设为后在书中打字插入的块即批注，可抽取仿写、对比原文";
            case "zh_CHT": return "把本書設為仿寫練習的原文：設為後在書中打字插入的塊即批註，可抽取仿寫、對比原文";
            case "en_US":
            default: return "Set this book as the recite source: blocks you type in the book become annotations — extract and compare from there";
        }
    }
    public get 设为仿写原文() {
        switch (this.lang) {
            case "zh_CN": return "设为仿写原文";
            case "zh_CHT": return "設為仿寫原文";
            case "en_US":
            default: return "Set as recite source";
        }
    }
    public get 删除仿写模式() {
        switch (this.lang) {
            case "zh_CN": return "删除仿写模式";
            case "zh_CHT": return "刪除仿寫模式";
            case "en_US":
            default: return "Remove practice mode";
        }
    }
    public get 未安装仿写提示() {
        switch (this.lang) {
            case "zh_CN": return "未安装「仿写练习」插件，可在集市安装后使用";
            case "zh_CHT": return "未安裝「仿寫練習」插件，可在集市安裝後使用";
            case "en_US":
            default: return "Recite Practice is not installed. Install it from the marketplace first.";
        }
    }

    public get 番茄插件未启用() {
        switch (this.lang) {
            case "zh_CN": return "「番茄笔记」插件未启用，划线总览不可用";
            case "zh_CHT": return "「番茄筆記」插件未啟用，划線總覽不可用";
            case "ja_JP": return "「トマトノート」プラグインが無効です";
            case "en_US":
            default: return "Tomato Notes plugin is disabled";
        }
    }
    public get 仿写插件版本过旧() {
        switch (this.lang) {
            case "zh_CN": return "仿写练习插件版本过旧（无定向练习入口），请升级后重试；刚建的副本已保留";
            case "zh_CHT": return "仿寫練習插件版本過舊（無定向練習入口），請升級後重試；剛建的副本已保留";
            case "en_US":
            default: return "Recite Practice is too old (missing the targeted-practice entry). Please upgrade; the copy just created is kept.";
        }
    }

    public get 摘抄目录未就绪请重试() {
        switch (this.lang) {
            case "zh_CN": return "摘抄目录未就绪（索引建立中），请稍后重试";
            case "zh_CHT": return "摘抄目錄未就緒（索引建立中），請稍後重試";
            case "en_US":
            default: return "The digest folder is not ready (index building). Please retry shortly.";
        }
    }

    // ---- 番茄钟设置面板翻新（2026-08-30 spec 2026-08-29-2259 □2）：短标签 + 帮助行 ----
    public get 番茄钟时长() {
        switch (this.lang) {
            case "zh_CN": return "番茄钟时长";
            case "zh_CHT": return "番茄鐘時長";
            case "es_ES": return "Duración del pomodoro";
            case "fr_FR": return "Durée du pomodoro";
            case "ja_JP": return "ポモドーロの長さ";
            case "en_US":
            default: return "Pomodoro duration";
        }
    }
    public get 番茄钟时长帮助() {
        switch (this.lang) {
            case "zh_CN": return "点选常用时长，或添加自定义分钟数（1~240 分钟）；最多 {max} 档，每档在状态栏占一个图标";
            case "zh_CHT": return "點選常用時長，或添加自訂分鐘數（1~240 分鐘）；最多 {max} 檔，每檔在狀態欄佔一個圖標";
            case "es_ES": return "Seleccione duraciones habituales o añada minutos personalizados (1~240 min); {max} como máximo, cada una ocupa un icono en la barra de estado";
            case "fr_FR": return "Sélectionnez des durées courantes ou ajoutez des minutes personnalisées (1~240 min) ; {max} au maximum, chacune occupe une icône dans la barre d'état";
            case "ja_JP": return "よく使う長さを選択、またはカスタムの分数を追加（1~240分）。最大 {max} 個で、各長さがステータスバーのアイコンを1つ占めます";
            case "en_US":
            default: return "Pick common durations or add custom minutes (1~240 min); up to {max}, each occupies a status bar icon";
        }
    }
    public get 自动循环帮助() {
        switch (this.lang) {
            case "zh_CN": return "工作结束自动进入休息，休息结束回到工作";
            case "zh_CHT": return "工作結束自動進入休息，休息結束回到工作";
            case "es_ES": return "Pasa al descanso automáticamente al terminar el trabajo y vuelve al trabajo al terminar el descanso";
            case "fr_FR": return "Passe automatiquement en pause à la fin du travail et revient au travail à la fin de la pause";
            case "ja_JP": return "作業終了後に自動的に休憩へ移り、休憩終了後に作業へ戻ります";
            case "en_US":
            default: return "Switch to break automatically when work ends, and back to work when break ends";
        }
    }
    // confgather2 期2 A2+A3（2026-09-17 bear 拍板收折叠）：番茄钟域「背景图与随机视频」折叠区标题
    // ——付费+极低频（明/暗背景+透明度 VIP 三行+随机视频 URL 行）
    public get 背景图与随机视频() {
        switch (this.lang) {
            case "zh_CN": return "背景图与随机视频";
            case "zh_CHT": return "背景圖與隨機影片";
            case "es_ES": return "Fondos y vídeo aleatorio";
            case "fr_FR": return "Arrière-plans et vidéo aléatoire";
            case "ja_JP": return "背景画像とランダム動画";
            case "en_US":
            default: return "Backgrounds & random video";
        }
    }
    public get 随机视频帮助() {
        switch (this.lang) {
            case "zh_CN": return "填思源文档名（不带路径与后缀），到点时从该文档及子文档中随机挑一个视频播放";
            case "zh_CHT": return "填思源文檔名（不帶路徑與後綴），到點時從該文檔及子文檔中隨機挑一個視頻播放";
            case "es_ES": return "Introduzca el nombre de un documento de SiYuan (sin ruta ni extensión); al terminar, se reproducirá un vídeo elegido al azar de ese documento y sus subdocumentos";
            case "fr_FR": return "Saisissez le nom d'un document SiYuan (sans chemin ni extension) ; à la fin, une vidéo sera choisie au hasard parmi ce document et ses sous-documents";
            case "ja_JP": return "思源のドキュメント名（パスと拡張子は不要）を入力。時間になると、そのドキュメントとサブドキュメントから動画を1本ランダムに再生します";
            case "en_US":
            default: return "Enter a SiYuan document name (no path or extension); when time is up, a video is picked at random from that document and its sub-documents";
        }
    }
    public get 明亮模式背景() {
        switch (this.lang) {
            case "zh_CN": return "明亮模式背景";
            case "zh_CHT": return "明亮模式背景";
            case "es_ES": return "Fondo en modo claro";
            case "fr_FR": return "Arrière-plan en mode clair";
            case "ja_JP": return "ライトモードの背景";
            case "en_US":
            default: return "Light mode background";
        }
    }
    public get 明亮模式背景帮助() {
        switch (this.lang) {
            case "zh_CN": return "计时中显示的背景图（浅色主题用）；可用「选择文件」把本地图片存进思源 assets，或直接填 http(s) 链接/站内路径";
            case "zh_CHT": return "計時中顯示的背景圖（淺色主題用）；可用「選擇檔案」把本機圖片存進思源 assets，或直接填 http(s) 連結/站內路徑";
            case "es_ES": return "Imagen de fondo durante la temporización (tema claro); use «Elegir archivo» para guardar una imagen local en assets de SiYuan, o introduzca un enlace http(s) o una ruta interna";
            case "fr_FR": return "Image d'arrière-plan pendant le chronomètre (thème clair) ; utilisez « Choisir un fichier » pour enregistrer une image locale dans les assets de SiYuan, ou saisissez un lien http(s) ou un chemin interne";
            case "ja_JP": return "計時中に表示する背景画像（ライトテーマ用）。「ファイルを選択」でローカル画像を思源の assets に保存するか、http(s) リンクまたは内部パスを直接入力できます";
            case "en_US":
            default: return "Background image shown while timing (for the light theme); use \"Choose file\" to store a local image into SiYuan assets, or enter an http(s) link or an in-app path";
        }
    }
    public get 黑暗模式背景() {
        switch (this.lang) {
            case "zh_CN": return "黑暗模式背景";
            case "zh_CHT": return "黑暗模式背景";
            case "es_ES": return "Fondo en modo oscuro";
            case "fr_FR": return "Arrière-plan en mode sombre";
            case "ja_JP": return "ダークモードの背景";
            case "en_US":
            default: return "Dark mode background";
        }
    }
    public get 黑暗模式背景帮助() {
        switch (this.lang) {
            case "zh_CN": return "计时中显示的背景图（深色主题用），配置方式同上";
            case "zh_CHT": return "計時中顯示的背景圖（深色主題用），設定方式同上";
            case "es_ES": return "Imagen de fondo durante la temporización (tema oscuro); se configura igual que la anterior";
            case "fr_FR": return "Image d'arrière-plan pendant le chronomètre (thème sombre) ; se configure comme la précédente";
            case "ja_JP": return "計時中に表示する背景画像（ダークテーマ用）。設定方法は上と同じ";
            case "en_US":
            default: return "Background image shown while timing (for the dark theme); configured the same way as above";
        }
    }
    public get 背景图透明度帮助() {
        switch (this.lang) {
            case "zh_CN": return "拖动滑块调整计时中背景图的浓淡，拖动时全屏实时预览；0%=全透明（相当于无背景），100%=完全不透明";
            case "zh_CHT": return "拖動滑桿調整計時中背景圖的濃淡，拖動時全螢幕即時預覽；0%=全透明（相當於無背景），100%=完全不透明";
            case "es_ES": return "Arrastre el control deslizante para ajustar la intensidad del fondo durante la temporización, con vista previa en pantalla completa en tiempo real; 0% = totalmente transparente (sin fondo), 100% = totalmente opaco";
            case "fr_FR": return "Faites glisser le curseur pour ajuster l'intensité de l'arrière-plan pendant le chronomètre, avec un aperçu plein écran en temps réel ; 0 % = totalement transparent (aucun fond), 100 % = totalement opaque";
            case "ja_JP": return "スライダーをドラッグして計時中の背景の濃さを調整します。ドラッグ中は全画面でリアルタイムにプレビューされます。0%=完全に透明（背景なし）、100%=完全不透明";
            case "en_US":
            default: return "Drag the slider to adjust the background intensity while timing, with a live full-screen preview while dragging; 0% = fully transparent (no background), 100% = fully opaque";
        }
    }
    public get 添加() {
        switch (this.lang) {
            case "zh_CN": return "添加";
            case "zh_CHT": return "添加";
            case "es_ES": return "Añadir";
            case "fr_FR": return "Ajouter";
            case "ja_JP": return "追加";
            case "en_US":
            default: return "Add";
        }
    }
    public get 自定义分钟数() {
        switch (this.lang) {
            case "zh_CN": return "自定义分钟数";
            case "zh_CHT": return "自訂分鐘數";
            case "es_ES": return "Minutos personalizados";
            case "fr_FR": return "Minutes personnalisées";
            case "ja_JP": return "カスタム分数";
            case "en_US":
            default: return "Custom minutes";
        }
    }
    // ── 提示音选择化（□3）：下拉行短标签/音色名/试听/选文件/校验/toast/帮助 ──
    public get 提示音() {
        switch (this.lang) {
            case "zh_CN": return "提示音";
            case "zh_CHT": return "提示音";
            case "es_ES": return "Sonido de aviso";
            case "fr_FR": return "Son d'alerte";
            case "ja_JP": return "通知音";
            case "en_US":
            default: return "Notice sound";
        }
    }
    public get 提示音帮助() {
        switch (this.lang) {
            case "zh_CN": return "到点时播放的声音；选「自定义」后可填 http(s) 链接，或用「选择文件」把本地音频存进思源 assets";
            case "zh_CHT": return "到點時播放的聲音；選「自訂」後可填 http(s) 連結，或用「選擇檔案」把本地音訊存進思源 assets";
            case "es_ES": return "Sonido que se reproduce al terminar; con «Personalizado» puede introducir un enlace http(s) o usar «Elegir archivo» para guardar el audio local en assets de SiYuan";
            case "fr_FR": return "Son joué à la fin du temps ; avec « Personnalisé », saisissez un lien http(s) ou utilisez « Choisir un fichier » pour enregistrer l'audio local dans les assets de SiYuan";
            case "ja_JP": return "時間になると再生される音。「カスタム」では http(s) リンクを入力するか、「ファイルを選択」でローカル音声を思源の assets に保存できます";
            case "en_US":
            default: return "Sound played when time is up; pick \"Custom\" to enter an http(s) link, or use \"Choose file\" to store a local audio into SiYuan assets";
        }
    }
    public get 提示音默认() {
        switch (this.lang) {
            case "zh_CN": return "默认（双音）";
            case "zh_CHT": return "預設（雙音）";
            case "es_ES": return "Predeterminado (doble tono)";
            case "fr_FR": return "Par défaut (double ton)";
            case "ja_JP": return "デフォルト（2 音）";
            case "en_US":
            default: return "Default (ding-dong)";
        }
    }
    public get 提示音清脆铃() {
        switch (this.lang) {
            case "zh_CN": return "清脆铃";
            case "zh_CHT": return "清脆鈴";
            case "es_ES": return "Campana nítida";
            case "fr_FR": return "Cloche claire";
            case "ja_JP": return "澄んだベル";
            case "en_US":
            default: return "Crisp bell";
        }
    }
    public get 提示音柔和钟() {
        switch (this.lang) {
            case "zh_CN": return "柔和钟声";
            case "zh_CHT": return "柔和鐘聲";
            case "es_ES": return "Campana suave";
            case "fr_FR": return "Carillon doux";
            case "ja_JP": return "柔らかい鐘";
            case "en_US":
            default: return "Soft chime";
        }
    }
    public get 提示音木鱼() {
        switch (this.lang) {
            case "zh_CN": return "木鱼双敲";
            case "zh_CHT": return "木魚雙敲";
            case "es_ES": return "Bloque de madera";
            case "fr_FR": return "Bloc de bois";
            case "ja_JP": return "木魚";
            case "en_US":
            default: return "Woodblock";
        }
    }
    public get 自定义() {
        switch (this.lang) {
            case "zh_CN": return "自定义";
            case "zh_CHT": return "自訂";
            case "es_ES": return "Personalizado";
            case "fr_FR": return "Personnalisé";
            case "ja_JP": return "カスタム";
            case "en_US":
            default: return "Custom";
        }
    }
    public get 试听() {
        switch (this.lang) {
            case "zh_CN": return "试听";
            case "zh_CHT": return "試聽";
            case "es_ES": return "Escuchar";
            case "fr_FR": return "Écouter";
            case "ja_JP": return "試聴";
            case "en_US":
            default: return "Preview";
        }
    }
    public get 选择文件() {
        switch (this.lang) {
            case "zh_CN": return "选择文件…";
            case "zh_CHT": return "選擇檔案…";
            case "es_ES": return "Elegir archivo…";
            case "fr_FR": return "Choisir un fichier…";
            case "ja_JP": return "ファイルを選択…";
            case "en_US":
            default: return "Choose file…";
        }
    }
    public get 提示音地址无效() {
        switch (this.lang) {
            case "zh_CN": return "地址需以 http(s):// 或 / 开头；本地音频请用「选择文件」上传（浏览器安全策略不允许直接引用本机路径）";
            case "zh_CHT": return "位址需以 http(s):// 或 / 開頭；本地音訊請用「選擇檔案」上傳（瀏覽器安全策略不允許直接引用本機路徑）";
            case "es_ES": return "La dirección debe empezar por http(s):// o / ; para audio local use «Elegir archivo» (la política del navegador no permite rutas locales directas)";
            case "fr_FR": return "L'adresse doit commencer par http(s):// ou / ; pour un audio local, utilisez « Choisir un fichier » (le navigateur interdit les chemins locaux directs)";
            case "ja_JP": return "アドレスは http(s):// または / で始まる必要があります。ローカル音声は「ファイルを選択」でアップロードしてください（ブラウザーのセキュリティ上、ローカルパスの直接参照は不可）";
            case "en_US":
            default: return "Address must start with http(s):// or / ; for local audio use \"Choose file\" (browser security forbids direct local paths)";
        }
    }
    public get 提示音播放失败() {
        switch (this.lang) {
            case "zh_CN": return "提示音播放失败，请检查自定义地址";
            case "zh_CHT": return "提示音播放失敗，請檢查自訂位址";
            case "es_ES": return "No se pudo reproducir el aviso; compruebe la dirección personalizada";
            case "fr_FR": return "Échec de lecture du son d'alerte ; vérifiez l'adresse personnalisée";
            case "ja_JP": return "通知音の再生に失敗しました。カスタムアドレスを確認してください";
            case "en_US":
            default: return "Failed to play the notice sound; check the custom address";
        }
    }
    public get 提示音上传失败() {
        switch (this.lang) {
            case "zh_CN": return "音频上传失败，请重试";
            case "zh_CHT": return "音訊上傳失敗，請重試";
            case "es_ES": return "No se pudo subir el audio; inténtelo de nuevo";
            case "fr_FR": return "Échec de l'envoi de l'audio ; réessayez";
            case "ja_JP": return "音声のアップロードに失敗しました。再試行してください";
            case "en_US":
            default: return "Failed to upload the audio; please retry";
        }
    }
    public get 提示音文件类型不支持() {
        switch (this.lang) {
            case "zh_CN": return "请选择音频文件（mp3、wav、ogg、m4a 等）";
            case "zh_CHT": return "請選擇音訊檔案（mp3、wav、ogg、m4a 等）";
            case "es_ES": return "Elija un archivo de audio (mp3, wav, ogg, m4a, …)";
            case "fr_FR": return "Choisissez un fichier audio (mp3, wav, ogg, m4a, …)";
            case "ja_JP": return "音声ファイルを選択してください（mp3、wav、ogg、m4a など）";
            case "en_US":
            default: return "Please choose an audio file (mp3, wav, ogg, m4a, …)";
        }
    }
    // ── 提示音播放加固（09-16）：blocked 兜底钮/自动播放拦截引导 toast ──
    public get 播放提示音() {
        switch (this.lang) {
            case "zh_CN": return "播放提示音";
            case "zh_CHT": return "播放提示音";
            case "es_ES": return "Reproducir el aviso";
            case "fr_FR": return "Lire le son d'alerte";
            case "ja_JP": return "通知音を再生";
            case "en_US":
            default: return "Play the notice sound";
        }
    }
    public get 提示音被浏览器拦截() {
        switch (this.lang) {
            case "zh_CN": return "提示音被浏览器自动播放限制拦下；点击页面任意位置一次，下一轮即可恢复";
            case "zh_CHT": return "提示音被瀏覽器自動播放限制攔下；點擊頁面任意位置一次，下一輪即可恢復";
            case "es_ES": return "El navegador bloqueó el sonido (reproducción automática); haga clic una vez en la página y volverá en la siguiente ronda";
            case "fr_FR": return "Le son a été bloqué par le navigateur (lecture automatique) ; cliquez une fois sur la page et il reviendra au prochain tour";
            case "ja_JP": return "サウンドがブラウザーの自動再生制限でブロックされました。ページのどこかを一度クリックすると、次のラウンドから復帰します";
            case "en_US":
            default: return "The sound was blocked by the browser autoplay policy; click anywhere on the page once and it will return next round";
        }
    }
    // ── 背景图自定义（□4）：空态/占位/校验/toast ──
    public get 背景未设置() {
        switch (this.lang) {
            case "zh_CN": return "未设置";
            case "zh_CHT": return "未設定";
            case "es_ES": return "No fijado";
            case "fr_FR": return "Non défini";
            case "ja_JP": return "未設定";
            case "en_US":
            default: return "Not set";
        }
    }
    public get 背景图片失效() {
        switch (this.lang) {
            case "zh_CN": return "图片失效";
            case "zh_CHT": return "圖片失效";
            case "es_ES": return "Rota";
            case "fr_FR": return "Cassée";
            case "ja_JP": return "読込失敗";
            case "en_US":
            default: return "Broken";
        }
    }
    public get 背景未设置占位() {
        switch (this.lang) {
            case "zh_CN": return "未设置，计时中无背景";
            case "zh_CHT": return "未設定，計時中無背景";
            case "es_ES": return "Sin configurar: no hay fondo durante la temporización";
            case "fr_FR": return "Non défini : aucun arrière-plan pendant le chronomètre";
            case "ja_JP": return "未設定：計時中の背景なし";
            case "en_US":
            default: return "Not set; no background while timing";
        }
    }
    public get 背景地址无效() {
        switch (this.lang) {
            case "zh_CN": return "地址需以 http(s):// 或 / 开头；本地图片请用「选择文件」上传（浏览器安全策略不允许直接引用本机路径）";
            case "zh_CHT": return "地址需以 http(s):// 或 / 開頭；本機圖片請用「選擇檔案」上傳（瀏覽器安全策略不允許直接引用本機路徑）";
            case "es_ES": return "La dirección debe empezar por http(s):// o / ; para imágenes locales use «Elegir archivo» (la política del navegador no permite rutas locales directas)";
            case "fr_FR": return "L'adresse doit commencer par http(s):// ou / ; pour une image locale, utilisez « Choisir un fichier » (le navigateur interdit les chemins locaux directs)";
            case "ja_JP": return "アドレスは http(s):// または / で始める必要があります。ローカル画像は「ファイルを選択」でアップロードしてください（ブラウザのセキュリティポリシーによりローカルパスは直接参照できません）";
            case "en_US":
            default: return "The address must start with http(s):// or / ; use \"Choose file\" to upload a local image (browser security policy blocks local paths)";
        }
    }
    public get 背景文件类型不支持() {
        switch (this.lang) {
            case "zh_CN": return "请选择图片文件（png、jpg、webp、gif 等）";
            case "zh_CHT": return "請選擇圖片檔案（png、jpg、webp、gif 等）";
            case "es_ES": return "Elija un archivo de imagen (png, jpg, webp, gif, …)";
            case "fr_FR": return "Choisissez un fichier image (png, jpg, webp, gif, …)";
            case "ja_JP": return "画像ファイルを選択してください（png、jpg、webp、gif など）";
            case "en_US":
            default: return "Please choose an image file (png, jpg, webp, gif, …)";
        }
    }
    public get 背景上传失败() {
        switch (this.lang) {
            case "zh_CN": return "图片上传失败，请重试";
            case "zh_CHT": return "圖片上傳失敗，請重試";
            case "es_ES": return "No se pudo subir la imagen; inténtelo de nuevo";
            case "fr_FR": return "Échec de l'envoi de l'image ; réessayez";
            case "ja_JP": return "画像のアップロードに失敗しました。再試行してください";
            case "en_US":
            default: return "Failed to upload the image; please retry";
        }
    }

    // ── 导出工作空间设置分区翻新（2026-08-30，spec docs/tomato-export-settings-revamp.md）──
    public get 导出范围() {
        switch (this.lang) {
            case "zh_CN": return "导出范围";
            case "zh_CHT": return "導出範圍";
            case "es_ES": return "Ámbito de exportación";
            case "fr_FR": return "Périmètre d'export";
            case "ja_JP": return "エクスポート範囲";
            case "en_US":
            default: return "Export scope";
        }
    }
    public get 导出目录() {
        switch (this.lang) {
            case "zh_CN": return "导出目录";
            case "zh_CHT": return "導出目錄";
            case "es_ES": return "Carpeta de exportación";
            case "fr_FR": return "Dossier d'export";
            case "ja_JP": return "エクスポート先フォルダー";
            case "en_US":
            default: return "Export folder";
        }
    }
    /** 失效引用防线提示（09-17）：源文件缺失被跳过时轮末告知用户，不静默吞 */
    public 导出跳过x个失效资源引用(x: number) {
        switch (this.lang) {
            case "zh_CN": return `导出完成：跳过 ${x} 个失效资源引用（源文件已不在 assets，引用保留原样）`;
            case "zh_CHT": return `匯出完成：跳過 ${x} 個失效資源引用（來源檔案已不在 assets，引用保留原樣）`;
            case "es_ES": return `Exportación completada: se omitieron ${x} referencias de recursos no válidas (el archivo ya no está en assets)`;
            case "fr_FR": return `Export terminé : ${x} références de ressources invalides ignorées (fichier absent des assets)`;
            case "ja_JP": return `エクスポート完了：無効なリソース参照 ${x} 件をスキップしました（ファイルが assets に存在しません）`;
            case "en_US":
            default: return `Export done: skipped ${x} broken asset references (source file missing from assets)`;
        }
    }
    public get 输出选项() {
        switch (this.lang) {
            case "zh_CN": return "输出选项";
            case "zh_CHT": return "輸出選項";
            case "es_ES": return "Opciones de salida";
            case "fr_FR": return "Options de sortie";
            case "ja_JP": return "出力オプション";
            case "en_US":
            default: return "Output options";
        }
    }
    public get 自动调度() {
        switch (this.lang) {
            case "zh_CN": return "自动调度";
            case "zh_CHT": return "自動調度";
            case "es_ES": return "Automatización";
            case "fr_FR": return "Automatisation";
            case "ja_JP": return "自動実行";
            case "en_US":
            default: return "Automation";
        }
    }
    public get 手动操作() {
        switch (this.lang) {
            case "zh_CN": return "手动操作";
            case "zh_CHT": return "手動操作";
            case "es_ES": return "Acciones manuales";
            case "fr_FR": return "Actions manuelles";
            case "ja_JP": return "手動操作";
            case "en_US":
            default: return "Manual actions";
        }
    }
    public get 白名单() {
        switch (this.lang) {
            case "zh_CN": return "白名单";
            case "zh_CHT": return "白名單";
            case "es_ES": return "Lista blanca";
            case "fr_FR": return "Liste blanche";
            case "ja_JP": return "ホワイトリスト";
            case "en_US":
            default: return "Whitelist";
        }
    }
    public get 黑名单() {
        switch (this.lang) {
            case "zh_CN": return "黑名单";
            case "zh_CHT": return "黑名單";
            case "es_ES": return "Lista negra";
            case "fr_FR": return "Liste noire";
            case "ja_JP": return "ブラックリスト";
            case "en_US":
            default: return "Blacklist";
        }
    }
    public get 从名单中移除() {
        switch (this.lang) {
            case "zh_CN": return "从名单中移除";
            case "zh_CHT": return "從名單中移除";
            case "es_ES": return "Quitar de la lista";
            case "fr_FR": return "Retirer de la liste";
            case "ja_JP": return "リストから削除";
            case "en_US":
            default: return "Remove from list";
        }
    }
    public get 白名单为空时将导出全部文档() {
        switch (this.lang) {
            case "zh_CN": return "白名单为空时将导出全部文档（黑名单除外）";
            case "zh_CHT": return "白名單為空時將導出全部文檔（黑名單除外）";
            case "es_ES": return "Con la lista blanca vacía se exportan todos los documentos (excepto los de la lista negra)";
            case "fr_FR": return "Avec une liste blanche vide, tous les documents sont exportés (sauf ceux de la liste noire)";
            case "ja_JP": return "ホワイトリストが空の場合、すべてのドキュメントがエクスポートされます（ブラックリストを除く）";
            case "en_US":
            default: return "With an empty whitelist, all documents are exported (except blacklisted ones)";
        }
    }
    public 在文档树中右键选择x(x: string) {
        switch (this.lang) {
            case "zh_CN": return `在文档树中右键文档或文件夹，选择「${x}」`;
            case "zh_CHT": return `在文件樹中右鍵文檔或資料夾，選擇「${x}」`;
            case "es_ES": return `Haga clic derecho en un documento o carpeta del árbol de documentos y elija «${x}»`;
            case "fr_FR": return `Cliquez droit sur un document ou un dossier dans le panneau des documents et choisissez « ${x} »`;
            case "ja_JP": return `ドキュメントツリーでドキュメントまたはフォルダーを右クリックし、「${x}」を選択してください`;
            case "en_US":
            default: return `Right-click a document or folder in the doc tree and choose "${x}"`;
        }
    }
    public get 关闭后按白名单过滤黑名单始终生效() {
        switch (this.lang) {
            case "zh_CN": return "关闭后按白名单过滤；黑名单在任何情况下都生效";
            case "zh_CHT": return "關閉後按白名單過濾；黑名單在任何情況下都生效";
            case "es_ES": return "Al desactivarlo se filtra por la lista blanca; la lista negra se aplica siempre";
            case "fr_FR": return "Une fois désactivé, l'export est filtré par la liste blanche ; la liste noire s'applique toujours";
            case "ja_JP": return "オフのときはホワイトリストで絞り込みます。ブラックリストは常に有効です";
            case "en_US":
            default: return "When off, exports are filtered by the whitelist; the blacklist always applies";
        }
    }
    public get 导出目录留空时不执行导出() {
        switch (this.lang) {
            case "zh_CN": return "目录留空时不执行导出";
            case "zh_CHT": return "目錄留空時不執行導出";
            case "es_ES": return "No se exporta nada mientras la carpeta esté vacía";
            case "fr_FR": return "Aucun export tant que le dossier est vide";
            case "ja_JP": return "フォルダーが空の間はエクスポートは行われません";
            case "en_US":
            default: return "Nothing is exported while the folder is empty";
        }
    }
    public get 导出图片帮助() {
        switch (this.lang) {
            case "zh_CN": return "开启后文档内的图片会一并复制到导出目录，Markdown 中的图片链接改为指向本地文件";
            case "zh_CHT": return "開啟後文檔內的圖片會一併複製到導出目錄，Markdown 中的圖片連結改為指向本地檔案";
            case "es_ES": return "Al activarlo, las imágenes de los documentos se copian a la carpeta de exportación y los enlaces de imagen de Markdown apuntan a los archivos locales";
            case "fr_FR": return "Une fois activé, les images des documents sont copiées vers le dossier d'export et les liens d'images Markdown pointent vers les fichiers locaux";
            case "ja_JP": return "オンのとき、ドキュメント内の画像をエクスポート先フォルダーにコピーし、Markdown 内の画像リンクをローカルファイルに差し替えます";
            case "en_US":
            default: return "When on, images inside documents are copied to the export folder and Markdown image links are rewritten to the local files";
        }
    }
    public get 自动增量导出() {
        switch (this.lang) {
            case "zh_CN": return "自动增量导出";
            case "zh_CHT": return "自動增量導出";
            case "es_ES": return "Exportación incremental automática";
            case "fr_FR": return "Exportation incrémentielle automatique";
            case "ja_JP": return "自動増分エクスポート";
            case "en_US":
            default: return "Auto incremental export";
        }
    }
    public get 定时确保导出() {
        switch (this.lang) {
            case "zh_CN": return "定时确保导出";
            case "zh_CHT": return "定時確保導出";
            case "es_ES": return "Comprobación programada de la exportación";
            case "fr_FR": return "Vérification programmée de l'exportation";
            case "ja_JP": return "定時エクスポート確認";
            case "en_US":
            default: return "Scheduled export check";
        }
    }
    public get 增量导出间隔秒() {
        switch (this.lang) {
            case "zh_CN": return "增量导出间隔（秒）";
            case "zh_CHT": return "增量導出間隔（秒）";
            case "es_ES": return "Intervalo (segundos)";
            case "fr_FR": return "Intervalle (secondes)";
            case "ja_JP": return "間隔（秒）";
            case "en_US":
            default: return "Interval (seconds)";
        }
    }
    public get 确保导出间隔分钟() {
        switch (this.lang) {
            case "zh_CN": return "确保导出间隔（分钟）";
            case "zh_CHT": return "確保導出間隔（分鐘）";
            case "es_ES": return "Intervalo (minutos)";
            case "fr_FR": return "Intervalle (minutes)";
            case "ja_JP": return "間隔（分）";
            case "en_US":
            default: return "Interval (minutes)";
        }
    }
    public get 开启后按设定间隔自动执行增量导出() {
        switch (this.lang) {
            case "zh_CN": return "开启后按设定间隔自动执行增量导出";
            case "zh_CHT": return "開啟後按設定間隔自動執行增量導出";
            case "es_ES": return "Al activarlo, la exportación incremental se ejecuta automáticamente con el intervalo indicado";
            case "fr_FR": return "Une fois activé, l'exportation incrémentielle s'exécute automatiquement à l'intervalle défini";
            case "ja_JP": return "オンにすると設定した間隔で増分エクスポートを自動実行します";
            case "en_US":
            default: return "When on, incremental export runs automatically at the set interval";
        }
    }
    public get 开启后按设定间隔确保导出符合配置() {
        switch (this.lang) {
            case "zh_CN": return "开启后按设定间隔确保导出符合配置";
            case "zh_CHT": return "開啟後按設定間隔確保導出符合配置";
            case "es_ES": return "Al activarlo, se comprueba la exportación según la configuración con el intervalo indicado";
            case "fr_FR": return "Une fois activé, la conformité de l'export est vérifiée à l'intervalle défini";
            case "ja_JP": return "オンにすると設定した間隔でエクスポートが設定に準拠しているか確認します";
            case "en_US":
            default: return "When on, the export folder is checked against the configuration at the set interval";
        }
    }
    public get 增量导出最小3秒() {
        switch (this.lang) {
            case "zh_CN": return "最小间隔 3 秒，填写更小的值按 3 秒执行";
            case "zh_CHT": return "最小間隔 3 秒，填寫更小的值按 3 秒執行";
            case "es_ES": return "El intervalo mínimo es de 3 segundos; los valores menores se ejecutan como 3 segundos";
            case "fr_FR": return "L'intervalle minimum est de 3 secondes ; les valeurs inférieures sont ramenées à 3 secondes";
            case "ja_JP": return "最小間隔は 3 秒です。それより小さい値は 3 秒として実行されます";
            case "en_US":
            default: return "Minimum interval is 3 seconds; smaller values run as 3 seconds";
        }
    }
    public get 确保导出最小3分钟() {
        switch (this.lang) {
            case "zh_CN": return "最小间隔 3 分钟，填写更小的值按 3 分钟执行";
            case "zh_CHT": return "最小間隔 3 分鐘，填寫更小的值按 3 分鐘執行";
            case "es_ES": return "El intervalo mínimo es de 3 minutos; los valores menores se ejecutan como 3 minutos";
            case "fr_FR": return "L'intervalle minimum est de 3 minutes ; les valeurs inférieures sont ramenées à 3 minutes";
            case "ja_JP": return "最小間隔は 3 分です。それより小さい値は 3 分として実行されます";
            case "en_US":
            default: return "Minimum interval is 3 minutes; smaller values run as 3 minutes";
        }
    }
    public get 手动操作帮助() {
        switch (this.lang) {
            case "zh_CN": return "全量导出会无视增量进度重新导出；增量导出只导出上次之后有改动的文档；「确保导出符合配置」按当前配置检查并清理导出目录；快捷键可点击旁边的键帽修改";
            case "zh_CHT": return "全量導出會無視增量進度重新導出；增量導出只導出上次之後有改動的文檔；「確保導出符合配置」按當前配置檢查並清理導出目錄；快捷鍵可點擊旁邊的鍵帽修改";
            case "es_ES": return "La exportación completa vuelve a exportarlo todo sin tener en cuenta el progreso incremental; la incremental solo exporta los documentos modificados desde la última ejecución; «Asegurar exportación conforme a la configuración» comprueba y limpia la carpeta de exportación según la configuración actual; haz clic en la tecla de al lado para cambiar el atajo";
            case "fr_FR": return "L'exportation complète réexporte tout sans tenir compte de la progression incrémentielle ; l'incrémentielle n'exporte que les documents modifiés depuis la dernière exécution ; « Assurer la conformité de l'exportation » vérifie et nettoie le dossier d'export selon la configuration actuelle ; cliquez sur la touche voisine pour modifier le raccourci";
            case "ja_JP": return "全量エクスポートは増分の進行状況を無視して再エクスポートします。増分エクスポートは前回以降に変更されたドキュメントのみをエクスポートします。「エクスポートを設定に合わせる」は現在の設定に基づいてエクスポート先を確認・クリーンアップします。ショートカットは隣のキーキャップをクリックして変更できます";
            case "en_US":
            default: return "Full export re-exports everything regardless of incremental progress; incremental export only exports documents changed since the last run; \"Ensure export matches config\" checks and cleans the export folder against the current configuration; click the key cap next to a button to change its shortcut";
        }
    }

    // ---- □23 设置面板解释普查：设置行 hover tip（aria-label + b3-tooltips，三语档跟随
    // 路线指引家族，其余语种落英文兜底）。行为语义已逐一核对消费点（helper.ts /
    // digestUtils.ts / FlashBox.ts / ProgressiveBtn.ts / blockUtils.cleanDiv）----
    public get tip设置相关概念() {
        switch (this.lang) {
            case "zh_CN": return "制卡时在卡片开头附一行「相关概念」块引用，复习时可跳回原文看上下文";
            case "zh_CHT": return "製卡時在卡片開頭附一行「相關概念」塊引用，複習時可跳回原文看上下文";
            case "en_US":
            default: return "When making a card, prepend a \"related concepts\" block-ref line so you can jump back to the context while reviewing";
        }
    }
    public get tip设置原文引用() {
        switch (this.lang) {
            case "zh_CN": return "制卡时在卡内容尾部附一个指向原文块的引用（分片场景指向原书块），复习时可跳回；原文即将删除或不需要跳转时关闭";
            case "zh_CHT": return "製卡時在卡片內容尾部附加指向原文塊的引用（分片場景指向原書塊），複習時可跳回；原文即將刪除或不需要跳轉時關閉";
            case "en_US":
            default: return "Append a block-ref pointing to the source block at the card tail when making cards (piece cards point to the book block); turn it off if the source is about to be deleted or you don't need the jump";
        }
    }
    public get tip设置分片回溯() {
        switch (this.lang) {
            case "zh_CN": return "开启后新建分片不再在片尾附「来自原书」的回溯引用行";
            case "zh_CHT": return "開啟後新建分片不再在片尾附「來自原書」的回溯引用行";
            case "en_US":
            default: return "New pieces no longer get a \"came from the book\" backtrace ref line at the end";
        }
    }
    public get tip设置摘抄回溯() {
        switch (this.lang) {
            case "zh_CN": return "开启后摘抄卡不再附「摘自哪里」的回溯引用行";
            case "zh_CHT": return "開啟後摘抄卡不再附「摘自哪裡」的回溯引用行";
            case "en_US":
            default: return "Digest cards no longer get a \"digested from\" backtrace ref line";
        }
    }
    public get tip设置提取回溯() {
        switch (this.lang) {
            case "zh_CN": return "开启后「提取所有分片的笔记」产物不再附跳转原文的星号链接";
            case "zh_CHT": return "開啟後「提取所有分片的筆記」產物不再附跳轉原文的星號鏈接";
            case "en_US":
            default: return "Extract-all results no longer get the asterisk links jumping back to source blocks";
        }
    }
    // need-0927 □6（姊妹队列观察项）：提取全部定位失败可读提示（原静默 return 无产物无提示）
    public get 提取产物定位失败() {
        switch (this.lang) {
            case "zh_CN": return "提取产物定位失败，请重试一次；持续失败请反馈";
            case "zh_CHT": return "提取產物定位失敗，請重試一次；持續失敗請反饋";
            case "es_ES": return "No se pudo localizar el destino de extracción: reintente; si persiste, repórtelo";
            case "fr_FR": return "Impossible de localiser la cible d'extraction : réessayez ; si cela persiste, signalez-le";
            case "ja_JP": return "抽出先の特定に失敗しました。もう一度お試しください。続く場合はご報告ください";
            case "en_US":
            default: return "Could not locate the extraction target; please retry once, and report if it persists";
        }
    }
    // need-0927-04 楼20 拍板①：提取到底（⇧⌥R）/提取笔记（⌘F5）的星号回链开关 tip
    public get tip设置笔记回溯() {
        switch (this.lang) {
            case "zh_CN": return "开启后「提取笔记到底部」「提取笔记」产物不再附跳转原文的星号链接（提取全部另受上一开关控制）";
            case "zh_CHT": return "開啟後「提取筆記到底部」「提取筆記」產物不再附跳轉原文的星號鏈接（提取全部另受上一開關控制）";
            case "en_US":
            default: return "Extract-to-bottom and Extract-notes results no longer get the asterisk backlinks (extract-all has its own switch above)";
        }
    }
    // need-0927-04 楼20 拍板②：条间空行开关 tip
    public get tip设置条间空行() {
        switch (this.lang) {
            case "zh_CN": return "开启后提取产物条与条之间不再插空行（默认空行分隔，更易阅读）";
            case "zh_CHT": return "開啟後提取產物條與條之間不再插空行（默認空行分隔，更易閱讀）";
            case "en_US":
            default: return "Extracted entries are stacked without blank lines between them (blank-line separation is the default)";
        }
    }
    public get tip设置dailycard() {
        switch (this.lang) {
            case "zh_CN": return "摘抄落进当天日记的 dailycard 目录，默认落 prog-data 书摘抄夹";
            case "zh_CHT": return "摘抄落進當天日記的 dailycard 目錄，默認落 prog-data 書摘抄夾";
            case "en_US":
            default: return "Digest docs go into today's dailycard folder under the daily note; by default they go to the book's digest folder in prog-data";
        }
    }
    public get tip制卡落点() {
        switch (this.lang) {
            case "zh_CN": return "制卡（⌥E/浮条制卡钮）的卡片保存位置：\n当日卡文档=并入当天 dailycard 文档集中放（原「制卡并入 dailycard」行为，默认）\n当天日记=卡片直接追加进当天日记文档\n卡片夹=书下/源下 cards 夹（此时「分片内制卡」开关决定书下还是片下）";
            case "zh_CHT": return "製卡（⌥E/浮條製卡鈕）的卡片保存位置：\n當日卡文檔=併入當天 dailycard 文檔集中放（原「製卡併入 dailycard」行為，默認）\n當天日記=卡片直接追加進當天日記文檔\n卡片夾=書下/源下 cards 夾（此時「分片內製卡」開關決定書下還是片下）";
            case "en_US":
            default: return "Where cards made by Make-Card (⌥E / floatbar button) are stored:\nToday's card doc = into today's dailycard document (the legacy behavior, default)\nToday's daily note = appended right into today's daily note\nCards folder = book/source cards folder (where the under-piece switch then decides book vs piece)";
        }
    }
    public get tip设置摘抄背景() {
        switch (this.lang) {
            case "zh_CN": return "原书里已摘抄过的块显示背景色作痕迹，只改显示不写正文";
            case "zh_CHT": return "原書裡已摘抄過的塊顯示背景色作痕跡，只改顯示不寫正文";
            case "en_US":
            default: return "Already-digested blocks in the book get a background tint as a trace — display only, nothing is written into the doc";
        }
    }
    /** 修订痕迹设置行 label（revtrace □4：块左缘按编辑时间着色的回看视图开关） */
    public get 修订痕迹色条() {
        switch (this.lang) {
            case "zh_CN": return "修订痕迹色条";
            case "zh_CHT": return "修訂痕跡色條";
            case "en_US":
            default: return "Revision trace bars";
        }
    }
    public get tip设置修订痕迹() {
        switch (this.lang) {
            case "zh_CN": return "块左缘按最后编辑时间显示 5 档紫色条：一天一档逐日变淡（色窗 5 天），更早与纳入追踪前的原文无色。只改显示不写正文，关掉即无痕。范围三档：仅渐进文档=书/片/摘抄等渐进锚文档才染，全部文档=开着的原行为";
            case "zh_CHT": return "塊左緣按最後編輯時間顯示 5 檔紫色條：一天一檔逐日變淡（色窗 5 天），更早與納入追蹤前的原文無色。只改顯示不寫正文，關掉即無痕。範圍三檔：僅漸進文檔=書/片/摘抄等漸進錨文檔才染，全部文檔=開著的原行為";
            case "en_US":
            default: return "Show a 5-step violet bar on each block's left edge by its last-edited time: one step per day, fading daily within a 5-day window; anything older and pre-enrollment text stays uncolored. Display only, nothing written. Scope: progressive docs only covers books/pieces/digests; all docs is the legacy behavior";
        }
    }
    // 范围三档 option（revtrace-scope：off/prog/all，与摘抄落点三档族对称）
    public get 修订范围关() {
        switch (this.lang) {
            case "zh_CN": return "关";
            case "zh_CHT": return "關";
            case "en_US":
            default: return "Off";
        }
    }
    public get 修订范围仅渐进() {
        switch (this.lang) {
            case "zh_CN": return "仅渐进文档";
            case "zh_CHT": return "僅漸進文檔";
            case "en_US":
            default: return "Progressive docs only";
        }
    }
    public get 修订范围全部() {
        switch (this.lang) {
            case "zh_CN": return "全部文档";
            case "zh_CHT": return "全部文檔";
            case "en_US":
            default: return "All docs";
        }
    }
    /** 命令面板名（revtrace □4 toggle，与设置项同一状态） */
    public get 修订痕迹开关() {
        switch (this.lang) {
            case "zh_CN": return "修订痕迹开关";
            case "zh_CHT": return "修訂痕跡開關";
            case "en_US":
            default: return "Toggle revision trace";
        }
    }
    /** 色条 hover 提示（#prog-float-tip 单例）：days=距今天数（0=今天），mo/d=编辑日月分量 */
    public 修订痕迹提示(days: number, mo: number, d: number) {
        const MMM = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][mo - 1] ?? mo;
        switch (this.lang) {
            case "zh_CN":
            case "zh_CHT":
                return days === 0 ? `今天 · ${mo}月${d}日` : `${days} 天前 · ${mo}月${d}日`;
            case "en_US":
            default:
                return days === 0 ? `Today · ${MMM} ${d}` : `${days}d ago · ${MMM} ${d}`;
        }
    }
    public get tip设置阅读点() {
        switch (this.lang) {
            case "zh_CN": return "摘抄后给原文锚点块记一个阅读点，下次续读从这里开始";
            case "zh_CHT": return "摘抄後給原文錨點塊記一個閱讀點，下次續讀從這裡開始";
            case "en_US":
            default: return "After digesting, mark the source block as a reading point; the next session resumes from there";
        }
    }
    /** matfeed □3 入槽胶囊边框开关（设置面板摘抄域一行） */
    public get 入槽素材胶囊显示边框() {
        switch (this.lang) {
            case "zh_CN": return "入槽素材胶囊显示边框";
            case "zh_CHT": return "入槽素材膠囊顯示邊框";
            case "ja_JP": return "スロット素材カプセルに枠線";
            case "en_US":
            default: return "Show border on material capsules";
        }
    }
    public get tip设置胶囊边框() {
        switch (this.lang) {
            case "zh_CN": return "写作书槽内的素材胶囊（超级块）默认无边界看不出范围，开启后显示细边框";
            case "zh_CHT": return "寫作書槽內的素材膠囊（超級塊）默認無邊界看不出範圍，開啟後顯示細邊框";
            case "en_US":
            default: return "Material capsules (super blocks) in writing slots have no visible boundary by default; enable to draw a thin border";
        }
    }
    public get tip设置制卡时间() {
        switch (this.lang) {
            case "zh_CN": return "卡片末尾追加制卡时间与原文标题路径，便于回溯出处";
            case "zh_CHT": return "卡片末尾追加製卡時間與原文標題路徑，便於回溯出處";
            case "en_US":
            default: return "Append the card time and the source doc's title path to the end of each card for provenance";
        }
    }
    public get tip设置卡片来源路径() {
        switch (this.lang) {
            case "zh_CN": return "卡片块顶部的来源层级串三档：不显示（默认）/只显示文章名/完整层级（相邻同名段自动去重）；已有的卡片即时生效不用重制，与卡片末尾的时间路径互不影响";
            case "zh_CHT": return "卡片塊頂部的來源層級串三檔：不顯示（默認）/只顯示文章名/完整層級（相鄰同名段自動去重）；已有的卡片即時生效不用重製，與卡片末尾的時間路徑互不影響";
            case "en_US":
            default: return "Three levels for the source hierarchy line above the card: don't show (default) / article name only / full hierarchy (adjacent duplicate segments merged); applies to existing cards instantly, independent of the end-of-card time path";
        }
    }
    public get tip设置分片卡链接() {
        switch (this.lang) {
            case "zh_CN": return "在分片内制卡时，卡片额外附一条指向所在分片的链接";
            case "zh_CHT": return "在分片內製卡時，卡片額外附一條指向所在分片的連結";
            case "en_US":
            default: return "When making a card inside a piece, also add a link to that piece on the card";
        }
    }
    public get tip设置同步开卡() {
        switch (this.lang) {
            case "zh_CN": return "附属卡=汇集本书全部卡片的文档；开启后打开分片时同步打开它——「制卡并入 dailycard」开启时改为打开当天 dailycard 文档（新卡的汇合处）";
            case "zh_CHT": return "附屬卡=匯集本書全部卡片的文檔；開啟後打開分片時同步打開它——「製卡併入 dailycard」開啟時改為打開當天 dailycard 文檔（新卡的匯合處）";
            case "en_US":
            default: return "\"Attached cards\" is the doc collecting all cards of the book; turn on to open it together with the piece — when merging into dailycard is on, today's dailycard doc opens instead (where new cards land)";
        }
    }
    public get tip设置卡位置() {
        switch (this.lang) {
            case "zh_CN": return "开启后分片内制的卡收进分片的子文档；关闭则收进本书附属卡文档（仅在关闭「制卡并入 dailycard 当天文档」时生效）";
            case "zh_CHT": return "開啟後分片內製的卡收進分片的子文檔；關閉則收進本書附屬卡文檔（僅在關閉「製卡併入 dailycard 當天文檔」時生效）";
            case "en_US":
            default: return "Cards made inside a piece go to a child doc of the piece; turn off to send them to the book's attached-cards doc (only takes effect when merging cards into the dailycard doc is off)";
        }
    }
    public get tip设置复习隐藏() {
        switch (this.lang) {
            case "zh_CN": return "在闪卡复习预览里隐藏渐进浮条，避免遮挡与误触";
            case "zh_CHT": return "在閃卡複習預覽裡隱藏漸進浮條，避免遮擋與誤觸";
            case "en_US":
            default: return "Hide the progressive float bar inside flashcard review previews to avoid occlusion and mis-taps";
        }
    }
    public get tip设置禁用浮条() {
        switch (this.lang) {
            case "zh_CN": return "完全隐藏渐进浮条；快捷键、右键菜单与命令面板不受影响";
            case "zh_CHT": return "完全隱藏漸進浮條；快捷鍵、右鍵菜單與命令面板不受影響";
            case "en_US":
            default: return "Fully hide the progressive float bar; hotkeys, context menus and the command palette are unaffected";
        }
    }
    public get tip设置归拢() {
        switch (this.lang) {
            case "zh_CN": return "把散落在各处的摘抄夹收进 prog-data 的摘抄总夹统一管理";
            case "zh_CHT": return "把散落在各處的摘抄夾收進 prog-data 的摘抄總夾統一管理";
            case "en_US":
            default: return "Gather scattered digest folders into the digest hub under prog-data";
        }
    }
    public get tip设置移动端顶栏() {
        switch (this.lang) {
            case "zh_CN": return "仅移动端生效：浮条固定在页面顶部；关闭后变为可拖拽的悬浮条";
            case "zh_CHT": return "僅移動端生效：浮條固定在頁面頂部；關閉後變為可拖拽的懸浮條";
            case "en_US":
            default: return "Mobile only: pin the float bar to the top of the page; turn off for a draggable floating bar";
        }
    }

    // ===== □1 付费体验改造（2026-08-31）：状态条 + 统一解锁弹框（UpgradeBar / UnlockDialog）=====
    public get 免费版解锁全部功能() {
        switch (this.lang) {
            case "zh_CN": return "免费版 · 解锁全部功能";
            case "zh_CHT": return "免費版 · 解鎖全部功能";
            case "en_US":
            default: return "Free plan · Unlock everything";
        }
    }
    public get 升级Pro() {
        switch (this.lang) {
            case "zh_CN": return "升级 Pro";
            case "zh_CHT": return "升級 Pro";
            case "en_US":
            default: return "Upgrade to Pro";
        }
    }
    public get 解锁Pro() {
        switch (this.lang) {
            case "zh_CN": return "解锁 Pro";
            case "zh_CHT": return "解鎖 Pro";
            case "en_US":
            default: return "Unlock Pro";
        }
    }
    public get 检测到渐进已激活() {
        switch (this.lang) {
            case "zh_CN": return "检测到渐进学习 Pro 已激活";
            case "zh_CHT": return "檢測到漸進學習 Pro 已激活";
            case "en_US":
            default: return "Progressive Learning Pro detected";
        }
    }
    public get 一键免费解锁() {
        switch (this.lang) {
            case "zh_CN": return "一键免费解锁";
            case "zh_CHT": return "一鍵免費解鎖";
            case "en_US":
            default: return "Unlock for free";
        }
    }
    public get 改用激活码或购买() {
        switch (this.lang) {
            case "zh_CN": return "改用激活码或购买";
            case "zh_CHT": return "改用激活碼或購買";
            case "en_US":
            default: return "Use an activation code or buy";
        }
    }
    public get 购买Pro() {
        switch (this.lang) {
            case "zh_CN": return "购买 Pro";
            case "zh_CHT": return "購買 Pro";
            case "en_US":
            default: return "Buy Pro";
        }
    }
    public get 或分隔() {
        switch (this.lang) {
            case "zh_CN": return "或";
            case "zh_CHT": return "或";
            case "en_US":
            default: return "or";
        }
    }
    public get 解锁失败() {
        switch (this.lang) {
            case "zh_CN": return "解锁失败，请稍后重试或改用激活码";
            case "zh_CHT": return "解鎖失敗，請稍後重試或改用激活碼";
            case "en_US":
            default: return "Unlock failed. Try again later or use an activation code";
        }
    }
    public get 点击解锁Pro() {
        switch (this.lang) {
            case "zh_CN": return "点击解锁 Pro";
            case "zh_CHT": return "點擊解鎖 Pro";
            case "en_US":
            default: return "Click to unlock Pro";
        }
    }
    public get 解锁中() {
        switch (this.lang) {
            case "zh_CN": return "解锁中…";
            case "zh_CHT": return "解鎖中…";
            case "en_US":
            default: return "Unlocking…";
        }
    }
    public get 显示或隐藏() {
        switch (this.lang) {
            case "zh_CN": return "显示 / 隐藏激活码";
            case "zh_CHT": return "顯示 / 隱藏激活碼";
            case "en_US":
            default: return "Show / hide activation code";
        }
    }

    // ── □3 header/footer 统一+帮助收敛（2026-08-31）：帮助菜单 / sticky footer ──
    public get 使用说明() {
        switch (this.lang) {
            case "zh_CN": return "使用说明";
            case "zh_CHT": return "使用說明";
            case "ja_JP": return "使い方";
            case "en_US":
            default: return "Usage Guide";
        }
    }
    public get 更新日志() {
        switch (this.lang) {
            case "zh_CN": return "更新日志";
            case "zh_CHT": return "更新日誌";
            case "ja_JP": return "更新履歴";
            case "en_US":
            default: return "Changelog";
        }
    }
    public get 开源仓库() {
        switch (this.lang) {
            case "zh_CN": return "源码仓库";
            case "zh_CHT": return "源碼倉庫";
            case "ja_JP": return "ソースコード";
            case "en_US":
            default: return "Source Repository";
        }
    }
    public get 保存并关闭() {
        switch (this.lang) {
            case "zh_CN": return "保存并关闭";
            case "zh_CHT": return "保存並關閉";
            case "ja_JP": return "保存して閉じる";
            case "en_US":
            default: return "Save & Close";
        }
    }
    public get 关闭() {
        switch (this.lang) {
            case "zh_CN": return "关闭";
            case "zh_CHT": return "關閉";
            case "ja_JP": return "閉じる";
            case "en_US":
            default: return "Close";
        }
    }

    // 批注 AI 讨论区（2026-08-31 □8）新增键（i18n 清单=docs/tomato-annochat-visual-spec.md §8；
    // 实现裁剪：未用 spec 的「角色名称」「自定义角色」两键，另补「未配置AI/邀请角色发言/已中断」）
    public get 问AI() {
        switch (this.lang) {
            case "zh_CN": return "问 AI";
            case "zh_CHT": return "問 AI";
            case "ja_JP": return "AI に聞く";
            case "en_US":
            default: return "Ask AI";
        }
    }
    public get AI讨论区() {
        switch (this.lang) {
            case "zh_CN": return "AI 讨论区";
            case "zh_CHT": return "AI 討論區";
            case "ja_JP": return "AI ディスカッション";
            case "en_US":
            default: return "AI discussion";
        }
    }
    public get 收起AI讨论区() {
        switch (this.lang) {
            case "zh_CN": return "收起 AI 讨论区";
            case "zh_CHT": return "收起 AI 討論區";
            case "ja_JP": return "AI ディスカッションを折りたたむ";
            case "en_US":
            default: return "Collapse AI discussion";
        }
    }
    public get AI讨论区空态() {
        switch (this.lang) {
            case "zh_CN": return "就当前批注提问，或用下方角色开始";
            case "zh_CHT": return "就當前批註提問，或用下方角色開始";
            case "ja_JP": return "この注釈について質問するか、下のロールから始めましょう";
            case "en_US":
            default: return "Ask about this annotation, or start with a role below";
        }
    }
    public get 输入消息() {
        switch (this.lang) {
            case "zh_CN": return "输入消息…";
            case "zh_CHT": return "輸入訊息…";
            case "ja_JP": return "メッセージを入力…";
            case "en_US":
            default: return "Type a message…";
        }
    }
    public get 发送提示() {
        switch (this.lang) {
            case "zh_CN": return "发送（Enter 发送，Shift+Enter 换行）";
            case "zh_CHT": return "發送（Enter 發送，Shift+Enter 換行）";
            case "ja_JP": return "送信（Enter で送信、Shift+Enter で改行）";
            case "en_US":
            default: return "Send (Enter to send, Shift+Enter for newline)";
        }
    }
    public get 质疑者() {
        switch (this.lang) {
            case "zh_CN": return "质疑者";
            case "zh_CHT": return "質疑者";
            case "ja_JP": return "懐疑論者";
            case "en_US":
            default: return "Skeptic";
        }
    }
    public get 联系者() {
        switch (this.lang) {
            case "zh_CN": return "联系者";
            case "zh_CHT": return "聯繫者";
            case "ja_JP": return "連結者";
            case "en_US":
            default: return "Connector";
        }
    }
    public get 新建角色() {
        switch (this.lang) {
            case "zh_CN": return "＋自定义";
            case "zh_CHT": return "＋自定義";
            case "ja_JP": return "＋カスタム";
            case "en_US":
            default: return "New role";
        }
    }
    public get 角色提示词() {
        switch (this.lang) {
            case "zh_CN": return "角色提示词";
            case "zh_CHT": return "角色提示詞";
            case "ja_JP": return "ロールのプロンプト";
            case "en_US":
            default: return "Role prompt";
        }
    }
    public get 删除角色() {
        switch (this.lang) {
            case "zh_CN": return "删除角色";
            case "zh_CHT": return "刪除角色";
            case "ja_JP": return "ロールを削除";
            case "en_US":
            default: return "Delete role";
        }
    }
    public get 以角色提问() {
        switch (this.lang) {
            case "zh_CN": return "以「{x}」提问";
            case "zh_CHT": return "以「{x}」提問";
            case "ja_JP": return "「{x}」として質問";
            case "en_US":
            default: return "Ask as \"{x}\"";
        }
    }
    public get 请求失败() {
        switch (this.lang) {
            case "zh_CN": return "请求失败";
            case "zh_CHT": return "請求失敗";
            case "ja_JP": return "リクエスト失敗";
            case "en_US":
            default: return "Request failed";
        }
    }
    public get 重试() {
        switch (this.lang) {
            case "zh_CN": return "重试";
            case "zh_CHT": return "重試";
            case "ja_JP": return "再試行";
            case "en_US":
            default: return "Retry";
        }
    }
    public get 思考中() {
        switch (this.lang) {
            case "zh_CN": return "思考中…";
            case "zh_CHT": return "思考中…";
            case "ja_JP": return "考え中…";
            case "en_US":
            default: return "Thinking…";
        }
    }
    public get 压缩成笔记() {
        switch (this.lang) {
            case "zh_CN": return "压缩成笔记";
            case "zh_CHT": return "壓縮成筆記";
            case "ja_JP": return "ノートに要約";
            case "en_US":
            default: return "Compress into note";
        }
    }
    public get 压缩成笔记说明() {
        switch (this.lang) {
            case "zh_CN": return "把这段讨论整理成一条记录员笔记";
            case "zh_CHT": return "把這段討論整理成一條記錄員筆記";
            case "ja_JP": return "この議論を記録係のノートに整理する";
            case "en_US":
            default: return "Turn this discussion into a recorder note";
        }
    }
    public get 记录员() {
        switch (this.lang) {
            case "zh_CN": return "记录员";
            case "zh_CHT": return "記錄員";
            case "ja_JP": return "記録係";
            case "en_US":
            default: return "Recorder";
        }
    }
    public get 沉淀为块() {
        switch (this.lang) {
            case "zh_CN": return "沉淀为块";
            case "zh_CHT": return "沉澱為塊";
            case "ja_JP": return "ブロックに保存";
            case "en_US":
            default: return "Save as block";
        }
    }
    public get 沉淀为块说明() {
        switch (this.lang) {
            case "zh_CN": return "沉淀为卡片块，插入原文下方";
            case "zh_CHT": return "沉澱為卡片塊，插入原文下方";
            case "ja_JP": return "カードブロックとして原文の下に保存";
            case "en_US":
            default: return "Save as card block below the source";
        }
    }
    public get 讨论沉淀() {
        switch (this.lang) {
            case "zh_CN": return "讨论沉淀";
            case "zh_CHT": return "討論沉澱";
            case "ja_JP": return "議論の記録";
            case "en_US":
            default: return "Discussion digest";
        }
    }
    public get 条消息() {
        switch (this.lang) {
            case "zh_CN": return "{n} 条消息";
            case "zh_CHT": return "{n} 則訊息";
            case "ja_JP": return "メッセージ {n} 件";
            case "en_US":
            default: return "{n} messages";
        }
    }
    public get 展开讨论() {
        switch (this.lang) {
            case "zh_CN": return "展开讨论";
            case "zh_CHT": return "展開討論";
            case "ja_JP": return "議論を展開";
            case "en_US":
            default: return "Show discussion";
        }
    }
    public get 收起讨论() {
        switch (this.lang) {
            case "zh_CN": return "收起讨论";
            case "zh_CHT": return "收起討論";
            case "ja_JP": return "議論を折りたたむ";
            case "en_US":
            default: return "Hide discussion";
        }
    }
    // ── □9 评论式追加（陆杰 09-16：批注可追加感想看思考路径，不在原文上编辑）──
    public get 追加() {
        switch (this.lang) {
            case "zh_CN": return "追加";
            case "zh_CHT": return "追加";
            case "es_ES": return "Añadir";
            case "fr_FR": return "Ajouter";
            case "ja_JP": return "追加";
            case "en_US":
            default: return "Append";
        }
    }
    public get 追加内容() {
        switch (this.lang) {
            case "zh_CN": return "追加内容，随时间记录思考路径";
            case "zh_CHT": return "追加內容，隨時間記錄思考路徑";
            case "es_ES": return "Añade contenido; se registra con marca de tiempo";
            case "fr_FR": return "Ajoutez du contenu ; horodaté pour retracer votre réflexion";
            case "ja_JP": return "内容を追記すると時刻付きで思考の経緯を記録します";
            case "en_US":
            default: return "Append a thought; timestamped to trace your thinking";
        }
    }
    public get 追加超过软限() {
        switch (this.lang) {
            case "zh_CN": return "追加超过软限";
            case "zh_CHT": return "追加超過軟限";
            case "es_ES": return "Texto añadido demasiado largo";
            case "fr_FR": return "Texte ajouté trop long";
            case "ja_JP": return "追記文が上限を超えています";
            case "en_US":
            default: return "Appended text over limit";
        }
    }
    public get 追加条数超过软限() {
        switch (this.lang) {
            case "zh_CN": return "追加条数超过软限";
            case "zh_CHT": return "追加條數超過軟限";
            case "es_ES": return "Demasiadas entradas añadidas";
            case "fr_FR": return "Trop d'entrées ajoutées";
            case "ja_JP": return "追記件数が上限を超えています";
            case "en_US":
            default: return "Too many appended entries";
        }
    }
    // ── □8 批注卡块（anno-note 复习卡面）──
    public get 回原文() {
        switch (this.lang) {
            case "zh_CN": return "回原文";
            case "zh_CHT": return "回原文";
            case "es_ES": return "Volver al texto";
            case "fr_FR": return "Retour au texte";
            case "ja_JP": return "本文に戻る";
            case "en_US":
            default: return "Back to text";
        }
    }
    public get 批注卡创建失败() {
        switch (this.lang) {
            case "zh_CN": return "批注卡创建失败";
            case "zh_CHT": return "批註卡創建失敗";
            case "es_ES": return "No se pudo crear la tarjeta de anotación";
            case "fr_FR": return "Échec de création de la carte d'annotation";
            case "ja_JP": return "注釈カードの作成に失敗しました";
            case "en_US":
            default: return "Failed to create annotation card";
        }
    }
    public get 制成闪卡() {
        switch (this.lang) {
            case "zh_CN": return "制成闪卡";
            case "zh_CHT": return "製成閃卡";
            case "ja_JP": return "フラッシュカードにする";
            case "en_US":
            default: return "Make flashcard";
        }
    }
    public get 已加入闪卡复习() {
        switch (this.lang) {
            case "zh_CN": return "已加入闪卡复习";
            case "zh_CHT": return "已加入閃卡複習";
            case "ja_JP": return "フラッシュカードに追加しました";
            case "en_US":
            default: return "Added to flashcard review";
        }
    }
    public get 闪卡创建失败() {
        switch (this.lang) {
            case "zh_CN": return "闪卡创建失败";
            case "zh_CHT": return "閃卡建立失敗";
            case "ja_JP": return "フラッシュカード作成に失敗";
            case "en_US":
            default: return "Failed to create flashcard";
        }
    }
    public get 沉淀成功() {
        switch (this.lang) {
            case "zh_CN": return "讨论已沉淀到原文下方";
            case "zh_CHT": return "討論已沉澱到原文下方";
            case "ja_JP": return "議論を原文の下に保存しました";
            case "en_US":
            default: return "Discussion saved below the source";
        }
    }
    public get 沉淀失败() {
        switch (this.lang) {
            case "zh_CN": return "沉淀失败";
            case "zh_CHT": return "沉澱失敗";
            case "ja_JP": return "保存に失敗しました";
            case "en_US":
            default: return "Failed to save";
        }
    }
    public get 讨论内容无法解析() {
        switch (this.lang) {
            case "zh_CN": return "讨论内容无法解析（可能来自更新版本的插件）";
            case "zh_CHT": return "討論內容無法解析（可能來自更新版本的外掛）";
            case "ja_JP": return "議論の内容を解析できません（より新しいバージョンのプラグイン由来）";
            case "en_US":
            default: return "Discussion content unreadable (from a newer plugin version)";
        }
    }
    public get 返回编辑器() {
        switch (this.lang) {
            case "zh_CN": return "返回";
            case "zh_CHT": return "返回";
            case "ja_JP": return "戻る";
            case "en_US":
            default: return "Back";
        }
    }
    public get 未配置AI() {
        switch (this.lang) {
            case "zh_CN": return "未配置 AI";
            case "zh_CHT": return "未配置 AI";
            case "ja_JP": return "AI 未設定";
            case "en_US":
            default: return "AI not configured";
        }
    }
    public get 尚未配置AI引导() {
        switch (this.lang) {
            case "zh_CN": return "尚未配置 AI。可先在「设置 - AI」中完成配置";
            case "zh_CHT": return "尚未配置 AI。可先在「設定 - AI」中完成配置";
            case "ja_JP": return "AI が未設定です。「設定 - AI」で先に設定してください";
            case "en_US":
            default: return "AI is not configured yet. Set it up in Settings - AI first";
        }
    }
    /** 问 AI 分态引导（木卫三 09-09 报障：弹窗须指明缺什么，勿笼统「去设置配置」）。
     *  reason 取 libs/openAI diagnoseAI 的 AIDiagReason 字符串（此处不 import 该模块避免拉 SDK 链）。 */
    public annoAIGuideFor(reason: string): string {
        switch (reason) {
            case "noModel": return this.AI配置无启用模型;
            case "providerDisabled": return this.AI配置未启用;
            case "providerIncomplete": return this.AI配置信息不全;
            default: return this.AI配置无提供商;
        }
    }
    public get AI配置无提供商() {
        switch (this.lang) {
            case "zh_CN": return "还没有配置 AI 提供商。请到「设置 - AI」添加提供商并填入 API 地址与密钥";
            case "zh_CHT": return "還沒有配置 AI 提供商。請到「設定 - AI」新增提供商並填入 API 位址與密鑰";
            case "ja_JP": return "AI プロバイダーが未設定です。「設定 - AI」でプロバイダーを追加し、API アドレスとキーを入力してください";
            case "es_ES": return "Todavía no hay un proveedor de IA configurado. Añada uno en «Ajustes - IA» con su dirección y clave API";
            case "fr_FR": return "Aucun fournisseur d'IA n'est encore configuré. Ajoutez-en un dans « Paramètres - IA » avec l'adresse et la clé API";
            case "it_IT": return "Nessun provider IA ancora configurato. Aggiungine uno in «Impostazioni - IA» con indirizzo e chiave API";
            case "en_US":
            default: return "No AI provider configured yet. Add one in Settings - AI with its API address and key";
        }
    }
    public get AI配置未启用() {
        switch (this.lang) {
            case "zh_CN": return "检测到 AI 提供商，但开关未打开。请到「设置 - AI」打开提供商开关";
            case "zh_CHT": return "偵測到 AI 提供商，但開關未開啟。請到「設定 - AI」開啟提供商開關";
            case "ja_JP": return "AI プロバイダーが見つかりましたが、スイッチがオフです。「設定 - AI」でオンにしてください";
            case "es_ES": return "Se detectó un proveedor de IA, pero su interruptor está apagado. Actívelo en «Ajustes - IA»";
            case "fr_FR": return "Un fournisseur d'IA a été détecté, mais son interrupteur est désactivé. Activez-le dans « Paramètres - IA »";
            case "it_IT": return "Rilevato un provider IA, ma l'interruttore è spento. Attivalo in «Impostazioni - IA»";
            case "en_US":
            default: return "An AI provider was found, but its toggle is off. Turn it on in Settings - AI";
        }
    }
    public get AI配置信息不全() {
        switch (this.lang) {
            case "zh_CN": return "AI 提供商缺少 API 地址或密钥。请到「设置 - AI」补全后重试";
            case "zh_CHT": return "AI 提供商缺少 API 位址或密鑰。請到「設定 - AI」補齊後重試";
            case "ja_JP": return "AI プロバイダーの API アドレスまたはキーが不足しています。「設定 - AI」で補完してください";
            case "es_ES": return "Al proveedor de IA le falta la dirección o la clave API. Complételos en «Ajustes - IA»";
            case "fr_FR": return "Il manque l'adresse ou la clé API au fournisseur d'IA. Complétez-les dans « Paramètres - IA »";
            case "it_IT": return "Al provider IA manca l'indirizzo o la chiave API. Completali in «Impostazioni - IA»";
            case "en_US":
            default: return "The AI provider is missing its API address or key. Complete it in Settings - AI";
        }
    }
    public get AI配置无启用模型() {
        switch (this.lang) {
            case "zh_CN": return "检测到 AI 提供商，但还没有启用任何模型。请到「设置 - AI」在模型列表添加模型并打开开关";
            case "zh_CHT": return "偵測到 AI 提供商，但還沒有啟用任何模型。請到「設定 - AI」在模型列表新增模型並開啟開關";
            case "ja_JP": return "AI プロバイダーはありますが、有効なモデルがありません。「設定 - AI」でモデルを追加してオンにしてください";
            case "es_ES": return "Hay un proveedor de IA, pero ningún modelo está habilitado. Añada uno y actívelo en «Ajustes - IA»";
            case "fr_FR": return "Un fournisseur d'IA est présent, mais aucun modèle n'est activé. Ajoutez-en un et activez-le dans « Paramètres - IA »";
            case "it_IT": return "C'è un provider IA, ma nessun modello è attivo. Aggiungine uno e attivalo in «Impostazioni - IA»";
            case "en_US":
            default: return "An AI provider is present, but no model is enabled. Add one and turn it on in Settings - AI";
        }
    }
    public get 邀请角色发言() {
        switch (this.lang) {
            case "zh_CN": return "请{r}对以上讨论发表看法";
            case "zh_CHT": return "請{r}對以上討論發表看法";
            case "ja_JP": return "{r}として上の議論について意見をください";
            case "en_US":
            default: return "{r}, please share your thoughts on the discussion above";
        }
    }
    public get 已中断() {
        switch (this.lang) {
            case "zh_CN": return "已中断";
            case "zh_CHT": return "已中斷";
            case "ja_JP": return "中断しました";
            case "en_US":
            default: return "Aborted";
        }
    }

    // ===== □6 加书 chips 全选/清空轻量钮（2026-09-01）：默认全勾后收窄到单级的反向操作成本。
    // 清空=取消勾选（非清空内容），非拉丁语系按「取消选择」口径译防歧义 =====
    public get 全选() {
        switch (this.lang) {
            case "zh_CN": return "全选";
            case "zh_CHT": return "全選";
            case "es_ES": return "Seleccionar todo";
            case "fr_FR": return "Tout sélectionner";
            case "ja_JP": return "すべて選択";
            case "it_IT": return "Seleziona tutto";
            case "de_DE": return "Alle auswählen";
            case "he_IL": return "בחר הכול";
            case "ru_RU": return "Выбрать всё";
            case "pl_PL": return "Zaznacz wszystko";
            case "en_US":
            default: return "Select all";
        }
    }
    public get 清空() {
        switch (this.lang) {
            case "zh_CN": return "清空";
            case "zh_CHT": return "清空";
            case "es_ES": return "Deseleccionar";
            case "fr_FR": return "Désélectionner";
            case "ja_JP": return "選択解除";
            case "it_IT": return "Deseleziona";
            case "de_DE": return "Auswahl aufheben";
            case "he_IL": return "בטל בחירה";
            case "ru_RU": return "Снять выделение";
            case "pl_PL": return "Wyczyść wybór";
            case "en_US":
            default: return "Clear";
        }
    }

    // ===== 思维导线词级两步流（□3，spec tomato-mindwire-visual-spec.md §6）：zh+en 一等，
    // zh_CHT/ja_JP 随键给，其余语种 default(en) 兜底 =====
    public get 关联起点() {
        switch (this.lang) {
            case "zh_CN": return "关联起点";
            case "zh_CHT": return "關聯起點";
            case "ja_JP": return "関連起点";
            case "en_US":
            default: return "Link start";
        }
    }
    public get 连到() {
        switch (this.lang) {
            case "zh_CN": return "连到";
            case "zh_CHT": return "連到";
            case "ja_JP": return "連接先";
            case "en_US":
            default: return "Connect to";
        }
    }
    public get 已选() {
        switch (this.lang) {
            case "zh_CN": return "已选";
            case "zh_CHT": return "已選";
            case "ja_JP": return "選択済み";
            case "en_US":
            default: return "Picked";
        }
    }
    public get 请选终点() {
        switch (this.lang) {
            case "zh_CN": return "请选终点";
            case "zh_CHT": return "請選終點";
            case "ja_JP": return "終点を選択してください";
            case "en_US":
            default: return "pick the end word";
        }
    }
    public get 起点终点相同() {
        switch (this.lang) {
            case "zh_CN": return "起点与终点是同一个词";
            case "zh_CHT": return "起點與終點是同一個詞";
            case "ja_JP": return "起点と終点が同じ語です";
            case "en_US":
            default: return "Start and end are the same word";
        }
    }
    public get 词级导线仅限本文档() {
        switch (this.lang) {
            case "zh_CN": return "词级导线只能连接同一文档内的词";
            case "zh_CHT": return "詞級導線只能連接同一文檔內的詞";
            case "ja_JP": return "語レベル導線は同一文書内のみ接続できます";
            case "en_US":
            default: return "Word wires connect within one document";
        }
    }
    // 一个词可以挂多条线（设计 docs/superpowers/specs/2026-11-27-mindwire-chain-design.md「五、怎么连」第 4 条、
    // 「六、出错怎么办」第 3 条，MindWire startWordWire/finishWordWire）：选词判定和写入失败的提示
    public get 这几个字已经有线了() {
        switch (this.lang) {
            case "zh_CN": return "这几个字已经有线了";
            case "zh_CHT": return "這幾個字已經有線了";
            case "ja_JP": return "この文字にはすでに線が引かれています";
            case "en_US":
            default: return "These words already have a wire";
        }
    }
    public get 这个词已经在这条线上了() {
        switch (this.lang) {
            case "zh_CN": return "这个词已经在这条线上了";
            case "zh_CHT": return "這個詞已經在這條線上了";
            case "ja_JP": return "この語はすでにこの線上にあります";
            case "en_US":
            default: return "This word is already on this wire";
        }
    }
    public get 没连上再试一次() {
        switch (this.lang) {
            case "zh_CN": return "没连上，再试一次";
            case "zh_CHT": return "沒連上，再試一次";
            case "ja_JP": return "接続できませんでした。もう一度やり直してください";
            case "en_US":
            default: return "Couldn't connect. Please try again";
        }
    }
    // 给已有的线加词（设计 2026-11-27-mindwire-chain-design.md「五、怎么连」第 3 条，MindWire beginAddWord / finishAddWord）：
    // 线的小条上三个钮的提示，同时也是划词工具条上连线钮、右键菜单项跟着变成的文字；后三条是顶部小条的那句话
    public get 加到线头() {
        switch (this.lang) {
            case "zh_CN": return "加到线头";
            case "zh_CHT": return "加到線頭";
            case "ja_JP": return "線の先頭に追加";
            case "en_US":
            default: return "Add to start of wire";
        }
    }
    public get 加到线尾() {
        switch (this.lang) {
            case "zh_CN": return "加到线尾";
            case "zh_CHT": return "加到線尾";
            case "ja_JP": return "線の末尾に追加";
            case "en_US":
            default: return "Add to end of wire";
        }
    }
    public get 插进这段中间() {
        switch (this.lang) {
            case "zh_CN": return "插进这段中间";
            case "zh_CHT": return "插進這段中間";
            case "ja_JP": return "この区間の間に挿入";
            case "en_US":
            default: return "Insert between these two";
        }
    }
    public get 选一个词加到线头() {
        switch (this.lang) {
            case "zh_CN": return "选一个词，加到线头";
            case "zh_CHT": return "選一個詞，加到線頭";
            case "ja_JP": return "語をひとつ選ぶと、線の先頭に追加します";
            case "en_US":
            default: return "Pick a word to add to the start of the wire";
        }
    }
    public get 选一个词加到线尾() {
        switch (this.lang) {
            case "zh_CN": return "选一个词，加到线尾";
            case "zh_CHT": return "選一個詞，加到線尾";
            case "ja_JP": return "語をひとつ選ぶと、線の末尾に追加します";
            case "en_US":
            default: return "Pick a word to add to the end of the wire";
        }
    }
    public get 选一个词插进这段中间() {
        switch (this.lang) {
            case "zh_CN": return "选一个词，插进这段中间";
            case "zh_CHT": return "選一個詞，插進這段中間";
            case "ja_JP": return "語をひとつ選ぶと、この区間の間に挿入します";
            case "en_US":
            default: return "Pick a word to insert between these two";
        }
    }
    // 旧线升级（设计 2026-11-27-mindwire-chain-design.md「三、旧线怎么兼容」第 4、5 条，MindWire upgradeLegacyWire）：
    // 在旧线的词上连线、给旧线加词，要先把那条旧线升级成新记法。升级的六个步骤里任何一步没做成都停、不回滚，
    // 「正在升级」的标记留着，用户再点一次会接着做；长文档里只看得到一端、另一端其实在没加载出来的部分里时不升级
    public get 升级没完成再试一次() {
        switch (this.lang) {
            case "zh_CN": return "升级没完成，再试一次";
            case "zh_CHT": return "升級沒完成，再試一次";
            case "ja_JP": return "アップグレードが完了しませんでした。もう一度やり直してください";
            case "en_US":
            default: return "Upgrade didn't finish. Please try again";
        }
    }
    public get 另一头还没显示出来翻到它那里再连() {
        switch (this.lang) {
            case "zh_CN": return "这条线的另一头还没显示出来，翻到它那里再连";
            case "zh_CHT": return "這條線的另一頭還沒顯示出來，翻到它那裡再連";
            case "ja_JP": return "この線のもう一方の端はまだ表示されていません。そこまでスクロールしてからつないでください";
            case "en_US":
            default: return "The other end of this wire isn't on screen yet. Scroll to it and connect there";
        }
    }
    // 表格单元格的内层编辑器只有右键时内核才递给插件：快捷键/工具条入口没右键过就写不了
    // （硬写内核弹「状态异常」，MindWire setWordMark/removeWordMark）——按动作给两句话。
    // 括号里那句是给「整页刚打开、还没在正文里点过」准备的：那时单元格里右键菜单没有连线项
    // （内核还没记下当前编辑器，MindWire wordWireMenu 直接不出项），登记其实已经发生，照提示右键完
    // 再走命令面板就通；在正文点一下之后菜单项也会出来（2026-11-27 mw-small 实测）
    public get 表格单元格请先右键连线() {
        switch (this.lang) {
            case "zh_CN": return "在表格单元格里连线，请先在这一格点一下右键（菜单里没有连线项的话，先在正文里点一下再试）";
            case "zh_CHT": return "在表格儲存格裡連線，請先在這一格點一下右鍵（選單裡沒有連線項的話，先在內文裡點一下再試）";
            case "ja_JP": return "表のセル内で接続するには、先にそのセルを右クリックしてください（メニューに接続の項目がない場合は、先に本文をクリックしてからやり直してください）";
            case "en_US":
            default: return "To wire words in a table cell, right-click the cell first (if the menu has no wire item, click into the document body first and try again)";
        }
    }
    public get 表格单元格请先右键摘标记() {
        switch (this.lang) {
            case "zh_CN": return "表格单元格里的连线标记没摘掉，请先在这一格点一下右键";
            case "zh_CHT": return "表格單元格裡的連線標記沒摘掉，請先在這一格點一下右鍵";
            case "ja_JP": return "表のセル内の接続マークを外せませんでした。先にそのセルを右クリックしてください";
            case "en_US":
            default: return "Couldn't remove the wire mark in a table cell. Right-click the cell first";
        }
    }
    // 内核的内层小编辑器不止表格单元格一种：文档标题、数据库富文本格、列表脑图节点也是，里面写不了
    // 连线标记（线画不出来；拿外层写内核弹「状态异常」）——不写，直说这里不支持（MindWire liteBlockMsg）。
    // 文案说笼统的「这里」：挡下的地方不止一两种，逐个点名容易漏
    public get 这里不支持连线() {
        switch (this.lang) {
            case "zh_CN": return "这里不支持连线，请在正文里选字";
            case "zh_CHT": return "這裡不支援連線，請在內文中選字";
            case "ja_JP": return "ここでは接続できません。本文中の語を選んでください";
            case "en_US":
            default: return "Word wires aren't supported here. Select words in the document body";
        }
    }
    // 同一个限制落在划词快捷颜色上（QuickColor paint）：在单元格里选着字从命令面板运行「快捷颜色 N」，
    // 内核递来的是外层编辑器，这一格没右键过就拿不到内层编辑器——不写，提示。
    // 提示不指「先右键」：右键菜单开着时按 Esc，内核会把这一格的内层编辑器关掉（tableCellRichEditor.ts
    // 的 Escape 分支，2026-11-27 mw-small 实测），重新点进去又是没登记的新编辑器，用户绕不出来；
    // 快捷颜色也没有右键菜单项——所以指向单元格里现成的工具条「外观」钮（内核自己的叫法）。
    // 叫用户「重新选一次字」：命令面板一开一关，内核把工具条收起了、选区恢复后也不重画，
    // 不重选就看不到那个钮（2026-11-27 复审实测）
    public get 表格单元格用工具条外观钮上色() {
        switch (this.lang) {
            case "zh_CN": return "表格单元格里用不了快捷颜色：重新选一次字，点选区上方工具条的「外观」钮上色";
            case "zh_CHT": return "表格儲存格裡用不了快捷顏色：重新選一次字，點選區上方工具列的「外觀」鈕上色";
            case "ja_JP": return "表のセル内ではクイックカラーを使えません。選択し直して、選択範囲の上のツールバーの「外観」ボタンで色を付けてください";
            case "en_US":
            default: return "Quick colors don't work inside a table cell. Select the text again and use the Appearance button on the toolbar above the selection";
        }
    }
    // 列表脑图节点这类内层编辑器里也不写（拿外层写内核弹「内容已更新，请重新编辑」的错误条）
    public get 这里不支持快捷上色() {
        switch (this.lang) {
            case "zh_CN": return "这里用不了快捷颜色";
            case "zh_CHT": return "這裡用不了快捷顏色";
            case "ja_JP": return "ここではクイックカラーを使えません";
            case "en_US":
            default: return "Quick colors aren't available here";
        }
    }
    public get 关联() {
        switch (this.lang) {
            case "zh_CN": return "关联";
            case "zh_CHT": return "關聯";
            case "ja_JP": return "関連";
            case "en_US":
            default: return "Related";
        }
    }
    public get 首尾呼应() {
        switch (this.lang) {
            case "zh_CN": return "首尾呼应";
            case "zh_CHT": return "首尾呼應";
            case "ja_JP": return "首尾呼応";
            case "en_US":
            default: return "Echo (opening & ending)";
        }
    }
    public get 伏笔() {
        switch (this.lang) {
            case "zh_CN": return "伏笔";
            case "zh_CHT": return "伏筆";
            case "ja_JP": return "伏線";
            case "en_US":
            default: return "Foreshadowing";
        }
    }
    public get 比喻() {
        switch (this.lang) {
            case "zh_CN": return "比喻";
            case "zh_CHT": return "比喻";
            case "ja_JP": return "比喩";
            case "en_US":
            default: return "Metaphor";
        }
    }
    public get 对比() {
        switch (this.lang) {
            case "zh_CN": return "对比";
            case "zh_CHT": return "對比";
            case "ja_JP": return "対比";
            case "en_US":
            default: return "Contrast";
        }
    }
    public get 因果() {
        switch (this.lang) {
            case "zh_CN": return "因果";
            case "zh_CHT": return "因果";
            case "ja_JP": return "因果";
            case "en_US":
            default: return "Cause & effect";
        }
    }
    public get 删除导线() {
        switch (this.lang) {
            case "zh_CN": return "删除导线";
            case "zh_CHT": return "刪除導線";
            case "ja_JP": return "導線を削除";
            case "en_US":
            default: return "Delete wire";
        }
    }
    /** 词级线的箭头（设计 2026-11-25-mindwire-small-batch-design.md「一、箭头」）：迷你条「箭头」钮的提示 */
    public get 箭头() {
        switch (this.lang) {
            case "zh_CN": return "箭头";
            case "zh_CHT": return "箭頭";
            case "ja_JP": return "矢印";
            case "en_US":
            default: return "Arrow";
        }
    }
    /** 词级线的「调头」钮（迷你条「箭头」钮旁，只在箭头开着时出）：只翻箭头方向 */
    public get 调头() {
        switch (this.lang) {
            case "zh_CN": return "调头";
            case "zh_CHT": return "調頭";
            case "ja_JP": return "向きを反転";
            case "en_US":
            default: return "Flip arrow";
        }
    }
    /** 右键菜单「从线上去掉这个词」：选区落在一个带节点标记的词里才出；点了摘掉这个词的节点标记，线记录由清理去改 */
    public get 从线上去掉这个词() {
        switch (this.lang) {
            case "zh_CN": return "从线上去掉这个词";
            case "zh_CHT": return "從線上去掉這個詞";
            case "ja_JP": return "線からこの語を外す";
            case "en_US":
            default: return "Remove word from wire";
        }
    }
    /** 「从线上去掉这个词」的确认框正文：这个词同时在好几条线上，几条线会一起少掉它——先说清楚再去掉 */
    public 这个词同时在几条线上(word: string, n: number): string {
        switch (this.lang) {
            case "zh_CN": return `「${word}」同时在 ${n} 条线上，去掉后这几条线都不再有它。`;
            case "zh_CHT": return `「${word}」同時在 ${n} 條線上，去掉後這幾條線都不再有它。`;
            case "ja_JP": return `「${word}」は ${n} 本の線に乗っています。外すと、どの線からもなくなります。`;
            case "en_US":
            default: return `"${word}" is on ${n} wires. Removing it takes it off all of them.`;
        }
    }

    // ===== 思维导线设置分区（□5，spec §4.8/§6，现居 ConfVisual.svelte 可视化域） =====
    public get 划词连线() {
        switch (this.lang) {
            case "zh_CN": return "词级导线（划词连线）";
            case "zh_CHT": return "詞級導線（劃詞連線）";
            case "ja_JP": return "語レベル導線（選択して接続）";
            case "en_US":
            default: return "Word-level wires (select to link)";
        }
    }
    public get 块级连线() {
        switch (this.lang) {
            case "zh_CN": return "块级导线（块引用连线）";
            case "zh_CHT": return "塊級導線（塊引用連線）";
            case "ja_JP": return "ブロック導線（ブロック参照接続）";
            case "en_US":
            default: return "Block-level wires (block refs)";
        }
    }
    public get 悬停显示选色条() {
        switch (this.lang) {
            case "zh_CN": return "悬停显示选色条";
            case "zh_CHT": return "懸停顯示選色條";
            case "ja_JP": return "ホバーでカラーバー表示";
            case "en_US":
            default: return "Show color bar on hover";
        }
    }
    public get 线型() {
        switch (this.lang) {
            case "zh_CN": return "线型";
            case "zh_CHT": return "線型";
            case "ja_JP": return "線種";
            case "en_US":
            default: return "Line style";
        }
    }
    public get 虚线() {
        switch (this.lang) {
            case "zh_CN": return "虚线";
            case "zh_CHT": return "虛線";
            case "ja_JP": return "破線";
            case "en_US":
            default: return "Dashed";
        }
    }
    public get 流动() {
        switch (this.lang) {
            case "zh_CN": return "流动";
            case "zh_CHT": return "流動";
            case "ja_JP": return "流動";
            case "en_US":
            default: return "Flowing";
        }
    }
    public get 实线() {
        switch (this.lang) {
            case "zh_CN": return "实线";
            case "zh_CHT": return "實線";
            case "ja_JP": return "実線";
            case "en_US":
            default: return "Solid";
        }
    }
    public get 线宽建议() {
        switch (this.lang) {
            case "zh_CN": return "建议 1–4";
            case "zh_CHT": return "建議 1–4";
            case "ja_JP": return "1–4 推奨";
            case "en_US":
            default: return "Suggest 1–4";
        }
    }
    public get 关系配色帮助() {
        switch (this.lang) {
            case "zh_CN": return "词级线按关系类型着色：呼应/伏笔/比喻/对比/因果";
            case "zh_CHT": return "詞級線按關係類型著色：呼應/伏線/比喩/對比/因果";
            case "ja_JP": return "語レベルの線は関係タイプで着色します：呼応/伏線/比喩/対比/因果";
            case "en_US":
            default: return "Word wires are colored by relation: echo / foreshadow / metaphor / contrast / cause";
        }
    }
    // 划词快捷颜色（2026-11 流动兔反馈三件小改之二，设计 2026-11-25-mindwire-small-batch-design.md
    // 「二、快捷颜色」）。名字跟槽位走、不跟色号走：用户把某个槽换成别的色号后名字不会说错
    /** 四个颜色钮的名字（n＝槽号 1～4）：命令名与工具条钮提示共用 */
    public 快捷颜色(n: number) {
        switch (this.lang) {
            case "zh_CN": return `快捷颜色 ${n}`;
            case "zh_CHT": return `快捷顏色 ${n}`;
            case "ja_JP": return `クイックカラー ${n}`;
            case "en_US":
            default: return `Quick color ${n}`;
        }
    }
    public get 划词快捷颜色() {
        switch (this.lang) {
            case "zh_CN": return "划词快捷颜色";
            case "zh_CHT": return "劃詞快捷顏色";
            case "ja_JP": return "選択範囲のクイックカラー";
            case "en_US":
            default: return "Quick colors for selected text";
        }
    }
    /** 设置卡末尾的说明（入口名照思源自己的叫法：设置 → 外观 → 管理颜色） */
    public get 快捷颜色说明() {
        switch (this.lang) {
            case "zh_CN": return "想改某个色号本身的颜色，去思源的 设置 → 外观 → 管理颜色";
            case "zh_CHT": return "想改某個色號本身的顏色，去思源的 設定 → 外觀 → 管理顏色";
            case "ja_JP": return "特定の色番号そのものの色を変えたいときは、SiYuan の 設定 → スタイル → 色を管理 で変更してください";
            case "en_US":
            default: return "To change a color itself, go to SiYuan's Settings → Appearance → Manage colors";
        }
    }
    // 设置页重划 □1（2026-09-03）：左侧导航 9 域文案（「番茄钟」「闪卡」复用既有 key——
    // 闪卡在基类 text11.ts 十语种全档）。域=分区名非功能名，六语种全档；英文从短（窄导航列 148px）
    // 二期 14 域（2026-09-05）：「AI 与批注」「编辑与块」两域拆退役，key 随域退役删；
    // 新域标签见文件尾「设置页重划二期」段
    public get 反链与引用() {
        switch (this.lang) {
            case "zh_CN": return "反链与引用";
            case "zh_CHT": return "反鏈與引用";
            case "es_ES": return "Enlaces y refs.";
            case "fr_FR": return "Rétroliens et réf.";
            case "ja_JP": return "バックリンクと参照";
            case "en_US":
            default: return "Backlinks & refs";
        }
    }
    public get 可视化() {
        switch (this.lang) {
            case "zh_CN": return "可视化";
            case "zh_CHT": return "可視化";
            case "es_ES": return "Visualización";
            case "fr_FR": return "Visualisation";
            case "ja_JP": return "ビジュアル";
            case "en_US":
            default: return "Visualization";
        }
    }
    public get 编辑与块() {
        switch (this.lang) {
            case "zh_CN": return "编辑与块";
            case "zh_CHT": return "編輯與塊";
            case "es_ES": return "Edición y bloques";
            case "fr_FR": return "Édition et blocs";
            case "ja_JP": return "編集とブロック";
            case "en_US":
            default: return "Editing & blocks";
        }
    }
    public get 速记() {
        switch (this.lang) {
            case "zh_CN": return "速记";
            case "zh_CHT": return "速記";
            case "es_ES": return "Captura rápida";
            case "fr_FR": return "Capture rapide";
            case "ja_JP": return "クイックメモ";
            case "en_US":
            default: return "Quick capture";
        }
    }
    public get 文档管理() {
        switch (this.lang) {
            case "zh_CN": return "文档管理";
            case "zh_CHT": return "文檔管理";
            case "es_ES": return "Documentos";
            case "fr_FR": return "Documents";
            case "ja_JP": return "ドキュメント管理";
            case "en_US":
            default: return "Documents";
        }
    }
    public get 通用() {
        switch (this.lang) {
            case "zh_CN": return "通用";
            case "zh_CHT": return "通用";
            case "es_ES": return "General";
            case "fr_FR": return "Général";
            case "ja_JP": return "一般";
            case "en_US":
            default: return "General";
        }
    }
    // 空格转引用（SpaceRefBox，2026-09-03）：@@词+空格静默转引用（@@ 前缀=触发开关，英文误触修复同日补）
    public get 空格转引用() {
        switch (this.lang) {
            case "zh_CN": return "空格转引用";
            case "zh_CHT": return "空格轉引用";
            case "ja_JP": return "スペースで参照化";
            case "en_US":
            default: return "Space to reference";
        }
    }
    public get 空格转引用说明() {
        switch (this.lang) {
            case "zh_CN": return "输入 @@词 再敲一个空格，原地转为引用；没有匹配文档时自动新建空文档再引用；不带 @@ 前缀的普通打字（含英文）永不触发";
            case "zh_CHT": return "輸入 @@詞 再敲一個空格，原地轉為引用；沒有匹配文檔時自動新建空文檔再引用；不帶 @@ 前綴的普通打字（含英文）永不觸發";
            case "ja_JP": return "@@単語 と入力してスペースを打つとその場で参照に変換；該当文書がなければ空文書を新規作成して参照します。@@ プレフィックスなしの通常入力（英語を含む）は変換されません";
            case "en_US":
            default: return "Type @@word then a space to turn it into a reference in place; if no document matches, an empty one is created silently. Plain typing without the @@ prefix never triggers";
        }
    }
    public get 空格转引用形态() {
        switch (this.lang) {
            case "zh_CN": return "产物形态";
            case "zh_CHT": return "產物形態";
            case "ja_JP": return "挿入形式";
            case "en_US":
            default: return "Insert as";
        }
    }
    public get 空格转引用块引用() {
        switch (this.lang) {
            case "zh_CN": return "块引用";
            case "zh_CHT": return "塊引用";
            case "ja_JP": return "ブロック参照";
            case "en_US":
            default: return "Block ref";
        }
    }
    public get 空格转引用文档链接() {
        switch (this.lang) {
            case "zh_CN": return "文档链接";
            case "zh_CHT": return "文檔鏈接";
            case "ja_JP": return "文書リンク";
            case "en_US":
            default: return "Doc link";
        }
    }
    // 引用效果多档化（2026-09-03）：cssRefStyle/cssRefSquareBrackets 双开关合并为单 select 五档
    public get 引用效果() {
        switch (this.lang) {
            case "zh_CN": return "引用效果";
            case "zh_CHT": return "引用效果";
            case "ja_JP": return "参照エフェクト";
            case "es_ES": return "Efecto de referencia";
            case "fr_FR": return "Effet de référence";
            case "it_IT": return "Effetto del riferimento";
            case "en_US":
            default: return "Reference effect";
        }
    }
    public get 引用效果说明() {
        switch (this.lang) {
            case "zh_CN": return "给块引用选一种外观效果；配色跟随当前主题，明暗模式自动适配";
            case "zh_CHT": return "給塊引用選一種外觀效果；配色跟隨當前主題，明暗模式自動適配";
            case "ja_JP": return "ブロック参照の外観エフェクトを選択します。配色は現在のテーマに従い、明暗モードに自動対応します";
            case "es_ES": return "Elija un efecto visual para las referencias de bloque; los colores siguen el tema actual y se adaptan automáticamente al modo claro/oscuro";
            case "fr_FR": return "Choisissez un effet visuel pour les références de bloc ; les couleurs suivent le thème actuel et s'adaptent automatiquement au mode clair/sombre";
            case "it_IT": return "Scegli un effetto visivo per i riferimenti di blocco; i colori seguono il tema attuale e si adattano automaticamente alla modalità chiara/scura";
            case "en_US":
            default: return "Pick a visual effect for block references; colors follow the current theme and adapt to light/dark mode automatically";
        }
    }
    public get 引用效果样式() {
        switch (this.lang) {
            case "zh_CN": return "效果样式";
            case "zh_CHT": return "效果樣式";
            case "ja_JP": return "スタイル";
            case "es_ES": return "Estilo";
            case "fr_FR": return "Style";
            case "it_IT": return "Stile";
            case "en_US":
            default: return "Effect style";
        }
    }
    public get 引用效果无() {
        switch (this.lang) {
            case "zh_CN": return "无（思源默认）";
            case "zh_CHT": return "無（思源默認）";
            case "ja_JP": return "なし（SiYuan 標準）";
            case "es_ES": return "Ninguno (predeterminado de SiYuan)";
            case "fr_FR": return "Aucun (par défaut de SiYuan)";
            case "it_IT": return "Nessuno (predefinito di SiYuan)";
            case "en_US":
            default: return "None (SiYuan default)";
        }
    }
    public get 引用效果双方括号() {
        switch (this.lang) {
            case "zh_CN": return "双方括号 [[ ]]";
            case "zh_CHT": return "雙方括號 [[ ]]";
            case "ja_JP": return "二重括弧 [[ ]]";
            case "es_ES": return "Doble corchete [[ ]]";
            case "fr_FR": return "Doubles crochets [[ ]]";
            case "it_IT": return "Doppie parentesi [[ ]]";
            case "en_US":
            default: return "Double brackets [[ ]]";
        }
    }
    public get 引用效果链接图标() {
        switch (this.lang) {
            case "zh_CN": return "链接图标";
            case "zh_CHT": return "鏈接圖標";
            case "ja_JP": return "リンクアイコン";
            case "es_ES": return "Icono de enlace";
            case "fr_FR": return "Icône de lien";
            case "it_IT": return "Icona collegamento";
            case "en_US":
            default: return "Link icon";
        }
    }
    public get 引用效果悬停阴影() {
        switch (this.lang) {
            case "zh_CN": return "悬停阴影";
            case "zh_CHT": return "懸停陰影";
            case "ja_JP": return "ホバー時の影";
            case "es_ES": return "Sombra al pasar el ratón";
            case "fr_FR": return "Ombre au survol";
            case "it_IT": return "Ombra al passaggio del mouse";
            case "en_US":
            default: return "Hover shadow";
        }
    }
    public get 引用效果悬停高亮() {
        switch (this.lang) {
            case "zh_CN": return "悬停高亮";
            case "zh_CHT": return "懸停高亮";
            case "ja_JP": return "ホバー時のハイライト";
            case "es_ES": return "Resaltado al pasar el ratón";
            case "fr_FR": return "Surlignage au survol";
            case "it_IT": return "Evidenziazione al passaggio del mouse";
            case "en_US":
            default: return "Hover highlight";
        }
    }
    // 期1 □2 摘抄落点三档（2026-09-03 群反馈：MOUQIN 要源文档下方回归 + 650189 要总夹归拢）
    public get 摘抄落点() {
        switch (this.lang) {
            case "zh_CN": return "摘抄落点";
            case "zh_CHT": return "摘抄落點";
            case "en_US":
            default: return "Digest landing";
        }
    }
    public get 落点集中归档() {
        switch (this.lang) {
            case "zh_CN": return "集中归档";
            case "zh_CHT": return "集中歸檔";
            case "en_US":
            default: return "Centralized";
        }
    }
    public get 落点源文档下方() {
        switch (this.lang) {
            case "zh_CN": return "源文档下方";
            case "zh_CHT": return "源文檔下方";
            case "en_US":
            default: return "Under source doc";
        }
    }
    public get 落点卡目录() {
        switch (this.lang) {
            case "zh_CN": return "Daily card 目录";
            case "zh_CHT": return "Daily card 目錄";
            case "en_US":
            default: return "Daily card folder";
        }
    }
    // 摘抄落点 child 档（liulfb □1：再摘抄目录树连续，2026-09-21）——以发起文档为锚，
    // 书/非书通用；再摘抄场景（发起=摘抄文档）即「SM 式知识树」。
    // needs0923-01 砍 sibling 档：getter 已删（存量设置值 loadStore 迁移 source）
    public get 落点子文档() {
        switch (this.lang) {
            case "zh_CN": return "当前文档子文档";
            case "zh_CHT": return "當前文檔子文檔";
            case "en_US":
            default: return "Child of current doc";
        }
    }
    // 制卡落点三档（2026-09-07，与摘抄落点族对称）
    public get 制卡落点() {
        switch (this.lang) {
            case "zh_CN": return "制卡落点";
            case "zh_CHT": return "製卡落點";
            case "en_US":
            default: return "Card landing";
        }
    }
    public get 落点当日卡文档() {
        switch (this.lang) {
            case "zh_CN": return "当日卡文档";
            case "zh_CHT": return "當日卡文檔";
            case "en_US":
            default: return "Today's card doc";
        }
    }
    public get 落点当天日记() {
        switch (this.lang) {
            case "zh_CN": return "当天日记";
            case "zh_CHT": return "當天日記";
            case "en_US":
            default: return "Today's daily note";
        }
    }
    public get 落点卡片夹() {
        switch (this.lang) {
            case "zh_CN": return "卡片夹";
            case "zh_CHT": return "卡片夾";
            case "en_US":
            default: return "Cards folder";
        }
    }
    public get tip摘抄落点() {
        switch (this.lang) {
            case "zh_CN": return "摘抄文档的保存位置：\n集中归档=书/非书统一进 prog-data/摘抄/digest-来源名（书=digest-书名、非书=digest-源文档名，集中统一管理）\n源文档下方=挂在来源书/文档之下（老版行为）\nDaily card 目录=落进发起文档所在笔记本的 daily card/年/月 目录（按月归档，不看制卡侧的闪卡笔记本设置）\n当前文档子文档=直接挂在发起文档之下（不建夹，SM 式知识树）";
            case "zh_CHT": return "摘抄文檔的保存位置：\n集中歸檔=書/非書統一進 prog-data/摘抄/digest-來源名（書=digest-書名、非書=digest-源文檔名，集中統一管理）\n源文檔下方=掛在來源書/文檔之下（老版行為）\nDaily card 目錄=落進發起文檔所在筆記本的 daily card/年/月 目錄（按月歸檔，不看製卡側的閃卡筆記本設置）\n當前文檔子文檔=直接掛在發起文檔之下（不建夾，SM 式知識樹）";
            case "en_US":
            default: return "Where digest docs are stored:\nCentralized = book and non-book alike into prog-data/摘抄/digest-<source> (digest-<book> for books, digest-<source doc> for the rest, unified management)\nUnder source doc = under the source book/doc (legacy behavior)\nDaily card folder = into daily card/<year>/<month> under the source doc's notebook (ignores the card side's flashcard notebook setting)\nChild of current doc = directly under the doc you digest from (no folder, SM-style knowledge tree)";
        }
    }
    // graphbox 期1 大文档三档（2026-09-03）：骨架提示/完整加载确认/轮询降级/加载态
    public get 骨架提示() {
        switch (this.lang) {
            case "zh_CN": return "大文档已显示标题骨架（共 %1 块 · 约 %2 字）";
            case "zh_CHT": return "大文檔已顯示標題骨架（共 %1 塊 · 約 %2 字）";
            case "ja_JP": return "大きなドキュメントの見出しスケルトンを表示中（全 %1 ブロック・約 %2 字）";
            case "en_US":
            default: return "Showing heading skeleton for large doc (%1 blocks · ~%2 chars)";
        }
    }
    public get 完整加载() {
        switch (this.lang) {
            case "zh_CN": return "完整加载";
            case "zh_CHT": return "完整載入";
            case "ja_JP": return "完全ロード";
            case "en_US":
            default: return "Load full";
        }
    }
    public get 完整加载确认标题() {
        switch (this.lang) {
            case "zh_CN": return "完整加载大文档？";
            case "zh_CHT": return "完整載入大文檔？";
            case "ja_JP": return "大きなドキュメントを完全ロードしますか？";
            case "en_US":
            default: return "Load full graph?";
        }
    }
    public get 完整加载确认文案() {
        switch (this.lang) {
            case "zh_CN": return "该文档约 %1 块，完整构建预计 10~40 秒，期间占用较大内存。确认继续？";
            case "zh_CHT": return "該文檔約 %1 塊，完整構建預計 10~40 秒，期間佔用較大內存。確認繼續？";
            case "ja_JP": return "このドキュメントは約 %1 ブロックあり、完全構築に 10~40 秒と大きいメモリを要します。続行しますか？";
            case "en_US":
            default: return "This doc has ~%1 blocks. Full build takes 10-40s and lots of memory. Continue?";
        }
    }
    public get 自动刷新已暂停() {
        switch (this.lang) {
            case "zh_CN": return "大文档：自动刷新已暂停";
            case "zh_CHT": return "大文檔：自動刷新已暫停";
            case "ja_JP": return "大きなドキュメント：自動更新は一時停止中";
            case "en_US":
            default: return "Large doc: auto refresh paused";
        }
    }
    // graphbox □2 结构优先视图（2026-09-17）：默认结构图+全量切换档+徽标
    public get 显示全部块() {
        switch (this.lang) {
            case "zh_CN": return "显示全部块";
            case "zh_CHT": return "顯示全部塊";
            case "ja_JP": return "すべてのブロックを表示";
            case "en_US":
            default: return "Show all blocks";
        }
    }
    // graphmark 期1：档位平铺按钮组容器 aria-label（四钮各自另有 tooltip）
    public get 视图档位() {
        switch (this.lang) {
            case "zh_CN": return "视图档位";
            case "zh_CHT": return "視圖檔位";
            case "ja_JP": return "ビュー切り替え";
            case "en_US":
            default: return "View modes";
        }
    }
    // treemap 战役 □3：三档下拉菜单文案（结构/方块/全量）+ 下钻面包屑
    public get 结构视图() {
        switch (this.lang) {
            case "zh_CN": return "结构视图";
            case "zh_CHT": return "結構視圖";
            case "ja_JP": return "構造ビュー";
            case "en_US":
            default: return "Structure view";
        }
    }
    public get 方块总览() {
        switch (this.lang) {
            case "zh_CN": return "方块总览";
            case "zh_CHT": return "方塊總覽";
            case "ja_JP": return "ブロック概観";
            case "es_ES": return "Vista de bloques";
            case "fr_FR": return "Vue par blocs";
            case "en_US":
            default: return "Block overview";
        }
    }
    // graphmind □6（共识#1）视图收敛：full/treemap 入口显隐开关（设置行+说明文案）
    public get 显示全部视图档位() {
        switch (this.lang) {
            case "zh_CN": return "显示全部视图档位";
            case "zh_CHT": return "顯示全部視圖檔位";
            case "ja_JP": return "すべてのビューを表示";
            case "es_ES": return "Mostrar todas las vistas";
            case "fr_FR": return "Afficher toutes les vues";
            case "en_US":
            default: return "Show all view modes";
        }
    }
    public get 显示全部视图档位说明() {
        switch (this.lang) {
            case "zh_CN": return "工具栏默认只保留结构/只看标记两档；开启后回显「方块总览/显示全部块」入口";
            case "zh_CHT": return "工具列預設只保留結構/只看標記兩檔；開啟後重現「方塊總覽/顯示全部塊」入口";
            case "ja_JP": return "ツールバーは既定で構造/マークのみ。オンにすると「ブロック概観/すべてのブロック」が戻ります";
            case "es_ES": return "La barra mantiene por defecto solo estructura/marcas; al activarlo se restauran las vistas de bloques";
            case "fr_FR": return "La barre ne garde par défaut que structure/marques ; l'activer rétablit les vues par blocs";
            case "en_US":
            default: return "Toolbar keeps structure/marks only by default; turn on to restore block overview & all-blocks entries";
        }
    }
    // □5 标记模式菜单项（陆杰「只看标记」——treemap 家族数据过滤变体；graphmark 期3
    // 重定义为结构图标记路径视图）
    public get 只看标记() {
        switch (this.lang) {
            case "zh_CN": return "只看标记";
            case "zh_CHT": return "只看標記";
            case "ja_JP": return "マークのみ表示";
            case "en_US":
            default: return "Marks only";
        }
    }
    public get 引用聚焦() {
        switch (this.lang) {
            case "zh_CN": return "引用聚焦";
            case "zh_CHT": return "引用聚焦";
            case "ja_JP": return "参照フォーカス";
            case "en_US":
            default: return "Reference focus";
        }
    }
    public get 它引用的() {
        switch (this.lang) {
            case "zh_CN": return "它引用的";
            case "zh_CHT": return "它引用的";
            case "ja_JP": return "参照先";
            case "en_US":
            default: return "References";
        }
    }
    public get 引用它的() {
        switch (this.lang) {
            case "zh_CN": return "引用它的";
            case "zh_CHT": return "引用它的";
            case "ja_JP": return "参照元";
            case "en_US":
            default: return "Referenced by";
        }
    }
    public get 取消() {
        switch (this.lang) {
            case "zh_CN": return "取消";
            case "zh_CHT": return "取消";
            case "ja_JP": return "キャンセル";
            case "en_US":
            default: return "Cancel";
        }
    }
    public get 方块档暂不支持定位() {
        switch (this.lang) {
            case "zh_CN": return "方块总览暂不支持定位，请先切换到结构视图";
            case "zh_CHT": return "方塊總覽暫不支援定位，請先切換到結構視圖";
            case "ja_JP": return "ブロック概観では定位できません。構造ビューに切り替えてください";
            case "en_US":
            default: return "Location is not supported in block overview yet; switch to structure view first";
        }
    }
    public get 徽标段字() {
        switch (this.lang) {
            case "zh_CN": return "%1 段 · %2 字，点击展开";
            case "zh_CHT": return "%1 段 · %2 字，點擊展開";
            case "ja_JP": return "%1 段落 · %2 字、クリックで展開";
            case "en_US":
            default: return "%1 paras · %2 chars, click to expand";
        }
    }
    public get 徽标已展开点击收起() {
        switch (this.lang) {
            case "zh_CN": return "%1 段 · %2 字，点击收起";
            case "zh_CHT": return "%1 段 · %2 字，點擊收起";
            case "ja_JP": return "%1 段落 · %2 字、クリックで折りたたみ";
            case "en_US":
            default: return "%1 paras · %2 chars, click to collapse";
        }
    }
    // graphrelayout □9（2026-09-20）：内容块胶囊化文案——¶ 合并链双态卡退役（graphmind □3
    // 三键随之清退，one-in-one-out），胶囊/hover 预览词表取代
    public get 胶囊段落链() {
        switch (this.lang) {
            case "zh_CN": return "段落链 · %1 段";
            case "zh_CHT": return "段落鏈 · %1 段";
            case "ja_JP": return "段落チェーン · %1 ブロック";
            case "en_US":
            default: return "Para chain · %1 blocks";
        }
    }
    public get 胶囊代码() {
        switch (this.lang) {
            case "zh_CN": return "代码";
            case "zh_CHT": return "代碼";
            case "ja_JP": return "コード";
            case "en_US":
            default: return "Code";
        }
    }
    public get 胶囊引用() {
        switch (this.lang) {
            case "zh_CN": return "引用";
            case "zh_CHT": return "引用";
            case "ja_JP": return "引用";
            case "en_US":
            default: return "Quote";
        }
    }
    public get 胶囊表格() {
        switch (this.lang) {
            case "zh_CN": return "表 %1 行";
            case "zh_CHT": return "表 %1 行";
            case "ja_JP": return "表 %1 行";
            case "en_US":
            default: return "Table %1 rows";
        }
    }
    public get 胶囊表格名() {
        switch (this.lang) {
            case "zh_CN": return "表格";
            case "zh_CHT": return "表格";
            case "ja_JP": return "表";
            case "en_US":
            default: return "Table";
        }
    }
    public get 胶囊表格行数() {
        switch (this.lang) {
            case "zh_CN": return "共 %1 行";
            case "zh_CHT": return "共 %1 行";
            case "ja_JP": return "計 %1 行";
            case "en_US":
            default: return "%1 rows";
        }
    }
    public get 胶囊公式() {
        switch (this.lang) {
            case "zh_CN": return "公式";
            case "zh_CHT": return "公式";
            case "ja_JP": return "数式";
            case "en_US":
            default: return "Math";
        }
    }
    public get 胶囊音频() {
        switch (this.lang) {
            case "zh_CN": return "音频";
            case "zh_CHT": return "音頻";
            case "ja_JP": return "オーディオ";
            case "en_US":
            default: return "Audio";
        }
    }
    public get 胶囊视频() {
        switch (this.lang) {
            case "zh_CN": return "视频";
            case "zh_CHT": return "視頻";
            case "ja_JP": return "ビデオ";
            case "en_US":
            default: return "Video";
        }
    }
    public get 胶囊属性视图() {
        switch (this.lang) {
            case "zh_CN": return "属性视图";
            case "zh_CHT": return "屬性視圖";
            case "ja_JP": return "データベース";
            case "en_US":
            default: return "Database";
        }
    }
    // graphbox 期3（2026-09-04）：大图缩放提示（「超级块/引述块」复用基类既有 getter 不重定义）；
    // 期7 改口径：四态形态下「竖排·向右」是窄窗解，不再说「纵向布局」
    // 「刷新」复用基类既有 getter（ja_JP=リフレッシュ），不重定义
    public get 图加载中() {
        switch (this.lang) {
            case "zh_CN": return "正在构建块关系图…";
            case "zh_CHT": return "正在構建塊關係圖…";
            case "ja_JP": return "ブロック関係図を構築中…";
            case "en_US":
            default: return "Building graph…";
        }
    }
    // graphbox 三期 □2（2026-09-04）：块全集进图后 av/tb 无可读文本的占位 label
    public get 属性视图块() {
        switch (this.lang) {
            case "zh_CN": return "属性视图";
            case "zh_CHT": return "屬性視圖";
            case "ja_JP": return "属性ビュー";
            case "en_US":
            default: return "Attribute view";
        }
    }
    public get 分割线块() {
        switch (this.lang) {
            case "zh_CN": return "分割线";
            case "zh_CHT": return "分割線";
            case "ja_JP": return "区切り線";
            case "en_US":
            default: return "Divider";
        }
    }
    // graphbox 期2 折叠机制（2026-09-04）：默认展开层级/角标 aria-label
    // graphmind □4：口径换「显示到第 N 级标题」（旧文案「展开层级」与实现偏一位——值 N 实显 N-1 级）
    public get 默认展开层级() {
        switch (this.lang) {
            case "zh_CN": return "默认显示到第几级标题";
            case "zh_CHT": return "預設顯示到第幾級標題";
            case "en_US":
            default: return "Default heading level shown";
        }
    }
    // graphmind □4（2026-09-19）：工具栏级数选择器 tooltip/aria（档位=当前文档实际标题级）
    public get 显示到第几级() {
        switch (this.lang) {
            case "zh_CN": return "显示到第几级标题";
            case "zh_CHT": return "顯示到第幾級標題";
            case "en_US":
            default: return "Show headings to level";
        }
    }
    public get 全部展开() {
        switch (this.lang) {
            case "zh_CN": return "全部";
            case "zh_CHT": return "全部";
            case "en_US":
            default: return "All";
        }
    }
    // graphmind □2（2026-09-19）：默认展开层级新默认档（headings=展开到文档最深标题级）
    public get 展开到标题层() {
        switch (this.lang) {
            case "zh_CN": return "标题层（最深）";
            case "zh_CHT": return "標題層（最深）";
            case "ja_JP": return "見出し層（最深）";
            case "en_US":
            default: return "Headings (deepest)";
        }
    }
    public get 展开此节点() {
        switch (this.lang) {
            case "zh_CN": return "展开此节点";
            case "zh_CHT": return "展開此節點";
            case "en_US":
            default: return "Expand this node";
        }
    }
    public get 折叠此节点() {
        switch (this.lang) {
            case "zh_CN": return "折叠此节点";
            case "zh_CHT": return "折疊此節點";
            case "en_US":
            default: return "Collapse this node";
        }
    }

    // graphbox 期4 交互重构（2026-09-04）：节点/边右键菜单+定位链路 toast
    public get 在编辑器中显示() {
        switch (this.lang) {
            case "zh_CN": return "在编辑器中显示";
            case "zh_CHT": return "在編輯器中顯示";
            case "ja_JP": return "エディターに表示";
            case "en_US":
            default: return "Show in editor";
        }
    }
    public get 打开所在文档() {
        switch (this.lang) {
            case "zh_CN": return "打开所在文档";
            case "zh_CHT": return "開啟所在文檔";
            case "ja_JP": return "所在ドキュメントを開く";
            case "en_US":
            default: return "Open containing doc";
        }
    }
    public get 复制块ID() {
        switch (this.lang) {
            case "zh_CN": return "复制块 ID";
            case "zh_CHT": return "複製塊 ID";
            case "ja_JP": return "ブロック ID をコピー";
            case "en_US":
            default: return "Copy block ID";
        }
    }
    // 「展开全部段落」随期7 ¶×N 重设计（永不多节点化）退役删除
    public get 复制锚文本() {
        switch (this.lang) {
            case "zh_CN": return "复制锚文本";
            case "zh_CHT": return "複製錨文本";
            case "ja_JP": return "アンカーテキストをコピー";
            case "en_US":
            default: return "Copy anchor text";
        }
    }
    public get 删除此引用() {
        switch (this.lang) {
            case "zh_CN": return "删除此引用";
            case "zh_CHT": return "刪除此引用";
            case "ja_JP": return "この参照を削除";
            case "en_US":
            default: return "Delete this reference";
        }
    }
    public get 删除引用确认标题() {
        switch (this.lang) {
            case "zh_CN": return "删除此引用？";
            case "zh_CHT": return "刪除此引用？";
            case "ja_JP": return "この参照を削除しますか？";
            case "en_US":
            default: return "Delete this reference?";
        }
    }
    public get 删除引用确认文案() {
        switch (this.lang) {
            case "zh_CN": return "将删除两个块之间的引用链接，块本身不受影响。确认继续？";
            case "zh_CHT": return "將刪除兩個塊之間的引用鏈接，塊本身不受影響。確認繼續？";
            case "ja_JP": return "2 つのブロック間の参照リンクを削除します。ブロック自体は影響を受けません。続行しますか？";
            case "en_US":
            default: return "This removes the reference link between two blocks; the blocks themselves stay. Continue?";
        }
    }
    public get 定位需先选中块() {
        switch (this.lang) {
            case "zh_CN": return "请先将光标置于要定位的块中";
            case "zh_CHT": return "請先將游標置於要定位的塊中";
            case "ja_JP": return "先にカーソルを対象ブロックへ置いてください";
            case "en_US":
            default: return "Place the cursor in a block first";
        }
    }
    public get 定位dock未就绪() {
        switch (this.lang) {
            case "zh_CN": return "图面板尚未就绪，请稍后重试";
            case "zh_CHT": return "圖面板尚未就緒，請稍後重試";
            case "ja_JP": return "グラフ面板の準備ができていません。後でお試しください";
            case "en_US":
            default: return "Graph panel not ready, retry shortly";
        }
    }
    public get 定位骨架未含此块() {
        switch (this.lang) {
            case "zh_CN": return "大文档处于标题骨架态，未包含此块；可先在图中「完整加载」再定位";
            case "zh_CHT": return "大文檔處於標題骨架態，未包含此塊；可先在圖中「完整載入」再定位";
            case "ja_JP": return "大きなドキュメントは見出しスケルトン表示のため、このブロックが含まれていません。先に「完全ロード」してください";
            case "en_US":
            default: return "Large doc is in heading-skeleton mode and doesn't include this block; try \"Load full\" first";
        }
    }
    public get 定位超上限() {
        switch (this.lang) {
            case "zh_CN": return "图仅显示前 %1 个块，目标块未包含在内";
            case "zh_CHT": return "圖僅顯示前 %1 個塊，目標塊未包含在內";
            case "ja_JP": return "グラフは最初の %1 ブロックのみ表示のため、対象ブロックが含まれていません";
            case "en_US":
            default: return "Graph shows only the first %1 blocks; the target block is not included";
        }
    }
    // graphbox 二期 □2：定位文案三态分家（并入祖先/真找不到），「超上限」只留给真超限
    public get 定位已并入所在节点() {
        switch (this.lang) {
            case "zh_CN": return "目标块未在图中独立展示，已定位到它所在的节点";
            case "zh_CHT": return "目標塊未在圖中獨立展示，已定位到它所在的節點";
            case "ja_JP": return "対象ブロックはグラフに独立表示されていません。所属ノードに定位しました";
            case "en_US":
            default: return "Block is not shown standalone in the graph; located its containing node";
        }
    }
    public get 定位未找到() {
        switch (this.lang) {
            case "zh_CN": return "未在当前文档的图中找到此块（可能已删除或不在本文档中）";
            case "zh_CHT": return "未在當前文檔的圖中找到此塊（可能已刪除或不在本文檔中）";
            case "ja_JP": return "現在のドキュメントのグラフにこのブロックが見つかりません（削除されたか、別のドキュメントの可能性）";
            case "en_US":
            default: return "Block not found in this document's graph (deleted or in another doc?)";
        }
    }
    public get 已复制() {
        switch (this.lang) {
            case "zh_CN": return "已复制";
            case "zh_CHT": return "已複製";
            case "ja_JP": return "コピーしました";
            case "en_US":
            default: return "Copied";
        }
    }

    // ===== 期3 手动分片书（2026-09-04，群反馈 650189 法律类「以手动分片摘录为主」） =====

    public get 手动分片不自动切() {
        switch (this.lang) {
            case "zh_CN": return "手动分片（不自动切）";
            case "zh_CHT": return "手動分片（不自動切）";
            case "en_US":
            default: return "Manual pieces (no auto-split)";
        }
    }

    public get 手动分片() {
        switch (this.lang) {
            case "zh_CN": return "手动分片";
            case "zh_CHT": return "手動分片";
            case "en_US":
            default: return "Manual";
        }
    }

    public get 手动分片书请直接摘抄() {
        switch (this.lang) {
            case "zh_CN": return "手动分片书无自动分片，请直接摘抄（摘抄即片）";
            case "zh_CHT": return "手動分片書無自動分片，請直接摘抄（摘抄即片）";
            case "en_US":
            default: return "Manual-split book has no auto pieces; excerpt directly (each excerpt is a piece)";
        }
    }

    public get 正在清理旧分片() {
        switch (this.lang) {
            case "zh_CN": return "正在清理旧分片…";
            case "zh_CHT": return "正在清理舊分片…";
            case "en_US":
            default: return "Cleaning old pieces…";
        }
    }

    public get 手动书摘抄一次后进入轮转() {
        switch (this.lang) {
            case "zh_CN": return "暂无可轮转的书；手动分片书摘抄一次后自动进入轮转，请先打开原书摘抄";
            case "zh_CHT": return "暫無可輪轉的書；手動分片書摘抄一次後自動進入輪轉，請先打開原書摘抄";
            case "en_US":
            default: return "No books to serve; a manual-split book joins rotation after its first excerpt — open the original book and excerpt";
        }
    }

    public get 写作书不进阅读轮转() {
        switch (this.lang) {
            case "zh_CN": return "暂无可轮转的阅读书；写作书的素材与槽位请点旁边的写作火苗（青色）";
            case "zh_CHT": return "暫無可輪轉的閱讀書；寫作書的素材與槽位請點旁邊的寫作火苗（青色）";
            case "en_US":
            default: return "No reading books to serve; for writing materials and slots, click the writing flame (teal) beside";
        }
    }

    // rollerquota □1 全满额对症提示（nextBook null 且达量集非空=不再误报空书架）。
    // progfeatpool 件2（B 口径 2026-09-21）后达量集含手动书：计量=当日轮到次数（与
    // 切片书共用档位，次日自动回池），文案口径随键名说明；旧键「今日轮转书已全部读满」
    // 唯一消费者已换新键，删除防死键
    public get 今日轮转书已全部读满含手动书() {
        switch (this.lang) {
            case "zh_CN": return "今日的书都已轮满档位（手动书按当日轮到次数计），明天再来；想连读可点书卡续读";
            case "zh_CHT": return "今日的書都已輪滿檔位（手動書按當日輪到次數計），明天再來；想連讀可點書卡續讀";
            case "en_US":
            default: return "All books have hit today's limit (manual books count per serve) — come back tomorrow, or tap a book card to keep reading";
        }
    }

    public get 手动分片模式说明() {
        switch (this.lang) {
            case "zh_CN": return "已开启手动分片：不自动切分，阅读时用浮条摘抄，每次摘抄即一片";
            case "zh_CHT": return "已開啟手動分片：不自動切分，閱讀時用浮條摘抄，每次摘抄即一片";
            case "en_US":
            default: return "Manual mode on: no auto-split. Excerpt via float bar while reading — each excerpt is a piece";
        }
    }

    public get 手动分片说明() {
        switch (this.lang) {
            case "zh_CN": return "勾选后不自动切分，片由你的摘抄产生（适合法律条文等自定义边界）";
            case "zh_CHT": return "勾選後不自動切分，片由你的摘抄產生（適合法律條文等自定義邊界）";
            case "en_US":
            default: return "When checked, no auto-split — pieces come from your excerpts (e.g. legal clauses)";
        }
    }

    public get 手动书说明() {
        switch (this.lang) {
            case "zh_CN": return "手动分片书：片由摘抄产生，点击直达最近摘抄";
            case "zh_CHT": return "手動分片書：片由摘抄產生，點擊直達最近摘抄";
            case "en_US":
            default: return "Manual-split book: pieces are your excerpts; clicking opens the latest one";
        }
    }

    public get 手动书设置说明() {
        switch (this.lang) {
            case "zh_CN": return "手动分片书无分片设置；要改回自动分片请点「重新分片」";
            case "zh_CHT": return "手動分片書無分片設置；要改回自動分片請點「重新分片」";
            case "en_US":
            default: return "Manual-split books have no piece settings; use \"Re-split\" to switch back to auto";
        }
    }

    // ===== 期1 写作书（incwrite 战役，2026-09-07）：新建弹窗/徽标/防线提示 =====

    public get 新建写作书() {
        switch (this.lang) {
            case "zh_CN": return "新建写作书";
            case "zh_CHT": return "新建寫作書";
            case "ja_JP": return "執筆ブックを新規作成";
            case "es_ES": return "Nuevo libro de escritura";
            case "fr_FR": return "Nouveau livre d'écriture";
            case "it_IT": return "Nuovo libro di scrittura";
            case "en_US":
            default: return "New writing book";
        }
    }

    public get 写作书基本信息() {
        switch (this.lang) {
            case "zh_CN": return "基本信息";
            case "zh_CHT": return "基本資訊";
            case "ja_JP": return "基本情報";
            case "es_ES": return "Información básica";
            case "fr_FR": return "Informations de base";
            case "it_IT": return "Informazioni di base";
            case "en_US":
            default: return "Basics";
        }
    }

    public get 写作书名占位() {
        switch (this.lang) {
            case "zh_CN": return "例如：我的第一部小说";
            case "zh_CHT": return "例如：我的第一部小說";
            case "ja_JP": return "例：初めての小説";
            case "es_ES": return "p. ej., Mi primera novela";
            case "fr_FR": return "ex. Mon premier roman";
            case "it_IT": return "es. Il mio primo romanzo";
            case "en_US":
            default: return "e.g. My First Novel";
        }
    }

    public get 存放笔记本() {
        switch (this.lang) {
            case "zh_CN": return "存放笔记本";
            case "zh_CHT": return "存放筆記本";
            case "ja_JP": return "保存ノートブック";
            case "es_ES": return "Cuaderno de destino";
            case "fr_FR": return "Carnet de destination";
            case "it_IT": return "Taccuino di destinazione";
            case "en_US":
            default: return "Notebook";
        }
    }

    public get 请选择笔记本() {
        switch (this.lang) {
            case "zh_CN": return "请选择笔记本…";
            case "zh_CHT": return "請選擇筆記本…";
            case "ja_JP": return "ノートブックを選択…";
            case "es_ES": return "Selecciona un cuaderno…";
            case "fr_FR": return "Sélectionnez un carnet…";
            case "it_IT": return "Seleziona un taccuino…";
            case "en_US":
            default: return "Select a notebook…";
        }
    }

    public get 写作书落点说明() {
        switch (this.lang) {
            case "zh_CN": return "书将建在所选笔记本的根目录，建好后可拖到任何位置";
            case "zh_CHT": return "書將建在所選筆記本的根目錄，建好後可拖到任何位置";
            case "ja_JP": return "選択したノートブックのルートに作成されます。後からどこへでも移動できます";
            case "es_ES": return "El libro se crea en la raíz del cuaderno; podrás moverlo después";
            case "fr_FR": return "Le livre est créé à la racine du carnet ; vous pourrez le déplacer ensuite";
            case "it_IT": return "Il libro viene creato nella radice del taccuino; potrai spostarlo dopo";
            case "en_US":
            default: return "The book is created at the notebook root; drag it anywhere afterwards";
        }
    }

    public get 大纲槽位可选() {
        switch (this.lang) {
            case "zh_CN": return "大纲（槽位，可选）";
            case "zh_CHT": return "大綱（槽位，可選）";
            case "ja_JP": return "アウトライン（スロット、任意）";
            case "es_ES": return "Esquema (ranuras, opcional)";
            case "fr_FR": return "Plan (emplacements, facultatif)";
            case "it_IT": return "Struttura (slot, facoltativa)";
            case "en_US":
            default: return "Outline (slots, optional)";
        }
    }

    public get 大纲占位() {
        switch (this.lang) {
            case "zh_CN": return "一行一个槽位，可直接粘贴大纲；序号（1. / 一、）会自动剥掉";
            case "zh_CHT": return "一行一個槽位，可直接貼上大綱；序號（1. / 一、）會自動剝掉";
            case "ja_JP": return "1行に1スロット。アウトラインをそのまま貼り付けOK（番号 1. / 一、 は自動で除去）";
            case "es_ES": return "Un ranura por línea; puedes pegar tu esquema (la numeración 1. / I. se quita sola)";
            case "fr_FR": return "Un emplacement par ligne ; collez votre plan tel quel (la numérotation 1. / I. est retirée)";
            case "it_IT": return "Uno slot per riga; incolla la tua struttura (la numerazione 1. / I. viene rimossa)";
            case "en_US":
            default: return "One slot per line; paste your outline as-is (numbering like 1. / I. is stripped)";
        }
    }

    public get 槽位() {
        switch (this.lang) {
            case "zh_CN": return "槽位";
            case "zh_CHT": return "槽位";
            case "ja_JP": return "スロット";
            case "es_ES": return "ranuras";
            case "fr_FR": return "emplacements";
            case "it_IT": return "slot";
            case "en_US":
            default: return "slots";
        }
    }

    public get 首槽() {
        switch (this.lang) {
            case "zh_CN": return "首槽";
            case "zh_CHT": return "首槽";
            case "ja_JP": return "先頭";
            case "es_ES": return "Primero";
            case "fr_FR": return "Premier";
            case "it_IT": return "Primo";
            case "en_US":
            default: return "First";
        }
    }

    public get 末槽() {
        switch (this.lang) {
            case "zh_CN": return "末槽";
            case "zh_CHT": return "末槽";
            case "ja_JP": return "末尾";
            case "es_ES": return "Último";
            case "fr_FR": return "Dernier";
            case "it_IT": return "Ultimo";
            case "en_US":
            default: return "Last";
        }
    }

    public get 大纲说明() {
        switch (this.lang) {
            case "zh_CN": return "留空=纯收集书：不建槽位，先把素材摘进池，今日阅读轮到时逐篇推送；之后随时可补建槽位";
            case "zh_CHT": return "留空=純收集書：不建槽位，先把素材摘進池，今日閱讀輪到時逐篇推送；之後隨時可補建槽位";
            case "ja_JP": return "空欄=収集専用ブック：スロットなしで素材を溜め、今日の読書で順に届きます。後からスロット追加も自由";
            case "es_ES": return "Si lo dejas vacío, el libro solo recopila: sin ranuras, los materiales se acumulan y se entregan uno a uno en la lectura diaria; luego podrás añadir ranuras";
            case "fr_FR": return "Si vide, le livre sert uniquement à la collecte : sans emplacement, les matériaux s'accumulent et arrivent un à un dans la lecture du jour ; vous pourrez ajouter des emplacements plus tard";
            case "it_IT": return "Se vuoto, il libro serve solo per la raccolta: nessuno slot, i materiali si accumulano e arrivano uno alla volta nella lettura di oggi; potrai aggiungere slot in seguito";
            case "en_US":
            default: return "Leave empty for a collect-only book: no slots, materials pile up in the pool and get served one by one in daily reading; add slots anytime later";
        }
    }

    public get 大纲已识别说明() {
        switch (this.lang) {
            case "zh_CN": return "将按以上大纲建槽；建好后可随时拆分、增删槽位";
            case "zh_CHT": return "將以上大綱建槽；建好後可隨時拆分、增刪槽位";
            case "ja_JP": return "このアウトライン通りにスロットを作成します。後から分割・追加・削除は自由です";
            case "es_ES": return "Se crearán las ranuras según este esquema; después puedes dividir, añadir o quitar";
            case "fr_FR": return "Les emplacements seront créés selon ce plan ; vous pourrez ensuite scinder, ajouter ou supprimer";
            case "it_IT": return "Gli slot verranno creati secondo questa struttura; potrai poi suddividere, aggiungere o rimuovere";
            case "en_US":
            default: return "Slots will follow the outline above; split, add or remove them anytime later";
        }
    }

    // ===== 建书弹窗「工作流程」卡（五步向导，术语与浮条按钮键对齐） =====

    public get 写作流程标题() {
        switch (this.lang) {
            case "zh_CN": return "工作流程";
            case "zh_CHT": return "工作流程";
            case "ja_JP": return "進め方";
            case "es_ES": return "Cómo funciona";
            case "fr_FR": return "Comment ça marche";
            case "it_IT": return "Come funziona";
            case "en_US":
            default: return "How it works";
        }
    }

    public get 写作流程1名() {
        switch (this.lang) {
            case "zh_CN": return "大纲建槽";
            case "zh_CHT": return "大綱建槽";
            case "ja_JP": return "アウトラインで組み立て";
            case "es_ES": return "Esquema a ranuras";
            case "fr_FR": return "Du plan aux emplacements";
            case "it_IT": return "Dallo schema agli slot";
            case "en_US":
            default: return "Outline to slots";
        }
    }

    public get 写作流程1说明() {
        switch (this.lang) {
            case "zh_CN": return "粘贴大纲，一行一槽；留空先建一个默认槽，边写边拆";
            case "zh_CHT": return "貼上大綱，一行一槽；留空先建一個預設槽，邊寫邊拆";
            case "ja_JP": return "アウトラインを貼ると 1 行 1 スロット。空欄なら既定のスロットを 1 つ作り、書きながら分割できます";
            case "es_ES": return "Pega el esquema, una línea por ranura; vacío se crea una ranura por defecto para dividir luego";
            case "fr_FR": return "Collez le plan, une ligne par emplacement ; vide, un emplacement par défaut sera créé, à scinder ensuite";
            case "it_IT": return "Incolla lo schema, una riga per slot; se vuoto si crea uno slot predefinito da suddividere dopo";
            case "en_US":
            default: return "Paste an outline, one slot per line; empty starts with one default slot to split later";
        }
    }

    public get 写作流程2名() {
        switch (this.lang) {
            case "zh_CN": return "素材进槽";
            case "zh_CHT": return "素材進槽";
            case "ja_JP": return "素材をスロットへ";
            case "es_ES": return "Material a las ranuras";
            case "fr_FR": return "Matériel dans les emplacements";
            case "it_IT": return "Materiale negli slot";
            case "en_US":
            default: return "Material into slots";
        }
    }

    public get 写作流程2说明() {
        switch (this.lang) {
            case "zh_CN": return "摘抄时「入槽」推送，或在槽内「插入素材」拉取";
            case "zh_CHT": return "摘抄時「入槽」推送，或在槽內「插入素材」拉取";
            case "ja_JP": return "摘抄時に「スロットへ」で送り込み、スロット内の「素材を挿入」で引き込めます";
            case "es_ES": return "Envía con «Al ranura» al extraer, o toma con «Insertar material» dentro del slot";
            case "fr_FR": return "Poussez avec « Vers l'emplacement » en extrayant, ou tirez avec « Insérer un matériau » dans le slot";
            case "it_IT": return "Invia con «Nello slot» durante l'estrazione, oppure prendi con «Inserisci materiale» nello slot";
            case "en_US":
            default: return "Push with \"To slot\" while excerpting, or pull with \"Insert material\" inside a slot";
        }
    }

    public get 写作流程3名() {
        switch (this.lang) {
            case "zh_CN": return "在槽里写作";
            case "zh_CHT": return "在槽裡寫作";
            case "ja_JP": return "スロットで執筆";
            case "es_ES": return "Escribir en la ranura";
            case "fr_FR": return "Écrire dans l'emplacement";
            case "it_IT": return "Scrivere nello slot";
            case "en_US":
            default: return "Write in the slot";
        }
    }

    public get 写作流程3说明() {
        switch (this.lang) {
            case "zh_CN": return "滚筒轮到写作书时，自动打开上次写到的槽；素材是普通块，随意改写重排";
            case "zh_CHT": return "滾筒輪到寫作書時，自動打開上次寫到的槽；素材是普通塊，隨意改寫重排";
            case "ja_JP": return "ローテーションの番が来ると前回のスロットを自動で開きます。素材は通常ブロックなので自由に書き直せます";
            case "es_ES": return "Cuando llegue el turno se abre la ranura donde te quedaste; el material son bloques normales, reescríbelos a gusto";
            case "fr_FR": return "Quand son tour arrive, l'emplacement repris s'ouvre automatiquement ; le matériel est fait de blocs normaux, retravaillez-le librement";
            case "it_IT": return "Quando arriva il turno si riapre lo slot dove eri rimasto; il materiale è fatto di blocchi normali, riscrivilo liberamente";
            case "en_US":
            default: return "When its turn comes, the slot you left off reopens; material is plain blocks — rewrite freely";
        }
    }

    public get 写作流程4名() {
        switch (this.lang) {
            case "zh_CN": return "写完定稿";
            case "zh_CHT": return "寫完定稿";
            case "ja_JP": return "書き終えたら脱稿";
            case "es_ES": return "Finalizar al acabar";
            case "fr_FR": return "Finaliser quand c'est prêt";
            case "it_IT": return "Finalizza quando pronto";
            case "en_US":
            default: return "Finalize when done";
        }
    }

    public get 写作流程4说明() {
        switch (this.lang) {
            case "zh_CN": return "定稿的槽不再轮到，随时可解除；全部定稿即完稿";
            case "zh_CHT": return "定稿的槽不再輪到，隨時可解除；全部定稿即完稿";
            case "ja_JP": return "脱稿したスロットはローテーションから外れ、いつでも解除できます。全スロット脱稿で完成";
            case "es_ES": return "Las ranuras finalizadas salen de la rotación y se reabren a voluntad; todas finalizadas = libro terminado";
            case "fr_FR": return "Les emplacements finalisés sortent de la rotation et se rouvrent à volonté ; tous finalisés = livre achevé";
            case "it_IT": return "Gli slot finalizzati escono dalla rotazione e si riaprono a piacere; tutti finalizzati = libro completato";
            case "en_US":
            default: return "Finalized slots leave the rotation and reopen anytime; all finalized = book done";
        }
    }

    public get 写作流程5说明() {
        switch (this.lang) {
            case "zh_CN": return "全部槽按顺序合并成一篇独立文档（Pro 功能）；重复汇编以最后一次为准";
            case "zh_CHT": return "全部槽按順序合併成一篇獨立文檔（Pro 功能）；重複彙編以最後一次為準";
            case "ja_JP": return "すべてのスロットを順に 1 本の独立文書へ統合（Pro 機能）。再編纂は常に上書きです";
            case "es_ES": return "Une todas las ranuras, en orden, en un documento independiente (función Pro); recompilar sobrescribe";
            case "fr_FR": return "Fusionne tous les emplacements, dans l'ordre, en un document indépendant (fonction Pro) ; recompiler écrase";
            case "it_IT": return "Unisce tutti gli slot, in ordine, in un documento indipendente (funzione Pro); ricompilare sovrascrive";
            case "en_US":
            default: return "Merges all slots, in order, into one standalone document (Pro feature); recompiling overwrites";
        }
    }

    public get 创建中() {
        switch (this.lang) {
            case "zh_CN": return "创建中…";
            case "zh_CHT": return "建立中…";
            case "ja_JP": return "作成中…";
            case "es_ES": return "Creando…";
            case "fr_FR": return "Création…";
            case "it_IT": return "Creazione…";
            case "en_US":
            default: return "Creating…";
        }
    }

    public get 写作书创建成功() {
        switch (this.lang) {
            case "zh_CN": return "写作书创建成功";
            case "zh_CHT": return "寫作書建立成功";
            case "ja_JP": return "執筆ブックを作成しました";
            case "es_ES": return "Libro de escritura creado";
            case "fr_FR": return "Livre d'écriture créé";
            case "it_IT": return "Libro di scrittura creato";
            case "en_US":
            default: return "Writing book created";
        }
    }

    public get 写作书创建失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "写作书创建失败，请重试";
            case "zh_CHT": return "寫作書建立失敗，請重試";
            case "ja_JP": return "執筆ブックの作成に失敗しました。再試行してください";
            case "es_ES": return "Error al crear el libro de escritura, reintenta";
            case "fr_FR": return "Échec de création du livre d'écriture, réessayez";
            case "it_IT": return "Creazione del libro di scrittura non riuscita, riprova";
            case "en_US":
            default: return "Failed to create the writing book, please retry";
        }
    }

    /** addr-adapt B1 型1 处方文案骨架：建档穷尽双通道失败（DocCreateError）后统一用户提示 */
    public get 文档创建失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "文档创建失败，请重试";
            case "zh_CHT": return "文檔建立失敗，請重試";
            case "ja_JP": return "ドキュメントの作成に失敗しました。再試行してください";
            case "es_ES": return "Error al crear el documento, reintenta";
            case "fr_FR": return "Échec de création du document, réessayez";
            case "it_IT": return "Creazione del documento non riuscita, riprova";
            case "en_US":
            default: return "Failed to create the document, please retry";
        }
    }

    public get 写作书名已存在() {
        switch (this.lang) {
            case "zh_CN": return "该笔记本下已有同名文档，请换个书名";
            case "zh_CHT": return "該筆記本下已有同名文檔，請換個書名";
            case "ja_JP": return "このノートブックに同名のドキュメントがあります。別の書名にしてください";
            case "es_ES": return "Ya existe un documento con ese nombre en el cuaderno, elige otro";
            case "fr_FR": return "Un document du même nom existe déjà dans ce carnet, choisissez-en un autre";
            case "it_IT": return "Esiste già un documento con lo stesso nome in questo taccuino, scegline un altro";
            case "en_US":
            default: return "A document with this name already exists in the notebook, pick another";
        }
    }

    public get 写作中() {
        switch (this.lang) {
            case "zh_CN": return "写作中";
            case "zh_CHT": return "寫作中";
            case "ja_JP": return "執筆中";
            case "es_ES": return "Escribiendo";
            case "fr_FR": return "En écriture";
            case "it_IT": return "In scrittura";
            case "en_US":
            default: return "Writing";
        }
    }

    public get 写作书说明() {
        switch (this.lang) {
            case "zh_CN": return "写作书：片=槽位，素材在槽位中积累，全部定稿即完稿";
            case "zh_CHT": return "寫作書：片=槽位，素材在槽位中積累，全部定稿即完稿";
            case "ja_JP": return "執筆ブック：片=スロット。スロットごとに素材を貯め、全部定稿で完成";
            case "es_ES": return "Libro de escritura: pieza = ranura; acumula materiales por ranura, finalízalas todas y listo";
            case "fr_FR": return "Livre d'écriture : pièce = emplacement ; accumulez les matériaux par emplacement, finalisez-les tous";
            case "it_IT": return "Libro di scrittura: pezzo = slot; accumula materiali per slot, finalizzali tutti";
            case "en_US":
            default: return "Writing book: piece = slot; materials accumulate per slot, finalize them all to finish";
        }
    }

    public get 写作书设置说明() {
        switch (this.lang) {
            case "zh_CN": return "写作书无切分设置；片=槽位，由你规划";
            case "zh_CHT": return "寫作書無切分設置；片=槽位，由你規劃";
            case "ja_JP": return "執筆ブックに分割設定はありません。片=スロットはあなたが設計します";
            case "es_ES": return "Los libros de escritura no tienen ajustes de división; la pieza = ranura la planeas tú";
            case "fr_FR": return "Les livres d'écriture n'ont pas de réglages de découpage ; pièce = emplacement, à toi de planifier";
            case "it_IT": return "I libri di scrittura non hanno impostazioni di suddivisione; pezzo = slot, lo pianifichi tu";
            case "en_US":
            default: return "Writing books have no split settings; piece = slot, planned by you";
        }
    }

    public get 写作书请从槽位开始() {
        switch (this.lang) {
            case "zh_CN": return "写作书：进入槽位文档开始写作";
            case "zh_CHT": return "寫作書：進入槽位文檔開始寫作";
            case "ja_JP": return "執筆ブック：スロット文書に入って執筆を始めてください";
            case "es_ES": return "Libro de escritura: entra en un ranura para empezar a escribir";
            case "fr_FR": return "Livre d'écriture : entrez dans un emplacement pour commencer à écrire";
            case "it_IT": return "Libro di scrittura: entra in uno slot per iniziare a scrivere";
            case "en_US":
            default: return "Writing book: open a slot document to start writing";
        }
    }

    // ===== 期3 素材入槽（拉式选择器/推式入槽菜单） =====

    public get 插入素材() {
        switch (this.lang) {
            case "zh_CN": return "插入素材";
            case "zh_CHT": return "插入素材";
            case "ja_JP": return "素材を挿入";
            case "es_ES": return "Insertar material";
            case "fr_FR": return "Insérer un matériau";
            case "it_IT": return "Inserisci materiale";
            case "en_US":
            default: return "Insert material";
        }
    }

    public get tip插入素材() {
        switch (this.lang) {
            case "zh_CN": return "从摘抄池挑一条摘抄，整条转实插入本槽尾部";
            case "zh_CHT": return "從摘抄池挑一條摘抄，整條轉實插入本槽尾部";
            case "ja_JP": return "摘抄プールから1件選び、スロット末尾に静的コピーで挿入";
            case "es_ES": return "Elige una nota del grupo de extractos e insértala al final del ranura";
            case "fr_FR": return "Choisissez un extrait et insérez-le en fin d'emplacement";
            case "it_IT": return "Scegli un appunto dagli estratti e inseriscilo in coda allo slot";
            case "en_US":
            default: return "Pick an excerpt from the pool and append it to this slot";
        }
    }

    public get 入槽() {
        switch (this.lang) {
            case "zh_CN": return "入槽";
            case "zh_CHT": return "入槽";
            case "ja_JP": return "スロットへ";
            case "es_ES": return "Al ranura";
            case "fr_FR": return "Vers l'emplacement";
            case "it_IT": return "Nello slot";
            case "en_US":
            default: return "To slot";
        }
    }

    public get tip入槽() {
        switch (this.lang) {
            case "zh_CN": return "把这条摘抄送进写作书的槽位（摘抄本体保留）";
            case "zh_CHT": return "把這條摘抄送進寫作書的槽位（摘抄本體保留）";
            case "ja_JP": return "この摘抄を執筆ブックのスロットへ送る（摘抄本体は残る）";
            case "es_ES": return "Envía este extracto a un ranura del libro de escritura (el original se conserva)";
            case "fr_FR": return "Envoie cet extrait vers un emplacement du livre d'écriture (l'original est conservé)";
            case "it_IT": return "Invia questo estratto in uno slot del libro di scrittura (l'originale resta)";
            case "en_US":
            default: return "Send this excerpt into a writing-book slot (original kept)";
        }
    }

    public get 搜索摘抄或书名() {
        switch (this.lang) {
            case "zh_CN": return "搜索摘抄或书名…";
            case "zh_CHT": return "搜索摘抄或書名…";
            case "ja_JP": return "摘抄または書名を検索…";
            case "es_ES": return "Buscar extracto o libro…";
            case "fr_FR": return "Rechercher extrait ou livre…";
            case "it_IT": return "Cerca estratto o libro…";
            case "en_US":
            default: return "Search excerpts or books…";
        }
    }

    public get 还没有任何摘抄() {
        switch (this.lang) {
            case "zh_CN": return "还没有任何摘抄（先在阅读中摘抄积累素材）";
            case "zh_CHT": return "還沒有任何摘抄（先在閱讀中摘抄積累素材）";
            case "ja_JP": return "摘抄がまだありません（読書中に摘抄して素材を貯めましょう）";
            case "es_ES": return "Aún no hay extractos (acumula material extrayendo al leer)";
            case "fr_FR": return "Aucun extrait pour l'instant (accumulez en extrayant pendant la lecture)";
            case "it_IT": return "Ancora nessun estratto (accumula materiale estratto leggendo)";
            case "en_US":
            default: return "No excerpts yet (collect materials by excerpting while reading)";
        }
    }

    public get 该摘抄无内容块() {
        switch (this.lang) {
            case "zh_CN": return "这条摘抄没有内容块，未插入";
            case "zh_CHT": return "這條摘抄沒有內容塊，未插入";
            case "ja_JP": return "この摘抄には内容ブロックがなく、挿入しませんでした";
            case "es_ES": return "Este extracto no tiene bloques de contenido, no se insertó";
            case "fr_FR": return "Cet extrait n'a pas de blocs de contenu, rien n'a été inséré";
            case "it_IT": return "Questo estratto non ha blocchi di contenuto, nessuna inserzione";
            case "en_US":
            default: return "This excerpt has no content blocks; nothing inserted";
        }
    }

    public get 插入素材失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "插入素材失败，请重试";
            case "zh_CHT": return "插入素材失敗，請重試";
            case "ja_JP": return "素材の挿入に失敗しました。再試行してください";
            case "es_ES": return "Error al insertar el material, reintenta";
            case "fr_FR": return "Échec de l'insertion du matériau, réessayez";
            case "it_IT": return "Inserimento del materiale non riuscito, riprova";
            case "en_US":
            default: return "Failed to insert material, please retry";
        }
    }

    public 已插入N块素材(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已插入 ${n} 块素材`;
            case "zh_CHT": return `已插入 ${n} 塊素材`;
            case "ja_JP": return `${n} ブロックの素材を挿入しました`;
            case "es_ES": return `Se insertaron ${n} bloques de material`;
            case "fr_FR": return `${n} blocs de matériau insérés`;
            case "it_IT": return `Inseriti ${n} blocchi di materiale`;
            case "en_US":
            default: return `Inserted ${n} material block${n === 1 ? "" : "s"}`;
        }
    }

    public get 还没有可入槽的写作书() {
        switch (this.lang) {
            case "zh_CN": return "还没有可入槽的写作书（先新建一本，或现有书已全部完稿）";
            case "zh_CHT": return "還沒有可入槽的寫作書（先新建一本，或現有書已全部完稿）";
            case "ja_JP": return "入れられる執筆ブックがありません（新規作成するか、既存書が完稿済みです）";
            case "es_ES": return "No hay libro de escritura disponible (crea uno, o los existentes ya están terminados)";
            case "fr_FR": return "Aucun livre d'écriture disponible (créez-en un, ou ceux existants sont finis)";
            case "it_IT": return "Nessun libro di scrittura disponibile (creane uno, o quelli esistenti sono finiti)";
            case "en_US":
            default: return "No writing book to receive this (create one, or existing ones are all finished)";
        }
    }

    public 已入槽本书该槽(n: number, book: string) {
        switch (this.lang) {
            case "zh_CN": return `已入《${book}》：${n} 块素材进槽`;
            case "zh_CHT": return `已入《${book}》：${n} 塊素材進槽`;
            case "ja_JP": return `『${book}』へ挿入：${n} ブロック`;
            case "es_ES": return `Insertado en «${book}»: ${n} bloques`;
            case "fr_FR": return `Inséré dans « ${book} » : ${n} blocs`;
            case "it_IT": return `Inserito in «${book}»: ${n} blocchi`;
            case "en_US":
            default: return `Inserted into "${book}": ${n} blocks`;
        }
    }

    /** □1 定向喂池（matfeed）：入槽菜单每本书 submenu 首项的池动作文案 */
    public get 收进素材池() {
        switch (this.lang) {
            case "zh_CN": return "→ 收进素材池";
            case "zh_CHT": return "→ 收進素材池";
            case "ja_JP": return "→ 素材プールへ";
            case "es_ES": return "→ Al fondo de materiales";
            case "fr_FR": return "→ Vers le fonds de matériaux";
            case "it_IT": return "→ Al fondo materiali";
            case "en_US":
            default: return "→ Material pool";
        }
    }

    public get 移入素材池() {
        switch (this.lang) {
            case "zh_CN": return "移入素材池";
            case "zh_CHT": return "移入素材池";
            case "ja_JP": return "素材プールへ移動";
            case "es_ES": return "Mover al fondo de materiales";
            case "fr_FR": return "Déplacer vers le fonds de matériaux";
            case "it_IT": return "Sposta nel fondo materiali";
            case "en_US":
            default: return "Move to material pool";
        }
    }

    /** progtail □1 复制留底：移入的并列档——原文档不动，副本进目标书池 */
    public get 复制入素材池() {
        switch (this.lang) {
            case "zh_CN": return "复制入素材池";
            case "zh_CHT": return "複製入素材池";
            case "ja_JP": return "素材プールへ複製";
            case "es_ES": return "Copiar al fondo de materiales";
            case "fr_FR": return "Copier vers le fonds de matériaux";
            case "it_IT": return "Copia nel fondo materiali";
            case "en_US":
            default: return "Copy to material pool";
        }
    }

    public 已收进素材池书名(book: string) {
        switch (this.lang) {
            case "zh_CN": return `已收进《${book}》素材池`;
            case "zh_CHT": return `已收進《${book}》素材池`;
            case "ja_JP": return `『${book}』の素材プールに収めました`;
            case "es_ES": return `Guardado en el fondo de «${book}»`;
            case "fr_FR": return `Enregistré dans le fonds de « ${book} »`;
            case "it_IT": return `Salvato nel fondo di «${book}»`;
            case "en_US":
            default: return `Collected into the pool of "${book}"`;
        }
    }

    public 已移入素材池书名(book: string) {
        switch (this.lang) {
            case "zh_CN": return `已移入《${book}》素材池`;
            case "zh_CHT": return `已移入《${book}》素材池`;
            case "ja_JP": return `『${book}』の素材プールへ移動しました`;
            case "es_ES": return `Movido al fondo de «${book}»`;
            case "fr_FR": return `Déplacé vers le fonds de « ${book} »`;
            case "it_IT": return `Spostato nel fondo di «${book}»`;
            case "en_US":
            default: return `Moved into the pool of "${book}"`;
        }
    }

    /** progtail □1 复制留底 toast：原文档保留不动（与移入的「已搬走」口径对仗） */
    public 已复制入素材池书名(book: string) {
        switch (this.lang) {
            case "zh_CN": return `已复制入《${book}》素材池，原文档保留`;
            case "zh_CHT": return `已複製入《${book}》素材池，原文檔保留`;
            case "ja_JP": return `『${book}』の素材プールへ複製しました（元の文書は残ります）`;
            case "es_ES": return `Copiado al fondo de «${book}»; el original permanece`;
            case "fr_FR": return `Copié dans le fonds de « ${book} » ; l'original reste`;
            case "it_IT": return `Copiato nel fondo di «${book}»; l'originale resta`;
            case "en_US":
            default: return `Copied into the pool of "${book}"; the original stays`;
        }
    }

    /** 期C 变形汇总：本文档内容被入槽的去重槽数（徽标+痕迹 aria+菜单标题共用） */
    public 已入N槽(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已入 ${n} 槽`;
            case "zh_CHT": return `已入 ${n} 槽`;
            case "ja_JP": return `${n} スロットへ挿入済み`;
            case "es_ES": return `En ${n} ranuras`;
            case "fr_FR": return `Dans ${n} emplacements`;
            case "it_IT": return `In ${n} slot`;
            case "en_US":
            default: return `In ${n} slots`;
        }
    }

    /** 期D 池管理：写作书书态浮层的批量发送入口（DigestAllDialog manage 模式） */
    public get 管理素材池() {
        switch (this.lang) {
            case "zh_CN": return "管理素材池";
            case "zh_CHT": return "管理素材池";
            case "ja_JP": return "素材プールを管理";
            case "es_ES": return "Gestionar banco de material";
            case "fr_FR": return "Gérer le bac de matériaux";
            case "it_IT": return "Gestisci pool materiali";
            case "en_US":
            default: return "Manage material pool";
        }
    }

    /** □2 入口前移：浮条平铺区格/槽片右键「管理素材池」三行制 tooltip 第二行 */
    public get tip管理素材池() {
        switch (this.lang) {
            case "zh_CN": return "勾选多篇素材，批量复制或移动入槽";
            case "zh_CHT": return "勾選多篇素材，批量複製或移動入槽";
            case "ja_JP": return "複数の素材を選び、スロットへ一括コピー・移動";
            case "es_ES": return "Selecciona materiales y cópialos o muévelos al slot en lote";
            case "fr_FR": return "Sélectionnez des matériaux et copiez-les ou déplacez-les en bloc";
            case "it_IT": return "Seleziona più materiali e copiali o spostali in blocco";
            case "en_US":
            default: return "Select materials and copy or move them to slots in bulk";
        }
    }

    /** 期D 批量发送汇总 toast：三段按需拼接（skipped=无实质块的僵尸池条目、
     *  failed=单篇失败不阻断续跑后的计数） */
    public 批量入槽汇总(ok: number, skipped: number, failed: number) {
        const zh = this.lang === "zh_CN" || this.lang === "zh_CHT";
        let s = zh ? `已入槽 ${ok} 篇` : `Sent ${ok} to slot`;
        if (skipped > 0) s += zh ? `，${skipped} 篇无内容已跳过` : `, ${skipped} empty skipped`;
        if (failed > 0) s += zh ? `，${failed} 篇失败请重试` : `, ${failed} failed`;
        return s;
    }

    // ============ progfeatpool 件4 批量整理摘抄（入素材池/换籍 UI 化） ============

    /** 书卡右键菜单项（打开该书摘抄批量选择器） */
    public get 批量整理摘抄() {
        switch (this.lang) {
            case "zh_CN": return "批量整理摘抄…";
            case "zh_CHT": return "批次整理摘抄…";
            case "en_US":
            default: return "Batch organize digests…";
        }
    }

    /** 摘抄子排钮三行制 tooltip：第一行短名 */
    public get 批量整理() {
        switch (this.lang) {
            case "zh_CN": return "批量整理";
            case "zh_CHT": return "批次整理";
            case "en_US":
            default: return "Batch organize";
        }
    }

    public get tip批量整理() {
        switch (this.lang) {
            case "zh_CN": return "勾选本书摘抄，批量复制或换籍进写作书素材池";
            case "zh_CHT": return "勾選本書摘抄，批次複製或換籍進寫作書素材池";
            case "en_US":
            default: return "Select digests of this book, then copy or move them into a writing book's material pool in bulk";
        }
    }

    /** Dialog 头部说明行（信息平铺不藏 hover）；cap=单批上限（POOL_BATCH_CAP 注入防漂移） */
    public 批量整理摘抄说明(cap: number) {
        switch (this.lang) {
            case "zh_CN": return `勾选摘抄，批量复制（留底）或换籍（移动）进写作书素材池，单批至多 ${cap} 篇`;
            case "zh_CHT": return `勾選摘抄，批次複製（留底）或換籍（移動）進寫作書素材池，單批至多 ${cap} 篇`;
            case "en_US":
            default: return `Select digests to copy (keep original) or move into a writing book's material pool, up to ${cap} per batch`;
        }
    }

    /** >100 UI 侧先拦提示（引擎壳抛错兜底同口径：按去重后计数） */
    public 批量超上限提示(n: number, cap: number) {
        switch (this.lang) {
            case "zh_CN": return `本批 ${n} 篇超出单批上限 ${cap} 篇，请分批整理（建议每批 50~100 篇）`;
            case "zh_CHT": return `本批 ${n} 篇超出單批上限 ${cap} 篇，請分批整理（建議每批 50~100 篇）`;
            case "en_US":
            default: return `This batch has ${n} digests, over the ${cap} per-batch limit. Split it (50-100 per batch recommended)`;
        }
    }

    public get 批量复制入池() {
        switch (this.lang) {
            case "zh_CN": return "批量复制入池";
            case "zh_CHT": return "批次複製入池";
            case "en_US":
            default: return "Copy to pool";
        }
    }

    public get 批量换籍() {
        switch (this.lang) {
            case "zh_CN": return "批量换籍";
            case "zh_CHT": return "批次換籍";
            case "en_US":
            default: return "Move to pool";
        }
    }

    /** 换籍前 confirm（移动=摘抄文档迁出本书清单，破坏性须确认；DigestAllDialog
     *  「移动素材确认」同款纪律） */
    public 换籍摘抄确认(n: number) {
        switch (this.lang) {
            case "zh_CN": return `换籍将把 ${n} 篇摘抄文档移入目标书素材池（本书清单中移除），确认继续？`;
            case "zh_CHT": return `換籍將把 ${n} 篇摘抄文件移入目標書素材池（本書清單中移除），確認繼續？`;
            case "en_US":
            default: return `Move ${n} digest doc(s) into the target book's material pool (removed from this book's list)?`;
        }
    }

    /** 跑批中逐项进度（引擎串行壳 log 注入解析驱动） */
    public 批量整理进度(done: number, total: number) {
        switch (this.lang) {
            case "zh_CN": return `整理中 ${done}/${total}`;
            case "zh_CHT": return `整理中 ${done}/${total}`;
            case "en_US":
            default: return `Organizing ${done}/${total}`;
        }
    }

    /** 回执 headline：copy/move 动词差异化（引擎收尾 log 直译） */
    public 批量复制入池汇总(ok: number, skipped: number, failed: number) {
        const zh = this.lang === "zh_CN" || this.lang === "zh_CHT";
        let s = zh ? `已入池 ${ok} 篇` : `Copied ${ok} to pool`;
        if (skipped > 0) s += zh ? `，跳过 ${skipped} 篇` : `, ${skipped} skipped`;
        if (failed > 0) s += zh ? `，失败 ${failed} 篇` : `, ${failed} failed`;
        return s;
    }

    public 批量换籍汇总(ok: number, skipped: number, failed: number) {
        const zh = this.lang === "zh_CN" || this.lang === "zh_CHT";
        let s = zh ? `已换籍 ${ok} 篇` : `Moved ${ok} to pool`;
        if (skipped > 0) s += zh ? `，跳过 ${skipped} 篇` : `, ${skipped} skipped`;
        if (failed > 0) s += zh ? `，失败 ${failed} 篇` : `, ${failed} failed`;
        return s;
    }

    /** copy 回执差异化重试行（引擎 log「重试请只传返回值 failed 里的 id（复制非幂等，
     *  整批重跑会双份）」直译）+ 配套重试钮短标 */
    public get 重试只传失败篇提示() {
        switch (this.lang) {
            case "zh_CN": return "复制非幂等：重试只传失败篇的 id，整批重跑会产生双份副本";
            case "zh_CHT": return "複製非冪等：重試只傳失敗篇的 id，整批重跑會產生雙份副本";
            case "en_US":
            default: return "Copy is not idempotent: retry with only the failed ids — rerunning the whole batch would duplicate copies";
        }
    }

    public get 重试失败篇() {
        switch (this.lang) {
            case "zh_CN": return "重试失败篇";
            case "zh_CHT": return "重試失敗篇";
            case "en_US":
            default: return "Retry failed";
        }
    }

    /** move 回执差异化重试行（引擎 log「换籍幂等，整批重跑安全（已在目标书的自动
     *  跳过，不会重复搬）」直译）+ 配套重跑钮短标 */
    public get 换籍整批重跑安全提示() {
        switch (this.lang) {
            case "zh_CN": return "换籍幂等：整批重跑安全（已在目标书的自动跳过，不会重复搬）";
            case "zh_CHT": return "換籍冪等：整批重跑安全（已在目標書的自動跳過，不會重複搬）";
            case "en_US":
            default: return "Move is idempotent: rerunning the whole batch is safe (already-moved ones are skipped, never duplicated)";
        }
    }

    public get 整批重跑() {
        switch (this.lang) {
            case "zh_CN": return "整批重跑";
            case "zh_CHT": return "整批重跑";
            case "en_US":
            default: return "Rerun batch";
        }
    }

    /** 目标书一级菜单空态（无可用写作书=无从选目标） */
    public get 还没有写作书可入池() {
        switch (this.lang) {
            case "zh_CN": return "还没有写作书可入池（先创建写作书）";
            case "zh_CHT": return "還沒有寫作書可入池（先建立寫作書）";
            case "en_US":
            default: return "No writing book available yet (create one first)";
        }
    }

    /** 子排 batchpool 钮 $bookID 空窗兜底（理论不可达：free 态钮不上排——防御分支文案） */
    public get 无法识别所属书() {
        switch (this.lang) {
            case "zh_CN": return "无法识别本文档所属的书";
            case "zh_CHT": return "無法識別本文檔所屬的書";
            case "en_US":
            default: return "Cannot resolve the book this document belongs to";
        }
    }

    // ============ matflow（0914 □2+□5 合拍）素材池出口+翻素材+护卡断句 ============

    /** IA 重排：写作书语境「本书摘抄」改称「本书素材」（鸟 11:58 帖：写作书下的摘抄
     *  心智模型=素材，v3.11 素材字标印证） */
    public get 本书素材() {
        switch (this.lang) {
            case "zh_CN": return "本书素材";
            case "zh_CHT": return "本書素材";
            case "ja_JP": return "この本の素材";
            case "es_ES": return "Materiales del libro";
            case "fr_FR": return "Matériaux du livre";
            case "it_IT": return "Materiali del libro";
            case "en_US":
            default: return "Book materials";
        }
    }

    public get tip本书素材() {
        switch (this.lang) {
            case "zh_CN": return "查看本书素材池里都有什么（写作书语境：摘抄即素材）";
            case "zh_CHT": return "查看本書素材池裡都有什麼（寫作書語境：摘抄即素材）";
            case "ja_JP": return "この本の素材プールの中身を確認（執筆本では摘録＝素材）";
            case "es_ES": return "Ver qué hay en el banco de materiales del libro";
            case "fr_FR": return "Voir le contenu du bac de matériaux du livre";
            case "it_IT": return "Vedi cosa c'è nel pool materiali del libro";
            case "en_US":
            default: return "See what is in this book's material pool";
        }
    }

    /** B1 翻素材（piece 态浮条写作管理格）：洗牌轮转跳去读下一条素材 */
    public get 翻素材() {
        switch (this.lang) {
            case "zh_CN": return "翻素材";
            case "zh_CHT": return "翻素材";
            case "ja_JP": return "素材をめくる";
            case "es_ES": return "Cambiar material";
            case "fr_FR": return "Feuilleter";
            case "it_IT": return "Sfoglia materiali";
            case "en_US":
            default: return "Flip material";
        }
    }

    public get tip翻素材() {
        switch (this.lang) {
            case "zh_CN": return "随机起点轮转跳到下一条未消化素材，读完在素材页继续上下条";
            case "zh_CHT": return "隨機起點輪轉跳到下一條未消化素材，讀完在素材頁繼續上下條";
            case "ja_JP": return "ランダム起点で次の未消化素材へ。読み終えたら素材ページで前後移動";
            case "es_ES": return "Salta rotando al siguiente material no digerido desde un punto aleatorio";
            case "fr_FR": return "Passe en rotation au prochain matériau non digéré depuis un départ aléatoire";
            case "it_IT": return "Salta a rotazione al prossimo materiale non digerito da un punto casuale";
            case "en_US":
            default: return "Rotate to the next undigested material from a random start";
        }
    }

    public get 素材池没有未消化素材() {
        switch (this.lang) {
            case "zh_CN": return "素材池里没有未消化的素材了";
            case "zh_CHT": return "素材池裡沒有未消化的素材了";
            case "ja_JP": return "未消化の素材はもうありません";
            case "es_ES": return "No quedan materiales sin digerir en el banco";
            case "fr_FR": return "Plus de matériaux non digérés dans le bac";
            case "it_IT": return "Nessun materiale non digerito nel pool";
            case "en_US":
            default: return "No undigested materials left in the pool";
        }
    }

    public get 已是唯一未消化素材() {
        switch (this.lang) {
            case "zh_CN": return "这条已经是唯一未消化的素材了";
            case "zh_CHT": return "這條已經是唯一未消化的素材了";
            case "ja_JP": return "これは唯一の未消化素材です";
            case "es_ES": return "Este es el único material sin digerir";
            case "fr_FR": return "C'est le seul matériau non digéré";
            case "it_IT": return "Questo è l'unico materiale non digerito";
            case "en_US":
            default: return "This is the only undigested material";
        }
    }

    /** matflow 通用失败文案（review P2：翻素材/删除/转出/标记的 catch 复用——旧键「插入素材失败」语义错位） */
    public get 操作失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "操作失败，请重试";
            case "zh_CHT": return "操作失敗，請重試";
            case "ja_JP": return "操作に失敗しました。もう一度お試しください";
            case "es_ES": return "La operación falló, inténtalo de nuevo";
            case "fr_FR": return "L'opération a échoué, veuillez réessayer";
            case "it_IT": return "Operazione non riuscita, riprova";
            case "en_US":
            default: return "Operation failed, please retry";
        }
    }

    /** 解除关联·可逆档（0914 拍板两档并存）：🔨 消化标记 */
    public get 标记已消化() {
        switch (this.lang) {
            case "zh_CN": return "标记已消化";
            case "zh_CHT": return "標記已消化";
            case "ja_JP": return "消化済みにする";
            case "es_ES": return "Marcar digerido";
            case "fr_FR": return "Marquer digéré";
            case "it_IT": return "Segna digerito";
            case "en_US":
            default: return "Mark digested";
        }
    }

    public get 取消消化标记() {
        switch (this.lang) {
            case "zh_CN": return "取消消化标记";
            case "zh_CHT": return "取消消化標記";
            case "ja_JP": return "消化済みを解除";
            case "es_ES": return "Quitar marca de digerido";
            case "fr_FR": return "Retirer la marque digéré";
            case "it_IT": return "Rimuovi digerito";
            case "en_US":
            default: return "Unmark digested";
        }
    }

    public 已标记N篇已消化(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已标记 ${n} 篇已消化（留在池里、沉底弱化）`;
            case "zh_CHT": return `已標記 ${n} 篇已消化（留在池裡、沉底弱化）`;
            case "ja_JP": return `${n} 件を消化済みにしました（プールに残り薄表示）`;
            case "es_ES": return `${n} marcados como digeridos (permanecen en el banco, atenuados)`;
            case "fr_FR": return `${n} marqués digérés (restent dans le bac, atténués)`;
            case "it_IT": return `${n} segnati digeriti (restano nel pool, attenuati)`;
            case "en_US":
            default: return `${n} marked digested (kept in pool, dimmed)`;
        }
    }

    public 已取消N篇消化标记(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已取消 ${n} 篇的消化标记`;
            case "zh_CHT": return `已取消 ${n} 篇的消化標記`;
            case "ja_JP": return `${n} 件の消化済みマークを解除しました`;
            case "es_ES": return `Marca de digerido retirada de ${n}`;
            case "fr_FR": return `Marque digéré retirée pour ${n}`;
            case "it_IT": return `Marca digerito rimossa da ${n}`;
            case "en_US":
            default: return `Undigested mark removed from ${n}`;
        }
    }

    /** 解除关联·物理档（鸟建议）：转普通摘抄落「摘抄」总夹 */
    public get 转出为摘抄() {
        switch (this.lang) {
            case "zh_CN": return "转出为摘抄";
            case "zh_CHT": return "轉出為摘錄";
            case "ja_JP": return "摘録へ転出";
            case "es_ES": return "Convertir en excerpt";
            case "fr_FR": return "Convertir en extrait";
            case "it_IT": return "Converti in estratto";
            case "en_US":
            default: return "Convert to excerpt";
        }
    }

    public get tip转出为摘抄() {
        switch (this.lang) {
            case "zh_CN": return "移出素材池，转成普通摘抄落到「摘抄」总夹；已入槽的胶囊不受影响";
            case "zh_CHT": return "移出素材池，轉成普通摘錄落到「摘錄」總夾；已入槽的膠囊不受影響";
            case "ja_JP": return "素材プールから出し、通常の摘録として「摘録」フォルダへ。スロットのカプセルには影響しません";
            case "es_ES": return "Saca del banco y lo vuelve un excerpt normal en la carpeta central; las cápsulas en slots no se ven afectadas";
            case "fr_FR": return "Sort du bac et devient un extrait normal dans le dossier central ; les gélules déjà placées ne sont pas affectées";
            case "it_IT": return "Esce dal pool e diventa un estratto normale nella cartella centrale; le capsule già inserite non cambiano";
            case "en_US":
            default: return "Leaves the pool and becomes a normal excerpt in the central folder; capsules already in slots are unaffected";
        }
    }

    public 转出为摘抄确认(n: number) {
        switch (this.lang) {
            case "zh_CN": return `将 ${n} 篇素材移出本书素材池，转成普通摘抄落到「摘抄」总夹。\n转出后不再是本书素材（想回来需重新挂池）；已入槽的胶囊不受影响。`;
            case "zh_CHT": return `將 ${n} 篇素材移出本書素材池，轉成普通摘錄落到「摘錄」總夾。\n轉出後不再是本書素材（想回來需重新掛池）；已入槽的膠囊不受影響。`;
            case "ja_JP": return `${n} 件の素材をプールから出し、通常の摘録として「摘録」フォルダへ移します。\n元に戻すには再登録が必要です。スロットのカプセルは影響しません。`;
            case "es_ES": return `Sacará ${n} materiales del banco para convertirlos en excerpts normales en la carpeta central.\nNo volverán a ser materiales de este libro; las cápsulas no se ven afectadas.`;
            case "fr_FR": return `Sortira ${n} matériaux du bac pour en faire des extraits normaux dans le dossier central.\nIls ne seront plus des matériaux de ce livre ; les gélules ne sont pas affectées.`;
            case "it_IT": return `Sposterà ${n} materiali dal pool trasformandoli in estratti normali nella cartella centrale.\nNon saranno più materiali di questo libro; le capsule non cambiano.`;
            case "en_US":
            default: return `Will move ${n} materials out of this book's pool as normal excerpts into the central folder.\nThey will no longer be this book's materials; capsules already placed are unaffected.`;
        }
    }

    public 已转出N篇为摘抄(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已转出 ${n} 篇为普通摘抄（落在「摘抄」总夹）`;
            case "zh_CHT": return `已轉出 ${n} 篇為普通摘錄（落在「摘錄」總夾）`;
            case "ja_JP": return `${n} 件を通常の摘録へ転出しました（「摘録」フォルダ）`;
            case "es_ES": return `${n} convertidos en excerpts normales (carpeta central)`;
            case "fr_FR": return `${n} convertis en extraits normaux (dossier central)`;
            case "it_IT": return `${n} convertiti in estratti normali (cartella centrale)`;
            case "en_US":
            default: return `${n} converted to normal excerpts (central folder)`;
        }
    }

    public get 已转出为摘抄() {
        switch (this.lang) {
            case "zh_CN": return "已转出为普通摘抄（落在「摘抄」总夹）";
            case "zh_CHT": return "已轉出為普通摘錄（落在「摘錄」總夾）";
            case "ja_JP": return "通常の摘録へ転出しました（「摘録」フォルダ）";
            case "es_ES": return "Convertido en excerpt normal (carpeta central)";
            case "fr_FR": return "Converti en extrait normal (dossier central)";
            case "it_IT": return "Convertito in estratto normale (cartella centrale)";
            case "en_US":
            default: return "Converted to a normal excerpt (central folder)";
        }
    }

    /** 出口·删除档：连摘抄本体一起删 */
    public get 删除素材() {
        switch (this.lang) {
            case "zh_CN": return "删除素材";
            case "zh_CHT": return "刪除素材";
            case "ja_JP": return "素材を削除";
            case "es_ES": return "Eliminar material";
            case "fr_FR": return "Supprimer le matériau";
            case "it_IT": return "Elimina materiale";
            case "en_US":
            default: return "Delete material";
        }
    }

    public get tip删除素材() {
        switch (this.lang) {
            case "zh_CN": return "删除这篇素材文档（连摘抄本体），不可恢复";
            case "zh_CHT": return "刪除這篇素材文檔（連摘錄本體），不可恢復";
            case "ja_JP": return "この素材文書を摘録本体ごと削除します（元に戻せません）";
            case "es_ES": return "Elimina este documento de material (el excerpt en sí); no se puede deshacer";
            case "fr_FR": return "Supprime ce document matériel (l'extrait lui-même) ; irréversible";
            case "it_IT": return "Elimina questo documento materiale (l'estratto stesso); irreversibile";
            case "en_US":
            default: return "Deletes this material document (the excerpt itself); cannot be undone";
        }
    }

    public 删除素材确认(n: number) {
        switch (this.lang) {
            case "zh_CN": return `彻底删除 ${n} 篇素材文档（连摘抄本体）？\n删除不可恢复；已入槽的胶囊会失去跳转目标。`;
            case "zh_CHT": return `徹底刪除 ${n} 篇素材文檔（連摘錄本體）？\n刪除不可恢復；已入槽的膠囊會失去跳轉目標。`;
            case "ja_JP": return `${n} 件の素材文書を摘録本体ごと完全削除しますか？\n削除は元に戻せません。スロットのカプセルのリンク先が失われます。`;
            case "es_ES": return `¿Eliminar definitivamente ${n} documentos de material (el excerpt en sí)?\nNo se puede deshacer; las cápsulas en slots perderán su destino.`;
            case "fr_FR": return `Supprimer définitivement ${n} documents matériels (l'extrait lui-même) ?\nIrréversible ; les gélules perdront leur cible.`;
            case "it_IT": return `Eliminare definitivamente ${n} documenti materiale (l'estratto stesso)?\nIrreversibile; le capsule perderanno la destinazione.`;
            case "en_US":
            default: return `Permanently delete ${n} material documents (the excerpts themselves)?\nThis cannot be undone; capsules already in slots will lose their jump target.`;
        }
    }

    public 已删除N篇素材(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已删除 ${n} 篇素材`;
            case "zh_CHT": return `已刪除 ${n} 篇素材`;
            case "ja_JP": return `${n} 件の素材を削除しました`;
            case "es_ES": return `${n} materiales eliminados`;
            case "fr_FR": return `${n} matériaux supprimés`;
            case "it_IT": return `${n} materiali eliminati`;
            case "en_US":
            default: return `${n} materials deleted`;
        }
    }

    public get 已删除素材() {
        switch (this.lang) {
            case "zh_CN": return "已删除该素材";
            case "zh_CHT": return "已刪除該素材";
            case "ja_JP": return "この素材を削除しました";
            case "es_ES": return "Material eliminado";
            case "fr_FR": return "Matériau supprimé";
            case "it_IT": return "Materiale eliminato";
            case "en_US":
            default: return "Material deleted";
        }
    }

    /** need-0924-03 □3：单篇删除且该素材为最后线索（同源无存活胶囊）——出处兜记忆 */
    public 已删除素材最后线索(name: string) {
        switch (this.lang) {
            case "zh_CN": return `已删除素材；这是《${name}》的最后一条线索`;
            case "zh_CHT": return `已刪除素材；這是《${name}》的最後一條線索`;
            case "ja_JP": return `素材を削除しました。『${name}』の最後の手がかりでした`;
            case "es_ES": return `Material eliminado; era la última pista de «${name}»`;
            case "fr_FR": return `Matériau supprimé ; c'était le dernier indice de « ${name} »`;
            case "it_IT": return `Materiale eliminato; era l'ultimo indizio di «${name}»`;
            case "en_US":
            default: return `Material deleted; this was the last trace of "${name}"`;
        }
    }

    /** □3 批量版：names=批内最后线索素材的出处名（书名/文档名） */
    public 已删除N篇素材M篇最后线索(n: number, names: string[]) {
        const m = names.length;
        switch (this.lang) {
            case "zh_CN": return `已删除 ${n} 篇素材；其中 ${m} 篇是最后线索：${names.map(s => `《${s}》`).join("、")}`;
            case "zh_CHT": return `已刪除 ${n} 篇素材；其中 ${m} 篇是最後線索：${names.map(s => `《${s}》`).join("、")}`;
            case "ja_JP": return `${n} 件の素材を削除しました。うち ${m} 件が最後の手がかりでした：${names.map(s => `『${s}』`).join("・")}`;
            case "es_ES": return `${n} materiales eliminados; ${m} eran la última pista: ${names.map(s => `«${s}»`).join(", ")}`;
            case "fr_FR": return `${n} matériaux supprimés ; ${m} étaient le dernier indice : ${names.map(s => `« ${s} »`).join(", ")}`;
            case "it_IT": return `${n} materiali eliminati; ${m} erano l'ultimo indizio: ${names.map(s => `«${s}»`).join(", ")}`;
            case "en_US":
            default: return `${n} materials deleted; ${m} were the last trace: ${names.map(s => `"${s}"`).join(", ")}`;
        }
    }

    /** 护卡断句（0914 □5 分片放开）：挂闪卡段落被拦的两种收场 */
    public 断句完成N块M句跳K段(blocks: number, sentences: number, skipped: number) {
        switch (this.lang) {
            case "zh_CN": return `断句完成：${blocks} 块 ${sentences} 句（跳过 ${skipped} 段挂闪卡的段落）`;
            case "zh_CHT": return `斷句完成：${blocks} 塊 ${sentences} 句（跳過 ${skipped} 段掛閃卡的段落）`;
            case "ja_JP": return `分割完了：${blocks} ブロック ${sentences} 文（フラッシュカード付きの ${skipped} 段をスキップ）`;
            case "es_ES": return `División completa: ${blocks} bloques, ${sentences} frases (${skipped} párrafos con tarjetas omitidos)`;
            case "fr_FR": return `Découpage terminé : ${blocks} blocs, ${sentences} phrases (${skipped} paragraphes à cartes ignorés)`;
            case "it_IT": return `Divisione completata: ${blocks} blocchi, ${sentences} frasi (${skipped} paragrafi con carte saltati)`;
            case "en_US":
            default: return `Split done: ${blocks} blocks, ${sentences} sentences (${skipped} card-bound paragraphs skipped)`;
        }
    }

    /** 断句部分失败（review P1-1/P2-2）：kramdown 读失败+插失败合并计数——原文未动是
     *  数据安全信息，优先级高于护卡跳过文案（两者同现的罕见态挂卡文案让位）。 */
    public 断句完成N块M句失败K段(blocks: number, sentences: number, failed: number) {
        switch (this.lang) {
            case "zh_CN": return `断句完成：${blocks} 块 ${sentences} 句（${failed} 段处理失败，原文未动，可重试）`;
            case "zh_CHT": return `斷句完成：${blocks} 塊 ${sentences} 句（${failed} 段處理失敗，原文未動，可重試）`;
            case "ja_JP": return `分割完了：${blocks} ブロック ${sentences} 文（${failed} 段の処理に失敗、原文は変更せず、再試行できます）`;
            case "es_ES": return `División completa: ${blocks} bloques, ${sentences} frases (${failed} párrafos fallidos, original intacto, reintente)`;
            case "fr_FR": return `Découpage terminé : ${blocks} blocs, ${sentences} phrases (${failed} paragraphes en échec, original intact, réessayez)`;
            case "it_IT": return `Divisione completata: ${blocks} blocchi, ${sentences} frasi (${failed} paragrafi falliti, originale intatto, riprovare)`;
            case "en_US":
            default: return `Split done: ${blocks} blocks, ${sentences} sentences (${failed} paragraphs failed, originals untouched, retry)`;
        }
    }

    public get 选中段落都挂闪卡() {
        switch (this.lang) {
            case "zh_CN": return "选中的段落都挂着闪卡，就地拆会断卡链——请拆其他段落，或整片重插";
            case "zh_CHT": return "選中的段落都掛著閃卡，就地拆會斷卡鏈——請拆其他段落，或整片重插";
            case "ja_JP": return "選択した段落はすべてフラッシュカード付きです。分割するとカードが切れます——他の段落か再挿入を利用してください";
            case "es_ES": return "Los párrafos seleccionados tienen tarjetas; dividirlos rompería el enlace — usa otros párrafos o reinserta";
            case "fr_FR": return "Les paragraphes sélectionnés ont des cartes ; les diviser casserait le lien — utilisez d'autres paragraphes ou réinsérez";
            case "it_IT": return "I paragrafi selezionati hanno carte; dividerli romperebbe il collegamento — usa altri paragrafi o reinserisci";
            case "en_US":
            default: return "The selected paragraphs all have flashcards; splitting them would break the card links — split other paragraphs or use refill";
        }
    }

    public 已选N篇(n: number) {
        switch (this.lang) {
            case "zh_CN": return `已选 ${n} 篇`;
            case "zh_CHT": return `已選 ${n} 篇`;
            case "ja_JP": return `${n} 件選択中`;
            case "es_ES": return `${n} seleccionados`;
            case "fr_FR": return `${n} sélectionnés`;
            case "it_IT": return `${n} selezionati`;
            case "en_US":
            default: return `${n} selected`;
        }
    }

    public get 复制入槽() {
        switch (this.lang) {
            case "zh_CN": return "复制入槽";
            case "zh_CHT": return "複製入槽";
            case "ja_JP": return "コピーして入槽";
            case "es_ES": return "Copiar a ranura";
            case "fr_FR": return "Copier vers l'emplacement";
            case "it_IT": return "Copia nello slot";
            case "en_US":
            default: return "Copy to slot";
        }
    }

    public get 移动入槽() {
        switch (this.lang) {
            case "zh_CN": return "移动入槽";
            case "zh_CHT": return "移動入槽";
            case "ja_JP": return "移動して入槽";
            case "es_ES": return "Mover a ranura";
            case "fr_FR": return "Déplacer vers l'emplacement";
            case "it_IT": return "Sposta nello slot";
            case "en_US":
            default: return "Move to slot";
        }
    }

    public get 取消全选() {
        switch (this.lang) {
            case "zh_CN": return "取消全选";
            case "zh_CHT": return "取消全選";
            case "ja_JP": return "全選択解除";
            case "es_ES": return "Deseleccionar todo";
            case "fr_FR": return "Tout désélectionner";
            case "it_IT": return "Deseleziona tutto";
            case "en_US":
            default: return "Clear selection";
        }
    }

    /** 期D 移动确认（removeDocByID 一发即删源素材文档，须用户点头） */
    public 移动素材确认(n: number) {
        switch (this.lang) {
            case "zh_CN": return `将把 ${n} 篇素材移动进槽，源素材文档将被删除（槽内可继续改写）。确定吗？`;
            case "zh_CHT": return `將把 ${n} 篇素材移動進槽，源素材文檔將被刪除（槽內可繼續改寫）。確定嗎？`;
            case "ja_JP": return `${n} 件の素材をスロットへ移動します。元の素材ドキュメントは削除されます（スロット内で編集続行可）。よろしいですか？`;
            case "es_ES": return `Se moverán ${n} materiales a la ranura y se eliminarán los documentos de origen (se pueden seguir editando en la ranura). ¿Continuar?`;
            case "fr_FR": return `${n} matériaux seront déplacés vers l'emplacement et leurs documents sources supprimés (modifiables dans l'emplacement). Continuer ?`;
            case "it_IT": return `${n} materiali saranno spostati nello slot e i documenti origine eliminati (modificabili nello slot). Continuare?`;
            case "en_US":
            default: return `Move ${n} materials into the slot? The source documents will be deleted (contents remain editable in the slot).`;
        }
    }

    /** matfeed □4 写作书素材池位置档（设置面板 checkbox + 管理界面搬迁钮族） */
    public get 写作书素材池挂书下() {
        switch (this.lang) {
            case "zh_CN": return "写作书素材池挂书下";
            case "zh_CHT": return "寫作書素材池掛書下";
            case "ja_JP": return "執筆書の素材プールを書の下に";
            case "en_US":
            default: return "Pool materials under the writing book";
        }
    }
    public get tip写作书素材池挂书下() {
        switch (this.lang) {
            case "zh_CN": return "开启后写作书新建的素材夹（digest-书名）直接挂在书文档下，槽与素材一棵树；关闭则进「摘抄」总夹。已有素材夹不受设置影响，可在「管理素材池」里显式搬";
            case "zh_CHT": return "開啟後寫作書新建的素材夾（digest-書名）直接掛在書文檔下，槽與素材一棵樹；關閉則進「摘抄」總夾。已有素材夾不受設置影響，可在「管理素材池」裡顯式搬";
            case "ja_JP": return "オンにすると執筆書の新規素材フォルダ（digest-書名）は書ドキュメント直下に置かれ、スロットと素材が一本のツリーになります。オフの場合は「摘抄」総フォルダへ。既存の素材フォルダは設定の影響を受けず、「素材プールを管理」から明示的に移動できます";
            case "en_US":
            default: return "When on, newly created material folders (digest-Title) sit directly under the writing book — slots and materials in one tree; off, they go to the central \"Digests\" hub. Existing folders are unaffected; move them explicitly from \"Manage material pool\"";
        }
    }
    public get 搬到书下() {
        switch (this.lang) {
            case "zh_CN": return "搬到书下";
            case "zh_CHT": return "搬到書下";
            case "ja_JP": return "書の下へ移動";
            case "en_US":
            default: return "Move under book";
        }
    }
    public get 搬到总夹() {
        switch (this.lang) {
            case "zh_CN": return "搬到总夹";
            case "zh_CHT": return "搬到總夾";
            case "ja_JP": return "総フォルダへ移動";
            case "en_US":
            default: return "Move to digest hub";
        }
    }
    public 素材池搬迁确认(under: boolean) {
        switch (this.lang) {
            case "zh_CN": return under ? "把本书素材夹搬到书文档底下？文档 id 与归属不变，仅挪位置。" : "把本书素材夹搬回「摘抄」总夹？文档 id 与归属不变，仅挪位置。";
            case "zh_CHT": return under ? "把本書素材夾搬到書文檔底下？文檔 id 與歸屬不變，僅挪位置。" : "把本書素材夾搬回「摘抄」總夾？文檔 id 與歸屬不變，僅挪位置。";
            case "en_US":
            default: return under ? "Move this book's material folder under the book document? IDs and ownership stay the same, only the location changes." : "Move this book's material folder back to the central \"Digests\" hub? IDs and ownership stay the same, only the location changes.";
        }
    }
    public get 素材池已搬迁() {
        switch (this.lang) {
            case "zh_CN": return "素材夹已搬迁";
            case "zh_CHT": return "素材夾已搬遷";
            case "ja_JP": return "素材フォルダを移動しました";
            case "en_US":
            default: return "Material folder moved";
        }
    }
    public get 素材池无需搬迁() {
        switch (this.lang) {
            case "zh_CN": return "素材夹已在目标位置";
            case "zh_CHT": return "素材夾已在目標位置";
            case "ja_JP": return "素材フォルダは既に対象位置にあります";
            case "en_US":
            default: return "Material folder already in place";
        }
    }

    public get 发送中() {
        switch (this.lang) {
            case "zh_CN": return "发送中…";
            case "zh_CHT": return "發送中…";
            case "ja_JP": return "送信中…";
            case "es_ES": return "Enviando…";
            case "fr_FR": return "Envoi…";
            case "it_IT": return "Invio…";
            case "en_US":
            default: return "Sending…";
        }
    }

    /** 期D 新建空槽（管理页写作书卡折叠区+弹窗标题共用） */
    public get 新建槽() {
        switch (this.lang) {
            case "zh_CN": return "新建槽";
            case "zh_CHT": return "新建槽";
            case "ja_JP": return "スロットを追加";
            case "es_ES": return "Nueva ranura";
            case "fr_FR": return "Nouvel emplacement";
            case "it_IT": return "Nuovo slot";
            case "en_US":
            default: return "New slot";
        }
    }

    public get 新建槽中() {
        switch (this.lang) {
            case "zh_CN": return "新建中…";
            case "zh_CHT": return "新建中…";
            case "ja_JP": return "作成中…";
            case "es_ES": return "Creando…";
            case "fr_FR": return "Création…";
            case "it_IT": return "Creazione…";
            case "en_US":
            default: return "Creating…";
        }
    }

    public get 新建槽说明() {
        switch (this.lang) {
            case "zh_CN": return "在书尾追加一个空槽（排在现有槽之后），建好即可往里送素材。";
            case "zh_CHT": return "在書尾追加一個空槽（排在現有槽之後），建好即可往裡送素材。";
            case "ja_JP": return "書籍の末尾に空きスロットを追加します（既存スロットの後）。作成後すぐ素材を送れます。";
            case "es_ES": return "Añade una ranura vacía al final del libro (tras las existentes); podrás enviarle material enseguida.";
            case "fr_FR": return "Ajoute un emplacement vide en fin de livre (après les existants) ; vous pourrez y envoyer du matériel aussitôt.";
            case "it_IT": return "Aggiunge uno slot vuoto in coda al libro (dopo quelli esistenti); potrà ricevere materiale subito.";
            case "en_US":
            default: return "Appends an empty slot at the end of the book (after existing ones), ready to receive materials.";
        }
    }

    public 已新建槽(name: string) {
        switch (this.lang) {
            case "zh_CN": return `已新建槽《${name}》`;
            case "zh_CHT": return `已新建槽《${name}》`;
            case "ja_JP": return `スロット「${name}」を作成しました`;
            case "es_ES": return `Ranura «${name}» creada`;
            case "fr_FR": return `Emplacement « ${name} » créé`;
            case "it_IT": return `Slot «${name}» creato`;
            case "en_US":
            default: return `Slot "${name}" created`;
        }
    }

    public get 新建槽失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "新建槽失败，请重试";
            case "zh_CHT": return "新建槽失敗，請重試";
            case "ja_JP": return "スロット作成に失敗しました。再試行してください";
            case "es_ES": return "Error al crear la ranura, reintenta";
            case "fr_FR": return "Échec de création de l'emplacement, réessayez";
            case "it_IT": return "Creazione dello slot fallita, riprova";
            case "en_US":
            default: return "Failed to create slot, please retry";
        }
    }

    // ===== 期4 片管理（拆为新片/定稿/移片拒绝） =====

    public get 拆为新片() {
        switch (this.lang) {
            case "zh_CN": return "拆为新片";
            case "zh_CHT": return "拆為新片";
            case "ja_JP": return "新しいスロットに分割";
            case "es_ES": return "Dividir en nuevo espacio";
            case "fr_FR": return "Diviser vers un nouvel emplacement";
            case "it_IT": return "Dividi in un nuovo slot";
            case "en_US":
            default: return "Split to new slot";
        }
    }

    public get tip拆为新片() {
        switch (this.lang) {
            case "zh_CN": return "把选中块拆成新槽，插在当前槽之后（后续槽顺延）";
            case "zh_CHT": return "把選中塊拆成新槽，插在當前槽之後（後續槽順延）";
            case "ja_JP": return "選択ブロックを新しいスロットに移動し、現在のスロットの後に挿入";
            case "es_ES": return "Mueve los bloques seleccionados a un nuevo espacio insertado tras el actual";
            case "fr_FR": return "Déplace les blocs sélectionnés vers un nouvel emplacement inséré après l'actuel";
            case "it_IT": return "Sposta i blocchi selezionati in un nuovo slot inserito dopo l'attuale";
            case "en_US":
            default: return "Move selected blocks into a new slot inserted after the current one";
        }
    }

    public get 定稿() {
        switch (this.lang) {
            case "zh_CN": return "定稿";
            case "zh_CHT": return "定稿";
            case "ja_JP": return "脱稿";
            case "es_ES": return "Finalizar";
            case "fr_FR": return "Finaliser";
            case "it_IT": return "Finalizza";
            case "en_US":
            default: return "Finalize";
        }
    }

    public get tip定稿() {
        switch (this.lang) {
            case "zh_CN": return "标记本槽内容已定，调度不再轮到（可再解除）";
            case "zh_CHT": return "標記本槽內容已定，調度不再輪到（可再解除）";
            case "ja_JP": return "このスロットを確定済みにし、スケジュール対象から外す（解除可能）";
            case "es_ES": return "Marca este espacio como terminado; el planificador lo omite (reversible)";
            case "fr_FR": return "Marque cet emplacement comme terminé ; le planificateur l'ignore (réversible)";
            case "it_IT": return "Segna questo slot come completato; lo scheduler lo salta (reversibile)";
            case "en_US":
            default: return "Mark this slot as finished; the scheduler skips it (reversible)";
        }
    }

    public get 解除定稿() {
        switch (this.lang) {
            case "zh_CN": return "解除定稿";
            case "zh_CHT": return "解除定稿";
            case "ja_JP": return "脱稿を解除";
            case "es_ES": return "Deshacer finalización";
            case "fr_FR": return "Annuler la finalisation";
            case "it_IT": return "Annulla finalizzazione";
            case "en_US":
            default: return "Unfinalize";
        }
    }

    public get tip解除定稿() {
        switch (this.lang) {
            case "zh_CN": return "本槽已定稿被调度跳过，点击回到轮转";
            case "zh_CHT": return "本槽已定稿被調度跳過，點擊回到輪轉";
            case "ja_JP": return "このスロットは確定済みでスキップ中。クリックで輪転に戻す";
            case "es_ES": return "Este espacio terminado se omite; clic para restaurarlo";
            case "fr_FR": return "Cet emplacement terminé est ignoré ; cliquer pour le restaurer";
            case "it_IT": return "Questo slot completato viene saltato; clicca per ripristinarlo";
            case "en_US":
            default: return "This finished slot is skipped by the scheduler; click to restore it";
        }
    }

    public get 新槽名() {
        switch (this.lang) {
            case "zh_CN": return "新槽名";
            case "zh_CHT": return "新槽名";
            case "ja_JP": return "新しいスロット名";
            case "es_ES": return "Nombre del nuevo espacio";
            case "fr_FR": return "Nom du nouvel emplacement";
            case "it_IT": return "Nome del nuovo slot";
            case "en_US":
            default: return "New slot name";
        }
    }

    public get 新槽名占位() {
        switch (this.lang) {
            case "zh_CN": return "如：高潮";
            case "zh_CHT": return "如：高潮";
            case "ja_JP": return "例：クライマックス";
            case "es_ES": return "p. ej.: Clímax";
            case "fr_FR": return "ex. : Climax";
            case "it_IT": return "es. Climax";
            case "en_US":
            default: return "e.g. Climax";
        }
    }

    public get 拆分说明() {
        switch (this.lang) {
            case "zh_CN": return "选中的块将移入新槽，新槽插在当前槽之后，后续槽自动顺延";
            case "zh_CHT": return "選中的塊將移入新槽，新槽插在當前槽之後，後續槽自動順延";
            case "ja_JP": return "選択ブロックは新しいスロットへ移動し、現在のスロットの後に挿入。以降のスロットは自動で繰り下がります";
            case "es_ES": return "Los bloques seleccionados se mueven al nuevo espacio, insertado tras el actual; los siguientes se desplazan";
            case "fr_FR": return "Les blocs sélectionnés passent dans le nouvel emplacement, inséré après l'actuel ; les suivants se décalent";
            case "it_IT": return "I blocchi selezionati passano nel nuovo slot, inserito dopo l'attuale; i successivi si spostano";
            case "en_US":
            default: return "Selected blocks move into the new slot, inserted after the current one; later slots shift automatically";
        }
    }

    public get 拆分() {
        switch (this.lang) {
            case "zh_CN": return "拆分";
            case "zh_CHT": return "拆分";
            case "ja_JP": return "分割";
            case "es_ES": return "Dividir";
            case "fr_FR": return "Diviser";
            case "it_IT": return "Dividi";
            case "en_US":
            default: return "Split";
        }
    }

    public get 拆分中() {
        switch (this.lang) {
            case "zh_CN": return "拆分中";
            case "zh_CHT": return "拆分中";
            case "ja_JP": return "分割中";
            case "es_ES": return "Dividiendo…";
            case "fr_FR": return "Division…";
            case "it_IT": return "Divisione…";
            case "en_US":
            default: return "Splitting…";
        }
    }

    public get 请先选中要拆分的块() {
        switch (this.lang) {
            case "zh_CN": return "请先选中要拆分的块";
            case "zh_CHT": return "請先選中要拆分的塊";
            case "ja_JP": return "分割するブロックを先に選択してください";
            case "es_ES": return "Selecciona primero los bloques a dividir";
            case "fr_FR": return "Sélectionnez d'abord les blocs à diviser";
            case "it_IT": return "Seleziona prima i blocchi da dividere";
            case "en_US":
            default: return "Select the blocks to split first";
        }
    }

    public get 已定稿该片() {
        switch (this.lang) {
            case "zh_CN": return "已定稿：调度将跳过该片";
            case "zh_CHT": return "已定稿：調度將跳過該片";
            case "ja_JP": return "確定済み：このスロットはスキップされます";
            case "es_ES": return "Finalizado: el planificador omitirá este espacio";
            case "fr_FR": return "Finalisé : le planificateur ignorera cet emplacement";
            case "it_IT": return "Finalizzato: lo scheduler salterà questo slot";
            case "en_US":
            default: return "Finalized: the scheduler will skip this slot";
        }
    }

    public get 已解除定稿() {
        switch (this.lang) {
            case "zh_CN": return "已解除定稿，该片回到轮转";
            case "zh_CHT": return "已解除定稿，該片回到輪轉";
            case "ja_JP": return "脱稿を解除しました。スロットは輪転に戻ります";
            case "es_ES": return "Finalización deshecha: el espacio vuelve a la rotación";
            case "fr_FR": return "Finalisation annulée : l'emplacement reprend la rotation";
            case "it_IT": return "Finalizzazione annullata: lo slot torna in rotazione";
            case "en_US":
            default: return "Unfinalized: the slot is back in rotation";
        }
    }

    public get 该片已定稿不可移入() {
        switch (this.lang) {
            case "zh_CN": return "目标片已定稿，不能移入块";
            case "zh_CHT": return "目標片已定稿，不能移入塊";
            case "ja_JP": return "移動先スロットは確定済みのため、ブロックを移動できません";
            case "es_ES": return "El espacio de destino está finalizado; no se pueden mover bloques";
            case "fr_FR": return "L'emplacement cible est finalisé ; impossible d'y déplacer des blocs";
            case "it_IT": return "Lo slot di destinazione è finalizzato; impossibile spostarvi blocchi";
            case "en_US":
            default: return "Target slot is finalized; blocks cannot be moved in";
        }
    }

    public get 该片已定稿不可移出() {
        switch (this.lang) {
            case "zh_CN": return "该片已定稿，不能移出块（先解除定稿）";
            case "zh_CHT": return "該片已定稿，不能移出塊（先解除定稿）";
            case "ja_JP": return "このスロットは確定済みのため、ブロックを移出できません（先に脱稿解除を）";
            case "es_ES": return "Este espacio está finalizado; no se pueden sacar bloques (deshaz la finalización primero)";
            case "fr_FR": return "Cet emplacement est finalisé ; impossible d'en extraire des blocs (annulez d'abord la finalisation)";
            case "it_IT": return "Questo slot è finalizzato; impossibile estrarne blocchi (annulla prima la finalizzazione)";
            case "en_US":
            default: return "This slot is finalized; blocks cannot be moved out (unfinalize first)";
        }
    }

    // ===== slotmerge 合槽（与上一槽/下一槽合并，浮条片态两钮） =====
    public get 与上一槽合并() {
        switch (this.lang) {
            case "zh_CN": return "与上一槽合并";
            case "zh_CHT": return "與上一槽合併";
            case "ja_JP": return "上のスロットに統合";
            case "es_ES": return "Fusionar con el espacio anterior";
            case "fr_FR": return "Fusionner avec l'emplacement précédent";
            case "it_IT": return "Unisci allo slot precedente";
            case "en_US":
            default: return "Merge into previous slot";
        }
    }
    public get tip与上一槽合并() {
        switch (this.lang) {
            case "zh_CN": return "把当前槽内容并入上一槽，当前槽删除（后续槽序号前移）";
            case "zh_CHT": return "把當前槽內容併入上一槽，當前槽刪除（後續槽序號前移）";
            case "ja_JP": return "現在のスロットの内容を上のスロットに統合し、現在のスロットを削除（以降の番号は前詰め）";
            case "es_ES": return "Fusiona el contenido de este espacio en el anterior y elimina el actual (los siguientes avanzan un número)";
            case "fr_FR": return "Fusionne le contenu de cet emplacement dans le précédent et supprime l'actuel (les suivants sont renumérotés)";
            case "it_IT": return "Unisce il contenuto di questo slot nel precedente ed elimina l'attuale (i successivi vengono rinumerati)";
            case "en_US":
            default: return "Merge this slot's content into the previous one and delete it (later slots shift down)";
        }
    }
    public get 与下一槽合并() {
        switch (this.lang) {
            case "zh_CN": return "与下一槽合并";
            case "zh_CHT": return "與下一槽合併";
            case "ja_JP": return "下のスロットに統合";
            case "es_ES": return "Fusionar con el espacio siguiente";
            case "fr_FR": return "Fusionner avec l'emplacement suivant";
            case "it_IT": return "Unisci allo slot successivo";
            case "en_US":
            default: return "Merge into next slot";
        }
    }
    public get tip与下一槽合并() {
        switch (this.lang) {
            case "zh_CN": return "把下一槽内容并入当前槽，下一槽删除（后续槽序号前移）";
            case "zh_CHT": return "把下一槽內容併入當前槽，下一槽刪除（後續槽序號前移）";
            case "ja_JP": return "下のスロットの内容を現在のスロットに統合し、下のスロットを削除（以降の番号は前詰め）";
            case "es_ES": return "Fusiona el contenido del espacio siguiente en el actual y elimina aquel (los posteriores avanzan un número)";
            case "fr_FR": return "Fusionne le contenu de l'emplacement suivant dans l'actuel et supprime celui-là (les suivants sont renumérotés)";
            case "it_IT": return "Unisce il contenuto dello slot successivo in quello attuale ed elimina quest'ultimo (i successivi vengono rinumerati)";
            case "en_US":
            default: return "Merge the next slot's content into this one and delete it (later slots shift down)";
        }
    }
    public get 已合并到上一槽() {
        switch (this.lang) {
            case "zh_CN": return "已合并到上一槽";
            case "zh_CHT": return "已合併到上一槽";
            case "ja_JP": return "上のスロットに統合しました";
            case "es_ES": return "Fusionado con el espacio anterior";
            case "fr_FR": return "Fusionné avec l'emplacement précédent";
            case "it_IT": return "Unito allo slot precedente";
            case "en_US":
            default: return "Merged into previous slot";
        }
    }
    public get 已合并到下一槽() {
        switch (this.lang) {
            case "zh_CN": return "已合并到下一槽";
            case "zh_CHT": return "已合併到下一槽";
            case "ja_JP": return "下のスロットに統合しました";
            case "es_ES": return "Fusionado con el espacio siguiente";
            case "fr_FR": return "Fusionné avec l'emplacement suivant";
            case "it_IT": return "Unito allo slot successivo";
            case "en_US":
            default: return "Merged into next slot";
        }
    }
    public get 没有上一槽() {
        switch (this.lang) {
            case "zh_CN": return "没有上一槽";
            case "zh_CHT": return "沒有上一槽";
            case "ja_JP": return "上のスロットはありません";
            case "es_ES": return "No hay espacio anterior";
            case "fr_FR": return "Pas d'emplacement précédent";
            case "it_IT": return "Nessuno slot precedente";
            case "en_US":
            default: return "No previous slot";
        }
    }
    public get 没有下一槽() {
        switch (this.lang) {
            case "zh_CN": return "没有下一槽";
            case "zh_CHT": return "沒有下一槽";
            case "ja_JP": return "下のスロットはありません";
            case "es_ES": return "No hay espacio siguiente";
            case "fr_FR": return "Pas d'emplacement suivant";
            case "it_IT": return "Nessuno slot successivo";
            case "en_US":
            default: return "No next slot";
        }
    }
    public get 合并失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "合并失败，请重试";
            case "zh_CHT": return "合併失敗，請重試";
            case "ja_JP": return "統合に失敗しました。再試行してください";
            case "es_ES": return "Fusión fallida, reintenta";
            case "fr_FR": return "Échec de la fusion, réessayez";
            case "it_IT": return "Unione non riuscita, riprova";
            case "en_US":
            default: return "Merge failed, please retry";
        }
    }

    public get 拆分失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "拆分失败，请重试";
            case "zh_CHT": return "拆分失敗，請重試";
            case "ja_JP": return "分割に失敗しました。再試行してください";
            case "es_ES": return "Error al dividir, reintenta";
            case "fr_FR": return "Échec de la division, réessayez";
            case "it_IT": return "Divisione non riuscita, riprova";
            case "en_US":
            default: return "Split failed, please retry";
        }
    }

    public get 槽名已被使用() {
        switch (this.lang) {
            case "zh_CN": return "该槽名已被使用";
            case "zh_CHT": return "該槽名已被使用";
            case "ja_JP": return "このスロット名は既に使用されています";
            case "es_ES": return "Este nombre de espacio ya está en uso";
            case "fr_FR": return "Ce nom d'emplacement est déjà utilisé";
            case "it_IT": return "Nome slot già in uso";
            case "en_US":
            default: return "This slot name is already in use";
        }
    }

    public get 定稿失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "定稿失败，请重试";
            case "zh_CHT": return "定稿失敗，請重試";
            case "ja_JP": return "確定に失敗しました。再試行してください";
            case "es_ES": return "Error al finalizar, reintenta";
            case "fr_FR": return "Échec de la finalisation, réessayez";
            case "it_IT": return "Finalizzazione non riuscita, riprova";
            case "en_US":
            default: return "Finalize failed, please retry";
        }
    }

    // ===== 期5 汇编成稿（Pro） =====

    public get 汇编成稿() {
        switch (this.lang) {
            case "zh_CN": return "汇编成稿";
            case "zh_CHT": return "彙編成稿";
            case "ja_JP": return "草稿を編纂する";
            case "es_ES": return "Compilar borrador";
            case "fr_FR": return "Compiler le manuscrit";
            case "it_IT": return "Compila la bozza";
            case "en_US":
            default: return "Compile draft";
        }
    }

    public get tip汇编成稿() {
        switch (this.lang) {
            case "zh_CN": return "按槽位顺序把全部分片合并成一篇成稿（Pro 功能）";
            case "zh_CHT": return "按槽位順序把全部分片合併成一篇成稿（Pro 功能）";
            case "ja_JP": return "スロット順に全スライスを1つの草稿へ統合（Pro 機能）";
            case "es_ES": return "Une todos los espacios en un borrador, en orden (función Pro)";
            case "fr_FR": return "Fusionne tous les emplacements en un manuscrit, dans l'ordre (fonction Pro)";
            case "it_IT": return "Unisce tutti gli slot in una bozza, in ordine (funzione Pro)";
            case "en_US":
            default: return "Merge all slots into one draft, in order (Pro feature)";
        }
    }

    public get 该书还没有分片() {
        switch (this.lang) {
            case "zh_CN": return "这本书还没有分片";
            case "zh_CHT": return "這本書還沒有分片";
            case "ja_JP": return "この本にはまだスライスがありません";
            case "es_ES": return "Este libro aún no tiene espacios";
            case "fr_FR": return "Ce livre n'a pas encore d'emplacements";
            case "it_IT": return "Questo libro non ha ancora slot";
            case "en_US":
            default: return "This book has no slots yet";
        }
    }

    public get 跳回出处() {
        switch (this.lang) {
            case "zh_CN": return "跳回出处";
            case "zh_CHT": return "跳回出處";
            case "ja_JP": return "出典へ戻る";
            case "es_ES": return "Volver al origen";
            case "fr_FR": return "Revenir à la source";
            case "it_IT": return "Torna all'origine";
            case "en_US":
            default: return "Jump to source";
        }
    }

    // ===== 直接入槽（阅读态选中块不经摘抄池直送槽；素材无卡、血缘锚原文） =====

    public get 直接入槽() {
        switch (this.lang) {
            case "zh_CN": return "直接入槽";
            case "zh_CHT": return "直接入槽";
            case "ja_JP": return "スロットへ直送";
            case "es_ES": return "Directo a la ranura";
            case "fr_FR": return "Direct dans l'emplacement";
            case "it_IT": return "Diretto nello slot";
            case "en_US":
            default: return "Straight to slot";
        }
    }

    public get tip直接入槽() {
        switch (this.lang) {
            case "zh_CN": return "选中内容直接送进写作书槽位——不进摘抄池、不生成复习卡；素材为普通文本，点击徽标跳回原文出处";
            case "zh_CHT": return "選中內容直接送進寫作書槽位——不進摘抄池、不生成複習卡；素材為普通文本，點擊徽標跳回原文出處";
            case "ja_JP": return "選択内容を執筆ブックのスロットへ直接送ります。摘抄プールに入らず復習カードも生成しません。素材は通常テキストで、バッジをクリックすると出典へ戻れます";
            case "es_ES": return "Envía la selección directamente a una ranura del libro de escritura — sin entrar al grupo de extractos ni generar tarjetas; el material es texto normal y el distintivo vuelve al origen";
            case "fr_FR": return "Envoie la sélection directement dans un emplacement du livre d'écriture — sans passer par les extraits ni créer de cartes ; le matériau est du texte simple et le badge revient à la source";
            case "it_IT": return "Invia la selezione direttamente in uno slot del libro di scrittura — senza passare dagli estratti né creare schede; il materiale è testo semplice e il badge torna all'origine";
            case "en_US":
            default: return "Send the selection straight into a writing-book slot — no excerpt pool, no review cards; material is plain text and the badge jumps back to the source";
        }
    }

    public get 浮条入槽按钮() {
        switch (this.lang) {
            case "zh_CN": return "浮条入槽按钮";
            case "zh_CHT": return "浮條入槽按鈕";
            case "ja_JP": return "フロートバーのスロット送りボタン";
            case "es_ES": return "Botones de ranura en la barra flotante";
            case "fr_FR": return "Boutons d'emplacement de la barre flottante";
            case "it_IT": return "Pulsanti slot della barra flottante";
            case "en_US":
            default: return "Float-bar slot buttons";
        }
    }

    public get tip浮条入槽按钮() {
        switch (this.lang) {
            case "zh_CN": return "开启后，建过在写的书时浮条才显示「直接入槽」和摘抄态「入槽」按钮（没建过不显示）\n关闭后恒不显示";
            case "zh_CHT": return "開啟後，建過在寫的書時浮條才顯示「直接入槽」和摘抄態「入槽」按鈕（沒建過不顯示）\n關閉後恆不顯示";
            case "ja_JP": return "オンの場合、執筆中の本があるときのみフロートバーに「スロットへ直送」と摘抄状態の「スロットへ」ボタンが表示されます\nオフなら常に非表示";
            case "es_ES": return "Activado: la barra flotante muestra «Directo a la ranura» y «A la ranura» (modo extracto) solo si existe un libro en escritura\nDesactivado: nunca se muestran";
            case "fr_FR": return "Activé : la barre flottante affiche « Direct dans l'emplacement » et « A l'emplacement » (mode extrait) seulement s'il existe un livre en écriture\nDésactivé : jamais affichés";
            case "it_IT": return "Attivo: la barra flottante mostra «Diretto nello slot» e «Nello slot» (modo estratto) solo se esiste un libro in scrittura\nDisattivo: mai mostrati";
            case "en_US":
            default: return "On: the float bar shows \"Straight to slot\" and the digest-mode \"To slot\" buttons only when a writing book exists\nOff: never shown";
        }
    }

    public get 请先选中要入槽的内容() {
        switch (this.lang) {
            case "zh_CN": return "请先选中要入槽的内容";
            case "zh_CHT": return "請先選中要入槽的內容";
            case "ja_JP": return "先にスロットへ入れる内容を選択してください";
            case "es_ES": return "Selecciona primero el contenido a enviar a la ranura";
            case "fr_FR": return "Sélectionnez d'abord le contenu à envoyer dans l'emplacement";
            case "it_IT": return "Seleziona prima il contenuto da inviare nello slot";
            case "en_US":
            default: return "Select the content to send to the slot first";
        }
    }

    // ---------- 阅读点翻新（readpoint 战役，2026-09-05）：状态栏钮/面板/相对时间 ----------
    public get 最近在读() {
        switch (this.lang) {
            case "zh_CN": return "最近在读";
            case "zh_CHT": return "最近在讀";
            case "ja_JP": return "最近の読書";
            case "es_ES": return "Lecturas recientes";
            case "fr_FR": return "Lectures récentes";
            case "it_IT": return "Letture recenti";
            case "en_US":
            default: return "Recently reading";
        }
    }

    public get 无匹配结果() {
        switch (this.lang) {
            case "zh_CN": return "没有匹配的阅读点";
            case "zh_CHT": return "沒有匹配的閱讀點";
            case "ja_JP": return "一致する読書ポイントがありません";
            case "es_ES": return "Ningún punto de lectura coincide";
            case "fr_FR": return "Aucun point de lecture correspondant";
            case "it_IT": return "Nessun punto di lettura corrispondente";
            case "en_US":
            default: return "No matching reading points";
        }
    }
    public get 当前文档无阅读点() {
        switch (this.lang) {
            case "zh_CN": return "当前文档还没有阅读点";
            case "zh_CHT": return "目前文檔還沒有閱讀點";
            case "ja_JP": return "このドキュメントには読書ポイントがありません";
            case "es_ES": return "Este documento aún no tiene punto de lectura";
            case "fr_FR": return "Ce document n'a pas encore de point de lecture";
            case "it_IT": return "Questo documento non ha ancora un punto di lettura";
            case "en_US":
            default: return "No reading point in this document yet";
        }
    }
    public get 已设置阅读点() {
        switch (this.lang) {
            case "zh_CN": return "已设置阅读点";
            case "zh_CHT": return "已設置閱讀點";
            case "ja_JP": return "読書ポイントを設定しました";
            case "es_ES": return "Punto de lectura establecido";
            case "fr_FR": return "Point de lecture défini";
            case "it_IT": return "Punto di lettura impostato";
            case "en_US":
            default: return "Reading point set";
        }
    }
    public get 已删除阅读点() {
        switch (this.lang) {
            case "zh_CN": return "已删除阅读点";
            case "zh_CHT": return "已刪除閱讀點";
            case "ja_JP": return "読書ポイントを削除しました";
            case "es_ES": return "Punto de lectura eliminado";
            case "fr_FR": return "Point de lecture supprimé";
            case "it_IT": return "Punto di lettura eliminato";
            case "en_US":
            default: return "Reading point removed";
        }
    }
    public get 阅读点删除失败() {
        switch (this.lang) {
            case "zh_CN": return "阅读点删除失败，请重试";
            case "zh_CHT": return "閱讀點刪除失敗，請重試";
            case "ja_JP": return "読書ポイントの削除に失敗しました。もう一度お試しください";
            case "es_ES": return "Error al eliminar el punto de lectura, inténtelo de nuevo";
            case "fr_FR": return "Échec de la suppression du point de lecture, veuillez réessayer";
            case "it_IT": return "Eliminazione del punto di lettura non riuscita, riprovare";
            case "en_US":
            default: return "Failed to remove reading point, please retry";
        }
    }
    public get 搜索文档或摘录() {
        switch (this.lang) {
            case "zh_CN": return "搜索文档或摘录…";
            case "zh_CHT": return "搜尋文檔或摘錄…";
            case "ja_JP": return "ドキュメントや抜粋を検索…";
            case "es_ES": return "Buscar documento o extracto…";
            case "fr_FR": return "Rechercher document ou extrait…";
            case "it_IT": return "Cerca documento o estratto…";
            case "en_US":
            default: return "Search docs or excerpts…";
        }
    }
    public get 暂无阅读点() {
        switch (this.lang) {
            case "zh_CN": return "还没有阅读点——阅读时点击状态栏指示钮或按 {hotkey} 记录当前位置";
            case "zh_CHT": return "還沒有閱讀點——閱讀時點擊狀態欄指示鈕或按 {hotkey} 記錄當前位置";
            case "ja_JP": return "読書ポイントがありません——読書中にステータスバーのボタンまたは {hotkey} で現在地を記録";
            case "es_ES": return "Aún no hay puntos de lectura: durante la lectura, pulsa el botón de la barra o {hotkey}";
            case "fr_FR": return "Pas encore de point de lecture : pendant la lecture, cliquez sur le bouton de la barre ou {hotkey}";
            case "it_IT": return "Nessun punto di lettura: durante la lettura, premi il pulsante della barra o {hotkey}";
            case "en_US":
            default: return "No reading points yet — click the status bar button or press {hotkey} while reading";
        }
    }
    public get 旧版() {
        switch (this.lang) {
            case "zh_CN": return "旧版";
            case "zh_CHT": return "舊版";
            case "ja_JP": return "旧版";
            case "es_ES": return "antiguo";
            case "fr_FR": return "ancien";
            case "it_IT": return "vecchio";
            case "en_US":
            default: return "legacy";
        }
    }
    public get 空内容() {
        switch (this.lang) {
            case "zh_CN": return "（空）";
            case "zh_CHT": return "（空）";
            case "ja_JP": return "（空）";
            case "es_ES": return "(vacío)";
            case "fr_FR": return "(vide)";
            case "it_IT": return "(vuoto)";
            case "en_US":
            default: return "(empty)";
        }
    }
    public get 状态栏添加阅读点开关钮() {
        switch (this.lang) {
            case "zh_CN": return "状态栏添加阅读点开关钮（显示/隐藏悬浮球）";
            case "zh_CHT": return "狀態欄添加閱讀點開關鈕（顯示/隱藏懸浮球）";
            case "ja_JP": return "ステータスバーに読書ポイントスイッチを追加（フローティングボールの表示/非表示）";
            case "es_ES": return "Botón de punto de lectura en la barra de estado (mostrar/ocultar el balón flotante)";
            case "fr_FR": return "Bouton point de lecture dans la barre d'état (afficher/masquer la balle flottante)";
            case "it_IT": return "Pulsante punto di lettura nella barra di stato (mostra/nascondi la palla flottante)";
            case "en_US":
            default: return "Add reading point switch to status bar (show/hide the floating ball)";
        }
    }

    // ---------- 悬浮球（rpfloatbar 战役，2026-09-05）：球↔条双态主交互面 ----------
    public get 阅读点悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "阅读点悬浮球";
            case "zh_CHT": return "閱讀點懸浮球";
            case "ja_JP": return "読書ポイントフローティングボール";
            case "es_ES": return "Balón de punto de lectura";
            case "fr_FR": return "Balle de point de lecture";
            case "it_IT": return "Palla punto di lettura";
            case "en_US":
            default: return "Reading point ball";
        }
    }
    public get 显示阅读点悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "显示阅读点悬浮球（收缩成球，点击展开成条维护阅读点）";
            case "zh_CHT": return "顯示閱讀點懸浮球（收縮成球，點擊展開成條維護閱讀點）";
            case "ja_JP": return "読書ポイントフローティングボールを表示（球に収納、クリックでバーを展開）";
            case "es_ES": return "Mostrar el balón de punto de lectura (contraído como balón; clic para expandir la barra)";
            case "fr_FR": return "Afficher la balle de point de lecture (repliée en balle ; cliquez pour déplier la barre)";
            case "it_IT": return "Mostra la palla punto di lettura (richiusa come palla; clic per espandere la barra)";
            case "en_US":
            default: return "Show reading point floating ball (collapsed as a ball; click to expand the bar)";
        }
    }
    public get 隐藏悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "隐藏悬浮球";
            case "zh_CHT": return "隱藏懸浮球";
            case "ja_JP": return "フローティングボールを隠す";
            case "es_ES": return "Ocultar el balón flotante";
            case "fr_FR": return "Masquer la balle flottante";
            case "it_IT": return "Nascondi la palla flottante";
            case "en_US":
            default: return "Hide floating ball";
        }
    }
    public get 显示悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "显示悬浮球";
            case "zh_CHT": return "顯示懸浮球";
            case "ja_JP": return "フローティングボールを表示";
            case "es_ES": return "Mostrar el balón flotante";
            case "fr_FR": return "Afficher la balle flottante";
            case "it_IT": return "Mostra la palla flottante";
            case "en_US":
            default: return "Show floating ball";
        }
    }
    public get 显示或隐藏悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "显示/隐藏悬浮球";
            case "zh_CHT": return "顯示/隱藏懸浮球";
            case "ja_JP": return "フローティングボールの表示/非表示";
            case "es_ES": return "Mostrar/ocultar el balón flotante";
            case "fr_FR": return "Afficher/masquer la balle flottante";
            case "it_IT": return "Mostra/nascondi la palla flottante";
            case "en_US":
            default: return "Show/hide floating ball";
        }
    }
    public get 显示或隐藏悬浮文档() {
        switch (this.lang) {
            case "zh_CN": return "显示/隐藏悬浮文档";
            case "zh_CHT": return "顯示/隱藏懸浮文檔";
            case "ja_JP": return "フローティングドキュメントの表示/非表示";
            case "es_ES": return "Mostrar/ocultar el documento flotante";
            case "fr_FR": return "Afficher/masquer le document flottant";
            case "it_IT": return "Mostra/nascondi il documento flottante";
            case "en_US":
            default: return "Show/hide floating doc";
        }
    }
    public get 悬浮文档打开时跳到底部() {
        switch (this.lang) {
            case "zh_CN": return "悬浮文档打开时跳到底部";
            case "zh_CHT": return "懸浮文檔打開時跳到底部";
            case "ja_JP": return "フローティングドキュメントを開くとき末尾へ移動";
            case "es_ES": return "Ir al final al abrir el documento flotante";
            case "fr_FR": return "Aller à la fin à l'ouverture du document flottant";
            case "it_IT": return "Vai alla fine all'apertura del documento flottante";
            case "en_US":
            default: return "Jump to bottom when opening floating doc";
        }
    }
    /** fballfb □3：悬浮窗形态球驻留开关——开=点球开窗球常驻再点关窗；关=现状「开窗即消失」 */
    public get 悬浮文档打开后保留悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "悬浮文档打开后保留悬浮球";
            case "zh_CHT": return "懸浮文檔打開後保留懸浮球";
            case "ja_JP": return "フローティングドキュメントを開いた後もフローティングボールを残す";
            case "es_ES": return "Mantener el balón flotante al abrir el documento flotante";
            case "fr_FR": return "Conserver la balle flottante après l'ouverture du document flottant";
            case "it_IT": return "Mantieni la palla flottante dopo l'apertura del documento flottante";
            case "en_US":
            default: return "Keep the floating ball after opening the floating doc";
        }
    }
    public get 请先绑定文档到悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "请先绑定文档到悬浮球";
            case "zh_CHT": return "請先綁定文檔到懸浮球";
            case "ja_JP": return "先にフローティングボールへドキュメントをバインドしてください";
            case "es_ES": return "Primero vincule un documento al balón flotante";
            case "fr_FR": return "Liez d'abord un document à la balle flottante";
            case "it_IT": return "Prima collega un documento alla palla flottante";
            case "en_US":
            default: return "Bind a doc to the floating ball first";
        }
    }
    public get 阅读点加入闪卡() {
        switch (this.lang) {
            case "zh_CN": return "设点时加入闪卡（复习即回原文锚；完整卡面需内核 3.8.3+，旧内核退回原文块入卡）";
            case "zh_CHT": return "設點時加入閃卡（複習即回原文錨；完整卡面需內核 3.8.3+，舊內核退回原文塊入卡）";
            case "ja_JP": return "設定時にフラッシュカードへ追加（復習=原文に戻る錨。完全なカード表示はカーネル 3.8.3+ 必須、旧カーネルは原文ブロックを直接カード化）";
            case "es_ES": return "Añadir a tarjetas al marcar (repasar = volver al ancla; cara completa requiere kernel 3.8.3+, kernels antiguos añaden el bloque original)";
            case "fr_FR": return "Ajouter aux cartes flash au marquage (réviser = revenir à l'ancre ; face complète nécessite le noyau 3.8.3+, les anciens ajoutent le bloc d'origine)";
            case "it_IT": return "Aggiungi alle flashcard al marcatore (ripassare = tornare all'ancora; faccia completa richiede kernel 3.8.3+, i vecchi aggiungono il blocco originale)";
            case "en_US":
            default: return "Add to flashcards on marking (review = anchor back to original; full card face needs kernel 3.8.3+, older kernels add the source block itself)";
        }
    }
    public get 阅读点每文档独立() {
        switch (this.lang) {
            case "zh_CN": return "阅读点每文档独立（开=设点只顶本文档旧点，一书多点；关=一书一点，设点顶掉同书其他分片）";
            case "zh_CHT": return "閱讀點每文檔獨立（開=設點只頂本文檔舊點，一書多點；關=一書一點，設點頂掉同書其他分片）";
            case "ja_JP": return "読書ポイントを文書ごとに独立（オン=設定時にこの文書の旧ポイントのみ置換、1書籍で複数ポイント；オフ=1書籍1ポイント、他の断片のポイントも置換）";
            case "es_ES": return "Punto de lectura por documento (activado = marcar solo sustituye el punto anterior de este documento, varios por libro; desactivado = un punto por libro, marcar sustituye también el de otras piezas)";
            case "fr_FR": return "Point de lecture par document (activé = marquer ne remplace que l'ancien point de ce document, plusieurs points par livre ; désactivé = un point par livre, marquer remplace aussi ceux des autres fragments)";
            case "it_IT": return "Punto di lettura per documento (attivo = marcare sostituisce solo il punto precedente di questo documento, più punti per libro; disattivo = un punto per libro, marcare sostituisce anche quello delle altre parti)";
            case "en_US":
            default: return "Reading point per document (ON = marking only replaces this doc's old point, multiple points per book; OFF = one point per book, marking also replaces points in other pieces)";
        }
    }
    public get 已隐藏悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "已隐藏悬浮球（顶栏/状态栏图标可找回）";
            case "zh_CHT": return "已隱藏懸浮球（頂欄/狀態欄圖標可找回）";
            case "ja_JP": return "フローティングボールを非表示にしました（トップバー/ステータスバーのアイコンで復元）";
            case "es_ES": return "Balón oculto (recupéralo con el icono de la barra superior o de estado)";
            case "fr_FR": return "Balle masquée (retrouvez-la via l'icône de la barre supérieure ou d'état)";
            case "it_IT": return "Palla nascosta (recuperala con l'icona della barra superiore o di stato)";
            case "en_US":
            default: return "Floating ball hidden (recover via the top bar / status bar icon)";
        }
    }
    public get 已显示悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "已显示悬浮球";
            case "zh_CHT": return "已顯示懸浮球";
            case "ja_JP": return "フローティングボールを表示しました";
            case "es_ES": return "Balón mostrado";
            case "fr_FR": return "Balle affichée";
            case "it_IT": return "Palla mostrata";
            case "en_US":
            default: return "Floating ball shown";
        }
    }
    public get 还没有阅读点() {
        switch (this.lang) {
            case "zh_CN": return "还没有阅读点";
            case "zh_CHT": return "還沒有閱讀點";
            case "ja_JP": return "読書ポイントがありません";
            case "es_ES": return "Aún no hay puntos de lectura";
            case "fr_FR": return "Pas encore de point de lecture";
            case "it_IT": return "Nessun punto di lettura";
            case "en_US":
            default: return "No reading points yet";
        }
    }
    // 尾巴钮（横滚区末尾「全部 N 个（· X 旧版）」）：全量面板入口可发现性补强
    public get 查看全部阅读点() {
        switch (this.lang) {
            case "zh_CN": return "查看全部阅读点";
            case "zh_CHT": return "查看全部閱讀點";
            case "ja_JP": return "すべての読書ポイントを表示";
            case "es_ES": return "Ver todos los puntos de lectura";
            case "fr_FR": return "Voir tous les points de lecture";
            case "it_IT": return "Visualizza tutti i punti di lettura";
            case "en_US":
            default: return "View all reading points";
        }
    }
    public 全部N个(n: number) {
        switch (this.lang) {
            case "zh_CN": return `全部 ${n} 个`;
            case "zh_CHT": return `全部 ${n} 個`;
            case "ja_JP": return `すべて (${n})`;
            case "es_ES": return `Todos (${n})`;
            case "fr_FR": return `Tous (${n})`;
            case "it_IT": return `Tutti (${n})`;
            case "en_US":
            default: return `All ${n}`;
        }
    }
    public X旧版(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 旧版`;
            case "zh_CHT": return `${n} 舊版`;
            case "ja_JP": return `旧版 ${n}`;
            case "es_ES": return `${n} antiguos`;
            case "fr_FR": return `${n} anciens`;
            case "it_IT": return `${n} vecchi`;
            case "en_US":
            default: return `${n} legacy`;
        }
    }
    public get 刚刚() {
        switch (this.lang) {
            case "zh_CN": return "刚刚";
            case "zh_CHT": return "剛剛";
            case "ja_JP": return "たった今";
            case "es_ES": return "ahora mismo";
            case "fr_FR": return "à l'instant";
            case "it_IT": return "proprio ora";
            case "en_US":
            default: return "just now";
        }
    }
    public X分钟前(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 分钟前`;
            case "zh_CHT": return `${n} 分鐘前`;
            case "ja_JP": return `${n} 分前`;
            case "es_ES": return `hace ${n} min`;
            case "fr_FR": return `il y a ${n} min`;
            case "it_IT": return `${n} min fa`;
            case "en_US":
            default: return `${n} min ago`;
        }
    }
    public X小时前(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 小时前`;
            case "zh_CHT": return `${n} 小時前`;
            case "ja_JP": return `${n} 時間前`;
            case "es_ES": return `hace ${n} h`;
            case "fr_FR": return `il y a ${n} h`;
            case "it_IT": return `${n} h fa`;
            case "en_US":
            default: return `${n}h ago`;
        }
    }
    public X天前(n: number) {
        switch (this.lang) {
            case "zh_CN": return `${n} 天前`;
            case "zh_CHT": return `${n} 天前`;
            case "ja_JP": return `${n} 日前`;
            case "es_ES": return `hace ${n} d`;
            case "fr_FR": return `il y a ${n} j`;
            case "it_IT": return `${n} g fa`;
            case "en_US":
            default: return `${n}d ago`;
        }
    }
    /** 阅读点相对时间：readingPointCore.relativeTime 的分档描述子 → 本地化文案（老点无时间戳返回空串） */
    public 阅读点时间(desc: { kind: string, n?: number, date?: string } | null): string {
        if (!desc) return "";
        switch (desc.kind) {
            case "justNow": return this.刚刚;
            case "minutes": return this.X分钟前(desc.n);
            case "hours": return this.X小时前(desc.n);
            case "days": return this.X天前(desc.n);
            default: return desc.date ?? "";
        }
    }
    // 设置页重划二期 □1（2026-09-05）：14 域导航新域标签（六语种；英文/西语从短——窄导航列
    // 148px，同 □1 九域版纪律）。「批注」「悬浮球」「阅读」复用基类 key（译文已短）；
    // 「导出工作空间域」与基类卡标题 key（libs/text12.ts）同文不同 key：基类 es/fr/ja 译文长
    // （"Exportar espacio de trabajo"）导航列必折行，导航版从短，导出卡标题继续用基类 key
    // （宽卡面无折行问题）。
    public get 块编辑() {
        switch (this.lang) {
            case "zh_CN": return "块编辑";
            case "zh_CHT": return "塊編輯";
            case "es_ES": return "Edición bloques";
            case "fr_FR": return "Édition blocs";
            case "ja_JP": return "ブロック編集";
            case "en_US":
            default: return "Block editing";
        }
    }
    public get 导出工作空间域() {
        switch (this.lang) {
            case "zh_CN": return "导出工作空间";
            case "zh_CHT": return "導出工作空間";
            case "es_ES": return "Exportar";
            case "fr_FR": return "Exporter";
            case "ja_JP": return "エクスポート";
            case "en_US":
            default: return "Export";
        }
    }
    public get 编辑器工具() {
        switch (this.lang) {
            case "zh_CN": return "编辑器工具";
            case "zh_CHT": return "編輯器工具";
            case "es_ES": return "Útiles editor";
            case "fr_FR": return "Outils éditeur";
            case "ja_JP": return "エディタツール";
            case "en_US":
            default: return "Editor tools";
        }
    }
    // 三期功能仓库导航域名随 prefixui □3 域退役删除（唯一消费方=IndexConf 导航 label；
    // 「已收纳命令」等住户卡文案键随卡迁移照常在用）
    // 三期杂项独立域导航域名（杂项 21 项分家后 11 项留驻）
    public get 杂项() {
        switch (this.lang) {
            case "zh_CN": return "杂项";
            case "zh_CHT": return "雜項";
            case "es_ES": return "Varios";
            case "fr_FR": return "Divers";
            case "ja_JP": return "その他";
            case "en_US":
            default: return "Misc";
        }
    }
    // 三期功能仓库「已收纳命令」卡：被官方/自家新版替代的命令键帽行（命令照常活）
    public get 已收纳命令() {
        switch (this.lang) {
            case "zh_CN": return "已收纳命令";
            case "zh_CHT": return "已收納命令";
            case "es_ES": return "Comandos archivados";
            case "fr_FR": return "Commandes archivées";
            case "ja_JP": return "収納コマンド";
            case "en_US":
            default: return "Archived commands";
        }
    }
    public get 已收纳命令说明() {
        switch (this.lang) {
            case "zh_CN": return "已收纳功能的命令与快捷键照常可用";
            case "zh_CHT": return "已收納功能的命令與快捷鍵照常可用";
            case "es_ES": return "Los comandos y atajos de las funciones archivadas siguen funcionando";
            case "fr_FR": return "Les commandes et raccourcis des fonctions archivées restent actifs";
            case "ja_JP": return "収納済み機能のコマンドとショートカットは引き続き利用できます";
            case "en_US":
            default: return "Commands and hotkeys of archived features keep working";
        }
    }
    // 三期文档管理域「文档整理」卡与反链域「静态反链」卡标题：键在基类已有（text13 文档整理/
    // text4 静态反链=静态反链文档标题同键），直接复用勿重复定义
    // 三期编辑器工具域「文档别名」卡（选字加入别名/拼音别名自通用域杂项卡归位）
    public get 文档别名() {
        switch (this.lang) {
            case "zh_CN": return "文档别名";
            case "zh_CHT": return "文檔別名";
            case "es_ES": return "Alias de docs.";
            case "fr_FR": return "Alias de docs.";
            case "ja_JP": return "文書の別名";
            case "en_US":
            default: return "Doc aliases";
        }
    }
    // 三期 □4 多行选择卡标题（总开关行，桌面/移动两开关一键）
    public get 多行选择() {
        switch (this.lang) {
            case "zh_CN": return "多行选择";
            case "zh_CHT": return "多行選擇";
            case "es_ES": return "Selección multilínea";
            case "fr_FR": return "Sélection multiligne";
            case "ja_JP": return "複数行選択";
            case "en_US":
            default: return "Multi-line selection";
        }
    }
    // 三期反链与引用域「静态反链」卡标题：复用基类 text4 同名键（译文对齐刷新/删除静态反链族）
    // 编辑器工具域「编辑器外观与行为」折叠卡 summary（非导航，无折行约束）
    public get 编辑器外观与行为() {
        switch (this.lang) {
            case "zh_CN": return "编辑器外观与行为";
            case "zh_CHT": return "編輯器外觀與行為";
            case "es_ES": return "Apariencia y comportamiento del editor";
            case "fr_FR": return "Apparence et comportement de l'éditeur";
            case "ja_JP": return "エディタの外観と動作";
            case "en_US":
            default: return "Editor appearance & behavior";
        }
    }
    // 反链域折叠垫底区 summary（数据库反链+引用修复两卡收拢）
    public get 数据库反链与引用修复() {
        switch (this.lang) {
            case "zh_CN": return "数据库反链与引用修复";
            case "zh_CHT": return "數據庫反鏈與引用修復";
            case "es_ES": return "Retroenlaces BD y reparar refs";
            case "fr_FR": return "Rétroliens BDD et réparation";
            case "ja_JP": return "DBバックリンクと参照修復";
            case "en_US":
            default: return "DB backlinks & ref repair";
        }
    }
    // □2 官方闪念速记吸收（dailynote-pipeline 2026-09-06）：设置开关行+两条 pushMsg
    public get 官方速记搬运() {
        switch (this.lang) {
            case "zh_CN": return "同步后自动搬运官方速记到日记";
            case "zh_CHT": return "同步後自動搬運官方速記到日記";
            case "es_ES": return "Mover notas rápidas oficiales al diario tras sincronizar";
            case "fr_FR": return "Déplacer les notes rapides officielles vers le journal après synchro";
            case "ja_JP": return "同期後に公式速記を日記へ自動移動";
            case "en_US":
            default: return "Auto-move official quick notes to diary after sync";
        }
    }
    // □4 速记落块形态三态（fballfb 2026-09-21）：设置 select 行（标签+三个选项）
    public get 速记落块形态() {
        switch (this.lang) {
            case "zh_CN": return "速记落块形态";
            case "zh_CHT": return "速記落塊形態";
            case "es_ES": return "Forma de bloque de notas rápidas";
            case "fr_FR": return "Forme de bloc des notes rapides";
            case "ja_JP": return "速記のブロック形式";
            case "en_US":
            default: return "Quick note block form";
        }
    }
    public get 速记落块形态超级块() {
        switch (this.lang) {
            case "zh_CN": return "超级块";
            case "zh_CHT": return "超級塊";
            case "es_ES": return "Superbloque";
            case "fr_FR": return "Superbloc";
            case "ja_JP": return "スーパーブロック";
            case "en_US":
            default: return "Superblock";
        }
    }
    public get 速记落块形态段落块() {
        switch (this.lang) {
            case "zh_CN": return "段落块";
            case "zh_CHT": return "段落塊";
            case "es_ES": return "Párrafo";
            case "fr_FR": return "Paragraphe";
            case "ja_JP": return "段落";
            case "en_US":
            default: return "Paragraph";
        }
    }
    public get 速记落块形态列表项块() {
        switch (this.lang) {
            case "zh_CN": return "列表项块";
            case "zh_CHT": return "列表項塊";
            case "es_ES": return "Elemento de lista";
            case "fr_FR": return "Élément de liste";
            case "ja_JP": return "リスト項目";
            case "en_US":
            default: return "List item";
        }
    }
    // □3 片段级复制（dailynote-pipeline 2026-09-06）：工具条钮 tip+完成 pushMsg+设置行
    public get 复制选中片段到日记() {
        switch (this.lang) {
            case "zh_CN": return "复制选中片段到日记";
            case "zh_CHT": return "複製選中片段到日記";
            case "es_ES": return "Copiar el fragmento seleccionado al diario";
            case "fr_FR": return "Copier le fragmente sélectionné vers le journal";
            case "ja_JP": return "選択範囲を日記へコピー";
            case "en_US":
            default: return "Copy selection to diary";
        }
    }
    public get 已复制选中片段() {
        switch (this.lang) {
            case "zh_CN": return "已复制选中片段（{n} 字，含源锚）到日记";
            case "zh_CHT": return "已複製選中片段（{n} 字，含源錨）到日記";
            case "es_ES": return "Fragmente copiado ({n} caracteres) al diario";
            case "fr_FR": return "Fragmente copié ({n} caractères) vers le journal";
            case "ja_JP": return "選択範囲（{n}文字）を日記へコピーしました";
            case "en_US":
            default: return "Copied selection ({n} chars) to diary";
        }
    }
    public get 划词复制选中片段() {
        switch (this.lang) {
            case "zh_CN": return "划词时复制选中片段（而非整块）";
            case "zh_CHT": return "劃詞時複製選中片段（而非整塊）";
            case "es_ES": return "Copiar el fragmente seleccionado al seleccionar texto (no el bloque completo)";
            case "fr_FR": return "Copier le fragmente sélectionné lors de la sélection (pas le bloc entier)";
            case "ja_JP": return "テキスト選択時は選択範囲をコピー（ブロック全体ではなく）";
            case "en_US":
            default: return "Copy selected fragment instead of whole block";
        }
    }
    // A1 复制收集落点三档（陆杰 2026-10-11）：select 行+三选项；仅「复制到 dailynote」链生效
    public get 复制收集落点() {
        switch (this.lang) {
            case "zh_CN": return "复制收集落点";
            case "zh_CHT": return "複製收集落點";
            case "es_ES": return "Destino de la copia";
            case "fr_FR": return "Destination de la copie";
            case "ja_JP": return "コピー収集の宛先";
            case "en_US":
            default: return "Copy collection target";
        }
    }
    public get 落点当日日记() {
        switch (this.lang) {
            case "zh_CN": return "当日日记";
            case "zh_CHT": return "當日日記";
            case "es_ES": return "Diario del día";
            case "fr_FR": return "Journal du jour";
            case "ja_JP": return "当日の日記";
            case "en_US":
            default: return "Today's daily note";
        }
    }
    public get 落点固定文档() {
        switch (this.lang) {
            case "zh_CN": return "固定文档";
            case "zh_CHT": return "固定文檔";
            case "es_ES": return "Documento fijo";
            case "fr_FR": return "Document fixe";
            case "ja_JP": return "固定ドキュメント";
            case "en_US":
            default: return "Fixed document";
        }
    }
    public get 落点来源子文档() {
        switch (this.lang) {
            case "zh_CN": return "来源文档下建子文档「收集 YYYYMMDD」";
            case "zh_CHT": return "來源文檔下建子文檔「收集 YYYYMMDD」";
            case "es_ES": return "Subdocumento «收集 YYYYMMDD» bajo el original";
            case "fr_FR": return "Sous-document « 收集 YYYYMMDD » sous le document source";
            case "ja_JP": return "元ドキュメント下に「収集 YYYYMMDD」サブドキュメント";
            case "en_US":
            default: return "Child doc \"收集 YYYYMMDD\" under the source";
        }
    }
    // A2 划词片段纯净档（片段级，勿与块级「简单复制」混淆）：开关行+说明
    public get 划词片段纯净落块() {
        switch (this.lang) {
            case "zh_CN": return "划词片段纯净落块（片段级）";
            case "zh_CHT": return "劃詞片段純淨落塊（片段級）";
            case "es_ES": return "Copia limpia del fragmente (nivel fragmento)";
            case "fr_FR": return "Copie épurée du fragment (niveau fragment)";
            case "ja_JP": return "フラグメントをクリーンに落塊（フラグメント単位）";
            case "en_US":
            default: return "Plain fragment copy (fragment level)";
        }
    }
    public get 划词片段纯净落块说明() {
        switch (this.lang) {
            case "zh_CN": return "不套收集壳、不挂任何属性与源锚：片段直落段落、条间空行、保留行内样式；不进时间间隔统计与近期列表（与速记纯文本同口径）";
            case "zh_CHT": return "不套收集殼、不掛任何屬性與源錨：片段直落段落、條間空行、保留行內樣式；不進時間間隔統計與近期列表（與速記純文本同口徑）";
            case "es_ES": return "Sin contenedor ni atributos ni ancla al origen: el fragmento cae como párrafo directo, con línea en blanco entre entradas y estilos en línea conservados; no entra en las estadísticas de intervalos ni en la lista reciente (mismo criterio que el texto plano de las notas rápidas)";
            case "fr_FR": return "Sans conteneur, sans attributs ni ancre source : le fragment tombe en paragraphe direct, une ligne vide entre entrées, styles en ligne conservés ; hors statistiques d'intervalles et liste récente (même règle que le texte simple des notes rapides)";
            case "ja_JP": return "収集シェルも属性もソースアンカーも付けない：フラグメントは段落として直接落ち、エントリ間に空行、インラインスタイルは保持。時間間隔統計と最近リストには入らない（速記プレーンテキストと同じ扱い）";
            case "en_US":
            default: return "No container shell, no attributes, no source anchor: the fragment lands as a bare paragraph with a blank line between entries, inline styles kept; excluded from interval stats and the recent list (same as plain quick-note text)";
        }
    }
    // A3 复制锚三态：select 行+三选项（旧布尔「使用引用来回溯」迁移而来）
    public get 复制锚形态() {
        switch (this.lang) {
            case "zh_CN": return "复制锚形态";
            case "zh_CHT": return "複製錨形態";
            case "es_ES": return "Forma del ancla al copiar";
            case "fr_FR": return "Forme de l'ancre de copie";
            case "ja_JP": return "コピーアンカー形式";
            case "en_US":
            default: return "Copy anchor form";
        }
    }
    public get 锚形态引用() {
        switch (this.lang) {
            case "zh_CN": return "引用";
            case "zh_CHT": return "引用";
            case "es_ES": return "Referencia";
            case "fr_FR": return "Référence";
            case "ja_JP": return "参照";
            case "en_US":
            default: return "Reference";
        }
    }
    public get 锚形态超链接() {
        switch (this.lang) {
            case "zh_CN": return "超链接";
            case "zh_CHT": return "超連結";
            case "es_ES": return "Hipervínculo";
            case "fr_FR": return "Hyperlien";
            case "ja_JP": return "ハイパーリンク";
            case "en_US":
            default: return "Hyperlink";
        }
    }
    public get 锚形态不挂锚() {
        switch (this.lang) {
            case "zh_CN": return "不挂锚";
            case "zh_CHT": return "不掛錨";
            case "es_ES": return "Sin ancla";
            case "fr_FR": return "Aucune ancre";
            case "ja_JP": return "アンカーなし";
            case "en_US":
            default: return "No anchor";
        }
    }
    public get 搬运官方速记到日记() {
        switch (this.lang) {
            case "zh_CN": return "搬运官方速记到日记";
            case "zh_CHT": return "搬運官方速記到日記";
            case "es_ES": return "Mover notas rápidas oficiales al diario";
            case "fr_FR": return "Déplacer les notes rapides officielles vers le journal";
            case "ja_JP": return "公式速記を日記へ移動";
            case "en_US":
            default: return "Move official quick notes to diary";
        }
    }
    public get 官方速记未配置合并路径() {
        switch (this.lang) {
            case "zh_CN": return "官方速记未定位到中转文档——官方保存位置仅移动端可配，请核对移动端（思源设置-闪念速记-保存位置）的路径模板，并在本插件设置的「官方速记中转路径模板」填入同款模板";
            case "zh_CHT": return "官方速記未定位到中轉文檔——官方保存位置僅移動端可配，請核對移動端（思源設定-速記-保存位置）的路徑模板，並在本插件設定的「官方速記中轉路徑模板」填入同款模板";
            case "es_ES": return "No se localizó el documento de tránsito: la ubicación oficial solo se configura en móvil; revise la plantilla móvil (Ajustes-Notas rápidas) y ponga la misma en «Plantilla de ruta de tránsito» de este plugin";
            case "fr_FR": return "Document de transit introuvable : l'emplacement officiel ne se règle que sur mobile ; vérifiez le modèle mobile (Paramètres-Notes rapides) et reportez-le dans « Modèle de route de transit » du plugin";
            case "ja_JP": return "中継ドキュメントを特定できません——公式の保存場所はモバイルでのみ設定できます。モバイル側（設定-速記-保存場所）のパスを確認し、同じものを本プラグインの「中継パステンプレート」に入力してください";
            case "en_US":
            default: return "Transit doc not located: the official save location is mobile-only; check the mobile template (Settings-Quick notes) and put the same one into this plugin's \"Transit path template\"";
        }
    }
    // need-0926-19 官方速记中转路径模板：设置行标题+说明（桌面端无官方入口的自存兜底通道）
    public get 官方速记中转路径模板() {
        switch (this.lang) {
            case "zh_CN": return "官方速记中转路径模板";
            case "zh_CHT": return "官方速記中轉路徑模板";
            case "es_ES": return "Plantilla de ruta de tránsito";
            case "fr_FR": return "Modèle de route de transit";
            case "ja_JP": return "中継パステンプレート";
            case "en_US":
            default: return "Transit path template";
        }
    }
    public get 中转路径模板说明() {
        switch (this.lang) {
            case "zh_CN": return "官方「闪念速记-保存位置」仅移动端可设置且不随同步分发，桌面端插件用本模板定位中转文档：填入与移动端一致的路径模板（如 /闪念速记/{{now | date \"2006-01-02\"}}，支持日期模板变量），留空则仅用本机官方配置";
            case "zh_CHT": return "官方「閃念速記-保存位置」僅移動端可設置且不隨同步分發，桌面端插件用本模板定位中轉文檔：填入與移動端一致的路徑模板（如 /閃念速記/{{now | date \"2006-01-02\"}}，支持日期模板變量），留空則僅用本機官方配置";
            case "es_ES": return "La ubicación oficial de notas rápidas solo se configura en móvil y no se sincroniza: el plugin de escritorio usa esta plantilla para localizar el documento de tránsito; ponga la misma ruta que en móvil (p. ej. /闪念速记/{{now | date \"2006-01-02\"}}, admite variables de fecha); vacío = solo configuración oficial local";
            case "fr_FR": return "L'emplacement officiel des notes rapides se règle uniquement sur mobile et ne se synchronise pas : le plugin desktop utilise ce modèle pour localiser le document de transit ; mettez la même route que sur mobile (ex. /闪念速记/{{now | date \"2006-01-02\"}}, variables de date admises) ; vide = configuration officielle locale seule";
            case "ja_JP": return "公式の速記保存場所はモバイル専用で同期されないため、デスクトップのプラグインはこのテンプレートで中継ドキュメントを特定します。モバイルと同じパスを入力してください（例 /闪念速记/{{now | date \"2006-01-02\"}}、日付テンプレート変数対応）。空欄なら端末ローカルの公式設定のみ使用";
            case "en_US":
            default: return "The official quick-note save location is mobile-only and not synced: the desktop plugin uses this template to locate the transit doc; put the same path as on mobile (e.g. /闪念速记/{{now | date \"2006-01-02\"}}, date template vars supported); empty = local official config only";
        }
    }
    public get 已搬运速记到日记() {
        switch (this.lang) {
            case "zh_CN": return "已搬运 {n} 条速记到日记";
            case "zh_CHT": return "已搬運 {n} 條速記到日記";
            case "es_ES": return "Se movieron {n} notas rápidas al diario";
            case "fr_FR": return "{n} notes rapides déplacées vers le journal";
            case "ja_JP": return "速記{n}件を日記へ移動しました";
            case "en_US":
            default: return "Moved {n} quick notes to diary";
        }
    }
    // need-0926-07「开同步后不生效」提示批：开关行说明+移动端一次性提示+手动三分支诊断
    public get 官方速记搬运说明() {
        switch (this.lang) {
            case "zh_CN": return "自动搬运在桌面端同步结束后触发；移动端只把速记写进中转文档、不自动搬运，整理请在桌面端进行";
            case "zh_CHT": return "自動搬運在桌面端同步結束後觸發；移動端只把速記寫進中轉文檔、不自動搬運，整理請在桌面端進行";
            case "es_ES": return "El movimiento automático se dispara al terminar la sincronización en el escritorio; en móvil solo se escribe en el documento de tránsito, no se mueve";
            case "fr_FR": return "Le déplacement automatique se déclenche à la fin de la synchronisation sur desktop ; sur mobile, seule l'écriture dans le document de transit, pas de déplacement";
            case "ja_JP": return "自動移動はデスクトップ側の同期完了後に発火します。モバイルは中継ドキュメントに書き込むだけで移動せず、整理はデスクトップで行います";
            case "en_US":
            default: return "Auto-move triggers after sync finishes on desktop; mobile only writes to the transit doc and never auto-moves";
        }
    }
    public get 官方速记搬运移动端提示() {
        switch (this.lang) {
            case "zh_CN": return "移动端不自动搬运官方速记：速记先写进中转文档，回到桌面端同步后自动整理进日记";
            case "zh_CHT": return "移動端不自動搬運官方速記：速記先寫進中轉文檔，回到桌面端同步後自動整理進日記";
            case "es_ES": return "El móvil no mueve automáticamente las notas rápidas: se escriben en el documento de tránsito y el escritorio las pasa al diario tras sincronizar";
            case "fr_FR": return "Le mobile ne déplace pas automatiquement les notes rapides : elles vont dans le document de transit, puis le desktop les intègre au journal après synchronisation";
            case "ja_JP": return "モバイルは公式速記を自動移動しません：速記は中継ドキュメントに書き込まれ、デスクトップ同期後に日記へ整理されます";
            case "en_US":
            default: return "Mobile does not auto-move quick notes: they go to the transit doc first, then desktop moves them into the diary after sync";
        }
    }
    // need-0926-11 搬运速记按记录时间归位：开关行+说明（官方速记搬运与队列闪念合并两链共用）
    public get 搬运速记按记录时间归位() {
        switch (this.lang) {
            case "zh_CN": return "搬运速记按记录时间归位";
            case "zh_CHT": return "搬運速記按記錄時間歸位";
            case "es_ES": return "Mover notas rápidas a su hora registrada";
            case "fr_FR": return "Placer les notes rapides selon l'heure d'enregistrement";
            case "ja_JP": return "速記を記録時刻の位置へ移動";
            case "en_US":
            default: return "Move quick notes to their recorded time position";
        }
    }
    public get 按记录时间归位说明() {
        switch (this.lang) {
            case "zh_CN": return "开启后搬进日记的速记插到记录时刻对应的位置（找同日更晚的速记块插其前面，而非日记末尾）；不重排已有内容，找不到更晚位置时仍追加到末尾";
            case "zh_CHT": return "開啟後搬進日記的速記插到記錄時刻對應的位置（找同日更晚的速記塊插其前面，而非日記末尾）；不重排已有內容，找不到更晚位置時仍追加到末尾";
            case "es_ES": return "Al activarlo, las notas rápidas movidas se insertan en la posición de su hora registrada (delante de la primera nota más tardía del día, no al final del diario); no reordena el contenido existente y, sin posición posterior, se añade al final";
            case "fr_FR": return "Activé, une note rapide déplacée s'insère à la position de son heure d'enregistrement (avant la première note plus tardive du jour, pas en fin de journal) ; rien n'est réordonné, et sans position ultérieure l'ajout se fait en fin";
            case "ja_JP": return "有効にすると、日記へ移動した速記は記録時刻の位置（同じ日のより遅い速記ブロックの前）に挿入され、日記の末尾には行きません。既存の内容は並べ替えず、より遅い位置が無い場合は末尾に追加します";
            case "en_US":
            default: return "When on, moved quick notes insert at their recorded time position (before the first later note of the day) instead of the diary end; existing content is never reordered, and with no later anchor the note still appends at the end";
        }
    }
    // need-0926-13 自定义图标「别名型」声明语法：设置项说明行（@别名 后缀=不建引用文档）；
    // need-0928-01 补尾 @ 不计时声明（再叠一个 @=该类不落时间记录属性、不隔断相邻记录
    // 的间隔统计，分类标记保留——陆杰飞书 om_x100b64940882dcacb2631b2f714bb32）；
    // need-1011-01 补尾 ! 时间链断点声明（该条=新链起点，与上一条的间隔不计入、
    // 自身照常计时，分类标记与时间记录照落——陆杰 10-01 分割线提案窄化版）
    public get 图标别名后缀说明() {
        switch (this.lang) {
            case "zh_CN": return "词尾加 @别名 声明为别名型图标：不建引用文档，文字型正文开头留「名称：」前缀，emoji 型正文零标记；词尾再叠 @（如「喝水@」「喝水@别名@」）=该类不计时：不落时间记录属性、不隔断相邻记录的间隔统计，分类标记保留；词尾再叠 !（如「午休!」「午休!@」）=时间链断点：该条视为新链起点，与上一条之间的间隔不计入，该条自身照常计时（分类标记与时间记录照落）——但 @ 与 ! 标记均走块属性通道，emoji 型或带 @别名 的别名型才生效，纯文字词默认引用型不生效（需要时先加 @别名 转为别名型）；不带后缀照旧建引用";
            case "zh_CHT": return "詞尾加 @別名 聲明為別名型圖標：不建引用文檔，文字型正文開頭留「名稱：」前綴，emoji 型正文零標記；詞尾再疊 @（如「喝水@」「喝水@別名@」）=該類不計時：不落時間記錄屬性、不隔斷相鄰記錄的間隔統計，分類標記保留；詞尾再疊 !（如「午休!」「午休!@」）=時間鏈斷點：該條視為新鏈起點，與上一條之間的間隔不計入，該條自身照常計時（分類標記與時間記錄照落）——但 @ 與 ! 標記均走塊屬性通道，emoji 型或帶 @別名 的別名型才生效，純文字詞默認引用型不生效（需要時先加 @別名 轉為別名型）；不帶後綴照舊建引用";
            case "es_ES": return "Añade @别名 al final de una palabra para declararla tipo alias: no crea documento de referencia; los tipos de texto anteponen «nombre:» al cuerpo, los emoji lo dejan limpio. Una @ final adicional (p. ej. «agua@», «agua@别名@») declara la categoría sin cronometraje: sin atributos de hora, sin cortar el cálculo de intervalos entre registros vecinos, y la etiqueta de categoría se conserva. Un ! final adicional (p. ej. «siesta!», «siesta!@») declara ruptura de la cadena temporal: esa entrada se considera inicio de una nueva cadena y su intervalo con la anterior no se cuenta, aunque la propia entrada sí se cronometra como siempre (etiqueta de categoría y registro de hora se mantienen) — pero tanto @ como ! funcionan vía atributos de bloque: solo surten efecto en tipos emoji o alias (con @别名); los tipos de texto puro, de tipo referencia por defecto, no se ven afectados (añade primero @别名 para convertirlos); sin sufijo se sigue creando la referencia";
            case "fr_FR": return "Ajoutez @别名 en fin de mot pour le déclarer type alias : aucun document de référence créé ; les types texte préfixent le corps avec « nom : », les emoji le laissent tel quel. Un @ final supplémentaire (ex. « eau@ », « eau@别名@ ») déclare la catégorie non chronométrée : pas d'attribut horaire, pas de coupure dans le calcul des intervalles entre enregistrements voisins, l'étiquette de catégorie est conservée. Un ! final supplémentaire (ex. « sieste! », « sieste!@ ») déclare une rupture de chaîne temporelle : cette entrée devient le départ d'une nouvelle chaîne, l'intervalle avec la précédente n'est pas compté, mais l'entrée elle-même reste chronométrée normalement (étiquette de catégorie et relevé d'heure conservés) — mais @ comme ! passent par les attributs de bloc : ils ne prennent effet que sur les types emoji ou alias (avec @别名) ; les types texte pur, de type référence par défaut, ne sont pas concernés (ajoutez d'abord @别名 pour convertir) ; sans suffixe, la référence est créée comme avant";
            case "ja_JP": return "語尾に @别名 を付けると別名型アイコン：参照文書を作成せず、テキスト型は本文の先頭に「名称：」接頭辞、emoji 型は本文ゼロマーク。さらに語尾に @ を重ねる（例「水@」「水@别名@」）と非計時カテゴリ：時刻記録属性を持たせず、隣接記録の間隔計算も遮断せず、分類マークは保持。語尾にさらに ! を重ねる（例「昼休み!」「昼休み!@」）と時間チェーンの断点：その記録は新しいチェーンの起点とみなされ、前の記録との間隔は計算に入れませんが、その記録自体は通常どおり計時されます（分類マークと時刻記録はそのまま）——ただし @ と ! のマークはいずれもブロック属性チャネルで動作し、emoji 型または @别名 付きの別名型のみ有効、テキスト型のデフォルト参照型では無効です（必要なら先に @别名 を付けて別名型に）。接尾辞なしは従来どおり参照を作成";
            case "en_US":
            default: return "Suffix @别名 declares an alias kind: no ref doc created; text kinds prefix the body with \"name:\", emoji kinds keep the body clean. An extra trailing @ (e.g. \"water@\", \"water@别名@\") marks the kind untimed: no time attrs, no breaking interval stats between neighboring records, while the category label stays. An extra trailing ! (e.g. \"lunch!\", \"lunch!@\") marks a time-chain breakpoint: the entry counts as the start of a new chain, so its interval from the previous one is excluded, while the entry itself is timed as usual (category label and time record stay) — but both @ and ! markers ride block attributes: they only take effect on emoji kinds or alias kinds (with @别名); plain-text kinds default to the ref type and are not affected (add @别名 first to convert); without suffixes a reference is created as before";
        }
    }
    public get 官方速记今日无中转文档() {
        switch (this.lang) {
            case "zh_CN": return "今日中转文档尚未创建：今天还没有速记记录，或尚未同步到本机——记一条速记并完成同步后再搬运";
            case "zh_CHT": return "今日中轉文檔尚未創建：今天還沒有速記記錄，或尚未同步到本機——記一條速記並完成同步後再搬運";
            case "es_ES": return "El documento de tránsito de hoy no existe todavía: no hay notas rápidas hoy o aún no se han sincronizado a este dispositivo";
            case "fr_FR": return "Le document de transit du jour n'existe pas encore : aucune note rapide aujourd'hui, ou pas encore synchronisée avec cet appareil";
            case "ja_JP": return "今日の中継ドキュメントはまだ作成されていません：今日の速記がないか、この端末にまだ同期されていません";
            case "en_US":
            default: return "Today's transit doc does not exist yet: no quick notes today, or not yet synced to this device";
        }
    }
    public get 官方速记路径不在解析笔记本() {
        switch (this.lang) {
            case "zh_CN": return "中转文档 {path} 位于「{box}」笔记本下、不在日记落点笔记本解析范围——请把官方速记保存位置指定为同一笔记本";
            case "zh_CHT": return "中轉文檔 {path} 位於「{box}」筆記本下、不在日記落點筆記本解析範圍——請把官方速記保存位置指定為同一筆記本";
            case "es_ES": return "El documento de tránsito {path} está en el cuaderno «{box}», fuera del cuaderno de destino del diario — fije la ubicación de guardado oficial en el mismo cuaderno";
            case "fr_FR": return "Le document de transit {path} est dans le carnet « {box} », hors du carnet cible du journal — réglez l'emplacement officiel sur le même carnet";
            case "ja_JP": return "中継ドキュメント {path} はノートブック「{box}」にあり、日記フォール先ノートブックの解析範囲外です——公式速記の保存場所を同じノートブックに指定してください";
            case "en_US":
            default: return "Transit doc {path} lives in notebook \"{box}\", outside the diary notebook resolution — set the official save location to that same notebook";
        }
    }
    public get 官方速记无待搬运() {
        switch (this.lang) {
            case "zh_CN": return "今日没有待搬运的速记（可能已全部搬运完成）";
            case "zh_CHT": return "今日沒有待搬運的速記（可能已全部搬運完成）";
            case "es_ES": return "No hay notas rápidas pendientes de mover hoy (posiblemente ya se movieron todas)";
            case "fr_FR": return "Aucune note rapide à déplacer aujourd'hui (probablement déjà toutes déplacées)";
            case "ja_JP": return "今日、移動待ちの速記はありません（すでに全部移動済みの可能性）";
            case "en_US":
            default: return "No quick notes waiting to be moved today (probably all already moved)";
        }
    }
    // □4 拍照闪念输入体验翻新（dailynote-pipeline 2026-09-06）：设置行+小窗 placeholder+上传提示
    public get 失焦时自动关闭小窗() {
        switch (this.lang) {
            case "zh_CN": return "小窗失焦时自动关闭（草稿保留；钉住不关）";
            case "zh_CHT": return "小窗失焦時自動關閉（草稿保留；釘住不關）";
            case "es_ES": return "Cerrar la mini ventana al perder el foco (el borrador se conserva; fijada no se cierra)";
            case "fr_FR": return "Fermer la mini-fenêtre à la perte de focus (brouillon conservé ; épinglée reste ouverte)";
            case "ja_JP": return "フォーカスを失ったら小ウィンドウを閉じる（下書き保持・ピン留めなら閉じない）";
            case "en_US":
            default: return "Close mini window on focus loss (draft kept; pinned stays)";
        }
    }
    public get 日记落点笔记本() {
        switch (this.lang) {
            case "zh_CN": return "日记落点笔记本（拍照闪念/复制到日记/速记搬运共用）";
            case "zh_CHT": return "日記落點筆記本（拍照閃念/複製到日記/速記搬運共用）";
            case "es_ES": return "Cuaderno de destino del diario (compartido por captura/copia/traslado)";
            case "fr_FR": return "Carnet de destination du journal (partagé capture/copie/transfert)";
            case "ja_JP": return "日記の宛先ノートブック（スナップ思考/日記コピー/速記移動で共用）";
            case "en_US":
            default: return "Diary destination notebook (shared by capture/copy/relay)";
        }
    }
    public get 小窗可粘贴拖入图片() {
        switch (this.lang) {
            case "zh_CN": return "，可粘贴/拖入/拍照插入图片";
            case "zh_CHT": return "，可貼上/拖入/拍照插入圖片";
            case "es_ES": return " · pegar/soltar/fotografiar imágenes";
            case "fr_FR": return " · coller/glisser/photographier des images";
            case "ja_JP": return "・画像は貼り付け/ドロップ/カメラで挿入可";
            case "en_US":
            default: return " · paste/drop/snap images supported";
        }
    }
    public get 图片上传失败() {
        switch (this.lang) {
            case "zh_CN": return "部分图片上传失败，请重试或检查网络";
            case "zh_CHT": return "部分圖片上傳失敗，請重試或檢查網絡";
            case "es_ES": return "Error al subir algunas imágenes, reintente o revise la red";
            case "fr_FR": return "Échec de l'envoi de certaines images, réessayez ou vérifiez le réseau";
            case "ja_JP": return "一部の画像アップロードに失敗しました。再試行するかネットワークを確認してください";
            case "en_US":
            default: return "Some images failed to upload; retry or check network";
        }
    }
    public get 图片上传中请稍候() {
        switch (this.lang) {
            case "zh_CN": return "图片上传中，请稍候再保存";
            case "zh_CHT": return "圖片上傳中，請稍候再保存";
            case "es_ES": return "Subiendo imágenes, espere antes de guardar";
            case "fr_FR": return "Envoi des images en cours, patientez avant d'enregistrer";
            case "ja_JP": return "画像をアップロード中です。保存はしばらくお待ちください";
            case "en_US":
            default: return "Images uploading, please wait before saving";
        }
    }
    // □5 日记回顾面板（dailynote-pipeline 2026-09-06；notebox 战役翻新=日记导航器，转正退役）
    public get 回顾日记() {
        switch (this.lang) {
            case "zh_CN": return "回顾日记";
            case "zh_CHT": return "回顧日記";
            case "es_ES": return "Revisar el diario";
            case "fr_FR": return "Réviser le journal";
            case "ja_JP": return "日記を振り返る";
            case "en_US":
            default: return "Review daily notes";
        }
    }
    public get 还没有收集的内容() {
        switch (this.lang) {
            case "zh_CN": return "还没有收集的内容";
            case "zh_CHT": return "還沒有收集的內容";
            case "es_ES": return "Nada recopilado todavía";
            case "fr_FR": return "Rien de collecté pour le moment";
            case "ja_JP": return "収集した内容はまだありません";
            case "en_US":
            default: return "Nothing collected yet";
        }
    }
    public get 当天n条() {
        switch (this.lang) {
            case "zh_CN": return "当天 {n} 条";
            case "zh_CHT": return "當天 {n} 條";
            case "es_ES": return "{n} ese día";
            case "fr_FR": return "{n} ce jour-là";
            case "ja_JP": return "この日 {n} 件";
            case "en_US":
            default: return "{n} that day";
        }
    }
    // □2 主面板 icon 化（2026-09-06 notebox）：连续输入开关 tooltip 与近期列表跳转提示
    public get 连续输入说明() {
        switch (this.lang) {
            case "zh_CN": return "连续输入（保存后不关窗）";
            case "zh_CHT": return "連續輸入（儲存後不關窗）";
            case "es_ES": return "Entrada continua (no cerrar tras guardar)";
            case "fr_FR": return "Saisie continue (rester ouvert après enregistrement)";
            case "ja_JP": return "連続入力（保存後も閉じない）";
            case "en_US":
            default: return "Continuous input (keep open after save)";
        }
    }
    public get 打开这条在日记中的位置() {
        switch (this.lang) {
            case "zh_CN": return "打开这条在日记中的位置";
            case "zh_CHT": return "打開這條在日記中的位置";
            case "es_ES": return "Abrir esta entrada en el diario";
            case "fr_FR": return "Ouvrir cette entrée dans le journal";
            case "ja_JP": return "日記内のこの位置を開く";
            case "en_US":
            default: return "Open this entry in the daily note";
        }
    }
    public get 打开日记() {
        switch (this.lang) {
            case "zh_CN": return "打开日记";
            case "zh_CHT": return "打開日記";
            case "es_ES": return "Abrir el diario";
            case "fr_FR": return "Ouvrir le journal";
            case "ja_JP": return "日記を開く";
            case "en_US":
            default: return "Open daily note";
        }
    }
    public get 打开这天日记() {
        switch (this.lang) {
            case "zh_CN": return "打开这天日记";
            case "zh_CHT": return "打開這天日記";
            case "es_ES": return "Abrir el diario de ese día";
            case "fr_FR": return "Ouvrir le journal de ce jour";
            case "ja_JP": return "この日の日記を開く";
            case "en_US":
            default: return "Open that day's journal";
        }
    }
    public get 今天() {
        switch (this.lang) {
            case "zh_CN": return "今天";
            case "zh_CHT": return "今天";
            case "es_ES": return "Hoy";
            case "fr_FR": return "Aujourd'hui";
            case "ja_JP": return "今日";
            case "en_US":
            default: return "Today";
        }
    }
    public get 全部() {
        switch (this.lang) {
            case "zh_CN": return "全部";
            case "zh_CHT": return "全部";
            case "es_ES": return "Todo";
            case "fr_FR": return "Tout";
            case "ja_JP": return "すべて";
            case "en_US":
            default: return "All";
        }
    }
    public get 有日记() {
        switch (this.lang) {
            case "zh_CN": return "有日记";
            case "zh_CHT": return "有日記";
            case "es_ES": return "Con diario";
            case "fr_FR": return "Avec journal";
            case "ja_JP": return "日記あり";
            case "en_US":
            default: return "Has journal";
        }
    }
    public get n条() {
        switch (this.lang) {
            case "zh_CN": return "{n} 条";
            case "zh_CHT": return "{n} 條";
            case "es_ES": return "{n}";
            case "fr_FR": return "{n}";
            case "ja_JP": return "{n} 件";
            case "en_US":
            default: return "{n}";
        }
    }
    public get 加载失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "加载失败";
            case "zh_CHT": return "加載失敗";
            case "es_ES": return "Error al cargar";
            case "fr_FR": return "Échec du chargement";
            case "ja_JP": return "読み込みに失敗しました";
            case "en_US":
            default: return "Failed to load";
        }
    }
    // rpcard 战役（2026-09-08）：阅读点 custom 卡渲染器——跳转钮/坏内容占位；
    // 身份行标题「阅读点」/快照折叠「展开全文/收起」复用基类链既有键（text6/text9）
    public get 回原文继续读() {
        switch (this.lang) {
            case "zh_CN": return "回原文继续读";
            case "zh_CHT": return "回原文繼續讀";
            case "es_ES": return "Volver al texto original";
            case "fr_FR": return "Revenir au texte original";
            case "ja_JP": return "原文に戻って読む";
            case "en_US":
            default: return "Back to source text";
        }
    }
    public get 卡面内容无法解析() {
        switch (this.lang) {
            case "zh_CN": return "阅读点卡内容无法解析";
            case "zh_CHT": return "閱讀點卡內容無法解析";
            case "es_ES": return "No se pudo leer el contenido de la tarjeta";
            case "fr_FR": return "Contenu de carte illisible";
            case "ja_JP": return "カードの内容を読み取れません";
            case "en_US":
            default: return "Card content is unreadable";
        }
    }
    // ai-agent □5 AI 助手面板（右侧 dock）：面板本体/设置卡/头部跟随指示/循环熔断文案。
    // 「清空」「重试」「思考中」「未配置AI」+annoAIGuideFor 复用既有键（查重通过）
    public get AI助手() {
        switch (this.lang) {
            case "zh_CN": return "AI 助手";
            case "zh_CHT": return "AI 助手";
            case "es_ES": return "Asistente IA";
            case "fr_FR": return "Assistant IA";
            case "ja_JP": return "AI アシスタント";
            case "en_US":
            default: return "AI Assistant";
        }
    }
    public get AI面板说明() {
        switch (this.lang) {
            case "zh_CN": return "右侧边栏 AI 问答面板：跟着当前文档提问，AI 可调用番茄数据工具（仅桌面端）";
            case "zh_CHT": return "右側邊欄 AI 問答面板：跟著當前文檔提問，AI 可調用番茄數據工具（僅桌面端）";
            case "es_ES": return "Panel de IA en la barra lateral derecha: pregunta sobre el documento actual; la IA puede usar las herramientas de datos del complemento (solo escritorio)";
            case "fr_FR": return "Panneau IA dans la barre latérale droite : posez des questions sur le document courant ; l'IA peut utiliser les outils de données (desktop uniquement)";
            case "ja_JP": return "右サイドバーの AI パネル：現在の文書について質問でき、AI がプラグインのデータツールを呼び出せます（デスクトップのみ）";
            case "en_US":
            default: return "AI panel in the right sidebar: ask about the current document; the AI can call plugin data tools (desktop only)";
        }
    }
    public get 将随当前文档() {
        switch (this.lang) {
            case "zh_CN": return "将随当前文档";
            case "zh_CHT": return "將隨當前文檔";
            case "es_ES": return "Sigue el documento actual";
            case "fr_FR": return "Suit le document courant";
            case "ja_JP": return "現在の文書に追従";
            case "en_US":
            default: return "Follows current doc";
        }
    }
    public get AI面板占位() {
        switch (this.lang) {
            case "zh_CN": return "问点什么，如：总结这篇文档…";
            case "zh_CHT": return "問點什麼，如：總結這篇文檔…";
            case "es_ES": return "Pregunta algo, p. ej.: resume este documento…";
            case "fr_FR": return "Posez une question, ex. : résume ce document…";
            case "ja_JP": return "質問を入力（例：この文書を要約して…）";
            case "en_US":
            default: return "Ask anything, e.g. summarize this doc…";
        }
    }
    public get AI面板空态() {
        switch (this.lang) {
            case "zh_CN": return "已就绪，随当前文档切换\n试试：总结这篇文档 / 我今天有几个番茄 / 检索笔记里的…";
            case "zh_CHT": return "已就緒，隨當前文檔切換\n試試：總結這篇文檔 / 我今天有幾個番茄 / 檢索筆記裡的…";
            case "es_ES": return "Listo, sigue el documento actual\nPrueba: resume este doc / cuántos pomodoros hoy / busca en mis notas…";
            case "fr_FR": return "Prêt, suit le document courant\nEssayez : résume ce doc / combien de pomodoros aujourd'hui / cherche dans mes notes…";
            case "ja_JP": return "準備完了、現在の文書に追従\n例：この文書を要約して / 今日のポモドーロは？ / ノート内を検索…";
            case "en_US":
            default: return "Ready, follows the current doc\nTry: summarize this doc / my pomodoros today / search my notes…";
        }
    }
    public get 工具轮上限() {
        switch (this.lang) {
            case "zh_CN": return "AI 连续多轮调用工具未收尾，已停止。换个问法或开新问题试试";
            case "zh_CHT": return "AI 連續多輪調用工具未收尾，已停止。換個問法或開新問題試試";
            case "es_ES": return "La IA llamó a herramientas demasiadas rondas seguidas y se detuvo. Prueba a reformular";
            case "fr_FR": return "L'IA a enchaîné trop d'appels d'outils et s'est arrêtée. Reformulez la question";
            case "ja_JP": return "AI がツールを連続呼び出しして停止しました。質問を見直してください";
            case "en_US":
            default: return "The AI called tools for too many rounds and was stopped. Try rephrasing";
        }
    }
    public get 停止生成() {
        switch (this.lang) {
            case "zh_CN": return "停止生成";
            case "zh_CHT": return "停止生成";
            case "es_ES": return "Detener";
            case "fr_FR": return "Arrêter";
            case "ja_JP": return "停止";
            case "en_US":
            default: return "Stop";
        }
    }
    public get 发送() {
        switch (this.lang) {
            case "zh_CN": return "发送";
            case "zh_CHT": return "發送";
            case "es_ES": return "Enviar";
            case "fr_FR": return "Envoyer";
            case "ja_JP": return "送信";
            case "en_US":
            default: return "Send";
        }
    }
    // ai-agent □6 受控编辑+run_js 人审闸与固化仓库文案
    public get AI编辑确认() {
        switch (this.lang) {
            case "zh_CN": return "AI 请求修改文档（预览如下）";
            case "zh_CHT": return "AI 請求修改文檔（預覽如下）";
            case "es_ES": return "La IA pide modificar el documento (vista previa)";
            case "fr_FR": return "L'IA demande à modifier le document (aperçu)";
            case "ja_JP": return "AI が文書の編集を要求（プレビュー）";
            case "en_US":
            default: return "AI requests a document edit (preview)";
        }
    }
    public get 应用修改() {
        switch (this.lang) {
            case "zh_CN": return "应用修改";
            case "zh_CHT": return "應用修改";
            case "es_ES": return "Aplicar";
            case "fr_FR": return "Appliquer";
            case "ja_JP": return "適用";
            case "en_US":
            default: return "Apply";
        }
    }
    public get 拒绝修改() {
        switch (this.lang) {
            case "zh_CN": return "拒绝";
            case "zh_CHT": return "拒絕";
            case "es_ES": return "Rechazar";
            case "fr_FR": return "Refuser";
            case "ja_JP": return "拒否";
            case "en_US":
            default: return "Reject";
        }
    }
    public get AI代码确认() {
        switch (this.lang) {
            case "zh_CN": return "AI 请求执行代码（请先审阅）";
            case "zh_CHT": return "AI 請求執行程式碼（請先審閱）";
            case "es_ES": return "La IA pide ejecutar código (revísalo)";
            case "fr_FR": return "L'IA demande d'exécuter du code (à relire)";
            case "ja_JP": return "AI がコード実行を要求（確認してください）";
            case "en_US":
            default: return "AI requests to run code (review first)";
        }
    }
    public get 运行代码() {
        switch (this.lang) {
            case "zh_CN": return "运行";
            case "zh_CHT": return "執行";
            case "es_ES": return "Ejecutar";
            case "fr_FR": return "Exécuter";
            case "ja_JP": return "実行";
            case "en_US":
            default: return "Run";
        }
    }
    public get 拒绝运行() {
        switch (this.lang) {
            case "zh_CN": return "拒绝";
            case "zh_CHT": return "拒絕";
            case "es_ES": return "Rechazar";
            case "fr_FR": return "Refuser";
            case "ja_JP": return "拒否";
            case "en_US":
            default: return "Reject";
        }
    }
    public get 存为命令并运行() {
        switch (this.lang) {
            case "zh_CN": return "存为命令并运行";
            case "zh_CHT": return "存為命令並執行";
            case "es_ES": return "Guardar como comando y ejecutar";
            case "fr_FR": return "Enregistrer en commande et exécuter";
            case "ja_JP": return "コマンドとして保存して実行";
            case "en_US":
            default: return "Save as command & run";
        }
    }
    public get 脚本名占位() {
        switch (this.lang) {
            case "zh_CN": return "命令名（留空自动生成）";
            case "zh_CHT": return "命令名（留空自動生成）";
            case "es_ES": return "Nombre del comando (vacío = automático)";
            case "fr_FR": return "Nom de la commande (vide = auto)";
            case "ja_JP": return "コマンド名（空欄で自動）";
            case "en_US":
            default: return "Command name (empty = auto)";
        }
    }
    public get 撤销修改() {
        switch (this.lang) {
            case "zh_CN": return "撤销上次 AI 修改";
            case "zh_CHT": return "撤銷上次 AI 修改";
            case "es_ES": return "Deshacer la última edición de la IA";
            case "fr_FR": return "Annuler la dernière édition IA";
            case "ja_JP": return "AI の最後の編集を元に戻す";
            case "en_US":
            default: return "Undo last AI edit";
        }
    }
    public get 已撤销修改() {
        switch (this.lang) {
            case "zh_CN": return "已撤销上次 AI 修改";
            case "zh_CHT": return "已撤銷上次 AI 修改";
            case "es_ES": return "Última edición de la IA deshecha";
            case "fr_FR": return "Dernière édition IA annulée";
            case "ja_JP": return "AI の最後の編集を元に戻しました";
            case "en_US":
            default: return "Last AI edit undone";
        }
    }
    public get 脚本已存() {
        switch (this.lang) {
            case "zh_CN": return "已存为命令（重启插件后出现在命令面板）";
            case "zh_CHT": return "已存為命令（重啟插件後出現在命令面板）";
            case "es_ES": return "Guardado como comando (aparece tras recargar el plugin)";
            case "fr_FR": return "Enregistré en commande (visible après rechargement)";
            case "ja_JP": return "コマンドとして保存しました（再読み込み後に反映）";
            case "en_US":
            default: return "Saved as command (appears after plugin reload)";
        }
    }
    public get 评分引导() {
        switch (this.lang) {
            case "zh_CN": return "觉得好用，欢迎去集市给番茄评个分";
            case "zh_CHT": return "覺得好用，歡迎去集市給番茄評個分";
            case "es_ES": return "Si te resulta útil, valora el plugin en el mercado";
            case "fr_FR": return "Si vous l'aimez, notez le plugin sur le marché";
            case "ja_JP": return "良かったらマーケットで評価をお願いします";
            case "en_US":
            default: return "Find it useful? Rate us on the marketplace";
        }
    }
    // agentrev □2 AI 助手域设置卡：轮数上限（bear ②「短链最多 4 轮可以配置」）+人审两开关
    // （bear ②「受控必须人审核可以配置」；默认全开，关=该类动作免确认直接执行）
    public get AI轮数上限() {
        switch (this.lang) {
            case "zh_CN": return "单次提问最多工具轮数（默认 20）";
            case "zh_CHT": return "單次提問最多工具輪數（默認 20）";
            case "es_ES": return "Máximo de rondas de herramientas por pregunta (por defecto 20)";
            case "fr_FR": return "Nombre maximal de tours d'outils par question (20 par défaut)";
            case "ja_JP": return "1 回の質問あたりの最大ツール実行回数（デフォルト 20）";
            case "en_US":
            default: return "Max tool turns per question (default 20)";
        }
    }
    // agentqa □4 上下文治理可配（bear 拍板 B）：历史滑窗条数+文档快照长度
    public get AI历史对话条数() {
        switch (this.lang) {
            case "zh_CN": return "发给 AI 的历史对话条数（含本次提问，默认 8）";
            case "zh_CHT": return "發給 AI 的歷史對話條數（含本次提問，默認 8）";
            case "es_ES": return "Mensajes de historial enviados a la IA (incluida la pregunta actual, 8 por defecto)";
            case "fr_FR": return "Messages d'historique envoyés à l'IA (question actuelle incluse, 8 par défaut)";
            case "ja_JP": return "AI に送る履歴メッセージ数（今回の質問を含む、デフォルト 8）";
            case "en_US":
            default: return "History messages sent to the AI (incl. current question, default 8)";
        }
    }
    public get AI文档快照长度() {
        switch (this.lang) {
            case "zh_CN": return "发给 AI 的文档快照长度（字符，默认 12000）";
            case "zh_CHT": return "發給 AI 的文檔快照長度（字元，默認 12000）";
            case "es_ES": return "Longitud del extracto del documento enviado a la IA (caracteres, 12000 por defecto)";
            case "fr_FR": return "Longueur de l'extrait de document envoyé à l'IA (caractères, 12000 par défaut)";
            case "ja_JP": return "AI に送るドキュメントスナップショット長（文字、デフォルト 12000）";
            case "en_US":
            default: return "Document snapshot length sent to the AI (chars, default 12000)";
        }
    }
    public get AI人审说明() {
        switch (this.lang) {
            case "zh_CN": return "AI 修改文档 / 执行代码前是否先经你确认（关闭=直接执行）";
            case "zh_CHT": return "AI 修改文檔 / 執行代碼前是否先經你確認（關閉=直接執行）";
            case "es_ES": return "Confirmar antes de que la IA edite documentos o ejecute código (desactivado = ejecutar directamente)";
            case "fr_FR": return "Confirmer avant que l'IA modifie des documents ou exécute du code (désactivé = exécution directe)";
            case "ja_JP": return "AI がドキュメントを編集・コードを実行する前に確認する（オフ=直接実行）";
            case "en_US":
            default: return "Confirm before AI edits documents or runs code (off = execute directly)";
        }
    }
    public get AI改文档前问我() {
        switch (this.lang) {
            case "zh_CN": return "AI 修改文档前问我";
            case "zh_CHT": return "AI 修改文檔前問我";
            case "es_ES": return "Preguntarme antes de que la IA edite documentos";
            case "fr_FR": return "Me demander avant que l'IA modifie des documents";
            case "ja_JP": return "AI がドキュメントを編集する前に確認";
            case "en_US":
            default: return "Ask me before AI edits a document";
        }
    }
    public get AI执行代码前问我() {
        switch (this.lang) {
            case "zh_CN": return "AI 执行代码前问我";
            case "zh_CHT": return "AI 執行代碼前問我";
            case "es_ES": return "Preguntarme antes de que la IA ejecute código";
            case "fr_FR": return "Me demander avant que l'IA exécute du code";
            case "ja_JP": return "AI がコードを実行する前に確認";
            case "en_US":
            default: return "Ask me before AI runs code";
        }
    }
    // agentrev □3 AIBox 翻新六键+默认提示词数组（对话框 UI 文案原为硬编码中文，一并 i18n 化）
    public get AIBox说明() {
        switch (this.lang) {
            case "zh_CN": return "原文与指令将一起发送给 AI，结果会插入到原文下方";
            case "zh_CHT": return "原文與指令將一起發送給 AI，結果會插入到原文下方";
            case "es_ES": return "El texto y la instrucción se enviarán a la IA; el resultado se insertará debajo del original";
            case "fr_FR": return "Le texte et l'instruction seront envoyés à l'IA ; le résultat sera inséré sous l'original";
            case "ja_JP": return "原文と指示を AI に送信し、結果は原文の下に挿入されます";
            case "en_US":
            default: return "The text and instruction will be sent to AI; the result is inserted below the original";
        }
    }
    public get AIBox脚注() {
        switch (this.lang) {
            case "zh_CN": return "⇧ 点击提示词可删除 · Esc 关闭";
            case "zh_CHT": return "⇧ 點擊提示詞可刪除 · Esc 關閉";
            case "es_ES": return "⇧ clic en un aviso para eliminarlo · Esc para cerrar";
            case "fr_FR": return "⇧ clic sur un prompt pour le supprimer · Esc pour fermer";
            case "ja_JP": return "⇧ クリックでプロンプトを削除 · Esc で閉じる";
            case "en_US":
            default: return "⇧ click a prompt to delete it · Esc to close";
        }
    }
    public get AIBox添加提示词() {
        switch (this.lang) {
            case "zh_CN": return "添加提示词";
            case "zh_CHT": return "新增提示詞";
            case "es_ES": return "Añadir aviso";
            case "fr_FR": return "Ajouter un prompt";
            case "ja_JP": return "プロンプトを追加";
            case "en_US":
            default: return "Add prompt";
        }
    }
    public get AIBox新提示词占位() {
        switch (this.lang) {
            case "zh_CN": return "新提示词，如：请把上文改得更口语化";
            case "zh_CHT": return "新提示詞，如：請把上文改得更口語化";
            case "es_ES": return "Nuevo aviso, p. ej.: reescribe el texto en tono coloquial";
            case "fr_FR": return "Nouveau prompt, ex. : réécris le texte en style oral";
            case "ja_JP": return "新しいプロンプト（例：口語的な文体に書き直して）";
            case "en_US":
            default: return "New prompt, e.g. rewrite the text in a casual tone";
        }
    }
    public get AI请求已发送() {
        switch (this.lang) {
            case "zh_CN": return "已发送给 AI，结果将插入原文下方";
            case "zh_CHT": return "已發送給 AI，結果將插入原文下方";
            case "es_ES": return "Enviado a la IA; el resultado se insertará debajo del original";
            case "fr_FR": return "Envoyé à l'IA ; le résultat sera inséré sous l'original";
            case "ja_JP": return "AI に送信しました。結果は原文の下に挿入されます";
            case "en_US":
            default: return "Sent to AI; the result will be inserted below the original";
        }
    }
    public get AI请求失败() {
        switch (this.lang) {
            case "zh_CN": return "AI 请求失败，请检查 AI 配置与网络";
            case "zh_CHT": return "AI 請求失敗，請檢查 AI 配置與網絡";
            case "es_ES": return "La solicitud de IA falló; revise la configuración de IA y la red";
            case "fr_FR": return "Échec de la requête IA ; vérifiez la configuration IA et le réseau";
            case "ja_JP": return "AI リクエストに失敗しました。AI 設定とネットワークを確認してください";
            case "en_US":
            default: return "AI request failed; check AI settings and network";
        }
    }
    /** 默认提示词 chips（首次打开空列表时播种；用户增删后落盘，不再重新播种） */
    public get AIBox默认提示词(): string[] {
        switch (this.lang) {
            case "zh_CN": return ["请续写", "请做个摘要", "用小学生可以理解的方式重写", "请进行头脑风暴", "请给上文改错修正语法", "请将上面的内容制作为表格"];
            case "zh_CHT": return ["請續寫", "請做個摘要", "用小學生可以理解的方式重寫", "請進行頭腦風暴", "請給上文改錯修正語法", "請將上面的內容製作為表格"];
            case "es_ES": return ["Continúa el texto", "Haz un resumen", "Reescribe para que lo entienda un niño", "Lluvia de ideas", "Corrige errores y gramática", "Convierte el contenido en una tabla"];
            case "fr_FR": return ["Continue le texte", "Fais un résumé", "Réécris pour un enfant", "Remue-méninges", "Corrige les fautes et la grammaire", "Mets le contenu en tableau"];
            case "ja_JP": return ["続きを書いて", "要約して", "小学生にもわかるように書き直して", "ブレインストーミング", "誤字や文法を直して", "表にまとめて"];
            case "en_US":
            default: return ["Continue the text", "Summarize", "Rewrite for a child to understand", "Brainstorm", "Fix errors and grammar", "Turn it into a table"];
        }
    }
    // agentrev □4 领域知识+Skill 管理卡（ConfAgent 两卡+AgentDocList 组件文案）
    public get 领域知识() {
        switch (this.lang) {
            case "zh_CN": return "领域知识";
            case "zh_CHT": return "領域知識";
            case "es_ES": return "Conocimiento del dominio";
            case "fr_FR": return "Connaissance du domaine";
            case "ja_JP": return "ドメイン知識";
            case "en_US":
            default: return "Domain knowledge";
        }
    }
    public get 领域知识说明() {
        switch (this.lang) {
            case "zh_CN": return "选中的文档全文将常驻注入 AI 上下文（每次提问随附）";
            case "zh_CHT": return "選中的文檔全文將常駐注入 AI 上下文（每次提問隨附）";
            case "es_ES": return "El texto completo de los documentos seleccionados se inyecta siempre en el contexto de la IA";
            case "fr_FR": return "Le texte intégral des documents sélectionnés est toujours injecté dans le contexte de l'IA";
            case "ja_JP": return "選択したドキュメントの全文を AI コンテキストに常時注入します";
            case "en_US":
            default: return "Full text of the selected docs is always injected into the AI context";
        }
    }
    public get Skill说明() {
        switch (this.lang) {
            case "zh_CN": return "仅注入名字与简介；AI 需要时通过 skills 工具拉取全文";
            case "zh_CHT": return "僅注入名字與簡介；AI 需要時透過 skills 工具擷取全文";
            case "es_ES": return "Solo se inyectan nombre y resumen; la IA obtiene el texto completo con la herramienta skills";
            case "fr_FR": return "Seuls le nom et le résumé sont injectés ; l'IA récupère le texte entier via l'outil skills";
            case "ja_JP": return "名前と概要のみ注入。AI は必要時に skills ツールで全文を取得します";
            case "en_US":
            default: return "Only name and brief are injected; AI pulls the full text via the skills tool";
        }
    }
    public get 添加文档() {
        switch (this.lang) {
            case "zh_CN": return "添加文档";
            case "zh_CHT": return "添加文檔";
            case "es_ES": return "Añadir documento";
            case "fr_FR": return "Ajouter un document";
            case "ja_JP": return "ドキュメントを追加";
            case "en_US":
            default: return "Add document";
        }
    }
    public get 搜索文档占位() {
        switch (this.lang) {
            case "zh_CN": return "输入标题或路径搜索";
            case "zh_CHT": return "輸入標題或路徑搜索";
            case "es_ES": return "Buscar por título o ruta";
            case "fr_FR": return "Rechercher par titre ou chemin";
            case "ja_JP": return "タイトルやパスで検索";
            case "en_US":
            default: return "Search by title or path";
        }
    }
    public get 未选择文档() {
        switch (this.lang) {
            case "zh_CN": return "未选择文档";
            case "zh_CHT": return "未選擇文檔";
            case "es_ES": return "Ningún documento seleccionado";
            case "fr_FR": return "Aucun document sélectionné";
            case "ja_JP": return "ドキュメント未選択";
            case "en_US":
            default: return "No document selected";
        }
    }
    public get 文档缺失() {
        switch (this.lang) {
            case "zh_CN": return "文档不存在或已删除";
            case "zh_CHT": return "文檔不存在或已刪除";
            case "es_ES": return "El documento no existe o fue eliminado";
            case "fr_FR": return "Document inexistant ou supprimé";
            case "ja_JP": return "ドキュメントが存在しないか削除されました";
            case "en_US":
            default: return "Document missing or deleted";
        }
    }
    public get 无匹配文档() {
        switch (this.lang) {
            case "zh_CN": return "无匹配文档";
            case "zh_CHT": return "無匹配文檔";
            case "es_ES": return "Sin documentos coincidentes";
            case "fr_FR": return "Aucun document correspondant";
            case "ja_JP": return "一致するドキュメントなし";
            case "en_US":
            default: return "No matching documents";
        }
    }
    // agentrev □5 提示词命令八键（bear ⑤「提示词其实就是 command，不进上下文」）
    public get 提示词() {
        switch (this.lang) {
            case "zh_CN": return "提示词";
            case "zh_CHT": return "提示詞";
            case "es_ES": return "Avisos";
            case "fr_FR": return "Prompts";
            case "ja_JP": return "プロンプト";
            case "en_US":
            default: return "Prompts";
        }
    }
    public get 提示词说明() {
        switch (this.lang) {
            case "zh_CN": return "提示词不进入上下文（零常驻）：每条注册为命令，在命令面板（⌥⇧P）搜「AI 助手·名称」点名触发——打开面板并自动发送";
            case "zh_CHT": return "提示詞不進入上下文（零常駐）：每條註冊為命令，在命令面板（⌥⇧P）搜「AI 助手·名稱」點名觸發——打開面板並自動發送";
            case "es_ES": return "Los avisos no entran en el contexto (cero residencia): cada uno se registra como comando; búscalo como «AI 助手·nombre» en el panel de comandos (⌥⇧P) para abrir el panel y enviarlo";
            case "fr_FR": return "Les prompts n'entrent pas dans le contexte (zéro résidence) : chacun devient une commande ; cherchez « AI 助手·nom » dans le panneau de commandes (⌥⇧P) pour ouvrir le panneau et l'envoyer";
            case "ja_JP": return "プロンプトはコンテキストに入らない（ゼロ常駐）：各プロンプトはコマンドとして登録され、コマンドパネル（⌥⇧P）で「AI 助手·名前」を検索して実行するとパネルが開いて自動送信されます";
            case "en_US":
            default: return "Prompts never enter the context (zero-resident): each becomes a command — search \"AI 助手·name\" in the command palette (⌥⇧P) to open the panel and send it";
        }
    }
    public get 提示词名称占位() {
        switch (this.lang) {
            case "zh_CN": return "名称，如：整理日记";
            case "zh_CHT": return "名稱，如：整理日記";
            case "es_ES": return "Nombre, p. ej.: Ordenar el diario";
            case "fr_FR": return "Nom, ex. : Ranger le journal";
            case "ja_JP": return "名前（例：日記を整理）";
            case "en_US":
            default: return "Name, e.g. Tidy my diary";
        }
    }
    public get 提示词内容占位() {
        switch (this.lang) {
            case "zh_CN": return "提示词内容，如：请把我今天的日记整理成 要点 / 待办 / 想法 三段";
            case "zh_CHT": return "提示詞內容，如：請把我今天的日記整理成 要點 / 待辦 / 想法 三段";
            case "es_ES": return "Contenido, p. ej.: organiza mi diario de hoy en tres secciones: ideas / pendientes / notas";
            case "fr_FR": return "Contenu, ex. : range mon journal du jour en trois parties : points / à faire / idées";
            case "ja_JP": return "内容（例：今日の日記を「要点／やること／アイデア」の三段に整理して）";
            case "en_US":
            default: return "Prompt text, e.g. organize today's diary into key points / todos / ideas";
        }
    }
    public get 添加提示词() {
        switch (this.lang) {
            case "zh_CN": return "添加提示词";
            case "zh_CHT": return "新增提示詞";
            case "es_ES": return "Añadir aviso";
            case "fr_FR": return "Ajouter un prompt";
            case "ja_JP": return "プロンプトを追加";
            case "en_US":
            default: return "Add prompt";
        }
    }
    public get 未添加提示词() {
        switch (this.lang) {
            case "zh_CN": return "还没有提示词";
            case "zh_CHT": return "還沒有提示詞";
            case "es_ES": return "Aún no hay avisos";
            case "fr_FR": return "Aucun prompt pour l'instant";
            case "ja_JP": return "プロンプトはまだありません";
            case "en_US":
            default: return "No prompts yet";
        }
    }
    public get 提示词已删除() {
        switch (this.lang) {
            case "zh_CN": return "提示词已删除或失效";
            case "zh_CHT": return "提示詞已刪除或失效";
            case "es_ES": return "Aviso eliminado o no válido";
            case "fr_FR": return "Prompt supprimé ou invalide";
            case "ja_JP": return "プロンプトは削除されたか無効です";
            case "en_US":
            default: return "Prompt deleted or invalid";
        }
    }
    public get 提示词保存失败() {
        switch (this.lang) {
            case "zh_CN": return "提示词保存失败";
            case "zh_CHT": return "提示詞保存失敗";
            case "es_ES": return "Error al guardar el aviso";
            case "fr_FR": return "Échec de l'enregistrement du prompt";
            case "ja_JP": return "プロンプトの保存に失敗しました";
            case "en_US":
            default: return "Failed to save prompt";
        }
    }
    public get 提示词按钮提示() {
        switch (this.lang) {
            case "zh_CN": return "名称与内容都填后可添加";
            case "zh_CHT": return "名稱與內容都填後可添加";
            case "es_ES": return "Rellena nombre y contenido para añadir";
            case "fr_FR": return "Remplis nom et contenu pour ajouter";
            case "ja_JP": return "名前と内容を両方入力すると追加できます";
            case "en_US":
            default: return "Fill both name and content to add";
        }
    }
    // agentrev □6 面板打磨：推理流分离标签 + 失败保留半截回答的附尾说明
    public get 思考过程() {
        switch (this.lang) {
            case "zh_CN": return "思考过程";
            case "zh_CHT": return "思考過程";
            case "es_ES": return "Proceso de razonamiento";
            case "fr_FR": return "Processus de raisonnement";
            case "ja_JP": return "思考プロセス";
            case "en_US":
            default: return "Reasoning";
        }
    }
    public get 部分回答提示() {
        switch (this.lang) {
            case "zh_CN": return "（请求失败，以上为已生成的部分内容）";
            case "zh_CHT": return "（請求失敗，以上為已生成的部分內容）";
            case "es_ES": return "(Solicitud fallida; arriba, el contenido parcial generado)";
            case "fr_FR": return "(Échec de la requête ; ci-dessus, le contenu partiel généré)";
            case "ja_JP": return "（リクエスト失敗。上記は生成済みの部分です）";
            case "en_US":
            default: return "(Request failed; above is the partial content generated)";
        }
    }
    public get 语义未启用提示() {
        switch (this.lang) {
            case "zh_CN": return "关键词检索模式 · 语义更准：思源设置→AI→配置嵌入模型（一次性约几块钱，自动全库建库）";
            case "zh_CHT": return "關鍵詞檢索模式 · 語義更準：思源設置→AI→配置嵌入模型（一次性約幾塊錢，自動全庫建庫）";
            case "es_ES": return "Modo palabra clave · mejor con semántica: Ajustes→AI→configura embeddings (coste único bajo)";
            case "fr_FR": return "Mode mots-clés · mieux en sémantique : Réglages→IA→configurer embeddings (coût unique faible)";
            case "ja_JP": return "キーワード検索モード · セマンティックはより精密：設定→AI→埋め込みモデルを設定（低額一次性）";
            case "en_US":
            default: return "Keyword mode · better with semantics: Settings→AI→configure embedding model (low one-time cost)";
        }
    }
    public get 知识库检索() {
        switch (this.lang) {
            case "zh_CN": return "知识库检索（点一下=全库，两下=当前笔记本，三下=关）";
            case "zh_CHT": return "知識庫檢索（點一下=全庫，兩下=當前筆記本，三下=關）";
            case "es_ES": return "Búsqueda en notas (1=global, 2=libreta actual, 3=off)";
            case "fr_FR": return "Recherche notes (1=global, 2=carnet courant, 3=off)";
            case "ja_JP": return "ノート検索（1回=全庫、2回=現在のノートブック、3回=オフ）";
            case "en_US":
            default: return "KB search (1=global, 2=current notebook, 3=off)";
        }
    }
    public get 全库() {
        switch (this.lang) {
            case "zh_CN": return "全库";
            case "zh_CHT": return "全庫";
            case "es_ES": return "Global";
            case "fr_FR": return "Global";
            case "ja_JP": return "全庫";
            case "en_US":
            default: return "Global";
        }
    }
    public get 当前笔记本() {
        switch (this.lang) {
            case "zh_CN": return "当前笔记本";
            case "zh_CHT": return "當前筆記本";
            case "es_ES": return "Libreta actual";
            case "fr_FR": return "Carnet courant";
            case "ja_JP": return "現在のノートブック";
            case "en_US":
            default: return "Current notebook";
        }
    }
    public get 脚本语法错误() {
        switch (this.lang) {
            case "zh_CN": return "这段代码有语法错误，未保存为命令";
            case "zh_CHT": return "這段程式碼有語法錯誤，未保存為命令";
            case "es_ES": return "El código tiene errores de sintaxis; no se guardó";
            case "fr_FR": return "Le code a une erreur de syntaxe ; non enregistré";
            case "ja_JP": return "コードに構文エラーがあり、保存しませんでした";
            case "en_US":
            default: return "Code has a syntax error; not saved";
        }
    }
    public get 脚本保存失败() {
        switch (this.lang) {
            case "zh_CN": return "脚本保存失败，请重试";
            case "zh_CHT": return "腳本保存失敗，請重試";
            case "es_ES": return "Error al guardar el script";
            case "fr_FR": return "Échec de l'enregistrement du script";
            case "ja_JP": return "スクリプトの保存に失敗しました";
            case "en_US":
            default: return "Failed to save script";
        }
    }
    // featgate 战役（2026-09-10）：第 16 域「命令开关」——域标题/族名/重载提示
    public get 命令开关() {
        switch (this.lang) {
            case "zh_CN": return "命令开关";
            case "zh_CHT": return "命令開關";
            case "es_ES": return "Interruptores de comandos";
            case "fr_FR": return "Interrupteurs de commandes";
            case "ja_JP": return "コマンドスイッチ";
            case "en_US":
            default: return "Command switches";
        }
    }
    public get 命令开关重载提示() {
        switch (this.lang) {
            case "zh_CN": return "被关闭的命令不再出现在命令面板；改动保存并关闭后自动重载插件生效";
            case "zh_CHT": return "被關閉的命令不再出現在命令面板；改動儲存並關閉後自動重載插件生效";
            case "es_ES": return "Los comandos desactivados desaparecen del panel de comandos; los cambios se aplican al guardar (recarga automática)";
            case "fr_FR": return "Les commandes désactivées disparaissent du panneau ; les changements s'appliquent à l'enregistrement (rechargement automatique)";
            case "ja_JP": return "オフにしたコマンドはコマンドパネルに表示されません。保存して閉じると自動リロードで反映されます";
            case "en_US":
            default: return "Disabled commands disappear from the command palette; changes apply on save (auto reload)";
        }
    }
    public get 顶栏工具() {
        switch (this.lang) {
            case "zh_CN": return "顶栏工具";
            case "zh_CHT": return "頂欄工具";
            case "es_ES": return "Herramientas de la barra superior";
            case "fr_FR": return "Outils de la barre supérieure";
            case "ja_JP": return "トップバーツール";
            case "en_US":
            default: return "Top bar tools";
        }
    }
    // featgate □2 死角补口：数据库工具组开关行/移动端同步钮开关行
    public get 数据库工具组() {
        switch (this.lang) {
            case "zh_CN": return "数据库工具（移动/筛选/聚合）";
            case "zh_CHT": return "數據庫工具（移動/篩選/聚合）";
            case "es_ES": return "Herramientas de base de datos (mover/filtrar/agregar)";
            case "fr_FR": return "Outils de base de données (déplacer/filtrer/agréger)";
            case "ja_JP": return "データベースツール（移動/フィルタ/集計）";
            case "en_US":
            default: return "Database tools (move/filter/aggregate)";
        }
    }
    public get 移动端同步钮() {
        switch (this.lang) {
            case "zh_CN": return "移动端顶栏同步数据按钮";
            case "zh_CHT": return "行動端頂欄同步數據按鈕";
            case "es_ES": return "Botón de sincronización en la barra superior móvil";
            case "fr_FR": return "Bouton de synchronisation (barre supérieure mobile)";
            case "ja_JP": return "モバイルトップバーの同期ボタン";
            case "en_US":
            default: return "Mobile top bar sync button";
        }
    }
    // ── AI 接入（MCP）引导卡（mcpcopy 战役 2026-09-11，三插件设置面板共用，McpPromo.svelte；
    //     2026-09-12 二期=迁入设置导航独立域，AI接入=导航短标签、MCP接入=卡内全名标题）──
    public get AI接入() {
        switch (this.lang) {
            case "zh_CN": return "AI 接入";
            case "zh_CHT": return "AI 接入";
            case "en_US":
            default: return "AI access";
        }
    }
    public get MCP接入() {
        switch (this.lang) {
            case "zh_CN": return "AI 接入（MCP）";
            case "zh_CHT": return "AI 接入（MCP）";
            case "en_US":
            default: return "AI access (MCP)";
        }
    }
    // 说明文案按插件拆四键（2026-09-14：三插件共用同一句混文案是错误归属——从哪个插件
    // 面板进来就讲那个插件的事，口径与各插件 README 的 MCP 一句话对齐）
    public get MCP接入说明番茄() {
        switch (this.lang) {
            case "zh_CN": return "把 AI 助手接进思源：复制提示词，贴进 ZCode / Trae / CodeBuddy / Qoder 等 AI 工具发送，AI 即可查你的专注记录、全库搜笔记。";
            case "zh_CHT": return "把 AI 助手接進思源：複製提示詞，貼進 ZCode / Trae / CodeBuddy / Qoder 等 AI 工具發送，AI 即可查你的專注記錄、全庫搜筆記。";
            case "en_US":
            default: return "Connect your AI assistant to SiYuan: copy the prompt below and paste it into an AI tool such as ZCode, Trae, CodeBuddy or Qoder — the AI can then check your focus stats and search across your notes.";
        }
    }
    public get MCP接入说明渐进() {
        switch (this.lang) {
            case "zh_CN": return "把 AI 助手接进思源：复制提示词，贴进 ZCode / Trae / CodeBuddy / Qoder 等 AI 工具发送，AI 即可查书单进度、到期队列，替你推迟重访。";
            case "zh_CHT": return "把 AI 助手接進思源：複製提示詞，貼進 ZCode / Trae / CodeBuddy / Qoder 等 AI 工具發送，AI 即可查書單進度、到期隊列，替你推遲重訪。";
            case "en_US":
            default: return "Connect your AI assistant to SiYuan: copy the prompt below and paste it into an AI tool such as ZCode, Trae, CodeBuddy or Qoder — the AI can then check your reading queue and defer reviews for you.";
        }
    }
    public get MCP接入说明仿写() {
        switch (this.lang) {
            case "zh_CN": return "把 AI 助手接进思源：复制提示词，贴进 ZCode / Trae / CodeBuddy / Qoder 等 AI 工具发送，AI 即可通读原文、替你装配仿写练习（Pro）。";
            case "zh_CHT": return "把 AI 助手接進思源：複製提示詞，貼進 ZCode / Trae / CodeBuddy / Qoder 等 AI 工具發送，AI 即可通讀原文、替你裝配仿寫練習（Pro）。";
            case "en_US":
            default: return "Connect your AI assistant to SiYuan: copy the prompt below and paste it into an AI tool such as ZCode, Trae, CodeBuddy or Qoder — the AI can then read the source text and assemble practice drills for you (Pro).";
        }
    }
    public get MCP接入说明项目() {
        switch (this.lang) {
            case "zh_CN": return "把 AI 助手接进思源：复制提示词，贴进 ZCode / Trae / CodeBuddy / Qoder 等 AI 工具发送，AI 即可管理项目与任务、同步飞书日历提醒。";
            case "zh_CHT": return "把 AI 助手接進思源：複製提示詞，貼進 ZCode / Trae / CodeBuddy / Qoder 等 AI 工具發送，AI 即可管理項目與任務、同步飛書日曆提醒。";
            case "en_US":
            default: return "Connect your AI assistant to SiYuan: copy the prompt below and paste it into an AI tool such as ZCode, Trae, CodeBuddy or Qoder — the AI can then manage your projects and tasks, and sync Feishu calendar reminders.";
        }
    }
    public get MCP复制提示词() {
        switch (this.lang) {
            case "zh_CN": return "复制接入提示词";
            case "zh_CHT": return "複製接入提示詞";
            case "en_US":
            default: return "Copy setup prompt";
        }
    }
    public get MCP打开接入指南() {
        switch (this.lang) {
            case "zh_CN": return "接入指南";
            case "zh_CHT": return "接入指南";
            case "en_US":
            default: return "Setup guide";
        }
    }
    // 手动接线地址说明（09-14 bear 反馈：用户得先知道 URL 从哪来——不能只丢一个地址让用户贴）。
    // 与 mcpGuide.ts 提示词的端口指引口径一致（设置 → 关于 → 在浏览器上使用）。
    public get MCP接线地址说明() {
        switch (this.lang) {
            case "zh_CN": return "手动接线地址：http://127.0.0.1:6806/mcp —— 端口以思源「设置 → 关于 → 在浏览器上使用」显示的为准（默认 6806），地址 = 该端口 + /mcp；需要鉴权时，同一页的「API 令牌」就是令牌。";
            case "zh_CHT": return "手動接線地址：http://127.0.0.1:6806/mcp —— 端口以思源「設置 → 關於 → 在瀏覽器上使用」顯示的為準（默認 6806），地址 = 該端口 + /mcp；需要鑑權時，同一頁的「API 令牌」就是令牌。";
            case "en_US":
            default: return "Manual wiring address: http://127.0.0.1:6806/mcp — take the port from SiYuan Settings → About → \"Use in browser\" (6806 by default); the address is that port + /mcp. If auth is required, the token is the \"API token\" on the same page.";
        }
    }
    public get MCP提示词已复制() {
        switch (this.lang) {
            case "zh_CN": return "已复制，去 AI 工具里粘贴发送即可接入";
            case "zh_CHT": return "已複製，去 AI 工具裡貼上發送即可接入";
            case "en_US":
            default: return "Copied — paste it into your AI tool and send to connect";
        }
    }
    public get MCP复制失败请重试() {
        switch (this.lang) {
            case "zh_CN": return "复制失败，请重试";
            case "zh_CHT": return "複製失敗，請重試";
            case "en_US":
            default: return "Copy failed, please retry";
        }
    }
    // bookcards 战役（2026-09-11）：附属卡「本书卡清单」浮层（A' 清单态）
    public get 本书卡清单() {
        switch (this.lang) {
            case "zh_CN": return "本书卡清单";
            case "zh_CHT": return "本書卡清單";
            case "es_ES": return "Tarjetas de este libro";
            case "fr_FR": return "Cartes de ce livre";
            case "ja_JP": return "この本のカード";
            case "en_US":
            default: return "Cards of this book";
        }
    }
    public get 整夹一键复习() {
        switch (this.lang) {
            case "zh_CN": return "整夹一键复习";
            case "zh_CHT": return "整夾一鍵複習";
            case "es_ES": return "Revisar todas a la vez";
            case "fr_FR": return "Tout réviser d'un coup";
            case "ja_JP": return "まとめて復習";
            case "en_US":
            default: return "Review all at once";
        }
    }
    public get 已进曲线() {
        switch (this.lang) {
            case "zh_CN": return "曲线";
            case "zh_CHT": return "曲線";
            case "es_ES": return "curva";
            case "fr_FR": return "courbe";
            case "ja_JP": return "曲線";
            case "en_US":
            default: return "curve";
        }
    }
    public get 本书还没有卡片() {
        switch (this.lang) {
            case "zh_CN": return "本书还没有卡片";
            case "zh_CHT": return "本書還沒有卡片";
            case "es_ES": return "Este libro aún no tiene tarjetas";
            case "fr_FR": return "Ce livre n'a pas encore de cartes";
            case "ja_JP": return "この本にはまだカードがありません";
            case "en_US":
            default: return "No cards in this book yet";
        }
    }
    // ===== 外观域（uiclean 2026-09-12）：界面净化 6 开关 + 编辑器外观 6 件迁移 =====
    public get 外观() {
        switch (this.lang) {
            case "zh_CN": return "外观";
            case "zh_CHT": return "外觀";
            case "es_ES": return "Apariencia";
            case "fr_FR": return "Apparence";
            case "ja_JP": return "外観";
            case "en_US":
            default: return "Appearance";
        }
    }
    public get 界面净化() {
        switch (this.lang) {
            case "zh_CN": return "界面净化";
            case "zh_CHT": return "介面淨化";
            case "es_ES": return "Limpieza de la interfaz";
            case "fr_FR": return "Allègement de l'interface";
            case "ja_JP": return "UI スッキリ";
            case "en_US":
            default: return "UI Cleanup";
        }
    }
    public get 编辑器外观() {
        switch (this.lang) {
            case "zh_CN": return "编辑器外观";
            case "zh_CHT": return "編輯器外觀";
            case "es_ES": return "Apariencia del editor";
            case "fr_FR": return "Apparence de l'éditeur";
            case "ja_JP": return "エディターの外観";
            case "en_US":
            default: return "Editor Appearance";
        }
    }
    public get 编辑器行为() {
        switch (this.lang) {
            case "zh_CN": return "编辑器行为";
            case "zh_CHT": return "編輯器行為";
            case "es_ES": return "Comportamiento del editor";
            case "fr_FR": return "Comportement de l'éditeur";
            case "ja_JP": return "エディターの動作";
            case "en_US":
            default: return "Editor Behavior";
        }
    }
    public get 隐藏页签上的关闭按钮() {
        switch (this.lang) {
            case "zh_CN": return "隐藏页签上的关闭按钮";
            case "zh_CHT": return "隱藏頁籤上的關閉按鈕";
            case "es_ES": return "Ocultar el botón de cierre de las pestañas";
            case "fr_FR": return "Masquer le bouton de fermeture des onglets";
            case "ja_JP": return "タブの閉じるボタンを非表示";
            case "en_US":
            default: return "Hide close buttons on tabs";
        }
    }
    public get 隐藏页签栏的新建与切换按钮() {
        switch (this.lang) {
            case "zh_CN": return "隐藏页签栏的新建与切换按钮";
            case "zh_CHT": return "隱藏頁籤欄的新建與切換按鈕";
            case "es_ES": return "Ocultar los botones de nuevo y cambiar de pestaña";
            case "fr_FR": return "Masquer les boutons nouveau et changement d'onglet";
            case "ja_JP": return "タブバーの新規・切替ボタンを非表示";
            case "en_US":
            default: return "Hide new-doc & tab-switcher buttons on the tab bar";
        }
    }
    public get 隐藏顶栏收件箱与状态栏帮助() {
        switch (this.lang) {
            case "zh_CN": return "隐藏顶栏收件箱与状态栏帮助";
            case "zh_CHT": return "隱藏頂欄收件匣與狀態欄幫助";
            case "es_ES": return "Ocultar el buzón de la barra superior y la ayuda de la barra de estado";
            case "fr_FR": return "Masquer la boîte de réception de la barre supérieure et l'aide de la barre d'état";
            case "ja_JP": return "トップバーの受信トレイとステータスバーのヘルプを非表示";
            case "en_US":
            default: return "Hide top-bar inbox & status-bar help";
        }
    }
    public get 隐藏空白页引导内容() {
        switch (this.lang) {
            case "zh_CN": return "隐藏空白页引导内容";
            case "zh_CHT": return "隱藏空白頁引導內容";
            case "es_ES": return "Ocultar la guía de la página vacía";
            case "fr_FR": return "Masquer le guide de la page vide";
            case "ja_JP": return "空白ページのガイドを非表示";
            case "en_US":
            default: return "Hide the empty-page guide";
        }
    }
    public get 文件树隐藏引用计数与文档图标() {
        switch (this.lang) {
            case "zh_CN": return "文件树：隐藏引用计数与文档图标";
            case "zh_CHT": return "文件樹：隱藏引用計數與文檔圖標";
            case "es_ES": return "Árbol de archivos: ocultar contadores de refs e iconos";
            case "fr_FR": return "Arborescence : masquer compteurs de réf. et icônes";
            case "ja_JP": return "ファイルツリー：参照数とアイコンを非表示";
            case "en_US":
            default: return "File tree: hide ref counts & doc icons";
        }
    }
    public get 文件树紧凑模式() {
        switch (this.lang) {
            case "zh_CN": return "文件树：紧凑模式";
            case "zh_CHT": return "文件樹：緊湊模式";
            case "es_ES": return "Árbol de archivos: modo compacto";
            case "fr_FR": return "Arborescence : mode compact";
            case "ja_JP": return "ファイルツリー：コンパクトモード";
            case "en_US":
            default: return "File tree: compact mode";
        }
    }
    public get 净化提示页签关闭钮() {
        switch (this.lang) {
            case "zh_CN": return "关闭页签可按 ⌘W / Ctrl+W，或用鼠标中键点击页签";
            case "zh_CHT": return "關閉頁籤可按 ⌘W / Ctrl+W，或用滑鼠中鍵點擊頁籤";
            case "es_ES": return "Cierra pestañas con ⌘W / Ctrl+W o clic central";
            case "fr_FR": return "Fermez les onglets avec ⌘W / Ctrl+W ou le clic du milieu";
            case "ja_JP": return "タブを閉じるには ⌘W / Ctrl+W または中クリック";
            case "en_US":
            default: return "Close tabs with ⌘W / Ctrl+W or middle-click";
        }
    }
    public get 净化提示页签新建钮() {
        switch (this.lang) {
            case "zh_CN": return "新建文档可按 ⌘N / Ctrl+N";
            case "zh_CHT": return "新建文件可按 ⌘N / Ctrl+N";
            case "es_ES": return "Crea documentos con ⌘N / Ctrl+N";
            case "fr_FR": return "Créez des documents avec ⌘N / Ctrl+N";
            case "ja_JP": return "新規文書は ⌘N / Ctrl+N で作成";
            case "en_US":
            default: return "Create docs with ⌘N / Ctrl+N";
        }
    }
    public get 净化提示文档图标() {
        switch (this.lang) {
            case "zh_CN": return "文档图标可在文件树右键菜单中随时修改";
            case "zh_CHT": return "文檔圖標可在文件樹右鍵選單中隨時修改";
            case "es_ES": return "Los iconos siguen cambiándose desde el menú contextual del árbol";
            case "fr_FR": return "Les icônes restent modifiables via le menu contextuel de l'arborescence";
            case "ja_JP": return "アイコンはファイルツリーの右クリックメニューから変更できます";
            case "en_US":
            default: return "Doc icons remain changeable via the file tree context menu";
        }
    }
    public get 净化提示紧凑模式() {
        switch (this.lang) {
            case "zh_CN": return "统一展开箭头行的行高档位，作用面含书签、标签等面板的同类行";
            case "zh_CHT": return "統一展開箭頭行的行高檔位，作用面含書籤、標籤等面板的同類行";
            case "es_ES": return "Normaliza la altura de las filas con flecha, también en marcadores y etiquetas";
            case "fr_FR": return "Normalise la hauteur des lignes à flèche, aussi dans les marque-pages et étiquettes";
            case "ja_JP": return "展開矢印行の行高を統一（ブックマーク・タグなども対象）";
            case "en_US":
            default: return "Normalizes expand-arrow row height, also in bookmark/tag panels";
        }
    }
    // □1（vipdoctree 2026-09-13）：文档树/编辑器右键「页签式复习该文档子树」入口文案
    public get 复习此文档及子文档() {
        switch (this.lang) {
            case "zh_CN": return "复习此文档及子文档";
            case "zh_CHT": return "複習此文檔及子文檔";
            case "es_ES": return "Repasar este documento y subdocumentos";
            case "fr_FR": return "Réviser ce document et ses sous-documents";
            case "ja_JP": return "このドキュメントとサブドキュメントを復習";
            case "en_US":
            default: return "Review this doc and subdocuments";
        }
    }
    // 闪卡 3.9.0 恢复（共用适配层文案，一次加齐五个键；译文取自施工修订 03 的 1-5）：
    // 标题栏复习钮在 3.9.0 新机制下的提示（钮开出来的本来就只是本篇，不再带子文档）
    public get 复习此文档() {
        switch (this.lang) {
            case "zh_CN": return "复习此文档";
            case "zh_CHT": return "復習此文檔";
            case "ja_JP": return "このドキュメントを復習";
            case "en_US":
            default: return "Review this document";
        }
    }
    // 3.9.0 停在「数据迁移没完成」的状态时，闪卡的写接口被内核拒掉（flashMode.noteWriteRejected，每句每个会话提示一次）
    public get 闪卡数据还在迁移暂时改不了() {
        switch (this.lang) {
            case "zh_CN": return "闪卡数据还在迁移，暂时改不了，稍后再试";
            case "zh_CHT": return "閃卡資料還在遷移，暫時改不了，稍後再試";
            case "ja_JP": return "フラッシュカードのデータは移行中です。少し待ってからやり直してください";
            case "en_US":
            default: return "Flashcard data is still migrating. Please try again later";
        }
    }
    // 每日新卡额度用完时，渐进阅读卡的首评被内核挡掉（这张卡当天留作新卡是内核自己的规矩）
    public get 今日闪卡名额用完() {
        switch (this.lang) {
            case "zh_CN": return "今天的闪卡名额用完了，这张卡先留作新卡；可以去排期预设把每日新卡额度调大";
            case "zh_CHT": return "今天的閃卡名額用完了，這張卡先留作新卡；可以去排期預設把每日新卡額度調大";
            case "ja_JP": return "本日のフラッシュカードの枠を使い切りました。このカードは新規のまま残ります。スケジュールプリセットで 1 日の新規カード上限を引き上げられます";
            case "en_US":
            default: return "Today's flashcard quota is used up. This card stays new for now; you can raise the daily new-card limit in the schedule preset";
        }
    }
    // 新复习界面里按「复习界面内推迟」时读不到范围（插件刚重载、还没翻卡）：不推迟，提示这一句
    public get 先翻一张卡再试() {
        switch (this.lang) {
            case "zh_CN": return "先翻一张卡再试";
            case "zh_CHT": return "先翻一張卡再試";
            case "ja_JP": return "先に 1 枚カードをめくってからやり直してください";
            case "en_US":
            default: return "Show the next card first, then try again";
        }
    }
    // 渐进建阅读卡时，卡源没恢复成功：这张不建、提示一次，下一轮巡查再建
    public get 阅读卡闪卡数据没恢复成功() {
        switch (this.lang) {
            case "zh_CN": return "阅读卡的闪卡数据没恢复成功，这次没建，稍后会再试";
            case "zh_CHT": return "閱讀卡的閃卡資料沒恢復成功，這次沒建，稍後會再試";
            case "ja_JP": return "リーディングカードのフラッシュカードデータを復元できませんでした。今回は作成せず、後でもう一度試します";
            case "en_US":
            default: return "Couldn't restore the flashcard data for this reading card. It won't be created this time; will retry later";
        }
    }
    // 新复习界面的卡面里开着内嵌编辑器时按 ⌥F9 撤卡、⌘⇧9 删块：跳不过当前卡，就不撤卡、不删块，提示这一句。
    // 「继续复习」是思源自己的钮（languages.continueReview1），点它退出编辑
    public get 先点继续复习退出编辑再删() {
        switch (this.lang) {
            case "zh_CN": return "先点「继续复习」退出编辑，再删这张卡";
            case "zh_CHT": return "先點「繼續複習」退出編輯，再刪這張卡";
            case "ja_JP": return "先に「復習を続ける」で編集を終えてから削除してください";
            case "en_US":
            default: return "Click \"Continue Review\" to leave editing first, then delete this card";
        }
    }
    // issue #82：标题栏复习钮的设置项文案（按钮 tooltip 复用「复习此文档及子文档」）
    public get 文档标题栏显示闪卡复习按钮() {
        switch (this.lang) {
            case "zh_CN": return "文档标题栏显示闪卡复习按钮";
            case "zh_CHT": return "文檔標題欄顯示閃卡複習按鈕";
            case "es_ES": return "Botón de repaso de tarjetas en la barra de título del documento";
            case "fr_FR": return "Bouton de révision des cartes dans la barre de titre du document";
            case "ja_JP": return "ドキュメントタイトルバーにフラッシュカード復習ボタンを表示";
            case "en_US":
            default: return "Show flashcard review button on document title bar";
        }
    }
    // issue #84：闪卡编号设置项文案（块左上角圆圈序号 + 标题栏闪卡块总数，一开关两处）
    public get 显示闪卡编号() {
        switch (this.lang) {
            case "zh_CN": return "显示闪卡编号";
            case "zh_CHT": return "顯示閃卡編號";
            case "es_ES": return "Mostrar numeración de tarjetas";
            case "fr_FR": return "Afficher la numérotation des cartes";
            case "ja_JP": return "フラッシュカード番号を表示";
            case "en_US":
            default: return "Show flashcard numbers";
        }
    }
    // issue #84：标题栏总数 tooltip（内核口径：含子文档、按张计数，与官方复习界面同款）
    public 本文档闪卡共n张(n: number) {
        switch (this.lang) {
            case "zh_CN": return `本文档闪卡共 ${n} 张（含子文档，与复习界面同口径）`;
            case "zh_CHT": return `此文檔閃卡共 ${n} 張（含子文檔，與複習界面同口徑）`;
            case "es_ES": return `${n} tarjeta(s) de repaso en este documento (subdocumentos incluidos, mismo criterio que la interfaz de repaso)`;
            case "fr_FR": return `${n} carte(s) dans ce document (sous-documents inclus, même comptage que l'interface de révision)`;
            case "ja_JP": return `このドキュメントのフラッシュカード：全 ${n} 枚（子ドキュメントを含む、復習画面と同じ集計）`;
            case "en_US":
            default: return `${n} flashcard${n === 1 ? "" : "s"} in this doc (subdocs included, same count as the review UI)`;
        }
    }
    // confgather2 期3（2026-09-17 bear 拍板收折叠）：低频配置折叠区标题三键
    // A5+A6 反链域「静态反链与失效引用清理」维护工具合集折叠（命名对齐「数据库反链与引用修复」先例）
    public get 静态反链与失效引用清理() {
        switch (this.lang) {
            case "zh_CN": return "静态反链与失效引用清理";
            case "zh_CHT": return "靜態反向連結與失效引用清理";
            case "es_ES": return "Enlaces estáticos y limpiador de referencias";
            case "fr_FR": return "Liens statiques et nettoyage des références";
            case "ja_JP": return "静的リンクと壊れた参照のクリーンアップ";
            case "en_US":
            default: return "Static links & broken-ref cleaner";
        }
    }
    // A7 闪卡域「闪卡优先级」卡内折叠（位置/自动加优先级/藏滑块/藏暂停钮/扫描间隔五细节行）
    public get 优先级细节() {
        switch (this.lang) {
            case "zh_CN": return "优先级细节";
            case "zh_CHT": return "優先級細節";
            case "es_ES": return "Detalles de prioridad";
            case "fr_FR": return "Détails de priorité";
            case "ja_JP": return "優先度の詳細";
            case "en_US":
            default: return "Priority details";
        }
    }
    // A8 杂项主卡低频命令键帽折叠（删块制卡/制表/模糊/剪贴板跳转/flag×2/收集未完成任务+已收纳命令两行）
    public get 更多命令() {
        switch (this.lang) {
            case "zh_CN": return "更多命令";
            case "zh_CHT": return "更多命令";
            case "es_ES": return "Más comandos";
            case "fr_FR": return "Plus de commandes";
            case "ja_JP": return "その他のコマンド";
            case "en_US":
            default: return "More commands";
        }
    }
    // confgather2 期4 顺手工程项（映射表拍板随期带做）：存量硬编码中文补 i18n 两处
    //（块编辑器卡标题复用既有键 :1971）：引用修复工具卡标题 / 可视化域结构连线行
    public get 引用修复工具() {
        switch (this.lang) {
            case "zh_CN": return "引用修复工具";
            case "zh_CHT": return "引用修復工具";
            case "es_ES": return "Herramienta de reparación de referencias";
            case "fr_FR": return "Outil de réparation des références";
            case "ja_JP": return "参照修復ツール";
            case "en_US":
            default: return "Reference repair tool";
        }
    }
    public get 隐藏结构连线() {
        switch (this.lang) {
            case "zh_CN": return "隐藏结构连线（仅显示引用形成的连线）";
            case "zh_CHT": return "隱藏結構連線（僅顯示引用形成的連線）";
            case "es_ES": return "Ocultar conexiones estructurales (mostrar solo las creadas por referencias)";
            case "fr_FR": return "Masquer les liens structurels (afficher uniquement ceux créés par les références)";
            case "ja_JP": return "構造リンクを非表示（参照によるリンクのみ表示）";
            case "en_US":
            default: return "Hide structural links (show only reference links)";
        }
    }
    // □4（vipdoctree 2026-09-13）：失效引用/锚点链接检查清理（检测语义对齐官方
    // ListInvalidBlockRefs，插件增量=范围化+批量动作；文案键全链查重零撞）
    public get 失效引用清理() {
        switch (this.lang) {
            case "zh_CN": return "失效引用清理";
            case "zh_CHT": return "失效引用清理";
            case "es_ES": return "Limpiar referencias rotas";
            case "fr_FR": return "Nettoyage des références rompues";
            case "ja_JP": return "壊れた参照のクリーンアップ";
            case "en_US":
            default: return "Broken reference cleaner";
        }
    }
    public 失效引用清理说明() {
        switch (this.lang) {
            case "zh_CN": return "检查文档（可含子文档）中的失效块引用与锚点链接，勾选后批量转成文本或删除";
            case "zh_CHT": return "檢查文檔（可含子文檔）中的失效塊引用與錨點連結，勾選後批次轉成文字或刪除";
            case "es_ES": return "Busca referencias de bloque y enlaces de anclaje rotos en el documento (incl. subdocumentos) y permite convertirlos en texto o eliminarlos";
            case "fr_FR": return "Recherche les références de blocs et liens d'ancre rompus dans le document (sous-documents inclus), puis les convertit en texte ou les supprime en lot";
            case "ja_JP": return "ドキュメント（サブドキュメント含む）内の壊れたブロック参照とアンカーリンクを検査し、テキスト化または一括削除できます";
            case "en_US":
            default: return "Finds broken block references and anchor links in a doc (subdocs included), then converts them to text or removes them in batch";
        }
    }
    public get 检查失效引用() {
        switch (this.lang) {
            case "zh_CN": return "检查失效引用";
            case "zh_CHT": return "檢查失效引用";
            case "es_ES": return "Buscar referencias rotas";
            case "fr_FR": return "Rechercher les références rompues";
            case "ja_JP": return "壊れた参照を検査";
            case "en_US":
            default: return "Check broken references";
        }
    }
    public get 失效块引用() {
        switch (this.lang) {
            case "zh_CN": return "失效块引用";
            case "zh_CHT": return "失效塊引用";
            case "es_ES": return "Referencias rotas";
            case "fr_FR": return "Références rompues";
            case "ja_JP": return "壊れた参照";
            case "en_US":
            default: return "Broken refs";
        }
    }
    public get 失效锚点链接() {
        switch (this.lang) {
            case "zh_CN": return "失效锚点链接";
            case "zh_CHT": return "失效錨點連結";
            case "es_ES": return "Enlaces de anclaje rotos";
            case "fr_FR": return "Liens d'ancre rompus";
            case "ja_JP": return "壊れたアンカーリンク";
            case "en_US":
            default: return "Broken anchors";
        }
    }
    public get 未发现失效引用或锚点链接() {
        switch (this.lang) {
            case "zh_CN": return "未发现失效引用或锚点链接";
            case "zh_CHT": return "未發現失效引用或錨點連結";
            case "es_ES": return "No se han encontrado referencias ni enlaces rotos";
            case "fr_FR": return "Aucune référence ni lien rompu trouvé";
            case "ja_JP": return "壊れた参照やアンカーリンクは見つかりませんでした";
            case "en_US":
            default: return "No broken references or anchor links found";
        }
    }
    public get 正在检查() {
        switch (this.lang) {
            case "zh_CN": return "正在检查…";
            case "zh_CHT": return "正在檢查…";
            case "es_ES": return "Buscando…";
            case "fr_FR": return "Recherche…";
            case "ja_JP": return "検査中…";
            case "en_US":
            default: return "Checking…";
        }
    }
    public get 转成文本() {
        switch (this.lang) {
            case "zh_CN": return "转成文本";
            case "zh_CHT": return "轉成文字";
            case "es_ES": return "Convertir en texto";
            case "fr_FR": return "Convertir en texte";
            case "ja_JP": return "テキスト化";
            case "en_US":
            default: return "To text";
        }
    }
    // 「删除」复用基类 text7.ts 同名键（值全语种一致，子类重定义=TS2416 风险）
    public get 反选() {
        switch (this.lang) {
            case "zh_CN": return "反选";
            case "zh_CHT": return "反選";
            case "es_ES": return "Invertir selección";
            case "fr_FR": return "Inverser la sélection";
            case "ja_JP": return "選択反転";
            case "en_US":
            default: return "Invert";
        }
    }
    public 处理完成(ok: number, fail: number) {
        const o = String(ok), f = String(fail);
        switch (this.lang) {
            case "zh_CN": return `处理完成：成功 ${o} 项${f === "0" ? "" : `，失败 ${f} 项`}`;
            case "zh_CHT": return `處理完成：成功 ${o} 項${f === "0" ? "" : `，失敗 ${f} 項`}`;
            case "es_ES": return `Hecho: ${o} correctos${f === "0" ? "" : `, ${f} fallidos`}`;
            case "fr_FR": return `Terminé : ${o} réussis${f === "0" ? "" : `, ${f} échoués`}`;
            case "ja_JP": return `完了：成功 ${o} 件${f === "0" ? "" : `、失敗 ${f} 件`}`;
            case "en_US":
            default: return `Done: ${o} succeeded${f === "0" ? "" : `, ${f} failed`}`;
        }
    }

    // ============ □8 知识地图（渐进）：视图层显示面 ============
    public 知识地图() {
        switch (this.lang) {
            case "zh_CN": return "知识地图";
            case "zh_CHT": return "知識地圖";
            case "es_ES": return "Mapa de conocimiento";
            case "fr_FR": return "Carte du savoir";
            case "ja_JP": return "知識マップ";
            case "en_US":
            default: return "Knowledge map";
        }
    }
    public 全景图() {
        switch (this.lang) {
            case "zh_CN": return "全景图";
            case "zh_CHT": return "全景圖";
            case "es_ES": return "Panorama";
            case "fr_FR": return "Panorama";
            case "ja_JP": return "パノラマ";
            case "en_US":
            default: return "Panorama";
        }
    }
    public 保存视图() {
        switch (this.lang) {
            case "zh_CN": return "保存视图";
            case "zh_CHT": return "保存視圖";
            case "es_ES": return "Guardar vista";
            case "fr_FR": return "Enregistrer la vue";
            case "ja_JP": return "ビューを保存";
            case "en_US":
            default: return "Save view";
        }
    }
    /** □9：视图攒多时的整理入口轻提示（≥6 张显示；pull 不 push，只指路不动作） */
    public 视图整理提示() {
        switch (this.lang) {
            case "zh_CN": return "视图较多，可让 AI 助手整理归并（map_tidy）";
            case "zh_CHT": return "視圖較多，可讓 AI 助手整理歸併（map_tidy）";
            case "es_ES": return "¿Muchas vistas? Pide a tu asistente de IA que las ordene (map_tidy)";
            case "fr_FR": return "Trop de vues ? Demandez à votre assistant IA de les trier (map_tidy)";
            case "ja_JP": return "ビューが多い場合は AI アシスタントに整理を任せられます（map_tidy）";
            case "en_US":
            default: return "Many views? Ask your AI assistant to tidy them (map_tidy)";
        }
    }
    public 返回全景() {
        switch (this.lang) {
            case "zh_CN": return "返回全景";
            case "zh_CHT": return "返回全景";
            case "es_ES": return "Volver al panorama";
            case "fr_FR": return "Retour au panorama";
            case "ja_JP": return "パノラマに戻る";
            case "en_US":
            default: return "Back to panorama";
        }
    }
    public 暂无地图数据() {
        switch (this.lang) {
            case "zh_CN": return "本书还没有知识地图。可用 AI 客户端经思源 MCP 调 book-map 工具建图（map_context 读素材 → map_save 存池子），再回到这里查看。";
            case "zh_CHT": return "本書還沒有知識地圖。可用 AI 客戶端經思源 MCP 調 book-map 工具建圖（map_context 讀素材 → map_save 存池子），再回到這裡查看。";
            case "es_ES": return "Aún no hay mapa. Pide a tu cliente IA que use la herramienta book-map vía MCP (map_context → map_save) y vuelve aquí.";
            case "fr_FR": return "Pas encore de carte. Demandez à votre client IA d'utiliser l'outil book-map via MCP (map_context → map_save), puis revenez ici.";
            case "ja_JP": return "まだ知識マップがありません。AI クライアントから SiYuan MCP の book-map ツールで作成し（map_context → map_save）、ここに戻ってください。";
            case "en_US":
            default: return "No map yet. Ask your AI client to build one via the SiYuan MCP book-map tool (map_context → map_save), then come back here.";
        }
    }
    public 地图加载失败() {
        switch (this.lang) {
            case "zh_CN": return "知识地图加载失败";
            case "zh_CHT": return "知識地圖載入失敗";
            case "es_ES": return "Error al cargar el mapa";
            case "fr_FR": return "Échec du chargement de la carte";
            case "ja_JP": return "マップの読み込みに失敗しました";
            case "en_US":
            default: return "Failed to load knowledge map";
        }
    }
    // ============ progtree □3 写作结构投影（渐进）：显示面 ============
    /** 写作书无槽（书下无结构文档）的空态引导 */
    public 暂无结构数据() {
        switch (this.lang) {
            case "zh_CN": return "本书还没有结构。先在书下建子文档（即槽）并收集素材，或让 AI 客户端经思源 MCP 跑 structure_plan / structure_apply 搭骨架，再回到这里查看。";
            case "zh_CHT": return "本書還沒有結構。先在書下建子文件（即槽）並收集素材，或讓 AI 客戶端經思源 MCP 跑 structure_plan / structure_apply 搭骨架，再回到這裡查看。";
            case "es_ES": return "Aún no hay estructura. Crea subdocumentos (slots) y reúne material, o pide a tu cliente IA que use structure_plan / structure_apply vía MCP.";
            case "fr_FR": return "Pas encore de structure. Créez des sous-documents (slots) et rassemblez du matériau, ou demandez à votre client IA d'utiliser structure_plan / structure_apply via MCP.";
            case "ja_JP": return "まだ構造がありません。サブドキュメント（スロット）を作って素材を集めるか、AI クライアントから MCP で structure_plan / structure_apply を実行してください。";
            case "en_US":
            default: return "No structure yet. Create sub-documents (slots) and gather materials, or ask your AI client to run structure_plan / structure_apply via the SiYuan MCP.";
        }
    }
    /** 结构树根节点汇总：N 槽 · M 素材 · K 待补（pool>0 追加「箱 P」段，调用方拼） */
    public 结构汇总(slots: number, materials: number, gaps: number, pool: number) {
        const base = pool > 0
            ? `${slots} 槽 · ${materials} 素材 · ${gaps} 待补 · 箱 ${pool}`
            : `${slots} 槽 · ${materials} 素材 · ${gaps} 待补`;
        switch (this.lang) {
            case "zh_CHT": return base.replace("待补", "待補");
            case "es_ES": return `${slots} slots · ${materials} materiales · ${gaps} por llenar${pool > 0 ? ` · bandeja ${pool}` : ""}`;
            case "fr_FR": return `${slots} slots · ${materials} matériaux · ${gaps} à remplir${pool > 0 ? ` · bac ${pool}` : ""}`;
            case "ja_JP": return `${slots} スロット · ${materials} 素材 · ${gaps} 未充足${pool > 0 ? ` · tray ${pool}` : ""}`;
            case "zh_CN":
            case "en_US":
            default: return base;
        }
    }
    /** 空槽（缺口）节点的行内字标 */
    public 结构缺口标记() {
        switch (this.lang) {
            case "zh_CN": return "待补";
            case "zh_CHT": return "待補";
            case "es_ES": return "Por llenar";
            case "fr_FR": return "À remplir";
            case "ja_JP": return "未充足";
            case "en_US":
            default: return "To fill";
        }
    }
    /** 已定稿槽（PROG_DONE_KEY）的行内字标 */
    public 结构定稿标记() {
        switch (this.lang) {
            case "zh_CN": return "定稿";
            case "zh_CHT": return "定稿";
            case "es_ES": return "Hecho";
            case "fr_FR": return "Finalisé";
            case "ja_JP": return "完成";
            case "en_US":
            default: return "Done";
        }
    }
    /** 槽卡素材计数前缀（「3 素材」） */
    public 结构素材标签() {
        switch (this.lang) {
            case "zh_CN": return "素材";
            case "zh_CHT": return "素材";
            case "es_ES": return "mat.";
            case "fr_FR": return "mat.";
            case "ja_JP": return "素材";
            case "en_US":
            default: return "mat.";
        }
    }
    /** 槽卡子槽计数前缀（「2 槽」） */
    public 结构子槽标签() {
        switch (this.lang) {
            case "zh_CN": return "槽";
            case "zh_CHT": return "槽";
            case "es_ES": return "sub.";
            case "fr_FR": return "sous-";
            case "ja_JP": return "下位";
            case "en_US":
            default: return "sub";
        }
    }
    /** 写作书投影 Dialog 标题（写作书打开「知识地图」入口时的标题形态） */
    public 结构树() {
        switch (this.lang) {
            case "zh_CN": return "结构树";
            case "zh_CHT": return "結構樹";
            case "es_ES": return "Árbol de estructura";
            case "fr_FR": return "Arborescence";
            case "ja_JP": return "構造ツリー";
            case "en_US":
            default: return "Structure tree";
        }
    }
    public 视图已保存() {
        switch (this.lang) {
            case "zh_CN": return "视图已保存";
            case "zh_CHT": return "視圖已保存";
            case "es_ES": return "Vista guardada";
            case "fr_FR": return "Vue enregistrée";
            case "ja_JP": return "ビューを保存しました";
            case "en_US":
            default: return "View saved";
        }
    }
    public 视图保存失败() {
        switch (this.lang) {
            case "zh_CN": return "视图保存失败（地图文档不可写或内容被并发修改）";
            case "zh_CHT": return "視圖保存失敗（地圖文檔不可寫或內容被並發修改）";
            case "es_ES": return "No se pudo guardar la vista (documento no escribible o modificado en concurrente)";
            case "fr_FR": return "Échec de l'enregistrement (document non inscriptible ou modifié en concurrence)";
            case "ja_JP": return "ビューの保存に失敗しました（ドキュメントが書き込み不可または並行変更）";
            case "en_US":
            default: return "Failed to save view (map doc unwritable or concurrently modified)";
        }
    }
    public 视图名称占位() {
        switch (this.lang) {
            case "zh_CN": return "视图名称";
            case "zh_CHT": return "視圖名稱";
            case "es_ES": return "Nombre de la vista";
            case "fr_FR": return "Nom de la vue";
            case "ja_JP": return "ビュー名";
            case "en_US":
            default: return "View name";
        }
    }
    public 已导出地图图片() {
        switch (this.lang) {
            case "zh_CN": return "地图图片已导出（可用于图片遮挡自测）";
            case "zh_CHT": return "地圖圖片已導出（可用於圖片遮擋自測）";
            case "es_ES": return "Imagen exportada (úsala para autoevaluación con oclusión)";
            case "fr_FR": return "Image exportée (utilisable pour l'auto-évaluation masquée)";
            case "ja_JP": return "マップ画像を書き出しました（画像隠蔽セルフテストに利用可）";
            case "en_US":
            default: return "Map image exported (use it for image-occlusion self-testing)";
        }
    }
    public 正在导出图片() {
        switch (this.lang) {
            case "zh_CN": return "正在导出图片…";
            case "zh_CHT": return "正在導出圖片…";
            case "es_ES": return "Exportando imagen…";
            case "fr_FR": return "Export de l'image…";
            case "ja_JP": return "画像を書き出しています…";
            case "en_US":
            default: return "Exporting image…";
        }
    }
    /** 节点类型五枚举显示名（数据层英文键→显示面，bookMapCore MapNodeType） */
    public 地图节点类型(t: string) {
        const table: Record<string, [string, string, string, string, string, string]> = {
            person: ["人物", "人物", "Character", "Personnage", "キャラクター", "Character"],
            concept: ["概念", "概念", "Concepto", "Concept", "概念", "Concept"],
            event: ["事件", "事件", "Evento", "Événement", "出来事", "Event"],
            place: ["地点", "地點", "Lugar", "Lieu", "場所", "Place"],
            theme: ["主题", "主題", "Tema", "Thème", "テーマ", "Theme"],
        };
        const row = table[t] ?? table.theme;
        const idx = ["zh_CN", "zh_CHT", "es_ES", "fr_FR", "ja_JP"].indexOf(this.lang);
        return idx >= 0 ? row[idx] : row[5];
    }
    /** 簇节点标签：「人物 · 23」 */
    public 地图簇标签(t: string, n: number) {
        return `${this.地图节点类型(t)} · ${n}`;
    }
    /** 导出 PNG 失败（html2canvas 异常；复评 P2：占位键换专键） */
    public 导出图片失败() {
        switch (this.lang) {
            case "zh_CN": return "导出图片失败";
            case "zh_CHT": return "導出圖片失敗";
            case "es_ES": return "Error al exportar la imagen";
            case "fr_FR": return "Échec de l'export de l'image";
            case "ja_JP": return "画像の書き出しに失敗しました";
            case "en_US":
            default: return "Failed to export image";
        }
    }
    /** 双击节点但无证据锚可跳 */
    public 无证据锚提示() {
        switch (this.lang) {
            case "zh_CN": return "该节点没有挂在片上的证据锚，无法跳原文";
            case "zh_CHT": return "該節點沒有掛在片上的證據錨，無法跳原文";
            case "es_ES": return "Este nodo no tiene anclajes en fragmentos para saltar";
            case "fr_FR": return "Ce nœud n'a pas d'ancrages de fragment pour sauter";
            case "ja_JP": return "このノードにはフラグメントの証拠アンカーがなく、原文へ跳べません";
            case "en_US":
            default: return "This node has no piece anchors to jump to";
        }
    }
    // ---- 知识库面板（knowledgebox 原型期 2026-09-14）----
    // □9（2026-09-15）：设置左导航独立域标签（功能卡+通道卡收敛一处的落位）
    public get 知识库() {
        switch (this.lang) {
            case "zh_CN": return "知识库";
            case "zh_CHT": return "知識庫";
            case "es_ES": return "Base de conocimiento";
            case "fr_FR": return "Base de connaissances";
            case "ja_JP": return "ナレッジベース";
            case "en_US":
            default: return "Knowledge base";
        }
    }
    // □10（2026-09-15 bear 点名）：通道卡前置入口与控制台直达链接文案——注册/建 Key/看库
    // 全链跳转便利（放宽 □3「不做注册引导」口径：链接给足，注册与充值仍用户自理）
    public get 注册账户() {
        switch (this.lang) {
            case "zh_CN": return "注册账户";
            case "zh_CHT": return "註冊帳戶";
            case "es_ES": return "Crear una cuenta";
            case "fr_FR": return "Créer un compte";
            case "ja_JP": return "アカウント登録";
            case "en_US":
            default: return "Create an account";
        }
    }
    public get 创建APIKey() {
        switch (this.lang) {
            case "zh_CN": return "创建 API Key";
            case "zh_CHT": return "建立 API 金鑰";
            case "es_ES": return "Crear una clave API";
            case "fr_FR": return "Créer une clé API";
            case "ja_JP": return "APIキーを作成";
            case "en_US":
            default: return "Create an API key";
        }
    }
    public get 已同步内容查看说明() {
        switch (this.lang) {
            case "zh_CN": return "已同步的库与文件可在平台侧查看：";
            case "zh_CHT": return "已同步的庫與文件可在平台側查看：";
            case "es_ES": return "Las bibliotecas y archivos sincronizados se pueden ver en la plataforma: ";
            case "fr_FR": return "Les bibliothèques et fichiers synchronisés sont consultables sur la plateforme : ";
            case "ja_JP": return "同期済みのライブラリとファイルはプラットフォーム側で確認できます：";
            case "en_US":
            default: return "Synced libraries and files are viewable on the platform: ";
        }
    }
    public get 打开知识库控制台() {
        switch (this.lang) {
            case "zh_CN": return "打开知识库控制台";
            case "zh_CHT": return "開啟知識庫控制台";
            case "es_ES": return "Abrir la consola";
            case "fr_FR": return "Ouvrir la console";
            case "ja_JP": return "コンソールを開く";
            case "en_US":
            default: return "Open the console";
        }
    }
    public get 知识库同步() {
        switch (this.lang) {
            case "zh_CN": return "知识库同步";
            case "zh_CHT": return "知識庫同步";
            case "es_ES": return "Sincronizar base de conocimiento";
            case "fr_FR": return "Sync base de connaissances";
            case "ja_JP": return "ナレッジベース同期";
            case "en_US":
            default: return "Knowledge sync";
        }
    }
    public get 立即同步() {
        switch (this.lang) {
            case "zh_CN": return "立即同步";
            case "zh_CHT": return "立即同步";
            case "es_ES": return "Sincronizar";
            case "fr_FR": return "Synchroniser";
            case "ja_JP": return "今すぐ同期";
            case "en_US":
            default: return "Sync now";
        }
    }
    public get 检查变更() {
        switch (this.lang) {
            case "zh_CN": return "检查变更";
            case "zh_CHT": return "檢查變更";
            case "es_ES": return "Ver cambios";
            case "fr_FR": return "Vérifier changements";
            case "ja_JP": return "変更を確認";
            case "en_US":
            default: return "Check changes";
        }
    }
    public get 已同步() {
        switch (this.lang) {
            case "zh_CN": return "已同步";
            case "zh_CHT": return "已同步";
            case "es_ES": return "Sincronizado";
            case "fr_FR": return "Synchronisé";
            case "ja_JP": return "同期済み";
            case "en_US":
            default: return "Synced";
        }
    }
    public get 待同步() {
        switch (this.lang) {
            case "zh_CN": return "待同步";
            case "zh_CHT": return "待同步";
            case "es_ES": return "Pendiente";
            case "fr_FR": return "En attente";
            case "ja_JP": return "同期待ち";
            case "en_US":
            default: return "Pending";
        }
    }
    public get 未同步() {
        switch (this.lang) {
            case "zh_CN": return "未同步";
            case "zh_CHT": return "未同步";
            case "es_ES": return "No sincronizado";
            case "fr_FR": return "Non synchronisé";
            case "ja_JP": return "未同期";
            case "en_US":
            default: return "Not synced";
        }
    }
    public get 从知识库排除() {
        switch (this.lang) {
            case "zh_CN": return "从知识库排除";
            case "zh_CHT": return "從知識庫排除";
            case "es_ES": return "Excluir de la base";
            case "fr_FR": return "Exclure de la base";
            case "ja_JP": return "KBから除外";
            case "en_US":
            default: return "Exclude from knowledge base";
        }
    }
    public get 取消排除() {
        switch (this.lang) {
            case "zh_CN": return "取消排除";
            case "zh_CHT": return "取消排除";
            case "es_ES": return "Cancelar exclusión";
            case "fr_FR": return "Annuler l'exclusion";
            case "ja_JP": return "除外を解除";
            case "en_US":
            default: return "Undo exclusion";
        }
    }
    public get 已排除() {
        switch (this.lang) {
            case "zh_CN": return "已排除";
            case "zh_CHT": return "已排除";
            case "es_ES": return "Excluidos";
            case "fr_FR": return "Exclus";
            case "ja_JP": return "除外しました";
            case "en_US":
            default: return "Excluded";
        }
    }
    public get 已取消排除() {
        switch (this.lang) {
            case "zh_CN": return "已取消排除";
            case "zh_CHT": return "已取消排除";
            case "es_ES": return "Exclusión cancelada";
            case "fr_FR": return "Exclusion annulée";
            case "ja_JP": return "除外を解除しました";
            case "en_US":
            default: return "Exclusion undone";
        }
    }
    public get 在知识库内() {
        switch (this.lang) {
            case "zh_CN": return "在知识库内";
            case "zh_CHT": return "在知識庫內";
            case "es_ES": return "En la base";
            case "fr_FR": return "Dans la base";
            case "ja_JP": return "KB内";
            case "en_US":
            default: return "In knowledge base";
        }
    }
    public get 已从知识库排除() {
        switch (this.lang) {
            case "zh_CN": return "已从知识库排除";
            case "zh_CHT": return "已從知識庫排除";
            case "es_ES": return "Excluido de la base";
            case "fr_FR": return "Exclu de la base";
            case "ja_JP": return "KBから除外済み";
            case "en_US":
            default: return "Excluded from knowledge base";
        }
    }
    public get 已在同步范围内() {
        switch (this.lang) {
            case "zh_CN": return "已在同步范围内";
            case "zh_CHT": return "已在同步範圍內";
            case "es_ES": return "Ya en el ámbito de sincronización";
            case "fr_FR": return "Déjà dans la portée de sync.";
            case "ja_JP": return "既に同期範囲内";
            case "en_US":
            default: return "Already in a sync scope";
        }
    }
    /** 篇数后缀（N 篇）：拉丁语系带前导空格（"12 docs"），CJK 直接拼 */
    public get 篇() {
        switch (this.lang) {
            case "zh_CN": return "篇";
            case "zh_CHT": return "篇";
            case "es_ES": return " docs";
            case "fr_FR": return " docs";
            case "ja_JP": return "件";
            case "en_US":
            default: return " docs";
        }
    }
    /** 面板徽章「排 M」前缀词 */
    public get 排除() {
        switch (this.lang) {
            case "zh_CN": return "排";
            case "zh_CHT": return "排";
            case "es_ES": return "excl.";
            case "fr_FR": return "excl.";
            case "ja_JP": return "除外";
            case "en_US":
            default: return "excl.";
        }
    }
    /** 同步进行中写操作被门禁时的提示（review P0-1 配套） */
    public get 请稍后() {
        switch (this.lang) {
            case "zh_CN": return "正在同步，请稍后再试";
            case "zh_CHT": return "正在同步，請稍後再試";
            case "es_ES": return "Sincronizando, inténtalo más tarde";
            case "fr_FR": return "Synchronisation en cours, réessayez plus tard";
            case "ja_JP": return "同期中です。少し待ってからお試しください";
            case "en_US":
            default: return "Syncing, please try again later";
        }
    }
    public get 正在同步() {
        switch (this.lang) {
            case "zh_CN": return "同步中…";
            case "zh_CHT": return "同步中…";
            case "es_ES": return "Sincronizando…";
            case "fr_FR": return "Synchronisation…";
            case "ja_JP": return "同期中…";
            case "en_US":
            default: return "Syncing…";
        }
    }
    public get 同步完成() {
        switch (this.lang) {
            case "zh_CN": return "同步完成";
            case "zh_CHT": return "同步完成";
            case "es_ES": return "Completado";
            case "fr_FR": return "Terminé";
            case "ja_JP": return "同期完了";
            case "en_US":
            default: return "Done";
        }
    }
    public get 同步白名单为空() {
        switch (this.lang) {
            case "zh_CN": return "白名单为空\n在文档树右键「同步到知识库」加入文档";
            case "zh_CHT": return "白名單為空\n在文檔樹右鍵「同步到知識庫」加入文檔";
            case "es_ES": return "Lista vacía\nClic derecho en el árbol: «Sincronizar»";
            case "fr_FR": return "Liste vide\nClic droit dans l'arborescence : « Synchroniser »";
            case "ja_JP": return "リストは空\nドキュメントツリーの右クリック「同期」で追加";
            case "en_US":
            default: return "Empty list\nRight-click a doc in the tree: “Sync to knowledge”";
        }
    }
    public get 向知识库提问() {
        switch (this.lang) {
            case "zh_CN": return "向知识库提问";
            case "zh_CHT": return "向知識庫提問";
            case "es_ES": return "Preguntar a la base";
            case "fr_FR": return "Interroger la base";
            case "ja_JP": return "ナレッジベースに質問";
            case "en_US":
            default: return "Ask knowledge base";
        }
    }
    public get 问答提示() {
        switch (this.lang) {
            case "zh_CN": return "对已同步的知识库提问\n回答来自云端智能体";
            case "zh_CHT": return "對已同步的知識庫提問\n回答來自雲端智能體";
            case "es_ES": return "Pregunta a la base sincronizada\nRespuestas del agente en la nube";
            case "fr_FR": return "Posez des questions à la base\nRéponses de l'agent cloud";
            case "ja_JP": return "同期済みナレッジベースに質問\n回答はクラウドエージェントから";
            case "en_US":
            default: return "Ask the synced knowledge base\nAnswers from the cloud agent";
        }
    }
    public get 同步到知识库() {
        switch (this.lang) {
            case "zh_CN": return "同步到知识库";
            case "zh_CHT": return "同步到知識庫";
            case "es_ES": return "Sincronizar a la base";
            case "fr_FR": return "Synchroniser vers la base";
            case "ja_JP": return "ナレッジベースへ同期";
            case "en_US":
            default: return "Sync to knowledge base";
        }
    }
    public get 移出知识库同步() {
        switch (this.lang) {
            case "zh_CN": return "移出知识库同步";
            case "zh_CHT": return "移出知識庫同步";
            case "es_ES": return "Quitar de la sincronización";
            case "fr_FR": return "Retirer de la synchro";
            case "ja_JP": return "同期から除外";
            case "en_US":
            default: return "Remove from sync";
        }
    }
    public get 已加入() {
        switch (this.lang) {
            case "zh_CN": return "已加入同步白名单";
            case "zh_CHT": return "已加入同步白名單";
            case "es_ES": return "Añadido a la sincronización";
            case "fr_FR": return "Ajouté à la synchro";
            case "ja_JP": return "同期リストに追加しました";
            case "en_US":
            default: return "Added to sync list";
        }
    }
    public get 已在同步白名单() {
        switch (this.lang) {
            case "zh_CN": return "已在同步白名单";
            case "zh_CHT": return "已在同步白名單";
            case "es_ES": return "Ya en la lista de sync";
            case "fr_FR": return "Déjà dans la liste";
            case "ja_JP": return "既に同期リストにあります";
            case "en_US":
            default: return "Already in sync list";
        }
    }
    public get 已移出() {
        switch (this.lang) {
            case "zh_CN": return "已移出同步白名单";
            case "zh_CHT": return "已移出同步白名單";
            case "es_ES": return "Quitado de la sincronización";
            case "fr_FR": return "Retiré de la synchro";
            case "ja_JP": return "同期リストから除外しました";
            case "en_US":
            default: return "Removed from sync list";
        }
    }
    public get 知识库通道() {
        switch (this.lang) {
            case "zh_CN": return "知识库通道（智谱）";
            case "zh_CHT": return "知識庫通道（智譜）";
            case "es_ES": return "Canal de conocimientos (Zhipu)";
            case "fr_FR": return "Canal de connaissances (Zhipu)";
            case "ja_JP": return "ナレッジベース接続（智譜）";
            case "en_US":
            default: return "Knowledge channel (Zhipu)";
        }
    }
    public get 知识库通道说明() {
        switch (this.lang) {
            case "zh_CN": return "把同步白名单文档（含子文档）托管到智谱 BigModel 知识库：向量化、检索与问答都在平台侧完成，插件只做同步管道与问答入口";
            case "zh_CHT": return "把同步白名單文檔（含子文檔）託管到智譜 BigModel 知識庫：向量化、檢索與問答都在平台側完成，插件只做同步管道與問答入口";
            case "es_ES": return "Sincroniza los documentos de la lista al knowledge base de Zhipu BigModel: la vectorización, búsqueda y Q&A ocurren en la plataforma";
            case "fr_FR": return "Héberge les documents synchronisés sur le knowledge base Zhipu BigModel : vectorisation, recherche et Q&A côté plateforme";
            case "ja_JP": return "同期リストの文書を智譜 BigModel のナレッジベースに委託：ベクトル化・検索・Q&A はプラットフォーム側で実行";
            case "en_US":
            default: return "Host whitelisted docs (with children) on Zhipu BigModel: embedding, retrieval and Q&A run on the platform";
        }
    }
    public get APIKey() {
        switch (this.lang) {
            case "zh_CN": return "粘贴智谱 API Key";
            case "zh_CHT": return "粘貼智譜 API Key";
            case "es_ES": return "Pega aquí tu API Key";
            case "fr_FR": return "Collez votre API Key";
            case "ja_JP": return "智譜 API Key を貼り付け";
            case "en_US":
            default: return "Paste your Zhipu API Key";
        }
    }
    public get 库名可选提示() {
        switch (this.lang) {
            case "zh_CN": return "库名（可选，默认 siyuan-tomato；改名后会在平台侧另建一个库）";
            case "zh_CHT": return "庫名（可選，默認 siyuan-tomato；改名後會在平台側另建一個庫）";
            case "es_ES": return "Nombre de la base (opcional, siyuan-tomato por defecto)";
            case "fr_FR": return "Nom de la base (optionnel, siyuan-tomato par défaut)";
            case "ja_JP": return "ベース名（任意、デフォルト siyuan-tomato）";
            case "en_US":
            default: return "Base name (optional, defaults to siyuan-tomato)";
        }
    }
    public get 连通性测试() {
        switch (this.lang) {
            case "zh_CN": return "连通性测试";
            case "zh_CHT": return "連通性測試";
            case "es_ES": return "Probar conexión";
            case "fr_FR": return "Tester la connexion";
            case "ja_JP": return "接続テスト";
            case "en_US":
            default: return "Test connection";
        }
    }
    public get 测试中() {
        switch (this.lang) {
            case "zh_CN": return "测试中…";
            case "zh_CHT": return "測試中…";
            case "es_ES": return "Probando…";
            case "fr_FR": return "Test…";
            case "ja_JP": return "テスト中…";
            case "en_US":
            default: return "Testing…";
        }
    }
    public get 知识库费率说明() {
        switch (this.lang) {
            case "zh_CN": return "平台计费：存储 1GB 永久免费；向量化 0.5 元/百万 token（400 万字全量约 3 元一次性，之后增量每轮几分钱）；问答按所用模型计费";
            case "zh_CHT": return "平台計費：存儲 1GB 永久免費；向量化 0.5 元/百萬 token（400 萬字全量約 3 元一次性，之後增量每輪幾分錢）；問答按所用模型計費";
            case "es_ES": return "Tarifas: almacenamiento 1GB gratis; vectorización 0.5 CNY/millón de tokens; Q&A según el modelo";
            case "fr_FR": return "Tarifs : stockage 1Go gratuit ; vectorisation 0,5 CNY/million de tokens ; Q&A selon le modèle";
            case "ja_JP": return "料金：ストレージ 1GB 無料、ベクトル化 0.5 元/100万トークン、Q&A はモデル料金";
            case "en_US":
            default: return "Pricing: 1GB storage free forever; embedding 0.5 CNY per million tokens (4M chars ≈ one-time 3 CNY); Q&A billed per model";
        }
    }
    public get 查看平台计费规则() {
        switch (this.lang) {
            case "zh_CN": return "查看平台计费规则";
            case "zh_CHT": return "查看平台計費規則";
            case "es_ES": return "Ver tarifas de la plataforma";
            case "fr_FR": return "Voir les tarifs de la plateforme";
            case "ja_JP": return "プラットフォームの料金を見る";
            case "en_US":
            default: return "View platform pricing";
        }
    }
    public get 更新() {
        switch (this.lang) {
            case "zh_CN": return "更新";
            case "zh_CHT": return "更新";
            case "es_ES": return "actualizados";
            case "fr_FR": return "mis à jour";
            case "ja_JP": return "更新";
            case "en_US":
            default: return "updated";
        }
    }
    public get 跳过() {
        switch (this.lang) {
            case "zh_CN": return "跳过";
            case "zh_CHT": return "跳過";
            case "es_ES": return "omitidos";
            case "fr_FR": return "ignorés";
            case "ja_JP": return "スキップ";
            case "en_US":
            default: return "skipped";
        }
    }
    // ---- 文档树批处理三件套（□5 结构缺口）----
    public get 文档树批处理菜单() {
        switch (this.lang) {
            case "zh_CN": return "文档树右键：合并/导出/导入文件";
            case "zh_CHT": return "文檔樹右鍵：合併/匯出/匯入檔案";
            case "ja_JP": return "ドキュメントツリー右クリック：結合/エクスポート/インポート";
            case "en_US":
            default: return "Doc tree menu: merge / export / import files";
        }
    }
    public get 读取文件失败请检查路径() {
        switch (this.lang) {
            case "zh_CN": return "读取文件失败，请检查路径";
            case "zh_CHT": return "讀取檔案失敗，請檢查路徑";
            case "ja_JP": return "ファイルの読み取りに失敗しました。パスを確認してください";
            case "en_US":
            default: return "Failed to read file, please check the path";
        }
    }
    public get 文件内容为空() {
        switch (this.lang) {
            case "zh_CN": return "文件内容为空";
            case "zh_CHT": return "檔案內容為空";
            case "ja_JP": return "ファイルが空です";
            case "en_US":
            default: return "File is empty";
        }
    }
    public get 失败() {
        switch (this.lang) {
            case "zh_CN": return "失败";
            case "zh_CHT": return "失敗";
            case "es_ES": return "fallidos";
            case "fr_FR": return "échoués";
            case "ja_JP": return "失敗";
            case "en_US":
            default: return "failed";
        }
    }
    public get 知识库通道未配置() {
        switch (this.lang) {
            case "zh_CN": return "知识库通道未配置：番茄设置 → AI 助手 → 知识库通道，填写智谱 API Key";
            case "zh_CHT": return "知識庫通道未配置：番茄設置 → AI 助手 → 知識庫通道，填寫智譜 API Key";
            case "es_ES": return "Canal sin configurar: Ajustes → Asistente IA → canal de conocimientos, API Key";
            case "fr_FR": return "Canal non configuré : Réglages → Assistant IA → canal de connaissances, API Key";
            case "ja_JP": return "チャネル未設定：設定→AIアシスタント→ナレッジベース接続、API Key を入力";
            case "en_US":
            default: return "Channel not configured: Settings → AI Assistant → Knowledge channel, fill the API Key";
        }
    }
    public get 移除() {
        switch (this.lang) {
            case "zh_CN": return "移除";
            case "zh_CHT": return "移除";
            case "es_ES": return "Quitar";
            case "fr_FR": return "Retirer";
            case "ja_JP": return "除外";
            case "en_US":
            default: return "Remove";
        }
    }
    public get 自动同步间隔分钟() {
        switch (this.lang) {
            case "zh_CN": return "分钟自动同步一次（0 = 关）";
            case "zh_CHT": return "分鐘自動同步一次（0 = 關）";
            case "es_ES": return "min: auto-sync (0 = off)";
            case "fr_FR": return "min : auto-sync (0 = off)";
            case "ja_JP": return "分ごとに自動同期（0 = オフ）";
            case "en_US":
            default: return "min per auto-sync (0 = off)";
        }
    }
    /** 前缀文档树跟随列表空态：当前文档无同标签/同前缀文档 */
    public get 暂无相关文档() {
        switch (this.lang) {
            case "zh_CN": return "暂无相关文档";
            case "zh_CHT": return "暫無相關文件";
            case "es_ES": return "Sin documentos relacionados";
            case "fr_FR": return "Aucun document lié";
            case "ja_JP": return "関連ドキュメントなし";
            case "en_US":
            default: return "No related documents";
        }
    }
    /** Tags 悬浮窗标题（原硬编码英文 "Tags"） */
    public get 标签() {
        switch (this.lang) {
            case "zh_CN": return "标签";
            case "zh_CHT": return "標籤";
            case "es_ES": return "Etiquetas";
            case "fr_FR": return "Étiquettes";
            case "ja_JP": return "タグ";
            case "en_US":
            default: return "Tags";
        }
    }
    /** Tags 悬浮窗开关命令名/状态栏钮 tooltip（tagsdecouple □2：两通道同源 toggle） */
    public get 标签悬浮窗() {
        switch (this.lang) {
            case "zh_CN": return "标签悬浮窗";
            case "zh_CHT": return "標籤懸浮窗";
            case "es_ES": return "Ventana de etiquetas";
            case "fr_FR": return "Fenêtre d'étiquettes";
            case "ja_JP": return "タグフロートウィンドウ";
            case "en_US":
            default: return "Tags float window";
        }
    }
    /** Tags 窗空选态提示第一行 */
    public get 点击标签查看这组文档() {
        switch (this.lang) {
            case "zh_CN": return "点击标签查看这组文档";
            case "zh_CHT": return "點擊標籤查看這組文件";
            case "es_ES": return "Haz clic en una etiqueta para ver sus documentos";
            case "fr_FR": return "Cliquez sur une étiquette pour voir ses documents";
            case "ja_JP": return "タグをクリックしてドキュメントを表示";
            case "en_US":
            default: return "Click a tag to view its documents";
        }
    }
    /** Tags 窗空选态提示第二行：{k}=平台修饰键（⌘/Ctrl，adaptHotkey 换算后注入）；多选=交集筛选（同时含所选标签，prefixui □5） */
    public get 按住此键点击标签可多选() {
        switch (this.lang) {
            case "zh_CN": return "按住 {k} 点标签可筛选（同时含所选标签）";
            case "zh_CHT": return "按住 {k} 點標籤可篩選（同時含所選標籤）";
            case "es_ES": return "Mantén {k} y haz clic para filtrar por etiquetas";
            case "fr_FR": return "Maintenez {k} et cliquez pour filtrer par étiquettes";
            case "ja_JP": return "{k} を押しながらタグをクリックで絞り込み";
            case "en_US":
            default: return "Hold {k} and click tags to filter";
        }
    }
    /** Tags 窗空交集态提示：多选筛选下无同时含全部所选标签的文档（prefixui □5） */
    public get 没有同时含这些标签的文档() {
        switch (this.lang) {
            case "zh_CN": return "没有同时含这些标签的文档";
            case "zh_CHT": return "沒有同時含這些標籤的文件";
            case "es_ES": return "Ningún documento tiene todas estas etiquetas";
            case "fr_FR": return "Aucun document ne contient toutes ces étiquettes";
            case "ja_JP": return "これらのタグをすべて含むドキュメントはありません";
            case "en_US":
            default: return "No documents match all selected tags";
        }
    }
    /** Tags 窗组区头部清除钮（prefixui □6：清空选择回提示态的唯一入口，取代再点已选中项取消） */
    public get 清除选择() {
        switch (this.lang) {
            case "zh_CN": return "清除选择";
            case "zh_CHT": return "清除選擇";
            case "es_ES": return "Borrar selección";
            case "fr_FR": return "Effacer la sélection";
            case "ja_JP": return "選択を解除";
            case "en_US":
            default: return "Clear selection";
        }
    }
    /** Tags 窗组区列表开关钮：关闭态 title（点击后显示组区，tagsdecouple □3） */
    public get 显示文档列表() {
        switch (this.lang) {
            case "zh_CN": return "显示文档列表";
            case "zh_CHT": return "顯示文件列表";
            case "es_ES": return "Mostrar lista de documentos";
            case "fr_FR": return "Afficher la liste des documents";
            case "ja_JP": return "ドキュメント一覧を表示";
            case "en_US":
            default: return "Show document list";
        }
    }
    /** Tags 窗组区列表开关钮：开启态 title（点击后隐藏组区，窗只剩标签云，tagsdecouple □3） */
    public get 隐藏文档列表() {
        switch (this.lang) {
            case "zh_CN": return "隐藏文档列表";
            case "zh_CHT": return "隱藏文件列表";
            case "es_ES": return "Ocultar lista de documentos";
            case "fr_FR": return "Masquer la liste des documents";
            case "ja_JP": return "ドキュメント一覧を隠す";
            case "en_US":
            default: return "Hide document list";
        }
    }

    // ---- □4 悬浮反链（bkfloat 2026-09-17）：设置行/命令/状态栏钮文案（zh+en 一等，其余落英文兜底） ----
    public get 悬浮反链() {
        switch (this.lang) {
            case "zh_CN": return "悬浮反链";
            case "zh_CHT": return "懸浮反鏈";
            case "en_US":
            default: return "Floating backlinks";
        }
    }
    public get 悬浮反链说明() {
        switch (this.lang) {
            case "zh_CN": return "桌面端以悬浮球+悬浮面板取代底部面板与入口条；关闭后恢复底部形态。";
            case "zh_CHT": return "桌面端以懸浮球+懸浮面板取代底部面板與入口條；關閉後恢復底部形態。";
            case "en_US":
            default: return "On desktop, replaces the bottom panel and entry bar with a floating ball + panel; turn off to restore the bottom layout.";
        }
    }
    /** 球驻留开关（09-18）：开=共存模式（面板展开球留驻、再点球收面板）；关=旧「面板开球藏」 */
    public get 面板展开时保留悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "面板展开时保留悬浮球";
            case "zh_CHT": return "面板展開時保留懸浮球";
            case "en_US":
            default: return "Keep the floating ball visible while the panel is open";
        }
    }
    public get 面板展开时保留悬浮球说明() {
        switch (this.lang) {
            case "zh_CN": return "开：面板展开时球仍显示，再点球收起面板；关：面板展开时隐藏球（旧行为）。要长期只留面板可用下方命令隐藏球，⌘⌥B 开合面板。";
            case "zh_CHT": return "開：面板展開時球仍顯示，再點球收起面板；關：面板展開時隱藏球（舊行為）。要長期只留面板可用下方命令隱藏球，⌘⌥B 開合面板。";
            case "en_US":
            default: return "On: the ball stays visible while the panel is open; click it again to collapse. Off: the ball hides while the panel is open (legacy). To keep only the panel, hide the ball with the command below and toggle the panel with ⌘⌥B.";
        }
    }
    public get 展开或收起悬浮反链() {
        switch (this.lang) {
            case "zh_CN": return "展开或收起悬浮反链";
            case "zh_CHT": return "展開或收起懸浮反鏈";
            case "en_US":
            default: return "Toggle floating backlinks panel";
        }
    }
    public get 显示悬浮反链球() {
        switch (this.lang) {
            case "zh_CN": return "显示悬浮反链球";
            case "zh_CHT": return "顯示懸浮反鏈球";
            case "en_US":
            default: return "Show floating backlink ball";
        }
    }
    public get 隐藏悬浮反链球() {
        switch (this.lang) {
            case "zh_CN": return "隐藏悬浮反链球";
            case "zh_CHT": return "隱藏懸浮反鏈球";
            case "en_US":
            default: return "Hide floating backlink ball";
        }
    }
    /** 球显隐命令名（confgather2 □2）：命令面板/键帽行/命令开关域 label */
    public get 显示或隐藏悬浮反链球() {
        switch (this.lang) {
            case "zh_CN": return "显示或隐藏悬浮反链球";
            case "zh_CHT": return "顯示或隱藏懸浮反鏈球";
            case "en_US":
            default: return "Show or hide floating backlink ball";
        }
    }

    // ---- graphfloat □3 悬浮图（2026-09-19）：设置行/命令/球 tooltip 文案（zh+en 一等，其余落英文兜底） ----
    public get 悬浮图() {
        switch (this.lang) {
            case "zh_CN": return "悬浮图";
            case "zh_CHT": return "懸浮圖";
            case "en_US":
            default: return "Floating graph";
        }
    }
    public get 悬浮图说明() {
        switch (this.lang) {
            case "zh_CN": return "悬浮球随点随看当前文档的块关系图，⌘⌥⇧E 唤起或收起；左侧 dock 面板不受影响。";
            case "zh_CHT": return "懸浮球隨點隨看當前文檔的塊關係圖，⌘⌥⇧E 喚起或收起；左側 dock 面板不受影響。";
            case "en_US":
            default: return "A floating ball to peek the block graph of the current document; toggle with ⌘⌥⇧E. The dock panel is unaffected.";
        }
    }
    public get 展开或收起悬浮图() {
        switch (this.lang) {
            case "zh_CN": return "展开或收起悬浮图";
            case "zh_CHT": return "展開或收起懸浮圖";
            case "en_US":
            default: return "Toggle floating graph panel";
        }
    }
    public get 显示或隐藏悬浮图球() {
        switch (this.lang) {
            case "zh_CN": return "显示或隐藏悬浮图球";
            case "zh_CHT": return "顯示或隱藏懸浮圖球";
            case "en_US":
            default: return "Show or hide floating graph ball";
        }
    }
    // ---- gfloatnav（2026-09-19）：图内导航收面板开关（悬浮图当大纲用闭环） ----
    public get 跳转后收起悬浮图() {
        switch (this.lang) {
            case "zh_CN": return "跳转后收起悬浮图";
            case "zh_CHT": return "跳轉後收起懸浮圖";
            case "en_US":
            default: return "Collapse graph after jumping";
        }
    }
    public get 跳转后收起悬浮图说明() {
        switch (this.lang) {
            case "zh_CN": return "双击节点、Alt+点击、右键跳转等定位到原文后自动收起面板，重开零加载。";
            case "zh_CHT": return "雙擊節點、Alt+點擊、右鍵跳轉等定位到原文後自動收起面板，重開零加載。";
            case "en_US":
            default: return "Auto-collapse the panel after double-click / Alt-click / context-menu jump to source. Reopening is instant.";
        }
    }
    // ---- gfloatnav 盘点补漏：前缀文档树 Dock 面板键帽行名（与 ⇧⌥G 选区命令区分） ----
    public get 打开前缀文档树面板() {
        switch (this.lang) {
            case "zh_CN": return "打开前缀文档树面板";
            case "zh_CHT": return "打開前綴文檔樹面板";
            case "en_US":
            default: return "Open prefix tree panel";
        }
    }

    // ---- navcompass（2026-10-11）：十字罗盘导航=第四悬浮球（设置域/罗盘 UI/四方向命令文案） ----
    public get 十字罗盘() {
        switch (this.lang) {
            case "zh_CN": return "十字罗盘";
            case "zh_CHT": return "十字羅盤";
            case "en_US":
            default: return "Nav compass";
        }
    }
    public get 十字罗盘说明() {
        switch (this.lang) {
            case "zh_CN": return "第四颗悬浮球：点球变身十字 D-pad，在文档树上方向导航（默认 ↑父文档 ↓第一个子文档 ←前一个兄弟 →后一个兄弟），边界方向键置灰不回绕；罗盘可整体拖动，点外部/Esc/点中心收起回球。";
            case "zh_CHT": return "第四顆懸浮球：點球變身十字 D-pad，在文檔樹上方向導航（默認 ↑父文檔 ↓第一個子文檔 ←前一個兄弟 →後一個兄弟），邊界方向鍵置灰不回繞；羅盤可整體拖動，點外部/Esc/點中心收起回球。";
            case "en_US":
            default: return "The 4th floating ball: tap to morph into a D-pad compass for tree navigation (default: ↑ parent, ↓ first child, ← prev sibling, → next sibling). Boundary keys are greyed out without wrapping; drag the whole compass; tap outside / Esc / tap center to collapse back to the ball.";
        }
    }
    public get 桌面端启用十字罗盘() {
        switch (this.lang) {
            case "zh_CN": return "桌面端启用十字罗盘";
            case "zh_CHT": return "桌面端啟用十字羅盤";
            case "en_US":
            default: return "Enable nav compass on desktop";
        }
    }
    public get 手机端启用十字罗盘() {
        switch (this.lang) {
            case "zh_CN": return "手机端启用十字罗盘";
            case "zh_CHT": return "手機端啟用十字羅盤";
            case "en_US":
            default: return "Enable nav compass on mobile";
        }
    }
    public get 方向流派() {
        switch (this.lang) {
            case "zh_CN": return "方向流派";
            case "zh_CHT": return "方向流派";
            case "en_US":
            default: return "Direction scheme";
        }
    }
    public get 树形流派() {
        switch (this.lang) {
            case "zh_CN": return "树形流派（↑父 ↓首子 ←前兄 →后兄）";
            case "zh_CHT": return "樹形流派（↑父 ↓首子 ←前兄 →後兄）";
            case "en_US":
            default: return "Tree scheme (↑ parent ↓ first child ← prev → next sibling)";
        }
    }
    public get 霸主流派() {
        switch (this.lang) {
            case "zh_CN": return "霸主流派（←→父子 ↑↓前后篇）";
            case "zh_CHT": return "霸主流派（←→父子 ↑↓前後篇）";
            case "en_US":
            default: return "Hierarchy scheme (←→ parent/child ↑↓ prev/next doc)";
        }
    }
    public get 展开或收起十字罗盘() {
        switch (this.lang) {
            case "zh_CN": return "展开或收起十字罗盘";
            case "zh_CHT": return "展開或收起十字羅盤";
            case "en_US":
            default: return "Toggle nav compass";
        }
    }
    public get 罗盘向上导航() {
        switch (this.lang) {
            case "zh_CN": return "十字罗盘 · 向上导航";
            case "zh_CHT": return "十字羅盤 · 向上導航";
            case "en_US":
            default: return "Nav compass · up";
        }
    }
    public get 罗盘向下导航() {
        switch (this.lang) {
            case "zh_CN": return "十字罗盘 · 向下导航";
            case "zh_CHT": return "十字羅盤 · 向下導航";
            case "en_US":
            default: return "Nav compass · down";
        }
    }
    public get 罗盘向左导航() {
        switch (this.lang) {
            case "zh_CN": return "十字罗盘 · 向左导航";
            case "zh_CHT": return "十字羅盤 · 向左導航";
            case "en_US":
            default: return "Nav compass · left";
        }
    }
    public get 罗盘向右导航() {
        switch (this.lang) {
            case "zh_CN": return "十字罗盘 · 向右导航";
            case "zh_CHT": return "十字羅盤 · 向右導航";
            case "en_US":
            default: return "Nav compass · right";
        }
    }
    public get 罗盘导航到父文档() {
        switch (this.lang) {
            case "zh_CN": return "父文档";
            case "zh_CHT": return "父文檔";
            case "en_US":
            default: return "Parent";
        }
    }
    public get 罗盘导航到首子文档() {
        switch (this.lang) {
            case "zh_CN": return "首子文档";
            case "zh_CHT": return "首子文檔";
            case "en_US":
            default: return "First child";
        }
    }
    public get 罗盘导航到前一篇() {
        switch (this.lang) {
            case "zh_CN": return "前一篇";
            case "zh_CHT": return "前一篇";
            case "en_US":
            default: return "Previous doc";
        }
    }
    public get 罗盘导航到后一篇() {
        switch (this.lang) {
            case "zh_CN": return "后一篇";
            case "zh_CHT": return "後一篇";
            case "en_US":
            default: return "Next doc";
        }
    }
    // ---- navflip（2026-10-11）：翻页模式=浏览历史回退/前进+最新处续读 ----
    public get 罗盘导航到上一个浏览() {
        switch (this.lang) {
            case "zh_CN": return "上一个浏览";
            case "zh_CHT": return "上一個瀏覽";
            case "en_US":
            default: return "Previously viewed";
        }
    }
    public get 罗盘导航到下一个浏览() {
        switch (this.lang) {
            case "zh_CN": return "下一个浏览";
            case "zh_CHT": return "下一個瀏覽";
            case "en_US":
            default: return "Next viewed";
        }
    }
    // ---- navflip-r2：进入子文件夹位置记忆（落到该文档下上次浏览的子文档） ----
    public get 罗盘导航到上次浏览() {
        switch (this.lang) {
            case "zh_CN": return "上次浏览";
            case "zh_CHT": return "上次瀏覽";
            case "en_US":
            default: return "Last viewed";
        }
    }
    public get 翻页模式() {
        switch (this.lang) {
            case "zh_CN": return "翻页模式";
            case "zh_CHT": return "翻頁模式";
            case "en_US":
            default: return "Flip mode";
        }
    }
    public get 翻页跟随文件夹序() {
        switch (this.lang) {
            case "zh_CN": return "文件夹顺序（前后篇）";
            case "zh_CHT": return "文件夾順序（前後篇）";
            case "en_US":
            default: return "Folder order (prev/next)";
        }
    }
    public get 翻页跟随浏览历史() {
        switch (this.lang) {
            case "zh_CN": return "浏览历史（回退翻看，最新处续读下一篇）";
            case "zh_CHT": return "瀏覽歷史（回退翻看，最新處續讀下一篇）";
            case "en_US":
            default: return "Browsing history (back; resume next at latest)";
        }
    }
    public get 罗盘加载中() {
        switch (this.lang) {
            case "zh_CN": return "加载中…";
            case "zh_CHT": return "載入中…";
            case "en_US":
            default: return "Loading…";
        }
    }
    public get 罗盘加载失败点击重试() {
        switch (this.lang) {
            case "zh_CN": return "加载失败，点击方向键重试";
            case "zh_CHT": return "載入失敗，點擊方向鍵重試";
            case "en_US":
            default: return "Failed to load; tap a direction key to retry";
        }
    }
    public get 罗盘当前文档() {
        switch (this.lang) {
            case "zh_CN": return "当前文档";
            case "zh_CHT": return "當前文檔";
            case "en_US":
            default: return "Current doc";
        }
    }
    public get 罗盘目标已失效() {
        switch (this.lang) {
            case "zh_CN": return "目标文档已不存在，已刷新罗盘";
            case "zh_CHT": return "目標文檔已不存在，已刷新羅盤";
            case "en_US":
            default: return "Target doc no longer exists; compass refreshed";
        }
    }
    public get 长按球打开十字罗盘设置() {
        switch (this.lang) {
            case "zh_CN": return "长按 0.5 秒打开十字罗盘设置";
            case "zh_CHT": return "長按 0.5 秒打開十字羅盤設置";
            case "en_US":
            default: return "Long-press 0.5s to open nav compass settings";
        }
    }
    public get 无方向可导航() {
        switch (this.lang) {
            case "zh_CN": return "无";
            case "zh_CHT": return "無";
            case "en_US":
            default: return "None";
        }
    }
    // 官方原生后退/前进角键（backForwardChannel）：title/aria 标签，快捷键后缀现读 keymap
    public get 罗盘后退() {
        switch (this.lang) {
            case "zh_CN": return "后退";
            case "zh_CHT": return "後退";
            case "en_US":
            default: return "Back";
        }
    }
    public get 罗盘前进() {
        switch (this.lang) {
            case "zh_CN": return "前进";
            case "zh_CHT": return "前進";
            case "en_US":
            default: return "Forward";
        }
    }
    // bfkeys 2026-11-10：两球总开关+罗盘内键开关+说明（官方浏览历史后退/前进）
    public get 后退前进悬浮球() {
        switch (this.lang) {
            case "zh_CN": return "后退/前进悬浮球";
            case "zh_CHT": return "後退/前進懸浮球";
            case "en_US":
            default: return "Back/Forward floating balls";
        }
    }
    public get 罗盘内显示后退前进键() {
        switch (this.lang) {
            case "zh_CN": return "罗盘内显示后退/前进键";
            case "zh_CHT": return "羅盤內顯示後退/前進鍵";
            case "en_US":
            default: return "Show back/forward keys in compass";
        }
    }
    public get 后退前进球说明() {
        switch (this.lang) {
            case "zh_CN": return "后退/前进=思源官方浏览历史（默认 ⌘[/⌘]，随官方键位设置）。悬浮球可拖动自由摆放、位置各自记忆；罗盘内键默认隐藏";
            case "zh_CHT": return "後退/前進=思源官方瀏覽歷史（預設 ⌘[/⌘]，隨官方鍵位設定）。懸浮球可拖動自由擺放、位置各自記憶；羅盤內鍵預設隱藏";
            case "en_US":
            default: return "Back/Forward = SiYuan browsing history (default ⌘[/⌘], follows official keymap). Balls are draggable and remember their own positions; in-compass keys hidden by default";
        }
    }
    // 浮条 tooltip 详情行（渐进 B1 帮助直达）：tip 末行可点行文案，点击 openHelpDialog 开分篇
    public get 详细说明() {
        switch (this.lang) {
            case "zh_CN": return "详细说明";
            case "zh_CHT": return "詳細說明";
            case "ja_JP": return "詳細を見る";
            case "es_ES": return "Más información";
            case "fr_FR": return "En savoir plus";
            case "it_IT": return "Per saperne di più";
            case "en_US":
            default: return "Learn more";
        }
    }
    // issue #83：⇧F8 一键制卡当前文档全部超级块的三条文案——命令名/结果反馈/空态提示
    public get 当前文档内所有超级块制成闪卡() {
        switch (this.lang) {
            case "zh_CN": return "当前文档内所有超级块制成闪卡";
            case "es_ES": return "Convertir todos los superbloques del documento actual en tarjetas flash";
            case "fr_FR": return "Convertir tous les superblocs du document actuel en cartes mémoire";
            case "ja_JP": return "現在のドキュメント内のすべてのスーパーブロックをフラッシュカードにする";
            case "zh_CHT": return "當前文檔內所有超級塊製成閃卡";
            case "it_IT": return "Converti tutti i superblocchi del documento corrente in flashcard";
            case "de_DE": return "Alle Superblöcke im aktuellen Dokument in Flashkarten umwandeln";
            case "he_IL": return "הפוך את כל הסופר בלוקים במסמך הנוכחי לכרטיסי זיכרון";
            case "ru_RU": return "Превратить все суперблоки текущего документа во флеш-карты";
            case "pl_PL": return "Zamień wszystkie superbloki w bieżącym dokumencie na fiszki";
            case "en_US":
            default: return "Make all superblocks in the current document into flashcards";
        }
    }
    public 新增x张闪卡跳过x张(added: number, skipped: number) {
        switch (this.lang) {
            case "zh_CN": return `新增${added}张闪卡，跳过${skipped}张`;
            case "es_ES": return `Se añadieron ${added} tarjetas flash, se omitieron ${skipped}`;
            case "fr_FR": return `${added} cartes mémoire ajoutées, ${skipped} ignorées`;
            case "ja_JP": return `${added}枚のフラッシュカードを追加、${skipped}枚をスキップ`;
            case "zh_CHT": return `新增${added}張閃卡，跳過${skipped}張`;
            case "it_IT": return `Aggiunte ${added} flashcard, saltate ${skipped}`;
            case "de_DE": return `${added} Flashcards hinzugefügt, ${skipped} übersprungen`;
            case "he_IL": return `נוספו ${added} כרטיסי זיכרון, דולגו ${skipped}`;
            case "ru_RU": return `Добавлено ${added} флеш-карт, пропущено ${skipped}`;
            case "pl_PL": return `Dodano ${added} fiszek, pominięto ${skipped}`;
            case "en_US":
            default: return `Added ${added} flashcards, skipped ${skipped}`;
        }
    }
    public get 当前文档没有可制卡的超级块() {
        switch (this.lang) {
            case "zh_CN": return "当前文档没有可制卡的超级块";
            case "es_ES": return "No hay superbloques para convertir en tarjetas flash en el documento actual";
            case "fr_FR": return "Aucun superbloc à convertir en cartes mémoire dans le document actuel";
            case "ja_JP": return "現在のドキュメントにフラッシュカードにできるスーパーブロックはありません";
            case "zh_CHT": return "當前文檔沒有可製卡的超級塊";
            case "it_IT": return "Nessun superblocco da convertire in flashcard nel documento corrente";
            case "de_DE": return "Keine Superblöcke im aktuellen Dokument in Flashcards umzuwandeln";
            case "he_IL": return "אין סופר בלוקים להפוך לכרטיסי זיכרון במסמך הנוכחי";
            case "ru_RU": return "Нет суперблоков для создания флеш-карт в текущем документе";
            case "pl_PL": return "Brak superbloków do zamiany na fiszki w bieżącym dokumencie";
            case "en_US":
            default: return "No superblocks to make into flashcards in the current document";
        }
    }
}

// public[^get]+\(  查找所有的函数
export const tomatoI18n = new TomatoI18n();