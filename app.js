/* ACID TM® — portfolio. To add or change work, edit the DATA section only. */

/* ===== DATA ===== */
const IG = 'https://www.instagram.com/adywasonaroll/';
const EMAIL = ''; // put your email here, e.g. 'you@example.com'
const CREDIT = 'CONCEPTUALISED · SHOT · DESIGNED · EDITED BY ADY';

// Grainy gradients that fill the big ADY letters (generated, symmetrical)
const FILLS = ['img/fill-1.jpg', 'img/fill-2.jpg', 'img/fill-3.jpg', 'img/fill-4.jpg'];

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
  // Add more Jaipur photos above, e.g. { src: 'img/jaipur-15.jpg', set: 'jaipur', alt: 'Describe the photo' },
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

const sets = [['bw', 'Black & White'], ['color', 'Colour'], ['jaipur', 'Jaipur']];

/* ===== PAGES ===== */
const pad = n => String(n).padStart(2, '0');
const lbBtn = p => `<button data-lb="${p.src}" aria-label="View larger: ${p.alt}"><img src="${p.src}" alt="${p.alt}" loading="lazy"></button>`;
const bgw = t => `<div class="bgword" aria-hidden="true"><span>${t}</span></div>`;
const head = (t, c) => `<div class="head">${bgw(t)}<h1 class="sr">${t}</h1><span class="mono cap">${c}</span></div>`;
const tagOf = v => v.tag ? `<span class="tag">${v.tag}</span>` : '';

