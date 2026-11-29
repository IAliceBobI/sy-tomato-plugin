import { Plugin } from "siyuan";
import type { ICommand } from "siyuan";
import { newID } from "stonev5-utils";
import type { ToolCaller } from "./agentTools";
import { keepDefaultHotkey } from "./defaultHotkey";

declare global {
    interface Window {
        tomato_zZmqus5PtYRi_doc_tracer: any;
        tomato_zZmqus5PtYRi: {
            pluginInstance: any;
            /** A 层工具前端门脸（ai-agent □1）：与 kernel MCP 同源工具的直调面 */
            agentTools?: ToolCaller;
            pluginID: string;
            pluginConfig: TomatoSettings;
            plugin: any;
            utils: any;
            siyuan: any;
            timeUtil: any;
            events: any;
            tools: any;
            pairBar?: {
                trigger: () => Promise<void>;
                pickFunc: (funcID: string) => Promise<void>;
                backToFuncs: () => void;
                confirm: () => Promise<void>;
                clearBox: (slot: 1 | 2 | 3) => void;
                cancel: () => void;
                setMode: (mode: "move" | "copy" | "delete") => void;
            };
            save?: () => void;
            rmContentEmptyRefs?: () => void;
            api?: {
                assets?: {
                    buildExts: () => string[];
                    scanAssetFiles: (exts?: string[]) => Promise<{ isDir: boolean; isSymlink: boolean; name: string; updated: string }[]>;
                    readSyFiles: (exts?: string[]) => Promise<Map<string, { content: string; modified: boolean }>>;
                    createSnapshot: () => Promise<void>;
                    moveAndReplace: (files: { name: string }[], yearMonth?: string[]) => Promise<{ oldPath: string; newPath: string; success: boolean }[]>;
                    saveModifiedFiles: (syFiles: Map<string, { content: string; modified: boolean }>) => Promise<number>;
                    tidy: () => Promise<void>;
                };
            };
            ai?: {
                runAI: (text: string, anchorID: string) => Promise<any>;
                buildMessages: (text: string) => any[];
                createStream: (model: string, messages: any[]) => Promise<any> | null;
                appendChunk: (state: any, chunk: any) => any;
                stripThinkTag: (html: string) => string;
                diagnose?: () => Promise<{ ok: boolean; reason?: string; apiKey?: string; baseURL?: string; model?: string }>;
            };
        };
    }
}

export class BaseTomatoPlugin extends Plugin {
    getDocks(): SyDock {
        return (this as any).docks
    }
    getTopBarIcons(): HTMLElement[] {
        return (this as any).topBarIcons
    }
    constructor(options: any) {
        super(options)
    }
    /** 注册命令前先给命令装上「盘上没存过键位时按默认键触发」的保护——不装的话，冷启动后这类命令的
     *  默认快捷键按不出来（思源 #21711，机制和做法见 libs/defaultHotkey.ts） */
    public addCommand(command: ICommand) {
        super.addCommand(keepDefaultHotkey(command, this.name))
    }
    loadProgStore: (p: BaseTomatoPlugin) => void;
    loadStore: (p: BaseTomatoPlugin) => void;
    /** siyuan383 □3 子类覆写点：设置热更（渐进实现——含全局配置/皮肤/数据文件刷新）；
     *  保存方链路与 onDataChanged 钩子共用。默认空实现（tomato/仿写各自钩子内联，不走此口） */
    async onStorageHotReload(_beforeCfg?: unknown): Promise<void> { /* 子类覆写 */ }
    id = newID();
    taskCfg: Promise<any>;
    settingCfg: TomatoSettings;
    pluginSpec: PluginSpec;
    /** □5 annofeed0917 保存链守卫（设置面板/激活链保存前过闸）：默认放行——渐进/仿写等
     *  子类未实现装载重试、无「瞬态全默认代」语义；tomato 覆写（读取曾失败+盘上真值在世=拦截） */
    async guardSaveSettings(): Promise<boolean> { return true; }
}