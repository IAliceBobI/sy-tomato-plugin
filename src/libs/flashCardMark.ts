// 闪卡认卡·接口问询：这块是不是卡，问内核。番茄、渐进共用（渐进照老样子用相对路径引）。设计稿=01 的 3.1「接口问」，03 修订 3-1 到 3-3。
//
// 为什么要有它：思源 3.9.0 起块上不一定写 custom-riff-decks 了——新机制下制的卡块属性里什么都没有，只有页面标记
// data-flashcard-source（事实 B1）。番茄、渐进里凡是「读 custom-riff-decks 判是不是卡」的地方，在新机制下全认不出卡（事实 B3），
// 这些地方新路上改成问接口。判「是不是卡」也别先看块元素上的属性：官方界面「移除卡」以后，块元素上的 data-flashcard-source="true"
// 会留到文档重渲染为止，先看属性会把一个已经移除的块当成「还是卡」（02 的 28、34 行；03 修订 3-1）——新路只问接口。
//
// ⚠isCardBlockData 给谁用（调用处四行，分三类；依据 01 的 12.5 第 4 条、03 修订 3-2）：
//  · 升级前本来就是问同一个旧接口判卡的，只有 02 的 66 行（getRiffCardsByBlockIDs 取非空卡号，和它的老路一模一样）：
//    两边都调它，它自己判模式，调用处不用包 withV2。
//  · 升级前问的是别的旧接口的，02 的 67 行（getTreeRiffCardsAll(dirID)）：要在调用处包 withV2(问它, 原来的判断)，
//    新路问它、老路照原判断。它顶替不了那个旧接口（不是一个口径），也不是「不用包」：老路问的不是同一个接口，
//    查不成还会抛（getTreeRiffCardsAll 查不成不抛，回已经取到的那些）。
//  · 升级前读 custom-riff-decks 判卡的（02 的 28 行读块元素上的属性、34 行读块属性）：只有新路问它，老路不走它——
//    把原来那句原代码原样包进 withV2 的老路（3.8 及更早行为一行不变的铁律，设计 9.1 第 1 条）。写法范本：annoChatRender.ts 的 setupMakeCard。
//    老路不问它，是因为它问的旧接口跟读属性对不上：①旧接口只认内置卡包，块只在用户自建卡包里时升级前算卡、它不算；
//    ②它查不成会抛错，读块属性那句查不成是被吞成空、照「不是卡」走——断网时讨论区的「制成闪卡」钮原来照出，问它就不出了。
//
// ⚠isCardBlockData 回的是集合（Promise<Set<string>>），空集合也是真值。判「这一个块是不是卡」用 isCardBlock(块号)，它回布尔；
//  一次问一批才用 isCardBlockData，拿到集合以后各自拿块号去 .has()。别把 isCardBlockData 的返回值直接放进 if：
//  `if (await isCardBlockData([id]))` 对普通块（空集合）也成立，类型检查还拦不住。
//
// 走哪条路只问 isV2Active()（flashMode.ts，全插件唯一的判模式的地方），写法照规矩 withV2(新路, 老路)：
//  · 新路（v2-active）：POST /api/flashcard/getSourceBlockIDs {"blockIDs":[…]}，回包 data 里有的就是卡。
//    口径（kernel/flashcard/source_blocks.go:12-40，SQL 在 :21-27）：块上有活卡源、而且至少一张卡是启用状态才回它；不看暂停、搁置——
//    和旧接口回非空卡号的口径大致对得上（对不上的三种见 isCardBlockData 那段）。它一次收得下四万个块号（实测），不用分批；
//    不存在的块号内核悄悄滤掉、不报错。
//    它只在迁移状态 Active 下回结果，别的一律回空（kernel/model/flashcard_v2.go:66-78）——所以不能不判模式就问它，
//    空结果也不能单独当成「不是卡」去清用户数据。
//  · 老路（其余全部：3.8 及更早；3.9.0 的 Legacy、Preparing、LegacyDiverged；探不出来先顶着的占位值）：旧接口
//    /api/riff/getRiffCardsByBlockIDs，取 riffCardID 非空的块。内核给没卡的块补占位条目（riffCardID 是空串，□7），不能看「键在不在」。
//
// 查不成怎么办：抛错，不回空集合。空集合会被调用处当成「这块不是卡」——新路上 ⌘⇧1 会去给一张卡再加卡、批注讨论区的
// 「制成闪卡」钮会冒出来，错了也看不出来（01 的 1.6）。调用处自己接住：本来就有 try/catch 的照旧接（66、67 行本来就有；
// 67、28、34 行只在新路上问它，见上面「给谁用」）。
//  · 新路：传不出去（断网、404，EndpointTransportError）原样往外抛；内核回 code≠0 抛接口层的错（KernelRejected，flashApi.ts 的 v2Data），message 里带内核原话。
//  · 老路：siyuan.call 把断网、code≠0 都吞掉，siyuan.getRiffCardsByBlockIDs 回的就不是 Map——当查失败了，抛。
//    ⚠旧接口一批里混一个不存在的块号，整批回 code:-1「不存在符合条件的内容块」（kernel/api/riff.go 的 getRiffCardsByBlockIDs
//      先过 ValidateFlashcardBlockIDs；fc390 上 3.9.0 实测，3.8.12 读源码同款），老路碰到这种入参会抛。新路不会。
//
// ⚠收数组参数的函数，空数组直接返回、不发请求（01 的 0 节规矩 3）。
// ⚠文件顶层不碰 window、document：番茄的契约测试跑在 node 里，顶层一碰就炸（要用的地方放到函数体里）。
//
// 页面标记那几个函数（看块元素属性认卡、加撤卡后改标记）在 flashCardMarkDom.ts（模块 1），这里原样转出一份，调用处引这一个文件就齐了。
import { siyuan } from "./siyuanApi";
import { withV2 } from "./flashMode";
import { v2Data } from "./flashApi";
import { cardMarkOf } from "./flashCardMarkDom";

