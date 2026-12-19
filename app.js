/* ADY — edit DATA section only to update links, hero image, or work. */

/* ===== DATA ===== */
const IG = 'https://www.instagram.com/adywasonaroll/';
const EMAIL = '';                       // e.g. 'you@example.com' (renders as "To be added" when empty)
const HERO_IMAGE = 'img/hero-mugshot.jpg'; // drop your plain green portrait image here
const CREDIT = 'CONCEPTUALISED · SHOT · DESIGNED · EDITED BY ADY';

const videos = [
  { slug: 'creativity', video: 'video/creativity.mp4', n: 'V-001', title: 'CREATIVITY', cover: 'img/cover-creativity.jpg', url: 'https://www.instagram.com/share/_vlcsTGZO', tag: 'WTF STOP WINNER', featured: true },
  { slug: 'comic-con', video: 'video/comic-con.mp4', n: 'V-002', title: 'COMIC CON', cover: 'img/cover-comic-con.jpg', url: 'https://www.instagram.com/share/BAYbtczjYl' },
  { slug: 'jugni-ji', video: 'video/jugni-ji.mp4', n: 'V-003', title: 'JUGNI JI', cover: 'img/cover-jugni-ji.jpg', url: 'https://www.instagram.com/share/_mzB2jAqj' },
  { slug: 'touch-the-sky', video: 'video/touch-the-sky.mp4', n: 'V-004', title: 'TOUCH THE SKY', cover: 'img/cover-touch-the-sky.jpg', url: 'https://www.instagram.com/share/_p_K4ObS-', tag: 'PERSONAL' },
  { slug: '4-raws', n: 'V-005', title: '4 RAWS', cover: 'img/cover-4-raws.jpg', url: '', tag: 'COMING SOON' },
];

