/** 残端 chip 懒探测的选择逻辑（GitHub #85 滚动冻结）：重画时只当场探视口里的 chip，视口外的不再全量探——
 *  看不见探了也白探，还要对每个采样点逼一次强制布局；视口上下各一圈以内的挪到浏览器空闲时一批一批补探，
 *  更远的滚到跟前再说。纯数据进出，不碰 DOM，单测 tests/unit/mindWireStubProbe.test.ts。
 *  MindWire.ts 的 scheduleStubProbe 按数量预算＋时间预算挑一批（用户 trace 实测：100+ 线一轮全探＝1 秒级主线程冻结） */

/** 一批的数量预算（chip 个数）：每个 chip 3 个采样点 elementFromPoint＝一次强制布局。配合时间预算
 *  （BATCH_BUDGET_MS）双保险：数量是常态上限，时间是兜底（机器慢/单 chip 特别重时少做几个） */
export const STUB_PROBE_BUDGET = 6;
/** 一批的时间预算（毫秒）：浏览器空闲的一片里，这批 chip 处理超过它就停，剩下的下一片再来 */
export const BATCH_BUDGET_MS = 4;
/** 提前一圈：视口带向上、下各外扩一个视口高的 chip 也提前探好（正常速度滚动时 chip 滚进来
 *  之前就已避让到位，不会「先出后跳」；拖滚动条一步跳很远才可能来不及，那种下一帧补） */
export const PRE_PROBE_RINGS = 1;

export interface StubProbeRec {
    ys: [{ top: number; bottom: number }, { top: number; bottom: number }];
    probed?: boolean[];
}

/** 挑出这一轮要探测的 chip：内容坐标落在「视口带＋外扩 ring 圈」内、还没探过的；budget 内按与
 *  视口中心的距离近者优先（视口内的自然排在圈内的前面）。budget<=0 回空、列表空回空；
 *  跨视口边界的线（一端在内）算视口内 */
export function pickStubChipsToProbe(
    stubs: StubProbeRec[],
    view: { top: number; bottom: number },
    budget: number,
    ring: number = PRE_PROBE_RINGS,
): { rec: number; chip: 0 | 1 }[] {
    if (budget <= 0) return [];
    const h = view.bottom - view.top;
    const bandTop = view.top - h * ring;
    const bandBottom = view.bottom + h * ring;
    const center = (view.top + view.bottom) / 2;
    const mid = (y: { top: number; bottom: number }) => (y.top + y.bottom) / 2;
    const cands: { rec: number; chip: 0 | 1; dist: number }[] = [];
    stubs.forEach((rec, ri) => {
        rec.ys.forEach((y, ci) => {
            if (rec.probed?.[ci]) return;
            if (y.bottom < bandTop || y.top > bandBottom) return; // 带外：滚到跟前再说
            cands.push({ rec: ri, chip: ci as 0 | 1, dist: Math.abs(mid(y) - center) });
        });
    });
    cands.sort((a, b) => a.dist - b.dist);
    return cands.slice(0, budget).map(({ rec, chip }) => ({ rec, chip }));
}

/** 按时间预算截断：costs=逐项预计耗时（毫秒），返回前缀长度使累计成本 ≤ budgetMs。
 *  纯函数（成本是预估填进来的，不在函数里看真时钟——真时钟的校验在执行循环里另做一道）。
 *  单项就超预算时它不算进前缀（留给数量预算兜底或下一帧） */
export function budgetPrefix(costs: number[], budgetMs: number): number {
    let acc = 0;
    let n = 0;
    for (const c of costs) {
        if (acc + c > budgetMs) break;
        acc += c;
        n++;
    }
    return n;
}
