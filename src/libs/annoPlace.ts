// 批注「就近常显」找空白（设计稿 docs/superpowers/specs/2026-12-01-anno-place-design.md
// 「二、怎么找空白处」＋「三」第 5 条）。本文件只有纯函数：不碰 document、window，任何环境都能跑；
// 量页面的事（每一行字占到哪里、锚点在哪）在 annoLayer.ts，这里只收矩形。
//
// 坐标一律是内容坐标（相对滚动容器内容原点），和思维导线的层同一套，层挂在滚动容器下随内容走。
//
// 怎么用（多条批注由调用方排好顺序逐条调——谁先挑见 annoLayer.ts 的 planAnnoCards，后面的让开前面的）：
//   const grid = buildAnnoGrid({ column, marginLeft, marginRight, occupied, cell, gap });   // 页面变了一次
//   const a = findAnnoPlace(grid, { anchor, sizes, placed: [] });                            // 一条批注一次
//   const b = findAnnoPlace(grid, { anchor, sizes, placed: [a.rect] });                      // 后面的让开前面的
//
// 找的顺序（设计稿「二」，2026-12-02 bear 定「全按线长短」）：
//   1. free / margin  不压字的位置一起比线长短：锚点上方、右下方、两侧页边，离锚点近的先。
//   2. overlay        叠放：都不放不下，压在字上（照样让开锚点和先摆的卡片）。先在右下方找，右下方让不开
//      卡片时放开到整栏（这时可以落到锚点左边），都不行才压着卡片摆。
//
// 怎么量「线长短」：卡片矩形到锚点矩形的最近距离（贴着放就是 gap，8 像素）。
//
// 设计稿没写细、这里定下来的口径（要改就同步改单测）：
//   - 上方＝卡片整个在锚点上头（下缘离锚点上缘至少 gap），上缘不低于「锚点上缘－nearRadius」，也不越过正文顶
//     （grid.bodyTop）。正文里的空白和页边往上都只找到这条线；往下正文里的空白只找到「锚点下缘＋nearRadius」，页边不限。
//   - 正文里的空白不往左：卡片左缘不早于锚点左缘。例外：锚点贴着栏右缘时按这条放不下，就允许卡片贴着栏右缘
//     落到正下方（左缘退到「栏右缘减卡片宽」），不会更往左。页边两侧都比。
//   - 每个位置按调用方给的尺寸顺序试（先宽后窄）：放得下 240 用 240，放不下才收到 180、140。
//     近处的窄位置胜过远处的宽位置。
//   - 线一样长时右侧页边先于左侧、宽档先、和锚点同一行的先（都不在同一行就靠上的先）、靠左的先。
//   - 卡片和字、卡片和卡片、卡片和锚点之间至少隔 gap（默认 8）。
//   - 多条批注谁先挑（线短的先）在 annoLayer.ts 的 planAnnoCards 里。
//
// 实现分两层，正确性只靠第二层：
//   - 格子图：把字和整块元素（向外扩 gap）铺进格子，再做积分图，任意一块地方「明显有东西」一次就能查出来，
//     只当粗筛用。粗筛只会放过、不会冤枉：它只看被卡片整格盖住的格子，整格被占才判撞。
  //   - 候选位置＋精查：能放的位置里最好的那个，一定是「左缘贴着一面墙（或范围边界）、上缘贴着一面墙
  //     （或范围边界）」的，所以候选只取这些贴墙的坐标组合。候选过完粗筛按线长短排，再逐个和所有矩形
  //     精确比一遍（各自扩 gap 后不相交、不出自己的范围），第一个通过的就是答案。

export interface Rect {
    left: number;
    top: number;
    right: number;
    bottom: number;
}

/** free＝就近空白、margin＝页边、overlay＝叠放兜底（卡片上的 data-place） */
export type AnnoPlaceMode = "free" | "margin" | "overlay";
export type AnnoMarginSide = "left" | "right";

