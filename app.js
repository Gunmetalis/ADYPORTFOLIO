/* ADY — portfolio. To add or change work, edit the DATA section only. */

/* ===== DATA ===== */
const IG = 'https://www.instagram.com/adywasonaroll/';
const EMAIL = 'adhvikaggarwalgno@gmail.com'; // put your email here, e.g. 'you@example.com'
const CREDIT = 'CONCEPTUALISED · SHOT · DESIGNED · EDITED BY ADY';

const videos = [
  { slug: 'creativity', video: 'video/creativity.mp4', n: 'V-001', title: 'CREATIVITY', cover: 'img/cover-creativity.jpg', url: 'https://www.instagram.com/share/_vlcsTGZO', tag: 'WTF STOP WINNER', featured: true },
  { slug: 'comic-con', video: 'video/comic-con.mp4', n: 'V-002', title: 'COMIC CON', cover: 'img/cover-comic-con.jpg', url: 'https://www.instagram.com/share/BAYbtczjYl' },
  { slug: 'jugni-ji', video: 'video/jugni-ji.mp4', n: 'V-003', title: 'JUGNI JI', cover: 'img/cover-jugni-ji.jpg', url: 'https://www.instagram.com/share/_mzB2jAqj' },
  { slug: 'touch-the-sky', video: 'video/touch-the-sky.mp4', n: 'V-004', title: 'TOUCH THE SKY', cover: 'img/cover-touch-the-sky.jpg', url: 'https://www.instagram.com/share/_p_K4ObS-', tag: 'SCHOOL ANNUAL DAY · PERSONAL' },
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

const CHANNEL_LABELS = {
  '': 'CH-01 // HOME',
  work: 'CH-01 // WORK',
  videography: 'CH-02 // VIDEO',
  photography: 'CH-03 // PHOTO',
  design: 'CH-04 // DESIGN',
  about: 'CH-05 // ABOUT',
  bcd: 'CH-06 // BCD',
  contact: 'CH-07 // COMMS'
};

/* ===== INLINE 3D WIREFRAME VECTORS (FALLBACKS + CLAUDE ASSET HOOKS) ===== */
const VECTOR_3D_CUBE = `
  <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <polygon points="60,12 104,36 104,84 60,108 16,84 16,36" stroke="#64DBE8" stroke-width="1.4"/>
    <polyline points="16,36 60,60 104,36" stroke="#64DBE8" stroke-width="1.4"/>
    <line x1="60" y1="60" x2="60" y2="108" stroke="#64DBE8" stroke-width="1.4"/>
    <polygon points="60,28 88,44 88,76 60,92 32,76 32,44" stroke="#FF6D04" stroke-width="1" stroke-dasharray="3 3"/>
  </svg>`;

const VECTOR_3D_TOPO = `
  <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <ellipse cx="60" cy="68" rx="48" ry="22" stroke="#64DBE8" stroke-width="1.2"/>
    <ellipse cx="60" cy="60" rx="40" ry="18" stroke="#FF6D04" stroke-width="1.2"/>
    <ellipse cx="60" cy="52" rx="30" ry="13" stroke="#64DBE8" stroke-width="1.2"/>
    <ellipse cx="60" cy="44" rx="18" ry="8" stroke="#FF6D04" stroke-width="1.2"/>
    <line x1="12" y1="68" x2="108" y2="68" stroke="#64DBE8" stroke-width="0.8" stroke-dasharray="2 4"/>
    <line x1="60" y1="24" x2="60" y2="96" stroke="#64DBE8" stroke-width="0.8" stroke-dasharray="2 4"/>
  </svg>`;

/* ===== HELPERS & SHARED UI ===== */
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const tagOf = v => v.tag ? `<span class="tag ${v.tag.includes('WINNER') ? 'hot' : ''}">${v.tag}</span>` : '';

const lab = (left, right = '') => `
  <div class="lab mono">
    <span>${left}<i class="cursor">_</i></span>
    ${right ? `<span class="cap">${right}</span>` : ''}
  </div>`;

const pageHeader = (kicker, title, outlineWord, metaLeft, metaRight) => `
  <header class="page-head">
    <div class="wrap">
      <span class="kicker mono">${kicker}</span>
      <h1 class="display-title">${title} ${outlineWord ? `<span class="outline">${outlineWord}</span>` : ''}</h1>
      <div class="page-meta mono">
        <span>${metaLeft}</span>
        <span>${metaRight}</span>
      </div>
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
  t._timer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ===== HORIZONTAL VHS RACK (ALL TAPES START CLOSED) ===== */
const SHELVES = {};
function shelfHTML(id) {
  const S = SHELVES[id], it = S.items, k = S.i;
  const rows = it.map((x, j) => j === k
    ? `<div class="hcase">
        <div class="hcase-band">
          <span>VHS // ${x.n} — TAPE LOADED</span>
          <button class="hcase-close mono" data-shelf="${id}" data-i="-1" aria-label="Close ${esc(x.t)}">CLOSE ✕</button>
        </div>
        <div class="hcase-body">
          <a class="hcase-art" href="${x.href}">
            <img src="${x.img}" alt="Cover: ${esc(x.t)}">
          </a>
          <div class="hcase-info">
            <div>
              <span class="mono c-signal">${x.n}</span>
              <h3>${x.t}</h3>
              <p class="mono cap">${x.sub}</p>
            </div>
            <div class="hcase-actions">
              <a class="btn accent" href="${x.href}">${x.cta || 'Open Tape →'}</a>
              <span class="bars" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>`
    : `<button class="hspine c-${x.c}" data-shelf="${id}" data-i="${j}" aria-label="Open ${esc(x.t)}">
        <span class="sn mono">${x.n}</span>
        <span class="st">${x.t}</span>
        <span class="act mono">[ OPEN ▶ ]</span>
      </button>`
  ).join('');

  return `
    <div class="hshelf">${rows}</div>
    <p class="shelf-foot mono">${k >= 0 ? `TAPE ${pad(k + 1)} / ${pad(it.length)} LOADED` : `${pad(it.length)} TAPES ON RACK — SELECT ANY SPINE TO OPEN`}</p>`;
}

/* ===== PAGES ===== */
function home() {
  SHELVES.home = {
    i: -1,
    items: [
      { t: 'VIDEOGRAPHY', n: '01', sub: pad(videos.length) + ' REELS · MOTION ARCHIVE', img: videos[0].cover, href: '#/videography', cta: 'Enter Film Archive →', c: 'a' },
      { t: 'PHOTOGRAPHY', n: '02', sub: pad(photos.length) + ' STILLS · 35MM / DIGITAL', img: photos[0].src, href: '#/photography', cta: 'View Contact Sheet →', c: 'b' },
      { t: 'DESIGN', n: '03', sub: pad(designs.length) + ' POSTERS · EVIDENCE BOARD', img: designs[0].src, href: '#/design', cta: 'Inspect Board →', c: 'c' }
    ]
  };

  const featuredReel = videos[0];

  return `
    <header class="hero" id="hero">
      <div class="hero-vector-bg" aria-hidden="true"></div>
      <div class="hero-ruler mono" aria-hidden="true">
        <div class="ruler-scale">
          <span>00</span><span>05</span><span>10</span><span>15</span><span>20</span><span>25</span><span>30</span>
        </div>
      </div>
      <div class="hero-top mono">
        <span>ARCHIVE // DELHI, IN</span>
        <span>CH-01 · LIVE ●</span>
      </div>
      <h1 class="sr">ADY</h1>
      <canvas id="adycv" aria-hidden="true"></canvas>
      <div class="hero-z-bottom">
        <div class="hero-prop">
          <div class="sub">FILMMAKER · PHOTOGRAPHER · DESIGNER</div>
          <p class="hero-lead">Storytelling, street stills, and visual experiments—still in the making.</p>
        </div>
        <a class="btn accent" href="#/work">Explore Archive ↓</a>
      </div>
    </header>

    <!-- BRUTALIST TERMINAL BENTO GRID -->
    <section id="work" class="wrap bento-section">
      <div class="bento-grid">

        <!-- Bento Tile 01: Interactive VHS Archive Deck (7 cols) -->
        <article class="bento-tile bento-archive">
          <span class="bento-notch mono">SYS // DIRECTORY</span>
          <div>
            ${lab('01 ARCHIVE DECK', '3 MEDIUMS')}
            <div id="shelfw-home">${shelfHTML('home')}</div>
          </div>
        </article>

        <!-- Bento Tile 02: ADY Profile + Rome Poster (5 cols) -->
        <article class="bento-tile bento-profile">
          <span class="bento-notch mono">USER // ADY</span>
          <div>
            ${lab('02 DOSSIER', 'DELHI, IN')}
            <div class="bento-profile-split">
              <div>
                <h2 class="bento-title mb-2">Still in the making.</h2>
                <p class="cap">I shoot, edit and design my own work—interested in where storytelling meets visual experiments, and making things that don’t have to ask permission.</p>
              </div>
              <a class="bento-rome" href="#/about" aria-label="About ADY">
                <img src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be. Ady, filmmaker, photographer, designer, in the making." loading="lazy">
              </a>
            </div>
          </div>
          <div class="bento-actions">
            <a class="btn" href="#/about">About ADY →</a>
          </div>
        </article>

        <!-- Bento Tile 03: Featured Winning Reel (4 cols) -->
        <article class="bento-tile bento-featured">
          <span class="bento-notch mono">REEL // ${featuredReel.n}</span>
          <div>
            ${lab('03 FEATURED TAPE', 'SCREENING')}
            <a class="bento-thumb mb-2" href="#/videography/${featuredReel.slug}">
              <img src="${featuredReel.cover}" alt="Cover frame from ${esc(featuredReel.title)}" loading="lazy">
            </a>
            <div class="mb-1">${tagOf(featuredReel)}</div>
            <h2 class="bento-title">${featuredReel.title}</h2>
          </div>
          <div>
            <a class="btn accent" href="#/videography/${featuredReel.slug}">Watch Reel →</a>
          </div>
        </article>

        <!-- Bento Tile 04: BCD Collective + 3D Wireframe Vector (4 cols) -->
        <article class="bento-tile bento-bcd">
          <span class="bento-notch mono">HUB // BCD</span>
          <div class="bento-vector-slot">${VECTOR_3D_CUBE}</div>
          <div>
            ${lab('04 COLLECTIVE', '~20 CREATIVES')}
            <div class="bento-bcd-code mb-1">BCD</div>
            <p class="mono c-signal mb-1">BUREAU OF CINEMATIC DESIGN</p>
            <p class="cap">Delhi-based hub for filmmakers, photographers, designers and editors. Ideas find people. People make things.</p>
          </div>
          <div>
            <a class="btn" href="#/bcd">Enter Collective →</a>
          </div>
        </article>

        <!-- Bento Tile 05: Recognition Log + 3D Wireframe Vector (4 cols) -->
        <article class="bento-tile bento-log">
          <span class="bento-notch mono">LOG // WINS</span>
          <div class="bento-vector-slot">${VECTOR_3D_TOPO}</div>
          <div>
            ${lab('05 RECOGNITION', 'SELECTED WINS')}
            <div class="bento-log-list">
              <div class="bento-log-row">
                <span class="mono c-signal">DRISHYAM // WINNER</span>
                <p class="cap">JCC College photography competition — <a href="#/photography">Teekhi Sabzi ↗</a></p>
              </div>
              <div class="bento-log-row">
                <span class="mono c-signal">WTF STOP // WINNER</span>
                <p class="cap">Invictus SGGSCC reel competition — <a href="#/videography/creativity">Creativity ↗</a></p>
              </div>
            </div>
          </div>
          <div>
            <a class="btn" href="#/about">Full Dossier →</a>
          </div>
        </article>

        <!-- Bento Tile 06: Direct Transmission / Contact + Flat Wireframe BG (12 cols) -->
        <article class="bento-tile bento-contact">
          <span class="bento-notch mono">COMMS // 06</span>
          <div class="bento-contact-bg" aria-hidden="true"></div>
          <div>
            <span class="mono c-accent">// 06 TRANSMISSION</span>
            <h2 class="bento-title mt-2">Open for films, stills & design collaborations.</h2>
          </div>
          <div class="bento-actions">
            <a class="btn accent" href="#/contact">Get In Touch →</a>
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
      t: v.title,
      n: v.n,
      sub: v.tag || 'SCREENING REEL',
      img: v.cover,
      href: '#/videography/' + v.slug,
      cta: 'Watch Tape →',
      c: ['a', 'b', 'c'][i % 3]
    }))
  };

  const cards = videos.map(v => `
    <a class="vcard" href="#/videography/${v.slug}">
      <div class="vthumb">
        <img src="${v.cover}" alt="Cover frame from ${esc(v.title)}" loading="lazy">
      </div>
      <div class="vmeta">
        <div class="vtop mono">
          <span>${v.n}</span>
          ${tagOf(v)}
        </div>
        <h2>${v.title}</h2>
      </div>
    </a>`).join('');

  return `
    ${pageHeader('01 // MOTION ARCHIVE', 'Film &', 'Reels', pad(videos.length) + ' TAPES CATALOGUED', 'DELHI / INDIA')}
    <div class="wrap">
      ${lab('TAPE RACK', 'CLICK A SPINE TO OPEN')}
      <div id="shelfw-vid">${shelfHTML('vid')}</div>

      <div class="mt-8">
        ${lab('FULL INDEX', 'CENTERED CATALOGUE')}
        <div class="vgrid">${cards}</div>
      </div>
    </div>`;
}

