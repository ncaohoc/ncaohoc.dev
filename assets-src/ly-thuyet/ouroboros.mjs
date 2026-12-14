// Sinh con rắn Ouroboros phong cách gốm Hy Lạp cổ đại cho bài ly-thuyet-tro-choi-va-ai.
// Chạy: node assets-src/ly-thuyet/ouroboros.mjs
// Ra hai file: src/assets/uploads/ly-thuyet-ouroboros.svg (ảnh trong bài, 1200x640)
//              src/assets/uploads/ly-thuyet-ouroboros-og.svg (ảnh thẻ og, 520x580)
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

// Bảng màu thống nhất của site (không dùng màu ngoài bảng này)
const C = {
  bg: '#f4f2ee',
  white: '#ffffff',
  ink: '#17202b',
  navy: '#1f3a5a',
  teal: '#1d7563',
  tealLight: '#3fa38a',
  mint: '#bfe3d6',
  sand: '#e8d9b8',
  sandDark: '#d4bf92',
  ochre: '#8a6d2f',
  red: '#b42a22',
  gray: '#5b6573',
};

const f = (n) => (Math.round(n * 10) / 10).toString();
const rad = (d) => (d * Math.PI) / 180;

// Bộ lọc bóng đổ mềm và dải màu dùng chung cho cả hai phiên bản
function defs(prefix) {
  return `<defs>
    <!-- bóng đổ mềm cho vòng rắn và vành gốm -->
    <filter id="${prefix}-sh-snake" x="-15%" y="-15%" width="130%" height="135%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/>
      <feOffset dy="6" result="o"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.125  0 0 0 0 0.17  0 0 0 0.15 0" result="s"/>
      <feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <!-- bóng đổ nhẹ cho thẻ nội dung -->
    <filter id="${prefix}-sh-card" x="-12%" y="-18%" width="124%" height="145%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b"/>
      <feOffset dy="5" result="o"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.125  0 0 0 0 0.17  0 0 0 0.10 0" result="s"/>
      <feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <!-- chuyển sắc thẻ tối từ navy sang ink -->
    <linearGradient id="${prefix}-g-ink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${C.navy}"/>
      <stop offset="100%" stop-color="${C.ink}"/>
    </linearGradient>
    <!-- vầng sáng ấm kiểu đĩa gốm ở tâm vòng -->
    <radialGradient id="${prefix}-g-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${C.white}" stop-opacity="0.72"/>
      <stop offset="72%" stop-color="${C.bg}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${C.bg}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

// Vẽ vành hoa văn chữ Hy Lạp (meander / Greek key) chạy tròn khép kín quanh tâm (cx, cy).
// Mỗi ô chữ chạy theo lưới 6 bước góc × 4 bước bán kính, giữ nét và khe hở đều tăm tắp.
function greekMeanderRing(cx, cy, rInner, rOuter, cells) {
  const rMid = (rInner + rOuter) / 2;
  const step = (2 * Math.PI) / cells;
  const pt = (r, a) => `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`;
  const startAngle = -Math.PI / 2; // bắt đầu từ đỉnh 12 giờ cho cân xứng

  const segs = [];
  for (let i = 0; i < cells; i++) {
    const a0 = startAngle + i * step;
    const a2 = a0 + (step * 2) / 6;
    const a4 = a0 + (step * 4) / 6;
    const a6 = a0 + step;
    if (i === 0) {
      segs.push(`M${pt(rInner, a0)}`);
    }
    segs.push(`L${pt(rOuter, a0)}`);
    segs.push(`A${f(rOuter)} ${f(rOuter)} 0 0 1 ${pt(rOuter, a4)}`);
    segs.push(`L${pt(rMid, a4)}`);
    segs.push(`A${f(rMid)} ${f(rMid)} 0 0 0 ${pt(rMid, a2)}`);
    segs.push(`L${pt(rInner, a2)}`);
    segs.push(`A${f(rInner)} ${f(rInner)} 0 0 1 ${pt(rInner, a6)}`);
  }
  segs.push('Z');

  // Nền vành đất sét nhạt + vòng nét kép kiểu miệng bình gốm + hoa văn chữ Hy Lạp
  const bandR = (rInner + rOuter) / 2;
  const bandW = rOuter - rInner + 11;
  const rIn1 = rInner - 3.5;
  const rIn2 = rInner - 6.2;
  const rOut1 = rOuter + 3.5;
  const rOut2 = rOuter + 6.2;

  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${f(bandR)}" fill="none" stroke="${C.sand}" stroke-width="${f(bandW)}" stroke-opacity="0.34"/>
    <circle cx="${cx}" cy="${cy}" r="${f(rIn2)}" fill="none" stroke="${C.ochre}" stroke-width="1.3" stroke-opacity="0.65"/>
    <circle cx="${cx}" cy="${cy}" r="${f(rIn1)}" fill="none" stroke="${C.ochre}" stroke-width="0.9" stroke-opacity="0.5"/>
    <path d="${segs.join('')}" fill="none" stroke="${C.ochre}" stroke-width="1.75" stroke-linejoin="miter" stroke-miterlimit="4" stroke-opacity="0.88"/>
    <circle cx="${cx}" cy="${cy}" r="${f(rOut1)}" fill="none" stroke="${C.ochre}" stroke-width="0.9" stroke-opacity="0.5"/>
    <circle cx="${cx}" cy="${cy}" r="${f(rOut2)}" fill="none" stroke="${C.ochre}" stroke-width="1.3" stroke-opacity="0.65"/>
  </g>`;
}

