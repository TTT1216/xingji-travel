// 一个 40 行的本地静态服务器，只为让页面有一个"固定的网址"。
//
// 为什么需要它：
//   1. 直接双击 index.html 走的是 file:// 协议，不同浏览器对本地存储的限制不一样；
//   2. 某些预览窗口会给页面一个随机端口，而 IndexedDB / localStorage 是按"源"隔离的，
//      换了端口就等于换了一个收纳盒 —— 上次的行程看起来就"丢了"。
// 固定用 http://127.0.0.1:8123 打开，数据就始终存在同一个盒子里。
//
// 用法：node server.mjs   （默认 8123，可用 PORT=xxxx 覆盖）

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8123;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const filePath = path.join(ROOT, rel);

  // 不让 ../ 跑出项目目录
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, buf) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 Not Found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(buf);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`行迹已启动：http://127.0.0.1:${PORT}/index.html`);
  console.log('（改完 js/ 里的代码后先执行 node build.mjs，再刷新页面）');
});
