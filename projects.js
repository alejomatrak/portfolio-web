// Edita aquí el trabajo: la página se arma sola a partir de estas listas.
// Va por secciones de marca; el orden y cuáles van juntas se decide en FEED, más abajo.
// feature: true hace que la primera pieza de una sección con varias vaya grande, con la información al lado.
// En cada pieza (items):
//   vimeo: el número del video en Vimeo.  thumb: el id de la miniatura de Vimeo.  cover: portada propia (opcional).
//   file: video propio en la carpeta videos/ (en vez de Vimeo).  ratio: proporción si no es 16:9.
//   loop: video corto que corre solo, sin sonido, como un GIF.
//   group: (opcional) parte la sección en bloques con su propio subtítulo, uno por cada nombre distinto.
//   images: fotos (carpeta img/), van juntas en una misma tarjeta.
const SECTIONS = [
  {
    id: 'motion-graphics',
    title: 'Made to Move',
    titleLogo: 'img/title-made-to-move.png?v=1',
    titleWide: true, // letrero largo: se ajusta al ancho en vez de a la altura
    client: 'Motion graphics',
    year: '2026',
    items: [
      {
        title: 'Motion Graphics Showreel 2026',
        role: 'Motion design, direction & edit',
        desc: 'A motion reel for eight fictional brands: app launches, product breakdowns, crypto UI, AI workflows and web, all cut to the beat. Every frame designed and animated by hand, with product renders generated with AI.',
        tools: ['After Effects', 'Magnific', 'Higgsfield'],
        file: 'videos/motion-graphics-showreel-2026.mp4?v=30',
        cover: 'img/motion-graphics-showreel.jpg?v=30',
      },
    ],
  },
  {
    id: 'ia-workflow',
    title: 'AI Workflow',
    titleLogo: 'img/logo-ia-lg.png',
    client: 'AI agents & automation',
    year: '2026',
    items: [
      {
        title: 'AI Agents',
        titleLogo: 'img/logo-ai-agents-lg.png?v=1', // también sirve en una pieza: rótulo en vez del título
        role: 'Expert in AI agents & automation',
        desc: 'I made this motion reel by hand in After Effects in four days. Then I directed AI agents to rebuild it as a live edit in one afternoon.',
        tools: ['Claude Code', 'JavaScript', 'Python', 'FFmpeg'],
        file: 'videos/ai-agents-motion-reel.mp4?v=1',
        cover: 'img/ai-agents-motion-reel.jpg?v=2',
      },
      {
        title: 'How My Agents Work',
        role: 'AI workflow, from brief to delivery',
        desc: 'My whole process, run by agents. They read the brief, break down the scripts, write new ones, create the visuals, edit, and deliver every format. I direct.',
        tools: ['Claude Code', 'JavaScript', 'Python', 'FFmpeg'],
        loop: { file: 'videos/ai-agents-workflow.mp4?v=2', poster: 'img/ai-agents-workflow.jpg?v=2' },
        ratio: '1 / 1',
      },
    ],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    titleLogo: 'img/logo-generative-ai-lg.png?v=1', // el título se muestra con este logo en vez de texto
    client: 'Generative AI',
    year: '2026',
    items: [
      {
        title: 'AI Music Video',
        role: 'Direction, generation & editing with AI',
        desc: '“Addiction”, a music video made end to end with AI. Shots generated in Higgsfield with Seedance 2.5; shot list, prompts and references with Claude and Gemini; edit and color in post. And a lot of passion.',
        tools: ['Higgsfield', 'Seedance 2.5', 'Claude', 'Gemini'],
        vimeo: 1233232684,
        thumb: '2208841727-22d37ef92d83d7ea5cc7d174220b2eb605f82924cc5113b5afe85f802f487f1c',
        ratio: '4 / 3',
      },
    ],
  },
  {
    id: 'binance',
    title: 'Binance',
    titleLogo: 'img/logo-binance.svg',
    titleMark: true, // logo de marca: a la altura de un título normal
    client: 'Binance LATAM',
    year: '2026',
    items: [
      {
        title: 'Approved',
        role: 'AI film',
        group: 'Binance AI',
        file: 'videos/binance-transaccion-aprobada.mp4',
        cover: 'img/binance-transaccion-aprobada.jpg',
        ratio: '9 / 16',
      },
      {
        title: 'Just Curious',
        role: 'VFX & edit',
        group: 'Binance AI',
        file: 'videos/binance-la-curiosa.mp4',
        cover: 'img/binance-la-curiosa.jpg',
        ratio: '9 / 16',
      },
      {
        title: 'Daniel',
        role: 'AI animation',
        group: 'Binance AI',
        file: 'videos/binance-historias-daniel.mp4',
        cover: 'img/binance-historias-daniel.jpg',
        ratio: '9 / 16',
      },
      {
        title: 'bStock',
        role: 'Edit & motion',
        group: 'Binance UGC',
        file: 'videos/binance-accion-o-bstock.mp4',
        cover: 'img/binance-accion-o-bstock.jpg',
        ratio: '9 / 16',
      },
      {
        title: 'Yes / No',
        role: 'Edit & motion',
        group: 'Binance UGC',
        file: 'videos/binance-lo-que-si.mp4',
        cover: 'img/binance-lo-que-si.jpg',
        ratio: '9 / 16',
      },
    ],
  },
  {
    id: 'chapstick',
    title: 'ChapStick',
    titleLogo: 'img/logo-chapstick.png',
    aside: { cap: 'Edit', desc: 'Three vertical spots for social: On the Go, Vanilla and Cherry.' }, // la fila va a un lado y el logo con el texto al otro
    client: 'ChapStick',
    year: '2026',
    items: [
      {
        title: 'On the Go',
        role: 'Edit',
        file: 'videos/chapstick-on-the-go.mp4',
        cover: 'img/chapstick-on-the-go.jpg',
        ratio: '9 / 16',
      },
      {
        title: 'Vanilla',
        role: 'Edit',
        file: 'videos/chapstick-vanilla.mp4',
        cover: 'img/chapstick-vanilla.jpg',
        ratio: '9 / 16',
      },
      {
        title: 'Cherry',
        role: 'Edit',
        file: 'videos/chapstick-cherry.mp4',
        cover: 'img/chapstick-cherry.jpg',
        ratio: '9 / 16',
      },
    ],
  },
  {
    id: 'casa-medina',
    title: 'Four Seasons',
    feature: true,
    client: 'Four Seasons Casa Medina',
    year: '2026',
    items: [
      {
        title: 'Casa Medina 80th Anniversary',
        role: 'Direction & editing',
        desc: 'Commemorative film for Casa Medina’s 80th anniversary. Archive photography and historical clippings edited as a collage that walks through the building’s memory.',
        tools: ['Premiere Pro', 'After Effects'],
        file: 'videos/fs-casa-medina-80.mp4',
        cover: 'img/fs-casa-medina-80-cover.jpg',
        coverZoom: 1.45, // la portada trae franjas negras: se amplía para taparlas
      },
      // Entregas de octubre para Boulevardier. versions: el mismo video con otro audio; se escoge debajo del título.
      {
        title: 'Evolution',
        role: 'Boulevardier · 16:10',
        file: 'videos/fs-evolucion-cesar.mp4',
        versions: [{ label: 'César', file: 'videos/fs-evolucion-cesar.mp4' }, { label: 'Claudia', file: 'videos/fs-evolucion-claudia.mp4' }],
        cover: 'img/fs-evolucion-cesar.jpg',
        ratio: '16 / 10',
      },
      {
        title: 'Anniversary',
        role: 'Boulevardier · 9:16',
        file: 'videos/fs-aniversario-cesar.mp4',
        versions: [{ label: 'César', file: 'videos/fs-aniversario-cesar.mp4' }, { label: 'Claudia', file: 'videos/fs-aniversario-claudia.mp4' }],
        cover: 'img/fs-aniversario-cesar.jpg',
        ratio: '9 / 16',
      },
      {
        title: 'Second Floor',
        role: 'Boulevardier · carousel loop',
        loop: { file: 'videos/fs-carrusel-segundo-piso.mp4', poster: 'img/fs-carrusel-segundo-piso.jpg' },
        ratio: '4 / 3',
      },
      {
        title: 'Library',
        role: 'Boulevardier · carousel loop',
        loop: { file: 'videos/fs-carrusel-biblioteca.mp4', poster: 'img/fs-carrusel-biblioteca.jpg' },
        ratio: '4 / 3',
      },
      {
        title: 'Terrace',
        role: 'Boulevardier · carousel loop',
        loop: { file: 'videos/fs-carrusel-terraza.mp4', poster: 'img/fs-carrusel-terraza.jpg' },
        ratio: '4 / 3',
      },
      {
        title: 'Bar',
        role: 'Boulevardier · carousel loop',
        loop: { file: 'videos/fs-carrusel-barra.mp4', poster: 'img/fs-carrusel-barra.jpg' },
        ratio: '4 / 3',
      },
    ],
  },
  {
    id: 'hazlo',
    title: 'Hazlo',
    client: 'Hazlo',
    year: '2026',
    items: [
      {
        title: 'Skate Deck',
        role: '3D loop',
        loop: { file: 'videos/hazlo-tabla-loop.mp4', poster: 'img/hazlo-tabla-cover.jpg' },
        ratio: '9 / 16',
      },
      {
        title: 'Screen Printing Workshop',
        role: 'Direction & editing',
        desc: 'Promo for Hazlo’s stencil screen-printing workshop at Póngale Ruedas: cut the stencil, mix the ink and take your own garment home. Produced by Hazlo, with creative ideas and modelling by @niskua.n and support from @nenk.sur.',
        tools: ['Premiere Pro', 'DaVinci Resolve'],
        file: 'videos/hazlo-serigrafia.mp4',
        cover: 'img/hazlo-serigrafia-cover.jpg',
        ratio: '4 / 3',
      },
      {
        title: 'Hazlo × Tony Hawk',
        role: 'Digital marketing & strategy',
        desc: 'Film from Hazlo’s Tony Hawk Pro Skater 2 event: the atmosphere, the people and the game, edited for social.',
        tools: ['Premiere Pro', 'After Effects'],
        vimeo: 1233040712,
        ratio: '16 / 10',
        cover: 'img/hazlo-cover.jpg',
        thumb: '2208598326-b0a52b7181e7049412246bdb0aa2f25c571209c447d3d8f637209112a34728a9',
      },
      {
        title: 'Brand Portraits',
        role: 'AI photography',
        desc: 'Brand portraits produced with AI: starting from one photo and a set of style references, generating variations in angle, background and framing, ready for campaign.',
        images: [
          { src: 'img/ia-1.jpg', caption: 'Original background' },
          { src: 'img/ia-2.jpg', caption: 'Low angle' },
          { src: 'img/ia-3.jpg', caption: 'High angle' },
          { src: 'img/ia-4.jpg', caption: 'Blue backdrop portrait' },
        ],
      },
    ],
  },
  {
    id: 'huawei',
    title: 'Huawei',
    client: 'Huawei',
    year: '2026',
    items: [
      {
        title: 'Watch GT Runner 2',
        role: 'Production, editing & cinematography',
        desc: 'Product film for the Huawei Watch GT Runner 2 under the “No Human is Limited” concept: typography, X-rays of the body in motion and a runner’s pace in the cut.',
        tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
        file: 'videos/huawei-watch-gt-runner-2.mp4',
        cover: 'img/huawei-cover.jpg',
        ratio: '16 / 10',
      },
    ],
  },
  {
    id: 'sony-inzone',
    title: 'Sony INZONE',
    client: 'Sony INZONE',
    year: '2026',
    items: [
      {
        title: 'Sony INZONE × F4',
        role: 'Direction, production & editing',
        desc: 'Branded content for Sony INZONE with the F4 Esports team. Interview and product, from pre-production to master.',
        tools: ['Premiere Pro', 'DaVinci Resolve'],
        file: 'videos/sony-inzone-f4.mp4',
        cover: 'img/sony-inzone-cover.jpg',
        ratio: '16 / 10',
      },
    ],
  },
  {
    id: 'vfx',
    title: 'VFX & Shorts',
    client: 'Various',
    year: '2026',
    items: [
      {
        title: 'VFX & Shorts',
        role: 'VFX & editing',
        desc: 'A selection of vertical pieces with visual effects: compositing, tracking and editing built for short-form.',
        tools: ['After Effects', 'Blender', 'Premiere Pro'],
        vimeo: 1219110215,
        thumb: '2191218969-76bbeba55306e28d45d6517449e749f42ade787223d2c079927c48f663b15a54',
      },
    ],
  },
  {
    id: 'ego-t4',
    title: 'eGo · T4',
    client: 'eGo / T4',
    year: '2026',
    items: [
      {
        title: 'eGo · T4',
        role: 'Editing & motion graphics',
        desc: 'Social content for eGo and T4: vertical product pieces and influencer work, with graphics and cuts made for the feed.',
        tools: ['Premiere Pro', 'After Effects', 'CapCut'],
        vimeo: 1219110301,
        thumb: '2191219123-199166a6d52155ef625cc7f1a9064b9f93d7ae8c15ad1a615e8b7411bae9603c',
      },
    ],
  },
  {
    id: 'f4',
    title: 'F4 Esports',
    client: 'F4',
    year: '2026',
    items: [
      {
        title: 'F4 Esports',
        role: 'Creative direction & influencer marketing',
        desc: 'Creative direction for F4 Esports: team reveals, video identity and creator campaigns.',
        tools: ['Premiere Pro', 'After Effects', 'OBS'],
        file: 'videos/f4-esports.mp4',
        cover: 'img/f4-cover.jpg',
        coverZoom: 1.28,
      },
    ],
  },
];

