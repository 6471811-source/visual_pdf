// «Визуал»: PDF для клиента, проект и файлы для дизайнера из данных калькулятора (пробная версия)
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

/* ---------- потолок на фото ---------- */
function mips(tex) {
  return [0, 1, 2, 3].map(k => {
    const w = Math.max(8, 128 >> k), h = 768 >> k, c = cnv(w, h), x = c.getContext('2d');
    x.imageSmoothingQuality = 'high'; x.drawImage(tex, 0, 0, w, h);
    return { w, h, d: x.getImageData(0, 0, w, h).data };
  });
}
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
async function renderView(v, photo, M, p) {
  const c = cnv(photo.width, photo.height), ctx = c.getContext('2d');
  ctx.drawImage(photo, 0, 0);
  const iw = c.width, ch = Math.floor(Math.max(...v.poly.map(q => q[1]))) + 2;
  const id = ctx.getImageData(0, 0, iw, ch), D = id.data;
  const W = p.railW / 1000, HR = p.railH / 1000, G = p.gap / 1000, P = W + G, H = v.H, N = 3;
  const alongZ = v.dir === 'z';
  const lights = v.lights.map(([ax, c0]) => [ax, W / 2 + G / 2 + P * Math.round((c0 - W / 2 - G / 2) / P)]);
  const stBase = p.stringerPaint ? 34 : 105, soft = v.soft ? softLight(photo, v.poly) : null;
  const ral = RAL(p.color), white = p.color === 'ral9003', edge = p.color === 'ral9005' ? 34 : p.color === 'ral7024' ? 18 : 0;
  let even = null;
  if (ral) {
    const P0 = ctx.getImageData(0, 0, iw, ch).data;
    even = evenLight(soft || ((x, y) => { const o = (Math.min(ch - 1, y | 0) * iw + Math.min(iw - 1, x | 0)) * 4; return Math.pow((P0[o] + P0[o + 1] + P0[o + 2]) / 600, 1.5); }), v.poly, iw, ch);
  }
  for (let y = 0; y < ch; y++) {
    if (y % 60 === 0) await tick();
    for (let x = 0; x < iw; x++) {
      if (!insidePoly(v.poly, x + .5, y + .5)) continue;
      const o = (y * iw + x) * 4;
      const lum = (D[o] + D[o + 1] + D[o + 2]) / 3, light = even ? even(x, y) : soft ? soft(x, y) : Math.pow(lum / 200, 1.5);
      let R = 0, Gc = 0, B = 0;
      for (let sy = 0; sy < N; sy++) for (let sx = 0; sx < N; sx++) {
        const dx = (x + (sx + .5) / N - v.CX) / v.F, dy = (v.CY - (y + (sy + .5) / N)) / v.F;
        const z = H / dy, X = dx * z;
        const k = alongZ ? dx / dy : 1 / dy, q = k * H, s0 = alongZ ? z : X;
        let t = (q + W / 2) % P; if (t < 0) t += P;
        let idx = Math.floor((q + W / 2) / P);
        const bottom = t < W;
        const dist = k > 0 ? P - t : t - W, dY = dist / Math.max(Math.abs(k), 1e-6);
        const side = !bottom && dY <= HR;
        if (side && k > 0) idx++;
        const zz = side ? (H + dY) / dy : z, xx = dx * zz;
        const s = side ? (alongZ ? zz : xx) : s0;
        const across = bottom ? t / W : dY / HR;
        const hs = Math.abs(Math.sin(idx * 12.9898) * 43758.5453) % 1;
        let tt = (s / 1.1 + hs) % 2; if (tt < 0) tt += 2; if (tt > 1) tt = 2 - tt;
        let r, g, b;
        if (bottom || side) {
          const lv = Math.max(0, Math.min(3, Math.floor(Math.log2(Math.max(1, zz * zz / 7)))));
          const T = M[lv];
          const fx = (across * .55 + ((hs * 7) % 1) * .45) % 1;
          const ti = Math.max(0, Math.min(T.h - 1, (tt * T.h) | 0)), tj = Math.max(0, Math.min(T.w - 1, (fx * T.w) | 0));
          const oo = (ti * T.w + tj) * 4;
          let sh = bottom ? 1.12 * light * (ral ? 1 : .9 + .2 * ((hs * 13) % 1)) : (k > 0 ? .5 : .4) * light * (1 - .75 * dY / (dY + G));
          if (bottom && t < .003) sh *= 1.45; else if (bottom && t > W - .003) sh *= .45;
          if (white) sh *= bottom ? 1.02 : 1.25;
          r = T.d[oo] * sh; g = T.d[oo + 1] * sh; b = T.d[oo + 2] * sh;
          if (ral && bottom && t < .004) { r += edge; g += edge; b += edge; }
        } else {
          const zs = (H + HR) / dy, ss = alongZ ? zs : dx * zs;
          let sm = ss % 1.0; if (sm < 0) sm += 1.0;
          const dk = (sm < .030 ? (sm < .004 ? stBase * 1.8 : stBase) : white ? 62 : 8) * Math.min(1.15, light);
          r = dk; g = dk * .97; b = dk * .94;
        }
        const wall = X < v.XL + .014 || X > v.XR - .014 || z > v.ZB - .014;
        if (wall) { r = light * 58; g = light * 55; b = light * 52; }
        else {
          const d = Math.min(X - v.XL, v.XR - X, v.ZB - z), ao = 1 - .3 * Math.exp(-Math.max(d, 0) / .22);
          r *= ao; g *= ao; b *= ao;
        }
        for (const [ax, lc] of lights) {
          const a = Math.abs((ax === 'x' ? X : z) - lc), run = ax === 'x' ? z : X;
          for (const [z1, z2] of v.seg) {
            const inn = run > z1 && run < z2;
            if (inn && a < .024) {
              if (!wall) { if (a < .011) { r = 255; g = 238; b = 208; } else { r = 20; g = 19; b = 18; } }
            } else {
              const e = Math.max(0, z1 - run, run - z2), gl = .2 * Math.exp(-Math.hypot(a, e) / .09);
              if (gl > .002) { r += (255 - r) * gl * .8; g += (214 - g) * gl * .6; b += (160 - b) * gl * .3; }
            }
          }
        }
        R += Math.min(255, r); Gc += Math.min(255, g); B += Math.min(255, b);
      }
      D[o] = R / (N * N); D[o + 1] = Gc / (N * N); D[o + 2] = B / (N * N);
    }
  }
  ctx.putImageData(id, 0, 0);
  // знак cubica.by по всему фото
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

/* ---------- 3D: стрингер и крепление ---------- */
function render3d(p, tex) {
  const MM = .001, rw = p.railW * MM, rh = p.railH * MM, gap = p.gap * MM, pitch = rw + gap;
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setClearColor(new THREE.Color(CREAM), 1);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8e98a4, 1.7));
  const k1 = new THREE.DirectionalLight(0xffffff, 1.5); k1.position.set(-2.5, -3.5, 3); scene.add(k1);
  const k2 = new THREE.DirectionalLight(0xffffff, 1.3); k2.position.set(2, 4, 1.5); scene.add(k2);
  const smooth = cnv(64, 768), sx = smooth.getContext('2d');
  sx.drawImage(tex, 0, 0, 64, 768);
  const one = cnv(1, 1).getContext('2d'); one.drawImage(tex, 0, 0, 1, 1); const av = one.getImageData(0, 0, 1, 1).data;
  sx.fillStyle = `rgba(${av[0]},${av[1]},${av[2]},.55)`; sx.fillRect(0, 0, 64, 768);
  const t = new THREE.Texture(smooth); t.needsUpdate = true; t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(1.6, .4); t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const mRail = new THREE.MeshStandardMaterial({ map: t, roughness: .7, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: p.color === 'ral9003' ? .04 : p.color === 'ral7004' ? .08 : .3 });
  const mSteel = new THREE.MeshStandardMaterial({ color: p.color === 'ral9005' || p.color === 'ral7024' ? 0x9aa0a8 : 0x565b62, roughness: .45, metalness: .25 });
  const mTab = new THREE.MeshStandardMaterial({ color: 0xc3c8ce, roughness: .4, metalness: .2 });
  const n = Math.max(4, Math.min(48, Math.round(1.8 / pitch))), totalW = n * pitch - gap, len = 2.8, carL = totalW + .3;
  const xs = Array.from({ length: n }, (_, i) => -totalW / 2 + rw / 2 + i * pitch);
  const hw = rw / 2, wall = 1.2 * MM, fl = Math.min(5 * MM, hw - wall * 1.5);
  const sh = new THREE.Shape();
  [[-hw, rh], [-hw + fl, rh], [-hw + fl, rh - wall], [-hw + wall, rh - wall], [-hw + wall, wall], [hw - wall, wall], [hw - wall, rh - wall], [hw - fl, rh - wall], [hw - fl, rh], [hw, rh], [hw, 0]]
    .reduce((s, [x, y]) => (s.lineTo(x, y), s), (sh.moveTo(-hw, 0), sh));
  const railG = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false, steps: 1 }); railG.translate(0, 0, -len / 2);
  const railY = .01 - rh;
  const edgeG = new THREE.EdgesGeometry(railG, 30), edgeM = new THREE.LineBasicMaterial({ color: !RAL(p.color) ? 0x24160d : p.color === 'ral9005' || p.color === 'ral7024' ? 0x8d9299 : 0x55585c });
  xs.forEach(x => { const m = new THREE.Mesh(railG, mRail); m.position.set(x, railY, 0); m.add(new THREE.LineSegments(edgeG, edgeM)); scene.add(m); });
  const capG = new THREE.BoxGeometry(rw, rh, 1.5 * MM), caps = [];
  xs.forEach(x => [-1, 1].forEach(d => { const m = new THREE.Mesh(capG, mRail); m.position.set(x, railY + rh / 2, d * (len / 2 + .00075)); scene.add(m); caps.push(m); }));
  // стрингер: стенки с пазами под рейки
  const carW = .03, carH = .02, T = 1.5 * MM, slot = .01;
  const side = Math.min(6 * MM, gap / 2 - .3 * MM), arm = Math.min(5 * MM, hw - 2.5 * MM);
  const leg = new THREE.Shape(); leg.moveTo(-carL / 2, 0);
  xs.forEach(rx => {
    [[rx - hw - side, 0], [rx - hw - side, slot], [rx - hw + 2 * MM + arm, slot], [rx - hw + 2 * MM + arm, slot - 2 * MM], [rx - hw + 2 * MM, slot - 2 * MM], [rx - hw + 2 * MM, 0],
     [rx + hw - 2 * MM, 0], [rx + hw - 2 * MM, slot - 2 * MM], [rx + hw - 2 * MM - arm, slot - 2 * MM], [rx + hw - 2 * MM - arm, slot], [rx + hw + side, slot], [rx + hw + side, 0]]
      .forEach(([x, y]) => leg.lineTo(x, y));
  });
  leg.lineTo(carL / 2, 0); leg.lineTo(carL / 2, carH - T); leg.lineTo(-carL / 2, carH - T);
  const legG = new THREE.ExtrudeGeometry(leg, { depth: T, bevelEnabled: false, steps: 1 }); legG.translate(0, 0, -T / 2);
  const flG = new THREE.BoxGeometry(carL, T, carW), rodG = new THREE.CylinderGeometry(3.2 * MM, 3.2 * MM, .52, 10);
  const nutG = new THREE.CylinderGeometry(8 * MM, 8 * MM, 6 * MM, 6), ancG = new THREE.CylinderGeometry(8 * MM, 5 * MM, .05, 12);
  const tabG = new THREE.BoxGeometry(Math.min(2.7 * MM, gap * .4), slot, T * 1.4);
  const brass = new THREE.MeshStandardMaterial({ color: 0xc9a961, roughness: .4, metalness: .4 });
  [-1.2, 0, 1.2].forEach(cz => {
    const top = new THREE.Mesh(flG, mSteel); top.position.set(0, carH - T / 2, cz); scene.add(top);
    [-1, 1].forEach(d => {
      const l = new THREE.Mesh(legG, mSteel); l.position.set(0, 0, cz + d * (carW / 2 - T / 2)); scene.add(l);
      xs.forEach(rx => [-1, 1].forEach(e => { const tb = new THREE.Mesh(tabG, mTab); tb.position.set(rx + e * (hw + Math.min(1.5 * MM, gap * .25)), slot / 2, cz + d * (carW / 2)); scene.add(tb); }));
    });
    const nh = Math.max(2, Math.round(totalW / .9) + 1);
    for (let i = 0; i < nh; i++) {
      const hx = -(totalW - .2) / 2 + i * (totalW - .2) / (nh - 1);
      const rod = new THREE.Mesh(rodG, mTab); rod.position.set(hx, carH + .26, cz); scene.add(rod);
      const nut = new THREE.Mesh(nutG, mTab); nut.position.set(hx, carH + .003, cz); scene.add(nut);
      const an = new THREE.Mesh(ancG, brass); an.position.set(hx, carH + .545, cz); scene.add(an);
    }
  });
  const cam = new THREE.PerspectiveCamera(30, 1, .005, 50);
  const k = Math.max(1, rh / .08, pitch / .12);
  function shot(w, h, pos, tg, fov, withCaps) {
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = fov; cam.updateProjectionMatrix();
    cam.position.set(...pos); cam.lookAt(...tg); caps.forEach(c => c.visible = withCaps);
    renderer.render(scene, cam);
    const c = cnv(w, h); c.getContext('2d').drawImage(renderer.domElement, 0, 0); return c;
  }
  const near = (tg, off) => tg.map((v, i) => v + off[i] * k);
  const e = [0, .025 - rh / 2, 1.25], u = [0, 0, 1.18];
  const out = {
    end: shot(1004, 691, near(e, [.36, .185, .80]), e, 26, false),
    all: shot(508, 337, [3.3, 2.6, 4.1], [0, .2, 0], 31, true),
    top: shot(508, 337, near(u, [.34, .36, .44]), u, 24, false)
  };
  renderer.dispose(); renderer.forceContextLoss();
  return out;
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