const SHELVES = {};
function shelfHTML(id) {
  const S = SHELVES[id], it = S.items, k = S.i;
  const tapes = it.map((x, j) => j === k
    ? `<a class="case" href="${x.href}"><div class="band">VHS · ${x.n}</div><img class="art" src="${x.img}" alt="Cover: ${x.t}"><div class="lbl"><b>${x.t}</b><span class="mono">${x.sub}</span><span class="bars"></span></div></a>`
    : `<button class="spine c-${x.c}" data-shelf="${id}" data-i="${j}" aria-label="Select ${x.t}"><span class="sn mono">${x.n}</span><span class="st">${x.t}</span><span class="sn mono">▶</span></button>`).join('');
  return `<div class="shelf"><button class="arr" data-shelf="${id}" data-d="-1" aria-label="Previous tape">←</button>${tapes}<button class="arr" data-shelf="${id}" data-d="1" aria-label="Next tape">→</button></div><p class="mono cap" style="text-align:center">TAPE ${pad(k + 1)} / ${pad(it.length)} — CLICK THE TAPE TO OPEN</p>`;
}
function home() {
  SHELVES.home = { i: 0, items: [
    { t: 'VIDEOGRAPHY', n: '01', sub: pad(videos.length) + ' TAPES', img: videos[2].cover, href: '#/videography', c: 'a' },
    { t: 'PHOTOGRAPHY', n: '02', sub: pad(photos.length) + ' FRAMES', img: photos[0].src, href: '#/photography', c: 'b' },
    { t: 'DESIGN', n: '03', sub: pad(designs.length) + ' POSTERS', img: designs[0].src, href: '#/design', c: 'c' }] };
  return `<header class="hero"><h1 class="sr">ADY</h1><canvas id="adycv" aria-hidden="true"></canvas><div class="sub">FILMMAKER · PHOTOGRAPHER · DESIGNER</div><div class="hint mono cap">SCROLL ↓</div></header>
  <section id="work" class="wrap" style="padding-top:40px"><span class="lab mono">SECTIONS</span><div id="shelfw-home">${shelfHTML('home')}</div></section>
  <section class="rome"><a href="#/about" aria-label="About ADY"><img src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be. Ady, filmmaker, photographer, designer, in the making."></a></section>
  <section class="wrap" style="padding-top:8px"><a class="bcdbar" href="#/bcd"><b>BCD</b><span class="mono">BUREAU OF CINEMATIC DESIGN</span><strong style="font-size:22px">IDEAS FIND PEOPLE. PEOPLE MAKE THINGS. →</strong></a></section>`;
}
function vlist() {
  SHELVES.vid = { i: Math.max(0, videos.findIndex(v => v.featured)), items: videos.map((v, i) => ({ t: v.title, n: v.n, sub: v.tag || 'WATCH', img: v.cover, href: '#/videography/' + v.slug, c: ['a', 'b', 'c'][i % 3] })) };
  return `<main class="wrap">${head('Videography', pad(videos.length) + ' TAPES')}<div id="shelfw-vid">${shelfHTML('vid')}</div></main>`;
}
function vdetail(v) {
  const img = `<img src="${v.cover}" alt="Cover frame from ${v.title}" style="width:100%;border:1px solid var(--grey)">`;
  const media = v.video
    ? `<video controls playsinline preload="metadata" poster="${v.cover}" src="${v.video}" style="width:100%;border:1px solid var(--grey);background:#000"></video>`
    : (v.url ? `<a href="${v.url}" target="_blank" rel="noopener">${img}</a>` : img);
  return `<main class="wrap"><a class="back mono" href="#/videography">← VIDEOGRAPHY</a>
  <div class="mono" style="margin-bottom:8px">${v.n} ${tagOf(v)}</div>
  <h1 class="page" style="margin:0 0 24px">${v.title}</h1>
  ${media}
  <p class="mono cap" style="margin-top:12px">${v.n} · ${CREDIT}</p>
  ${v.url ? `<a class="btn" href="${v.url}" target="_blank" rel="noopener">Also on Instagram ↗</a>` : `<span class="btn off">Coming soon</span>`}</main>`;
}
function plist() {
  return `<main class="wrap">${head('Photography', pad(photos.length) + ' IMAGES')}${sets.map(([k, t], i) => {
    const p = photos.filter(x => x.set === k);
    return `<section class="set"><h2>${pad(i + 1)} ${t}</h2>${p.length
      ? `<button class="frame" data-set="${k}" aria-label="Open all ${p.length} ${t} photos">${p.map((x, j) => `<img class="${j ? '' : 'on'}" src="${x.src}" alt="${x.alt}" loading="${j ? 'lazy' : 'eager'}">`).join('')}</button><p class="mono cap">OPEN ALL ${pad(p.length)} →</p>`
      : '<div class="ph mono">PHOTOS TO BE ADDED</div>'}</section>`;
  }).join('')}</main>`;
}
const dlist = () => `<div class="dpage"><div class="wrap">${head('Design', pad(designs.length) + ' POSTERS')}
  <div class="collage">${designs.map(d => `<button class="po" data-lb="${d.src}" aria-label="View larger: ${d.alt}"><img src="${d.src}" alt="${d.alt}" loading="lazy"></button>`).join('')}</div></div></div>`;

