/* ACID TM® — portfolio. To add or change work, edit the DATA section only. */

/* ===== DATA ===== */
const IG = 'https://www.instagram.com/adywasonaroll/';
const EMAIL = ''; // put your email here, e.g. 'you@example.com'
const CREDIT = 'CONCEPTUALISED · SHOT · DESIGNED · EDITED BY ADY';

// Work that shows through the big ADY letters on the home page
const HERO = ['img/photo-4.jpg', 'img/cover-creativity.jpg', 'img/design-1.jpg', 'img/photo-3.jpg', 'img/rome.jpg', 'img/design-5.jpg', 'img/photo-5.jpg', 'img/design-4.jpg'];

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
  { src: 'img/photo-4.jpg', set: 'color', alt: 'Flames and sparks rising from a metal fire bowl' },
  { src: 'img/photo-5.jpg', set: 'color', alt: 'A street sweeper in a green shirt sweeping fallen leaves' },
  { src: 'img/jaipur-1.jpg', set: 'jaipur', alt: 'A red-lit gateway at night beside a traffic light' },
  { src: 'img/jaipur-2.jpg', set: 'jaipur', alt: 'Sunlight through a carved stone lattice window above a busy street' },
  { src: 'img/jaipur-3.jpg', set: 'jaipur', alt: 'Painted wooden doors in an arched frame behind a green bench' },
  { src: 'img/jaipur-4.jpg', set: 'jaipur', alt: 'An ornate palace tower and balcony against a grey sky' },
  { src: 'img/jaipur-5.jpg', set: 'jaipur', alt: 'Black and white view of a rooftop wall with a tower in the distance' },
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
const sets = [['bw', 'Black & White'], ['color', 'Colour'], ['jaipur', 'Jaipur']];

/* ===== PAGES ===== */
const pad = n => String(n).padStart(2, '0');
const lbBtn = p => `<button data-lb="${p.src}" aria-label="View larger: ${p.alt}"><img src="${p.src}" alt="${p.alt}" loading="lazy"></button>`;
const head = (t, c) => `<div class="head"><h1 class="page">${t}</h1><span class="mono cap">${c}</span></div>`;
const tagOf = v => v.tag ? `<span class="tag">${v.tag}</span>` : '';