function drawPlan(g, d, wood) {
  const x = g.x, P = d.polygon || [[0, 0], [d.L, 0], [d.L, d.W], [0, d.W]];
  const minX = Math.min(...P.map(p => p[0])), maxX = Math.max(...P.map(p => p[0])), minY = Math.min(...P.map(p => p[1])), maxY = Math.max(...P.map(p => p[1]));
  const bw = maxX - minX, bh = maxY - minY, s = Math.min(215 / bw, 108 / bh);
  const ox = 148.5 - bw * s / 2, oy = 40 + (108 - bh * s) / 2;
  const X = v => (ox + (v - minX) * s) * S, Y = v => (oy + (v - minY) * s) * S;
  const path = () => { x.beginPath(); P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); x.closePath(); };
  const darkRail = d.color === 'ral9005' || d.color === 'ral7024';
  x.save(); path(); x.fillStyle = darkRail ? '#cfc7ba' : d.color === 'ral9003' ? '#4a4641' : '#15100d'; x.fill(); x.clip();
  const seg = (arr, col, w) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); arr.forEach(q => { x.moveTo(X(q[0]), Y(q[1])); x.lineTo(X(q[2]), Y(q[3])); }); x.stroke(); };
  seg(d.rails, wood, Math.max(1, d.railW * s * S));
  seg(d.stringers, darkRail || d.color === 'ral9003' || d.color === 'ral7004' ? '#b3261e' : '#d9d4cc', Math.max(1.5, 30 * s * S));
  d.hangers.forEach(h => { x.beginPath(); x.arc(X(h[0]), Y(h[1]), Math.max(3, 40 * s * S), 0, 7); x.fillStyle = '#fff'; x.fill(); x.strokeStyle = BR; x.lineWidth = 2; x.stroke(); });
  x.restore(); path(); x.strokeStyle = '#6f665d'; x.lineWidth = 2 * S; x.stroke();
  const bottom = oy + bh * s, right = ox + bw * s;
  g.dim(ox, bottom + 7, right, bottom + 7, mm(bw));
  g.dim(right + 8, oy, right + 8, bottom, mm(bh), true);
}