function vdetail(v) {
  const posterImg = `<img src="${v.cover}" alt="Cover frame from ${esc(v.title)}">`;
  const media = v.video
    ? `<video controls playsinline preload="metadata" poster="${v.cover}" src="${v.video}"></video>`
    : (v.url ? `<a href="${v.url}" target="_blank" rel="noopener">${posterImg}</a>` : posterImg);

  return `
    <div class="wrap">
      <a class="back mono" href="#/videography">← BACK TO FILM ARCHIVE</a>
      <div class="vdetail-meta">
        <span class="mono c-signal">${v.n}</span>
        ${tagOf(v)}
      </div>
      <h1 class="display-title">${v.title}</h1>

      <div class="theater">${media}</div>

      <div class="vspec">
        <span class="mono cap">${v.n} · ${CREDIT}</span>
        ${v.url
          ? `<a class="btn accent" href="${v.url}" target="_blank" rel="noopener">Watch on Instagram ↗</a>`
          : `<span class="btn off">Release Coming Soon</span>`}
      </div>
    </div>`;
}

let activeSet = 'all';
function getColumnCount() {
  if (window.innerWidth <= 560) return 1;
  if (window.innerWidth <= 960) return 2;
  return 3;
}

function renderPhotosGrid(filter) {
  const list = filter === 'all' ? photos : photos.filter(p => p.set === filter);
  if (!list.length) return `<p class="mono cap">NO IMAGES IN THIS SET YET.</p>`;

  const colCount = getColumnCount();
  const cols = Array.from({ length: colCount }, () => []);

  list.forEach((p, i) => {
    const label = SET_LABELS[p.set] || p.set;
    cols[i % colCount].push(`
      <button class="shot" data-lb-set="${filter}" data-lb-idx="${i}" aria-label="View larger: ${esc(p.alt)}">
        <img src="${p.src}" alt="${esc(p.alt)}" loading="${i < 6 ? 'eager' : 'lazy'}" decoding="async">
        <div class="shot-cap mono">
          <span>#${pad(i + 1)} · ${label}</span>
          <span>EXPAND ↗</span>
        </div>
      </button>`);
  });

  return `<div class="masonry-cols">${cols.map(c => `<div class="masonry-col">${c.join('')}</div>`).join('')}</div>`;
}

