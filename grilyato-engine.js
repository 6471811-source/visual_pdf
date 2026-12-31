/* Количества берём из самого калькулятора грильято в скрытой копии:
   файл калькулятора не меняется, а запись в журнал из этой копии отключена. */
const must = (s, old, neu) => { if (!s.includes(old)) throw new Error('калькулятор на сайте изменился, PRO нужно обновить'); return s.replace(old, () => neu); };

const DATA = `window.__proData=()=>{const L=currentLayout;if(!L)return null;return{L:L.L_in,W:L.W_in,polygon:roomPolygon?roomPolygon.map(p=>[p[0],p[1]]):null,
items:L.specRows.filter(x=>x.num>0&&x.kind!=='area'&&x.label!=='Площадь').map(x=>({n:x.label,q:x.num,u:x.unit||'шт.'}))};};\n`;

export async function calcRoom(jid, idx) {
  const res = await fetch('/Cubica-grilyato/index.html', { cache: 'no-cache' });
  if (!res.ok) throw new Error('не загрузился калькулятор');
  let html = await res.text();
  html = must(html, 'journal-core.js"></script>', 'journal-core.js"></script><script>if(window.CubicaJournal){window.CubicaJournal.save=function(r){return r;};}</script>');
  html = must(html, 'const urlParams = new URLSearchParams(location.search);', 'const urlParams = new URLSearchParams(' + JSON.stringify('?jid=' + encodeURIComponent(jid)) + ');');
  html = must(html, 'ready=true;open(0);return;}', 'ready=true;open(0);window.__roomsReady=true;return;}');
  const at = html.indexOf('/* ===== Вкладки помещений');
  if (at < 0) throw new Error('калькулятор на сайте изменился, PRO нужно обновить');
  html = html.slice(0, at) + DATA + html.slice(at);

  const f = document.createElement('iframe');
  f.tabIndex = -1; f.setAttribute('aria-hidden', 'true');
  f.style.cssText = 'position:fixed;left:-20000px;top:0;width:1280px;height:900px;border:0;visibility:hidden';
  f.srcdoc = html;
  document.body.appendChild(f);
  try {
    const t0 = Date.now();
    while (!(f.contentWindow && f.contentWindow.__roomsReady && f.contentWindow.__proData)) {
      if (Date.now() - t0 > 30000) throw new Error('не нашёл в этом счёте расчёт грильято');
      await new Promise(r => setTimeout(r, 200));
    }
    const w = f.contentWindow;
    if (idx) w.document.querySelectorAll('#pt .tabs .tab')[idx].click();
    const d = w.__proData();
    if (!d || !d.items.length) throw new Error('в расчёте нет материалов');
    return JSON.parse(JSON.stringify(d));
  } finally { f.remove(); }
}