function drawSection(g, d, wood) {
  const x = g.x, W = d.railW, H = d.railH, G = d.gap, n = 4, total = n * W + (n - 1) * G;
  const k = Math.min(122 / total, 52 / H, 1.1);           // мм листа на мм потолка
  const x0 = 26 + (135 - total * k) / 2, st = 106, top = st + 10 * k, P = W + G;
  const R = (a, b, w, h, f) => g.rect(a, b, w, h, f);
  x.save(); x.beginPath(); x.rect((x0 - 8) * S, 62 * S, (total * k + 16) * S, 5 * S); x.clip();
  for (let a = x0 - 14; a < x0 + total * k + 14; a += 3) g.line(a, 67, a + 5, 62, '#9a8468', .35);
  x.restore(); g.line(x0 - 8, 67, x0 + total * k + 8, 67, INK, .3);
  const hx = [x0 + (P * .5 + W * .5) * k, x0 + (P * 2 + W * .5) * k];
  hx.forEach(a => { g.line(a, 67, a, st, '#555', .9); R(a - 1.5, 67, 3, 3.5, '#b8934f'); R(a - 2, st - 1.6, 4, 1.6, '#8a8f96'); });
  const darkRail = d.color === 'ral9005' || d.color === 'ral7024';
  R(x0 - 7, st, total * k + 14, 20 * k, darkRail ? '#9298a0' : '#34373b');
  const t = Math.max(.5, 1.4 * k), f = Math.min(5, W / 3) * k;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * P * k, w = W * k, h = H * k;
    x.beginPath();
    [[a, top], [a + f, top], [a + f, top + t], [a + t, top + t], [a + t, top + h - t], [a + w - t, top + h - t], [a + w - t, top + t], [a + w - f, top + t], [a + w - f, top], [a + w, top], [a + w, top + h], [a, top + h]]
      .forEach(([u, v], j) => x[j ? 'lineTo' : 'moveTo'](u * S, v * S));
    x.closePath(); x.fillStyle = wood; x.fill(); x.strokeStyle = d.color.startsWith('ral') ? '#55585c' : '#3a2315'; x.lineWidth = 1.5; x.stroke();
    const tw = Math.min(3, G * .4) * k; R(a - tw, top, tw, 10 * k, '#c3c8ce'); R(a + w, top, tw, 10 * k, '#c3c8ce');
  }
  const yb = top + H * k + 7;
  g.dim(x0, yb, x0 + W * k, yb, String(W)); g.text('рейка', x0 + W * k / 2, yb + 1, { size: 7, color: GREY, align: 'center' });
  const g0 = x0 + (P + W) * k; g.dim(g0, yb, g0 + G * k, yb, String(G)); g.text('просвет', g0 + G * k / 2, yb + 1, { size: 7, color: GREY, align: 'center' });
  g.dim(x0 - 11, top, x0 - 11, top + H * k, String(H), true);
  const end = x0 + total * k, lx = Math.min(end + 11, 168);
  [[64.5, 'перекрытие', end + 9], [86, 'шпилька-подвес', hx[1] + 1], [st + 3, 'стрингер', end + 8], [top + H * k * .72, 'рейка', end + 1]].forEach(([y, label, from]) => {
    if (from < lx - 2) g.line(from, y, lx - 2, y, '#b9a990', .2);
    g.text(label, lx, y - 2.2, { size: 8 });
  });
  // крупный узел
  const nk = Math.min(.9, 46 / W), nw = W * nk, nx = 239 - nw / 2, nTop = 88, nst = nTop - 10 * nk, nbot = nTop + 10 * nk;
  const nh = Math.min(H * nk, 42), cutoff = H * nk > 42, tt = Math.max(.8, 1.4 * nk), ff = Math.min(5, W / 3) * nk;
  R(nx - 10, nst, nw + 20, nbot - nst, darkRail ? '#9298a0' : '#43474c');
  const tw = Math.min(3, G * .4) * nk;
  R(nx - tw, nTop, tw, 10 * nk, '#c3c8ce'); R(nx + nw, nTop, tw, 10 * nk, '#c3c8ce');
  R(nx, nTop, ff, tt, wood); R(nx + nw - ff, nTop, ff, tt, wood);
  R(nx, nTop, tt, nh, wood); R(nx + nw - tt, nTop, tt, nh, wood);
  if (cutoff) g.text('разрыв по высоте', 239, nTop + nh - 4, { size: 7, color: GREY, align: 'center' }); else R(nx, nTop + nh - tt, nw, tt, wood);
  const lab = (n, px, py, qx, qy) => { g.line(px, py, qx, qy, BR, .3); g.num(qx, qy, n, 3); };
  lab('1', nx + nw + 6, nst + 2, 273, 68); lab('2', nx + nw + tw / 2, nTop + 7 * nk, 273, 108); lab('3', nx + 2, nTop + .5, 205, 110);
  g.dim(nx, nTop + nh + 6, nx + nw, nTop + nh + 6, String(W));
  g.text('Узел крепления', 203, 141, { size: 9, bold: true });
  g.text('1. Стрингер с пазом под рейку\n2. Фиксатор вдоль борта\n3. Загиб рейки лежит в пазу', 203, 146, { size: 8.5, color: GREY });
}

