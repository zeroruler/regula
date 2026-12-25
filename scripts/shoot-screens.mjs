// 화면(페이지 양식) 미리보기를 찍어 public/img/screens/<id>.jpg에 남긴다. 홈 · 화면 목록 · 주제의 "쓰인 화면"에 쓴다.
// 화면을 더하거나 고치면 npm run build 뒤에 npm run shoot-screens (Playwright 필요: npm i -g playwright)
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch {
  playwright = createRequire(`${execSync('npm root -g').toString().trim()}/`)('playwright');
}
if (!existsSync('dist/previews')) throw new Error('dist/가 없습니다 — npm run build를 먼저 돌려 주세요');
const type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer((req, res) => {
  const p = join('dist', new URL(req.url, 'http://x').pathname.replace(/\.\./g, ''));
  const file = existsSync(p) && !extname(p) ? join(p, 'index.html') : p;
  if (!existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'Content-Type': type[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
}).listen(0);
const port = server.address().port;
mkdirSync('public/img/screens', { recursive: true });
const browser = await playwright.chromium.launch();
await Promise.all(readdirSync('dist/previews').map(async (id) => {
  const page = await browser.newPage({ viewport: { width: 760, height: 570 }, colorScheme: 'light' });
  await page.goto(`http://localhost:${port}/previews/${id}/`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `public/img/screens/${id}.jpg`, type: 'jpeg', quality: 80 });
}));
await browser.close();
server.close();
