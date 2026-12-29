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
}
