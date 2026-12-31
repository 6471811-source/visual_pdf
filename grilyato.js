import * as THREE from 'three';

const INK = '#2a211c', BR = '#8a6134', CREAM = '#f4f0e8', GREY = '#6d645a', LINE = '#cdbfa8';
const COLORS = {
  vancouver: ['Тёплое дерево', 'в светлой комнате', 'Глубокое тёмное дерево с выразительным рисунком. Зелёный мрамор и бронза добавляют ему характер, бежевый камень и молочная ткань дают свет и контраст.'],
  denver: ['Светлое дерево', 'и мягкая олива', 'Светлое золотистое дерево. Оливковая глазурованная плитка и молочная ткань поддерживают его природный тон, чёрный светильник даёт чёткий акцент.'],
  rio: ['Медовое дерево', 'и морская глубина', 'Яркое медовое дерево. Глубокий бирюзовый бархат и плитка контрастируют с его теплом, белый мрамор и латунь добавляют света.'],
  stockholm: ['Тёмное дерево', 'и спокойный серый', 'Тёмное дерево с тонким ровным рисунком. Холодный серый камень, серая шерсть и белый мрамор дают спокойный северный интерьер.'],
  sydney: ['Рыжее дерево', 'и тёплая терракота', 'Насыщенное рыжее дерево с крупным рисунком. Оливковая плитка, коньячная ткань и светлый камень раскрывают его тепло.'],
  tokyo: ['Красное дерево', 'и тёмный сланец', 'Тёмное дерево с красноватым оттенком. Графитовый сланец, бежевый камень и кремовая ткань дают сдержанный и тёплый интерьер.'],
  toronto: ['Графитовое дерево', 'и пыльная роза', 'Почти графитовое дерево с мягким рисунком. Терракота и розовая шерсть делают его теплее, светлый мрамор даёт контраст.'],
  ral9003: ['Белый потолок', 'с глубоким синим', 'Чистый белый матовый цвет. Тёмно-синий бархат и плитка дают ему глубину, светлый дуб и белый мрамор добавляют тепла, латунь связывает всё вместе.'],
  ral9005: ['Чёрный потолок', 'и винный акцент', 'Глубокий матовый чёрный. Винный бархат, светлый мрамор с золотистыми прожилками, орех и латунь делают интерьер торжественным и тёплым.'],
  ral7024: ['Графитовый потолок', 'и тёплая горчица', 'Тёмный графитовый цвет. Горчичная ткань, светлый дуб и бежевый травертин смягчают его, чёрный металл повторяет строгие линии.'],
  ral7004: ['Серый потолок', 'и пыльный голубой', 'Спокойный светло-серый цвет. Пыльно-голубая ткань, белое терраццо, светлый ясень и матовая сталь дают свежий деловой интерьер.'],
  wellington: ['Серо-бежевое дерево', 'в светлой комнате', 'Спокойное дерево серо-бежевого тона. Шалфейный акцент, терраццо и светлый лён делают интерьер лёгким.']
};
const RAL = c => c.startsWith('ral');
const cname = c => RAL(c) ? 'RAL ' + c.slice(3) : c[0].toUpperCase() + c.slice(1);
const VIEWS = {
  a: { F: 900, CX: 530, CY: 800, H: 1.65, ZB: 5.4, XL: -1.99, XR: 1.99, dir: 'z', poly: [[-3, -3], [1089, -3], [1089, 343], [862, 525], [198, 525], [-3, 359]], lights: [['x', -1.05], ['x', 1.05]], seg: [[2.25, 3.35], [3.95, 5.05]] },
  b: { F: 950, CX: 748, CY: 545, H: 1.45, ZB: 5.38, XL: -2.24, XR: 2.32, dir: 'z', poly: [[-3, -3], [1451, -3], [1451, 74], [1157, 272], [1121, 289], [352, 289], [-3, 60]], lights: [['x', -1.1], ['x', 1.1]], seg: [[2.3, 3.4], [3.9, 5.0]] },
  c: { F: 850, CX: 783, CY: 491, H: 1.45, ZB: 4.82, XL: -3.30, XR: 99, dir: 'x', poly: [[-3, -3], [1451, -3], [1451, 236], [201, 236], [-3, 147]], lights: [['z', 2.9], ['z', 4.05]], seg: [[-2.3, -.7], [.1, 1.7]] }
};
const V = (F, CX, CY, ZB, XL, XR, poly, lx, seg) => ({ F, CX, CY, H: 1.65, ZB, XL, XR, dir: 'z', soft: true, poly, lights: lx.map(x => ['x', x]), seg });
const ROOMS = {
  meeting: { label: 'Переговорная', title: 'Переговорная\nс кубообразной\nрейкой', file: 'peregovornaya' },
  shop: { label: 'Магазин', title: 'Магазин\nс кубообразной\nрейкой', file: 'magazin', views: {
    a: V(900, 542, 767, 5.4, -1.8, 2.3, [[-3, -3], [1089, -3], [1089, 368], [1044, 372], [965, 440], [965, 492], [277, 492], [277, 437], [192, 438], [-3, 262]], [-.52, .81], [[2.3, 3.4]]),
    b: V(950, 710, 637, 4.03, -2.1, 2.45, [[-3, -3], [1451, -3], [1451, 122], [1395, 145], [1275, 230], [1270, 249], [300, 249], [240, 246], [-3, 77]], [-.91, .98], [[2.92, 3.71]]) } },
  reception: { label: 'Ресепшен', title: 'Ресепшен\nс кубообразной\nрейкой', file: 'resepshen', views: {
    a: V(900, 560, 765, 5.78, -1.86, 3.0, [[-3, -3], [1089, -3], [1089, 466], [1052, 484], [1052, 509], [275, 512], [-3, 255]], [-1.04, .87], [[2.3, 3.2], [4.4, 5.25]]),
    b: V(950, 727, 617, 4.24, -2.0, 2.8, [[-3, -3], [1451, -3], [1451, 165], [1345, 212], [1325, 248], [310, 248], [-3, 36]], [-1.11, 1.08], [[3.17, 3.83]]) } },
  cafe: { label: 'Кафе', title: 'Кафе\nс кубообразной\nрейкой', file: 'kafe', views: {
    a: V(900, 540, 757, 5.52, -1.3, 3.5, [[-3, -3], [1089, -3], [1089, 425], [895, 425], [870, 405], [830, 395], [800, 405], [775, 440], [760, 489], [345, 489], [-3, 73]], [-.73, 1.0], [[2.3, 3.0], [3.9, 5.0]]),
    b: V(950, 703, 591, 4.62, -1.75, 3.5, [[52, -3], [1451, -3], [1451, 190], [1230, 190], [1165, 196], [1125, 216], [1100, 253], [370, 253]], [-.66, .96], [[3.2, 4.3]]) } },
  openspace: { label: 'Офис open space', title: 'Открытый офис\nс кубообразной\nрейкой', file: 'open-space', views: {
    a: V(900, 541, 747, 8.34, -2.05, 2.7, [[-3, -3], [1089, -3], [1089, 399], [840, 569], [320, 569], [-3, 291]], [-1.15, 1.08], [[2.6, 3.4], [5.2, 6.2]]),
    b: V(950, 712, 600, 5.19, -2.1, 2.55, [[-3, -3], [1451, -3], [1451, 113], [1150, 299], [345, 299], [-3, 70]], [-1.24, 1.27], [[2.9, 3.97]]) } }
};
const tick = () => new Promise(r => setTimeout(r, 20));
const cache = {};
function load(src) {
  return cache[src] || (cache[src] = new Promise((res, rej) => {
    const i = new Image(); i.crossOrigin = 'anonymous';
    i.onload = () => res(i); i.onerror = () => { delete cache[src]; rej(new Error('не загрузилась картинка ' + src)); };
    i.src = src;
  }));
}
const cnv = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

