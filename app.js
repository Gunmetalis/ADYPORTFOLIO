/* ACID TM® — portfolio. To add or change work, edit the DATA section only. */

/* ===== DATA ===== */
const IG = 'https://www.instagram.com/adywasonaroll/';
const EMAIL = ''; // put your email here, e.g. 'you@example.com'
const CREDIT = 'CONCEPTUALISED · SHOT · DESIGNED · EDITED BY ADY';

const videos = [
  { slug: '4-raws', n: 'V-001', title: '4 RAWS', cover: 'img/cover-4-raws.jpg', url: '', tag: 'COMING SOON', featured: true },
  { slug: 'comic-con', video: 'video/comic-con.mp4', n: 'V-002', title: 'COMIC CON', cover: 'img/cover-comic-con.jpg', url: 'https://www.instagram.com/share/BAYbtczjYl' },
  { slug: 'creativity', video: 'video/creativity.mp4', n: 'V-003', title: 'CREATIVITY', cover: 'img/cover-creativity.jpg', url: 'https://www.instagram.com/share/_vlcsTGZO', tag: 'WTF STOP WINNER' },
  { slug: 'jugni-ji', video: 'video/jugni-ji.mp4', n: 'V-004', title: 'JUGNI JI', cover: 'img/cover-jugni-ji.jpg', url: 'https://www.instagram.com/share/_mzB2jAqj' },
  { slug: 'touch-the-sky', video: 'video/touch-the-sky.mp4', n: 'V-005', title: 'TOUCH THE SKY', cover: 'img/cover-touch-the-sky.jpg', url: 'https://www.instagram.com/share/_p_K4ObS-', tag: 'SCHOOL ANNUAL DAY · PERSONAL' },
];

