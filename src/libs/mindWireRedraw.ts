// 思维导线重画排程里的「输入法合成中先记着」（GitHub #85，2026-12-18）。
// 防抖是 200 毫秒：打字停顿一下才重画一次。中文不一样——输入法每上屏一个词，思源就把这个块重建一遍，
// 内容一变就排一次重画，用户正接着打下一个词，线层整篇清掉重画、连着问内核。这里把「输入法正在合成」
// 当成不宜重画的时段：合成中来的重画请求先记一笔，合成结束再排。只管输入法合成，普通的防抖照旧。
// 三个函数只动传进来的这一位状态，不碰定时器、不碰 DOM——定时器由 MindWire.ts 的 scheduleRedraw／
// compStart／compEnd 配合着撤和排，这样这一位能配单测（tests/unit/mindWireRedraw.test.ts）。

/** 排程里的合成状态。MindWire.ts 的 WireLayer 带着这两位（结构上就是它） */
export interface RedrawGate {
    /** 输入法正在合成（compositionstart 之后、compositionend 之前） */
    composing: boolean;
    /** 合成期间攒下的重画请求 */
    pending: boolean;
}

/** 合成开始 */
export function composeBegin(gate: RedrawGate): void {
    gate.composing = true;
}

/** 合成结束。回「合成期间攒没攒下重画请求」——攒下了调用方补排一次；回了以后 pending 清掉 */
export function composeEnd(gate: RedrawGate): boolean {
    gate.composing = false;
    const pending = gate.pending;
    gate.pending = false;
    return pending;
}

/** 重画请求进来时问一声：现在排得出去吗。合成中回 false，并记下「有一笔等着的」 */
export function redrawAllowed(gate: RedrawGate): boolean {
    if (gate.composing) {
        gate.pending = true;
        return false;
    }
    return true;
}