function insidePoly(P, x, y) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++)
    if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
  return c;
}
// Свет на потолке новых помещений: сильно размытая яркость фото, без следов нарисованных реек
function softLight(photo, poly) {
  let c = photo;
  while (c.width > 40) { const n = cnv(c.width >> 1, c.height >> 1), x = n.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, n.width, n.height); c = n; }
  const w = c.width, h = c.height, D = c.getContext('2d').getImageData(0, 0, w, h).data, kx = w / photo.width, ky = h / photo.height;
  const L = (i, j) => { const o = (Math.min(h - 1, Math.max(0, j)) * w + Math.min(w - 1, Math.max(0, i))) * 4; return (D[o] + D[o + 1] + D[o + 2]) / 3; };
  const at = (x, y) => { const u = x * kx - .5, v = y * ky - .5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; return (L(i, j) * (1 - a) + L(i + 1, j) * a) * (1 - b) + (L(i, j + 1) * (1 - a) + L(i + 1, j + 1) * a) * b; };
  let sum = 0, n = 0;
  for (let y = 5; y < photo.height; y += 20) for (let x = 5; x < photo.width; x += 20) if (insidePoly(poly, x, y)) { sum += at(x, y); n++; }
  const mean = sum / Math.max(1, n);
  return (x, y) => .88 * Math.max(.82, Math.min(1.22, Math.pow(at(x, y) / mean, .6)));
}
// Крашеная рейка: свет меняется по потолку только плавно, без пятен с исходного фото
function evenLight(f, poly, w, h) {
  const S = [];
  for (let y = 4; y < h; y += 16) for (let x = 4; x < w; x += 16) if (insidePoly(poly, x, y)) S.push([x / w, y / h, f(x, y)]);
  const n = S.length || 1, avg = i => S.reduce((a, q) => a + q[i], 0) / n, mx = avg(0), my = avg(1), m = avg(2);
  let xx = 0, yy = 0, xy = 0, xl = 0, yl = 0;
  for (const [x, y, l] of S) { const a = x - mx, b = y - my, c = l - m; xx += a * a; yy += b * b; xy += a * b; xl += a * c; yl += b * c; }
  const det = xx * yy - xy * xy || 1, bx = (xl * yy - yl * xy) / det, by = (yl * xx - xl * xy) / det;
  return (x, y) => Math.max(.93 * m, Math.min(1.07 * m, m + bx * (x / w - mx) + by * (y / h - my)));
}
/* ---------- страницы (A4 альбом, 150 точек на дюйм) ---------- */
const S = 1754 / 297, PT = S * .3528;
function Page(bg = CREAM) {
  const c = cnv(1754, 1240), x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high';
  const api = {
    c, x,
    rect(a, b, w, h, fill) { x.fillStyle = fill; x.fillRect(a * S, b * S, w * S, h * S); },
    line(a, b, c2, d, col = LINE, lw = .3) { x.strokeStyle = col; x.lineWidth = lw * S; x.beginPath(); x.moveTo(a * S, b * S); x.lineTo(c2 * S, d * S); x.stroke(); },
    // текст с переносом по ширине, возвращает нижнюю границу в мм
    text(str, a, b, o = {}) {
      const size = o.size || 10.5, lh = (o.lh || (o.serif ? 1.2 : 1.65)) * size * PT;
      x.font = `${o.bold ? 700 : 400} ${size * PT}px ${o.serif ? 'Prata, Georgia' : 'Golos, Arial'}`;
      x.fillStyle = o.color || INK; x.textBaseline = 'middle'; x.textAlign = o.align || 'left';
      let y = b * S + lh / 2;
      for (const part of String(str).split('\n')) {
        let line = '';
        for (const word of part.split(' ')) {
          const test = line ? line + ' ' + word : word;
          if (o.w && line && x.measureText(test).width > o.w * S) { x.fillText(line, a * S, y); y += lh; line = word; }
          else line = test;
        }
        x.fillText(line, a * S, y); y += lh;
      }
      x.textAlign = 'left';
      return (y - lh / 2) / S;
    },
    img(im, a, b, w, h, o = {}) {
      const px = o.px ?? .5, py = o.py ?? .5, z = o.zoom || 1;
      const k = Math.max(w * S / im.width, h * S / im.height);
      const dw = im.width * k, dh = im.height * k, ox = a * S + (w * S - dw) * px, oy = b * S + (h * S - dh) * py;
      x.save(); x.beginPath(); x.rect(a * S, b * S, w * S, h * S); x.clip();
      if (z !== 1) { const cx = a * S + w * S * (o.zx ?? .5), cy = b * S + h * S * (o.zy ?? .5); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); }
      x.drawImage(im, ox, oy, dw, dh); x.restore();
      if (o.corner) {
        x.save(); x.font = `700 ${11 * PT}px Golos, Arial`; x.fillStyle = '#fff'; x.textAlign = 'right'; x.textBaseline = 'alphabetic';
        x.shadowColor = 'rgba(0,0,0,.8)'; x.shadowBlur = 6; x.fillText('cubica.by', (a + w - 5) * S, (b + h - 4.5) * S); x.restore();
      }
    },
    wm() {
      x.save(); x.font = `700 ${26 * .75 * S / 3.78}px Golos, Arial`; x.fillStyle = 'rgba(138,97,52,.08)'; x.textBaseline = 'middle';
      const sx = 71 * S, sy = 50 * S;
      for (let y = sy / 2; y < c.height; y += sy) for (let a = sx / 2; a < c.width; a += sx) {
        x.save(); x.translate(a, y); x.rotate(-24 * Math.PI / 180); x.textAlign = 'center'; x.fillText('cubica.by', 0, 0); x.restore();
      }
      x.restore();
    },
    footer(n, phones = true, left = 18, right = 279) {
      api.text('Продукция cubica.by', left, 200, { size: 8.5, color: GREY });
      if (phones) api.text('+375 (44) 752-70-73, +375 (29) 555-45-92', 148.5, 200, { size: 8.5, color: GREY, align: 'center' });
      api.text(String(n), right, 200, { size: 8.5, color: GREY, align: 'right' });
    },
    dim(x1, y1, x2, y2, label, vert) {
      api.line(x1, y1, x2, y2, INK, .25);
      for (const [a, b] of [[x1, y1], [x2, y2]]) api.line(a - 1.3, b + 1.3, a + 1.3, b - 1.3, INK, .25);
      x.save(); x.font = `${9 * PT}px Golos, Arial`; x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'bottom';
      x.translate((x1 + x2) / 2 * S, (y1 + y2) / 2 * S); if (vert) x.rotate(-Math.PI / 2);
      x.fillText(label, 0, -1.2 * S); x.restore();
    },
    num(a, b, n, r = 3) {
      x.beginPath(); x.arc(a * S, b * S, r * S, 0, 7); x.fillStyle = '#fbf8f2'; x.fill(); x.strokeStyle = BR; x.lineWidth = .3 * S; x.stroke();
      x.font = `${r * 2.6 * PT}px Golos, Arial`; x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, a * S, b * S + 1); x.textAlign = 'left';
    }
  };
  return api;
}
const mm = n => Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');

