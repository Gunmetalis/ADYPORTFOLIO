/* ADY — Evergreen + Dark Teal + Yellow Green + Oxblood | Full-Rectangle 4×4 Bayer Dither | No-Scroll Bento Hero | Mobile + Dynamic Polish */

/* ===== DATA ===== */
const IG = 'https://www.instagram.com/adywasonaroll/';
const EMAIL = 'adhvikaggarwalgno@gmail.com';
const HERO_IMAGE = 'img/hero-mugshot.jpg';
const CREDIT = 'CONCEPTUALISED · SHOT · DESIGNED · EDITED BY ADY';

const videos = [
  { slug: 'creativity', video: 'video/creativity.mp4', n: 'V-001', title: 'CREATIVITY', cover: 'img/cover-creativity.jpg', url: 'https://www.instagram.com/share/_vlcsTGZO', tag: 'WTF STOP WINNER' },
  { slug: 'comic-con', video: 'video/comic-con.mp4', n: 'V-002', title: 'COMIC CON', cover: 'img/cover-comic-con.jpg', url: 'https://www.instagram.com/share/BAYbtczjYl' },
  { slug: 'jugni-ji', video: 'video/jugni-ji.mp4', n: 'V-003', title: 'JUGNI JI', cover: 'img/cover-jugni-ji.jpg', url: 'https://www.instagram.com/share/_mzB2jAqj' },
  { slug: 'touch-the-sky', video: 'video/touch-the-sky.mp4', n: 'V-004', title: 'TOUCH THE SKY', cover: 'img/cover-touch-the-sky.jpg', url: 'https://www.instagram.com/share/_p_K4ObS-', tag: 'PERSONAL' },
  { slug: '4-raws', n: 'V-005', title: '4 RAWS', cover: 'img/cover-4-raws.jpg', url: '', tag: 'COMING SOON' },
  { slug: '2026', video: 'video/2026.mp4', n: 'V-006', title: '2026', cover: 'img/cover-2026.jpg', url: IG },
  { slug: '2026-fred', video: 'video/2026-fred.mp4', n: 'V-007', title: '2026 FRED', cover: 'img/cover-2026-fred.jpg', url: IG },
  { slug: 'christmas-26', video: 'video/christmas-26.mp4', n: 'V-008', title: 'CHRISTMAS 26', cover: 'img/cover-christmas-26.jpg', url: IG },
  { slug: 'geeked', video: 'video/geeked.mp4', n: 'V-009', title: 'GEEKED', cover: 'img/cover-geeked.jpg', url: IG },
  { slug: 'mom', video: 'video/mom.mp4', n: 'V-010', title: 'MOM', cover: 'img/cover-mom.jpg', url: IG },
  { slug: 'the-day-before-dipawali', video: 'video/the-day-before-dipawali.mp4', n: 'V-011', title: 'THE DAY BEFORE DIPAWALI', cover: 'img/cover-the-day-before-dipawali.jpg', url: IG },
  { slug: 'timeline', video: 'video/timeline.mp4', n: 'V-012', title: 'TIMELINE', cover: 'img/cover-timeline.jpg', url: IG },
];

// set: 'bw' (black & white), 'color', or 'jaipur'
const photos = [
  { src: 'img/photo-1.jpg', set: 'bw', alt: 'DARK CLIMB' },
  { src: 'img/photo-2.jpg', set: 'bw', alt: 'TEEKHI SABZI' },
  { src: 'img/photo-3.jpg', set: 'bw', alt: 'JAIPUR ALLEYWAYS' },
  { src: 'img/photo-6.jpg', set: 'bw', alt: 'NEVER KNOW ALL THE PERSPECTIVES' },
  { src: 'img/photo-9.jpg', set: 'bw', alt: 'SURVIVAL OF THE FITTEST' },
  { src: 'img/photo-17.jpg', set: 'bw', alt: 'A WAY UP A WAY DOWN' },
  { src: 'img/photo-32.jpg', set: 'bw', alt: 'POTTERY IS A DEAD ART' },
  { src: 'img/photo-34.jpg', set: 'bw', alt: 'CONTRAST IS HIGH SO ARE THE FEELINGS' },
  { src: 'img/photo-39.jpg', set: 'bw', alt: 'MOONED UP' },
  { src: 'img/photo-41.jpg', set: 'bw', alt: '' },
  { src: 'img/photo-45.jpg', set: 'bw', alt: '' },
  { src: 'img/photo-46.jpg', set: 'bw', alt: '' },
  { src: 'img/photo-4.jpg', set: 'color', alt: 'HAVAN OR HAVEN' },
  { src: 'img/photo-5.jpg', set: 'color', alt: 'THE MORNING SWEEP' },
  { src: 'img/photo-7.jpg', set: 'color', alt: '' },
  { src: 'img/photo-8.jpg', set: 'color', alt: '' },
  { src: 'img/photo-10.jpg', set: 'color', alt: 'SUNCUT' },
  { src: 'img/photo-11.jpg', set: 'color', alt: '' },
  { src: 'img/photo-12.jpg', set: 'color', alt: 'MORNING RUN' },
  { src: 'img/photo-13.jpg', set: 'color', alt: '' },
  { src: 'img/photo-14.jpg', set: 'color', alt: '' },
  { src: 'img/photo-15.jpg', set: 'color', alt: '' },
  { src: 'img/photo-16.jpg', set: 'color', alt: 'ONCE RODE' },
  { src: 'img/photo-18.jpg', set: 'color', alt: '' },
  { src: 'img/photo-19.jpg', set: 'color', alt: 'GODS COMING' },
  { src: 'img/photo-20.jpg', set: 'color', alt: '' },
  { src: 'img/photo-21.jpg', set: 'color', alt: '' },
  { src: 'img/photo-22.jpg', set: 'color', alt: 'CHILLY WINTER MORNING' },
  { src: 'img/photo-23.jpg', set: 'color', alt: 'METRO MORNING' },
  { src: 'img/photo-24.jpg', set: 'color', alt: 'THE MAN OF THE HOUR' },
  { src: 'img/photo-25.jpg', set: 'color', alt: 'HAVAN' },
  { src: 'img/photo-26.jpg', set: 'color', alt: 'HEADING SMWHERE' },
  { src: 'img/photo-27.jpg', set: 'color', alt: 'DARK EVENING' },
  { src: 'img/photo-28.jpg', set: 'color', alt: '' },
  { src: 'img/photo-29.jpg', set: 'color', alt: 'HE WHO HUNTS' },
  { src: 'img/photo-30.jpg', set: 'color', alt: 'DUSK FLIGHT' },
  { src: 'img/photo-31.jpg', set: 'color', alt: 'SUNKISSED DRIVER' },
  { src: 'img/photo-33.jpg', set: 'color', alt: 'MORNINGED' },
  { src: 'img/photo-35.jpg', set: 'color', alt: '' },
  { src: 'img/photo-36.jpg', set: 'color', alt: '' },
  { src: 'img/photo-37.jpg', set: 'color', alt: 'CATCH THAT TRAIN' },
  { src: 'img/photo-38.jpg', set: 'color', alt: 'ONE MORE SEAT BEFORE HELL' },
  { src: 'img/photo-40.jpg', set: 'color', alt: '' },
  { src: 'img/photo-42.jpg', set: 'color', alt: '' },
  { src: 'img/photo-43.jpg', set: 'color', alt: '' },
  { src: 'img/photo-44.jpg', set: 'color', alt: '' },
  { src: 'img/jaipur-1.jpg', set: 'jaipur', alt: 'RED' },
  { src: 'img/jaipur-2.jpg', set: 'jaipur', alt: 'LIGHT THAT BREAKS THE STRUCTURE' },
  { src: 'img/jaipur-3.jpg', set: 'jaipur', alt: 'DOORS ON DOORS' },
  { src: 'img/jaipur-4.jpg', set: 'jaipur', alt: 'JAIPUR ARCHITECTURE' },
  { src: 'img/jaipur-5.jpg', set: 'bw', alt: 'JAIPUR ARCHITECTURE' },
  { src: 'img/jaipur-6.jpg', set: 'jaipur', alt: 'WALK ANOTHER MANS JAIPUR' },
  { src: 'img/jaipur-7.jpg', set: 'jaipur', alt: 'SOUVENIR' },
  { src: 'img/jaipur-8.jpg', set: 'jaipur', alt: 'MARKET' },
  { src: 'img/jaipur-9.jpg', set: 'jaipur', alt: 'DEMAND AND SUPPLY' },
  { src: 'img/jaipur-10.jpg', set: 'jaipur', alt: 'WALKS OF MARKET' },
  { src: 'img/jaipur-11.jpg', set: 'jaipur', alt: 'COLD STALL' },
  { src: 'img/jaipur-12.jpg', set: 'jaipur', alt: 'CROWD CONTROL' },
  { src: 'img/jaipur-13.jpg', set: 'jaipur', alt: 'REDKISSED' },
  { src: 'img/jaipur-14.jpg', set: 'jaipur', alt: 'TOO CROPPED' },
];