/** 一档卡片尺寸；高由调用方按行数给（窄的档同一段话折的行多，高会大一些） */
export interface AnnoCardSize {
    width: number;
    height: number;
}

const DEFAULT_CELL = 5;
const DEFAULT_GAP = 8;
const DEFAULT_NEAR_RADIUS = 300;
/** 坐标比较容差：亚像素坐标正好相切时，别因为浮点尾差判成相交 */
const EPS = 1e-6;
/** 格子序号换算容差：正好压在格线上的坐标，别因为浮点尾差串到隔壁格 */
const IDX_EPS = 1e-9;

export interface AnnoGridInput {
    /** 正文栏：就近空白的可找范围 */
    column: Rect;
    /** 右侧页边带；没有就不传 */
    marginRight?: Rect;
    /** 左侧页边带；没有就不传 */
    marginLeft?: Rect;
    /** 字和整块元素占的矩形（每一行字量到哪、图片表格代码块的整块） */
    occupied: Rect[];
    /** 正文顶（内容坐标）。往锚点上方找空白时不越过它——再往上是标题区，那儿的字没量进 occupied。不传不额外限制 */
    bodyTop?: number;
    /** 格子边长（像素），默认 5。只影响粗筛快慢，不影响结果 */
    cell?: number;
    /** 卡片和字、卡片和卡片之间至少隔多少像素，默认 8 */
    gap?: number;
}

export interface AnnoGrid {
    readonly column: Rect;
    /** 页边带，右侧在前（距离相同时右侧优先就靠这个顺序） */
    readonly margins: ReadonlyArray<{ side: AnnoMarginSide; rect: Rect }>;
    /** 规范化后的字和整块元素（零面积的已剔掉） */
    readonly obstacles: ReadonlyArray<Rect>;
    /** 正文顶（内容坐标）；没给就是 undefined */
    readonly bodyTop: number | undefined;
    readonly cell: number;
    readonly gap: number;
    /** 格子图原点（内容坐标）与规模 */
    readonly originLeft: number;
    readonly originTop: number;
    readonly cols: number;
    readonly rows: number;
    /** 每格 1＝被占（障碍已向外扩 gap） */
    readonly occ: Uint8Array;
    /** 积分图，(rows+1)×(cols+1)，任意矩形区域里被占的格数一次查出来 */
    readonly integral: Uint32Array;
}

export interface AnnoPlaceQuery {
    /** 锚点：这条批注所有片的并集矩形 */
    anchor: Rect;
    /** 候选尺寸，按优先顺序给（先宽后窄，比如 240、180、140） */
    sizes: AnnoCardSize[];
    /** 已经摆好的卡片（前面几条批注的结果），后面的一律让开 */
    placed?: Rect[];
    /** 「附近」的范围（像素），默认 300 */
    nearRadius?: number;
}

export interface AnnoPlaceResult {
    mode: AnnoPlaceMode;
    /** 卡片矩形，可以直接塞进下一条的 placed */
    rect: Rect;
    /** 用了第几档尺寸（在 sizes 里的下标） */
    sizeIndex: number;
    /** 卡片到锚点的最近距离（引线最短就这么长） */
    distance: number;
    /** 落在哪一侧页边；只有 mode 为 margin 时有 */
    side?: AnnoMarginSide;
}

/** 矩形检查：四个坐标都得是数字，右缘不能跑到左缘左边（宽高为 0 的点允许） */
function checkRect(r: Rect, name: string): Rect {
    if (!r || ![r.left, r.top, r.right, r.bottom].every(Number.isFinite)) {
        throw new Error(`annoPlace: ${name} 的坐标不是数字`);
    }
    if (r.right < r.left || r.bottom < r.top) {
        throw new Error(`annoPlace: ${name} 的右缘或下缘跑到左缘或上缘那边了`);
    }
    return r;
}