/* ===== PRO: классическое грильято ===== */
const COLS = {
  '9003': { rgb: [244, 243, 238], edge: 0, plenum: [50, 47, 44], hex: 0xeceae5 },
  '7004': { rgb: [160, 163, 163], edge: 4, plenum: [30, 29, 28], hex: 0x9ea0a0 },
  '7024': { rgb: [76, 80, 87], edge: 12, plenum: [17, 16, 16], hex: 0x4a4e55 },
  '9005': { rgb: [28, 28, 31], edge: 20, plenum: [11, 10, 10], hex: 0x1c1c1f }
};
const PW = .01;
const mod = (a, m) => ((a % m) + m) % m;

async function renderGrid(v, photo, o) {
  const CELL = o.cell / 1000, PH = o.h / 1000, col = COLS[o.color].rgb, edgeAdd = COLS[o.color].edge, plen = COLS[o.color].plenum;
  const c = cnv(photo.width, photo.height), ctx = c.getContext('2d');
  ctx.drawImage(photo, 0, 0);
  const iw = c.width, ch = Math.floor(Math.max(...v.poly.map(q => q[1]))) + 2;
  const id = ctx.getImageData(0, 0, iw, ch), D = id.data, H = v.H, N = 4;
  const even = evenLight(softLight(photo, v.poly), v.poly, iw, ch);
  const lamps = v.lights.map(([ax, c0]) => [ax, CELL * Math.round((c0 - CELL / 2) / CELL) + CELL / 2]);
  for (let y = 0; y < ch; y++) {
    if (y % 60 === 0) await tick();
    for (let x = 0; x < iw; x++) {
      if (!insidePoly(v.poly, x + .5, y + .5)) continue;
      const p = (y * iw + x) * 4, light = even(x, y);
      let R = 0, G = 0, B = 0;
      for (let sy = 0; sy < N; sy++) for (let sx = 0; sx < N; sx++) {
        const dx = (x + (sx + .5) / N - v.CX) / v.F, dy = (v.CY - (y + (sy + .5) / N)) / v.F;
        const z = H / dy, X = dx * z, z1 = (H + PH) / dy;
        const u = mod(X + PW / 2, CELL), w = mod(z + PW / 2, CELL);
        let k = 0, open = false;
        if (u < PW || w < PW) {
          k = 1.1;
          const e = Math.min(u < PW ? Math.min(u, PW - u) : 1, w < PW ? Math.min(w, PW - w) : 1);
          if (e < .0009) k = .93;
        } else {
          const dX = Math.abs(dx) * (z1 - z), tx = (dx > 0 ? CELL - u : u - PW) / Math.max(dX, 1e-9), tz = (CELL - w) / (z1 - z);
          const t = Math.min(tx, tz);
          if (t < 1) k = (tx < tz ? .66 : .80) * (1 - .30 * t); else open = true;
        }
        let r, g, b;
        if (open) { r = plen[0] * light; g = plen[1] * light; b = plen[2] * light; }
        else { const f = k * light, a = edgeAdd * k; r = col[0] * f + a; g = col[1] * f + a; b = col[2] * f + a; }
        const wall = X < v.XL + .014 || X > v.XR - .014 || z > v.ZB - .014;
        if (wall) { r = light * 58; g = light * 55; b = light * 52; }
        else {
          const d = Math.min(X - v.XL, v.XR - X, v.ZB - z), ao = 1 - .22 * Math.exp(-Math.max(d, 0) / .22);
          r *= ao; g *= ao; b *= ao;
        }
        for (const [ax, lc] of lamps) {
          const a = Math.abs((ax === 'x' ? X : z) - lc), s = ax === 'x' ? z : X;
          for (const [a1, a2] of v.seg) {
            if (!wall && s > a1 && s < a2 && a < .022) { if (a < .017) { r = 255; g = 243; b = 218; } else { r = 70; g = 68; b = 64; } }
            else {
              const e = Math.max(0, a1 - s, s - a2), gl = .2 * Math.exp(-Math.hypot(a, e) / .09);
              if (gl > .002) { r += (255 - r) * gl * .8; g += (224 - g) * gl * .6; b += (180 - b) * gl * .3; }
            }
          }
        }
        R += Math.min(255, r); G += Math.min(255, g); B += Math.min(255, b);
      }
      D[p] = R / (N * N); D[p + 1] = G / (N * N); D[p + 2] = B / (N * N);
    }
  }
  ctx.putImageData(id, 0, 0);
  ctx.font = 'bold 38px Golos, Arial'; ctx.textBaseline = 'top';
  let row = 0;
  for (let y = 60; y < c.height; y += 290, row++)
    for (let x = 40 + (row % 2) * 230; x < c.width; x += 460) {
      ctx.save(); ctx.translate(x + 140, y + 60); ctx.rotate(-24 * Math.PI / 180);
      ctx.strokeStyle = 'rgba(0,0,0,.10)'; ctx.lineWidth = 2; ctx.strokeText('cubica.by', -100, -20);
      ctx.fillStyle = 'rgba(255,255,255,.24)'; ctx.fillText('cubica.by', -100, -20); ctx.restore();
    }
  return c;
}

