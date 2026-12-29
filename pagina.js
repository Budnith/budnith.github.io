/* Script das páginas internas (internacional.html): menu, botão flutuante, "ver mais" e carrosséis */
{
const $ = id => document.getElementById(id);
$('ano').textContent = new Date().getFullYear();

if (matchMedia('(min-width: 901px)').matches) document.querySelectorAll('details.more').forEach(d => d.open = true);
document.querySelectorAll('.rail').forEach(el => el.insertAdjacentHTML('afterend', '<p class="swipe" aria-hidden="true">Deslize para o lado →</p>'));

const burger = $('burger'), menu = $('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
});

$('float-x').addEventListener('click', () => {
  $('float').classList.add('min');
  try { sessionStorage.setItem('floatMin','1'); } catch {}
});
try { if (sessionStorage.getItem('floatMin')) $('float').classList.add('min'); } catch {}

/* ===== Balão do WhatsApp: aparece só depois que a pessoa passa da primeira tela ===== */
{
  const fl = document.getElementById('float');
  if (fl && !fl.classList.contains('min')) {
    fl.classList.add('early');
    const chk = () => { if (scrollY > innerHeight * 0.8) { fl.classList.remove('early'); removeEventListener('scroll', chk); } };
    addEventListener('scroll', chk, { passive: true }); chk();
  }
}

/* ===== Internacional: "Como estruturamos" vira trilha (uma etapa por vez) ===== */
{
  const ol = document.querySelector('.isteps');
  if (ol) {
    const L = 'class="ln" pathLength="1"';
    const arts = [
      // Diagnóstico cambial: moedas e setas de câmbio
      `<circle ${L} cx="42" cy="44" r="22"/><path ${L} d="M42 32v24M36 38h9a4 4 0 0 1 0 8h-6a4 4 0 0 0 0 8h9"/><circle ${L} cx="80" cy="78" r="22"/><path ${L} d="M30 84c4 14 18 22 32 20M90 36c-4-14-18-22-32-20"/>`,
      // Meta de dolarização: alvo
      `<circle ${L} cx="60" cy="62" r="40"/><circle ${L} cx="60" cy="62" r="24"/><circle ${L} cx="60" cy="62" r="8"/><path ${L} d="M60 62L96 26M88 22h10v10"/>`,
      // Escolha do caminho: estrada que se divide
      `<path ${L} d="M60 108V70C60 56 44 48 30 36M60 70C60 56 76 48 90 36"/><path ${L} d="M24 30l6 6 6-6M84 30l6 6 6-6"/><path ${L} d="M54 96h12M54 84h12" opacity=".5"/>`,
      // Tributação e sucessão: documento com selo
      `<rect ${L} x="26" y="16" width="56" height="78" rx="6"/><path ${L} d="M36 34h36M36 46h28M36 58h20"/><circle ${L} cx="84" cy="84" r="16"/><path ${L} d="M78 84l5 5 9-10"/>`
    ];
    const items = [...ol.children].map(li => { const b = li.querySelector('b'); const t = b.textContent; b.remove(); return [t, li.textContent.trim()]; });
    const n = items.length;
    const wrap = document.createElement('div');
    wrap.className = 'trail'; wrap.style.setProperty('--n', n);
    wrap.innerHTML = `<div class="tr-track"><span class="tr-line"><span class="tr-fill"></span></span><ol class="tr-stops" role="tablist" aria-label="Como estruturamos a sua parte internacional">${items.map(([t], i) => `<li><button type="button" role="tab" class="tr-stop" data-i="${i}" aria-selected="${!i}"><span class="tr-dot">${i + 1}</span><span class="tr-lab">${t}</span></button></li>`).join('')}</ol></div>
      <div class="tr-panel" role="tabpanel" aria-live="polite"><div class="tr-art"><svg viewBox="0 0 120 120" aria-hidden="true"></svg></div>
      <div class="tr-body"><p class="tr-n"></p><h3></h3><p></p></div>
      <div class="tr-nav"><button type="button" class="tr-btn prev" aria-label="Etapa anterior">←</button><button type="button" class="tr-btn next">Próxima etapa →</button></div></div>`;
    ol.replaceWith(wrap);
    const q = sel => wrap.querySelector(sel);
    const btns = [...wrap.querySelectorAll('.tr-stop')], art = q('.tr-art svg'), body = q('.tr-body');
    let cur = -1, timer = null, user = false;
    const show = i => {
      i = (i + n) % n; if (i === cur) return; cur = i;
      btns.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.classList.toggle('done', k < i); });
      q('.tr-fill').style.width = `${(i / (n - 1)) * 100}%`;
      q('.tr-n').textContent = `Etapa ${i + 1} de ${n}`;
      q('.tr-body h3').textContent = items[i][0];
      q('.tr-body p:last-child').textContent = items[i][1];
      q('.next').textContent = i === n - 1 ? 'Recomeçar ↺' : 'Próxima etapa →';
      q('.prev').disabled = i === 0;
      art.innerHTML = arts[i] || '';
      body.classList.remove('in'); void body.offsetWidth; body.classList.add('in');
      art.classList.remove('draw'); void art.getBoundingClientRect(); art.classList.add('draw');
    };
    const go = i => { user = true; clearInterval(timer); timer = null; show(i); };
    show(0);
    q('.tr-stops').addEventListener('click', e => { const b = e.target.closest('.tr-stop'); if (b) go(+b.dataset.i); });
    q('.next').addEventListener('click', () => go(cur + 1));
    q('.prev').addEventListener('click', () => go(cur - 1));
    let x0 = null; const panel = q('.tr-panel');
    panel.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    panel.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1)); });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => {
      if (es[0].isIntersecting) { if (!timer && !user) timer = setInterval(() => show(cur + 1), 5500); }
      else { clearInterval(timer); timer = null; }
    }, { threshold: .45 }).observe(wrap);
  }
}