const designs = [
  { src: 'img/design-1.jpg', alt: 'Poster: Creativity. Corporatized.' },
  { src: 'img/design-2.jpg', alt: 'Poster: Everyones wrong in their own way' },
  { src: 'img/design-3.jpg', alt: 'Poster: everything is art and everyone is an artist' },
  { src: 'img/design-4.jpg', alt: 'Poster: generic retro BlackBerry design' },
  { src: 'img/design-5.jpg', alt: 'Poster: generic retro Nokia design' },
  { src: 'img/design-6.jpg', alt: 'Poster: I was created to create' },
  { src: 'img/design-7.jpg', alt: 'Poster: The less you care, the more you live' },
  { src: 'img/design-8.jpg', alt: 'Poster: The more you create, the more you live' },
  { src: 'img/design-9.jpg', alt: 'Poster: North Pole da cheeta' },
];

// Déjà Vu: short film by a friend (posters designed + colour grading by ADY)
const dejaVu = [
  { src: 'img/deja-vu-bani.jpg', alt: 'Déjà Vu poster: a short film by Shaurya Arora, starring Bani Bhatia as Rhea, coming 22/01/27' },
  { src: 'img/deja-vu-coming-soon.jpg', alt: 'Déjà Vu poster: a short film directed by Shaurya Arora, coming soon' },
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

const PHOTO_COVERS = {
  all: 'img/photo-23.jpg',
  bw: 'img/photo-2.jpg',
  color: 'img/photo-23.jpg',
  jaipur: 'img/jaipur-1.jpg'
};

const CHANNELS = {
  '': 'CH-01',
  videography: 'CH-02',
  photography: 'CH-03',
  design: 'CH-04',
  about: 'CH-05',
  bcd: 'CH-06',
  contact: 'CH-07'
};

/* ===== HELPERS ===== */
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');
const tagOf = v => v.tag ? `<span class="tag ${v.tag.includes('WINNER') ? 'hot' : ''}">${esc(v.tag)}</span>` : '';
const idxOfSrc = src => Math.max(0, photos.findIndex(p => p.src === src));
const photoCap = p => p.alt || SET_LABELS[p.set] || p.set;
const photoA11y = (p, idx) => p.alt || `${SET_LABELS[p.set] || p.set} photograph ${pad(idx + 1)}`;

function formatIstStamp() {
  const hhmm = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(new Date()).replace(':', '');
  return `Delhi NCR · ${hhmm} IST`;
}

const lab = (left, right = '') => `
  <div class="lab mono reveal">
    <span>${left}<i class="cursor">_</i></span>
    ${right ? `<span class="muted">${right}</span>` : ''}
  </div>`;

const pageHeader = (kicker, title, softWord = '', metaLeft = '', metaRight = '', extraClass = '', centered = false) => `
  <header class="page-head ${centered ? 'page-head-center' : ''}">
    <div class="wrap reveal">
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

function copyTextFallback(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;left:-9999px;';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove();
  return ok;
}

const BRAND_FALLBACK_SVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" stroke-width="2"/>
  <path d="M7 16L12 6L17 16M9 13H15" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>
</svg>`;

/* ===== FX PERSISTENCE ===== */
const fxModes = ['full', 'subtle', 'off'];
let fxIdx = 0;
try {
  const savedFx = localStorage.getItem('ady-fx');
  const found = fxModes.indexOf(savedFx);
  if (found >= 0) fxIdx = found;
} catch { /* ignore storage errors */ }

function applyFx() {
  const m = fxModes[fxIdx];
  document.documentElement.dataset.fx = m;
  const btn = document.getElementById('fx-toggle');
  if (btn) {
    btn.textContent = `FX: ${m.toUpperCase()}`;
    btn.setAttribute('aria-label', `Toggle CRT overlay intensity (currently ${m})`);
  }
}

/* ===== LIVE IST CLOCK (Hero + Contact) ===== */
let clockStop = null;
function startIstClock() {
  if (clockStop) { clockStop(); clockStop = null; }
  const targets = [document.getElementById('ist-clock'), document.getElementById('contact-clock')].filter(Boolean);
  if (!targets.length) return;
  const tick = () => {
    const stamp = formatIstStamp();
    targets.forEach(el => { el.textContent = stamp; });
  };
  tick();
  const id = setInterval(tick, 15000);
  clockStop = () => clearInterval(id);
}

/* ===== SITE-WIDE SCROLL REVEAL ===== */
let revealObs = null;
function initReveal() {
  if (revealObs) { revealObs.disconnect(); revealObs = null; }
  const els = [...document.querySelectorAll('.reveal, .reveal-pin')];
  if (!els.length) return;

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in'));
    return;
  }

  let initialIdx = 0;
  revealObs = new IntersectionObserver(entries => {
    let batchIdx = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.setProperty('--rd', `${Math.min(batchIdx * 45, 220)}ms`);
      batchIdx++;
      el.classList.add('in');
      revealObs.unobserve(el);
    });
  }, { rootMargin: '0px 0px -24px 0px', threshold: 0.04 });

  els.forEach(el => {
    if (el.classList.contains('in')) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.style.setProperty('--rd', `${Math.min(initialIdx * 50, 260)}ms`);
      initialIdx++;
      requestAnimationFrame(() => el.classList.add('in'));
    } else {
      revealObs.observe(el);
    }
  });
}