/* лист образцов: фон с тканью и плиткой + решётка выбранной ячейки */
function boardImage(bg, layer) {
  const W = bg.width, H = bg.height, k = W / 929, c = cnv(W, H), x = c.getContext('2d');
  x.drawImage(bg, 0, 0);
  x.drawImage(layer, 0, 0, Math.round(W * .72), Math.round(H * .42));
  const mark = (s, px, py, align, fill, line) => {
    x.font = `bold ${s * k}px Golos, Arial`; x.textAlign = align; x.textBaseline = align === 'right' ? 'alphabetic' : 'middle';
    x.lineWidth = 3 * k; x.strokeStyle = line; x.fillStyle = fill; x.strokeText('cubica.by', px, py); x.fillText('cubica.by', px, py);
  };
  mark(64, W / 2, H * .56, 'center', 'rgba(255,255,255,.55)', 'rgba(0,0,0,.22)');
  mark(34, W - 36 * k, H - 34 * k, 'right', 'rgba(255,255,255,.86)', 'rgba(0,0,0,.35)');
  return c;
}

/* 3D: решётка, несущие, подвесы */
function render3dG(o) {
  const CELL = o.cell / 1000, PH = o.h / 1000, light = o.color === '9003';
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setClearColor(new THREE.Color(light || o.color === '7004' ? '#3d342f' : '#e4ddd0'), 1);
  const make = modules => {
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x6a625c, 1.35));
    const k1 = new THREE.DirectionalLight(0xffffff, 1.9); k1.position.set(-1.2, 4, .8); scene.add(k1);
    const k2 = new THREE.DirectionalLight(0xffffff, .5); k2.position.set(3, 1, -1); scene.add(k2);
    const mat = new THREE.MeshStandardMaterial({ color: COLS[o.color].hex, roughness: .6 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: .4, metalness: .4 });
    const edge = new THREE.LineBasicMaterial({ color: light ? 0x8a857d : 0x8d9299, transparent: true, opacity: .5 });
    const M = .6, size = modules * M, half = size / 2;
    const s = new THREE.Shape(), t = .0008;
    [[-PW / 2, PH], [-PW / 2, 0], [PW / 2, 0], [PW / 2, PH], [PW / 2 - t, PH], [PW / 2 - t, t], [-PW / 2 + t, t], [-PW / 2 + t, PH]].forEach(([a, b], i) => s[i ? 'lineTo' : 'moveTo'](a, b));
    const geo = new THREE.ExtrudeGeometry(s, { depth: size, bevelEnabled: false }); geo.translate(0, 0, -half);
    const eg = new THREE.EdgesGeometry(geo, 30);
    const bar = (x, z, turn) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, 0, z); if (turn) m.rotation.y = Math.PI / 2; m.add(new THREE.LineSegments(eg, edge)); scene.add(m); };
    for (let i = 0; i <= Math.round(size / CELL); i++) { const p = -half + i * CELL; bar(p, 0, false); bar(0, p, true); }
    for (let i = 0; i <= modules; i++) {
      const gx = -half + i * M;
      for (let j = 0; j < modules; j++) {
        const gz = -half + j * M + M / 2;
        const part = (geom, y) => { const m = new THREE.Mesh(geom, steel); m.position.set(gx, y, gz); scene.add(m); };
        part(new THREE.CylinderGeometry(.0025, .0025, .26, 8), PH + .13);
        part(new THREE.BoxGeometry(.012, .045, .024), PH + .16);
        part(new THREE.BoxGeometry(.016, .012, .03), PH + .006);
        part(new THREE.CylinderGeometry(.009, .006, .02, 10), PH + .27);
      }
    }
    return scene;
  };
  const cam = new THREE.PerspectiveCamera(30, 1, .005, 50);
  const shot = (scene, w, h, pos, tg, fov) => {
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = fov; cam.updateProjectionMatrix();
    cam.position.set(...pos); cam.lookAt(...tg); renderer.render(scene, cam);
    const c = cnv(w, h); c.getContext('2d').drawImage(renderer.domElement, 0, 0); return c;
  };
  const one = make(1), four = make(2);
  const out = {
    end: shot(one, 1004, 691, [.34, 1.42, .62], [0, .03, .02], 32),
    all: shot(four, 508, 337, [1.1, 3.1, 1.6], [0, 0, 0], 31),
    top: shot(one, 508, 337, [.43, .36, .47], [.23, 0, .23], 30)
  };
  renderer.dispose(); renderer.forceContextLoss();
  return out;
}