// set: 'bw' (black & white), 'color', or 'jaipur'
const photos = [
  { src: 'img/photo-1.jpg', set: 'bw', alt: 'A wooden ladder lit against black' },
  { src: 'img/photo-2.jpg', set: 'bw', alt: 'Black and white portrait of a vegetable vendor looking over his shoulder' },
  { src: 'img/photo-3.jpg', set: 'bw', alt: 'A narrow shuttered alley with a strip of light' },
  { src: 'img/photo-6.jpg', set: 'bw', alt: 'Black and white portrait with half the face in shadow beside a lattice window' },
  { src: 'img/photo-9.jpg', set: 'bw', alt: 'Black and white close-up of a stray dog asleep on a jute sack' },
  { src: 'img/photo-17.jpg', set: 'bw', alt: 'Black and white view of a bamboo ladder and leaning panel seen through a window' },
  { src: 'img/photo-32.jpg', set: 'bw', alt: 'Black and white still life of a clay pot on a granite floor beside a paper flower on black cloth' },
  { src: 'img/photo-34.jpg', set: 'bw', alt: 'Black and white portrait of a white ox with long horns in a dark shed' },
  { src: 'img/photo-39.jpg', set: 'bw', alt: 'Black and white full moon centred against a black sky' },
  { src: 'img/photo-4.jpg', set: 'color', alt: 'Flames and sparks rising from a metal fire bowl' },
  { src: 'img/photo-5.jpg', set: 'color', alt: 'A street sweeper in a green shirt sweeping fallen leaves' },
  { src: 'img/photo-7.jpg', set: 'color', alt: 'Ornate black street lamps glowing amber against an orange sunset sky beside a white tent peak' },
  { src: 'img/photo-8.jpg', set: 'color', alt: 'A slate roof with a lattice cupola under pink clouds at dusk' },
  { src: 'img/photo-10.jpg', set: 'color', alt: 'A boy in a hoodie resting his head on his hand in the back seat of a moving car' },
  { src: 'img/photo-11.jpg', set: 'color', alt: 'A glowing orange cloud emerging from behind the edge of a dark building' },
  { src: 'img/photo-12.jpg', set: 'color', alt: 'A bird crossing a heavy grey sky lit orange at the edges above rooftop water tanks' },
  { src: 'img/photo-13.jpg', set: 'color', alt: 'Dark clouds and a small red sun low over a rooftop water tank at dusk' },
  { src: 'img/photo-14.jpg', set: 'color', alt: 'A bright white cloud against deep blue sky with dark clouds below' },
  { src: 'img/photo-15.jpg', set: 'color', alt: 'Sun rays fanning through clouds over rooftop silhouettes' },
  { src: 'img/photo-16.jpg', set: 'color', alt: 'An old black bicycle parked in low sun beside a green mesh fence' },
  { src: 'img/photo-18.jpg', set: 'color', alt: 'Dark storm clouds with orange light breaking through' },
  { src: 'img/photo-19.jpg', set: 'color', alt: 'Sun rays and clouds seen through a car windshield above silhouetted trees' },
  { src: 'img/photo-20.jpg', set: 'color', alt: 'Glowing orange clouds on deep navy sky, framed with camera settings' },
  { src: 'img/photo-21.jpg', set: 'color', alt: 'A single sunlit cloud over rooftops in a blue sky, framed with camera settings' },
  { src: 'img/photo-22.jpg', set: 'color', alt: 'An auto rickshaw on a tree-lined road in golden morning haze' },
  { src: 'img/photo-23.jpg', set: 'color', alt: 'A metro platform at sunrise with curved roof ribs and tracks running into the haze' },
  { src: 'img/photo-24.jpg', set: 'color', alt: 'Portrait with glasses and a festival participant badge in front of a red staircase' },
  { src: 'img/photo-25.jpg', set: 'color', alt: 'An open Sanskrit prayer book beside plates of offerings and an orange-clad figure at a ritual' },
  { src: 'img/photo-26.jpg', set: 'color', alt: 'The tail fin of an aircraft on the tarmac with a hazy sun overhead' },
  { src: 'img/photo-27.jpg', set: 'color', alt: 'Heavy blue-grey dusk clouds above a rooftop, a pole and a sagging wire' },
  { src: 'img/photo-28.jpg', set: 'color', alt: 'A single glowing red-orange cloud rising against a deep blue sky' },
  { src: 'img/photo-29.jpg', set: 'color', alt: 'A grainy sunlit cloud with a bird of prey in silhouette against blue dusk' },
  { src: 'img/photo-30.jpg', set: 'color', alt: 'Grainy amber dusk sky with a bird gliding above rooftop water tanks' },
  { src: 'img/photo-31.jpg', set: 'color', alt: 'View over an auto rickshaw driver’s shoulder, in a patterned cap, on a flyover in warm light' },
  { src: 'img/photo-33.jpg', set: 'color', alt: 'Golden sunlight streaming through a tree canopy onto a street with students and an e-rickshaw' },
  { src: 'img/photo-35.jpg', set: 'color', alt: 'Dusk sky of deep blue and amber clouds above silhouetted rooftops' },
  { src: 'img/photo-36.jpg', set: 'color', alt: 'Two clouds lit orange and yellow against a saturated blue sky' },
  { src: 'img/photo-37.jpg', set: 'color', alt: 'A blurred metro train sliding past a platform under skylights flooded with light' },
  { src: 'img/photo-38.jpg', set: 'color', alt: 'Golden evening light on the doors of a metro train at a platform' },
  { src: 'img/jaipur-1.jpg', set: 'jaipur', alt: 'A red-lit gateway at night beside a traffic light' },
  { src: 'img/jaipur-2.jpg', set: 'jaipur', alt: 'Sunlight through a carved stone lattice window above a busy street' },
  { src: 'img/jaipur-3.jpg', set: 'jaipur', alt: 'Painted wooden doors in an arched frame behind a green bench' },
  { src: 'img/jaipur-4.jpg', set: 'jaipur', alt: 'An ornate palace tower and balcony against a grey sky' },
  { src: 'img/jaipur-5.jpg', set: 'bw', alt: 'Black and white view of a rooftop wall with a tower in the distance' },
  { src: 'img/jaipur-6.jpg', set: 'jaipur', alt: 'A night market street with shoes hanging on a white wall' },
  { src: 'img/jaipur-7.jpg', set: 'jaipur', alt: 'A wall of colourful souvenir magnets' },
  { src: 'img/jaipur-8.jpg', set: 'jaipur', alt: 'Shopfronts at night under hanging red fabric' },
  { src: 'img/jaipur-9.jpg', set: 'jaipur', alt: 'A man carrying a large sack through a night market' },
  { src: 'img/jaipur-10.jpg', set: 'jaipur', alt: 'A shop crowded with hanging juttis and trinkets' },
  { src: 'img/jaipur-11.jpg', set: 'jaipur', alt: 'A street stall with cups, dolls and handicrafts at night' },
  { src: 'img/jaipur-12.jpg', set: 'jaipur', alt: 'A crowded market street at night' },
  { src: 'img/jaipur-13.jpg', set: 'jaipur', alt: 'A red-lit gate and a lit ferris wheel at night' },
  { src: 'img/jaipur-14.jpg', set: 'jaipur', alt: 'A dark street with neon hotel signs' },
];

const designs = [
  { src: 'img/design-1.jpg', alt: 'Poster: Creativity. Corporatized.' },
  { src: 'img/design-2.jpg', alt: 'Poster: Everyones wrong in their own way' },
  { src: 'img/design-3.jpg', alt: 'Poster: everything is art and everyone is an artist' },
  { src: 'img/design-4.jpg', alt: 'Poster: generic retro BlackBerry design' },
  { src: 'img/design-5.jpg', alt: 'Poster: generic retro Nokia design' },
];

const bcdPosters = [
  ['img/bcd-post-1.jpg', 'BCD poster: creative hub for filmmakers, designers, editors'],
  ['img/bcd-post-2.jpg', 'BCD poster: aesthetic attracts'],
  ['img/bcd-post-4.jpg', 'BCD poster: no AI, no minimalism, be bold'],
  ['img/bcd-lotr.jpg', 'BCD poster: one department to rule them all'],
];

const competitions = [
  { title: 'DOG PHOTOGRAPHY COMPETITION', poster: 'img/dog-poster.jpg', entries: ['img/dog-1.jpg', 'img/dog-2.jpg', 'img/dog-3.jpg'] },
  { title: 'CAT PHOTOGRAPHY COMPETITION', poster: 'img/cat-poster.jpg', entries: ['img/cat-1.jpg', 'img/cat-2.jpg', 'img/cat-3.jpg'] },
];