// set: 'bw' (black & white), 'color', or 'jaipur'
const photos = [
  { src: 'img/photo-1.jpg', set: 'bw', alt: 'A wooden ladder lit against black' },
  { src: 'img/photo-2.jpg', set: 'bw', alt: 'Black and white portrait of a vegetable vendor looking over his shoulder' },
  { src: 'img/photo-3.jpg', set: 'bw', alt: 'A narrow shuttered alley with a strip of light' },
  { src: 'img/photo-6.jpg', set: 'bw', alt: 'Black and white portrait with half the face in shadow beside a lattice window' },
  { src: 'img/photo-4.jpg', set: 'color', alt: 'Flames and sparks rising from a metal fire bowl' },
  { src: 'img/photo-5.jpg', set: 'color', alt: 'A street sweeper in a green shirt sweeping fallen leaves' },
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

// Music for the player. Upload mp3 files to the audio/ folder, then add one line per track:
// { title: 'Track name', src: 'audio/track-1.mp3' },
const TRACKS = [];

const sets = [
  ['bw', 'Black & White'],
  ['color', 'Colour'],
  ['jaipur', 'Jaipur']
];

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

/* ===== HORIZONTAL VHS RACK (ALL TAPES START CLOSED) ===== */
const SHELVES = {};
function shelfHTML(id) {
  const S = SHELVES[id], it = S.items, k = S.i;
  const rows = it.map((x, j) => j === k
    ? `<div class="hcase">
        <div class="hcase-band">
          <span>VHS // ${x.n} — TAPE LOADED</span>
          <button class="hcase-close mono" data-shelf="${id}" data-i="-1" aria-label="Close ${esc(x.t)}">CLOSE TAPE ✕</button>
        </div>
        <div class="hcase-body">
          <a class="hcase-art" href="${x.href}">
            <img src="${x.img}" alt="Cover: ${esc(x.t)}">
          </a>
          <div class="hcase-info">
            <div>
              <span class="mono" style="color:var(--sea)">${x.n}</span>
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
    <p class="shelf-foot mono">${k >= 0 ? `TAPE ${pad(k + 1)} / ${pad(it.length)} LOADED` : `${pad(it.length)} TAPES ON RACK — CLICK ANY SPINE TO OPEN`}</p>`;
}

/* ===== PAGES ===== */
function home() {
  SHELVES.home = {
    i: -1, // Starts closed so visitor chooses which tape to open
    items: [
      { t: 'VIDEOGRAPHY', n: '01', sub: pad(videos.length) + ' REELS · MOTION ARCHIVE', img: videos[2].cover, href: '#/videography', cta: 'Enter Film Archive →', c: 'a' },
      { t: 'PHOTOGRAPHY', n: '02', sub: pad(photos.length) + ' STILLS · 35MM / DIGITAL', img: photos[0].src, href: '#/photography', cta: 'View Contact Sheet →', c: 'b' },
      { t: 'DESIGN', n: '03', sub: pad(designs.length) + ' POSTERS · EVIDENCE BOARD', img: designs[0].src, href: '#/design', cta: 'Inspect Board →', c: 'c' }
    ]
  };

  return `
    <header class="hero">
      <div class="hero-top mono">
        <span>ARCHIVE // DELHI, IN</span>
        <span>CH-01 · REC ●</span>
      </div>
      <h1 class="sr">ADY — ACID TM®</h1>
      <canvas id="adycv" aria-hidden="true"></canvas>
      <div class="sub">FILMMAKER · PHOTOGRAPHER · DESIGNER</div>
      <div class="hint mono">
        <span>CREATIVITY WITHOUT PERMISSION</span>
        <span>SCROLL ↓</span>
      </div>
    </header>

    <div class="ticker">
      <span>CREATIVITY HAS BEEN CORPORATIZED. TAKE IT BACK.</span>
      <span>EXPRESSION IS NOT A PRODUCT.</span>
    </div>

    <section id="work" class="wrap" style="padding-top:44px">
      ${lab('01 ARCHIVE DECK', 'SELECT A TAPE TO INSPECT')}
      <div id="shelfw-home">${shelfHTML('home')}</div>
    </section>

    <section class="wrap" style="padding-top:16px">
      <div class="manifesto-grid">
        <div>
          <span class="mono glow" style="color:var(--sea)">// 02 MANIFESTO</span>
          <h2 class="manifesto-quote">Creativity has been <em>corporatized.</em> Take it back.</h2>
          <p class="manifesto-copy">I shoot, edit and design my own work—interested in where storytelling meets visual experiments, and making things that don’t ask permission.</p>
          <a class="btn accent" href="#/about">Read Statement →</a>
        </div>
        <a class="rome-card" href="#/about" aria-label="About ADY">
          <img src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be. Ady, filmmaker, photographer, designer, in the making.">
        </a>
      </div>
    </section>

    <section class="wrap" style="padding-top:16px">
      ${lab('03 COLLECTIVE', 'DELHI CREATIVE HUB')}
      <a class="bcdbar" href="#/bcd">
        <b>BCD</b>
        <div class="bcd-mid">
          <span class="mono">BUREAU OF CINEMATIC DESIGN</span>
          <strong>IDEAS FIND PEOPLE. PEOPLE MAKE THINGS.</strong>
        </div>
        <span class="btn">Enter Collective →</span>
      </a>
    </section>`;
}

function vlist() {
  SHELVES.vid = {
    i: -1, // Starts closed so visitor chooses which reel to open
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
    <main>
      ${pageHeader('01 // MOTION ARCHIVE', 'Film &', 'Reels', pad(videos.length) + ' TAPES CATALOGUED', 'DELHI / INDIA')}
      <div class="wrap">
        ${lab('TAPE RACK', 'CLICK A SPINE TO OPEN')}
        <div id="shelfw-vid">${shelfHTML('vid')}</div>

        <div style="margin-top:72px">
          ${lab('FULL INDEX', 'CENTERED CATALOGUE')}
          <div class="vgrid">${cards}</div>
        </div>
      </div>
    </main>`;
}

function vdetail(v) {
  const posterImg = `<img src="${v.cover}" alt="Cover frame from ${esc(v.title)}">`;
  const media = v.video
    ? `<video controls playsinline preload="metadata" poster="${v.cover}" src="${v.video}"></video>`
    : (v.url ? `<a href="${v.url}" target="_blank" rel="noopener">${posterImg}</a>` : posterImg);

  return `
    <main class="wrap">
      <a class="back mono" href="#/videography">← BACK TO FILM ARCHIVE</a>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
        <span class="mono" style="color:var(--sea)">${v.n}</span>
        ${tagOf(v)}
      </div>
      <h1 class="display-title">${v.title}</h1>

      <div class="theater">${media}</div>

      <div class="vspec">
        <span class="mono cap">${v.n} · ${CREDIT}</span>
        ${v.url
          ? `<a class="btn" href="${v.url}" target="_blank" rel="noopener">Watch on Instagram ↗</a>`
          : `<span class="btn off">Release Coming Soon</span>`}
      </div>
    </main>`;
}

let activeSet = 'all';
function renderPhotosGrid(filter) {
  const list = filter === 'all' ? photos : photos.filter(p => p.set === filter);
  if (!list.length) return `<p class="mono cap">NO IMAGES IN THIS SET YET.</p>`;
  return list.map((p, i) => {
    const label = sets.find(s => s[0] === p.set)?.[1] || p.set;
    return `
      <button class="shot" data-lb-set="${filter}" data-lb-idx="${i}" aria-label="View larger: ${esc(p.alt)}">
        <img src="${p.src}" alt="${esc(p.alt)}" loading="${i < 6 ? 'eager' : 'lazy'}">
        <div class="shot-cap mono">
          <span>#${pad(i + 1)} · ${label}</span>
          <span>EXPAND ↗</span>
        </div>
      </button>`;
  }).join('');
}

function plist() {
  const filters = [['all', 'All Frames', photos.length], ...sets.map(([k, t]) => [k, t, photos.filter(p => p.set === k).length])];
  return `
    <main>
      ${pageHeader('02 // STILL ARCHIVE', 'Photo', 'Stills', pad(photos.length) + ' UNALTERED FRAMES', 'CLICK ANY FRAME FOR FULLSCREEN')}
      <div class="wrap">
        <div class="filter-bar" role="tablist" aria-label="Photo series">
          ${filters.map(([k, t, count]) => `
            <button class="fbtn mono ${activeSet === k ? 'on' : ''}" data-filter="${k}">
              ${t} (${pad(count)})
            </button>`).join('')}
        </div>
        <div class="contact-sheet" id="photo-grid">
          ${renderPhotosGrid(activeSet)}
        </div>
      </div>
    </main>`;
}

function dlist() {
  return `
    <main>
      ${pageHeader('03 // CASE FILE: GRAPHICS', 'Evidence', 'Board', pad(designs.length) + ' PINNED EXHIBITS', 'CLICK ANY EXHIBIT TO INSPECT FULLSIZE')}
      <div class="wrap">
        <div class="detective-board" id="detective-board">
          <div class="board-top mono">
            <span>CASE // ACID-TM-DESIGN-01</span>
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
                <img src="${d.src}" alt="${esc(d.alt)}" loading="lazy">
                <div class="ev-foot mono">
                  <span>${esc(d.alt.replace(/^Poster:\s*/i, ''))}</span>
                  <span>↗</span>
                </div>
              </button>`).join('')}
          </div>
        </div>
      </div>
    </main>`;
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

  // Investigation links connecting exhibits across the board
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
    const my = (p1.y + p2.y) / 2 + 24; // slight realistic string sag
    return `<path d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}"
      fill="none" stroke="${color}" stroke-width="1.6" stroke-opacity="0.72" ${dash ? `stroke-dasharray="${dash}"` : ''} />`;
  }).join('');
}

function about() {
  return `
    <main>
      ${pageHeader('04 // DOSSIER', 'About', 'ADY', 'FILMMAKER · PHOTOGRAPHER · DESIGNER', 'DELHI, INDIA')}
      <div class="wrap">
        <div class="about-grid">
          <div class="about-body">
            <p>I make films, photographs and designs. I shoot, edit and design my own work, and I’m still working out what it all adds up to.</p>
            <p>I’m interested in where storytelling meets visual experiments, and in making things that don’t have to ask permission.</p>
            <p>Creativity should stay personal and experimental, not shaped by formulas or expectations.</p>
          </div>
          <button class="about-poster" data-lb-single="img/rome.jpg" data-lb-cap="Rome wasn’t built in a day, neither will I be — ADY" aria-label="View larger: Rome poster">
            <img src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be. Ady, filmmaker, photographer, designer, in the making.">
          </button>
        </div>
      </div>

      <div class="manifesto-band">
        <div class="wrap">
          <p>Creativity has been corporatized. Take it back.</p>
          <span class="mono" style="display:block;margin-top:16px">EXPRESSION IS NOT A PRODUCT.</span>
        </div>
      </div>

      <section class="wrap" style="padding-top:16px">
        ${lab('PIXEL STUDIES', 'DITHERED EXPERIMENTS')}
        <div class="dual">
          <button class="study-card" data-lb-single="img/pixel-a.png" data-lb-cap="STUDY 01 · THE LADDER" aria-label="View larger: dithered ladder, pixel study 01">
            <img src="img/pixel-a.png" alt="Pixel study 01: the ladder photograph dithered into turquoise pixels on dark blue" loading="lazy">
            <span class="mono" style="color:var(--sea)">STUDY 01 · THE LADDER</span>
          </button>
          <button class="study-card" data-lb-single="img/pixel-alley.png" data-lb-cap="STUDY 02 · THE ALLEY" aria-label="View larger: dithered alley, pixel study 02">
            <img src="img/pixel-alley.png" alt="Pixel study 02: the alley photograph dithered into turquoise pixels on dark blue" loading="lazy">
            <span class="mono" style="color:var(--sea)">STUDY 02 · THE ALLEY</span>
          </button>
        </div>
      </section>

      <section class="wrap" style="padding-top:16px">
        ${lab('RECOGNITION', 'SELECTED WINS')}
        <div class="ach">
          <b>DRISHYAM</b>
          <div>Photography competition, JCC College — Winner. <a href="#/photography">Winning photograph: Teekhi Sabzi ↗</a></div>
        </div>
        <div class="ach">
          <b>WTF STOP</b>
          <div>Reel-making competition by Invictus, Sri Guru Gobind Singh College (online) — Winner. <a href="#/videography/creativity">Winning reel: Creativity ↗</a></div>
        </div>
      </section>
    </main>`;
}

function bcd() {
  return `
    <main>
      ${pageHeader('05 // COLLECTIVE', 'Bureau of', 'Cinematic Design', 'IDEAS FIND PEOPLE. PEOPLE MAKE THINGS.', 'DELHI · ~20 CREATIVES')}
      <div class="wrap">
        <div class="bcd-head">
          <img src="img/bcd-logo.jpg" alt="BCD logo">
          <p style="font-size:19px;max-width:62ch">A Delhi-based creative collective of about 20 people: filmmakers, photographers, designers and editors. BCD connects creative people, shares project ideas and pitches, helps people find collaborators and runs creative competitions.</p>
        </div>

        <section style="padding-bottom:24px">
          ${lab('MANIFESTO POSTERS', 'BCD PRINT SERIES')}
          <div class="strip">
            ${bcdPosters.map(p => `
              <button data-lb-single="${p[0]}" data-lb-cap="${esc(p[1])}" aria-label="View larger: ${esc(p[1])}">
                <img src="${p[0]}" alt="${esc(p[1])}" loading="lazy">
              </button>`).join('')}
          </div>
        </section>

        <section style="padding-top:24px">
          ${lab('COMMUNITY ACTIVITIES', 'COMPETITIONS & COLLABS')}
          ${competitions.map((c, i) => `
            <h2 class="mono" style="color:var(--sea);margin-bottom:12px">${pad(i + 1)} // ${c.title}</h2>
            <div class="ent">
              ${[c.poster, ...c.entries].map(s => `
                <button data-lb-single="${s}" data-lb-cap="${esc(c.title)}" aria-label="View larger: ${esc(c.title)}">
                  <img src="${s}" alt="${esc(c.title)}" loading="lazy">
                </button>`).join('')}
            </div>`).join('')}

          <h2 class="mono" style="color:var(--sea);margin-bottom:10px">03 // DOUBLE EXPOSURE COLLABORATION</h2>
          <p class="cap" style="max-width:62ch">After a group discussion, two members collaborated on a double-exposure photograph, published on BCD’s Instagram.</p>
          <button class="collab-box" data-lb-single="img/double-exposure.jpg" data-lb-cap="BCD Double Exposure Collaboration" aria-label="View larger: Double-exposure photograph">
            <img src="img/double-exposure.jpg" alt="Double-exposure photograph: a silhouette watching fireworks over a city skyline" loading="lazy">
          </button>
        </section>
      </div>
    </main>`;
}

function contact() {
  return `
    <main>
      ${pageHeader('06 // TRANSMISSION', 'Get In', 'Touch', 'DIRECT CHANNELS', 'DELHI, INDIA')}
      <div class="wrap">
        <div class="contact-table">
          <div class="crow">
            <span class="mono" style="color:var(--sea)">INSTAGRAM</span>
            <a href="${IG}" target="_blank" rel="noopener">@adywasonaroll ↗</a>
            <span class="mono cap">ACTIVE</span>
          </div>
          <div class="crow">
            <span class="mono" style="color:var(--sea)">EMAIL</span>
            ${EMAIL
              ? `<a href="mailto:${EMAIL}">${EMAIL}</a><button class="btn" id="copy-email" data-email="${esc(EMAIL)}">Copy</button>`
              : `<span class="mono cap">[TO BE ADDED IN APP.JS]</span><span></span>`}
          </div>
          <div class="crow">
            <span class="mono" style="color:var(--sea)">COLLECTIVE</span>
            <a href="#/bcd">Bureau of Cinematic Design →</a>
            <span class="mono cap">DELHI</span>
          </div>
        </div>
      </div>
    </main>`;
}

const footer = () => `
  <footer class="mono">
    <div class="foot-in">
      <span style="color:var(--sea)">© ACID TM® — STILL IN THE MAKING.</span>
      <span class="cap">CREATIVITY WITHOUT PERMISSION.</span>
    </div>
  </footer>`;

/* ===== ADY HERO CANVAS (HIGH-CONTRAST BLACK + CYAN & ORANGE EDGE HIGHLIGHTS) ===== */
let heroStop = null;
function heroStart() {
  if (heroStop) { heroStop(); heroStop = null; }
  const cv = document.getElementById('adycv');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const sub = document.querySelector('.sub');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, d, fs, bx, by, bw, bh, raf = 0, dead = false, t0 = performance.now(), tDraw = 0, tJit = 0, burst = 0, tBurst = t0 + 2400;
  let J = { ax: 0, ay: 0, bx: 0, by: 0, lx: 0, ly: 0 };
  const F = s => s + 'px "Archivo Black"';
  const rnd = a => (Math.random() * 2 - 1) * a;

  function size() {
    d = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * d;
    cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.font = F(100);
    fs = 100 * W / ctx.measureText('ADY').width * 0.92;
    ctx.font = F(fs);
    const m = ctx.measureText('ADY');
    bw = m.width;
    bh = m.actualBoundingBoxAscent;
    bx = (W - bw) / 2;
    by = H / 2 + bh / 2 - 10;
    if (sub) sub.style.top = (by + Math.max(18, fs * 0.07)) + 'px';
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(2.5, fs * 0.008);

    // Cyan & Orange electric edge outlines
    ctx.strokeStyle = '#64DBE8';
    ctx.strokeText('ADY', bx + J.ax - 2, by + J.ay);
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = '#FF6D04';
    ctx.strokeText('ADY', bx + J.bx + 2, by + J.by);
    ctx.globalAlpha = 1;

    // Chromatic RGB split behind solid black core
    const dx = burst ? 9 + Math.random() * 10 : 4;
    ctx.fillStyle = '#FF6D04';
    ctx.fillText('ADY', bx - dx, by);
    ctx.fillStyle = '#64DBE8';
    ctx.fillText('ADY', bx + dx, by);

    // Pure deep black core so only the cyan & orange edge highlights pop
    ctx.fillStyle = '#02070B';
    ctx.fillText('ADY', bx + J.lx, by + J.ly);

    if (burst) {
      for (let k = 0; k < 5; k++) {
        const sy = by - bh + Math.random() * bh, sh = 4 + Math.random() * 24;
        ctx.drawImage(cv, 0, sy * d, cv.width, sh * d, rnd(60), sy, W, sh);
      }
    }
  }

  function tick(now) {
    if (dead) return;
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
    draw(now);
  }

  const onResize = () => { size(); draw(performance.now()); };
  window.addEventListener('resize', onResize);
  heroStop = () => { dead = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  (document.fonts ? document.fonts.load(F(100), 'ADY') : Promise.resolve()).then(() => {
    if (dead) return;
    size();
    draw(performance.now());
    if (!still) raf = requestAnimationFrame(tick);
  });
}

/* ===== LIGHTBOX (PURE FULL-RESOLUTION ARTWORK VIEW) ===== */
let lb = null;
function openLB(items, k) {
  closeLB();
  const el = document.createElement('div');
  el.className = 'lb';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = `
    <button class="lbx mono" aria-label="Close">ESC ✕</button>
    <img alt="">
    ${items.length > 1 ? '<button class="lbn p" aria-label="Previous">‹</button><button class="lbn n" aria-label="Next">›</button>' : ''}
    <div class="lb-bar mono">
      <span class="cnt" style="color:var(--sea)"></span>
      <span class="cap lcap"></span>
    </div>`;

  lb = {
    el,
    items,
    k,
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

  document.body.appendChild(el);
  lb.show();
}

function closeLB() {
  if (lb) { lb.el.remove(); lb = null; }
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

function render() {
  closeLB();
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  const v = a === 'videography' && b && videos.find(x => x.slug === b);
  app.innerHTML = (v ? vdetail(v) : (routes[a] || home)()) + footer();
  document.title = (v ? v.title : a ? a.toUpperCase() : 'ADY') + ' — ACID TM®';

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === (a || 'work'));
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
  }

  document.querySelectorAll('video').forEach(el => el.addEventListener('error', () => {
    if (el.dataset.failed) return;
    el.dataset.failed = 1;
    const s = el.getAttribute('src');
    el.insertAdjacentHTML('afterend', `<p class="mono" style="padding:20px;color:var(--orange)">COULD NOT LOAD <a href="${s}" style="text-decoration:underline">${s}</a>. VERIFY THE video/ FOLDER AT REPO ROOT.</p>`);
  }));
}

document.addEventListener('click', e => {
  // Horizontal VHS Rack controls
  const sh = e.target.closest('[data-shelf]');
  if (sh) {
    const S = SHELVES[sh.dataset.shelf];
    S.i = +sh.dataset.i;
    document.getElementById('shelfw-' + sh.dataset.shelf).innerHTML = shelfHTML(sh.dataset.shelf);
    return;
  }

  // Photo category filter
  const fb = e.target.closest('[data-filter]');
  if (fb) {
    activeSet = fb.dataset.filter;
    document.querySelectorAll('.fbtn').forEach(b => b.classList.toggle('on', b.dataset.filter === activeSet));
    const grid = document.getElementById('photo-grid');
    if (grid) grid.innerHTML = renderPhotosGrid(activeSet);
    return;
  }

  // Photo gallery lightbox
  const lbs = e.target.closest('[data-lb-set]');
  if (lbs) {
    const f = lbs.dataset.lbSet;
    const list = f === 'all' ? photos : photos.filter(p => p.set === f);
    openLB(list, +lbs.dataset.lbIdx);
    return;
  }

  // Design evidence board lightbox
  const lbd = e.target.closest('[data-lb-design]');
  if (lbd) {
    openLB(designs, +lbd.dataset.lbDesign);
    return;
  }

  // Single image lightbox
  const single = e.target.closest('[data-lb-single]');
  if (single) {
    openLB([{ src: single.dataset.lbSingle, alt: single.dataset.lbCap || '' }], 0);
    return;
  }

  // Copy email helper
  const cp = e.target.closest('#copy-email');
  if (cp && navigator.clipboard) {
    navigator.clipboard.writeText(cp.dataset.email).then(() => {
      cp.textContent = 'Copied ✓';
      setTimeout(() => { cp.textContent = 'Copy'; }, 2000);
    });
  }
});

document.addEventListener('keydown', e => {
  if (!lb) return;
  if (e.key === 'Escape') closeLB();
  else if (e.key === 'ArrowRight') lb.go(1);
  else if (e.key === 'ArrowLeft') lb.go(-1);
});

window.addEventListener('hashchange', render);
window.addEventListener('resize', drawBoardStrings);
render();

/* ===== MUSIC PLAYER ===== */
(function () {
  const el = document.getElementById('player');
  if (!el) return;
  const au = new Audio();
  au.preload = 'none';
  let ti = 0, ready = false;
  const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';

  el.innerHTML = `
    <button class="pbtn" aria-label="Open music player"><img class="spin" src="logo.svg" alt=""></button>
    <div class="pcard" role="region" aria-label="Music player">
      <div class="ptop">
        <span class="mono">AUDIO DECK</span>
        <button class="px mono" aria-label="Close player">✕</button>
      </div>
      <div class="arch"><img class="spin" src="logo.svg" alt=""></div>
      <div class="pill mono" id="pt">${TRACKS.length ? '' : 'NO TRACKS YET'}</div>
      <div class="bar" id="pb"><i></i></div>
      <div class="times mono"><span id="pc">0:00</span><span id="pd">0:00</span></div>
      <div class="ctl">
        <button id="pp" class="mono" aria-label="Previous track">‹‹</button>
        <button id="pl" class="big mono" aria-label="Play">▶</button>
        <button id="pn" class="mono" aria-label="Next track">››</button>
      </div>
      <div class="tl">${TRACKS.map((t, i) => `<button class="mono" data-t="${i}">${pad(i + 1)} ${esc(t.title)}</button>`).join('')}</div>
    </div>`;

  const $ = s => el.querySelector(s);
  function load(i) {
    ti = (i + TRACKS.length) % TRACKS.length;
    au.src = TRACKS[ti].src;
    ready = true;
    $('#pt').textContent = TRACKS[ti].title;
    el.querySelectorAll('.tl button').forEach((b, j) => b.classList.toggle('on', j === ti));
  }
  function toggle() {
    if (!TRACKS.length) return;
    if (!ready) load(0);
    au.paused ? au.play().catch(() => {}) : au.pause();
  }
  au.onplay = () => { el.classList.add('playing'); $('#pl').textContent = '❚❚'; };
  au.onpause = () => { el.classList.remove('playing'); $('#pl').textContent = '▶'; };
  au.onended = () => { load(ti + 1); au.play().catch(() => {}); };
  au.ontimeupdate = () => {
    $('#pc').textContent = fmt(au.currentTime);
    $('#pd').textContent = fmt(au.duration);
    $('#pb i').style.width = (au.duration ? au.currentTime / au.duration * 100 : 0) + '%';
  };
  $('#pb').onclick = e => { if (au.duration) au.currentTime = au.duration * (e.offsetX / e.currentTarget.clientWidth); };
  $('#pl').onclick = toggle;
  $('#pp').onclick = () => { if (TRACKS.length) { load(ti - 1); au.play().catch(() => {}); } };
  $('#pn').onclick = () => { if (TRACKS.length) { load(ti + 1); au.play().catch(() => {}); } };
  el.querySelectorAll('.tl button').forEach(b => b.onclick = () => { load(+b.dataset.t); au.play().catch(() => {}); });
  $('.pbtn').onclick = () => el.classList.add('open');
  $('.px').onclick = () => el.classList.remove('open');
})();