function plist() {
  const filters = [['all', 'All Frames', photos.length], ...sets.map(([k, t]) => [k, t, photos.filter(p => p.set === k).length])];
  return `
    ${pageHeader('02 // STILL ARCHIVE', 'Photo', 'Stills', pad(photos.length) + ' UNALTERED FRAMES', 'CLICK ANY FRAME FOR FULLSCREEN')}
    <div class="wrap">
      <div class="filter-bar" role="tablist" aria-label="Photo series">
        ${filters.map(([k, t, count]) => `
          <button class="fbtn mono ${activeSet === k ? 'on' : ''}" data-filter="${k}">
            ${t} (${pad(count)})
          </button>`).join('')}
      </div>
      <div id="photo-grid">
        ${renderPhotosGrid(activeSet)}
      </div>
    </div>`;
}

function dlist() {
  return `
    ${pageHeader('03 // CASE FILE: GRAPHICS', 'Evidence', 'Board', pad(designs.length) + ' PINNED EXHIBITS', 'CLICK ANY EXHIBIT TO INSPECT FULLSIZE')}
    <div class="wrap">
      <div class="detective-board" id="detective-board">
        <div class="board-top mono">
          <span>CASE // ADY-DESIGN-01</span>
          <span>CONNECTIONS: ACTIVE — CLICK PINNED WORK TO ENLARGE</span>
        </div>
        <svg class="board-strings" id="board-strings" aria-hidden="true"></svg>
        <div class="board-grid">
          ${designs.map((d, i) => `
            <button class="ev-item" data-lb-design="${i}" aria-label="Inspect evidence ${pad(i + 1)}: ${esc(d.alt)}">
              <span class="ev-pin" aria-hidden="true"></span>
              <div class="ev-head mono">
                <span>EVIDENCE #${pad(i + 1)}</span>
                <span>[ EXHIBIT ]</span>
              </div>
              <img src="${d.src}" alt="${esc(d.alt)}" loading="lazy" decoding="async">
              <div class="ev-foot mono">
                <span>${esc(d.alt.replace(/^Poster:\s*/i, ''))}</span>
                <span>↗</span>
              </div>
            </button>`).join('')}
        </div>
      </div>
    </div>`;
}

