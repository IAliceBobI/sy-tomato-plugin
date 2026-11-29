// 默认快捷键在冷启动后按不出来（思源 #21711；内核 3.8.7 起，官方 dev 4bfa1346 才修，发版前的版本照旧）。
//
// 根因：内核每次同步配置（启动完成时会来一次，之后每回改设置都来）先把键位表整份换成盘上的，
// 再对每条命令写 customHotkey＝盘上条目的 custom，条目不在就是空串（config/tabs/keymapRuntime.ts
// 的 applyKeymap）。插件命令的条目只在内存里建过、盘上从没存过的（新用户、新加的命令），这一下就被
// 写成空串；而分发按键时条目不在就只看 command.customHotkey，空串匹配不上。
//
// 为什么不挂事件：插件对 ws-main 的监听跑在内核自己处理之前，清空又发生在一次网络请求之后，
// 没有能可靠排在它后面的时机。
//
// 做法：内核是对 addCommand 收到的同一个命令对象做普通赋值，所以把 customHotkey 换成带判断的属性：
// 写进来的是空串、而且这时键位表里确实没有这条的条目，就不收这个空串、记下默认键。
// 保存过的条目（包括用户主动清空的）原样生效；全程不动盘上的键位表，升级到带官方修复的版本后两边结论一致。
// 本文件不引任何模块：共享基类要引它，而 libs/globals.ts 反过来引了共享基类，引了就成循环。

type HotkeyCommand = { langKey: string; hotkey?: string; customHotkey?: string };

/** 注册命令前调一次：之后内核同步配置时，盘上没存过条目的命令照样按默认键触发 */
export function keepDefaultHotkey<T extends HotkeyCommand>(command: T, pluginName: string): T {
    let saved = typeof command.customHotkey === "string" ? command.customHotkey : "";
    Object.defineProperty(command, "customHotkey", {
        configurable: true,
        enumerable: true,
        get: () => saved,
        set: (value: unknown) => {
            const text = typeof value === "string" ? value : "";
            const hasEntry = Boolean((globalThis as any).siyuan?.config?.keymap?.plugin?.[pluginName]?.[command.langKey]);
            saved = !text && !hasEntry ? command.hotkey || "" : text;
        },
    });
    return command;
}
