// Randy's Contractor Corp: language switch, photo viewer, quote form helpers.
const $ = id => document.getElementById(id);
const all = q => [...document.querySelectorAll(q)];

// ----- Language (Spanish in the page, English in data-en attributes) -----
const els = all('[data-en]'), imgs = all('[data-en-alt]');
els.forEach(e => e.dataset.es = e.textContent);
imgs.forEach(i => i.dataset.esAlt = i.alt);
const titleEs = document.title, titleEn = document.body.dataset.titleEn || titleEs;
let lang = 'es';

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.title = l === 'en' ? titleEn : titleEs;
  els.forEach(e => e.textContent = e.dataset[l]);
  imgs.forEach(i => i.alt = i.dataset[l + 'Alt']);
  $('es').setAttribute('aria-pressed', l === 'es');
  $('en').setAttribute('aria-pressed', l === 'en');
  const field = $('idioma');
  if (field) field.value = l;
  try { localStorage.setItem('lang', l); } catch (e) {}
}
$('es').onclick = () => setLang('es');
$('en').onclick = () => setLang('en');
try { if (localStorage.getItem('lang') === 'en') setLang('en'); } catch (e) {}

// ----- Photo viewer (Proyectos) -----
const big = $('big');
if (big) {
  all('figure button').forEach(b => b.onclick = () => {
    const i = b.firstElementChild;
    $('bigimg').src = i.src;
    $('bigimg').alt = i.alt;
    big.showModal();
  });
  big.onclick = () => big.close();
}

// ----- Contact page -----
function copy(text, btn) {
  const done = ok => {
    btn.textContent = ok ? (lang === 'es' ? 'Copiado' : 'Copied')
                         : (lang === 'es' ? 'Seleccione y copie el texto' : 'Select and copy the text');
  };
  try { navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); }
  catch (e) { done(false); }
}
const copyMail = $('copymail');
if (copyMail) copyMail.onclick = e => copy('randyspoolservices@gmail.com', e.target);

// Preselect the service when arriving from a link like /contacto/?servicio=mantenimiento
const serv = $('serv');
if (serv) {
  const want = new URLSearchParams(location.search).get('servicio');
  if (want && [...serv.options].some(o => o.value === want)) serv.value = want;
}