/** 两个矩形之间的最近距离（有重叠时为 0） */
function rectDistance(a: Rect, b: Rect): number {
    const dx = Math.max(0, a.left - b.right, b.left - a.right);
    const dy = Math.max(0, a.top - b.bottom, b.top - a.bottom);
    return Math.hypot(dx, dy);
}

/** 各自向外扩 gap 后有没有交集；正好隔着 gap 不算 */
function touches(a: Rect, b: Rect, gap: number): boolean {
    return (
        a.left < b.right + gap - EPS &&
        a.right > b.left - gap + EPS &&
        a.top < b.bottom + gap - EPS &&
        a.bottom > b.top - gap + EPS
    );
}

/** r 整个落在 area 里面 */
function inside(r: Rect, area: Rect): boolean {
    return r.left >= area.left - EPS && r.right <= area.right + EPS && r.top >= area.top - EPS && r.bottom <= area.bottom + EPS;
}

/** 把字和整块元素铺成格子图（带积分图）。页面一变就重建一次，多条批注共用 */
export function buildAnnoGrid(input: AnnoGridInput): AnnoGrid {
    const cell = input.cell ?? DEFAULT_CELL;
    const gap = input.gap ?? DEFAULT_GAP;
    if (!Number.isFinite(cell) || cell <= 0) throw new Error("annoPlace: cell 必须是正数");
    if (!Number.isFinite(gap) || gap < 0) throw new Error("annoPlace: gap 不能是负数");
    if (input.bodyTop !== undefined && !Number.isFinite(input.bodyTop)) throw new Error("annoPlace: bodyTop 不是数字");
    const column = checkRect(input.column, "column");
    const margins: { side: AnnoMarginSide; rect: Rect }[] = [];
    if (input.marginRight) margins.push({ side: "right", rect: checkRect(input.marginRight, "marginRight") });
    if (input.marginLeft) margins.push({ side: "left", rect: checkRect(input.marginLeft, "marginLeft") });

    // 折叠的 Range 会量出零宽或零高的矩形，不占位，直接剔掉
    const obstacles: Rect[] = [];
    for (const o of input.occupied ?? []) {
        const r = checkRect(o, "occupied");
        if (r.right > r.left && r.bottom > r.top) obstacles.push(r);
    }

    let left = column.left;
    let top = column.top;
    let right = column.right;
    let bottom = column.bottom;
    for (const m of margins) {
        left = Math.min(left, m.rect.left);
        top = Math.min(top, m.rect.top);
        right = Math.max(right, m.rect.right);
        bottom = Math.max(bottom, m.rect.bottom);
    }
    const cols = Math.max(1, Math.ceil((right - left) / cell - EPS));
    const rows = Math.max(1, Math.ceil((bottom - top) / cell - EPS));
    const occ = new Uint8Array(cols * rows);
    // 一个障碍（外扩 gap）盖到哪些格：两端都向上取整，右端不含；正好压在格线上的不串格
    const clampIdx = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    for (const o of obstacles) {
        const c0 = clampIdx(Math.ceil((o.left - gap - left) / cell - IDX_EPS), 0, cols);
        const c1 = clampIdx(Math.ceil((o.right + gap - left) / cell - IDX_EPS), 0, cols);
        const r0 = clampIdx(Math.ceil((o.top - gap - top) / cell - IDX_EPS), 0, rows);
        const r1 = clampIdx(Math.ceil((o.bottom + gap - top) / cell - IDX_EPS), 0, rows);
        for (let r = r0; r < r1; r++) occ.fill(1, r * cols + c0, r * cols + c1);
    }
    // 积分图：integral[(r+1)*(cols+1) + c+1] ＝ 左上角到第 r 行第 c 列这一片里被占的格数
    const W = cols + 1;
    const integral = new Uint32Array(W * (rows + 1));
    for (let r = 0; r < rows; r++) {
        let rowSum = 0;
        for (let c = 0; c < cols; c++) {
            rowSum += occ[r * cols + c];
            integral[(r + 1) * W + c + 1] = integral[r * W + c + 1] + rowSum;
        }
    }
    return { column, margins, obstacles, bodyTop: input.bodyTop, cell, gap, originLeft: left, originTop: top, cols, rows, occ, integral };
}

