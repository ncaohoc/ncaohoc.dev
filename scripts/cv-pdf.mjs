// Xuất trang CV ra PDF: chạy bản build bằng `astro preview`, rồi in trang /cv/ bằng
// Chrome hoặc Edge chạy ngầm (headless). Kết quả nằm ở public/cv/, nút "Download PDF" trỏ vào đó.
// Dùng: npm run cv:pdf   (lệnh này build trước rồi mới in)
// Trình duyệt: đặt biến CHROME nếu không tìm thấy tự động.
import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const PORT = 4329;
const OUT = resolve('public/cv/Hoc_Nguyen_Unity_Game_Developer_CV.pdf');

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

const preview = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { shell: true, stdio: 'ignore' });
const stop = () => {
  // Trên Windows phải tắt cả cây tiến trình, không thì astro preview vẫn chạy
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(preview.pid), '/t', '/f'], { stdio: 'ignore' });
  else preview.kill();
};

try {
  // Chờ server lên (tối đa 30 giây)
  const url = `http://localhost:${PORT}/cv/`;
  for (let i = 0; ; i++) {
    try {
      if ((await fetch(url)).ok) break;
    } catch {}
    if (i > 60) throw new Error('astro preview không chạy được');
    await new Promise((r) => setTimeout(r, 500));
  }
  mkdirSync(resolve('public/cv'), { recursive: true });
  execFileSync(browser, [
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=8000',
    `--print-to-pdf=${OUT}`,
    url,
  ], { stdio: 'ignore' });
  console.log(`Đã xuất ${OUT} (${Math.round(statSync(OUT).size / 1024)} KB)`);
} finally {
  stop();
}