// Vòng nét kép và vòng chấm kiểu lòng đĩa kylix Hy Lạp bao quanh chữ ở tâm
function innerPotteryRim(cx, cy, rOuter, dotCount) {
  const dots = [];
  const rDot = rOuter - 9.5;
  for (let i = 0; i < dotCount; i++) {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / dotCount;
    dots.push(
      `<circle cx="${f(cx + rDot * Math.cos(a))}" cy="${f(cy + rDot * Math.sin(a))}" r="1.55" fill="${C.ochre}" fill-opacity="0.62"/>`
    );
  }
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${f(rOuter)}" fill="none" stroke="${C.sandDark}" stroke-width="1.4" stroke-opacity="0.85"/>
    <circle cx="${cx}" cy="${cy}" r="${f(rOuter - 3.6)}" fill="none" stroke="${C.ochre}" stroke-width="0.9" stroke-opacity="0.48"/>
    ${dots.join('\n    ')}
  </g>`;
}

// Vẽ con rắn Ouroboros kiểu gốm Hy Lạp hình đen (black-figure) kết hợp nhị nguyên Chrysopoeia của Cleopatra:
// nửa đầu (cổ đến 6 giờ) màu ink đậm khắc vảy cát, nửa sau (6 giờ đến chóp đuôi) màu teal đậm khắc vảy mint.
// Thân đi ngược chiều kim đồng hồ từ cổ ra đuôi để con rắn bò theo chiều kim đồng hồ, ngậm đuôi mình.
function snake(cx, cy, R, W, prefix) {
  const neck = -106; // góc cổ (độ), đặt đầu rắn cân giữa đỉnh 12 giờ
  const span = 344; // chiều dài thân theo góc để đuôi chui gọn vào sâu trong họng
  const L = rad(span) * R;
  const splitS = 0.476; // điểm chuyển màu nửa thân ở đúng đáy 6 giờ (góc +90°)
  const N = 420;

  // bề rộng thân theo s (0 = cổ, 1 = chóp đuôi): phần cuối thon mượt nhưng vẫn rõ khối khi vào miệng
  const width = (s) => {
    if (s < 0.64) return W;
    const t = (s - 0.64) / 0.36;
    return W + (4.2 - W) * (t * t * (3 - 2 * t));
  };

  // chuyển toạ độ thân (s dọc thân, v lệch bán kính: + ra ngoài lưng, - vào trong bụng) sang (x, y)
  const at = (s, v) => {
    const th = rad(neck) - (s * L) / R;
    return [cx + (R + v) * Math.cos(th), cy + (R + v) * Math.sin(th)];
  };

  // tạo đường bao khép kín của một đoạn thân từ sA đến sB giữa hai mép vLow(s) và vHigh(s)
  const ribbonPath = (sA, sB, vHigh, vLow, steps = 180) => {
    const hi = [];
    const lo = [];
    for (let i = 0; i <= steps; i++) {
      const s = sA + ((sB - sA) * i) / steps;
      hi.push(at(s, vHigh(s)));
      lo.push(at(s, vLow(s)));
    }
    return (
      'M' +
      hi.map((p) => `${f(p[0])} ${f(p[1])}`).join('L') +
      'L' +
      lo.reverse().map((p) => `${f(p[0])} ${f(p[1])}`).join('L') +
      'Z'
    );
  };

  // tạo một đường nét mảnh chạy dọc thân theo hàm lệch vFn(s)
  const curvePath = (sA, sB, vFn, steps = 160) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const s = sA + ((sB - sA) * i) / steps;
      pts.push(at(s, vFn(s)));
    }
    return 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L');
  };

  // chia dải bụng (vùng trong chiếm 24% bề rộng) và vùng lưng có vảy (76% bề rộng ngoài)
  const bellyTop = (s) => -width(s) * 0.26;
  const bodyOuter = (s) => width(s) / 2;
  const bodyInner = (s) => -width(s) / 2;

  const bodyParts = [];

  // 1) Hai nửa khối thân đặc kiểu Chrysopoeia (nửa ink hình đen, nửa teal gốm cổ)
  const firstHalfPath = ribbonPath(0, splitS, bodyOuter, bodyInner, 220);
  const secondHalfPath = ribbonPath(splitS, 1, bodyOuter, bodyInner, 220);
  const fullOutlinePath = ribbonPath(0, 1, bodyOuter, bodyInner, N);

  bodyParts.push(`<path d="${firstHalfPath}" fill="${C.ink}"/>`);
  bodyParts.push(`<path d="${secondHalfPath}" fill="${C.teal}"/>`);

  // 2) Dải bụng cát ấm chạy liên tục mép trong toàn thân rắn tới tận chóp đuôi trong miệng
  const bellyFirst = ribbonPath(0.0, splitS, bellyTop, (s) => -width(s) / 2 + 1.1, 160);
  const bellySecond = ribbonPath(splitS, 0.99, bellyTop, (s) => -width(s) / 2 + 1.1, 160);
  bodyParts.push(`<path d="${bellyFirst}" fill="${C.sandDark}"/>`);
  bodyParts.push(`<path d="${bellySecond}" fill="${C.sand}"/>`);

  // Đường khắc phân tách dải bụng và lưng + đường sáng mảnh chạy dọc sống lưng
  bodyParts.push(
    `<path d="${curvePath(0.0, 0.98, bellyTop, 260)}" fill="none" stroke="${C.ink}" stroke-width="1.5"/>`
  );
  bodyParts.push(
    `<path d="${curvePath(0.014, splitS - 0.008, (s) => width(s) * 0.41, 140)}" fill="none" stroke="${C.sand}" stroke-width="1.2" stroke-opacity="0.72"/>`
  );
  bodyParts.push(
    `<path d="${curvePath(splitS + 0.008, 0.97, (s) => width(s) * 0.41, 140)}" fill="none" stroke="${C.mint}" stroke-width="1.35" stroke-opacity="0.88"/>`
  );

  // 3) Nét ngang chia vảy bụng đều đặn dọc mép trong
  const bellyStep = 7.6 / L;
  const bellyTicksInk = [];
  const bellyTicksTeal = [];
  for (let s = 0.016; s < 0.93; s += bellyStep) {
    if (Math.abs(s - splitS) < 0.012) continue;
    const p1 = at(s, -width(s) / 2 + 1.2);
    const p2 = at(s, bellyTop(s));
    const seg = `M${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}`;
    if (s < splitS) bellyTicksInk.push(seg);
    else bellyTicksTeal.push(seg);
  }
  bodyParts.push(
    `<path d="${bellyTicksInk.join('')}" fill="none" stroke="${C.ink}" stroke-width="1.15" stroke-opacity="0.72"/>`
  );
  bodyParts.push(
    `<path d="${bellyTicksTeal.join('')}" fill="none" stroke="${C.teal}" stroke-width="1.15" stroke-opacity="0.65"/>`
  );

  // 4) Vảy rắn khắc bằng nét cung bán nguyệt đều xếp so le kiểu gốm Hy Lạp hình đen
  const scalePitch = 6.4 / L;
  const scalesFirst = [];
  const scalesSecond = [];

  // Vẽ một cung vảy bán nguyệt tròn đều bằng đường cong Bézier bậc ba (kappa = 0.5523) hướng về phía đuôi (+s)
  const scaleArc = (sCenter, vCenter, sRad, vRad) => {
    const k = 0.5523;
    const p0 = at(sCenter, vCenter + vRad);
    const c1 = at(sCenter + sRad * k, vCenter + vRad);
    const c2 = at(sCenter + sRad, vCenter + vRad * k);
    const p1 = at(sCenter + sRad, vCenter);
    const c3 = at(sCenter + sRad, vCenter - vRad * k);
    const c4 = at(sCenter + sRad * k, vCenter - vRad);
    const p2 = at(sCenter, vCenter - vRad);
    return `M${f(p0[0])} ${f(p0[1])}C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p1[0])} ${f(p1[1])}C${f(c3[0])} ${f(c3[1])} ${f(c4[0])} ${f(c4[1])} ${f(p2[0])} ${f(p2[1])}`;
  };

  let rowIdx = 0;
  for (let s = 0.022; s < 0.895; s += scalePitch, rowIdx++) {
    // chừa khe gọn hai bên đai chuyển màu ở đáy 6 giờ
    if (Math.abs(s - splitS) < 0.016) continue;
    const w = width(s);
    const vMin = bellyTop(s) + 1.8;
    const vMax = w * 0.375;
    const band = vMax - vMin;
    if (band < 3.6) continue;

    // xếp so le kiểu vảy cá gốm cổ: hàng chẵn 3 vảy, hàng lẻ 2 vảy lồng vào khe giữa, thu gọn dần về đuôi
    let centers;
    let vRad;
    if (band > 15.5) {
      centers = rowIdx % 2 === 0 ? [1 / 6, 3 / 6, 5 / 6] : [2 / 6, 4 / 6];
      vRad = (band / 6) * 0.88;
    } else if (band > 8.5) {
      centers = rowIdx % 2 === 0 ? [0.27, 0.73] : [0.5];
      vRad = (band / 4) * 0.86;
    } else {
      if (rowIdx % 2 === 1) continue; // giãn thưa ở chóp đuôi mảnh để nét cung luôn thoáng
      centers = [0.5];
      vRad = band * 0.42;
    }
    const sRad = Math.min(scalePitch * 0.82, (vRad * 1.18) / L);
    const target = s < splitS ? scalesFirst : scalesSecond;

    for (const frac of centers) {
      target.push(scaleArc(s, vMin + frac * band, sRad, vRad));
    }
  }

  bodyParts.push(
    `<path d="${scalesFirst.join('')}" fill="none" stroke="${C.sand}" stroke-width="1.35" stroke-linecap="round" stroke-opacity="0.88"/>`
  );
  bodyParts.push(
    `<path d="${scalesSecond.join('')}" fill="none" stroke="${C.mint}" stroke-width="1.35" stroke-linecap="round" stroke-opacity="0.9"/>`
  );

  // 5) Đai gốm chuyển sắc ở điểm 6 giờ (phân định hai nửa sáng-tối kiểu Chrysopoeia)
  const seamBand = ribbonPath(splitS - 0.008, splitS + 0.008, bodyOuter, bodyInner, 10);
  const [smOut1, smIn1] = [at(splitS - 0.008, bodyOuter(splitS)), at(splitS - 0.008, bodyInner(splitS))];
  const [smOut2, smIn2] = [at(splitS + 0.008, bodyOuter(splitS)), at(splitS + 0.008, bodyInner(splitS))];
  bodyParts.push(`<path d="${seamBand}" fill="${C.sand}"/>`);
  bodyParts.push(
    `<path d="M${f(smOut1[0])} ${f(smOut1[1])}L${f(smIn1[0])} ${f(smIn1[1])}M${f(smOut2[0])} ${f(smOut2[1])}L${f(smIn2[0])} ${f(smIn2[1])}" fill="none" stroke="${C.ink}" stroke-width="1.8"/>`
  );
  // ba chấm trang trí kiểu đai bình gốm trên vòng chuyển màu
  for (const frac of [-0.26, 0.06, 0.32]) {
    const [dx, dy] = at(splitS, width(splitS) * frac);
    bodyParts.push(`<circle cx="${f(dx)}" cy="${f(dy)}" r="1.8" fill="${C.red}"/>`);
  }

  // 6) Đường viền bao ngoài sắc nét thống nhất cả hai nửa thân
  bodyParts.push(
    `<path d="${fullOutlinePath}" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`
  );

  // Đầu rắn Hy Lạp cổ (bỏ bờm, sừng, mũi xoắn kiểu Viking):
  // gốc ở cổ at(0,0), xoay -8° để trục miệng hướng thẳng đón trọn đoạn đuôi đang cong đi vào.
  const [nx, ny] = at(0, 0);
  const rot = neck + 90 + 8;
  const sc = f(W / 40);

  // Lớp sau đầu (vẽ TRƯỚC thân): vòm họng tối và hàm dưới đỡ gọn mép dưới thân đuôi
  const headBack = `
  <g transform="translate(${f(nx)} ${f(ny)}) rotate(${rot}) scale(${sc})">
    <!-- khoang họng tối đón đuôi chui sâu vào giữa hàm -->
    <path d="M18 -5L59 -3Q52 4 56 12L18 16Z" fill="${C.ink}"/>
    <!-- hàm dưới thon gọn kiểu rắn gốm Hy Lạp, ôm sát theo chiều cong của đuôi -->
    <path d="M-8 14C16 14 40 12 58 10.5C68 10 74.5 11 77.5 13.5C78.5 16.5 73.5 20.5 63 22C45 24.5 18 24.5 -10 20Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- đường khắc sáng mảnh dọc viền cằm kiểu black-figure -->
    <path d="M4 19C26 19.8 48 18.8 68.5 16" fill="none" stroke="${C.sandDark}" stroke-width="1.5" stroke-linecap="round"/>
    <!-- răng nhỏ hàm dưới đỡ mặt dưới đuôi -->
    <path d="M58 10.5L61 5L64 11Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>
  </g>`;

  // Lớp trước đầu (vẽ SAU thân): sọ rắn Hy Lạp, mắt tròn kiểu gốm cổ, nanh trên cắn phủ lên giữa đuôi
  const headFront = `
  <g transform="translate(${f(nx)} ${f(ny)}) rotate(${rot}) scale(${sc})">
    <!-- sọ và hàm trên thuôn thanh thoát, vòm trán cổ điển không bờm không sừng -->
    <path d="M-12 -20C6 -24 26 -24 44 -20C58 -17 70 -13 80 -10C85 -8 85 -2 79 -2C69 -2 58 -3 47 -2C35 -1 22 10 -10 19Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- đường khắc mảnh dọc sống mũi và vòm mày kiểu gốm hình đen -->
    <path d="M2 -20C22 -21 46 -17 77 -8" fill="none" stroke="${C.sand}" stroke-width="1.55" stroke-linecap="round" opacity="0.88"/>
    <path d="M4 11C19 7 32 2 46 -2" fill="none" stroke="${C.sandDark}" stroke-width="1.4" stroke-linecap="round" opacity="0.82"/>
    <!-- lỗ mũi khắc nhỏ gần chóp mõm -->
    <circle cx="73" cy="-6.5" r="1.4" fill="${C.sand}"/>
    <!-- nanh rắn uốn nhẹ hàm trên cắn phủ xuống chính giữa thân đuôi -->
    <path d="M64 -2.5C65.5 2.5 64.5 6 61.5 8.5C67.5 6 70.5 2 70 -2.5Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/>
    <!-- mắt tròn kiểu gốm Hy Lạp cổ: hốc mắt khắc sáng, lòng mắt tròn nổi, mống đỏ madder -->
    <path d="M15 -10C22 -17 34 -17 40 -10C33 -3 21 -3 15 -10Z" fill="none" stroke="${C.sand}" stroke-width="1.65"/>
    <circle cx="27.5" cy="-10" r="6.3" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.8"/>
    <circle cx="27.5" cy="-10" r="3.9" fill="${C.red}"/>
    <circle cx="27.5" cy="-10" r="1.8" fill="${C.ink}"/>
    <circle cx="26.1" cy="-11.4" r="1.0" fill="${C.white}"/>
    <!-- đai cổ kép mảnh kiểu viền bình gốm che khớp nối đầu-thân -->
    <path d="M-4 -20Q2 0 -4 20M-11 -20Q-5 0 -11 20" fill="none" stroke="${C.ink}" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M-4 -20Q2 0 -4 20M-11 -20Q-5 0 -11 20" fill="none" stroke="${C.sand}" stroke-width="1.9" stroke-linecap="round"/>
  </g>`;

  return `<g filter="url(#${prefix}-sh-snake)">
    ${headBack}
    ${bodyParts.join('\n    ')}
    ${headFront}
  </g>`;
}

// Ảnh trong bài: 1200×640, vòng rắn Hy Lạp giữa khung, bốn thẻ chữ bốn góc
function article() {
  const cx = 600;
  const cy = 326;
  const R = 176;
  const W = 38;
  const trackR = 247; // bán kính đường ray ngoài vành meander để ghim và mũi tên không đè hoa văn

  // 4 chặng theo chiều kim đồng hồ: [x, y, số thứ tự, tiêu đề, phụ đề, kiểu]
  const boxes = [
    [860, 92, '01', 'Thiếu người làm', 'quỹ hưu căng, sản xuất hụt', 'plain'],
    [860, 468, '02', 'Đổ tiền vào AI', 'để lấp chỗ trống', 'dark'],
    [44, 468, '03', 'AI thay việc người trẻ', 'việc làm bấp bênh', 'red'],
    [44, 92, '04', 'Càng ngại sinh con', 'tỷ suất sinh giảm thêm', 'ochre'],
  ];

  // 4 điểm neo đối xứng bốn góc trên đường ray ngoài vành hoa văn
  const pinAngles = [-42, 42, 138, 222];
  const pinsPos = pinAngles.map((a) => [cx + trackR * Math.cos(rad(a)), cy + trackR * Math.sin(rad(a))]);
  const anchors = [
    [860, 138],
    [860, 514],
    [340, 514],
    [340, 138],
  ];

  // đường nối mềm từ thẻ chữ tới chấm đỏ trên vòng
  const links = pinsPos
    .map(([px, py], i) => {
      const [ax, ay] = anchors[i];
      const mx = (ax + px) / 2;
      return `<path d="M${f(ax)} ${f(ay)}Q${f(mx)} ${f(ay)} ${f(px)} ${f(py)}" fill="none" stroke="${C.red}" stroke-width="2.2" stroke-opacity="0.55" stroke-dasharray="4 5" stroke-linecap="round"/>`;
    })
    .join('\n    ');

  // chấm neo nổi hai lớp trên đường ray
  const pins = pinsPos
    .map(
      ([px, py]) =>
        `<circle cx="${f(px)}" cy="${f(py)}" r="9.5" fill="${C.bg}" stroke="${C.red}" stroke-width="2.4"/>
    <circle cx="${f(px)}" cy="${f(py)}" r="4.2" fill="${C.red}"/>`
    )
    .join('\n    ');

  // 3 mũi tên chỉ hướng bò theo chiều kim đồng hồ (3 giờ, 6 giờ, 9 giờ)
  const chevrons = [0, 90, 180]
    .map((a) => {
      const x = cx + trackR * Math.cos(rad(a));
      const y = cy + trackR * Math.sin(rad(a));
      return `<g transform="translate(${f(x)} ${f(y)}) rotate(${a + 90})">
      <circle r="12" fill="${C.bg}"/>
      <path d="M-4.5 -6.5L5.5 0L-4.5 6.5" fill="none" stroke="${C.red}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
    })
    .join('\n    ');

  // 4 thẻ nội dung có bóng đổ, vạch màu nhấn và số thứ tự
  const boxSvg = boxes
    .map(([x, y, num, title, sub, kind]) => {
      const w = 296;
      const h = 92;
      const isDark = kind === 'dark';
      const fill = isDark ? 'url(#art-g-ink)' : C.white;
      const border = kind === 'red' ? C.red : isDark ? C.ink : C.sandDark;
      const borderOp = kind === 'red' || isDark ? '1' : '0.78';
      const accent =
        kind === 'red' ? C.red : isDark ? C.tealLight : kind === 'ochre' ? C.ochre : C.navy;
      const badgeFill =
        kind === 'red' ? C.red : isDark ? C.teal : kind === 'ochre' ? C.sand : C.navy;
      const badgeOp =
        kind === 'red' ? '0.12' : isDark ? '0.32' : kind === 'ochre' ? '0.58' : '0.11';
      const badgeText =
        kind === 'red' ? C.red : isDark ? C.mint : kind === 'ochre' ? C.ochre : C.navy;
      const titleColor = isDark ? C.bg : kind === 'red' ? C.red : C.ink;
      const subColor = isDark ? C.bg : C.gray;
      const subOp = isDark ? '0.78' : '1';

      return `<g filter="url(#art-sh-card)">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${border}" stroke-opacity="${borderOp}" stroke-width="${kind === 'red' ? '2' : '1.5'}"/>
      <rect x="${x}" y="${y + 14}" width="5" height="${h - 28}" rx="2.5" fill="${accent}"/>
      <rect x="${x + 18}" y="${y + 17}" width="34" height="24" rx="12" fill="${badgeFill}" fill-opacity="${badgeOp}"/>
      <text x="${x + 35}" y="${y + 34}" font-size="15" font-weight="700" fill="${badgeText}" text-anchor="middle">${num}</text>
      <text x="${x + 62}" y="${y + 36}" font-size="20" font-weight="700" fill="${titleColor}" text-anchor="start">${title}</text>
      <text x="${x + 20}" y="${y + 69}" font-size="16" fill="${subColor}" fill-opacity="${subOp}" text-anchor="start">${sub}</text>
    </g>`;
    })
    .join('\n    ');

  // cung đường ray chiều quay bên ngoài, chừa thoáng phía đỉnh đầu rắn
  const arcStart = [cx + trackR * Math.cos(rad(-56)), cy + trackR * Math.sin(rad(-56))];
  const arcEnd = [cx + trackR * Math.cos(rad(236)), cy + trackR * Math.sin(rad(236))];
  const trackArc = `M${f(arcStart[0])} ${f(arcStart[1])}A${f(trackR)} ${f(trackR)} 0 1 1 ${f(arcEnd[0])} ${f(arcEnd[1])}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" font-family="'Be Vietnam Pro','Segoe UI',system-ui,sans-serif">
  ${defs('art')}
  <!-- nền giấy bo góc của bài viết -->
  <rect width="1200" height="640" rx="24" fill="${C.bg}"/>
  <rect x="14" y="14" width="1172" height="612" rx="18" fill="none" stroke="${C.sandDark}" stroke-opacity="0.45" stroke-width="1.5"/>

  <!-- vầng sáng ấm và vòng gốm chấm-nét kép bên trong lòng vòng rắn -->
  <circle cx="${cx}" cy="${cy}" r="${f(R - W / 2 - 4)}" fill="url(#art-g-halo)"/>
  ${innerPotteryRim(cx, cy, R - W / 2 - 14, 48)}

  <!-- vành hoa văn chữ Hy Lạp (meander) chạy tròn bao ngoài con rắn -->
  ${greekMeanderRing(cx, cy, 214, 226, 60)}

  <!-- đường ray chiều quay bên ngoài vành hoa văn -->
  <path d="${trackArc}" fill="none" stroke="${C.sandDark}" stroke-width="1.8" stroke-dasharray="4 7" stroke-linecap="round"/>

  <!-- Ouroboros kiểu gốm Hy Lạp cổ, bò theo chiều kim đồng hồ; sinh từ assets-src/ly-thuyet/ouroboros.mjs -->
  ${snake(cx, cy, R, W, 'art')}

  <g>
    ${links}
    ${chevrons}
    ${pins}
  </g>

  ${boxSvg}

  <g text-anchor="middle">
    <text x="${cx}" y="${cy - 2}" font-size="33" font-weight="800" fill="${C.ink}">Ouroboros</text>
    <line x1="${cx - 32}" y1="${cy + 13}" x2="${cx + 32}" y2="${cy + 13}" stroke="${C.ochre}" stroke-width="2.4" stroke-linecap="round"/>
    <text x="${cx}" y="${cy + 39}" font-size="17" fill="${C.gray}">tự nuốt lấy đuôi mình</text>
  </g>
</svg>
`;
}