const sets = [
  ['bw', 'Black & White'],
  ['color', 'Colour'],
  ['jaipur', 'Jaipur']
];
const SET_LABELS = Object.fromEntries(sets);

const CHANNELS = {
  '': 'CH-01',
  work: 'CH-01',
  videography: 'CH-02',
  photography: 'CH-03',
  design: 'CH-04',
  about: 'CH-05',
  bcd: 'CH-06',
  resume: 'CH-07',
  contact: 'CH-08'
};

const VECTOR_3D_CUBE = `<img src="img/shapes/shape-01.png" alt="" width="136" height="136" loading="lazy" decoding="async">`;
const VECTOR_3D_TOPO = `<img src="img/shapes/shape-05.png" alt="" width="136" height="136" loading="lazy" decoding="async">`;

/* ===== HELPERS ===== */
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const tagOf = v => v.tag ? `<span class="tag ${v.tag.includes('WINNER') ? 'hot' : ''}">${v.tag}</span>` : '';

const lab = (left, right = '') => `
  <div class="lab mono">
    <span>${left}<i class="cursor">_</i></span>
    ${right ? `<span class="muted">${right}</span>` : ''}
  </div>`;

const pageHeader = (kicker, title, softWord = '', metaLeft = '', metaRight = '', extraClass = '') => `
  <header class="page-head">
    <div class="wrap">
      <span class="mono c-accent">${kicker}</span>
      <h1 class="display-title ${extraClass}">${title} ${softWord ? `<span class="soft">${softWord}</span>` : ''}</h1>
      ${(metaLeft || metaRight) ? `<div class="page-meta mono"><span>${metaLeft}</span><span>${metaRight}</span></div>` : ''}
    </div>
  </header>`;

function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ===== VHS TAPE RACK ===== */
const SHELVES = {};
function shelfHTML(id) {
  const S = SHELVES[id], it = S.items, k = S.i;
  const rows = it.map((x, j) => j === k
    ? `<div class="hcase">
        <div class="hcase-band">
          <span>${x.n}</span>
          <button type="button" class="hcase-close mono" data-shelf="${id}" data-i="-1" aria-label="Close ${esc(x.t)}">Close ✕</button>
        </div>
        <div class="hcase-body">
          <a class="hcase-art" href="${x.href}"><img src="${x.img}" alt="${esc(x.t)}"></a>
          <div class="hcase-info">
            <div>
              <span class="mono c-accent">${x.n}</span>
              <h3>${x.t}</h3>
              ${x.sub ? `<p class="mono muted">${x.sub}</p>` : ''}
            </div>
            <div class="hcase-actions">
              <a class="btn accent" href="${x.href}">${x.cta || 'Open →'}</a>
              <span class="bars" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>`
    : `<button type="button" class="hspine c-${x.c}" data-shelf="${id}" data-i="${j}" aria-label="Open ${esc(x.t)}">
        <span class="sn mono">${x.n}</span>
        <span class="st">${x.t}</span>
        <span class="act mono">→</span>
      </button>`
  ).join('');

  return `<div class="hshelf">${rows}</div>
    <p class="shelf-foot mono">${k >= 0 ? `${pad(k + 1)} / ${pad(it.length)}` : `Select to open`}</p>`;
}