/* ===== Internacional: metáfora do avião como papéis tocáveis ===== */
{
  const ol = document.querySelector('.plane');
  if (ol) {
    const items = [...ol.children].map(li => ({ ico: li.querySelector('.pi').innerHTML, papel: li.querySelector('small').textContent, quem: li.querySelector('b').textContent, txt: li.querySelector('p').textContent }));
    const start = Math.max(0, items.findIndex(x => /assessor/i.test(x.quem)));
    const wrap = document.createElement('div');
    wrap.className = 'roles';
    wrap.innerHTML = `<div class="ro-grid" role="tablist" aria-label="Papéis na metáfora do avião">${items.map((x, i) => `<button type="button" role="tab" class="ro-btn" data-i="${i}" aria-selected="${i === start}"><span class="pi">${x.ico}</span><span class="ro-lab">${x.papel}</span></button>`).join('')}</div>
      <div class="ro-panel" role="tabpanel" aria-live="polite"><small></small><b></b><p></p></div>`;
    ol.replaceWith(wrap);
    const btns = [...wrap.querySelectorAll('.ro-btn')], panel = wrap.querySelector('.ro-panel');
    const show = i => {
      btns.forEach((b, k) => b.setAttribute('aria-selected', k === i));
      panel.querySelector('small').textContent = items[i].papel;
      panel.querySelector('b').textContent = items[i].quem;
      panel.querySelector('p').textContent = items[i].txt;
      panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in');
    };
    show(start);
    wrap.addEventListener('click', e => { const b = e.target.closest('.ro-btn'); if (b) show(+b.dataset.i); });
    wrap.addEventListener('mouseover', e => { const b = e.target.closest('.ro-btn'); if (b && matchMedia('(hover:hover)').matches) show(+b.dataset.i); });
  }
}

/* ===== Celular: o balão do WhatsApp se recolhe sozinho depois de alguns segundos, fica só a foto ===== */
{
  const fl = document.getElementById('float');
  if (fl) {
    const arm = () => setTimeout(() => fl.classList.add('tucked'), matchMedia('(max-width: 700px)').matches ? 6000 : 10000);
    if (!fl.classList.contains('early')) arm();
    else new MutationObserver((m, o) => { if (!fl.classList.contains('early')) { o.disconnect(); arm(); } }).observe(fl, { attributes: true, attributeFilter: ['class'] });
  }
}

/* ===== Links externos sempre em nova aba (também os criados depois por script) ===== */
{
  const ext = a => { if (/^https?:/i.test(a.getAttribute("href") || "") && a.host !== location.host) { a.target = "_blank"; a.rel = "noopener"; } };
  document.querySelectorAll("a[href]").forEach(ext);
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a[href]"); if (a) ext(a); }, true);
}
}