// Ảnh thẻ og: 520×580, vòng rắn Hy Lạp, vành meander gọn và hai dòng chữ ở tâm
function og() {
  const cx = 260;
  const cy = 290;
  const R = 162;
  const W = 36;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 580" font-family="'Be Vietnam Pro','Segoe UI',system-ui,sans-serif">
  ${defs('og')}
  <rect width="520" height="580" fill="${C.bg}"/>
  <circle cx="${cx}" cy="${cy}" r="${f(R - W / 2 - 4)}" fill="url(#og-g-halo)"/>
  ${innerPotteryRim(cx, cy, R - W / 2 - 13, 44)}
  ${greekMeanderRing(cx, cy, 200, 212, 56)}
  ${snake(cx, cy, R, W, 'og')}
  <g text-anchor="middle">
    <text x="${cx}" y="${cy - 8}" font-size="28" font-weight="800" fill="${C.ink}">mỗi nước đi</text>
    <text x="${cx}" y="${cy + 27}" font-size="28" font-weight="800" fill="${C.ink}">đều hợp lý</text>
  </g>
</svg>
`;
}

writeFileSync(resolve(ROOT, 'src/assets/uploads/ly-thuyet-ouroboros.svg'), article());
writeFileSync(resolve(ROOT, 'src/assets/uploads/ly-thuyet-ouroboros-og.svg'), og());
console.log('ok');