/* ===== PAGES ===== */
function home() {
  SHELVES.home = {
    i: -1,
    items: [
      { t: 'Videography', n: '01', sub: 'Selected reels', img: videos[0].cover, href: '#/videography', cta: 'Open →', c: 'a' },
      { t: 'Photography', n: '02', sub: 'Stills · B&W / Colour / Jaipur', img: photos[0].src, href: '#/photography', cta: 'Open →', c: 'b' },
      { t: 'Design', n: '03', sub: 'Posters & prints', img: designs[0].src, href: '#/design', cta: 'Open →', c: 'c' }
    ]
  };

  const featured = videos[0];

  return `
  <header class="hero" id="hero">
    <canvas class="hero-canvas" id="hero-cv" aria-hidden="true"></canvas>

    <div class="hero-top mono">
      <span>( 01 ) Delhi</span>
      <span class="hero-dots" aria-hidden="true">............</span>
      <span class="c-accent">● Live</span>
    </div>

    <div class="hero-stage">
      <div class="hero-midline" aria-hidden="true">
        <span>Film</span>
        <span>Stills</span>
        <span>Design</span>
      </div>

      <div class="hero-mug" id="hero-mug">
        <img src="${HERO_IMAGE}" alt="ADY portrait" id="hero-mug-img">
      </div>
    </div>

    <div class="hero-bottom">
      <div>
        <h1 class="hero-word">ADY</h1>
        <span class="hero-subline mono">Still in the making</span>
      </div>
      <a class="hero-scroll mono" href="#/work">/// Scroll ↓</a>
    </div>
  </header>

  <!-- BENTO GRID -->
  <section id="work" class="wrap bento-section">
    <div class="bento-grid">

      <!-- 01 VHS Archive Deck -->
      <article class="bento-tile bento-archive">
        <span class="bento-notch mono">01</span>
        <div>
          ${lab('Index')}
          <div id="shelfw-home">${shelfHTML('home')}</div>
        </div>
      </article>

      <!-- 02 Quiet Profile + Rome Poster -->
      <article class="bento-tile bento-profile">
        <span class="bento-notch mono">02</span>
        <div>
          ${lab('Dossier')}
          <div class="bento-profile-split">
            <div>
              <h2 class="bento-title" style="margin-bottom:var(--s-2);">Still in the making.</h2>
              <p class="muted">Shot, cut, designed by ADY.</p>
            </div>
            <a class="bento-rome" href="#/about" aria-label="About ADY">
              <img src="img/rome.jpg" alt="Rome wasn’t built in a day, neither will I be" loading="lazy">
            </a>
          </div>
        </div>
        <div class="bento-actions">
          <a class="btn" href="#/about">About →</a>
        </div>
      </article>

      <!-- 03 Featured Reel -->
      <article class="bento-tile bento-featured">
        <span class="bento-notch mono">03</span>
        <div>
          ${lab(featured.n)}
          <a class="bento-thumb" href="#/videography/${featured.slug}">
            <img src="${featured.cover}" alt="${esc(featured.title)}" loading="lazy">
          </a>
          <div style="margin-bottom:6px;">${tagOf(featured)}</div>
          <h2 class="bento-title">${featured.title}</h2>
        </div>
        <div>
          <a class="btn accent" href="#/videography/${featured.slug}">Watch →</a>
        </div>
      </article>

      <!-- 04 BCD Collective (Kubo accent) -->
      <article class="bento-tile bento-bcd">
        <span class="bento-notch mono">04</span>
        <div class="bento-vector-slot">${VECTOR_3D_CUBE}</div>
        <div>
          ${lab('Collective')}
          <div class="bento-bcd-code" style="margin-bottom:6px;">BCD</div>
          <p class="mono c-accent" style="margin-bottom:8px;">Bureau of Cinematic Design</p>
          <p class="muted">Ideas find people. People make things.</p>
        </div>
        <div>
          <a class="btn" href="#/bcd">Enter →</a>
        </div>
      </article>

      <!-- 05 Recognition -->
      <article class="bento-tile bento-log">
        <span class="bento-notch mono">05</span>
        <div class="bento-vector-slot">${VECTOR_3D_TOPO}</div>
        <div>
          ${lab('Wins')}
          <div class="bento-log-list">
            <div class="bento-log-row">
              <span class="mono c-accent">DRISHYAM</span>
              <p class="muted">JCC College — <a href="#/photography">Teekhi Sabzi ↗</a></p>
            </div>
            <div class="bento-log-row">
              <span class="mono c-accent">WTF STOP</span>
              <p class="muted">Invictus SGGSCC — <a href="#/videography/creativity">Creativity ↗</a></p>
            </div>
          </div>
        </div>
        <div>
          <a class="btn" href="#/resume">Resume →</a>
        </div>
      </article>

      <!-- 06 Contact -->
      <article class="bento-tile bento-contact">
        <div>
          <span class="mono c-accent">// 06</span>
          <h2 class="bento-title" style="margin-top:8px;">Films, stills &amp; visual work.</h2>
        </div>
        <div class="bento-actions">
          <a class="btn accent" href="#/contact">Contact →</a>
          <a class="btn" href="${IG}" target="_blank" rel="noopener">Instagram ↗</a>
        </div>
      </article>

    </div>
  </section>`;
}

function vlist() {
  SHELVES.vid = {
    i: -1,
    items: videos.map((v, i) => ({
      t: v.title, n: v.n, sub: v.tag || '', img: v.cover, href: '#/videography/' + v.slug, cta: 'Watch →', c: ['a', 'b', 'c'][i % 3]
    }))
  };

  const cards = videos.map(v => `
    <a class="vcard" href="#/videography/${v.slug}">
      <div class="vthumb"><img src="${v.cover}" alt="${esc(v.title)}" loading="lazy"></div>
      <div class="vmeta">
        <div class="vtop mono"><span>${v.n}</span>${tagOf(v)}</div>
        <h2>${v.title}</h2>
      </div>
    </a>`).join('');

  return `
    ${pageHeader('01', 'Videography', '', 'Selected reels', 'Delhi')}
    <div class="wrap">
      ${lab('Rack')}
      <div id="shelfw-vid">${shelfHTML('vid')}</div>
      <div style="margin-top:var(--s-8);">
        ${lab('Selection')}
        <div class="vgrid">${cards}</div>
      </div>
      <div class="more-reels mono">
        <span>More reels on Instagram</span>
        <a class="btn" href="${IG}" target="_blank" rel="noopener">@adywasonaroll ↗</a>
      </div>
    </div>`;
}

function vdetail(v) {
  const poster = `<img src="${v.cover}" alt="${esc(v.title)}">`;
  const media = v.video
    ? `<video controls playsinline preload="metadata" poster="${v.cover}" src="${v.video}"></video>`
    : (v.url ? `<a href="${v.url}" target="_blank" rel="noopener">${poster}</a>` : poster);

  return `
    <div class="wrap">
      <a class="back mono" href="#/videography">← Videography</a>
      <div style="display:flex;align-items:center;gap:var(--s-2);margin-bottom:8px;">
        <span class="mono c-accent">${v.n}</span>${tagOf(v)}
      </div>
      <h1 class="display-title">${v.title}</h1>
      <div class="theater">${media}</div>
      <div class="vspec">
        <span class="mono muted">${v.n} · ${CREDIT}</span>
        ${v.url
          ? `<a class="btn accent" href="${v.url}" target="_blank" rel="noopener">Instagram ↗</a>`
          : `<span class="btn off">Coming soon</span>`}
      </div>
    </div>`;
}

