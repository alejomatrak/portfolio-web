// Lo que comparten la portada (main.js) y la lista de proyectos (lista.js): tarjetas, reproductor y sonido.
const $ = (id) => document.getElementById(id);
const thumb = (p, size = '1280x720') => `https://i.vimeocdn.com/video/${p.thumb}-d_${size}`;
const pad = (n) => String(n).padStart(2, '0');

// Logo de una marca (o su nombre en texto si no tiene).
const brandLogo = (b) => (b.logo ? `<img class="${b.crop ? 'crop' : ''} ${b.keep ? 'keep' : ''}" style="--s:${b.size || 1}" src="${b.logo}" alt="${b.name}">` : b.serif ? `<span class="serif">${b.name.replace(/^\S+/, '<i>$&</i>')}</span>` : `<span>${b.name}</span>`);

// El video se carga al darle play, para que la página abra rápido.
const video = (p) => `
      <div class="player${p.cover ? ' corner' : ''}" style="--ratio:${p.ratio || '16 / 9'}">
        <button ${p.file ? `data-file="${p.file}"` : `data-vimeo="${p.vimeo}"`} data-title="${p.title}" aria-label="Play ${p.title}">
          <img src="${p.cover || thumb(p)}" alt="" loading="lazy"${p.coverZoom ? ` style="transform:scale(${p.coverZoom})"` : ''}><span class="play"><span class="tri"></span></span>
        </button>
      </div>`;

// Pieza en bucle (como un GIF): corre sola y sin sonido.
const loop = (p) => `
      <div class="loop-card" style="--ratio:${p.ratio}">
        <video class="loop" src="${p.loop.file}" poster="${p.loop.poster}" muted loop playsinline preload="none" aria-label="${p.title}"></video>
      </div>`;

const ratio = (p) => { const [w, h] = (p.ratio || '16 / 9').split('/').map(Number); return w / h; };
const heading = (s) => `<h2>${s.titleLogo ? `<img class="title-logo${s.titleWide ? ' wide' : ''}${s.titleMark ? ' mark' : ''}" src="${s.titleLogo}" alt="${s.title}">` : s.title}</h2>`;
const text = (p) => `${p.desc ? `<p class="desc">${p.desc}</p>` : ''}${p.tools && p.tools.length ? `<p class="tools">${p.tools.join(', ')}</p>` : ''}`;
const media = (p) => (p.loop ? loop(p) : video(p));

// Pieza dentro de una fila: su ancho es proporcional a su formato, así todas quedan a la misma altura.
const card = (p) => `
    <div class="card" style="--r:${ratio(p)}">
      ${media(p)}
      <p class="cap${p.titleLogo ? ' logo' : ''}"><b>${p.titleLogo ? `<img src="${p.titleLogo}" alt="${p.title}">` : p.title}</b><span>${p.group ? `<em>${p.group}, </em>` : ''}${p.role}</span></p>
      ${p.versions ? `<div class="versions">${p.versions.map((v, k) => `<button data-file="${v.file}"${k ? '' : ' class="on"'}>${v.label}</button>`).join('')}</div>` : ''}
      ${text(p)}
    </div>`;
const strip = (items) => `<div class="strip${items.every((p) => ratio(p) < 1) ? ' tall' : ''}" style="--sum:${items.reduce((t, p) => t + ratio(p), 0)};--gaps:${items.length - 1}">${items.map(card).join('')}</div>`;
const strips = (items) => (items.length === 6 ? strip(items.slice(0, 3)) + strip(items.slice(3)) : items.length ? strip(items) : '');

const photos = (p) => `
    <div class="photos">
      <p class="cap"><b>${p.title}</b><span>${p.role}</span></p>
      <div class="gallery">${p.images.map((im) => `<img src="${im.src}" alt="${im.caption}" loading="lazy">`).join('')}</div>
      ${text(p)}
    </div>`;

const ALL = { reel: { ...REEL, items: [REEL] } };
SECTIONS.forEach((s) => { ALL[s.id] = s; });

const VIMEO = 'https://player.vimeo.com';
const sound = $('sound');
let muted = true;
const current = () => document.querySelector('.player.playing iframe');
const tell = (method, value) => {
  const f = current();
  if (f) f.contentWindow.postMessage(JSON.stringify(value === undefined ? { method } : { method, value }), VIMEO);
};
function showMuted(m) {
  muted = m;
  sound.classList.toggle('unmuted', !m);
  sound.setAttribute('aria-pressed', String(!m));
  $('sound-label').textContent = m ? 'Unmute' : 'Mute';
}

// Detiene lo que esté sonando y le devuelve su portada.
function stopAll() {
  document.querySelectorAll('.player.playing').forEach((el) => {
    el.classList.remove('playing');
    el.querySelector('iframe, video').remove();
  });
  sound.classList.remove('on');
}
function play(btn) {
  stopAll(); // solo suena un video a la vez
  const player = btn.parentElement;
  player.classList.add('playing');
  if (btn.dataset.file) {
    // Video alojado en el propio sitio.
    player.insertAdjacentHTML('beforeend', `<video src="${btn.dataset.file}" autoplay controls playsinline title="${btn.dataset.title}"></video>`);
    const v = player.querySelector('video');
    v.addEventListener('volumechange', () => showMuted(v.muted));
    v.play().catch(() => { v.muted = true; v.play(); });
    showMuted(v.muted);
    sound.classList.add('on');
    return;
  }
  player.insertAdjacentHTML('beforeend', `<iframe src="${VIMEO}/video/${btn.dataset.vimeo}?autoplay=1&title=0&byline=0&portrait=0&dnt=1&playsinline=1" title="${btn.dataset.title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`);
  sound.classList.add('on');
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.player button');
  if (btn) play(btn);
});
// Versiones de un mismo video (otro audio): cambian el archivo del reproductor y lo ponen a sonar.
document.addEventListener('click', (e) => {
  const v = e.target.closest('.versions button');
  if (!v) return;
  const card = v.closest('.card');
  card.querySelectorAll('.versions button').forEach((b) => b.classList.toggle('on', b === v));
  const player = card.querySelector('.player');
  const btn = player.querySelector('button');
  btn.dataset.file = v.dataset.file;
  if (player.classList.contains('playing')) {
    const vid = player.querySelector('video');
    vid.src = v.dataset.file;
    vid.play().catch(() => {});
  } else play(btn);
});

// El reproductor de Vimeo avisa si arrancó en silencio (en teléfonos suele hacerlo).
addEventListener('message', (e) => {
  const f = current();
  if (e.origin !== VIMEO || !f || e.source !== f.contentWindow) return;
  let d = e.data;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return; }
  if (d.event === 'ready') {
    tell('addEventListener', 'volumechange');
    tell('addEventListener', 'play');
    tell('getMuted');
  } else if (d.event === 'volumechange' || d.event === 'play') {
    tell('getMuted');
  } else if (d.method === 'getMuted') {
    showMuted(!!d.value);
  }
});
sound.addEventListener('click', () => {
  const next = !muted;
  const v = document.querySelector('.player.playing video');
  if (v) { v.muted = next; if (!next) v.play(); showMuted(next); return; }
  tell('setMuted', next);
  if (!next) { tell('setVolume', 1); tell('play'); }
  showMuted(next);
});

// Los videos en bucle solo corren cuando se ven.
const loopObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()));
}, { threshold: 0.25 });
const watchLoops = (root) => root.querySelectorAll('video.loop').forEach((v) => loopObserver.observe(v));