/** 粗筛：卡片和字有没有「明显」撞上。只看被卡片整格盖住的格子，整格被占才判撞；出了格子图也算撞 */
function gridClear(grid: AnnoGrid, r: Rect): boolean {
    const { cell, originLeft: ox, originTop: oy, cols, rows, integral } = grid;
    const c0 = Math.ceil((r.left - ox) / cell - IDX_EPS);
    const c1 = Math.floor((r.right - ox) / cell + IDX_EPS) - 1;
    const r0 = Math.ceil((r.top - oy) / cell - IDX_EPS);
    const r1 = Math.floor((r.bottom - oy) / cell + IDX_EPS) - 1;
    if (c0 > c1 || r0 > r1) return true; // 没有一格是被卡片整格盖住的
    if (c0 < 0 || r0 < 0 || c1 >= cols || r1 >= rows) return false;
    const W = cols + 1;
    const sum = integral[(r1 + 1) * W + c1 + 1] - integral[r0 * W + c1 + 1] - integral[(r1 + 1) * W + c0] + integral[r0 * W + c0];
    return sum === 0;
}

/** 一个候选位置：卡片左上角、第几档、离锚点多远 */
interface Cand {
    left: number;
    top: number;
    si: number;
    d: number;
    side: AnnoMarginSide | undefined;
    sideOrder: number;
    /** 这个候选必须待在里面的范围（精查用） */
    area: Rect;
}

/** 候选位置的范围约束 */
interface Lim {
    /** 卡片左缘的下界 */
    minLeft: (width: number) => number;
    /** 卡片上缘的下界 */
    minTop: number;
    /** 卡片上缘的上界 */
    maxTop: (height: number) => number;
    /** 下方放不下时，把下界压到区域底（叠放兜底用） */
    pinBottom: boolean;
    /** 往锚点上方找（卡片悬在别的东西上头）：候选上缘还要收「贴着上界」「贴着某面墙的上沿」两种 */
    above: boolean;
}

/**
 * 列出某个范围里的全部候选位置：卡片左缘取「贴着一面墙或范围边界」的坐标，上缘同理，两两组合。
 * 贴墙的坐标＝墙右沿＋gap、墙左沿－gap－卡片宽（贴右墙）、墙下沿＋gap、锚点的右沿或下沿、范围自己的边界。
 * 过不了 prefilter 的当场丢掉（粗筛）。
 */
function collect(
    grid: AnnoGrid,
    area: Rect,
    sizes: AnnoCardSize[],
    walls: ReadonlyArray<Rect>,
    anchor: Rect,
    lim: Lim,
    side: AnnoMarginSide | undefined,
    sideOrder: number,
    prefilter: (card: Rect) => boolean,
): Cand[] {
    const gap = grid.gap;
    const out: Cand[] = [];
    for (let si = 0; si < sizes.length; si++) {
        const w = sizes[si].width;
        const h = sizes[si].height;
        const L1 = area.right - w;
        if (L1 < area.left - EPS) continue; // 卡片比区域还宽
        const L0 = Math.max(lim.minLeft(w), area.left);
        if (L1 < L0 - EPS) continue;
        const T1 = Math.min(area.bottom - h, lim.maxTop(h));
        let T0 = Math.max(lim.minTop, area.top);
        if (lim.pinBottom && T1 < T0) T0 = Math.max(T1, area.top);
        if (T1 < T0 - EPS) continue;
        const lefts = new Set<number>([L0, anchor.right + gap, area.left]);
        // 锚点所在那一行也是一个候选上缘（卡片和锚点同一行）：页边往上找的时候下界不是它，得单独收
        const tops = new Set<number>([T0, anchor.bottom + gap, area.top, anchor.top]);
        // 往上方找时卡片是悬在东西上头的：贴着上界（锚点正上方）、贴着某面墙的上沿，这两种位置也得是候选
        if (lim.above && Number.isFinite(T1)) tops.add(T1);
        for (const o of walls) {
            lefts.add(o.right + gap);
            lefts.add(o.left - gap - w);
            tops.add(o.bottom + gap);
            if (lim.above) tops.add(o.top - gap - h);
        }
        const leftArr = [...lefts].filter((l) => l >= L0 - EPS && l <= L1 + EPS);
        const topArr = [...tops].filter((t) => t >= T0 - EPS && t <= T1 + EPS);
        for (const l of leftArr) {
            for (const t of topArr) {
                const card: Rect = { left: l, top: t, right: l + w, bottom: t + h };
                if (!prefilter(card)) continue;
                out.push({ left: l, top: t, si, d: rectDistance(card, anchor), side, sideOrder, area });
            }
        }
    }
    return out;
}