let activeSet = 'all';
const getColumnCount = () => (window.innerWidth <= 560 ? 1 : window.innerWidth <= 860 ? 2 : 3);

function renderPhotosGrid(filter) {
  const list = filter === 'all' ? photos : photos.filter(p => p.set === filter);
  if (!list.length) return `<p class="mono muted">Empty.</p>`;
  const colCount = getColumnCount();
  const cols = Array.from({ length: colCount }, () => []);
  list.forEach((p, i) => {
    cols[i % colCount].push(`
      <button type="button" class="shot" data-lb-set="${filter}" data-lb-idx="${i}" aria-label="${esc(p.alt)}">
        <img src="${p.src}" alt="${esc(p.alt)}" loading="${i < 6 ? 'eager' : 'lazy'}" decoding="async">
        <div class="shot-cap mono"><span>${pad(i + 1)}</span><span>${SET_LABELS[p.set] || p.set}</span></div>
      </button>`);
  });
  return `<div class="masonry-cols">${cols.map(c => `<div class="masonry-col">${c.join('')}</div>`).join('')}</div>`;
}

function plist() {
  const filters = [['all', 'All'], ...sets];
  return `
    ${pageHeader('02', 'Photography')}
    <div class="wrap">
      <div class="filter-bar" role="tablist" aria-label="Series">
        ${filters.map(([k, t]) => `<button type="button" class="fbtn mono ${activeSet === k ? 'on' : ''}" data-filter="${k}">${t}</button>`).join('')}
      </div>
      <div id="photo-grid">${renderPhotosGrid(activeSet)}</div>
    </div>`;
}

function dlist() {
  return `
    ${pageHeader('03', 'Design')}
    <div class="wrap">
      <div class="pin-board" id="pin-board">
        <svg class="board-strings" id="board-strings" aria-hidden="true"></svg>
        <div class="board-grid">
          ${designs.map((d, i) => `
            <button type="button" class="pin-card" data-lb-design="${i}" aria-label="${esc(d.alt)}">
              <span class="pin-dot" aria-hidden="true"></span>
              <span class="pin-idx mono">${pad(i + 1)}</span>
              <img src="${d.src}" alt="${esc(d.alt)}" loading="lazy" decoding="async">
            </button>`).join('')}
        </div>
      </div>
    </div>`;
}

function drawBoardStrings() {
  const board = document.getElementById('pin-board');
  const svg = document.getElementById('board-strings');
  if (!board || !svg) return;
  const pins = [...board.querySelectorAll('.pin-dot')];
  if (pins.length < 2) return;

  const br = board.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
  const pts = pins.map(p => {
    const r = p.getBoundingClientRect();
    return { x: r.left - br.left + r.width / 2, y: r.top - br.top + r.height / 2 };
  });

  const links = [
    [0, 1, 'var(--accent)', ''],
    [0, 2, 'var(--muted)', '5 5'],
    [1, 3, 'var(--accent)', ''],
    [1, 4, 'var(--muted)', '5 5'],
    [2, 3, 'var(--accent)', ''],
    [3, 4, 'var(--accent)', '']
  ].filter(([a, b]) => pts[a] && pts[b]);

  svg.innerHTML = links.map(([a, b, color, dash]) => {
    const p1 = pts[a], p2 = pts[b];
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2 + 24;
    return `<path d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}"
      fill="none" stroke="${color}" stroke-width="1.4" stroke-opacity="0.55" ${dash ? `stroke-dasharray="${dash}"` : ''} />`;
  }).join('');
}

function about() {
  return `
    ${pageHeader('04', 'About')}
    <div class="wrap">
      <div class="about-grid">
        <div class="about-body">
          <h2 class="about-lead">Ideas aren’t meant to stay trapped in our heads.</h2>
          <p>I make films, design, and take photographs because I believe ideas are supposed to live outside of us. Keeping everything inside just turns it into noise. Putting it out—even imperfectly—makes things a little more creative and less restricted.</p>
          <p>It’s also an escape. I talk to too many people, and there’s usually too much sitting inside my head at once. Making things is how I pull it all out and see it clearly.</p>
          <p>Conceptualised, shot, designed, edited by me. Still in the making.</p>
        </div>
        <figure class="about-aside">
          <button type="button" class="about-poster" data-lb-single="img/rome.jpg" data-lb-cap="Rome wasn’t built in a day, neither will I be — ADY" aria-label="View Rome poster">
            <img src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be.">
          </button>
        </figure>
      </div>
    </div>

    <section class="wrap" style="padding-top:var(--s-8);">
      ${lab('Recognition')}
      <div class="ach">
        <strong class="mono c-accent">DRISHYAM</strong>
        <div>Photography competition, JCC College — Winner. <a href="#/photography">Teekhi Sabzi ↗</a></div>
      </div>
      <div class="ach">
        <strong class="mono c-accent">WTF STOP</strong>
        <div>Reel-making competition by Invictus, Sri Guru Gobind Singh College (online) — Winner. <a href="#/videography/creativity">Creativity ↗</a></div>
      </div>
    </section>`;
}

