// Проект (альбом A3, 8 листов) и файлы для дизайнера по помещению из калькулятора
import { album } from './sheets.js';
import { pdfA3, dxf } from './draw.js';
import * as FX from './files.js';
import { SYS } from './systems.js';
import { WOODS } from './scene.js';

const KEY = { ral9003: 'white', ral9005: 'black', ral7024: 'graphite', ral7004: 'grey' };
const fmt = v => v.toLocaleString('ru-RU', { maximumFractionDigits: 1 });
const area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2e6;
const per = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + Math.hypot(b[0] - a[0], b[1] - a[1]); }, 0) / 1000;
const bytes = url => Uint8Array.from(atob(url.split(',')[1]), c => c.charCodeAt(0));
// во всех названиях, кроме анкеров и дюбелей, пишется CUBICA
export function cub(n) {
  n = String(n).replace(' · не привязано', '');
  if (/^\s*(анкер|дюбел)/i.test(n)) return n;
  n = n.replace(/cubica/gi, 'CUBICA');
  if (n.includes('CUBICA')) return n;
  if (n.startsWith('Грильято ')) return 'Грильято CUBICA ' + n.slice(9);
  const m = n.match(/^(.*?)(\s+[\d(«].*)?$/);
  return m[1] + ' CUBICA' + (m[2] || '');
}
const tick = () => new Promise(r => setTimeout(r, 30));

export async function buildPro(d, o, say) {
  const pts = d.polygon || [[0, 0], [d.L, 0], [d.L, d.W], [0, d.W]];
  const gril = d.sys === 'gril';
  const r0 = gril ? [0, 0, 1, 0] : d.rails[0];
  if (!r0) throw new Error('в расчёте нет реек');
  const S = gril ? {
    sys: 'gril', gt: 'cl', cell: d.cell, rh: d.h, col: KEY[d.color] || d.color, pts, closed: true, open: [], lights: [],
    h: o.h, slab: 'beton', dir: 0, ang: 0, caps: 0
  } : {
    sys: 'cube', pts, closed: true, open: [], lights: [], col: KEY[d.color] || d.color, w: d.railW, rh: d.railH, gap: d.gap,
    dir: Math.abs(r0[3] - r0[1]) > Math.abs(r0[2] - r0[0]) ? 1 : 0, h: o.h, hc: o.hc, slab: 'beton', sp: d.stringerPaint ? 1 : 0, ang: 0, caps: 0, rails: d.rails
  };
  const code = 'CUBICA-' + new Date().toLocaleDateString('sv').slice(2).replace(/-/g, '') + '-' + (gril ? 'GR' + d.cell + 'x' + d.h : d.railW + 'x' + d.railH);
  const name = [o.room, d.name].filter(Boolean).join(', ');
  const prot = 'Материалы подготовлены для продукции CUBICA (cubica.by). Передача и изменение без согласования не допускаются.';
  const par = gril ? [['Площадь', fmt(area(pts)) + ' м²'], ['Периметр', fmt(per(pts)) + ' м'], ['Низ потолка от пола', fmt(o.h) + ' мм'],
    ['Система', 'классическое грильято'], ['Ячейка', `${d.cell} × ${d.cell} мм`], ['Высота профиля', d.h + ' мм'], ['Модуль решётки', '600 × 600 мм'],
    ['Цвет', 'RAL ' + d.color.replace('ral', '')]] : [['Площадь', fmt(area(pts)) + ' м²'], ['Периметр', fmt(per(pts)) + ' м'], ['Низ потолка от пола', fmt(o.h) + ' мм'],
    ['Черновой потолок', fmt(o.hc) + ' мм'], ['Рейка', `${d.railW} × ${d.railH} мм`], ['Просвет между рейками', d.gap + ' мм'],
    ['Цвет', WOODS[S.col][0]], ['Стрингер', d.stringerPaint ? 'окрашенный, чёрный' : 'оцинкованный'], ['Направление реек', S.dir ? 'вертикально на плане' : 'горизонтально на плане']];
  const x = {
    code, name, ver: 1, of: gril ? 'грильято' : SYS.cube.of, des: 'cubica.pro', mgr: '', date: new Date().toLocaleDateString('ru-RU'), site: 'cubica.by', par,
    items: d.items.map(i => ({ ...i, n: cub(i.n) })), logo: o.logo, dlogo: null, dname: 'cubica.pro', lineD: 'cubica.pro', tel: '+375 (44) 752-70-73',
    parties: [['Проект', 'cubica.pro'], ['Продукция', 'cubica.by'], ['Телефоны', '+375 (44) 752-70-73, +375 (29) 555-45-92'], ['Почта', '7527073@armstrong.by']],
    render: o.render, file: code + '.ifc', prot
  };
  say('Черчу листы проекта…'); await tick();
  // шрифт чертежей нужен до разметки, иначе строки считаются уже настоящих
  await Promise.all([['pro/golos-r.ttf', '400'], ['pro/golos-b.ttf', '600']].map(([u, w]) => new FontFace('Golos Text', `url(${u})`, { weight: w }).load().then(f => document.fonts.add(f))));
  const B = album(S, x), meta = { title: name, author: x.site, code, note: prot };
  const pdf = await pdfA3(B.map(q => q.d), meta);
  say('Строю 3D-модель помещения…'); await tick();
  const M = await FX.model(S, `${x.site} · ${code}`, prot);
  const tx = f => FX.texs(M).map(t => [f + t[0], t[1]]);
  const how = `${name}\nКод проекта: ${code}\n\n` +
    '1_SketchUp: файл DAE. Файл → Импорт → COLLADA.\n' +
    '2_3dsMax: файлы OBJ и MTL. Import → OBJ, единицы миллиметры.\n' +
    '3_Blender_Revit_ArchiCAD: GLB для Blender, IFC для Revit и ArchiCAD.\n' +
    '4_chertezhi: DXF для AutoCAD и альбом из 8 листов A3 в PDF.\n' +
    '5_kartinki: визуализации помещения и PDF для клиента.\n\n' +
    'Форма деталей упрощённая, для визуализации и согласования. Монтажная раскладка передаётся после оплаты счёта.\n' + prot + '\n';
  say('Складываю файлы в архив…'); await tick();
  const listy = new Uint8Array(await pdf.arrayBuffer());
  const list = [['kak-vstavit.txt', '\ufeff' + how],
    [`1_SketchUp/${code}.dae`, FX.dae(M)], ...tx('1_SketchUp/'),
    [`2_3dsMax/${code}.obj`, FX.obj(M, code)], [`2_3dsMax/${code}.mtl`, FX.mtl(M)], ...tx('2_3dsMax/'),
    [`3_Blender_Revit_ArchiCAD/${code}.glb`, FX.glb(M)], [`3_Blender_Revit_ArchiCAD/${code}.ifc`, FX.ifc(S, x)],
    [`4_chertezhi/${code}.dxf`, dxf(B.slice(1, 6), meta)], [`4_chertezhi/${code}_listy-A3.pdf`, listy],
    ...o.pictures.map((u, i) => [`5_kartinki/vid-${i + 1}.jpg`, bytes(u)]),
    ...(o.client ? [['5_kartinki/dlya-klienta.pdf', o.client]] : [])];
  return { code, sheets: B.length, pdf: new Blob([listy], { type: 'application/pdf' }), zip: FX.zip(list), names: list.map(q => q[0]) };
}