/* ===== POINTER-TRACKING SPOTLIGHT (desktop fine pointer only) ===== */
if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let spotRaf = 0;
  let lastCard = null;
  document.addEventListener('pointermove', e => {
    const card = e.target.closest('.dyn-card');
    if (lastCard && lastCard !== card) {
      lastCard.style.setProperty('--mx', '-999px');
      lastCard.style.setProperty('--my', '-999px');
    }
    lastCard = card;
    if (!card) return;
    const cx = e.clientX;
    const cy = e.clientY;
    cancelAnimationFrame(spotRaf);
    spotRaf = requestAnimationFrame(() => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(cx - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(cy - r.top).toFixed(1)}px`);
    });
  }, { passive: true });
}

/* ===== HOME — NO-SCROLL BENTO HERO + FULL-RECTANGLE BAYER-DITHERED ADY ===== */
function home() {
  return `
  <section class="hero-split" id="hero-split" aria-label="ADY portfolio hero and navigation">
    <!-- LEFT: Evergreen + Full-Rectangle Bayer-Dithered ADY + Clean Bio (no buttons) -->
    <div class="hero-left">
      <div class="hero-left-top mono">
        <span class="hero-ist-pill" id="ist-clock">${formatIstStamp()}</span>
        <span class="hero-live-pill">LIVE // AV-01</span>
      </div>

      <div class="ady-canvas-wrap" id="ady-canvas-wrap">
        <canvas id="ady-dither-cv" aria-hidden="true"></canvas>
        <h1 class="sr">ADY</h1>
        <span class="ady-micro m-film" aria-hidden="true">FILM</span>
        <span class="ady-micro m-stills" aria-hidden="true">VIDEO · STILLS · DESIGN</span>
        <span class="ady-micro m-delhi" aria-hidden="true">NEW DELHI</span>
      </div>

      <div class="hero-bio-block">
        <div class="hero-bio-copy">
          <div class="hero-motto">“Ideas shouldn’t be trapped in our heads.”</div>
          <p>Filmmaker, photographer &amp; designer in Delhi — turning everyday experiences into frames.</p>
        </div>
      </div>
    </div>

    <!-- RIGHT: Bento Grid (Dossier + Portrait + 2×3 Navigation Dock) -->
    <div class="hero-right">
      <div class="hero-dossier-row">
        <div class="dossier-card glint-box gd-1 dyn-card">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div>
            <span class="mono c-accent" style="font-size:10px;">// Dossier</span>
            <h2 class="dossier-title" style="margin-top:4px;">Still in the making.</h2>
          </div>
          <div class="dossier-wins mono">
            <span><strong>DRISHYAM</strong> · Winner</span>
            <span><strong>WTF STOP</strong> · Winner</span>
            <span style="margin-top:2px;">Shot · cut · designed by ADY</span>
          </div>
        </div>

        <div class="hero-mug-wrap glint-box gd-0 dyn-card">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="hero-mug-inner">
            <img src="${HERO_IMAGE}" alt="ADY portrait">
            <div class="hero-mug-rim" aria-hidden="true"></div>
          </div>
        </div>
      </div>

      <nav class="bento-dock" aria-label="Portfolio sections">
        <a class="btile glint-box gd-2 dyn-card duotone-wrap" href="#/videography">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="btile-thumb"><img class="duotone-img" src="${videos[0].cover}" alt=""></div>
          <div class="btile-scrim" aria-hidden="true"></div>
          <div class="btile-top mono"><span class="btile-num">01</span><span class="btile-arrow">↗</span></div>
          <div class="btile-bottom">
            <span class="btile-title">Videography</span>
            <span class="btile-sub mono">Selected reels</span>
          </div>
        </a>

        <a class="btile glint-box gd-3 dyn-card duotone-wrap" href="#/photography">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="btile-thumb"><img class="duotone-img" src="${photos[0].src}" alt=""></div>
          <div class="btile-scrim" aria-hidden="true"></div>
          <div class="btile-top mono"><span class="btile-num">02</span><span class="btile-arrow">↗</span></div>
          <div class="btile-bottom">
            <span class="btile-title">Photography</span>
            <span class="btile-sub mono">B&amp;W · Colour · Jaipur</span>
          </div>
        </a>

        <a class="btile glint-box gd-4 dyn-card duotone-wrap" href="#/design">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="btile-thumb"><img class="duotone-img" src="${designs[0].src}" alt=""></div>
          <div class="btile-scrim" aria-hidden="true"></div>
          <div class="btile-top mono"><span class="btile-num">03</span><span class="btile-arrow">↗</span></div>
          <div class="btile-bottom">
            <span class="btile-title">Design</span>
            <span class="btile-sub mono">Posters &amp; prints</span>
          </div>
        </a>

        <a class="btile glint-box gd-5 dyn-card" href="#/bcd">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="btile-top mono"><span class="btile-num">04</span><span class="btile-arrow">↗</span></div>
          <div class="btile-bottom">
            <span class="btile-title bcd-kubo">BCD</span>
            <span class="btile-sub mono">Creative collective</span>
          </div>
        </a>

        <a class="btile glint-box gd-6 dyn-card duotone-wrap" href="#/about">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="btile-thumb"><img class="duotone-img" src="img/rome.jpg" alt=""></div>
          <div class="btile-scrim" aria-hidden="true"></div>
          <div class="btile-top mono"><span class="btile-num">05</span><span class="btile-arrow">↗</span></div>
          <div class="btile-bottom">
            <span class="btile-title">About</span>
            <span class="btile-sub mono">Motto &amp; wins</span>
          </div>
        </a>

        <a class="btile contact-tile glint-box gd-1 dyn-card" href="#/contact">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="btile-top mono"><span class="btile-num">06</span><span class="btile-arrow">↗</span></div>
          <div class="btile-bottom">
            <span class="btile-title">Contact</span>
            <span class="btile-sub mono">@adywasonaroll</span>
          </div>
        </a>
      </nav>
    </div>
  </section>`;
}

/* ===== FULL-RECTANGLE 4×4 BAYER ORDERED DITHER + YELLOW GREEN GLINT FOR "ADY" ===== */
let ditherStop = null;

function startAdyDither() {
  if (ditherStop) { ditherStop(); ditherStop = null; }
  const cv = document.getElementById('ady-dither-cv');
  const wrap = document.getElementById('ady-canvas-wrap');
  if (!cv || !wrap) return;

  const ctx = cv.getContext('2d');
  const maskCanvas = document.createElement('canvas');
  const mctx = maskCanvas.getContext('2d', { willReadFrequently: true });
  const glowCanvas = document.createElement('canvas');
  const gctx = glowCanvas.getContext('2d', { willReadFrequently: true });

  const BAYER4 = [
    [ 0,  8,  2, 10],
    [12,  4, 14,  6],
    [ 3, 11,  1,  9],
    [15,  7, 13,  5]
  ].map(row => row.map(v => v / 16 - 0.5));

  const PAL_DARK = [
    '#073536',
    '#0E4749',
    '#3E7027',
    '#95C623',
    '#C9E86B'
  ];

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, cols = 0, rows = 0, pitch = 5, dot = 4;
  let insideField = null;
  let glowField = null;
  let raf = 0, dead = false, paused = false, elapsed = 0, lastTs = 0;
  let ptrX = 0.5, ptrY = 0.5, ptrActive = 0;

  function buildField() {
    W = Math.max(120, Math.floor(wrap.clientWidth));
    H = Math.max(120, Math.floor(wrap.clientHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    pitch = W >= 900 ? 6 : 5;
    dot = pitch - 1;
    cols = Math.ceil(W / pitch);
    rows = Math.ceil(H / pitch);

    maskCanvas.width = cols;
    maskCanvas.height = rows;
    glowCanvas.width = cols;
    glowCanvas.height = rows;

    const fontSize = Math.min(rows * 0.78, cols * 0.44);
    const fontStr = `700 ${fontSize}px 'Space Grotesk', 'Barlow Condensed', sans-serif`;

    mctx.clearRect(0, 0, cols, rows);
    mctx.font = fontStr;
    mctx.textAlign = 'center';
    mctx.textBaseline = 'middle';
    mctx.fillStyle = '#FFFFFF';
    mctx.fillText('ADY', cols / 2, rows / 2 + fontSize * 0.03);

    gctx.clearRect(0, 0, cols, rows);
    gctx.filter = 'blur(8px)';
    gctx.font = fontStr;
    gctx.textAlign = 'center';
    gctx.textBaseline = 'middle';
    gctx.fillStyle = '#FFFFFF';
    gctx.fillText('ADY', cols / 2, rows / 2 + fontSize * 0.03);
    gctx.filter = 'none';

    const mData = mctx.getImageData(0, 0, cols, rows).data;
    const gData = gctx.getImageData(0, 0, cols, rows).data;
    insideField = new Float32Array(cols * rows);
    glowField = new Float32Array(cols * rows);
    for (let i = 0; i < cols * rows; i++) {
      insideField[i] = mData[i * 4 + 3] / 255;
      glowField[i] = gData[i * 4 + 3] / 255;
    }
  }

  function renderFrame(ts) {
    raf = 0;
    if (dead || paused || !insideField) return;
    if (lastTs) elapsed += Math.min((ts - lastTs) * 0.001, 0.1);
    lastTs = ts;
    const t = reduced ? 0.42 : elapsed;
    ctx.clearRect(0, 0, W, H);

    const sweepCycle = (t * 0.30) % 1.9;
    const glintCenter = -0.38 + sweepCycle;
    const wavePhase = t * 0.85;
    const buckets = [[], [], [], [], []];

    for (let y = 0; y < rows; y++) {
      const ny = y / rows;
      const bRow = BAYER4[y & 3];
      const rowOffset = y * cols;
      for (let x = 0; x < cols; x++) {
        const idx = rowOffset + x;
        const ins = insideField[idx];
        const glw = glowField[idx];
        const nx = x / cols;

        const diag = nx * 0.78 + ny * 0.34;
        const dist = diag - glintCenter;
        const glint = Math.exp(-(dist * dist) / 0.012);

        let ptrBoost = 0;
        if (ptrActive > 0.01) {
          const dx = nx - ptrX;
          const dy = ny - ptrY;
          ptrBoost = ptrActive * 0.44 * Math.exp(-(dx * dx + dy * dy) / 0.038);
        }

        const bgWave = 0.5 + 0.5 * Math.sin(nx * 5.2 + ny * 3.1 - wavePhase);
        const diagGlow = Math.exp(-((nx + ny - 1.0) * (nx + ny - 1.0)) / 0.65) * 0.12;
        const bgLum = 0.24 + 0.16 * bgWave + diagGlow + glint * 0.20 + ptrBoost * 0.42 + glw * 0.14 * (1 - ins);

        let dithered;
        if (ins > 0.12) {
          const wave = 0.5 + 0.5 * Math.sin(nx * 4.4 - ny * 2.1 + wavePhase);
          const fgLum = 0.80 + 0.18 * wave + 0.48 * glint + ptrBoost * 0.52;
          dithered = Math.max(bgLum, ins * fgLum + (1 - ins) * bgLum) + bRow[x & 3] * 0.30;
        } else {
          dithered = bgLum + bRow[x & 3] * 0.46;
        }

        if (dithered < 0.16) continue;

        let band = 0;
        if (dithered >= 1.12 || (ins > 0.5 && glint > 0.58 && dithered >= 0.92)) band = 4;
        else if (dithered >= 0.72) band = 3;
        else if (dithered >= 0.52) band = 2;
        else if (dithered >= 0.32) band = 1;

        buckets[band].push(x, y);
      }
    }

    for (let b = 0; b < 5; b++) {
      const list = buckets[b];
      if (!list.length) continue;
      ctx.fillStyle = PAL_DARK[b];
      for (let i = 0; i < list.length; i += 2) {
        ctx.fillRect(list[i] * pitch, list[i + 1] * pitch, dot, dot);
      }
    }

    if (!reduced) raf = requestAnimationFrame(renderFrame);
  }

  const onMove = e => {
    if (e.pointerType !== 'mouse') return;
    const r = wrap.getBoundingClientRect();
    ptrX = (e.clientX - r.left) / r.width;
    ptrY = (e.clientY - r.top) / r.height;
    ptrActive = 1;
  };
  const onLeave = () => { ptrActive = 0; };
  const onResize = () => {
    const nW = Math.max(120, Math.floor(wrap.clientWidth));
    const nH = Math.max(120, Math.floor(wrap.clientHeight));
    if (nW === W && nH === H) return;
    buildField();
    if (reduced) renderFrame(performance.now());
  };
  const onVis = () => {
    if (document.hidden) {
      paused = true;
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (!dead) {
      paused = false;
      lastTs = 0;
      if (!reduced && !raf) raf = requestAnimationFrame(renderFrame);
    }
  };

  wrap.addEventListener('pointermove', onMove);
  wrap.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', onVis);

  const boot = () => {
    if (dead) return;
    buildField();
    if (reduced) renderFrame(performance.now());
    else if (!document.hidden && !raf) {
      lastTs = 0;
      raf = requestAnimationFrame(renderFrame);
    }
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(boot);
  } else {
    boot();
  }

  ditherStop = () => {
    dead = true;
    cancelAnimationFrame(raf);
    raf = 0;
    wrap.removeEventListener('pointermove', onMove);
    wrap.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVis);
  };
}

/* ===== VHS TAPE RACK (Videography page) ===== */
const SHELVES = {};
function shelfHTML(id) {
  const S = SHELVES[id], it = S.items, k = S.i;
  const rows = it.map((x, j) => j === k
    ? `<div class="hcase dyn-card">
        <div class="hcase-band">
          <span>${esc(x.n)}</span>
          <button type="button" class="hcase-close mono" data-shelf="${id}" data-i="-1" aria-label="Close ${esc(x.t)}">Close ✕</button>
        </div>
        <div class="hcase-body">
          <a class="hcase-art duotone-wrap" href="${x.href}"><img class="duotone-img" src="${x.img}" alt="${esc(x.t)}"></a>
          <div class="hcase-info">
            <div>
              <span class="mono c-accent">${esc(x.n)}</span>
              <h3>${esc(x.t)}</h3>
              ${x.sub ? `<p class="mono muted">${esc(x.sub)}</p>` : ''}
            </div>
            <div class="hcase-actions">
              <a class="btn accent" href="${x.href}">${esc(x.cta || 'Open →')}</a>
              <span class="bars" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>`
    : `<button type="button" class="hspine dyn-card ${x.c}" data-shelf="${id}" data-i="${j}" aria-label="Open ${esc(x.t)}">
        <span class="sn mono">${esc(x.n)}</span>
        <span class="st">${esc(x.t)}</span>
        <span class="act mono">→</span>
      </button>`
  ).join('');

  return `<div class="hshelf">${rows}</div>
    <p class="shelf-foot mono">${k >= 0 ? `${pad(k + 1)} / ${pad(it.length)}` : 'Select to open'}</p>`;
}

/* ===== VIDEOGRAPHY ===== */
function vlist() {
  SHELVES.vid = {
    i: -1,
    items: videos.map((v, i) => ({
      t: v.title,
      n: v.n,
      sub: v.tag || '',
      img: v.cover,
      href: '#/videography/' + v.slug,
      cta: v.video ? 'Watch →' : (v.url ? 'Open →' : 'Preview →'),
      c: i % 2 === 0 ? 'c-a' : 'c-b'
    }))
  };

  const cards = videos.map(v => `
    <a class="vcard dyn-card reveal duotone-wrap" href="#/videography/${v.slug}">
      <div class="vthumb"><img class="duotone-img" src="${v.cover}" alt="${esc(v.title)}" loading="lazy"></div>
      <div class="vmeta">
        <div class="vtop mono"><span>${esc(v.n)}</span>${tagOf(v)}</div>
        <h2>${esc(v.title)}</h2>
      </div>
    </a>`).join('');

  return `
    ${pageHeader('01', 'Videography', '', `${pad(videos.length)} reels`, 'Delhi')}
    <div class="wrap">
      ${lab('Rack')}
      <div id="shelfw-vid" class="reveal">${shelfHTML('vid')}</div>
      <div style="margin-top:var(--s-6);">
        ${lab('Selection')}
        <div class="vgrid">${cards}</div>
      </div>
      <div class="more-reels mono dyn-card reveal">
        <span>Full reel archive on Instagram</span>
        <a class="btn accent" href="${IG}" target="_blank" rel="noopener">@adywasonaroll ↗</a>
      </div>
    </div>`;
}

function vdetail(v) {
  const vIdx = videos.indexOf(v);
  const prevV = vIdx > 0 ? videos[vIdx - 1] : null;
  const nextV = vIdx >= 0 && vIdx < videos.length - 1 ? videos[vIdx + 1] : null;
  const poster = `<img src="${v.cover}" alt="${esc(v.title)}">`;
  const media = v.video
    ? `<video controls playsinline preload="metadata" poster="${v.cover}" src="${v.video}"></video>`
    : (v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${poster}</a>` : poster);
  const igLabel = v.url === IG ? 'More on Instagram ↗' : 'Instagram ↗';

  return `
    <div class="wrap">
      <a class="back mono" href="#/videography">← Videography</a>
      <div style="display:flex;align-items:center;gap:var(--s-2);margin-bottom:8px;">
        <span class="mono c-accent">${esc(v.n)}</span>${tagOf(v)}
      </div>
      <h1 class="display-title">${esc(v.title)}</h1>
      <div class="theater reveal">${media}</div>
      <div class="vspec reveal">
        <span class="mono muted">${esc(v.n)} · ${CREDIT}</span>
        ${v.url
          ? `<a class="btn accent" href="${esc(v.url)}" target="_blank" rel="noopener">${igLabel}</a>`
          : `<span class="btn off">Coming soon</span>`}
      </div>
      ${(prevV || nextV) ? `
      <nav class="reel-pager reveal" aria-label="Adjacent reels">
        ${prevV
          ? `<a class="btn" href="#/videography/${prevV.slug}"><span class="reel-pager-txt">← ${esc(prevV.title)}</span></a>`
          : '<span class="reel-pager-spacer" aria-hidden="true"></span>'}
        ${nextV
          ? `<a class="btn" href="#/videography/${nextV.slug}"><span class="reel-pager-txt">${esc(nextV.title)} →</span></a>`
          : '<span class="reel-pager-spacer" aria-hidden="true"></span>'}
      </nav>` : ''}
    </div>`;
}

/* ===== PHOTOGRAPHY EDITORIAL TEMPLATE ===== */
let activeSet = 'all';
const getColumnCount = () => (window.innerWidth <= 520 ? 1 : window.innerWidth <= 820 ? 2 : 3);

function edPlateHTML(photoObj, extraClass = '', loading = 'lazy') {
  if (!photoObj) return '';
  const globalIdx = idxOfSrc(photoObj.src);
  const a11y = photoA11y(photoObj, globalIdx);
  const cap = photoCap(photoObj);
  return `
    <button type="button" class="ed-plate reveal ${extraClass}" data-lb-set="all" data-lb-idx="${globalIdx}" aria-label="${esc(a11y)}">
      <img src="${photoObj.src}" alt="${esc(a11y)}" loading="${loading}" decoding="async">
      <div class="ed-plate-cap">
        <span style="flex-shrink:0;">${pad(globalIdx + 1)}</span>
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right;">${esc(cap)}</span>
      </div>
    </button>`;
}

function renderArchiveMasonry(list, filterName) {
  if (!list.length) return `<p class="mono muted">Empty.</p>`;
  const colCount = getColumnCount();
  const cols = Array.from({ length: colCount }, () => []);
  const series = filterName === 'all' ? photos : photos.filter(x => x.set === filterName);
  list.forEach((p, i) => {
    const masterIdx = series.indexOf(p);
    const a11y = photoA11y(p, masterIdx);
    const cap = photoCap(p);
    cols[i % colCount].push(`
      <button type="button" class="shot dyn-card reveal" data-lb-set="${filterName}" data-lb-idx="${masterIdx}" aria-label="${esc(a11y)}">
        <img src="${p.src}" alt="${esc(a11y)}" loading="lazy" decoding="async">
        <div class="shot-cap mono">
          <span style="flex-shrink:0;">${pad(masterIdx + 1)}</span>
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right;">${esc(cap)}</span>
        </div>
      </button>`);
  });
  return `<div class="masonry-cols">${cols.map(c => `<div class="masonry-col">${c.join('')}</div>`).join('')}</div>`;
}

function renderPhotographyBody(filter) {
  const getBySrc = src => photos.find(p => p.src === src);

  if (filter === 'all') {
    const featuredSet = new Set([
      'img/photo-23.jpg',
      'img/photo-2.jpg', 'img/photo-1.jpg', 'img/photo-3.jpg',
      'img/photo-4.jpg', 'img/photo-5.jpg', 'img/photo-6.jpg',
      'img/photo-7.jpg', 'img/photo-8.jpg',
      'img/photo-33.jpg', 'img/photo-25.jpg', 'img/photo-22.jpg',
      'img/jaipur-1.jpg'
    ]);
    const rest = photos.filter(p => !featuredSet.has(p.src));

    return `
      <section class="ed-diptych" aria-label="Selected works opening pair">
        ${edPlateHTML(getBySrc('img/photo-2.jpg'), '', 'eager')}
        ${edPlateHTML(getBySrc('img/photo-1.jpg'), '', 'eager')}
      </section>
      <div class="ed-copy-band center reveal">
        <h2 class="ed-heading">Selected Works</h2>
      </div>

      <div class="ed-centered-plate">${edPlateHTML(getBySrc('img/photo-3.jpg'))}</div>

      <section class="ed-asym" aria-label="Selected pairing">
        ${edPlateHTML(getBySrc('img/photo-4.jpg'), 'tall')}
        ${edPlateHTML(getBySrc('img/photo-5.jpg'), 'std')}
      </section>

      <section class="ed-index-split" style="margin-top:var(--s-6);" aria-label="Selected portrait study">
        ${edPlateHTML(getBySrc('img/photo-6.jpg'))}
        <div class="reveal">
          <div class="ed-huge-num">01</div>
          <p class="ed-note">Never know all the perspectives.</p>
        </div>
      </section>

      <section class="ed-diptych" aria-label="Paired colour studies">
        ${edPlateHTML(getBySrc('img/photo-7.jpg'))}
        ${edPlateHTML(getBySrc('img/photo-8.jpg'))}
      </section>

      <section class="ed-index-split" style="margin-top:var(--s-8);" aria-label="Morning study">
        <div class="reveal">
          <div class="ed-huge-num">02</div>
          <p class="ed-note">Morninged.</p>
        </div>
        ${edPlateHTML(getBySrc('img/photo-33.jpg'))}
      </section>

      <section class="ed-asym flip" aria-label="Selected frames">
        ${edPlateHTML(getBySrc('img/photo-25.jpg'), 'std')}
        ${edPlateHTML(getBySrc('img/photo-22.jpg'), 'tall')}
      </section>

      <section class="ed-index-split" style="margin-top:var(--s-8);" aria-label="Jaipur main feature">
        ${edPlateHTML(getBySrc('img/jaipur-1.jpg'))}
        <div class="reveal">
          <div class="ed-huge-num">03</div>
          <h2 class="ed-heading">Jaipur</h2>
        </div>
      </section>

      <div class="ed-archive-head">
        ${lab('Remaining Frames', `${pad(rest.length)} stills`)}
        <div id="photo-masonry">${renderArchiveMasonry(rest, 'all')}</div>
      </div>`;
  }

  const list = photos.filter(p => p.set === filter);
  const meta = {
    bw: { num: '01', title: 'Black & White', note: 'Light held back until only structure remains.' },
    color: { num: '02', title: 'Colour', note: 'Transit light, low sun, and late skies.' },
    jaipur: { num: '03', title: 'Jaipur', note: 'Stone lattices, late markets, and neon gates after dark.' }
  }[filter];

  const pair = list.slice(0, 2);
  const single = list[2];
  const remaining = list.slice(3);

  const filteredPlate = (p, cls = '') => {
    if (!p) return '';
    const idx = list.indexOf(p);
    const a11y = photoA11y(p, idx);
    const cap = photoCap(p);
    return `
      <button type="button" class="ed-plate reveal ${cls}" data-lb-set="${filter}" data-lb-idx="${idx}" aria-label="${esc(a11y)}">
        <img src="${p.src}" alt="${esc(a11y)}" loading="eager" decoding="async">
        <div class="ed-plate-cap">
          <span style="flex-shrink:0;">${pad(idx + 1)}</span>
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right;">${esc(cap)}</span>
        </div>
      </button>`;
  };

  return `
    ${pair.length ? `<section class="ed-diptych">${pair.map(p => filteredPlate(p)).join('')}</section>` : ''}
    <div class="ed-copy-band center reveal">
      <div class="ed-huge-num" style="margin-bottom:6px;">${meta.num}</div>
      <h2 class="ed-heading">${meta.title}</h2>
      <p class="ed-note">${meta.note}</p>
    </div>
    ${single ? `<div class="ed-centered-plate">${filteredPlate(single)}</div>` : ''}
    ${remaining.length ? `
      <div class="ed-archive-head">
        ${lab('Series Frames', `${pad(list.length)} total`)}
        <div id="photo-masonry">${renderArchiveMasonry(remaining, filter)}</div>
      </div>` : ''}`;
}

function plist() {
  const coverSrc = PHOTO_COVERS[activeSet] || PHOTO_COVERS.all;
  const coverObj = photos.find(p => p.src === coverSrc) || photos[0];
  const coverMasterIdx = idxOfSrc(coverObj.src);
  const filters = [['all', 'All'], ...sets];

  return `
  <div class="pg-ed">
    <section class="ed-hero">
      <button type="button" class="ed-hero-btn" data-lb-set="all" data-lb-idx="${coverMasterIdx}" aria-label="View cover photograph${coverObj.alt ? ': ' + esc(coverObj.alt) : ''}">
        <img class="ed-hero-img" src="${coverSrc}" alt="${esc(photoA11y(coverObj, coverMasterIdx))}">
      </button>
      <div class="ed-hero-scrim" aria-hidden="true"></div>
      <div class="ed-hero-overlay reveal">
        <h1 class="ed-hero-title">Photography</h1>
        <p class="ed-hero-sub mono">Black &amp; White · Colour · Jaipur</p>
      </div>
    </section>

    <div class="ed-filter-wrap reveal">
      <div class="filter-bar" role="tablist" aria-label="Series">
        ${filters.map(([k, t]) => `<button type="button" class="fbtn mono ${activeSet === k ? 'on' : ''}" data-filter="${k}" role="tab" aria-selected="${activeSet === k}">${t}</button>`).join('')}
      </div>
      <span class="mono muted">${pad(activeSet === 'all' ? photos.length : photos.filter(p => p.set === activeSet).length)} plates</span>
    </div>

    <div id="photo-editorial-body">${renderPhotographyBody(activeSet)}</div>
  </div>`;
}

/* ===== DESIGN (Pinned & threaded canvas + Déjà Vu) ===== */
let boardStop = null;

function dlist() {
  return `
    ${pageHeader('03', 'Design')}
    <div class="wrap">
      <div class="pin-board" id="pin-board">
        <svg class="board-strings" id="board-strings" aria-hidden="true"></svg>
        <div class="board-grid">
          ${designs.map((d, i) => `
            <button type="button" class="pin-card reveal-pin duotone-wrap" data-lb-design="${i}" aria-label="${esc(d.alt)}">
              <span class="pin-dot" aria-hidden="true"></span>
              <span class="pin-idx mono">${pad(i + 1)}</span>
              <img class="duotone-img" src="${d.src}" alt="${esc(d.alt)}" loading="lazy" decoding="async">
            </button>`).join('')}
        </div>
      </div>

      <div style="margin-top:var(--s-6);">
        ${lab('Déjà Vu', 'Short film · Coming 22/01/27')}
        <p class="muted reveal" style="max-width:62ch;margin-top:6px;">Déjà Vu is a short film by my friend Shaurya Arora, starring Bani Bhatia as Rhea. I’ve been helping him make it: designing the posters and colour grading the film.</p>
        <div class="strip strip-2">
          ${dejaVu.map((p, i) => `<button type="button" class="reveal" data-lb-dv="${i}" aria-label="${esc(p.alt)}"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" decoding="async"></button>`).join('')}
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
  if (!br.width || !br.height) return;
  svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
  const pts = pins.map(p => {
    const r = p.getBoundingClientRect();
    return { x: r.left - br.left + r.width / 2, y: r.top - br.top + r.height / 2 };
  });

  const links = [
    [0, 1, 'var(--lime)', ''],
    [0, 2, 'var(--ox-hot)', '5 5'],
    [1, 3, 'var(--lime)', ''],
    [1, 4, 'var(--muted)', '5 5'],
    [2, 3, 'var(--ox-hot)', ''],
    [3, 4, 'var(--lime)', ''],
    [4, 5, 'var(--ox-hot)', '5 5'],
    [5, 6, 'var(--lime)', ''],
    [6, 7, 'var(--muted)', '5 5'],
    [7, 8, 'var(--ox-hot)', '']
  ].filter(([a, b]) => pts[a] && pts[b]);

  svg.innerHTML = links.map(([a, b, color, dash]) => {
    const p1 = pts[a], p2 = pts[b];
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2 + 26;
    return `<path d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}"
      fill="none" stroke="${color}" stroke-width="1.6" stroke-opacity="0.65" ${dash ? `stroke-dasharray="${dash}"` : ''} />`;
  }).join('');
}

function initBoardObserver() {
  if (boardStop) { boardStop(); boardStop = null; }
  const board = document.getElementById('pin-board');
  if (!board) return;
  drawBoardStrings();
  board.querySelectorAll('img').forEach(im => {
    if (!im.complete) {
      im.addEventListener('load', drawBoardStrings, { once: true });
      im.addEventListener('error', drawBoardStrings, { once: true });
    }
  });
  let ro = null;
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(drawBoardStrings);
    ro.observe(board);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { if (document.getElementById('pin-board') === board) drawBoardStrings(); });
  }
  boardStop = () => { if (ro) ro.disconnect(); };
}