function bcd() {
  return `
    ${pageHeader('05', 'Bureau of', 'Cinematic Design', 'Ideas find people. People make things.', 'Delhi · ~20 creatives', 'bcd-kubo')}
    <div class="wrap">
      <div class="bcd-head">
        <img src="img/bcd-logo.jpg" alt="BCD logo">
        <p style="max-width:62ch;color:var(--ink-2);">A Delhi-based creative collective of about 20 people: filmmakers, photographers, designers and editors. BCD connects creative people, shares project ideas and pitches, helps people find collaborators and runs creative competitions.</p>
      </div>

      ${lab('Posters')}
      <div class="strip">
        ${bcdPosters.map(p => `<button type="button" data-lb-single="${p[0]}" data-lb-cap="${esc(p[1])}" aria-label="${esc(p[1])}"><img src="${p[0]}" alt="${esc(p[1])}" loading="lazy"></button>`).join('')}
      </div>

      ${lab('Competitions & Collabs')}
      ${competitions.map((c, i) => `
        <h2 class="mono c-accent" style="margin-top:var(--s-3);">${pad(i + 1)} // ${c.title}</h2>
        <div class="ent">
          ${[c.poster, ...c.entries].map(s => `<button type="button" data-lb-single="${s}" data-lb-cap="${esc(c.title)}" aria-label="${esc(c.title)}"><img src="${s}" alt="${esc(c.title)}" loading="lazy"></button>`).join('')}
        </div>`).join('')}

      <h2 class="mono c-accent">03 // Double exposure collaboration</h2>
      <p class="muted" style="max-width:62ch;margin-top:6px;">After a group discussion, two members collaborated on a double-exposure photograph, published on BCD’s Instagram.</p>
      <button type="button" class="collab-box" data-lb-single="img/double-exposure.jpg" data-lb-cap="BCD Double Exposure Collaboration" aria-label="Double-exposure photograph">
        <img src="img/double-exposure.jpg" alt="Double-exposure photograph: a silhouette watching fireworks over a city skyline" loading="lazy">
      </button>
    </div>`;
}

function resume() {
  return `
    <div class="wrap">
      <header class="page-head">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:var(--s-2);">
          <div>
            <span class="mono c-accent">Resume</span>
            <h1 class="display-title">ADY</h1>
            <p class="muted">Filmmaker · Photographer · Designer — Delhi</p>
          </div>
          <button type="button" class="btn accent no-print" id="print-resume">Print / Save PDF ↓</button>
        </div>
      </header>

      <div class="resume-sheet">
        <div class="resume-block">
          <span class="mono c-accent">01 // Summary</span>
          <p style="margin-top:var(--s-1);color:var(--ink-2);max-width:64ch;">Filmmaker, photographer, and designer based in Delhi. Conceptualises, shoots, designs, and edits personal and collaborative visual work. Still in the making.</p>
        </div>

        <div class="resume-block">
          <span class="mono c-accent">02 // Collective</span>
          <div class="resume-item">
            <span class="mono muted">Delhi</span>
            <div>
              <strong>Bureau of Cinematic Design (BCD)</strong>
              <p class="muted">Creative collective (~20 people) connecting filmmakers, photographers, designers, and editors through pitches, collaborations, and competitions.</p>
            </div>
          </div>
        </div>

        <div class="resume-block">
          <span class="mono c-accent">03 // Recognition</span>
          <div class="resume-item">
            <span class="mono muted">Photography</span>
            <div><strong>DRISHYAM — Winner</strong> <span class="muted">(JCC College · Teekhi Sabzi)</span></div>
          </div>
          <div class="resume-item">
            <span class="mono muted">Reel</span>
            <div><strong>WTF STOP — Winner</strong> <span class="muted">(Invictus, SGGSCC · Creativity)</span></div>
          </div>
        </div>

        <div class="resume-block">
          <span class="mono c-accent">04 // Contact</span>
          <p style="margin-top:var(--s-1);" class="muted">Instagram: @adywasonaroll · Email: ${EMAIL || 'To be added'}</p>
        </div>
      </div>
    </div>`;
}

function contact() {
  return `
    ${pageHeader('06', 'Contact')}
    <div class="wrap">
      <div class="contact-table">
        <div class="crow">
          <span class="mono c-accent">Instagram</span>
          <a href="${IG}" target="_blank" rel="noopener">@adywasonaroll ↗</a>
          <a class="btn accent" href="${IG}" target="_blank" rel="noopener">Message ↗</a>
        </div>
        <div class="crow">
          <span class="mono c-accent">Email</span>
          ${EMAIL
            ? `<a href="mailto:${EMAIL}">${EMAIL}</a><button type="button" class="btn" id="copy-email" data-email="${esc(EMAIL)}">Copy</button>`
            : `<span class="mono muted">To be added</span><span></span>`}
        </div>
        <div class="crow">
          <span class="mono c-accent">Collective</span>
          <a href="#/bcd">BCD →</a>
          <span class="mono muted">Delhi</span>
        </div>
      </div>
    </div>`;
}

const footer = () => `
  <footer class="mono">
    <div class="foot-in">
      <span>© ADY — Still in the making</span>
      <span>Delhi</span>
    </div>
  </footer>`;