function drawBoardStrings() {
  const board = document.getElementById('detective-board');
  const svg = document.getElementById('board-strings');
  if (!board || !svg) return;
  const pins = [...board.querySelectorAll('.ev-pin')];
  if (pins.length < 2) return;

  const br = board.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);

  const pts = pins.map(p => {
    const r = p.getBoundingClientRect();
    return {
      x: r.left - br.left + r.width / 2,
      y: r.top - br.top + r.height / 2
    };
  });

  const links = [
    [0, 1, '#FF6D04', ''],
    [0, 2, '#64DBE8', '6 5'],
    [1, 3, '#FF6D04', ''],
    [1, 4, '#64DBE8', '6 5'],
    [2, 3, '#FF6D04', ''],
    [3, 4, '#FF6D04', '']
  ].filter(([a, b]) => pts[a] && pts[b]);

  svg.innerHTML = links.map(([a, b, color, dash]) => {
    const p1 = pts[a], p2 = pts[b];
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2 + 24;
    return `<path d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}"
      fill="none" stroke="${color}" stroke-width="1.6" stroke-opacity="0.72" ${dash ? `stroke-dasharray="${dash}"` : ''} />`;
  }).join('');
}

function about() {
  return `
    ${pageHeader('04 // DOSSIER', 'About', 'ADY', 'FILMMAKER · PHOTOGRAPHER · DESIGNER', 'DELHI, INDIA')}
    <div class="wrap">
      <div class="about-grid">
        <div class="about-body">
          <p>I make films, photographs and designs. I shoot, edit and design my own work, and I’m still working out what it all adds up to.</p>
          <p>I’m interested in where storytelling meets visual experiments, and in making things that don’t have to ask permission.</p>
          <p>Personal, experimental, and still in the making.</p>
        </div>
        <button class="about-poster" data-lb-single="img/rome.jpg" data-lb-cap="Rome wasn’t built in a day, neither will I be — ADY" aria-label="View larger: Rome poster">
          <img src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be. Ady, filmmaker, photographer, designer, in the making.">
        </button>
      </div>
    </div>

    <section class="wrap pt-3">
      ${lab('PIXEL STUDIES', 'DITHERED EXPERIMENTS')}
      <div class="dual">
        <button class="study-card" data-lb-single="img/pixel-a.png" data-lb-cap="STUDY 01 · THE LADDER" aria-label="View larger: dithered ladder, pixel study 01">
          <img src="img/pixel-a.png" alt="Pixel study 01: the ladder photograph dithered into turquoise pixels on dark blue" loading="lazy">
          <span class="mono c-signal">STUDY 01 · THE LADDER</span>
        </button>
        <button class="study-card" data-lb-single="img/pixel-alley.png" data-lb-cap="STUDY 02 · THE ALLEY" aria-label="View larger: dithered alley, pixel study 02">
          <img src="img/pixel-alley.png" alt="Pixel study 02: the alley photograph dithered into turquoise pixels on dark blue" loading="lazy">
          <span class="mono c-signal">STUDY 02 · THE ALLEY</span>
        </button>
      </div>
    </section>

    <section class="wrap pt-2">
      ${lab('RECOGNITION', 'SELECTED WINS')}
      <div class="ach">
        <b>DRISHYAM</b>
        <div>Photography competition, JCC College — Winner. <a href="#/photography">Winning photograph: Teekhi Sabzi ↗</a></div>
      </div>
      <div class="ach">
        <b>WTF STOP</b>
        <div>Reel-making competition by Invictus, Sri Guru Gobind Singh College (online) — Winner. <a href="#/videography/creativity">Winning reel: Creativity ↗</a></div>
      </div>
    </section>`;
}

