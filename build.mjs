// 把 js/ 下的 ES 模块按依赖顺序拼成一个普通脚本 js/app.bundle.js
// 用途：直接双击 index.html（file:// 协议）时，浏览器会因为 CORS 拒绝加载 type="module"，
//      页面会「一点反应都没有」。拼成普通脚本后，file:// 和 http:// 都能正常跑。
// 用法：node build.mjs （改完 js/ 里任意文件后重新执行一次）
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('js');
// 顺序 = 依赖顺序，被依赖的排在前面
const ORDER = ['data.js', 'extract.js', 'planner.js', 'recommend.js', 'ontrip.js', 'store.js', 'app.js'];

// 每次构建都换一个版本号和可见的构建时间。
// 页脚会显示这个时间——用户一眼就能看出自己跑的是不是最新版，
// 而不是"我改了代码他却还在看旧缓存"。
const stamp = Date.now().toString(36);
const buildTime = new Date().toLocaleString('zh-CN', { hour12: false });

const parts = [
  '/* 由 build.mjs 自动生成，请勿直接编辑。源码在 js/ 下按模块拆分。 */',
  '(function () {',
  "'use strict';",
  `const BUILD_TAG = ${JSON.stringify(buildTime)};`,
];

for (const file of ORDER) {
  const src = fs.readFileSync(path.join(dir, file), 'utf8');
  const stripped = src
    .replace(/^import\s.*?;\s*$/gm, '')            // 去掉 import
    .replace(/^export\s+(?=(?:const|let|var|function|async|class)\b)/gm, ''); // 去掉 export 前缀
  if (/^\s*(import|export)\s/m.test(stripped)) {
    throw new Error(`${file} 里还有没处理干净的 import/export`);
  }
  parts.push(`\n/* ===== ${file} ===== */\n${stripped.trim()}`);
}

parts.push('})();', '');

const out = parts.join('\n');
const target = path.join(dir, 'app.bundle.js');
fs.writeFileSync(target, out, 'utf8');
console.log(`已生成 ${path.relative(process.cwd(), target)}  ${(out.length / 1024).toFixed(1)} KB`);

// 顺手刷新 index.html 里的资源版本号。
// 不刷的话，浏览器会继续用缓存里的旧 bundle —— 代码明明改了，页面还是老样子，
// 看起来就像"根本没改"。（之前就是靠手动改版本号，经常忘。）
const htmlPath = path.resolve('index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
const before = html;
html = html
  .replace(/(styles\.css\?v=)[\w-]+/g, `$1${stamp}`)
  .replace(/(app\.bundle\.js\?v=)[\w-]+/g, `$1${stamp}`)
  .replace(/(<meta name="build-tag" content=")[^"]*(")/, `$1${buildTime}$2`)
  .replace(/构建 __BUILD_TIME__|构建 [0-9]{4}\/[0-9]{1,2}\/[0-9]{1,2} [0-9:]+/, `构建 ${buildTime}`);
if (html !== before) {
  fs.writeFileSync(htmlPath, html, 'utf8');
  console.log(`index.html 资源版本号 → ${stamp}（构建时间 ${buildTime}）`);
}