/** 精查通过的候选 */
interface Hit {
    rect: Rect;
    si: number;
    side?: AnnoMarginSide;
}

/** 按排好的顺序逐个精查（不出自己的范围、和每面墙扩 gap 后不相交），第一个通过的就是要找的位置 */
function settle(cands: Cand[], sizes: AnnoCardSize[], walls: ReadonlyArray<Rect>, gap: number): Hit | null {
    for (const c of cands) {
        const w = sizes[c.si].width;
        const h = sizes[c.si].height;
        const rect: Rect = { left: c.left, top: c.top, right: c.left + w, bottom: c.top + h };
        if (!inside(rect, c.area)) continue;
        if (walls.some((o) => touches(rect, o, gap))) continue;
        return { rect, si: c.si, side: c.side };
    }
    return null;
}

/**
 * 线最短优先：离锚点近的先。线一样长时右侧页边先于左侧（页边带的顺序）、宽档先、和锚点同一行的先
 * （都不在同一行就靠上的先）、靠左的先
 */
const byLineOf =
    (anchor: Rect) =>
    (a: Cand, b: Cand): number =>
        a.d - b.d ||
        a.sideOrder - b.sideOrder ||
        a.si - b.si ||
        Math.abs(a.top - anchor.top) - Math.abs(b.top - anchor.top) ||
        a.top - b.top ||
        a.left - b.left;
/** 叠放兜底用的：近的先，再靠上的先、靠左的先、宽档先 */
const byNear = (a: Cand, b: Cand) => a.d - b.d || a.top - b.top || a.left - b.left || a.si - b.si;