/* ===== HERO SMOOTH CANVAS (Particles + CRT Oscilloscope Wave) ===== */
let heroStop = null;
function heroStart() {
  if (heroStop) { heroStop(); heroStop = null; }
  const cv = document.getElementById('hero-cv');
  const hero = document.getElementById('hero');
  if (!cv || !hero) return;

  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, raf = 0, dead = false, visible = true, t = 0;
  let mx = 0.5, my = 0.5;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const N = 150;
  const pts = Array.from({ length: N }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.7 + Math.random() * 1.9,
    vx: (Math.random() - 0.5) * 0.00028,
    vy: (Math.random() - 0.5) * 0.00022,
    a: 0.16 + Math.random() * 0.52,
    c: i % 3 === 0 ? 'cloud' : 'aqua'
  }));

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame() {
    if (dead || !visible) return;
    t += 0.012;
    const isLight = document.documentElement.dataset.theme === 'light';
    ctx.clearRect(0, 0, W, H);

    // Smooth dual CRT oscilloscope ribbon (Surge-inspired, calm & minimal)
    const cy = H * 0.52 + (my - 0.5) * 28;
    const drawWave = (amp, freq, speed, width, color, alpha, blur) => {
      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const nx = x / W;
        const env = Math.sin(nx * Math.PI);
        const y = cy + Math.sin(nx * freq + t * speed + mx * 1.2) * amp * env
                     + Math.cos(nx * (freq * 0.52) - t * speed * 0.7) * amp * 0.45 * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = width;
      if (!isLight && blur) {
        ctx.shadowColor = '#4AD2CB';
        ctx.shadowBlur = blur;
      }
      ctx.stroke();
      ctx.restore();
    };

    if (isLight) {
      drawWave(34, 6.2, 1.1, 1.5, '#0E7A7B', 0.24, 0);
      drawWave(22, 9.4, -0.8, 1, '#151A1C', 0.10, 0);
    } else {
      drawWave(42, 6.0, 1.0, 2.2, '#4AD2CB', 0.36, 18);
      drawWave(28, 9.2, -0.85, 1.2, '#F0EEE9', 0.28, 8);
      drawWave(18, 13.0, 1.4, 0.9, '#4AD2CB', 0.22, 10);
    }

    // Drifting ambient dust / phosphor cloud (Lugano-inspired, weighted right)
    for (const p of pts) {
      p.x = (p.x + p.vx + 1) % 1;
      p.y = (p.y + p.vy + 1) % 1;
      const bias = 0.25 + p.x * 0.95; // subtly denser toward the right mugshot
      const px = p.x * W;
      const py = p.y * H;
      ctx.fillStyle = isLight
        ? (p.c === 'aqua' ? '#0E7A7B' : '#2D3538')
        : (p.c === 'aqua' ? '#4AD2CB' : '#F0EEE9');
      ctx.globalAlpha = p.a * Math.min(1, bias) * (isLight ? 0.22 : 0.65);
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (!reduced) raf = requestAnimationFrame(frame);
  }

  const onMove = e => {
    const r = hero.getBoundingClientRect();
    mx = (e.clientX - r.left) / Math.max(1, r.width);
    my = (e.clientY - r.top) / Math.max(1, r.height);
  };
  const onResize = () => { size(); if (reduced) frame(); };

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(en => {
        visible = en[0].isIntersecting;
        if (visible && !dead && !reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
      }, { threshold: 0.04 })
    : null;
  if (io) io.observe(hero);

  hero.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('resize', onResize);
  size();
  frame();

  heroStop = () => {
    dead = true;
    cancelAnimationFrame(raf);
    hero.removeEventListener('pointermove', onMove);
    window.removeEventListener('resize', onResize);
    if (io) io.disconnect();
  };
}

/* ===== LIGHTBOX (Clean unfiltered view above CRT glass & paper grain) ===== */
let lb = null;
function openLB(items, k) {
  const trigger = document.activeElement;
  closeLB(false);
  const el = document.createElement('div');
  el.className = 'lb';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = `
    <button type="button" class="lbx mono" aria-label="Close">ESC ✕</button>
    <img alt="">
    ${items.length > 1 ? '<button type="button" class="lbn p" aria-label="Previous">‹</button><button type="button" class="lbn n" aria-label="Next">›</button>' : ''}
    <div class="lb-bar mono"><span class="cnt c-accent"></span><span class="lcap"></span></div>`;

  lb = {
    el, items, k, trigger,
    show() {
      const cur = this.items[this.k];
      const img = el.querySelector('img');
      img.src = cur.src;
      img.alt = cur.alt || '';
      el.querySelector('.cnt').textContent = this.items.length > 1 ? `${pad(this.k + 1)} / ${pad(this.items.length)}` : '';
      el.querySelector('.lcap').textContent = cur.alt || '';
    },
    go(n) {
      this.k = (this.k + n + this.items.length) % this.items.length;
      this.show();
    }
  };

  el.onclick = e => {
    const b = e.target.closest('.lbn');
    if (b) { e.stopPropagation(); lb.go(b.classList.contains('n') ? 1 : -1); return; }
    if (e.target.tagName === 'IMG') return;
    closeLB();
  };

  document.body.classList.add('lb-open');
  document.body.appendChild(el);
  lb.show();
  el.querySelector('.lbx').focus();
}

function closeLB(restore = true) {
  if (!lb) return;
  const { el, trigger } = lb;
  el.remove();
  lb = null;
  document.body.classList.remove('lb-open');
  if (restore && trigger && typeof trigger.focus === 'function') trigger.focus();
}

/* ===== ROUTER ===== */
const routes = { '': home, work: home, videography: vlist, photography: plist, design: dlist, about, bcd, resume, contact };
const app = document.getElementById('app');
let lastCols = getColumnCount();
const fxModes = ['full', 'subtle', 'off'];
let fxIdx = 0;

function render() {
  closeLB(false);
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  const v = a === 'videography' && b ? videos.find(x => x.slug === b) : null;
  app.innerHTML = (v ? vdetail(v) : (routes[a] || home)()) + footer();
  document.title = v ? `${v.title} — ADY` : (a && a !== 'work' ? `${a.toUpperCase()} — ADY` : 'ADY');

  const ch = document.getElementById('crt-ch');
  if (ch) ch.textContent = v ? `CH-02 · ${v.n}` : (CHANNELS[a || ''] || 'CH-01');

  const navGroup = ['videography', 'photography', 'design', 'bcd', 'work', ''].includes(a || '') ? 'work' : a;
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === navGroup);
  });

  if (a === 'work') {
    const w = document.getElementById('work');
    if (w) w.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }

  // Graceful fallback if plain green mugshot image file is missing/renamed
  const mugImg = document.getElementById('hero-mug-img');
  if (mugImg) {
    mugImg.addEventListener('error', () => {
      const box = document.getElementById('hero-mug');
      if (box) {
        box.classList.add('is-missing');
        box.innerHTML = `<span class="hero-mug-fallback">${HERO_IMAGE}</span>`;
      }
    }, { once: true });
  }

  heroStart();

  if (a === 'design') {
    drawBoardStrings();
    app.querySelectorAll('#pin-board img').forEach(im => {
      if (!im.complete) im.addEventListener('load', drawBoardStrings, { once: true });
    });
    if (document.fonts) document.fonts.ready.then(drawBoardStrings);
  }

  document.querySelectorAll('video').forEach(el => el.addEventListener('error', () => {
    if (el.dataset.failed) return;
    el.dataset.failed = 1;
    const s = el.getAttribute('src');
    el.insertAdjacentHTML('afterend', `<p class="mono c-accent" style="padding:24px">Could not load ${s}</p>`);
  }));
}