function bcd() {
  return `
    ${pageHeader('05 // COLLECTIVE', 'Bureau of', 'Cinematic Design', 'IDEAS FIND PEOPLE. PEOPLE MAKE THINGS.', 'DELHI · ~20 CREATIVES')}
    <div class="wrap">
      <div class="bcd-head">
        <img src="img/bcd-logo.jpg" alt="BCD logo">
        <p class="copy-measure">A Delhi-based creative collective of about 20 people: filmmakers, photographers, designers and editors. BCD connects creative people, shares project ideas and pitches, helps people find collaborators and runs creative competitions.</p>
      </div>

      <section class="pb-3">
        ${lab('MANIFESTO POSTERS', 'BCD PRINT SERIES')}
        <div class="strip">
          ${bcdPosters.map(p => `
            <button data-lb-single="${p[0]}" data-lb-cap="${esc(p[1])}" aria-label="View larger: ${esc(p[1])}">
              <img src="${p[0]}" alt="${esc(p[1])}" loading="lazy">
            </button>`).join('')}
        </div>
      </section>

      <section class="pt-3">
        ${lab('COMMUNITY ACTIVITIES', 'COMPETITIONS & COLLABS')}
        ${competitions.map((c, i) => `
          <h2 class="mono c-signal mb-2">${pad(i + 1)} // ${c.title}</h2>
          <div class="ent">
            ${[c.poster, ...c.entries].map(s => `
              <button data-lb-single="${s}" data-lb-cap="${esc(c.title)}" aria-label="View larger: ${esc(c.title)}">
                <img src="${s}" alt="${esc(c.title)}" loading="lazy">
              </button>`).join('')}
          </div>`).join('')}

        <h2 class="mono c-signal mb-1">03 // DOUBLE EXPOSURE COLLABORATION</h2>
        <p class="cap copy-measure">After a group discussion, two members collaborated on a double-exposure photograph, published on BCD’s Instagram.</p>
        <button class="collab-box" data-lb-single="img/double-exposure.jpg" data-lb-cap="BCD Double Exposure Collaboration" aria-label="View larger: Double-exposure photograph">
          <img src="img/double-exposure.jpg" alt="Double-exposure photograph: a silhouette watching fireworks over a city skyline" loading="lazy">
        </button>
      </section>
    </div>`;
}