/** 给一条批注找位置：不压字的位置里线最短的（上方、右下方、两侧页边一起比），都不行才叠放 */
export function findAnnoPlace(grid: AnnoGrid, query: AnnoPlaceQuery): AnnoPlaceResult {
    const anchor = checkRect(query.anchor, "anchor");
    const sizes = query.sizes;
    if (!sizes || sizes.length === 0) throw new Error("annoPlace: sizes 至少给一档");
    for (const s of sizes) {
        if (!s || !Number.isFinite(s.width) || !Number.isFinite(s.height) || s.width <= 0 || s.height <= 0) {
            throw new Error("annoPlace: 卡片尺寸的宽和高必须是正数");
        }
    }
    const placed = (query.placed ?? []).map((p) => checkRect(p, "placed"));
    const near = query.nearRadius ?? DEFAULT_NEAR_RADIUS;
    if (!Number.isFinite(near) || near < 0) throw new Error("annoPlace: nearRadius 不能是负数");
    const gap = grid.gap;
    // 就近空白和页边要让开的墙：字、先摆的卡片、锚点
    const walls: Rect[] = [...grid.obstacles, ...placed, anchor];
    const made = (mode: AnnoPlaceMode, hit: Hit): AnnoPlaceResult => {
        const r: AnnoPlaceResult = { mode, rect: hit.rect, sizeIndex: hit.si, distance: rectDistance(hit.rect, anchor) };
        if (hit.side) r.side = hit.side;
        return r;
    };
    const column = grid.column;
    const notLeft = (w: number) => Math.min(anchor.left, column.right - w);
    // 往上只找到这里：锚点上缘往上一个「附近范围」，不出可找范围、不越过正文顶
    const nearTop = Math.max(column.top, anchor.top - near, grid.bodyTop ?? -Infinity);
    const clear = (card: Rect) => gridClear(grid, card);

    // ① 不压字的位置一起比线长短：锚点上方、右下方、两侧页边的候选摆在一起，离锚点近的先。多条批注谁先挑
    //    （线短的先）在 planAnnoCards 里管，这里只管这一条自己的线最短
    const cands: Cand[] = [];
    // 上方：卡片整个在锚点上头（下缘离锚点上缘至少 gap）；左右照旧不往左
    cands.push(
        ...collect(
            grid,
            { left: column.left, right: column.right, top: nearTop, bottom: column.bottom },
            sizes,
            walls,
            anchor,
            { minLeft: notLeft, minTop: nearTop, maxTop: (h) => anchor.top - gap - h, pinBottom: false, above: true },
            undefined,
            0,
            clear,
        ),
    );
    // 右下方：卡片上缘不低于锚点上缘、不高于「锚点下缘＋附近范围」
    cands.push(
        ...collect(grid, column, sizes, walls, anchor, { minLeft: notLeft, minTop: anchor.top, maxTop: () => anchor.bottom + near, pinBottom: false, above: false }, undefined, 0, clear),
    );
    // 页边：两侧一起比；往上只找附近这一段，往下不限
    for (let i = 0; i < grid.margins.length; i++) {
        const m = grid.margins[i];
        const top = Math.max(nearTop, m.rect.top);
        cands.push(
            ...collect(
                grid,
                { left: m.rect.left, right: m.rect.right, top, bottom: m.rect.bottom },
                sizes,
                walls,
                anchor,
                { minLeft: () => m.rect.left, minTop: top, maxTop: () => Infinity, pinBottom: false, above: true },
                m.side,
                i,
                clear,
            ),
        );
    }
    cands.sort(byLineOf(anchor));
    const hit = settle(cands, sizes, walls, gap);
    if (hit) return made(hit.side ? "margin" : "free", hit);

    // ② 叠放兜底：字可以让步，锚点和先摆的卡片照样让开。分两步：先只在锚点右下方找（和就近空白同一个
    //    「不往左」的偏好）；右下方连让卡片的地方都没有，再放开到整栏——叠放已经压字了，压到别的卡片上
    //    比落到锚点左边难看得多；两步都找不到才夹进栏里压着摆。叠放不参与比线长短
    const overlayWalls: Rect[] = [...placed, anchor];
    const overlayLim = (anywhere: boolean): Lim => ({
        minLeft: (w) => (anywhere ? column.left : Math.min(anchor.left, column.right - w)),
        minTop: anchor.top,
        maxTop: () => Infinity,
        pinBottom: true,
        above: false,
    });
    for (const anywhere of [false, true]) {
        const overlayCands = collect(grid, column, sizes, overlayWalls, anchor, overlayLim(anywhere), undefined, 0, () => true);
        overlayCands.sort(byNear);
        const overlay = settle(overlayCands, sizes, overlayWalls, gap);
        if (overlay) return made("overlay", overlay);
    }

    // 连别的卡片都让不开（卡片比栏还宽那一类）：用最宽一档夹进栏里压着摆
    const w = sizes[0].width;
    const h = sizes[0].height;
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    const left = clamp(anchor.left, column.left, Math.max(column.left, column.right - w));
    const top = clamp(anchor.bottom + gap, column.top, Math.max(column.top, column.bottom - h));
    return made("overlay", { rect: { left, top, right: left + w, bottom: top + h }, si: 0 });
}