/* ===== EVENTS ===== */
document.addEventListener('click', e => {
  const sh = e.target.closest('[data-shelf]');
  if (sh) {
    const S = SHELVES[sh.dataset.shelf];
    S.i = +sh.dataset.i;
    document.getElementById('shelfw-' + sh.dataset.shelf).innerHTML = shelfHTML(sh.dataset.shelf);
    return;
  }

  const fb = e.target.closest('[data-filter]');
  if (fb) {
    activeSet = fb.dataset.filter;
    document.querySelectorAll('.fbtn').forEach(b => b.classList.toggle('on', b.dataset.filter === activeSet));
    const grid = document.getElementById('photo-grid');
    if (grid) grid.innerHTML = renderPhotosGrid(activeSet);
    return;
  }

  const lbs = e.target.closest('[data-lb-set]');
  if (lbs) {
    const f = lbs.dataset.lbSet;
    openLB(f === 'all' ? photos : photos.filter(p => p.set === f), +lbs.dataset.lbIdx);
    return;
  }

  const lbd = e.target.closest('[data-lb-design]');
  if (lbd) { openLB(designs, +lbd.dataset.lbDesign); return; }

  const single = e.target.closest('[data-lb-single]');
  if (single) { openLB([{ src: single.dataset.lbSingle, alt: single.dataset.lbCap || '' }], 0); return; }

  const cp = e.target.closest('#copy-email');
  if (cp && navigator.clipboard) {
    navigator.clipboard.writeText(cp.dataset.email).then(() => {
      cp.textContent = 'Copied ✓';
      showToast('Email copied');
      setTimeout(() => { cp.textContent = 'Copy'; }, 2000);
    });
    return;
  }

  if (e.target.closest('#print-resume')) {
    window.print();
    return;
  }

  if (e.target.closest('#fx-toggle')) {
    fxIdx = (fxIdx + 1) % fxModes.length;
    const m = fxModes[fxIdx];
    document.documentElement.dataset.fx = m;
    e.target.closest('#fx-toggle').textContent = `FX: ${m.toUpperCase()}`;
    return;
  }

  if (e.target.closest('#theme-toggle')) {
    const html = document.documentElement;
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    e.target.closest('#theme-toggle').textContent = next === 'dark' ? 'CRT' : 'PAPER';
    const meta = document.getElementById('meta-theme');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#07090B' : '#F0EEE9');
  }
});

document.addEventListener('keydown', e => {
  if (!lb) return;
  if (e.key === 'Escape') closeLB();
  else if (e.key === 'ArrowRight') lb.go(1);
  else if (e.key === 'ArrowLeft') lb.go(-1);
});

let resizeRaf = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    drawBoardStrings();
    const cols = getColumnCount();
    if (cols !== lastCols) {
      lastCols = cols;
      const grid = document.getElementById('photo-grid');
      if (grid) grid.innerHTML = renderPhotosGrid(activeSet);
    }
  });
});

window.addEventListener('hashchange', render);
render();