function about() {
  return `<main><div class="wrap">${bgw('About')}<div class="about2" style="margin-top:40px"><div class="left"><h1 class="sr">About</h1>
  <p>I make films, photographs and designs. I shoot, edit and design my own work, and I’m still working out what it all adds up to.</p>
  <p>I’m interested in where storytelling meets visual experiments, and in making things that don’t have to ask permission.</p>
  <p>Creativity should stay personal and experimental, not shaped by formulas or expectations.</p></div>
  <button data-lb="img/rome.jpg" aria-label="View larger: Rome poster"><img src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be. Ady, filmmaker, photographer, designer, in the making."></button></div></div>
  <section class="wrap"><span class="lab mono" style="margin-top:56px">PIXEL STUDIES</span><div class="dual">
  <button data-lb="img/pixel-a.png" aria-label="View larger: dithered ladder, pixel study 01"><img src="img/pixel-a.png" alt="Pixel study 01: the ladder photograph dithered into turquoise pixels on dark blue" loading="lazy"><span class="mono">STUDY 01 · THE LADDER</span></button>
  <button data-lb="img/pixel-alley.png" aria-label="View larger: dithered alley, pixel study 02"><img src="img/pixel-alley.png" alt="Pixel study 02: the alley photograph dithered into turquoise pixels on dark blue" loading="lazy"><span class="mono">STUDY 02 · THE ALLEY</span></button></div></section>
  <div class="band2" style="margin-top:80px"><div class="wrap"><p>Creativity has been corporatized. Take it back.</p><p class="mono" style="margin-top:24px">Expression is not a product.</p></div></div>
  <section class="wrap"><div class="head"><span class="mono">ACHIEVEMENTS</span></div>
  <div class="ach"><b>DRISHYAM</b><div>Photography competition, JCC College. Winner. <a href="#/photography" style="color:var(--sea)">Winning photograph: Teekhi Sabzi ↗</a></div></div>
  <div class="ach"><b>WTF STOP</b><div>Reel-making competition by Invictus, Sri Guru Gobind Singh College (online). Winner. <a href="#/videography/creativity" style="color:var(--sea)">Winning reel: Creativity ↗</a></div></div></section></main>`;
}
function bcd() {
  return `<main class="wrap">${bgw('BCD')}<div style="margin-top:24px"><img src="img/bcd-logo.jpg" alt="BCD logo" style="width:200px;margin:0 auto 24px;border:1px solid var(--grey)"><h1 class="page" style="margin:0;font-size:clamp(32px,6vw,72px)">Bureau of Cinematic Design</h1><p class="mono" style="margin-top:12px">IDEAS FIND PEOPLE. PEOPLE MAKE THINGS.</p></div>
  <section style="padding-bottom:24px"><p style="max-width:62ch;margin:0 auto">A Delhi-based creative collective of about 20 people: filmmakers, photographers, designers and editors. BCD connects creative people, shares project ideas and pitches, helps people find collaborators and runs creative competitions.</p></section>
  <div class="strip">${bcdPosters.map(p => `<button data-lb="${p[0]}" style="background:none;border:0;cursor:zoom-in"><img src="${p[0]}" alt="${p[1]}" loading="lazy"></button>`).join('')}</div>
  <section><div class="head"><span class="mono">ACTIVITIES</span></div>
  ${competitions.map((c, i) => `<h2 class="mono" style="font-size:14px;margin-bottom:12px">${pad(i + 1)} ${c.title}</h2><div class="ent">${[c.poster, ...c.entries].map(s => `<button data-lb="${s}" style="background:none;border:0;cursor:zoom-in"><img src="${s}" alt="${c.title}" loading="lazy"></button>`).join('')}</div>`).join('')}
  <h2 class="mono" style="font-size:14px;margin-bottom:12px">03 DOUBLE EXPOSURE COLLABORATION</h2>
  <p style="max-width:62ch;margin:0 auto 16px">After a group discussion, two members collaborated on a double-exposure photograph, published on BCD’s Instagram.</p>
  <button data-lb="img/double-exposure.jpg" style="background:none;border:0;cursor:zoom-in;width:min(100%,760px)"><img src="img/double-exposure.jpg" alt="Double-exposure photograph: a silhouette watching fireworks over a city skyline" style="width:100%;border:1px solid var(--grey)" loading="lazy"></button></section></main>`;
}
function contact() {
  return `<main class="wrap">${bgw('Contact')}<h1 class="sr">Contact</h1><div class="mono" style="font-size:16px;line-height:2.2;margin-top:24px">
  <div>INSTAGRAM <a href="${IG}" target="_blank" rel="noopener" style="color:var(--sea)">@adywasonaroll ↗</a></div>
  <div>EMAIL ${EMAIL ? `<a href="mailto:${EMAIL}" style="color:var(--sea)">${EMAIL}</a>` : '<span class="cap">[TO BE ADDED]</span>'}</div>
  <div>OTHER LINKS <span class="cap">[TO BE ADDED]</span></div></div></main>`;
}
const footer = () => `<footer class="mono"><span>© ACID TM® — STILL IN THE MAKING.</span><span class="cap">CREATIVITY WITHOUT PERMISSION.</span></footer>`;