/* ===== ABOUT (Original bio preserved + On Filmmaking + How I Use AI) ===== */
function about() {
  return `
    ${pageHeader('04', 'About')}
    <div class="wrap">
      <div class="about-grid">
        <div class="about-body reveal">
          <blockquote class="about-lead">Ideas shouldn’t be trapped in our heads.</blockquote>
          <p>I make films, design, and take photographs because I believe ideas are supposed to live outside of us. Keeping everything inside just turns it into noise. Putting it out—even imperfectly—makes things a little more creative and less restricted.</p>
          <p>It’s also an escape. I talk to too many people, and there’s usually too much sitting inside my head at once. Making things is how I pull it all out and see it clearly.</p>
          <p>Conceptualised, shot, designed, edited by me. Still in the making.</p>
        </div>
        <figure class="about-aside reveal">
          <button type="button" class="about-poster duotone-wrap" data-lb-single="img/rome.jpg" data-lb-cap="Rome wasn’t built in a day, neither will I be — ADY" aria-label="View Rome poster">
            <img class="duotone-img" src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be.">
          </button>
        </figure>
      </div>

      <div class="about-notes-grid">
        <article class="about-note-card glint-box gd-2 dyn-card reveal">
          <div class="glint-sheen" aria-hidden="true"></div>
          <span class="mono c-accent">// On Filmmaking</span>
          <h2>Every film is a life lived.</h2>
          <p>Look at any director’s entire filmography and you start to realise those films end up defining the person behind them. Every movie is filled with the director’s and the writer’s everyday experiences — so watching a film isn’t just following a story, it’s stepping into someone’s life.</p>
        </article>

        <article class="about-note-card glint-box gd-4 dyn-card reveal">
          <div class="glint-sheen" aria-hidden="true"></div>
          <span class="mono c-accent">// How I Use AI</span>
          <h2>I’m the director. AI is the worker.</h2>
          <p>I use AI mainly for the repetitive, mechanical stuff — organising drafts, handling technical setup, or helping build things like this site — never for the creative thinking. Every idea, frame, and cut still starts and ends with me. Keeping my own hands on the choices, instincts, and small imperfections is what keeps the human touch in the work.</p>
        </article>
      </div>
    </div>

    <section class="wrap" style="padding-top:var(--s-8);">
      ${lab('Recognition')}
      <div class="ach dyn-card reveal">
        <strong class="mono c-accent">DRISHYAM · WINNER</strong>
        <div>Photography competition, JCC College — <a href="#/photography">Teekhi Sabzi ↗</a></div>
      </div>
      <div class="ach dyn-card reveal">
        <strong class="mono c-accent">WTF STOP · WINNER</strong>
        <div>Reel-making competition by Invictus, Sri Guru Gobind Singh College (online) — <a href="#/videography/creativity">Creativity ↗</a></div>
      </div>
    </section>`;
}

