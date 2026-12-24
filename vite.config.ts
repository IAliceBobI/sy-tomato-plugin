import { resolve } from "path";
import { defineConfig, type Plugin, type Rolldown } from "vite";
import minimist from "minimist";
import { viteStaticCopy } from "vite-plugin-static-copy";
import livereload from "rollup-plugin-livereload";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import fg from "fast-glob";

const args = minimist(process.argv.slice(2));
const isWatch = args.watch || args.w || false;
// const devDistDir = "./dev";
// const distDir = isWatch ? devDistDir : "./dist";
// console.info("isWatch=>", isWatch);
// console.info("distDir=>", distDir);
const devDistDir = process.env.SYPLUGINDIR ? process.env.SYPLUGINDIR + "/sy-tomato-plugin" : "build";
const distDir = devDistDir;

// 产物只能是单文件的第二道闸。下面 output 里的 codeSplitting: false 拦的是「被拆包」，但有一种情况它拦不住——Rolldown 照样会
// 另吐一个分块文件：几处懒导入各自牵进一个模块、这些模块和引用方绕成循环、而那几句懒导入所在的代码在这个插件里没人用、
// 被整个裁掉的时候（2026-12-19 实证：仿写、工作台的产物里多出 flashApi-*.cjs——里面是番茄共享库的 flashMode、flashCardMarkDom，
// 入口里搜不到它的文件名，是个没人加载的死文件；番茄、渐进里那段代码有人用，就不出）。这里在写盘前看一眼：入口没引用到的
// 分块直接丢掉；入口真引用到了分块＝还是被拆包了，让构建报错停下，别把一个装不上的插件发出去。
function singleFileOnly(): Plugin {
  return {
    name: "sy-single-file-only",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const chunks = Object.values(bundle).filter((item): item is Rolldown.OutputChunk => item.type === "chunk");
      const entries = chunks.filter((chunk) => chunk.isEntry);
      for (const chunk of chunks) {
        if (chunk.isEntry) continue;
        if (entries.some((entry) => entry.code.includes(chunk.fileName))) {
          this.error(`产物被拆包了：入口引用到了分块 ${chunk.fileName}。思源只把 index.js 发给前端，分块拿不到、插件装不上`);
        }
        delete bundle[chunk.fileName];
      }
    },
  };
}

export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },

  plugins: [
    svelte(),
    singleFileOnly(),
    viteStaticCopy({
      targets: [
        {
          src: "./README*.md",
          dest: "./",
        },
        {
          src: "./icon.png",
          dest: "./",
        },
        {
          src: "./preview.png",
          dest: "./",
        },
        {
          // 群组二维码（QQ 频道 + 飞书群合并压缩图，tools/gen-group-qr.mjs 生成）
          src: "./group-qr.png",
          dest: "./",
        },
        {
          src: "./plugin.json",
          dest: "./",
        },
        {
          // 到点提示音（□2：URL 优先用户自定义，留空回落这枚内置音）
          src: "./audio/*.mp3",
          dest: "./audio/",
        },
        {
          // 速记器小窗静态页（quicknote □1）：内核静态服务直出，回传走同 origin BroadcastChannel
          src: "./src/quicknote/quicknote.html",
          dest: "./quicknote/",
        },
        {
          // AI 工具使用文档（ai-agent □4）：skills 工具 ?raw 内联是主通道，此拷贝给
          // 静态可见性（用户/浏览器可直接读 /plugins/sy-tomato-plugin/skills/SKILL.md）
          src: "./src/agentSkills/*.md",
          dest: "./skills/",
        },
      ],
    }),
  ],

  // https://github.com/vitejs/vite/issues/1930
  // https://vitejs.dev/guide/env-and-mode.html#env-files
  // https://github.com/vitejs/vite/discussions/3058#discussioncomment-2115319
  // 在这里自定义变量
  define: {
    "process.env.DEV_MODE": `"${isWatch}"`,
    "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV),
  },

  build: {
    // 输出路径
    outDir: distDir,
    emptyOutDir: false,

    // 构建后是否生成 source map 文件
    sourcemap: false,

    // 设置为 false 可以禁用最小化混淆
    // 或是用来指定是应用哪种混淆器
    // boolean | 'terser' | 'esbuild'
    minify: isWatch ? false : "esbuild",

    lib: {
      // Could also be a dictionary or array of multiple entry points
      entry: resolve(import.meta.dirname, "src/index.ts"),
      // the proper extensions will be added
      fileName: "index",
      formats: ["cjs"],
    },

    rollupOptions: {
      plugins: [
        ...(isWatch
          ? [
            livereload(devDistDir),
            {
              //监听静态资源文件
              name: "watch-external",
              async buildStart() {
                const files = await fg([
                  // "./README*.md",
                  "./plugin.json",
                ]);
                for (const file of files) {
                  this.addWatchFile(file);
                }
              },
            },
          ]
          : [
            // zipPack({
            //   inDir: "./dist",
            //   outDir: "./",
            //   outFileName: "package.zip",
            // }),
          ]),
      ],

      // CJS 单产物无分包：动态导入一律内联（惰性求值语义保留），该告警恒为噪音
      // （annoCollect 对 unlockDialog 动态导入=纯函数层与 svelte 组件链解耦，属刻意模式）
      onwarn(warning, warn) {
        if (warning.code === "INEFFECTIVE_DYNAMIC_IMPORT") return;
        warn(warning);
      },

      // make sure to externalize deps that shouldn't be bundled
      // into your library
      external: ["siyuan", "process", "fs", "fs/promises", "os", "path", "util", "child_process"],

      output: {
        exports: "named",
        entryFileNames: "[name].js",
        // 产物只能是单文件：思源内核只把 index.js 和 kernel.js 发给前端，拆出去的分块浏览器拿不到，
        // require("./xxx.cjs") 取回 undefined、整个插件挂不上（12-15 实证：refDocUtils 里处在循环依赖上的
        // 懒导入被 Rolldown 拆成了 Events-*.cjs、flashMode-*.cjs）。Rolldown 默认拆包（codeSplitting 默认 true），
        // 以前没拆只是碰巧，这里明写关掉；关掉以后还剩的那一种情况由上面的 singleFileOnly 兜着。
        codeSplitting: false,
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === "style.css") {
            return "index.css";
          }
          return assetInfo.name;
        },
      },
    },
  },
});