function home() {
  const b = (n, t, c, h, img) => `<a class="block" href="${h}"><span class="mono">${n}</span><div class="im"><img src="${img}" alt="" loading="lazy"></div><h2>${t}</h2><span class="mono">${pad(c)} ENTRIES →</span></a>`;
  return `<header class="hero"><h1 class="sr">ADY</h1><canvas id="adycv" aria-hidden="true"></canvas><div class="band">FILMMAKER · PHOTOGRAPHER · DESIGNER</div><div class="hint mono cap">SCROLL ↓</div></header>
  <section id="work" class="wrap" style="padding-top:24px"><div class="blocks">
  ${b('01', 'VIDEOGRAPHY', videos.length, '#/videography', videos[2].cover)}
  ${b('02', 'PHOTOGRAPHY', photos.length, '#/photography', photos[0].src)}
  ${b('03', 'DESIGN', designs.length, '#/design', designs[0].src)}</div>
  <a class="bcdbar" href="#/bcd"><b>BCD</b><span class="mono">BUREAU OF CINEMATIC DESIGN</span><strong style="font-size:22px">IDEAS FIND PEOPLE. PEOPLE MAKE THINGS. →</strong></a></section>`;
}
function vlist() {
  const f = videos.find(v => v.featured) || videos[0];
  const card = (v, big) => `<a class="card${big ? ' big' : ''}" href="#/videography/${v.slug}"><img src="${v.cover}" alt="Cover frame from ${v.title}" loading="lazy"><div class="t">${v.title}</div><div class="mono cap">${v.n} ${tagOf(v)}</div></a>`;
  return `<main class="wrap">${head('Videography', pad(videos.length) + ' ENTRIES')}<div class="grid2">${card(f, true)}${videos.filter(v => v !== f).map(v => card(v)).join('')}</div></main>`;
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
    return `<section class="set"><h2>${pad(i + 1)} ${t}</h2>${p.length ? `<div class="photos">${p.map(lbBtn).join('')}</div>` : '<div class="ph mono">PHOTOS TO BE ADDED</div>'}</section>`;
  }).join('')}</main>`;
}
const dlist = () => `<div class="dpage"><div class="wrap"><div class="bgword" aria-hidden="true">DESIGN</div><h1 class="sr">Design</h1>
  <p class="mono" style="margin-bottom:8px">${pad(designs.length)} POSTERS</p>
  <div class="collage">${designs.map(d => `<button class="po" data-lb="${d.src}" aria-label="View larger: ${d.alt}"><img src="${d.src}" alt="${d.alt}" loading="lazy"></button>`).join('')}</div></div></div>`;

function about() {
  return `<main><div class="wrap"><div class="about2"><div class="left"><h1 class="page">About</h1>
  <p>I make films, photographs and designs. I shoot, edit and design my own work, and I’m still working out what it all adds up to.</p>
  <p>I’m interested in where storytelling meets visual experiments, and in making things that don’t have to ask permission.</p>
  <p>Creativity should stay personal and experimental, not shaped by formulas or expectations.</p></div>
  <button data-lb="img/rome.jpg" aria-label="View larger: Rome poster"><img src="img/rome.jpg" alt="Poster: Rome wasn’t built in a day, neither will I be. Ady, filmmaker, photographer, designer, in the making."></button></div></div>
  <div class="band2" style="margin-top:80px"><div class="wrap"><p>Creativity has been corporatized. Take it back.</p><p class="mono" style="margin-top:24px">Expression is not a product.</p></div></div>
  <section class="wrap"><div class="head"><span class="mono">ACHIEVEMENTS</span></div>
  <div class="ach"><b>DRISHYAM</b><div>Photography competition, JCC College. Winner. <a href="#/photography" style="color:var(--green)">Winning photograph: Teekhi Sabzi ↗</a></div></div>
  <div class="ach"><b>WTF STOP</b><div>Reel-making competition by Invictus, Sri Guru Gobind Singh College (online). Winner. <a href="#/videography/creativity" style="color:var(--green)">Winning reel: Creativity ↗</a></div></div></section></main>`;
}
function bcd() {
  return `<main class="wrap"><div style="margin-top:112px"><img src="img/bcd-logo.jpg" alt="BCD logo" style="width:200px;margin:0 auto 24px;border:1px solid var(--grey)"><h1 class="page" style="margin:0;font-size:clamp(32px,6vw,72px)">Bureau of Cinematic Design</h1><p class="mono" style="margin-top:12px">IDEAS FIND PEOPLE. PEOPLE MAKE THINGS.</p></div>
  <section style="padding-bottom:24px"><p style="max-width:62ch;margin:0 auto">A Delhi-based creative collective of about 20 people: filmmakers, photographers, designers and editors. BCD connects creative people, shares project ideas and pitches, helps people find collaborators and runs creative competitions.</p></section>
  <div class="strip">${bcdPosters.map(p => `<button data-lb="${p[0]}" style="background:none;border:0;cursor:zoom-in"><img src="${p[0]}" alt="${p[1]}" loading="lazy"></button>`).join('')}</div>
  <section>${head('Activities', '')}
  ${competitions.map((c, i) => `<h2 class="mono" style="font-size:14px;margin-bottom:12px">${pad(i + 1)} ${c.title}</h2><div class="ent">${[c.poster, ...c.entries].map(s => `<button data-lb="${s}" style="background:none;border:0;cursor:zoom-in"><img src="${s}" alt="${c.title}" loading="lazy"></button>`).join('')}</div>`).join('')}
  <h2 class="mono" style="font-size:14px;margin-bottom:12px">03 DOUBLE EXPOSURE COLLABORATION</h2>
  <p style="max-width:62ch;margin:0 auto 16px">After a group discussion, two members collaborated on a double-exposure photograph, published on BCD’s Instagram.</p><div class="ph mono">IMAGE TO BE ADDED</div></section></main>`;
}
function contact() {
  return `<main class="wrap"><h1 class="page">Contact</h1><div class="mono" style="font-size:16px;line-height:2.2">
  <div>INSTAGRAM <a href="${IG}" target="_blank" rel="noopener" style="color:var(--green)">@adywasonaroll ↗</a></div>
  <div>EMAIL ${EMAIL ? `<a href="mailto:${EMAIL}" style="color:var(--green)">${EMAIL}</a>` : '<span class="cap">[TO BE ADDED]</span>'}</div>
  <div>OTHER LINKS <span class="cap">[TO BE ADDED]</span></div></div></main>`;
}
const footer = () => `<footer class="mono"><span>© ACID TM® — STILL IN THE MAKING.</span><span class="cap">CREATIVITY WITHOUT PERMISSION.</span></footer>`;

/* ===== GLITCH ADY (letters filled with your work) ===== */
let heroStop = null;
function heroStart() {
  if (heroStop) { heroStop(); heroStop = null; }
  const cv = document.getElementById('adycv');
  if (!cv) return;
  const ctx = cv.getContext('2d'), off = document.createElement('canvas'), o = off.getContext('2d');
  const imgs = HERO.map(s => { const i = new Image(); i.src = s; return i; });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, d, fs, bx, by, bw, bh, idx = 0, tSwap = performance.now(), tDraw = 0, burst = 0, raf = 0, dead = false;
  const F = s => s + 'px "Archivo Black"';
  function size() {
    d = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = off.width = W * d; cv.height = off.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0); o.setTransform(d, 0, 0, d, 0, 0);
    ctx.font = F(100); fs = 100 * W / ctx.measureText('ADY').width * 0.985;
    ctx.font = o.font = F(fs);
    const m = ctx.measureText('ADY'); bw = m.width; bh = m.actualBoundingBoxAscent; bx = (W - bw) / 2; by = H / 2 + bh / 2;
  }
  function draw() {
    const im = imgs[idx];
    o.clearRect(0, 0, W, H); o.globalCompositeOperation = 'source-over'; o.fillStyle = '#fff'; o.fillText('ADY', bx, by);
    o.globalCompositeOperation = 'source-in';
    if (im.complete && im.naturalWidth) {
      const s = Math.max(bw / im.naturalWidth, bh / im.naturalHeight) * 1.2, w = im.naturalWidth * s, h = im.naturalHeight * s, j = burst ? (Math.random() - .5) * 70 : 0;
      o.drawImage(im, bx + (bw - w) / 2 + j, by - bh + (bh - h) / 2, w, h);
    } else { o.fillStyle = '#B8FF00'; o.fillRect(0, 0, W, H); }
    o.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    const dx = burst ? 10 + Math.random() * 16 : 4;
    ctx.fillStyle = '#8B5CF6'; ctx.fillText('ADY', bx - dx, by);
    ctx.fillStyle = '#B8FF00'; ctx.fillText('ADY', bx + dx, by + (burst ? Math.random() * 6 - 3 : 0));
    ctx.drawImage(off, 0, 0, W, H);
    if (burst) for (let k = 0; k < 7; k++) {
      const sy = by - bh + Math.random() * bh, sh = 4 + Math.random() * 30;
      ctx.drawImage(cv, 0, sy * d, cv.width, sh * d, (Math.random() - .5) * 90, sy, W, sh);
    }
  }
  function tick(now) {
    if (dead) return; raf = requestAnimationFrame(tick);
    if (now - tDraw < 70) return; tDraw = now;
    if (now - tSwap > 1100) { idx = (idx + 1) % imgs.length; tSwap = now; burst = 8; }
    else if (!burst && Math.random() < .05) burst = 2;
    if (burst) burst--;
    draw();
  }
  const onResize = () => { size(); draw(); };
  window.addEventListener('resize', onResize);
  heroStop = () => { dead = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  (document.fonts ? document.fonts.load(F(100), 'ADY') : Promise.resolve()).then(() => {
    if (dead) return; size(); draw();
    imgs[0].onload = () => { if (!dead) draw(); };
    if (!still) raf = requestAnimationFrame(tick);
  });
}

/* ===== ROUTER ===== */
const routes = { '': home, work: home, videography: vlist, photography: plist, design: dlist, about, bcd, contact };
const app = document.getElementById('app');

function render() {
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  const v = a === 'videography' && b && videos.find(x => x.slug === b);
  app.innerHTML = (v ? vdetail(v) : (routes[a] || home)()) + footer();
  document.title = (v ? v.title : a ? a.toUpperCase() : 'ADY') + ' — ACID TM®';
  if (a === 'work') document.getElementById('work').scrollIntoView(); else window.scrollTo(0, 0);
  heroStart();
  document.querySelectorAll('video').forEach(el => el.addEventListener('error', () => {
    if (el.dataset.failed) return; el.dataset.failed = 1; const s = el.getAttribute('src');
    el.insertAdjacentHTML('afterend', `<p class="ph mono" style="margin-top:12px">COULD NOT LOAD <a href="${s}" style="color:var(--green)">${s}</a>. CHECK THAT THE video FOLDER IS AT THE TOP OF THE REPOSITORY AND THE FILE NAME MATCHES EXACTLY.</p>`);
  }));
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-lb]');
  if (t) {
    const d = document.createElement('div');
    d.className = 'lb'; d.innerHTML = `<img src="${t.dataset.lb}" alt="">`;
    d.onclick = () => d.remove();
    document.body.appendChild(d);
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelector('.lb')?.remove(); });
window.addEventListener('hashchange', render);
render();