/* ===== BCD (Kubo strictly reserved for BCD) ===== */
function bcd() {
  return `
    ${pageHeader('05', 'Bureau of', 'Cinematic Design', 'Ideas find people. People make things.', 'Delhi · ~20 creatives', 'bcd-kubo')}
    <div class="wrap">
      <div class="bcd-head reveal">
        <img src="img/bcd-logo.jpg" alt="BCD logo">
        <p style="max-width:62ch;color:var(--ink-2);">A Delhi-based creative collective of about 20 people: filmmakers, photographers, designers and editors. BCD connects creative people, shares project ideas and pitches, helps people find collaborators and runs creative competitions.</p>
      </div>

      ${lab('Posters')}
      <div class="strip">
        ${bcdPosters.map(p => `<button type="button" class="reveal duotone-wrap" data-lb-single="${p[0]}" data-lb-cap="${esc(p[1])}" aria-label="${esc(p[1])}"><img class="duotone-img" src="${p[0]}" alt="${esc(p[1])}" loading="lazy"></button>`).join('')}
      </div>

      ${lab('Competitions & Collabs')}
      ${competitions.map((c, i) => `
        <h2 class="mono c-accent reveal" style="margin-top:var(--s-3);">${pad(i + 1)} // ${esc(c.title)}</h2>
        <div class="ent">
          ${[c.poster, ...c.entries].map(s => `<button type="button" class="reveal" data-lb-single="${s}" data-lb-cap="${esc(c.title)}" aria-label="${esc(c.title)}"><img src="${s}" alt="${esc(c.title)}" loading="lazy"></button>`).join('')}
        </div>`).join('')}

      <h2 class="mono c-accent reveal">03 // Double exposure collaboration</h2>
      <p class="muted reveal" style="max-width:62ch;margin-top:6px;">After a group discussion, two members collaborated on a double-exposure photograph, published on BCD’s Instagram.</p>
      <button type="button" class="collab-box reveal" data-lb-single="img/double-exposure.jpg" data-lb-cap="BCD Double Exposure Collaboration" aria-label="Double-exposure photograph">
        <img src="img/double-exposure.jpg" alt="Double-exposure photograph: a silhouette watching fireworks over a city skyline" loading="lazy">
      </button>
    </div>`;
}