// El reel de la portada; el botón de la portada baja hasta él.
const REEL = {
  id: 'reel',
  title: 'Reel 2027',
  client: 'Alejandro Ariza',
  year: '2027',
  role: 'Direction, editing & motion',
  desc: 'Under a minute with the best of my work: brand films, social content, motion graphics and AI.',
  tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
  file: 'videos/reel-2027.mp4?v=12',
  cover: 'img/reel-2027-cover.jpg',
  ratio: '16 / 10',
};

// Orden de la página. Cada línea es una fila: una sola marca ocupa todo el ancho; varias van en columnas.
const FEED = [
  ['reel'],
  ['ia-workflow'],
  ['motion-graphics'],
  ['generative-ai'],
  ['casa-medina'],
  ['huawei'],
  ['chapstick'],
  ['binance'],
  ['hazlo'],
  ['sony-inzone'],
  ['vfx', 'ego-t4', 'f4'],
];

// Logos del listón de la portada, que se desliza en bucle. Al hacer clic bajan a la sección indicada en "open".
// logo: archivo en img/ (o URL). Se pinta en blanco automáticamente, así que sirve un PNG negro o de color con fondo transparente.
// keep: true deja el logo tal cual, sin repintarlo (para los que ya son blancos y tienen sombreado).
// Si una marca no tiene logo todavía, se muestra el nombre en texto.
// size: tamaño relativo del logo (1 = normal). Súbelo o bájalo para equilibrar la fila.
const BRANDS = [
  { name: 'AI Workflow', open: 'ia-workflow', logo: 'img/logo-ia.png', size: 1.9, keep: true }, // rótulo cromado años 2000
  { name: 'motion graphics', open: 'motion-graphics', serif: true }, // en texto, con la cursiva (Instrument Serif)
  { name: 'Generative AI', open: 'generative-ai', logo: 'img/logo-generative-ai.png?v=1', size: 2.1, keep: true }, // hermano del anterior
  { name: 'Four Seasons', open: 'casa-medina', logo: 'img/logo-fourseasons.svg', size: 1.45 },
  { name: 'Huawei', open: 'huawei', logo: 'img/logo-huawei.png', size: 1.5 },
  { name: 'ChapStick', open: 'chapstick', logo: 'img/logo-chapstick.png', size: 1.1, keep: true },
  { name: 'Binance', open: 'binance', logo: 'img/logo-binance.svg', size: 0.72 },
  { name: 'Hazlo', open: 'hazlo', logo: 'img/logo-hazlo.png', size: 0.5 },
  { name: 'Sony', open: 'sony-inzone', logo: 'img/logo-sony.svg', size: 0.55, crop: true },
  { name: 'T4', open: 'ego-t4', logo: 'img/logo-t4.png', keep: true },
  { name: 'eGo', open: 'ego-t4', logo: 'img/logo-ego.png', size: 0.8, keep: true },
  { name: 'F4', open: 'f4' },
];