// 模块 1 的页面标记函数，原样转出。不另包一层：cardBlockSelector 要每次用的时候现取（判法跟着模式的结论走，会变），
// 包成常量就把它冻住了。
export { cardBlockSelector, cardMarkOf, isCardBlockEl, syncCardMark } from "./flashCardMarkDom";

const SOURCE_URL = "/api/flashcard/getSourceBlockIDs";

/** 块号去重、丢掉空串（和接口层的 cleanIDs 一个规矩）。空串发给旧接口会让整批被拒，新接口倒不在乎。 */
function cleanBlockIDs(blockIDs?: readonly string[] | null): string[] {
    return [...new Set((blockIDs ?? []).filter(id => typeof id === "string" && id !== ""))];
}

/** 新路：问 /api/flashcard/getSourceBlockIDs。只在 v2-active 下调（调用处包在 withV2 里，withV2 判过模式才走到这）。
 *  取 data 走接口层的 v2Data：内核回 code≠0 它就抛（抛的是接口层的 KernelRejected，不另拼一个普通 Error）。 */
async function cardBlocksViaV2(ids: string[]): Promise<Set<string>> {
    const data = await v2Data(SOURCE_URL, { blockIDs: ids });
    // 不回空集合：内核没好好答的时候，空集合会被调用处当成「都不是卡」
    if (!Array.isArray(data)) throw new Error(`${SOURCE_URL} 回包的 data 不是数组（收到的是 ${typeof data}）`);
    return new Set(data.filter((id): id is string => typeof id === "string" && id !== ""));
}

/** 老路：问旧接口 /api/riff/getRiffCardsByBlockIDs，取 riffCardID 非空的块。
 *  内核给没卡的块补一条占位条目（riffCardID 是空串，□7），所以不能看「键在不在」，要看卡号是不是空的。
 *  ⚠只认内置卡包里的卡：旧接口写死了在内置卡包里找（kernel/model/flashcard.go 的 GetFlashcardsByBlockIDs，
 *  v3.8.12 :155-187、v3.9.0 :181-213），不在内置卡包里的块一律回占位。块只在用户自建卡包里时，升级前读 custom-riff-decks
 *  属性算卡，这里不算。 */
async function cardBlocksViaLegacy(ids: string[]): Promise<Set<string>> {
    const byBlock = await siyuan.getRiffCardsByBlockIDs(ids);
    // siyuan.call 把断网、code≠0 都吞掉，回 undefined/null，getRiffCardsByBlockIDs 跟着回 undefined——不是 Map 就是没查成
    if (!byBlock || typeof byBlock.entries !== "function") {
        throw new Error("按块查卡失败：旧接口 /api/riff/getRiffCardsByBlockIDs 没回结果（断网，或者内核回了 code≠0——比如一批里有块号不存在的块）");
    }
    return new Set(
        [...byBlock.entries()]
            .filter(([, cards]) => (cards ?? []).some(card => !!card?.riffCardID))
            .map(([id]) => id),
    );
}