/* план: модули 600, ячейки, несущие */
function planG(g, d) {
  const x = g.x, P = d.polygon || [[0, 0], [d.L, 0], [d.L, d.W], [0, d.W]];
  const bx = Math.max(...P.map(p => p[0])), by = Math.max(...P.map(p => p[1]));
  const s = Math.min(215 / bx, 108 / by), bw = bx * s, bh = by * s, ox = 148.5 - bw / 2, oy = 40 + (108 - bh) / 2;
  const path = () => { x.beginPath(); P.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo']((ox + a * s) * S, (oy + b * s) * S)); x.closePath(); };
  x.save(); path(); x.fillStyle = '#fbfaf7'; x.fill(); x.clip();
  const L = (a, b, c2, e, col, lw) => g.line(ox + a * s, oy + b * s, ox + c2 * s, oy + e * s, col, lw);
  const x0 = -(Math.ceil(d.L / 600) * 600 - d.L) / 2 + d.offX, y0 = -(Math.ceil(d.W / 600) * 600 - d.W) / 2 + d.offY;
  const first = (v0, step) => mod(v0, step);
  for (let a = first(x0, d.cell); a < bx; a += d.cell) L(a, 0, a, by, '#cfc9bd', .08);
  for (let b = first(y0, d.cell); b < by; b += d.cell) L(0, b, bx, b, '#cfc9bd', .08);
  for (let a = first(x0, 600); a < bx; a += 600) L(a, 0, a, by, '#5d574f', .3);
  for (let b = first(y0, 600); b < by; b += 600) L(0, b, bx, b, '#5d574f', .3);
  const vert = d.rotate90, step = d.rigid ? 600 : 1200, across = vert ? bx : by, along = vert ? by : bx;
  const at = [];
  for (let b = first(vert ? x0 : y0, step); b < across - 1; b += step) if (b > 1) at.push(b);
  for (const b of at) vert ? L(b, 0, b, by, '#b3261e', .55) : L(0, b, bx, b, '#b3261e', .55);
  for (const b of at) for (let a = 300; a < along; a += 1200) {
    x.beginPath(); x.arc((ox + (vert ? b : a) * s) * S, (oy + (vert ? a : b) * s) * S, 5, 0, 7); x.fillStyle = '#fff'; x.fill(); x.strokeStyle = BR; x.lineWidth = 2.5; x.stroke();
  }
  x.restore(); path(); x.strokeStyle = '#6f665d'; x.lineWidth = 1.4 * S; x.stroke();
  g.dim(ox, oy + bh + 7, ox + bw, oy + bh + 7, mm(bx));
  g.dim(ox + bw + 8, oy, ox + bw + 8, oy + bh, mm(by), true);
}

function sectionG(g, o) {
  const x = g.x, n = Math.max(3, Math.round(400 / o.cell) + 1), total = (n - 1) * o.cell + 10, k = 164 / total, x0 = 30, st = 112;
  x.save(); x.beginPath(); x.rect((x0 - 8) * S, 62 * S, 178 * S, 5 * S); x.clip();
  for (let a = x0 - 14; a < x0 + 170; a += 3) g.line(a, 67, a + 5, 62, '#9a8468', .35);
  x.restore(); g.line(x0 - 8, 67, x0 + 169, 67, INK, .3);
  const P = o.cell * k, W = 10 * k, H = o.h * k, tw = total * k;
  g.rect(x0, st, tw, H, '#e3dfd6'); g.line(x0, st, x0 + tw, st, '#9c968c', .25); g.line(x0, st + H, x0 + tw, st + H, '#9c968c', .25);
  const U = (a, top, w, h, t, fill) => {
    x.beginPath(); [[a, top], [a + t, top], [a + t, top + h - t], [a + w - t, top + h - t], [a + w - t, top], [a + w, top], [a + w, top + h], [a, top + h]]
      .forEach(([u, v], j) => x[j ? 'lineTo' : 'moveTo'](u * S, v * S));
    x.closePath(); x.fillStyle = fill; x.fill(); x.strokeStyle = '#55585c'; x.lineWidth = 1.5; x.stroke();
  };
  const hi = n < 5 ? [0, n - 1] : [Math.round((n - 1) / 4), Math.round((n - 1) * 3 / 4)];
  for (let i = 0; i < n; i++) U(x0 + i * P, st, W, H, .8, hi.includes(i) ? '#cfcabf' : '#fff');
  const hx = hi.map(i => x0 + i * P + W / 2);
  hx.forEach(a => { g.line(a, 67, a, st, '#555', .8); g.rect(a - 1.5, 67, 3, 3.5, '#b8934f'); g.rect(a - 2.2, 82, 4.4, 10, '#8a8f96'); g.rect(a - 3, st - 1.8, 6, 1.8, '#8a8f96'); });
  const dy = st + H + 9;
  g.dim(x0, dy, x0 + W, dy, '10'); g.dim(x0 + W, dy, x0 + P, dy, String(o.cell - 10)); g.text('просвет', x0 + W + (P - W) / 2, dy + 1, { size: 7, color: GREY, align: 'center' });
  g.dim(x0 + P, dy, x0 + 2 * P, dy, String(o.cell)); g.text('шаг ячейки', x0 + 1.5 * P, dy + 1, { size: 7, color: GREY, align: 'center' });
  g.dim(x0 - 8, st, x0 - 8, st + H, String(o.h), true);
  [[64.5, 'перекрытие', x0 + 169], [87, 'европодвес', hx[1] + 3], [st + 2, 'несущий профиль', hx[1] + 3], [st + H - 2, 'решётка', x0 + tw + 1]].forEach(([y, label, from]) => {
    g.line(from, y, 201, y, '#b9a990', .2); g.text(label, 203, y - 2.2, { size: 8 });
  });
  const q = 1.35, nx = 242, ny = 82; U(nx, ny, 10 * q, o.h * q, 1.1, '#fff');
  g.dim(nx, ny + o.h * q + 6, nx + 10 * q, ny + o.h * q + 6, '10'); g.dim(nx - 6, ny, nx - 6, ny + o.h * q, String(o.h), true);
  g.text('Профиль 10 × ' + o.h, 248.7, 145, { size: 9, bold: true, align: 'center' });
  g.text('П-образное сечение, открыт вверх.', 249, 150, { size: 8.5, color: GREY, align: 'center' });
}

async function makeGrid(d, say) {
  const room = ROOMS[d.room], vw = room.views || VIEWS, color = d.color, name = 'RAL ' + color, T = COLORS['ral' + color];
  const src = n => room.views ? `rooms/${d.room}_ral${color}_${n}.jpg` : `img/ral${color}_${n}.jpg`;
  say('загружаю картинки');
  await Promise.all([new FontFace('Prata', 'url(img/prata.ttf)'), new FontFace('Golos', 'url(img/golos.ttf)', { weight: '400 900' })].map(f => f.load().then(x => document.fonts.add(x))));
  const [pa, pb, bg, layer, logo, logoL] = await Promise.all([src('a'), src('b'), `gril/bg_${color}.jpg`, `gril/l_${color}_${d.cell}_${d.h}.webp`, 'img/logo.png', 'img/logo_light.png'].map(load));
  say('рисую потолок: ракурс 1'); const A = await renderGrid(vw.a, pa, d);
  say('рисую потолок: ракурс 2'); const B = await renderGrid(vw.b, pb, d);
  say('3D-схема'); await tick(); const kr = render3dG(d);
  say('страницы'); await tick();
  const board = boardImage(bg, layer), cell = `${d.cell} × ${d.cell}`, size = d.cell <= 75 ? 0 : d.cell <= 120 ? 1 : 2;
  const pages = [], add = g => { g.wm(); pages.push(g.c); };
  let g;
  g = Page(); g.x.drawImage(logo, 18 * S, 18 * S, 52 * S, 52 * S * logo.height / logo.width);
  g.text(room.gtitle, 18, 64, { size: 32, serif: true });
  g.text('Проект потолка в цвете ' + name, 18, 122, { size: 12 });
  g.line(18, 170, 130, 170);
  g.text(`Грильято CUBICA классический, ячейка ${cell} мм, высота ${d.h} мм\n${new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}`, 18, 174, { size: 9, color: GREY, w: 112 });
  add(g); g.img(A, 148.5, 0, 148.5, 210, { py: 0, corner: true });
  g = Page(); g.text('Цвет ' + name, 18, 18, { size: 25, serif: true });
  g.text(T[2], 18, 37, { w: 115 });
  g.text('Экран и печать меняют оттенок. Перед заказом посмотрите живой образец при свете вашего помещения.', 18, 161, { size: 9, color: GREY, w: 115 });
  g.footer(2, false, 18, 133); g.wm(); g.img(B, 18, 80, 118, 76, { py: 0, corner: true }); g.img(board, 148.5, 0, 148.5, 210); pages.push(g.c);
  g = Page(); g.text(T[0] + '\n' + T[1], 18, 141, { size: 22, serif: true });
  g.text(`Решётка ${name} с ячейкой ${cell} мм даёт потолку ${['мелкий ровный рисунок. С расстояния он читается как лёгкая цельная поверхность', 'ровный спокойный ритм. Клетка хорошо читается и не перегружает интерьер', 'крупный лёгкий рисунок. Потолок выглядит открытым'][size]}.`, 128, 145, { w: 70 });
  g.text(`Вблизи видна глубина ячеек: высота профиля ${d.h} мм.`, 208, 145, { w: 70 });
  g.footer(3); add(g); g.img(B, 0, 0, 297, 128, { py: .08, corner: true });
  g = Page(); g.text('План потолка', 18, 16, { size: 25, serif: true });
  g.text(`${d.roomName}\nРазмеры в миллиметрах.`, 279, 18, { size: 9, color: GREY, align: 'right' });
  planG(g, d); g.line(18, 165, 279, 165);
  [['Решётка ' + name, `Модули 600 × 600 мм, ячейка ${cell} мм.`], ['Несущий каркас', d.rigid ? 'Несущие профили через 600 мм (на плане красные), между ними поперечные 600 мм.' : 'Несущие профили через 1200 мм (на плане красные), между ними поперечные.'], ['Подвесы', 'Точки на несущих профилях. Раскладка на плане предварительная.']].forEach(([a, b], i) => {
    const lx = 18 + i * 89.6; g.num(lx + 3, 172, String(i + 1)); g.text(a, lx + 8, 169.3, { bold: true }); g.text(b, lx, 178, { size: 9, color: GREY, w: 80 });
  });
  g.footer(4); add(g);
  g = Page(); g.text('Разрез потолка', 18, 16, { size: 25, serif: true });
  g.text('Несущий профиль висит на европодвесах. Решётки 600 × 600 мм крепятся к нему в одном уровне, поэтому потолок выглядит цельным.', 165, 17, { w: 114 });
  sectionG(g, d); g.line(18, 164, 279, 164);
  [[cell, 'ячейка, мм'], [d.h + ' мм', 'высота профиля'], ['10 мм', 'видимая ширина профиля'], ['600 × 600', 'модуль решётки, мм']].forEach(([a, b], i) => {
    g.text(a, 18 + i * 65.25, 169, { size: 24, serif: true, color: BR }); g.text(b, 18 + i * 65.25, 182, { size: 9, color: GREY });
  });
  g.footer(5); add(g);
  g = Page(); g.text('Решётка и крепление', 18, 16, { size: 25, serif: true });
  g.text('Решётка собирается из профилей «мама» и «папа»: они входят друг в друга пазами и образуют ровные ячейки.', 165, 17, { w: 114 });
  g.text('Модуль 600 × 600 мм на несущих профилях.', 18, 163, { size: 9, color: GREY, w: 170 });
  g.text('Справа: четыре модуля на подвесах и угол решётки крупно.', 193, 163, { size: 9, color: GREY, w: 86 });
  g.footer(6); add(g); g.img(kr.end, 18, 42, 170, 117); g.img(kr.all, 193, 42, 86, 57); g.img(kr.top, 193, 102, 86, 57);
  g = Page(); g.text('Решётка крупным\nпланом', 180, 22, { size: 25, serif: true });
  g.text(`Ячейка ${cell} мм: ${['мелкий рисунок, который хорошо прикрывает коммуникации над потолком и не мешает воздуху.', 'коммуникации прикрыты, а потолок не выглядит тяжёлым и свободно пропускает воздух.', 'открытый лёгкий потолок. Коммуникации над ним заметнее, поэтому пространство сверху часто красят в тёмный цвет.'][size]}`, 180, 52, { w: 99 });
  [['Система', 'классическая'], ['Ячейка', cell + ' мм'], ['Профиль', '10 × ' + d.h + ' мм'], ['Модуль', '600 × 600 мм'], ['Цвет', name]].forEach(([a, b], i) => {
    const y = 92 + i * 11; g.text(a, 180, y, { size: 10 }); g.text(b, 279, y, { size: 10, bold: true, align: 'right' }); g.line(180, y + 8, 279, y + 8);
  });
  g.footer(7, false, 180); add(g); g.img(A, 0, 0, 165, 210, { py: 0, zoom: 2.1, zx: .3, zy: 0, corner: true });
  g = Page(); g.text('Из чего\nсобран потолок', 18, 18, { size: 25, serif: true });
  g.text('Каркас и подвесы находятся выше решётки. К проводке и вентиляции можно добраться: модуль решётки снимается.', 160, 22, { w: 119 });
  [['Решётка', `Модуль 600 × 600 мм из П-образных профилей «мама» и «папа» 10 × ${d.h} мм, цвет ${name}.`, 18, 70], ['Несущий каркас', 'Профили того же сечения: несущие 2400 мм и поперечные.', 18, 112], ['Подвес', 'Крепит несущий профиль к перекрытию и задаёт уровень потолка.', 157, 70], ['Свет', 'Линии света на фото показаны для примера и в расчёт не входят.', 157, 112]].forEach(([a, b, u, v]) => {
    g.line(u, v, u + 122, v); g.text(a, u, v + 5, { size: 14, serif: true }); g.text(b, u, v + 13, { w: 122 });
  });
  g.text('Подробнее о продукции:\ncubica.by', 18, 160, { w: 122 });
  g.footer(8); add(g);
  g = Page(); g.img(B, 0, 0, 297, 112, { py: 0, zoom: 1.25, zx: .5, zy: 0, corner: true });
  g.rect(0, 112, 297, 98, '#2c231f');
  g.text('Что дальше', 18, 124, { size: 25, serif: true, color: CREAM });
  g.text('1. Посмотрите образец цвета.\n2. Согласуйте план и размеры после замера.\n3. Мы подготовим счёт и точную раскладку.', 18, 142, { color: '#e8e0d3' });
  g.x.drawImage(logoL, 160 * S, 124 * S, 52 * S, 52 * S * logoL.height / logoL.width);
  g.text('cubica.by\n+375 (44) 752-70-73, +375 (29) 555-45-92\n7527073@armstrong.by\nаг. Колодищи, ул. Минская, 5, офис 508. Пн–Пт 09:00–15:00', 160, 144, { color: '#e8e0d3' });
  g.text('Изображения показывают пример интерьера, а не ваше помещение. Мебель, отделка, свет и вид из окон условны. Материалы подготовлены для продукции CUBICA (cubica.by).', 18, 188, { size: 8, color: '#a99d8d', w: 261 });
  add(g);
  pages.views = [A, B]; pages.logo = logo;
  return pages;
}

/* ---------- окно PRO ---------- */
const TITLES = { meeting: 'Переговорная\nс потолком\nгрильято', shop: 'Магазин\nс потолком\nгрильято', reception: 'Ресепшен\nс потолком\nгрильято', cafe: 'Кафе\nс потолком\nгрильято', openspace: 'Открытый офис\nс потолком\nгрильято' };
for (const k in ROOMS) ROOMS[k].gtitle = TITLES[k];
const css = document.createElement('style');
css.textContent = `
#vz-bar{max-width:1280px;margin:0 auto 12px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:#2c231f;color:#f4f0e8;padding:12px 18px;border-radius:12px;font-size:14px}
#vz-open{background:#c00000;color:#fff;border:0;border-radius:8px;padding:12px 34px;font:700 15px 'Segoe UI',Arial;cursor:pointer}
#vz{position:fixed;inset:0;z-index:20000;background:rgba(20,14,10,.6);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:16px}
#vz.open{display:flex}
@media(max-width:600px){body.vz-on>*:not(#vz):not(#engine){display:none!important}#vz{position:static;min-height:100vh;box-sizing:border-box;padding:8px}}
#vz .box{background:#f4f0e8;border-radius:14px;width:100%;max-width:900px;padding:20px;color:#2a211c}
#vz h3{margin:0 0 4px;font-size:20px}
#vz .data{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
#vz .data span{background:#fff;border:1px solid #e2d8c6;border-radius:8px;padding:6px 12px;font-size:13px}
#vz select{font-size:15px;padding:8px;border-radius:8px;border:1px solid #cdbfa8}
#vz button,#vz a.dl{font:600 14px 'Segoe UI',Arial;padding:11px 20px;border-radius:8px;border:1px solid #cdbfa8;background:#fff;color:#2a211c;cursor:pointer;text-decoration:none;display:inline-block}
#vz .pr{background:#c00000!important;color:#fff!important;border-color:#c00000!important}
#vz button:disabled{opacity:.5;cursor:default}
#vz .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center}
#vz .pro{margin-top:16px;border-top:1px solid #d8ccb6;padding-top:12px}
#vz h4{margin:0;font-size:16px}
#vz input{width:110px;font-size:15px;padding:8px;border-radius:8px;border:1px solid #cdbfa8}
#vz .st2{margin-top:10px;font-size:14px}
#vz .st{margin-top:12px;font-size:14px;min-height:20px}
#vz .prev{display:grid;gap:10px;margin-top:12px}
#vz .prev img{width:100%;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.18)}`;
document.head.appendChild(css);
const box = document.createElement('div'); box.id = 'vz'; box.className = 'open';
box.innerHTML = `<div class="box"><h3>Визуал для клиента · грильято</h3><div class="from">Расчёт из счёта. Здесь его изменить нельзя.</div>
<label class="rm" style="display:none">Помещение из счёта <select id="vz-room"></select></label>
<div class="data"></div><label>Тип помещения <select id="vz-type">${Object.entries(ROOMS).map(([k, r]) => `<option value="${k}">${r.label}</option>`).join('')}</select></label>
<div class="acts"><button type="button" class="pr" id="vz-go" disabled>Собрать PDF</button><a class="dl pr" id="vz-dl" style="display:none">Скачать PDF</a><button type="button" id="vz-send" style="display:none">Отправить</button><button type="button" id="vz-close">Закрыть</button></div>
<div class="send" style="display:none"><div class="acts"><a class="dl" data-m="Telegram" href="https://web.telegram.org/" target="_blank" rel="noopener">Telegram</a><a class="dl" data-m="WhatsApp" href="https://web.whatsapp.com/" target="_blank" rel="noopener">WhatsApp</a><a class="dl" data-m="Viber" href="viber://chats">Viber</a><button type="button" id="vz-other" style="display:none">Другое приложение…</button></div></div>
<div class="st"></div>
<div class="pro" style="display:none"><h4>Проект и файлы для дизайнера</h4>
<div class="acts"><label>Низ потолка от пола, мм <input type="number" id="vz-h" min="2000" max="12000" step="10" placeholder="например 2900"></label></div>
<div class="acts"><button type="button" class="pr" id="vz-pro">Собрать проект и файлы</button><a class="dl" id="vz-prj" style="display:none">Скачать проект A3</a><a class="dl" id="vz-zip" style="display:none">Скачать все файлы (ZIP)</a></div>
<div class="st2"></div></div>
<div class="prev"></div></div>`;
document.body.appendChild(box);
const q = s => box.querySelector(s);
let rec = null, list = [], busy = false, url = null, file = null, last = null, proUrls = [];
const say = t => q('.st').textContent = t;
const canShare = () => !!(file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] }));
const phone = () => matchMedia('(pointer: coarse)').matches;
function messengers() { q('.send').style.display = ''; q('#vz-other').style.display = canShare() ? '' : 'none'; }
async function share() {
  try { await navigator.share({ files: [file], title: 'Проект потолка CUBICA' }); }
  catch (e) { if (e.name !== 'AbortError') { messengers(); say('Меню «Поделиться» здесь не открылось. Выберите мессенджер.'); } }
}
function reset() { q('.prev').innerHTML = ''; q('#vz-dl').style.display = q('#vz-send').style.display = q('.send').style.display = 'none'; q('#vz-go').style.display = ''; q('.pro').style.display = q('#vz-prj').style.display = q('#vz-zip').style.display = 'none'; q('.st2').textContent = ''; file = last = null; say(''); }

