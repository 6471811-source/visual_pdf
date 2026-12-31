/* Берём расчёт из счёта тем же калькулятором, что и кнопка «калькулятор» в журнале, но в скрытой копии:
   файл калькулятора не меняется, а запись в журнал из этой копии отключена. */
const jid = new URLSearchParams(location.search).get('jid') || '';
const fail = t => document.getElementById('load-text').textContent = t;
const must = (s, old, neu) => { if (!s.includes(old)) throw new Error('калькулятор на сайте изменился, PRO нужно обновить'); return s.replace(old, () => neu); };

async function start() {
  if (!jid) return fail('Откройте PRO кнопкой напротив записи в журнале.');
  const [res, fnRes] = await Promise.all([fetch('/k6.3/index.html', { cache: 'no-cache' }), fetch('engine-data.js', { cache: 'no-cache' })]);
  if (!res.ok || !fnRes.ok) throw new Error('не загрузился калькулятор');
  let html = await res.text();
  const fn = await fnRes.text();
  html = must(html, 'journal-core.js"></script>', 'journal-core.js"></script><script>if(window.CubicaJournal){window.CubicaJournal.save=function(r){return r;};}</script>');
  html = must(html, 'const urlParams = new URLSearchParams(location.search);', 'const urlParams = new URLSearchParams(' + JSON.stringify('?jid=' + encodeURIComponent(jid)) + ');');
  html = must(html, 'ready=true;open(0);return;}', 'ready=true;open(0);window.__roomsReady=true;return;}');
  const mark = html.indexOf('/* ===== Вкладки помещений');
  const at = html.lastIndexOf('calculate();', mark);
  if (mark < 0 || at < 0) throw new Error('калькулятор на сайте изменился, PRO нужно обновить');
  html = html.slice(0, at) + fn + html.slice(at);

  const f = document.createElement('iframe');
  f.id = 'engine'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true');
  f.srcdoc = html;
  document.body.appendChild(f);
  const t0 = Date.now();
  const timer = setInterval(() => {
    const w = f.contentWindow;
    if (w && w.__roomsReady && w.CubicaVisualData) {
      clearInterval(timer);
      const rec = w.CubicaJournal.get(jid);
      window.CubicaVisualRecord = rec ? String(rec.number || '') : '';
      window.CubicaVisualData = i => {
        if (i !== undefined) w.document.querySelectorAll('#pt .tabs .tab')[i].click();
        const d = w.CubicaVisualData();
        return d && JSON.parse(JSON.stringify(d));
      };
      document.getElementById('load').remove();
      document.getElementById('vz-open').click();
    } else if (Date.now() - t0 > 30000) {
      clearInterval(timer);
      fail('Не нашёл в этом счёте расчёт потолка. Обновите журнал и откройте PRO ещё раз.');
    }
  }, 200);
}
start().catch(e => { console.error(e); fail('Не получилось открыть расчёт: ' + e.message); });