/** 这些块里哪些是卡，回块号的集合。自己判模式，走哪条路跟着模式走。调用处分三类（文件头「给谁用」）：
 *  · 升级前本来就是问同一个旧接口的（只有 02 的 66 行）：两边都调它，调用处不用包 withV2；
 *  · 升级前问的是别的旧接口的（02 的 67 行）：要在调用处包 withV2(问它, 原来的判断)，它顶替不了那个旧接口；
 *  · 升级前读 custom-riff-decks 判卡的（02 的 28、34 行）：只有新路问它，老路照原来读属性的代码。
 *  v2-active 走 /api/flashcard/getSourceBlockIDs，其余走旧接口 getRiffCardsByBlockIDs 取 riffCardID 非空的。
 *  空数组回空集合、不发请求；空串丢掉、重复的只留一个。
 *  ⚠回的是集合，空集合也是真值：判单个块用 isCardBlock，别把这里的返回值直接放进 if（见文件头）。
 *  查不成抛错、不回空集合（见文件头）。口径两边大致对得上：块上有卡就算，暂停、搁置中的也算。
 *  对不上的三种：①②是 v2-active 下必须走新接口的理由；③是老路和升级前读属性不一样的地方——
 *  ①「新接口独制、没进内置复习集」的卡，旧接口看不见；
 *  ②官方界面「取消制卡」（新接口 createQuickSources 的 toggle）以后的块，新接口不认了，旧接口对旧接口加的卡仍回卡号（事实 B4 后半句）；
 *  ③块只在用户自建卡包里时，老路不算卡（旧接口只认内置卡包，见 cardBlocksViaLegacy）；升级前读 custom-riff-decks 属性是算卡的。
 *    所以它顶替不了读属性的老路：升级前读属性判卡的调用处，3.8 上照原代码走，不问它。 */
export async function isCardBlockData(blockIDs: string[]): Promise<Set<string>> {
    const ids = cleanBlockIDs(blockIDs);
    if (ids.length === 0) return new Set();     // 先判空再去问模式：空数组连探针都不发
    return withV2(() => cardBlocksViaV2(ids), () => cardBlocksViaLegacy(ids));
}

/** 单个块号是不是卡，回布尔。里面走 isCardBlockData 再拿块号去 .has()：判单个块的调用处用它，不用自己写那一句，
 *  也就忘不掉（isCardBlockData 回的是集合，空集合也是真值，直接放进 if 的话普通块也算「是卡」，类型检查拦不住）。
 *  走哪条路跟着模式走，口径同 isCardBlockData；调用处怎么分流也同它（文件头「给谁用」）。
 *  空块号回 false、不发请求；查不成把错原样往外抛（同 isCardBlockData，调用处自己接）。 */
export async function isCardBlock(blockID: string): Promise<boolean> {
    if (!blockID) return false;
    return (await isCardBlockData([blockID])).has(blockID);
}

/** 单个块元素算不算卡：先看元素上的两个属性，两个都没有再问接口。
 *  cardMarkOf 答 "true" 或 "legacy" 就是卡，答 "false" 就不是——这三种不发请求；
 *  答 "none"（两个属性都没有：3.8 页面上的普通块、接口刚加了卡文档还没重开、嵌入块里的卡；按老判据时的 "false"、只有 pending 的
 *  也照「没有」答）才拿元素自己的 data-node-id 去问接口，走哪条路跟着模式走。
 *  块号只认元素自己的，不往上找祖先；传 null、或者元素没有 data-node-id，回 false、不发请求。
 *  这次没有任何调用方用它：判「是不是卡」的调用处新路上只问接口（按块号用 isCardBlock）、不先看块元素上的属性（03 修订 3-1），
 *  3.8 上照原代码（见文件头「给谁用」）。函数照设计留着。 */
export async function isCardBlockAsync(el: Element | null): Promise<boolean> {
    const mark = cardMarkOf(el);
    if (mark === "true" || mark === "legacy") return true;
    if (mark === "false") return false;
    const id = el && typeof el.getAttribute === "function" ? el.getAttribute("data-node-id") ?? "" : "";
    if (!id) return false;
    return isCardBlock(id);
}