/* ===== CONTACT (Centered Dynamic Hub) ===== */
function contact() {
  return `
    ${pageHeader('06', 'Contact', '', '', '', '', true)}
    <div class="contact-hub">
      <div class="contact-status mono reveal">
        <span><i class="crt-led" aria-hidden="true"></i></span>
        <span>Open for shoots, edits &amp; collabs</span>
        <span class="contact-status-sep" aria-hidden="true">·</span>
        <span id="contact-clock">${formatIstStamp()}</span>
      </div>

      <div class="contact-grid">
        <div class="ccard glint-box gd-1 dyn-card reveal">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="ccard-top mono"><span>01 // Instagram</span><span>↗</span></div>
          <div class="ccard-main">
            <a class="ccard-value" href="${IG}" target="_blank" rel="noopener">@adywasonaroll</a>
            <span class="ccard-sub mono">Reels · Stills · DMs</span>
          </div>
          <div class="ccard-actions">
            <a class="btn accent" href="${IG}" target="_blank" rel="noopener">Message ↗</a>
          </div>
        </div>

        <div class="ccard glint-box gd-3 dyn-card reveal">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="ccard-top mono"><span>02 // Email</span><span>@</span></div>
          <div class="ccard-main">
            ${EMAIL
              ? `<a class="ccard-value" href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a><span class="ccard-sub mono">Direct mail</span>`
              : `<span class="ccard-value muted">To be added</span>`}
          </div>
          <div class="ccard-actions">
            ${EMAIL
              ? `<button type="button" class="btn accent" id="copy-email" data-email="${esc(EMAIL)}">Copy</button><a class="btn" href="mailto:${esc(EMAIL)}">Mail ↗</a>`
              : ''}
          </div>
        </div>

        <div class="ccard ccard-bcd glint-box gd-5 dyn-card reveal">
          <div class="glint-sheen" aria-hidden="true"></div>
          <div class="ccard-top mono"><span>03 // Collective</span><span>→</span></div>
          <div class="ccard-main">
            <a class="ccard-value bcd-kubo" href="#/bcd">BCD</a>
            <span class="ccard-sub mono">Bureau of Cinematic Design · Delhi</span>
          </div>
          <div class="ccard-actions">
            <a class="btn" href="#/bcd">Explore →</a>
          </div>
        </div>
      </div>

      <p class="contact-foot-note mono reveal">${CREDIT}</p>
    </div>`;
}

