// Tạo ảnh chia sẻ link (og:image) cho mọi trang: chạy `astro dev`, mở /og/ lấy danh sách khoá,
// rồi chụp từng thẻ /og/<khoá>/ (1200×630) bằng Edge/Chrome chạy ngầm ra src/assets/og/<khoá>.png.
// Dùng: npm run og            (tạo lại tất cả)
//       npm run og -- blog cv (chỉ tạo các khoá được kể tên)
// Trình duyệt: đặt biến CHROME nếu không tìm thấy tự động.
import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const PORT = 4330;
const OUT = resolve('src/assets/og');

const candidates = [
  process.env.CHROME,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error('Không tìm thấy Chrome/Edge. Đặt biến CHROME trỏ tới file chạy của trình duyệt.');
  process.exit(1);
}

const dev = spawn('npx', ['astro', 'dev', '--port', String(PORT)], { shell: true, stdio: 'ignore' });
const stop = () => {
  // Trên Windows phải tắt cả cây tiến trình, không thì astro dev vẫn chạy
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(dev.pid), '/t', '/f'], { stdio: 'ignore' });
  else dev.kill();
};

try {
  // Chờ server lên (tối đa 60 giây) rồi đọc danh sách khoá
  let html = '';
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(`http://localhost:${PORT}/og/`);
      if (res.ok) {
        html = await res.text();
        break;
      }
    } catch {}
    if (i > 120) throw new Error('astro dev không chạy được');
    await new Promise((r) => setTimeout(r, 500));
  }
  const all = JSON.parse(html.match(/<script type="application\/json" id="og-keys">(.*?)<\/script>/s)[1]);
  const only = process.argv.slice(2);
  const keys = only.length ? all.filter((k) => only.includes(k)) : all;

  mkdirSync(OUT, { recursive: true });
  // Chạy hết thì xoá ảnh của trang không còn nữa
  if (!only.length) {
    for (const f of readdirSync(OUT)) {
      if (f.endsWith('.png') && !all.includes(f.slice(0, -4))) {
        rmSync(resolve(OUT, f));
        console.log(`Xoá ${f} (không còn trang này)`);
      }
    }
  }

  for (const key of keys) {
    const url = `http://localhost:${PORT}/og/${key}/`;
    // Mở trước một lần cho Vite dựng xong trang và ảnh, lần chụp sau mới nhanh
    await fetch(url);
    const file = resolve(OUT, `${key}.png`);
    execFileSync(browser, [
      '--headless',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      '--virtual-time-budget=10000',
      `--screenshot=${file}`,
      url,
    ], { stdio: 'ignore' });
    console.log(`${key}.png (${Math.round(statSync(file).size / 1024)} KB)`);
  }
  console.log(`Xong ${keys.length} ảnh trong ${OUT}`);
} finally {
  stop();
}
