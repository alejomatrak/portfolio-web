// Página de proyectos: la lista de marcas; al tocar una se despliegan sus videos. El orden es el mismo de FEED.
const TOP = 56; // alto del encabezado fijo
const side = (cap, role, p) => `<div class="side"><p class="cap"><b>${cap}</b>${role ? `<span>${role}</span>` : ''}</p>${text(p)}</div>`;

function panel(s) {
  const row = s.items.filter((p) => !p.images);
  const fotos = s.items.filter((p) => p.images).map(photos).join('');
  if (s.aside) return `<div class="feature aside" style="--ratio:${row.reduce((t, p) => t + ratio(p), 0)}">${strip(row)}${side(s.aside.cap, '', s.aside)}</div>`;
  if (row.length === 1) return `<div class="feature card" style="--ratio:${row[0].ratio || '16 / 9'}">${media(row[0])}${side(row[0].title, row[0].role, row[0])}</div>${fotos}`;
  return (row.length > 5 ? strip(row.slice(0, 3)) + strip(row.slice(3)) : strip(row)) + fotos;
}
const list = FEED.flat().filter((id) => id !== 'reel').map((id) => ALL[id]);
$('list').style.setProperty('--n', list.length);
$('list').innerHTML = list.map((s) => {
  const logos = BRANDS.filter((b) => b.open === s.id);
  return `
  <li class="entry" id="${s.id}">
    <h2><button type="button" aria-expanded="false" aria-controls="p-${s.id}">
      <span class="brands">${logos.length ? logos.map(brandLogo).join('') : `<span>${s.title}</span>`}</span>
      <span class="plus" aria-hidden="true"></span>
    </button></h2>
    <div class="panel" id="p-${s.id}" hidden></div>
  </li>`;
}).join('');

function toggle(entry, open) {
  entry.classList.toggle('open', open);
  entry.querySelector('h2 button').setAttribute('aria-expanded', String(open));
  const box = entry.querySelector('.panel');
  if (open && !box.innerHTML) { // los videos y portadas se cargan solo cuando se abre la marca
    box.innerHTML = panel(ALL[entry.id]);
    watchLoops(box);
  }
  box.hidden = !open;
}
function select(entry) {
  const opening = !entry.classList.contains('open');
  const before = entry.getBoundingClientRect().top;
  stopAll();
  document.querySelectorAll('.entry.open').forEach((e) => toggle(e, false));
  if (opening) toggle(entry, true);
  $('list').classList.toggle('has-open', opening);
  history.replaceState(null, '', opening ? `#${entry.id}` : location.pathname + location.search);
  // La marca tocada se queda bajo el cursor aunque se cierre otra más arriba…
  scrollBy({ top: entry.getBoundingClientRect().top - before, behavior: 'instant' });
  if (!opening) return;
  // …y si sus videos no caben, la lista sube lo justo para verlos.
  const r = entry.getBoundingClientRect();
  const extra = Math.min(r.bottom - innerHeight, r.top - TOP);
  if (extra > 0) scrollBy({ top: extra });
  else if (r.top < TOP) scrollBy({ top: r.top - TOP });
}
$('list').addEventListener('click', (e) => {
  const btn = e.target.closest('.entry > h2 button');
  if (btn) select(btn.closest('.entry'));
});

// En el celular, la pieza que se toca se centra en su fila.
$('list').addEventListener('click', (e) => {
  const card = e.target.closest('.strip .card');
  if (card && e.target.closest('.player button, .versions button')) card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
});

// projects.html#binance abre esa marca de una vez.
const first = location.hash && document.getElementById(location.hash.slice(1));
if (first && first.classList.contains('entry')) select(first);
