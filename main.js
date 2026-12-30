// Al entrar por un enlace a una sección no hay scroll suave: chocaba con el salto final y quedaba corrido.
if (location.hash) document.documentElement.style.scrollBehavior = 'auto';

// --- Logos de marcas en la portada ---
// La misma fila va en el listón de la portada y en la barra fija que aparece al bajar.
const brandsHTML = BRANDS.map((b) => `
  <li><a href="#${b.open}" aria-label="${b.name}: view project" title="${b.name}">
    ${brandLogo(b)}
  </a></li>`).join('');
// Listón de la portada: la fila repetida para que el bucle no tenga costura (solo la primera es navegable).
$('brands').innerHTML = `<div class="ribbon-track">${[0, 1, 2, 3].map((k) => `<ul class="brands"${k ? ' aria-hidden="true" inert' : ' aria-label="Brands I’ve worked with"'}>${brandsHTML}</ul>`).join('')}</div>`;
$('brandbar').innerHTML = brandsHTML;

// --- Trabajo ---
// Cada sección llena el ancho: una pieza principal con su información al lado, filas de piezas a la misma altura,
// o varias marcas en columnas (ver FEED en projects.js).
// Pieza principal: video grande y, al lado, el título arriba y la información abajo.
const feature = (s, p, flip) => `
    <div class="feature card${flip ? ' flip' : ''}" style="--ratio:${p.ratio || '16 / 9'}">
      ${media(p)}
      <div class="side">
        ${heading(s)}
        <div><p class="cap"><b>${p.title === s.title ? p.role : p.title}</b>${p.title === s.title ? '' : `<span>${p.role}</span>`}</p>${text(p)}</div>
      </div>
    </div>`;

function section(s, flip) {
  const row = s.items.filter((p) => !p.images);
  if (s.aside) return `
  <article class="project" id="${s.id}">
    <div class="feature aside${flip ? ' flip' : ''}" style="--ratio:${row.reduce((t, p) => t + ratio(p), 0)}">
      ${strip(row)}
      <div class="side">${heading(s)}<div><p class="cap"><b>${s.aside.cap}</b></p>${text(s.aside)}</div></div>
    </div>
  </article>`;
  const groups = [...new Set(row.map((p) => p.group).filter(Boolean))]; // rótulos sobre la fila (ej. AI / UGC)
  const lead = s.feature || row.length === 1;
  return `
  <article class="project" id="${s.id}">
    ${lead ? feature(s, row[0], flip) : `<header class="head">${heading(s)}</header>`}
    ${groups.length ? `<div class="groups">${groups.map((g) => `<p style="flex-grow:${row.filter((p) => p.group === g).length}">${g}</p>`).join('')}</div>` : ''}
    ${strips(lead ? row.slice(1) : row)}
    ${s.items.filter((p) => p.images).map(photos).join('')}
  </article>`;
}
// Marca con una sola pieza, en columna junto a otras.
const column = (s) => `
  <article class="project card" id="${s.id}">
    ${media(s.items[0])}
    ${heading(s)}
    <p class="cap"><b>${s.items[0].role}</b></p>
    ${text(s.items[0])}
  </article>`;

let side = false;
$('feed').innerHTML = FEED.map((ids) => {
  if (ids.length > 1) return `<div class="columns" style="--n:${ids.length}">${ids.map((id) => column(ALL[id])).join('')}</div>`;
  const s = ALL[ids[0]];
  const html = section(s, side);
  if (s.feature || s.aside || s.items.length === 1) side = !side; // el video grande alterna de lado
  return html;
}).join('');

// --- Playhead y timecode según el scroll ---
const FPS = 24;
const DURATION = 60 * FPS; // la página "dura" un minuto
const hero = document.querySelector('.hero');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const t = max > 0 ? scrollY / max : 0;
  $('playhead').style.transform = `scaleX(${t})`;
  // La barra de marcas aparece cuando la fila de la portada ya salió de la pantalla.
  document.body.classList.toggle('stuck', $('brands').getBoundingClientRect().bottom < 112);
  // La foto de la portada se difumina a medida que se baja.
  hero.style.setProperty('--p', Math.min(1, scrollY / (hero.offsetHeight * 0.7)).toFixed(3));
  const f = Math.round(t * DURATION);
  $('timecode').textContent = `00:${pad(Math.floor(f / FPS / 60))}:${pad(Math.floor(f / FPS) % 60)}:${pad(f % FPS)}`;
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

// Resalta en la barra la marca del proyecto que se está viendo.
const barLinks = [...$('brandbar').querySelectorAll('a')];
const visible = new Set(); // puede haber varias a la vez cuando van en columnas
const projectObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    visible[e.isIntersecting ? 'add' : 'delete'](`#${e.target.id}`);
    barLinks.forEach((a) => a.classList.toggle('active', visible.has(a.getAttribute('href'))));
    if (!e.isIntersecting) return;
    // En pantallas angostas la barra se desliza sola hasta la marca activa.
    const on = $('brandbar').querySelector('a.active');
    if (on) $('brandbar').scrollTo({ left: on.offsetLeft - $('brandbar').clientWidth / 2 + on.offsetWidth / 2, behavior: 'smooth' });
  });
}, { rootMargin: '-45% 0px -45% 0px' });
document.querySelectorAll('.project').forEach((p) => projectObserver.observe(p));
watchLoops(document);

// Al llegar desde otra página con un enlace a una sección, ir a ella (el contenido se arma aquí, después de cargar).
addEventListener('load', () => {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: 'instant' });
  document.documentElement.style.scrollBehavior = '';
});