function contact() {
  return `
    ${pageHeader('06 // TRANSMISSION', 'Get In', 'Touch', 'DIRECT CHANNELS', 'DELHI, INDIA')}
    <div class="wrap">
      <div class="contact-table">
        <div class="crow">
          <span class="mono c-signal">INSTAGRAM</span>
          <a href="${IG}" target="_blank" rel="noopener" id="ig-link">@adywasonaroll ↗</a>
          <a class="btn accent" href="${IG}" target="_blank" rel="noopener">Message ↗</a>
        </div>
        <div class="crow">
          <span class="mono c-signal">EMAIL</span>
          ${EMAIL
            ? `<a href="mailto:${EMAIL}">${EMAIL}</a><button class="btn" id="copy-email" data-email="${esc(EMAIL)}">Copy Address</button>`
            : `<span class="mono cap">[TO BE ADDED IN APP.JS]</span><span></span>`}
        </div>
        <div class="crow">
          <span class="mono c-signal">COLLECTIVE</span>
          <a href="#/bcd">Bureau of Cinematic Design →</a>
          <span class="mono cap">DELHI</span>
        </div>
      </div>
    </div>`;
}

const footer = () => `
  <footer class="mono">
    <div class="foot-in">
      <span class="c-signal">© ADY — STILL IN THE MAKING.</span>
      <span class="cap">DELHI, INDIA</span>
    </div>
  </footer>`;

