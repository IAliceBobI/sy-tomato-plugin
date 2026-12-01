// □1 渲染层地基几何纯函数（spec docs/tomato-mindwire-visual-spec.md §2/§4.1/§5.3）。
// 内容坐标系（D1）：所有坐标相对滚动容器内容原点（rect 差值一次换算），层挂容器内
// 随滚动走，滚动期零重算。块级出线点为现役 getEdgePoint 行为原样迁移（块级现状不动）。
// 箭头（2026-11 流动兔反馈三件小改之一）：wordWireGeometry 多给 heads（箭头尖指向词的
// 单位向量），箭头三角形的长度与顶点在本文件末尾，渲染层只管填色挂 svg。
// 岔开（设计 2026-11-27-mindwire-chain-design.md「四、怎么画」第 8 条）：wordWireGeometry 末尾多一个
// spread（同一对节点之间这是第几条线），只动控制点不动出线点。

export interface Pt {
    x: number;
    y: number;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/** 视口 rect → 内容坐标锚信息：cx=横向中心，top/bottom=内容坐标纵向，w=宽度 */
export function toContentRect(elRect: { left: number; top: number; bottom: number; width: number }, contentRect: { left: number; top: number }) {
    return {
        cx: elRect.left + elRect.width / 2 - contentRect.left,
        top: elRect.top - contentRect.top,
        bottom: elRect.bottom - contentRect.top,
        w: elRect.width,
    };
}

/** 视口 rect 四边平移到内容坐标（块级出线点入参；与 toContentRect 同族，供需要 left/right 的消费方） */
export function shiftRect(rect: { left: number; right: number; top: number; bottom: number }, origin: { left: number; top: number }) {
    return {
        left: rect.left - origin.left,
        right: rect.right - origin.left,
        top: rect.top - origin.top,
        bottom: rect.bottom - origin.top,
    };
}

/** 块级出线点：近水平取贴目标一侧的侧缘中点，近垂直取朝向目标的顶/底缘中点（现役逻辑迁移） */
export function getEdgePoint(source: { left: number; right: number; top: number; bottom: number }, target: { left: number; right: number; top: number; bottom: number }): Pt {
    const scx = (source.left + source.right) / 2;
    const scy = (source.top + source.bottom) / 2;
    const tcx = (target.left + target.right) / 2;
    const tcy = (target.top + target.bottom) / 2;

    const THRESHOLD = 20;
    const dx = Math.abs(scx - tcx);
    const dy = Math.abs(scy - tcy);

    if (dx > THRESHOLD && dx > dy) {
        return scx < tcx ? { x: source.right, y: scy } : { x: source.left, y: scy };
    }

    if (scy < tcy) {
        return { x: scx, y: source.bottom };
    } else if (scy > tcy) {
        return { x: scx, y: source.top };
    }

    return scx < tcx ? { x: source.right, y: scy } : { x: source.left, y: scy };
}

/** 块级直线 path（块级行为现状不动：直线、无端点装饰） */
export function blockWirePath(p1: Pt, p2: Pt): string {
    return `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;
}

/** 词级贝塞尔完整几何（二期 □3 spec §12：d + 线中点 + 两端锚定信息）。
 *  迷你条悬在中点上方 8px（spec §4.5）；ends 供圆点双路（CSS 类名/svg dotY）消费；
 *  heads 供箭头消费 */
export interface WordWireGeometry {
    d: string;
    /** t=0.5 中点（de Casteljau；迷你条定位消费） */
    mid: Pt;
    ends: [WordWireEnd, WordWireEnd];
    /** 两端各一个单位向量，方向=箭头尖指向词（尖=线端点＋长度×head） */
    heads: [Pt, Pt];
}

/** 单位向量；零向量兜底朝上（同行分支不会出现：控制点恒在端点下方） */
const unit = (v: Pt): Pt => {
    const len = Math.hypot(v.x, v.y);
    return len ? { x: v.x / len, y: v.y / len } : { x: 0, y: -1 };
};

/** 词级锚词盒（toContentRect 产出形，drawWordOne 的 a1/a2 直传零适配） */
export interface WordBox {
    cx: number;
    top: number;
    bottom: number;
    w: number;
}

/** 词级线端锚定信息（§12.2 R2/R3/R5）：edge 供 CSS 类名 toggle，dotY 供跨行 svg circle */
export interface WordWireEnd {
    edge: "bottom" | "top";
    /** 线端点 x、y（bottom+EP_GAP / top−顶缘出线距）——箭头坐的位置；没坐箭头的那一头，路径不停在这里、一直画到 dotY
     *  （见 wordWireGeometry 的 arrowAt）。x 平时就是词中心，分道时沿词边排开（见 lanes） */
    x: number;
    y: number;
    /** 圆点中心 y（svg circle 消费；CSS 点走类名固定在缘外 4.5，这里和它对齐） */
    dotY: number;
}

const SAME_LINE_DY = 24; // 同行阈值（现状值不变；判定载体换盒中心，等高盒数值恒等）
/** 端点出线距：线端点离字缘多远（底缘恒这个值，顶缘见 topAnchorOffset）。箭头长 ARROW_LEN、尖离字缘 1，出线距
 *  得是 ARROW_LEN＋1 才放得下。原先是 8（箭头 7 长）；用户反馈「箭头不明显」（v5.27.8），v5.27.10 起连箭头一起放大 */
const EP_GAP = 11;
/** 圆点中心离字缘的距离：CSS 里的圆点是字底（或字顶）外 7px 的 5px 圆点，中心落在缘外 4.5；
 *  svg 补画的圆点照这个值，两条路画出来的点才在同一处。和出线距无关 */
const DOT_FROM_EDGE = 4.5;

/** 顶缘出线距：上方空隙够就给满 EP_GAP（放得下整个箭头），不越过空隙减 2（别顶到上一个块的底缘），
 *  最少 6（原先按空隙的一半收 4~8，箭头最短只剩 3）。
 *  gapAbove 复用 availAboveOf（□5 chip 下置同款量，零新增布局读） */
export function topAnchorOffset(gapAbove: number): number {
    return clamp(gapAbove - 2, 6, EP_GAP);
}

/** 岔开一档的量（px）：同一对节点之间第几条线，弧就多垂（跨行是多鼓）几档——设计
 *  2026-11-27-mindwire-chain-design.md「四、怎么画」第 8 条，数值是实现侧定的 */
const SPREAD_STEP = 6;

/** 分道：一个词上挂着好几条线时，线头沿着词边横着排开，每道挪这么多——同一个词出来的两条线，原先线头都在
 *  词的中心、竖直走一大段才拐弯，到相近的两个词就大段重合成一条，分不清哪根连哪个（流动兔 2026-11-29：「两根线
 *  不要超过 50% 合成一条线……宁可 90 度交叉」）。数值是实现侧定的 */
const LANE_X = 8;
/** 分道：每道的中段往线的那一侧鼓这么多（同行＝下垂量增减，跨行＝控制臂长短） */
const LANE_BOW = 12;

/** 分道的道号：一个词当几段线的端点，dists＝每一段另一头到这个词的距离（按段的先后）。近的道号大（正）：
 *  近的线头在前、走在里侧，远的线头在后、绕外侧过去。回每一段的道号，已居中（两条是 −0.5、+0.5，三条是 −1、0、+1）；
 *  只有一段是 0。距离一样保持先后。
 *  through＝这一条是不是「穿过」这个词的线（进、出各一段，这个词是它的中间词）：穿过的固定走第 0 道——它进、出
 *  这个词的两个线头要在同一点上（一个圆点或一个箭头），不排开；其余的往两侧排，正中被占着、条数又是奇数时各让半道 */
export function laneOf(dists: readonly number[], through: readonly boolean[] = []): number[] {
    const lanes = new Array<number>(dists.length).fill(0);
    const movers = dists.map((_d, i) => i).filter((i) => !through[i]);
    const n = movers.length;
    /** 正中被穿过的线占着：其余的条数是奇数时，没有哪一条能落在 0 上 */
    const yieldHalf = through.some(Boolean) && n % 2 === 1;
    movers.sort((p, q) => dists[q] - dists[p]).forEach((i, rank) => {
        const lane = rank - (n - 1) / 2;
        lanes[i] = yieldHalf ? lane + (lane >= 0 ? 0.5 : -0.5) : lane;
    });
    return lanes;
}

/** 一段线的一头：哪个节点、它在页面上的盒。group＝和谁算「同一个词上的线头」（默认按节点号）；同一个节点号被格式
 *  切成几片、两条线各用一片时，调用方给每片一个不同的 group——线头本来就在不同的片上，不用再排开 */
export interface SegmentEnd {
    id: string;
    box: WordBox;
    group?: number;
}

/** 分道的预处理：把这一回要画的线段都交进来（wire＝哪一条线），算出每条线在每个节点上走第几道（道号见 laneOf）。
 *  一个词被好几条线经过时，按「另一头离它远近」排；只被一条线经过的词不分道——它是这条线的中间词也好、
 *  两个去向都是同一条线的，线头照旧在词的正中。回「线号 → { 节点号: 道号 }」；没交进来的线不在里面（当不分道） */
export function segmentLanes(segments: readonly { wire: string; from: SegmentEnd; to: SegmentEnd }[]): Map<string, Map<string, number>> {
    const midY = (b: WordBox) => (b.top + b.bottom) / 2;
    const dist = (a: WordBox, b: WordBox) => Math.hypot(b.cx - a.cx, midY(b) - midY(a));
    /** 每个节点经过它的各条线：这条线里离它最近的那个另一头；ends＝这条线在这儿是「进」还是「出」（两样都有＝穿过）。
     *  键是线头所在的位置（节点号，同一个节点号被切成几片的带片号），输出时再换回节点号 */
    const uses = new Map<string, Map<string, { self: WordBox; other: WordBox; ends: Set<0 | 1> }>>();
    const keyOf = (e: SegmentEnd) => (e.group === undefined ? e.id : `${e.id}#${e.group}`);
    for (const { wire, from, to } of segments) {
        for (const [end, self, other] of [[0, from, to], [1, to, from]] as const) {
            let byWire = uses.get(keyOf(self));
            if (!byWire) uses.set(keyOf(self), byWire = new Map());
            const cur = byWire.get(wire);
            if (!cur) byWire.set(wire, { self: self.box, other: other.box, ends: new Set([end]) });
            else {
                cur.ends.add(end);
                if (dist(self.box, other.box) < dist(cur.self, cur.other)) byWire.set(wire, { self: self.box, other: other.box, ends: cur.ends });
            }
        }
    }
    /** 节点 × 线 → 道号 */
    const laneOfOn = new Map<string, Map<string, number>>();
    for (const [id, byWire] of uses) {
        const list = [...byWire.values()];
        const lanes = laneOf(list.map(({ self, other }) => dist(self, other)), list.map(({ ends }) => ends.size === 2));
        laneOfOn.set(id, new Map([...byWire.keys()].map((wire, i) => [wire, lanes[i]])));
    }
    const out = new Map<string, Map<string, number>>();
    for (const { wire, from, to } of segments) {
        let byNode = out.get(wire);
        if (!byNode) out.set(wire, byNode = new Map());
        byNode.set(from.id, laneOfOn.get(keyOf(from))!.get(wire)!);
        byNode.set(to.id, laneOfOn.get(keyOf(to))!.get(wire)!);
    }
    return out;
}

/** 词级贝塞尔完整几何（spec §12.2，一次判定无迭代）：同行（盒中心纵向差≤24）=
 *  双底缘下垂弧现状原样（sag 数学 □5 拍板不动）；跨行=方向感知缘——对端在上→本端
 *  顶缘 (cx, top−eTop) 出线（用户反馈「线从上下来不穿词、落在词顶」），控制臂改按
 *  端点纵距 span 计算+短距封顶（span<29 倒挂时防大臂甩进两端词带）。
 *  spread＝岔开：同一对节点之间这是第几条线（0＝不偏移，不传就是它，出来的数和没有这个参数时
 *  一样）。只动控制点、不动出线点：同行弧的控制点再往下垂几档；跨行线的两个控制点往同一侧（右）
 *  挪几档，线中段跟着鼓出去（两个词正上下对齐时也分得开）。heads 跟着控制点走（箭头贴着线到
 *  端点的方向）；ends 不受影响（圆点在词上）。
 *  lanes＝分道（见 LANE_X，道号见 laneOf；不传就是不分道）。线头沿词边排开（按词宽封顶），近的在前、远的在后，
 *  像扇子打开；中段沿本端出线方向鼓（近道臂长、晚拐；远道臂短、先拐），同行反过来正道少垂（近的弧浅、远的从下面
 *  绕过近的那个词）。正着连、反着连是同一条曲线。同行、同行混着跨行的两种线头不交叉；两条都是跨行的，远的先拐时
 *  会横穿近的那条一次（就在共用词下方）——用户说过宁可交叉，要的是分得清哪根连哪个。穿过一个词的线（这个词是
 *  它的中间词）走正中，不排开。
 *  arrowAt＝哪一头坐着箭头（0＝第一个词那头、1＝第二个词那头，不传＝没有箭头）。路径画到哪由它定：箭头那头停在
 *  出线距处（箭头坐在端点上，尖离字缘 1 像素）；另一头一直画到圆点中心，线和圆点之间不留缝（流动兔 2026-11-30
 *  反馈「线条离字太远」：v5.27.10 把出线距从 8 加到 11，圆点没跟着挪，线和圆点之间断了 4 像素）。曲线的形状
 *  （控制点、弧深）、线端点（ends）、箭头方向（heads）都不随它变
 */
export function wordWireGeometry(
    b1: WordBox, b2: WordBox,
    gapAbove1 = Infinity, gapAbove2 = Infinity,
    spread = 0,
    lanes: readonly [number, number] = [0, 0],
    arrowAt: 0 | 1 | null = null,
): WordWireGeometry {
    const cy1 = (b1.top + b1.bottom) / 2;
    const cy2 = (b2.top + b2.bottom) / 2;
    const dx = Math.abs(b2.cx - b1.cx);
    const bow = spread * SPREAD_STEP;
    const dir = Math.sign(b2.cx - b1.cx) || 1;
    const sameLine = Math.abs(cy2 - cy1) <= SAME_LINE_DY;
    // 线头横移按词宽封顶：离词边至少留 4px，圆点（半径 2.5 加描边）才不出到隔壁字底下；封顶后外侧的道会叠在一起
    const shift = (b: WordBox, lane: number, side: number) => clamp(lane * LANE_X * side, -(b.w / 2 - 4), b.w / 2 - 4);
    const x1 = b1.cx + shift(b1, lanes[0], dir);
    const x2 = b2.cx + shift(b2, lanes[1], -dir);
    /** 这一头路径画到哪：箭头坐的那头停在出线距处（y）；另一头一直画到圆点中心（dotY） */
    const drawnY = (end: 0 | 1, y: number, dotY: number) => (arrowAt === end ? y : dotY);
    if (sameLine) {
        let sag = clamp(dx * 0.2 + 12, 12, 40);
        if (dx < (b1.w + b2.w) / 2) sag *= 1.5;
        const y1 = b1.bottom + EP_GAP;
        const y2 = b2.bottom + EP_GAP;
        const dotY1 = b1.bottom + DOT_FROM_EDGE;
        const dotY2 = b2.bottom + DOT_FROM_EDGE;
        const qx = (x1 + x2) / 2;
        const laneBow = -((lanes[0] + lanes[1]) / 2) * LANE_BOW;
        const qy = Math.max(y1, y2) + Math.max(sag + laneBow, 4) + bow;
        return {
            d: `M ${x1} ${drawnY(0, y1, dotY1)} Q ${qx} ${qy} ${x2} ${drawnY(1, y2, dotY2)}`,
            mid: { x: (x1 + 2 * qx + x2) / 4, y: (y1 + 2 * qy + y2) / 4 },
            ends: [
                { edge: "bottom", x: x1, y: y1, dotY: dotY1 },
                { edge: "bottom", x: x2, y: y2, dotY: dotY2 },
            ],
            // 箭头尖指向词：曲线从控制点弧向两端，端点处的朝向=端点−控制点，即曲线在该端的
            // 切线方向——朝上、朝外（左端偏左、右端偏右），词距越大越接近水平（间距 264px
            // 时偏离竖直约 73°，间距 48px 时约 48°）
            heads: [
                unit({ x: x1 - qx, y: y1 - qy }),
                unit({ x: x2 - qx, y: y2 - qy }),
            ],
        };
    }
    // 缘判定：对端在上→本端顶缘（盒中点一次比较，≥ 兜底底缘与 stubDir 同款）
    const e1 = cy2 >= cy1 ? "bottom" : "top";
    const e2 = cy1 >= cy2 ? "bottom" : "top";
    const off1 = e1 === "top" ? topAnchorOffset(gapAbove1) : EP_GAP;
    const off2 = e2 === "top" ? topAnchorOffset(gapAbove2) : EP_GAP;
    const y1 = e1 === "bottom" ? b1.bottom + off1 : b1.top - off1;
    const y2 = e2 === "bottom" ? b2.bottom + off2 : b2.top - off2;
    // 控制臂：臂各自背离本端词（底缘 +1 / 顶缘 −1，指进词间走廊）；短距封顶防甩进词带
    const span = Math.abs(y2 - y1);
    const arm = Math.min(clamp(span * 0.45 + 16, 16, 96), Math.max(span, 12));
    const a1 = e1 === "bottom" ? 1 : -1;
    const a2 = e2 === "bottom" ? 1 : -1;
    // 分道的鼓出沿本端出线方向加减（近道臂长、晚拐；远道臂短、先拐），和这条线在线记录里谁先谁后无关；
    // 最短留 4px，臂不反向（紧挨着的两行纵距小、臂本来就短，再减就过了线头，箭头会朝外指）
    const reach1 = Math.max(arm + lanes[0] * LANE_BOW, 4);
    const reach2 = Math.max(arm + lanes[1] * LANE_BOW, 4);
    const c1y = y1 + reach1 * a1;
    const c2y = y2 + reach2 * a2;
    const dotY1 = e1 === "bottom" ? b1.bottom + DOT_FROM_EDGE : b1.top - DOT_FROM_EDGE;
    const dotY2 = e2 === "bottom" ? b2.bottom + DOT_FROM_EDGE : b2.top - DOT_FROM_EDGE;
    return {
        d: `M ${x1} ${drawnY(0, y1, dotY1)} C ${x1 + bow} ${c1y} ${x2 + bow} ${c2y} ${x2} ${drawnY(1, y2, dotY2)}`,
        // C1.x=p1.x+bow、C2.x=p2.x+bow → 中点 x＝两端均值＋0.75×bow；不分道时 C1y+C2y≡y1+y2 → mid.y=(y1+y2)/2
        mid: {
            x: (x1 + x2) / 2 + 0.75 * bow,
            y: (y1 + 3 * c1y + 3 * c2y + y2) / 8,
        },
        ends: [
            { edge: e1, x: x1, y: y1, dotY: dotY1 },
            { edge: e2, x: x2, y: y2, dotY: dotY2 },
        ],
        // 箭头尖指向本端词：线离开端点的方向是「端点→控制点」＝(bow, 臂×a)，反过来就是 (−bow, −臂×a)；
        // 不岔开时就是竖直的——底缘出线朝上、顶缘出线朝下（控制臂 a 的反方向）。
        // x 写成 0 − bow 而不是 −bow：bow 为 0 时 −bow 是负零，出来的向量和改动前差一个符号
        heads: [unit({ x: 0 - bow, y: y1 - c1y }), unit({ x: 0 - bow, y: y2 - c2y })],
    };
}

const ARROW_LEN = 10;    // 箭头长度（尖到底边中点）。原 7：用户反馈线从上面连下来、落在字顶的箭头看不清（v5.27.8），v5.27.10 起放大
const ARROW_HALF = 4.5;  // 箭头底边半宽（原 3）：和长度一起放大约 1.4 倍

/** 箭头长度：箭头本体长 ARROW_LEN；出线距是 EP_GAP 就放得下。出线距更小时（顶缘上方空间不足，
 *  topAnchorOffset 收到 6~10）箭头跟着缩成出线距−1——尖都落在缘外 1px，不压进字里 */
export function arrowHeadLength(anchorOffset: number): number {
    return anchorOffset >= EP_GAP ? ARROW_LEN : anchorOffset - 1;
}

/** 箭头三角形：底边中点=线端点 p，尖=p+长度×head（head 取 wordWireGeometry 的 heads，单位向量），
 *  底边半宽 ARROW_HALF；d=尖→底边一端→底边另一端，闭合。渲染层填线色、描 1px 背景色 */
export function arrowHeadPath(p: Pt, head: Pt, length: number): { tip: Pt; base: [Pt, Pt]; d: string } {
    const tip = { x: p.x + length * head.x, y: p.y + length * head.y };
    // 底边方向=head 逆时针转 90°
    const nx = -head.y;
    const ny = head.x;
    const base: [Pt, Pt] = [
        { x: p.x + ARROW_HALF * nx, y: p.y + ARROW_HALF * ny },
        { x: p.x - ARROW_HALF * nx, y: p.y - ARROW_HALF * ny },
    ];
    return { tip, base, d: `M ${tip.x} ${tip.y} L ${base[0].x} ${base[0].y} L ${base[1].x} ${base[1].y} Z` };
}

/** 线中点迷你条锚位（spec §4.5）：left/top=中点（上浮 8px 由 CSS transform 承担）；
 *  距层顶 <40px 翻到线下方（below 变体 translateY(+8px)，防被滚动容器顶裁）。
 *  □5 P2 补：条挂内容坐标随滚动走，上浮 8px+条高 ~28px 后越**滚动视口顶**同样被容器
 *  overflow 裁掉（DOM alive/computed visible 但用户看不见，vision 像素实锤）——below
 *  判定改按 viewTop=scrollTop 与层顶取严：中点离两顶任一 <40px 即翻下方 */
export function toolbarPos(mid: Pt, viewTop = 0): { left: number; top: number; below: boolean } {
    return { left: mid.x, top: mid.y, below: mid.y < Math.max(40, viewTop + 40) };
}

// ---------------------------------------------------------------------------
// 滚动三态 + 线头残端（□4 · spec §4.1.4/§4.2）。双端离屏不画由容器 overflow 裁剪
// 自然涌现（零代码）；本组纯函数锁滚动期 chip 显隐判定与残端锚位/钳制/方向。
// 双 chip 预建：chip 挂层内锚词旁随内容走（位置/方向重画时由内容序定死），
// 滚动事件只剩 rAF 切显隐——线本体与 chip 几何零滚动重算（D1 不破）。
// ---------------------------------------------------------------------------

export type WireViewState =
    | { state: "both" }
    | { state: "none" }
    | { state: "stub"; visibleEnd: 0 | 1; dir: "down" | "up" };

/** 三态判定（spec §4.1.4）：端与视口相交即可见（贴缘/跨缘半截不算离屏——
 *  锚词还有像素在屏上，用户看得见它，不需要 chip 指路）；单端离屏时
 *  dir=离屏端相对可见端的方向（chevron 朝向），两端对称 */
export function wireViewState(
    end1: { top: number; bottom: number },
    end2: { top: number; bottom: number },
    view: { top: number; bottom: number },
): WireViewState {
    const vis = (e: { top: number; bottom: number }) => e.bottom >= view.top && e.top <= view.bottom;
    const v1 = vis(end1);
    const v2 = vis(end2);
    if (v1 && v2) return { state: "both" };
    if (!v1 && !v2) return { state: "none" };
    if (v1) return { state: "stub", visibleEnd: 0, dir: end2.top > view.bottom ? "down" : "up" };
    return { state: "stub", visibleEnd: 1, dir: end1.top > view.bottom ? "down" : "up" };
}

/** 残端 chip 锚位（spec §4.2）：下离屏=锚词底缘+14px；上离屏=顶缘−38px（chip 高~24 含
 *  chevron）；left=锚词中心 x（CSS translateX(-50%) 居中锚定）。
 *  □5 拍板：availAbove=锚词上方可用空间（到上邻块底/层顶），上态且空间 <38px 时
 *  下置到词底+14（与 down 态同位、chevron 仍朝上）——防 chip 越块顶与上一块底边框
 *  贴碰；块级锚不传（骑块顶是块级既有形态，下置会盖块内首行文字） */
export function stubPos(anchor: { cx: number; top: number; bottom: number }, dir: "down" | "up", availAbove = Infinity): { left: number; top: number } {
    if (dir === "up" && availAbove < 38) return { left: anchor.cx, top: anchor.bottom + 14 };
    return dir === "down"
        ? { left: anchor.cx, top: anchor.bottom + 14 }
        : { left: anchor.cx, top: anchor.top - 38 };
}

/** 残端 chip 视口缘让位（□5 拍板）：chip 挂内容坐标随滚动走，锚词恰在视口顶/底缘时
 *  chip 被裁半个——滚动 rAF 里按视口算 marginTop 精确推回缘内（顶越推正/底越推负，
 *  各留 4px 余量；缘内零让位）。chip 高按 ~24 计（视觉 22+热区皮） */
export function stubEdgeShift(chipTop: number, view: { top: number; bottom: number }): number {
    const CHIP_H = 24;
    if (chipTop < view.top) return view.top - chipTop + 4;
    if (chipTop + CHIP_H > view.bottom) return view.bottom - chipTop - CHIP_H - 4;
    return 0;
}

/** 水平矩形（内容坐标；stubAvoidShift/toolbarAvoidShift 的障碍/浮件输入形） */
export interface HRect {
    left: number;
    right: number;
    top: number;
    bottom: number;
}

/** 浮件与障碍的水平重叠判定（垂直相交 + 水平重叠，均严格不等——贴边=恰好留出间隙的分隔） */
function hOverlaps(f: HRect, o: HRect): boolean {
    return f.top < o.bottom && f.bottom > o.top && f.left < o.right && f.right > o.left;
}

/** 残端 chip 水平避让（□5 P1：chip 下置压字）：chip 矩形与障碍（chip 占位带内的文本块
 *  矩形，含窄标题块）垂直相交且水平重叠时，推到障碍联合区间外留 CLEAR 间隙，位移取小侧；
 *  两侧都推不进层内（层缘留 8px 与 clampStubX 同款）→ tight=true 由 CSS 毛玻璃紧凑态兜底
 *  （缩小牺牲可读性、整体半透明双文字互透更难读，vision □5 评审否掉） */
export function stubAvoidShift(chip: HRect, obstacles: HRect[], layerW: number): { dx: number; tight: boolean } {
    const CLEAR = 12;
    const chipW = chip.right - chip.left;
    const inBand = obstacles.filter((o) => chip.top < o.bottom && chip.bottom > o.top);
    if (!inBand.some((o) => hOverlaps(chip, o))) return { dx: 0, tight: false };
    // 联合区间：垂直带内障碍按水平位置排序，间隙容不下 chip（<chipW+2×CLEAR）即连成一段
    // ——避免推出近端障碍又落进远端障碍、或挤进视觉上仍贴字的窄缝
    const spans = inBand.map((o) => ({ left: o.left, right: o.right })).sort((a, b) => a.left - b.left);
    const merged: { left: number; right: number }[] = [];
    for (const s of spans) {
        const last = merged[merged.length - 1];
        if (last && s.left - last.right < chipW + 2 * CLEAR) last.right = Math.max(last.right, s.right);
        else merged.push({ left: s.left, right: s.right });
    }
    // chip 所在段=与 chip 水平重叠的联合段（入段前提已保证存在）
    const seg = merged.find((m) => chip.left < m.right && chip.right > m.left)!;
    const okAt = (dx: number) => {
        const nl = chip.left + dx;
        const nr = chip.right + dx;
        return nl >= 8 && nr <= layerW - 8 && !inBand.some((o) => nl < o.right && nr > o.left);
    };
    const cand: number[] = [];
    const dr = seg.right + CLEAR - chip.left;
    if (okAt(dr)) cand.push(dr);
    const dl = seg.left - CLEAR - chip.right;
    if (okAt(dl)) cand.push(dl);
    if (!cand.length) return { dx: 0, tight: true };
    cand.sort((a, b) => Math.abs(a) - Math.abs(b));
    return { dx: cand[0], tight: false };
}

/** 迷你条避弧水平让位（□5 P2：迷你条与弧交叠）：条与弧 bbox（细线近似为盒，外扩 8px
 *  线宽/视觉余量）相交时推到盒外留 12px，位移取小侧——近垂直弧下移无效只水平让
 *  （vision □5 评审）；layerW 可选，传入时越界侧不可行（层 overflow 裁切比压弧更伤） */
export function toolbarAvoidShift(bar: HRect, arcBox: HRect | null, layerW = Infinity): number {
    if (!arcBox || !hOverlaps(bar, arcBox)) return 0;
    const PAD = 8;
    const CLEAR = 12;
    const box = { left: arcBox.left - PAD, right: arcBox.right + PAD, top: arcBox.top - PAD, bottom: arcBox.bottom + PAD };
    const okAt = (dx: number) => bar.left + dx >= 8 && bar.right + dx <= layerW - 8;
    const cand: number[] = [];
    const dr = box.right + CLEAR - bar.left;
    if (okAt(dr)) cand.push(dr);
    const dl = box.left - CLEAR - bar.right;
    if (okAt(dl)) cand.push(dl);
    if (!cand.length) return 0; // 两侧越层：保持原位（瞬态条可容忍，不硬推）
    cand.sort((a, b) => Math.abs(a) - Math.abs(b));
    return cand[0];
}

/** 残端 chip 水平钳制：中心 x 限制在 [8+半宽, 层宽−8−半宽]，左右留 8px 边距；
 *  层比 chip 还窄（lo≥hi）时贴左——左缘 8px 边距优先，右半溢出由层 overflow 裁 */
export function clampStubX(left: number, halfWidth: number, layerWidth: number): number {
    const lo = 8 + halfWidth;
    const hi = layerWidth - 8 - halfWidth;
    return lo >= hi ? lo : clamp(left, lo, hi);
}

/** chip 方向（内容序定死，与滚动无关）：对端纵向中点在本端下方 → down。
 *  挂「较上端」旁的 chip 显示时必然是下端离屏（下端在视口上方则上端更不可见），
 *  故方向在重画时即可判定；中点相等（同行）兜底 down */
export function stubDir(self: { top: number; bottom: number }, other: { top: number; bottom: number }): "down" | "up" {
    return (other.top + other.bottom) / 2 >= (self.top + self.bottom) / 2 ? "down" : "up";
}