async function makePages(d, say) {
  const R = ROOMS[d.room || 'meeting'], other = !!R.views, vw = other ? R.views : VIEWS;
  const c = d.color, name = cname(c), T = COLORS[c];
  say('Загружаю фото и подборку цвета…');
  await Promise.all([new FontFace('Prata', 'url(img/prata.ttf)'), new FontFace('Golos', 'url(img/golos.ttf)', { weight: '400 900' })].map(f => f.load().then(x => document.fonts.add(x))));
  const [pa, pb, pc, board, tex, o0, o1, o2, logo, logoL] = await Promise.all(
    [other ? `../rooms/${d.room}_${c}_a` : `${c}_a`, other ? `../rooms/${d.room}_${c}_b` : `${c}_b`, other ? null : `${c}_c`, `${c}_board`, `${c}_tex`, 'obj0', 'obj1', 'obj2'].map(n => n && load(n.startsWith('../') ? `${n.slice(3)}.jpg` : `img/${n}.jpg`)).concat(load('img/logo.png'), load('img/logo_light.png')));
  const M = mips(tex);
  const tc = cnv(1, 1).getContext('2d'); tc.drawImage(tex, 0, 0, 1, 1);
  const px = tc.getImageData(0, 0, 1, 1).data, wood = `rgb(${Math.min(255, px[0] * 1.05)},${Math.min(255, px[1] * 1.05)},${Math.min(255, px[2] * 1.05)})`;
  say('Рисую потолок: ракурс 1…'); const A = await renderView(vw.a, pa, M, d);
  say('Рисую потолок: ракурс 2…'); const B = await renderView(vw.b, pb, M, d);
  if (!other) say('Рисую потолок: ракурс 3…'); const C = other ? B : await renderView(vw.c, pc, M, d);
  say('Собираю стрингер в 3D…'); await tick();
  let kr = null; try { kr = render3d(d, tex); } catch (e) { console.warn('3D недоступно', e); }
  say('Оформляю страницы…'); await tick();

  const { railW: w, railH: h, gap } = d, painted = d.stringerPaint;
  const strName = painted ? 'окрашенный, чёрный' : 'оцинкованный';
  const feel = gap <= 30 ? 'плотным и спокойным' : gap <= 60 ? 'ровным и выразительным' : 'лёгким и воздушным';
  const pages = [];
  const add = (g, wm = true) => { if (wm) g.wm(); pages.push(g.c); return g; };
  let g;
  // 1 обложка
  g = Page(); g.x.drawImage(logo, 18 * S, 18 * S, 52 * S, 52 * S * logo.height / logo.width);
  g.text(R.title, 18, 64, { size: 34, serif: true });
  g.text('Проект потолка в цвете ' + name, 18, 120, { size: 12 });
  g.line(18, 170, 130, 170);
  g.text(`Кубообразная рейка CUBICA ${w} × ${h} мм, просвет между рейками ${gap} мм, стрингер ${painted ? 'чёрный' : 'оцинкованный'}\n${new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}`, 18, 174, { size: 9, color: GREY, w: 112 });
  add(g); g.img(A, 148.5, 0, 148.5, 210, { py: 0, corner: true });
  // 2 цвет
  g = Page(); g.text('Цвет ' + name, 18, 18, { size: 25, serif: true });
  g.text(T[2], 18, 37, { w: 115 });
  g.text('Экран и печать меняют оттенок. Перед заказом посмотрите живой образец при свете вашего помещения.', 18, 161, { size: 9, color: GREY, w: 115 });
  g.footer(2, false, 18, 133); g.wm(); g.img(B, 18, 80, 118, 76, { py: 0, corner: true }); g.img(board, 148.5, 0, 148.5, 210); pages.push(g.c);
  // 3 интерьер
  g = Page(); g.text(T[0] + '\n' + T[1], 18, 141, { size: 23, serif: true });
  g.text(`Рейка ${name} собирает потолок в один ровный ритм. Просвет ${gap} мм делает рисунок ${feel}.`, 128, 145, { w: 70 });
  g.text(c === 'ral9003' ? 'В просветах остаётся мягкая тень, которая подчёркивает белые линии рейки.' : 'В просветах остаётся глубокая тень, которая подчёркивает линии рейки.', 208, 145, { w: 70 });
  g.footer(3); add(g); g.img(C, 0, 0, 297, 128, { py: other ? .12 : .08, corner: true });
  // 4 другой ракурс (только переговорная: у неё три фото)
  if (!other) {
  g = Page(); g.img(B, 0, 0, 297, 210, { corner: true });
  g.rect(16, 160, 100, 36, CREAM); g.text('Вид с другой стороны', 23, 165, { size: 19, serif: true });
  g.text('Линии рейки уходят к стеклянной перегородке и визуально вытягивают комнату.', 23, 178, { size: 9, color: GREY, w: 86 });
  pages.push(g.c);
  }
  // 5 план по расчёту
  g = Page(); g.text('План потолка', 18, 16, { size: 25, serif: true });
  g.text(`${d.name ? d.name + '. ' : ''}Раскладка по расчёту.\nРазмеры в миллиметрах.`, 279, 18, { size: 9, color: GREY, align: 'right' });
  drawPlan(g, d, wood);
  g.line(18, 165, 279, 165);
  [['Рейка ' + name, `Сечение ${w} × ${h} мм, между рейками ${gap} мм.`], ['Стрингер', `Поперёк реек, ${strName}. На плане показан ${RAL(d.color) ? 'красным' : 'светлым'}.`], ['Подвесы', 'Точки на стрингерах по раскладке расчёта.']].forEach(([a, b], i) => {
    const lx = 18 + i * 89.6; g.num(lx + 3, 172, String(i + 1)); g.text(a, lx + 8, 169.3, { bold: true }); g.text(b, lx, 178, { size: 9, color: GREY, w: 80 });
  });
  g.footer(pages.length + 1); add(g);
  // 6 разрез
  g = Page(); g.text('Разрез потолка', 18, 16, { size: 25, serif: true });
  g.text('Стрингер висит на шпильках. Рейка заходит в его паз сверху на 10 мм, а фиксаторы загибаются и держат её.', 165, 17, { w: 114 });
  drawSection(g, d, wood);
  g.line(18, 164, 279, 164);
  [[`${w} × ${h}`, 'сечение рейки, мм'], [`${gap} мм`, 'шаг: просвет между рейками'], ['10 мм', 'заход рейки в паз стрингера'], ['15 лет', 'гарантия на рейку']].forEach(([a, b], i) => {
    g.text(a, 18 + i * 65.25, 169, { size: 24, serif: true, color: BR }); g.text(b, 18 + i * 65.25, 182, { size: 9, color: GREY });
  });
  g.footer(pages.length + 1); add(g);
  // 7 стрингер 3D
  if (kr) {
    g = Page(); g.text('Стрингер и крепление', 18, 16, { size: 25, serif: true });
    g.text(`Пазы в стрингере сразу задают ровный просвет ${gap} мм: рейки не нужно размечать по месту.`, 165, 17, { w: 114 });
    g.text('Вид с торца. Пазы стрингера и П-образный профиль рейки, заглушки сняты.', 18, 163, { size: 9, color: GREY, w: 170 });
    g.text('Справа: каркас целиком и узел на подвесе. Стрингер на схемах показан серым, чтобы читались детали.', 193, 163, { size: 9, color: GREY, w: 86 });
    g.footer(pages.length + 1); add(g); g.img(kr.end, 18, 42, 170, 117); g.img(kr.all, 193, 42, 86, 57); g.img(kr.top, 193, 102, 86, 57);
  }
  // 8 крупный план
  g = Page(); g.text('Рейка крупным\nпланом', 180, 22, { size: 25, serif: true });
  g.text(`Сечение ${w} × ${h} мм: боковая грань даёт потолку объём, когда смотришь под углом.`, 180, 52, { w: 99 });
  [['Профиль', 'П-образный'], ['Сечение', `${w} × ${h} мм`], ['Шаг (просвет)', `${gap} мм`], ['Покрытие', RAL(c) ? 'окраска ' + name : 'под дерево, ' + name], ['Стрингер', strName]].forEach(([a, b], i) => {
    const y = 92 + i * 11; g.text(a, 180, y, { size: 10 }); g.text(b, 279, y, { size: 10, bold: true, align: 'right' }); g.line(180, y + 8, 279, y + 8);
  });
  g.footer(pages.length + 1, false, 180); add(g); g.img(A, 0, 0, 165, 210, { py: 0, zoom: 1.75, zx: .3, zy: 0, corner: true });
  // 9 состав
  g = Page(); g.text('Из чего\nсобран потолок', 18, 18, { size: 25, serif: true });
  g.text('Всё, что держит потолок, спрятано выше линии рейки. К проводке можно добраться: рейка снимается без повреждений.', 160, 22, { w: 119 });
  [['Рейка', `П-образный профиль ${w} × ${h} мм из оцинкованной стали с полимерным покрытием ${RAL(c) ? 'цвета ' : ''}${name}. Не боится влаги.`, 18, 70], ['Стрингер', `Несущий профиль с пазами и фиксаторами, ${strName}. Задаёт просвет ${gap} мм.`, 18, 112], ['Подвес', 'Крепит стрингер к перекрытию и задаёт уровень потолка.', 157, 70], ['Свет', 'Линии света на фото показаны для примера и в расчёт не входят.', 157, 112]].forEach(([a, b, u, v]) => {
    g.line(u, v, u + 122, v); g.text(a, u, v + 5, { size: 14, serif: true }); g.text(b, u, v + 13, { w: 122 });
  });
  g.text('Гарантия на рейку 15 лет. Подробнее:\ncubica.by/kubicheskaya-reyka', 18, 160, { w: 122 });
  g.text('Раскладку реек вы получаете после согласования и оплаты.', 157, 160, { w: 122 });
  g.footer(pages.length + 1); add(g);
  // 10 объекты
  g = Page(); g.img(o0, 0, 0, 148.5, 210, { py: .4 });
  g.rect(10, 176, 92, 23, CREAM); g.text('Ресторан, Силичи', 16, 179, { size: 14, serif: true }); g.text('Рейка под дерево на скатах кровли', 16, 188, { size: 9, color: GREY });
  g.text('Уже работает', 160, 14, { size: 25, serif: true });
  g.img(o1, 160, 32, 119, 76, { py: .35 }); g.text('Отель Kempinski, Минск · белая рейка и чёрные ниши со светом', 160, 109, { size: 9, color: GREY });
  g.img(o2, 160, 119, 119, 76, { py: .3 }); g.text('ЖК «Северный берег» · рейка и линии света', 160, 196, { size: 9, color: GREY });
  add(g);
  // 11 контакты
  g = Page(); g.img(B, 0, 0, 297, 112, { py: 0, zoom: 1.25, zx: .5, zy: 0, corner: true });
  g.rect(0, 112, 297, 98, '#2c231f');
  g.text('Что дальше', 18, 124, { size: 25, serif: true, color: CREAM });
  g.text('1. Посмотрите образец цвета.\n2. Согласуйте план и размеры после замера.\n3. Мы подготовим счёт и точную раскладку.', 18, 142, { color: '#e8e0d3' });
  g.x.drawImage(logoL, 160 * S, 124 * S, 52 * S, 52 * S * logoL.height / logoL.width);
  g.text('cubica.by\n+375 (44) 752-70-73, +375 (29) 555-45-92\n7527073@armstrong.by\nаг. Колодищи, ул. Минская, 5, офис 508. Пн–Пт 09:00–15:00', 160, 144, { color: '#e8e0d3' });
  g.text('Изображения показывают пример интерьера, а не ваше помещение. Мебель, отделка, свет и вид из окон условны. Материалы подготовлены для продукции CUBICA (cubica.by).', 18, 188, { size: 8, color: '#a99d8d', w: 261 });
  add(g);
  pages.views = other ? [A, B] : [A, B, C];
  pages.logo = logo;
  return pages;
}