/* ===== ADY HERO CANVAS (KUBO DISPLAY + CONTINUOUS CRT MOTION) ===== */
let heroStop = null;
function heroStart() {
  if (heroStop) { heroStop(); heroStop = null; }
  const cv = document.getElementById('adycv');
  const heroEl = document.getElementById('hero');
  if (!cv || !heroEl) return;

  const ctx = cv.getContext('2d');
  let W, H, d, fs, bx, by, bw, bh, raf = 0, dead = false, visible = true;
  let t0 = performance.now(), tDraw = 0, tJit = 0, burst = 0, tBurst = t0 + 2400;
  let J = { ax: 0, ay: 0, bx: 0, by: 0, lx: 0, ly: 0 };
  const F = s => `400 ${s}px "Kubo", "Archivo Black", sans-serif`;
  const rnd = a => (Math.random() * 2 - 1) * a;

  function size() {
    d = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * d;
    cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.font = F(100);
    fs = Math.min(100 * W / ctx.measureText('ADY').width * 0.86, H * 0.42);
    ctx.font = F(fs);
    const m = ctx.measureText('ADY');
    bw = m.width;
    bh = m.actualBoundingBoxAscent;
    bx = (W - bw) / 2;
    by = H * 0.48 + bh / 2;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(2.5, fs * 0.008);

    ctx.strokeStyle = '#64DBE8';
    ctx.strokeText('ADY', bx + J.ax - 2, by + J.ay);
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = '#FF6D04';
    ctx.strokeText('ADY', bx + J.bx + 2, by + J.by);
    ctx.globalAlpha = 1;

    const dx = burst ? 9 + Math.random() * 10 : 4;
    ctx.fillStyle = '#FF6D04';
    ctx.fillText('ADY', bx - dx, by);
    ctx.fillStyle = '#64DBE8';
    ctx.fillText('ADY', bx + dx, by);

    ctx.fillStyle = '#010407';
    ctx.fillText('ADY', bx + J.lx, by + J.ly);

    if (burst) {
      for (let k = 0; k < 5; k++) {
        const sy = by - bh + Math.random() * bh, sh = 4 + Math.random() * 24;
        ctx.drawImage(cv, 0, sy * d, cv.width, sh * d, rnd(60), sy, W, sh);
      }
    }
  }

  function tick(now) {
    if (dead || !visible) return;
    raf = requestAnimationFrame(tick);
    if (now - tDraw < 40) return;
    tDraw = now;
    if (now - tJit > 80) {
      tJit = now;
      const a = fs * 0.0055;
      J = { ax: rnd(a), ay: rnd(a), bx: rnd(a * 1.4), by: rnd(a * 1.4), lx: rnd(1), ly: rnd(1) };
      if (burst) burst--;
    }
    if (now > tBurst) {
      burst = 5;
      tBurst = now + 2400 + Math.random() * 2600;
    }
    draw();
  }

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        if (visible && !dead) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(tick);
        }
      }, { threshold: 0.05 })
    : null;
  if (io) io.observe(heroEl);

  const onResize = () => { size(); draw(); };
  window.addEventListener('resize', onResize);
  heroStop = () => {
    dead = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    if (io) io.disconnect();
  };

  (document.fonts ? document.fonts.load(F(100), 'ADY') : Promise.resolve()).then(() => {
    if (dead) return;
    size();
    draw();
    if (visible) raf = requestAnimationFrame(tick);
  });
}