const footer = () => `
  <footer class="mono">
    <div class="foot-in">
      <span>© ADY — Still in the making</span>
      <span>Delhi</span>
    </div>
  </footer>`;

/* ===== LIGHTBOX (keyboard + focus trap + touch swipe + fallback recovery + neighbor preload) ===== */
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
    <button type="button" class="lbx mono" aria-label="Close">ESC ✕</button>
    <img decoding="async" alt="">
    ${items.length > 1 ? '<button type="button" class="lbn p" aria-label="Previous">‹</button><button type="button" class="lbn n" aria-label="Next">›</button>' : ''}
    <div class="lb-bar mono"><span class="cnt c-accent"></span><span class="lcap"></span></div>`;

  lb = {
    el, items, k, trigger,
    show() {
      const cur = this.items[this.k];
      let img = el.querySelector('img');
      if (!img) {
        const fb = el.querySelector('.asset-fallback');
        img = document.createElement('img');
        img.decoding = 'async';
        if (fb) fb.replaceWith(img);
        else el.insertBefore(img, el.querySelector('.lb-bar'));
      }
      delete img.dataset.fbDone;
      img.src = cur.src;
      img.alt = cur.alt || '';
      el.querySelector('.cnt').textContent = this.items.length > 1 ? `${pad(this.k + 1)} / ${pad(this.items.length)}` : '';
      el.querySelector('.lcap').textContent = cur.alt || '';

      if (this.items.length > 1) {
        new Image().src = this.items[(this.k + 1) % this.items.length].src;
        if (this.items.length > 2) {
          new Image().src = this.items[(this.k - 1 + this.items.length) % this.items.length].src;
        }
      }
    },
    go(n) {
      this.k = (this.k + n + this.items.length) % this.items.length;
      this.show();
    }
  };

  let touchStartX = 0;
  let touchStartY = 0;
  el.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  el.addEventListener('touchend', e => {
    if (items.length <= 1 || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
      lb.go(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  el.onclick = e => {
    const b = e.target.closest('.lbn');
    if (b) { e.stopPropagation(); lb.go(b.classList.contains('n') ? 1 : -1); return; }
    if (e.target.tagName === 'IMG' || e.target.closest('.asset-fallback')) return;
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

/* ===== MISSING LOCAL ASSET FALLBACK ===== */
function replaceBrokenImg(el) {
  if (!(el instanceof HTMLImageElement) || el.dataset.fbDone) return;
  el.dataset.fbDone = '1';

  if (el.id === 'brand-logo-img') {
    const wrap = document.getElementById('brand-mark-wrap');
    if (wrap) wrap.innerHTML = BRAND_FALLBACK_SVG;
    return;
  }

  const label = el.getAttribute('src') || 'asset';
  const alt = el.getAttribute('alt') || '';
  const fb = document.createElement('div');
  fb.className = 'asset-fallback';
  if (el.classList.contains('ed-hero-img')) {
    fb.style.position = 'absolute';
    fb.style.inset = '0';
  }
  fb.innerHTML = `<span>${esc(label)}</span>${alt ? `<small>${esc(alt.slice(0, 56))}</small>` : ''}`;
  el.replaceWith(fb);
}

document.addEventListener('error', e => replaceBrokenImg(e.target), true);

const initialBrandImg = document.getElementById('brand-logo-img');
if (initialBrandImg && initialBrandImg.complete && initialBrandImg.naturalWidth === 0) {
  replaceBrokenImg(initialBrandImg);
}

/* ===== ROUTER ===== */
const routes = { '': home, videography: vlist, photography: plist, design: dlist, about, bcd, contact };
const app = document.getElementById('app');
let lastCols = getColumnCount();

function render() {
  closeLB(false);
  if (ditherStop) { ditherStop(); ditherStop = null; }
  if (clockStop) { clockStop(); clockStop = null; }
  if (boardStop) { boardStop(); boardStop = null; }

  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  const routeKey = a || '';
  const v = routeKey === 'videography' && b ? videos.find(x => x.slug === b) : null;
  const isHome = !v && (routeKey === '' || !routes[routeKey]);

  document.body.classList.toggle('is-home', isHome);

  app.classList.remove('page-enter');
  app.innerHTML = (v ? vdetail(v) : (routes[routeKey] || home)()) + (isHome ? '' : footer());
  void app.offsetWidth;
  app.classList.add('page-enter');

  document.title = v ? `${v.title} — ADY` : (!isHome ? `${routeKey.toUpperCase()} — ADY` : 'ADY');

  const ch = document.getElementById('crt-ch');
  if (ch) ch.textContent = v ? `CH-02 · ${v.n}` : (CHANNELS[routeKey] || 'CH-01');

  const navGroup = isHome ? 'home' : routeKey;
  document.querySelectorAll('.nav-links a').forEach(link => {
    const active = link.dataset.nav === navGroup;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
  catch { window.scrollTo(0, 0); }

  startIstClock();
  initReveal();

  if (isHome) startAdyDither();
  if (routeKey === 'design') initBoardObserver();

  document.querySelectorAll('video').forEach(el => el.addEventListener('error', () => {
    if (el.dataset.failed) return;
    el.dataset.failed = '1';
    const s = el.getAttribute('src') || 'video';
    const p = el.getAttribute('poster') || '';
    const fb = document.createElement('div');
    fb.className = 'asset-fallback video-fallback';
    fb.innerHTML = `<span>Could not load ${esc(s)}</span>${p ? `<small>${esc(p)}</small>` : ''}`;
    el.replaceWith(fb);
  }));
}

/* ===== EVENTS ===== */
document.addEventListener('click', e => {
  const sh = e.target.closest('[data-shelf]');
  if (sh) {
    const S = SHELVES[sh.dataset.shelf];
    const nextIdx = +sh.dataset.i;
    S.i = nextIdx;
    const box = document.getElementById('shelfw-' + sh.dataset.shelf);
    box.innerHTML = shelfHTML(sh.dataset.shelf);
    if (nextIdx >= 0) {
      const closeBtn = box.querySelector('.hcase-close');
      if (closeBtn) closeBtn.focus();
    }
    return;
  }

  const fb = e.target.closest('[data-filter]');
  if (fb) {
    activeSet = fb.dataset.filter;
    document.querySelectorAll('.fbtn').forEach(b => {
      const on = b.dataset.filter === activeSet;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on);
    });
    const edBody = document.getElementById('photo-editorial-body');
    if (edBody) edBody.innerHTML = renderPhotographyBody(activeSet);
    const count = activeSet === 'all' ? photos.length : photos.filter(p => p.set === activeSet).length;
    const countEl = document.querySelector('.ed-filter-wrap > span');
    if (countEl) countEl.textContent = `${pad(count)} plates`;
    const heroBtn = document.querySelector('.ed-hero-btn');
    if (heroBtn) {
      const obj = photos.find(p => p.src === (PHOTO_COVERS[activeSet] || PHOTO_COVERS.all)) || photos[0];
      const masterIdx = idxOfSrc(obj.src);
      heroBtn.dataset.lbIdx = masterIdx;
      heroBtn.setAttribute('aria-label', `View cover photograph${obj.alt ? ': ' + obj.alt : ''}`);
      heroBtn.innerHTML = `<img class="ed-hero-img" src="${obj.src}" alt="${esc(photoA11y(obj, masterIdx))}">`;
    }
    initReveal();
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

  const lbdv = e.target.closest('[data-lb-dv]');
  if (lbdv) { openLB(dejaVu, +lbdv.dataset.lbDv); return; }

  const single = e.target.closest('[data-lb-single]');
  if (single) { openLB([{ src: single.dataset.lbSingle, alt: single.dataset.lbCap || '' }], 0); return; }

  const cp = e.target.closest('#copy-email');
  if (cp) {
    const email = cp.dataset.email;
    const done = () => {
      cp.textContent = 'Copied ✓';
      showToast('Email copied');
      setTimeout(() => { cp.textContent = 'Copy'; }, 2000);
    };
    const fail = () => showToast('Copy failed — long-press email');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done).catch(() => (copyTextFallback(email) ? done() : fail()));
    } else {
      if (copyTextFallback(email)) done();
      else fail();
    }
    return;
  }

  if (e.target.closest('#fx-toggle')) {
    fxIdx = (fxIdx + 1) % fxModes.length;
    try { localStorage.setItem('ady-fx', fxModes[fxIdx]); } catch { /* ignore */ }
    applyFx();
  }
});

document.addEventListener('keydown', e => {
  if (!lb) return;
  if (e.key === 'Escape') closeLB();
  else if (e.key === 'ArrowRight') lb.go(1);
  else if (e.key === 'ArrowLeft') lb.go(-1);
  else if (e.key === 'Tab') {
    const focusables = [...lb.el.querySelectorAll('button')];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

let resizeRaf = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    const cols = getColumnCount();
    if (cols !== lastCols) {
      lastCols = cols;
      const edBody = document.getElementById('photo-editorial-body');
      if (edBody) {
        edBody.innerHTML = renderPhotographyBody(activeSet);
        initReveal();
      }
    }
  });
});

applyFx();
window.addEventListener('hashchange', render);
render();