async function makePdf(d, say) {
  const pages = await makePages(d, say);
  say('Складываю PDF…'); await tick();
  const doc = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true });
  pages.forEach((p, i) => { if (i) doc.addPage(); doc.addImage(p.toDataURL('image/jpeg', .9), 'JPEG', 0, 0, 297, 210); });
  return { doc, pages };
}

/* ---------- окно «Визуал» ---------- */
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
const box = document.createElement('div'); box.id = 'vz';
box.innerHTML = `<div class="box"><h3>Визуал для клиента</h3><div class="from">Расчёт из счёта. Здесь его изменить нельзя.</div>
<label class="rm" style="display:none">Помещение из счёта <select id="vz-room"></select></label>
<div class="data"></div><label>Тип помещения <select id="vz-type">${Object.entries(ROOMS).map(([k, r]) => `<option value="${k}">${r.label}</option>`).join('')}</select></label>
<div class="acts"><button type="button" class="pr" id="vz-go">Собрать PDF</button><a class="dl pr" id="vz-dl" style="display:none">Скачать PDF</a><button type="button" id="vz-send" style="display:none">Отправить</button><button type="button" id="vz-close">Закрыть</button></div>
<div class="send" style="display:none"><div class="acts"><a class="dl" data-m="Telegram" href="https://web.telegram.org/" target="_blank" rel="noopener">Telegram</a><a class="dl" data-m="WhatsApp" href="https://web.whatsapp.com/" target="_blank" rel="noopener">WhatsApp</a><a class="dl" data-m="Viber" href="viber://chats">Viber</a><button type="button" id="vz-other" style="display:none">Другое приложение…</button></div></div>
<div class="pro" style="display:none"><h4>Проект и файлы для дизайнера</h4><div class="acts"><label>Черновой потолок от пола, мм <input id="vz-hc" type="number" inputmode="numeric" placeholder="3300"></label><label>Низ рейки от пола, мм <input id="vz-h" type="number" inputmode="numeric" placeholder="2900"></label></div>
<div class="acts"><button type="button" class="pr" id="vz-pro">Собрать проект и файлы</button><a class="dl" id="vz-prj" style="display:none">Скачать проект (PDF)</a><a class="dl" id="vz-zip" style="display:none">Скачать все файлы (ZIP)</a></div><div class="st2"></div></div>
<div class="st"></div><div class="prev"></div></div>`;
document.body.appendChild(box);
const q = s => box.querySelector(s);
let data = null, busy = false, url = null, file = null, last = null, proUrls = [];
function resetOut() {
  q('.prev').innerHTML = ''; q('#vz-dl').style.display = 'none'; hideSend(); file = null; last = null; q('.st').textContent = ''; q('#vz-go').style.display = '';
  q('.pro').style.display = 'none'; q('#vz-prj').style.display = q('#vz-zip').style.display = 'none'; q('.st2').textContent = ''; q('#vz-pro').disabled = false;
}
const canShare = () => !!(file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] }));
const phone = () => matchMedia('(pointer: coarse)').matches;
function hideSend() { q('#vz-send').style.display = 'none'; q('.send').style.display = 'none'; }
function messengers() { q('.send').style.display = ''; q('#vz-other').style.display = canShare() ? '' : 'none'; }
async function share() {
  try { await navigator.share({ files: [file], title: 'Проект потолка CUBICA' }); }
  catch (e) {
    if (e.name === 'AbortError') return;
    messengers(); q('.st').textContent = 'Меню «Поделиться» здесь не открылось. Выберите мессенджер.';
  }
}
function open() {
  document.body.classList.add('vz-on'); if (busy) { box.classList.add('open'); return; }
  data = window.CubicaVisualData && window.CubicaVisualData();
  render();
  const names = data && data.names || [];
  q('.rm').style.display = names.length > 1 ? 'block' : 'none';
  q('#vz-room').innerHTML = '';
  names.forEach((n, k) => q('#vz-room').add(new Option(n, k)));
  if (names.length > 1) q('#vz-room').value = data.idx;
  if (window.CubicaVisualRecord) q('.from').textContent = `Расчёт из счёта № ${window.CubicaVisualRecord}. Здесь его изменить нельзя.`;
  box.classList.add('open');
}
function render() {
  resetOut();
  const ok = data && COLORS[data.color];
  if (!data) q('.data').innerHTML = '<span>В этом счёте нет расчёта.</span>';
  else q('.data').innerHTML = [data.name || 'Помещение на экране', `${mm(data.L)} × ${mm(data.W)} мм`, `рейка ${data.railW} × ${data.railH}`, `шаг (просвет) ${data.gap} мм`, data.colorLabel || data.color, data.stringerPaint ? 'стрингер окрашенный' : 'стрингер без покраски'].map(t => `<span></span>`).join('');
  if (data) [...q('.data').children].forEach((el, i) => el.textContent = [data.name || 'Помещение на экране', `${mm(data.L)} × ${mm(data.W)} мм`, `рейка ${data.railW} × ${data.railH}`, `шаг (просвет) ${data.gap} мм`, data.colorLabel || data.color, data.stringerPaint ? 'стрингер окрашенный' : 'стрингер без покраски'][i]);
  q('#vz-go').disabled = !ok;
  if (data && !ok) q('.st').textContent = 'Для этого цвета интерьера пока нет. Есть восемь цветов под дерево и RAL 9003, 9005, 7024, 7004.';
}
async function go() {
  busy = true; q('#vz-go').disabled = true; q('#vz-type').disabled = q('#vz-room').disabled = true;
  data.room = q('#vz-type').value;
  const say = t => q('.st').textContent = t;
  try {
    const { doc, pages } = await makePdf(data, say);
    if (url) URL.revokeObjectURL(url);
    const blob = doc.output('blob');
    url = URL.createObjectURL(blob);
    const a = q('#vz-dl'), name = cname(data.color).replace(' ', '');
    a.href = url; a.download = `CUBICA-${ROOMS[data.room].file}-${name}-${data.railW}x${data.railH}-${data.gap}.pdf`; a.style.display = '';
    file = new File([blob], a.download, { type: 'application/pdf' });
    q('#vz-send').style.display = '';
    q('#vz-go').style.display = 'none';
    pages.forEach(p => { const i = new Image(); i.src = p.toDataURL('image/jpeg', .8); i.alt = 'Страница PDF'; q('.prev').appendChild(i); });
    say(`Готово: ${pages.length} страниц. Проверьте ниже и нажмите «Скачать PDF».`);
    window.__vzLast = { pages: pages.length };
    last = { pages, blob }; q('.pro').style.display = '';
  } catch (e) {
    console.error(e); say('Не получилось собрать PDF: ' + e.message); q('#vz-go').disabled = false;
  }
  busy = false; q('#vz-type').disabled = q('#vz-room').disabled = false;
}
function crop(c, w, h) {
  const o = cnv(w, h), k = Math.max(w / c.width, h / c.height);
  o.getContext('2d').drawImage(c, (w - c.width * k) / 2, 0, c.width * k, c.height * k);
  return o.toDataURL('image/jpeg', .86);
}
async function goPro() {
  const say = t => q('.st2').textContent = t;
  const hc = Math.round(+q('#vz-hc').value), h = Math.round(+q('#vz-h').value);
  q('#vz-prj').style.display = q('#vz-zip').style.display = 'none';
  if (!(h >= 2000 && h <= 12000)) return say('Укажите высоту от пола до низа рейки в миллиметрах, например 2900.');
  if (!(hc >= h + data.railH + 50)) return say(`Черновой потолок должен быть не ниже ${h + data.railH + 50} мм: над рейкой нужно место для стрингера и подвеса.`);
  busy = true; q('#vz-pro').disabled = true; q('#vz-type').disabled = q('#vz-room').disabled = true;
  try {
    const { buildPro } = await import('./pro/pro.js');
    const lc = cnv(1000, 340), g = lc.getContext('2d'), l = last.pages.logo, k = Math.min(960 / l.width, 320 / l.height);
    g.fillStyle = '#fff'; g.fillRect(0, 0, 1000, 340); g.drawImage(l, (1000 - l.width * k) / 2, (340 - l.height * k) / 2, l.width * k, l.height * k);
    const res = await buildPro(data, {
      h, hc, room: ROOMS[data.room].label, logo: lc.toDataURL('image/png'), render: crop(last.pages.views[0], 1372, 777),
      pictures: last.pages.views.map(c => c.toDataURL('image/jpeg', .9)), client: new Uint8Array(await last.blob.arrayBuffer())
    }, say);
    proUrls.forEach(u => URL.revokeObjectURL(u));
    proUrls = [URL.createObjectURL(res.pdf), URL.createObjectURL(res.zip)];
    [['#vz-prj', proUrls[0], res.code + '_proekt-A3.pdf'], ['#vz-zip', proUrls[1], res.code + '_vse-fajly.zip']].forEach(([s, u, n]) => { const a = q(s); a.href = u; a.download = n; a.style.display = ''; });
    say(`Готово: проект из ${res.sheets} листов A3 и архив с файлами.`);
    window.__vzPro = { sheets: res.sheets, names: res.names };
  } catch (e) { console.error(e); say('Не получилось собрать файлы: ' + e.message); }
  busy = false; q('#vz-pro').disabled = false; q('#vz-type').disabled = q('#vz-room').disabled = false;
}
document.getElementById('vz-open').addEventListener('click', open);
q('#vz-go').addEventListener('click', go);
q('#vz-pro').addEventListener('click', goPro);
q('#vz-type').addEventListener('change', resetOut);
q('#vz-send').addEventListener('click', () => phone() && canShare() ? share() : messengers());
q('#vz-other').addEventListener('click', share);
box.querySelectorAll('[data-m]').forEach(l => l.addEventListener('click', () => {
  q('#vz-dl').click();
  q('.st').textContent = `PDF скачан в «Загрузки». В ${l.dataset.m} откройте чат, нажмите на скрепку и выберите файл ${file.name}.`;
}));
q('#vz-close').addEventListener('click', () => { parent.postMessage('cubica-pro-close', location.origin); });
q('#vz-room').addEventListener('change', () => { data = window.CubicaVisualData(+q('#vz-room').value); render(); });