/* ===== LIGHTBOX ===== */
let lb = null;
function openLB(items, k) {
  const trigger = document.activeElement;
  closeLB(false);

  const el = document.createElement('div');
  el.className = 'lb';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Image viewer');
  el.innerHTML = `
    <button class="lbx mono" aria-label="Close viewer">ESC ✕</button>
    <img alt="">
    ${items.length > 1 ? '<button class="lbn p" aria-label="Previous image">‹</button><button class="lbn n" aria-label="Next image">›</button>' : ''}
    <div class="lb-bar mono">
      <span class="cnt c-signal"></span>
      <span class="cap lcap"></span>
    </div>`;

  lb = {
    el,
    items,
    k,
    trigger,
    show() {
      const cur = this.items[this.k];
      const img = el.querySelector('img');
      img.src = cur.src;
      img.alt = cur.alt || '';
      el.querySelector('.cnt').textContent = this.items.length > 1 ? `${pad(this.k + 1)} / ${pad(this.items.length)}` : 'FULL VIEW';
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

function closeLB(restoreFocus = true) {
  if (!lb) return;
  const { el, trigger } = lb;
  el.remove();
  lb = null;
  document.body.classList.remove('lb-open');
  if (restoreFocus && trigger && typeof trigger.focus === 'function') trigger.focus();
}

/* ===== ROUTER ===== */
const routes = {
  '': home,
  work: home,
  videography: vlist,
  photography: plist,
  design: dlist,
  about,
  bcd,
  contact
};
const app = document.getElementById('app');
let lastCols = getColumnCount();

function render() {
  closeLB(false);
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  const v = a === 'videography' && b ? videos.find(x => x.slug === b) : null;
  app.innerHTML = (v ? vdetail(v) : (routes[a] || home)()) + footer();
  document.title = v ? `${v.title} — ADY` : (a && a !== 'work' ? `${a.toUpperCase()} — ADY` : 'ADY');

  const chEl = document.getElementById('crt-ch');
  if (chEl) chEl.textContent = v ? `CH-02 // ${v.n}` : (CHANNEL_LABELS[a || ''] || 'CH-01 // HOME');

  const navGroup = ['videography', 'photography', 'design', 'work', ''].includes(a || '') ? 'work' : a;
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === navGroup);
  });

  if (a === 'work') {
    const w = document.getElementById('work');
    if (w) w.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }

  heroStart();

  if (a === 'design') {
    drawBoardStrings();
    app.querySelectorAll('#detective-board img').forEach(im => {
      if (!im.complete) im.addEventListener('load', drawBoardStrings, { once: true });
    });
    if (document.fonts) document.fonts.ready.then(drawBoardStrings);
  }

  document.querySelectorAll('video').forEach(el => el.addEventListener('error', () => {
    if (el.dataset.failed) return;
    el.dataset.failed = 1;
    const s = el.getAttribute('src');
    el.insertAdjacentHTML('afterend', `<p class="mono c-accent" style="padding:24px">COULD NOT LOAD <a href="${s}" style="text-decoration:underline">${s}</a>. VERIFY THE video/ FOLDER AT REPO ROOT.</p>`);
  }));
}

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
    const list = f === 'all' ? photos : photos.filter(p => p.set === f);
    openLB(list, +lbs.dataset.lbIdx);
    return;
  }

  const lbd = e.target.closest('[data-lb-design]');
  if (lbd) {
    openLB(designs, +lbd.dataset.lbDesign);
    return;
  }

  const single = e.target.closest('[data-lb-single]');
  if (single) {
    openLB([{ src: single.dataset.lbSingle, alt: single.dataset.lbCap || '' }], 0);
    return;
  }

  const cp = e.target.closest('#copy-email');
  if (cp && navigator.clipboard) {
    navigator.clipboard.writeText(cp.dataset.email).then(() => {
      cp.textContent = 'Copied ✓';
      showToast('SIGNAL LOCKED — EMAIL COPIED TO CLIPBOARD');
      setTimeout(() => { cp.textContent = 'Copy Address'; }, 2200);
    });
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