/* помещения грильято «классика» из записи журнала */
function classicRooms(r) {
  const meta = r.meta || {}, rooms = Array.isArray(r.rooms) && r.rooms.length ? r.rooms : [meta];
  return rooms.map((x, idx) => { const i = idx;
    const pick = k => x[k] !== undefined && x[k] !== '' ? x[k] : meta[k];
    const sys = pick('grSys'), cell = Number(pick('grCell')) || 100, raw = String(pick('grColor') || '9003');
    const color = raw === 'ral' ? String(pick('grRal') || '').replace(/\D/g, '') : raw;
    const poly = Array.isArray(x.polygon) && x.polygon.length > 2 ? x.polygon.map(p => Array.isArray(p) ? p : [p.x, p.y]) : null;
    return { idx, sys, cell, color, h: sys === 'cl27' ? 27 : 40, L: Number(x.L_in) || 0, W: Number(x.W_in) || 0, polygon: poly,
      roomName: x.name || 'Помещение ' + (i + 1), offX: Number(x.offsetX) || 0, offY: Number(x.offsetY) || 0,
      rotate90: !!x.rotate90, rigid: cell <= 75 || !!x.frameRigid };
  }).filter(x => (x.sys === 'cl27' || x.sys === 'cl40') && x.L > 0 && x.W > 0);
}
function render() {
  reset();
  const d = list[+q('#vz-room').value || 0];
  const okColor = !!COLS[d.color], okCell = [50, 75, 100, 120, 150, 200].includes(d.cell);
  q('.data').innerHTML = '';
  [d.roomName, `${mm(d.L)} × ${mm(d.W)} мм`, `классическое, ${d.h} мм`, `ячейка ${d.cell} × ${d.cell}`, 'RAL ' + (d.color || '?')].forEach(t => {
    const s = document.createElement('span'); s.textContent = t; q('.data').appendChild(s);
  });
  q('#vz-go').disabled = !(okColor && okCell);
  if (!okColor) say('Для этого цвета картинок пока нет. Есть RAL 9003, 7004, 7024 и 9005.');
  else if (!okCell) say('Для этой ячейки картинок нет.');
}
async function go() {
  if (busy) return;
  busy = true; q('#vz-go').disabled = q('#vz-type').disabled = q('#vz-room').disabled = true;
  try {
    const d = { ...list[+q('#vz-room').value || 0], room: q('#vz-type').value };
    const pages = await makeGrid(d, say);
    const doc = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true });
    pages.forEach((p, i) => { if (i) doc.addPage(); doc.addImage(p.toDataURL('image/jpeg', .9), 'JPEG', 0, 0, 297, 210); });
    const blob = doc.output('blob');
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    const a = q('#vz-dl');
    a.href = url; a.download = `CUBICA-grilyato-${ROOMS[d.room].file}-RAL${d.color}-${d.cell}x${d.cell}-h${d.h}.pdf`; a.style.display = '';
    file = new File([blob], a.download, { type: 'application/pdf' });
    q('#vz-send').style.display = ''; q('#vz-go').style.display = 'none';
    pages.forEach(p => { const i = new Image(); i.src = p.toDataURL('image/jpeg', .8); i.alt = 'Страница PDF'; q('.prev').appendChild(i); });
    last = { d, pages, blob }; q('.pro').style.display = '';
    say(`Готово: ${pages.length} страниц. Проверьте ниже и нажмите «Скачать PDF».`);
  } catch (e) { console.error(e); say('Не получилось собрать PDF: ' + e.message); }
  busy = false; q('#vz-go').disabled = q('#vz-type').disabled = q('#vz-room').disabled = false;
}
function crop(c, w, h) {
  const o = cnv(w, h), k = Math.max(w / c.width, h / c.height);
  o.getContext('2d').drawImage(c, (w - c.width * k) / 2, 0, c.width * k, c.height * k);
  return o.toDataURL('image/jpeg', .86);
}
async function goPro() {
  const tell = t => q('.st2').textContent = t, h = Math.round(+q('#vz-h').value);
  if (busy || !last) return;
  if (!(h >= 2000 && h <= 12000)) return tell('Укажите высоту от пола до низа потолка в миллиметрах, например 2900.');
  q('#vz-prj').style.display = q('#vz-zip').style.display = 'none';
  busy = true; q('#vz-pro').disabled = q('#vz-type').disabled = q('#vz-room').disabled = true;
  try {
    tell('Беру количества из калькулятора…');
    const [{ buildPro }, { calcRoom }] = await Promise.all([import('./pro/pro.js'), import('./grilyato-engine.js')]);
    const { d, pages, blob } = last, calc = await calcRoom(new URLSearchParams(location.search).get('jid'), d.idx);
    const lc = cnv(1000, 340), g = lc.getContext('2d'), l = pages.logo, k = Math.min(960 / l.width, 320 / l.height);
    g.fillStyle = '#fff'; g.fillRect(0, 0, 1000, 340); g.drawImage(l, (1000 - l.width * k) / 2, (340 - l.height * k) / 2, l.width * k, l.height * k);
    const res = await buildPro({ sys: 'gril', cell: d.cell, h: d.h, color: 'ral' + d.color, name: d.roomName, L: calc.L, W: calc.W, polygon: calc.polygon, items: calc.items }, {
      h, room: ROOMS[d.room].label, logo: lc.toDataURL('image/png'), render: crop(pages.views[0], 1372, 777),
      pictures: pages.views.map(c => c.toDataURL('image/jpeg', .9)), client: new Uint8Array(await blob.arrayBuffer())
    }, tell);
    proUrls.forEach(u => URL.revokeObjectURL(u));
    proUrls = [URL.createObjectURL(res.pdf), URL.createObjectURL(res.zip)];
    [['#vz-prj', proUrls[0], res.code + '_proekt-A3.pdf'], ['#vz-zip', proUrls[1], res.code + '_vse-fajly.zip']].forEach(([s, u, n]) => { const a = q(s); a.href = u; a.download = n; a.style.display = ''; });
    tell(`Готово: проект из ${res.sheets} листов A3 и архив с файлами.`);
    window.__vzPro = { sheets: res.sheets, names: res.names };
  } catch (e) { console.error(e); tell('Не получилось собрать файлы: ' + e.message); }
  busy = false; q('#vz-pro').disabled = q('#vz-type').disabled = q('#vz-room').disabled = false;
}
q('#vz-go').addEventListener('click', go);
q('#vz-pro').addEventListener('click', goPro);
q('#vz-type').addEventListener('change', reset);
q('#vz-room').addEventListener('change', render);
q('#vz-send').addEventListener('click', () => phone() && canShare() ? share() : messengers());
q('#vz-other').addEventListener('click', share);
q('.send').addEventListener('click', e => { if (e.target.closest('a[data-m]')) q('#vz-dl').click(); });
q('#vz-close').addEventListener('click', () => { parent.postMessage('cubica-pro-close', location.origin); });

function start() {
  const jid = new URLSearchParams(location.search).get('jid') || '', CJ = window.CubicaJournal;
  if (!jid) return say('Откройте PRO кнопкой напротив записи в журнале.');
  rec = CJ && CJ.get(jid);
  if (!rec) return say('Не нашёл эту запись. Обновите журнал и откройте PRO ещё раз.');
  list = classicRooms(rec);
  if (!list.length) return say('В этом счёте нет расчёта классического грильято.');
  if (rec.number) q('.from').textContent = `Расчёт из счёта № ${rec.number}. Здесь его изменить нельзя.`;
  list.forEach((d, i) => q('#vz-room').add(new Option(d.roomName, i)));
  q('.rm').style.display = list.length > 1 ? 'block' : 'none';
  render();
}
start();