/* ===== ADY: grainy gradient letters, jittery outline ===== */
let heroStop = null;
function heroStart() {
  if (heroStop) { heroStop(); heroStop = null; }
  const cv = document.getElementById('adycv');
  if (!cv) return;
  const ctx = cv.getContext('2d'), off = document.createElement('canvas'), o = off.getContext('2d');
  const sub = document.querySelector('.sub');
  const imgs = FILLS.map(s => { const i = new Image(); i.src = s; return i; });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOLD = 4200, FADE = 1600;
  let W, H, d, fs, bx, by, bw, bh, raf = 0, dead = false, t0 = performance.now(), tDraw = 0, tJit = 0, burst = 0, tBurst = t0 + 2500;
  let J = { ax: 0, ay: 0, bx: 0, by: 0, lx: 0, ly: 0 };
  const F = s => s + 'px "Archivo Black"';
  const rnd = a => (Math.random() * 2 - 1) * a;
  function size() {
    d = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = off.width = W * d; cv.height = off.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0); o.setTransform(d, 0, 0, d, 0, 0);
    ctx.font = F(100); fs = 100 * W / ctx.measureText('ADY').width * 0.95;
    ctx.font = o.font = F(fs);
    const m = ctx.measureText('ADY'); bw = m.width; bh = m.actualBoundingBoxAscent; bx = (W - bw) / 2; by = H / 2 + bh / 2 - 12;
    if (sub) sub.style.top = (by + Math.max(18, fs * 0.07)) + 'px';
  }
  function paint(im, alpha, now) {
    if (!(im.complete && im.naturalWidth)) return;
    const s = Math.max(bw * 1.12 / im.naturalWidth, bh / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
    const drift = Math.sin(now / 3200) * (w - bw) / 2;
    o.globalAlpha = alpha; o.drawImage(im, bx + (bw - w) / 2 + drift, by - bh + (bh - h) / 2, w, h); o.globalAlpha = 1;
  }
  function draw(now) {
    const el = now - t0, cur = Math.floor(el / HOLD) % imgs.length, ph = el % HOLD, mix = ph > HOLD - FADE ? (ph - (HOLD - FADE)) / FADE : 0;
    o.clearRect(0, 0, W, H); o.globalCompositeOperation = 'source-over'; o.fillStyle = '#fff'; o.fillText('ADY', bx, by);
    o.globalCompositeOperation = 'source-in'; paint(imgs[cur], 1, now);
    if (mix > 0) { o.globalCompositeOperation = 'source-atop'; paint(imgs[(cur + 1) % imgs.length], mix, now); }
    o.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(2, fs * 0.007);
    ctx.strokeStyle = '#64DBE8'; ctx.strokeText('ADY', bx + J.ax, by + J.ay);
    ctx.globalAlpha = .9; ctx.strokeStyle = '#FF6D04'; ctx.strokeText('ADY', bx + J.bx, by + J.by); ctx.globalAlpha = 1;
    const dx = burst ? 8 + Math.random() * 10 : 3;
    ctx.fillStyle = '#FF6D04'; ctx.fillText('ADY', bx - dx, by);
    ctx.fillStyle = '#64DBE8'; ctx.fillText('ADY', bx + dx, by);
    ctx.drawImage(off, J.lx, J.ly, W, H);
    if (burst) for (let k = 0; k < 5; k++) {
      const sy = by - bh + Math.random() * bh, sh = 4 + Math.random() * 24;
      ctx.drawImage(cv, 0, sy * d, cv.width, sh * d, rnd(60), sy, W, sh);
    }
  }
  function tick(now) {
    if (dead) return; raf = requestAnimationFrame(tick);
    if (now - tDraw < 40) return; tDraw = now;
    if (now - tJit > 80) {
      tJit = now; const a = fs * 0.007;
      J = { ax: rnd(a), ay: rnd(a), bx: rnd(a * 1.4), by: rnd(a * 1.4), lx: rnd(1.2), ly: rnd(1.2) };
      if (burst) burst--;
    }
    if (now > tBurst) { burst = 5; tBurst = now + 2200 + Math.random() * 2600; }
    draw(now);
  }
  const onResize = () => { size(); draw(performance.now()); };
  window.addEventListener('resize', onResize);
  heroStop = () => { dead = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  (document.fonts ? document.fonts.load(F(100), 'ADY') : Promise.resolve()).then(() => {
    if (dead) return; size(); draw(performance.now());
    imgs[0].onload = () => { if (!dead) draw(performance.now()); };
    if (!still) raf = requestAnimationFrame(tick);
  });
}

/* ===== helpers ===== */
function fitWords() {
  document.querySelectorAll('.bgword').forEach(el => {
    const s = el.firstElementChild; s.style.fontSize = '100px';
    const w = s.getBoundingClientRect().width, cw = el.clientWidth;
    if (w && cw) s.style.fontSize = Math.min(100 * cw * 0.98 / w, 360) + 'px';
  });
}
let cycle = null;
function startCycle() {
  clearInterval(cycle);
  const fr = [...document.querySelectorAll('.frame')];
  if (!fr.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cycle = setInterval(() => fr.forEach(f => {
    const im = [...f.querySelectorAll('img')]; if (im.length < 2) return;
    const i = im.findIndex(x => x.classList.contains('on')); im[i].classList.remove('on'); im[(i + 1) % im.length].classList.add('on');
  }), 2600);
}
let lb = null;
function openLB(list, k) {
  closeLB();
  const el = document.createElement('div'); el.className = 'lb';
  el.innerHTML = `<img alt="">${list.length > 1 ? '<button class="lbn p" aria-label="Previous">‹</button><button class="lbn n" aria-label="Next">›</button><span class="mono cnt"></span>' : ''}`;
  lb = { el, list, k, show() { el.querySelector('img').src = this.list[this.k]; const c = el.querySelector('.cnt'); if (c) c.textContent = pad(this.k + 1) + ' / ' + pad(this.list.length); },
    go(n) { this.k = (this.k + n + this.list.length) % this.list.length; this.show(); } };
  el.onclick = e => { const b = e.target.closest('.lbn'); if (b) { e.stopPropagation(); lb.go(b.classList.contains('n') ? 1 : -1); } else closeLB(); };
  document.body.appendChild(el); lb.show();
}
function closeLB() { if (lb) { lb.el.remove(); lb = null; } }

/* ===== ROUTER ===== */
const routes = { '': home, work: home, videography: vlist, photography: plist, design: dlist, about, bcd, contact };
const app = document.getElementById('app');

function render() {
  closeLB();
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  const v = a === 'videography' && b && videos.find(x => x.slug === b);
  app.innerHTML = (v ? vdetail(v) : (routes[a] || home)()) + footer();
  document.title = (v ? v.title : a ? a.toUpperCase() : 'ADY') + ' — ACID TM®';
  if (a === 'work') document.getElementById('work').scrollIntoView(); else window.scrollTo(0, 0);
  heroStart(); fitWords(); startCycle();
  document.querySelectorAll('video').forEach(el => el.addEventListener('error', () => {
    if (el.dataset.failed) return; el.dataset.failed = 1; const s = el.getAttribute('src');
    el.insertAdjacentHTML('afterend', `<p class="ph mono" style="margin-top:12px">COULD NOT LOAD <a href="${s}" style="color:var(--sea)">${s}</a>. CHECK THAT THE video FOLDER IS AT THE TOP OF THE REPOSITORY AND THE FILE NAME MATCHES EXACTLY.</p>`);
  }));
}
document.addEventListener('click', e => {
  const sh = e.target.closest('[data-shelf]');
  if (sh) { const S = SHELVES[sh.dataset.shelf], n = S.items.length; S.i = sh.dataset.i !== undefined ? +sh.dataset.i : (S.i + +sh.dataset.d + n) % n; document.getElementById('shelfw-' + sh.dataset.shelf).innerHTML = shelfHTML(sh.dataset.shelf); return; }
  const s = e.target.closest('[data-set]');
  if (s) { openLB(photos.filter(p => p.set === s.dataset.set).map(p => p.src), 0); return; }
  const t = e.target.closest('[data-lb]');
  if (t) openLB([t.dataset.lb], 0);
});
document.addEventListener('keydown', e => {
  if (!lb) return;
  if (e.key === 'Escape') closeLB(); else if (e.key === 'ArrowRight') lb.go(1); else if (e.key === 'ArrowLeft') lb.go(-1);
});
window.addEventListener('hashchange', render);
window.addEventListener('resize', fitWords);
if (document.fonts) document.fonts.ready.then(fitWords);
render();

/* ===== MUSIC PLAYER ===== */
(function () {
  const el = document.getElementById('player'); if (!el) return;
  const au = new Audio(); au.preload = 'none'; let ti = 0, ready = false;
  const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
  el.innerHTML = `<button class="pbtn" aria-label="Open music player"><img class="spin" src="logo.svg" alt=""></button>
  <div class="pcard" role="region" aria-label="Music player"><div class="ptop"><span class="lab mono" style="margin:0">NOW PLAYING</span><button class="px" aria-label="Close player">✕</button></div>
  <div class="arch"><img class="spin" src="logo.svg" alt=""></div><div class="pill mono" id="pt">${TRACKS.length ? '' : 'NO TRACKS YET'}</div>
  <div class="bar" id="pb"><i></i></div><div class="times mono"><span id="pc">0:00</span><span id="pd">0:00</span></div>
  <div class="ctl"><button id="pp" aria-label="Previous track">‹‹</button><button id="pl" class="big" aria-label="Play">▶</button><button id="pn" aria-label="Next track">››</button></div>
  <div class="tl">${TRACKS.map((t, i) => `<button data-t="${i}">${pad(i + 1)} ${t.title}</button>`).join('')}</div></div>`;
  const $ = s => el.querySelector(s);
  function load(i) { ti = (i + TRACKS.length) % TRACKS.length; au.src = TRACKS[ti].src; ready = true; $('#pt').textContent = TRACKS[ti].title; el.querySelectorAll('.tl button').forEach((b, j) => b.classList.toggle('on', j === ti)); }
  function toggle() { if (!TRACKS.length) return; if (!ready) load(0); au.paused ? au.play().catch(() => {}) : au.pause(); }
  au.onplay = () => { el.classList.add('playing'); $('#pl').textContent = '❚❚'; };
  au.onpause = () => { el.classList.remove('playing'); $('#pl').textContent = '▶'; };
  au.onended = () => { load(ti + 1); au.play().catch(() => {}); };
  au.ontimeupdate = () => { $('#pc').textContent = fmt(au.currentTime); $('#pd').textContent = fmt(au.duration); $('#pb i').style.width = (au.duration ? au.currentTime / au.duration * 100 : 0) + '%'; };
  $('#pb').onclick = e => { if (au.duration) au.currentTime = au.duration * (e.offsetX / e.currentTarget.clientWidth); };
  $('#pl').onclick = toggle;
  $('#pp').onclick = () => { if (TRACKS.length) { load(ti - 1); au.play().catch(() => {}); } };
  $('#pn').onclick = () => { if (TRACKS.length) { load(ti + 1); au.play().catch(() => {}); } };
  el.querySelectorAll('.tl button').forEach(b => b.onclick = () => { load(+b.dataset.t); au.play().catch(() => {}); });
  $('.pbtn').onclick = () => el.classList.add('open');
  $('.px').onclick = () => el.classList.remove('open');
})();
