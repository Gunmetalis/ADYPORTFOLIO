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
const photos = [
  { src: 'img/photo-1.jpg', alt: 'A wooden ladder lit against black' },
  { src: 'img/photo-2.jpg', alt: 'Black and white portrait of a vegetable vendor looking over his shoulder' },
  { src: 'img/photo-3.jpg', alt: 'A narrow shuttered alley with a strip of light' },
  { src: 'img/photo-4.jpg', alt: 'Flames and sparks rising from a metal fire bowl' },
  { src: 'img/photo-5.jpg', alt: 'A street sweeper in a green shirt sweeping fallen leaves' },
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

/* ===== PAGES ===== */
const pad = n => String(n).padStart(2, '0');
const lbBtn = (p, i) => `<button data-lb="${p.src}" aria-label="View larger: ${p.alt}"><img src="${p.src}" alt="${p.alt}" loading="lazy"></button>`;
const head = (t, c) => `<div class="head"><h1 class="page" style="margin:0">${t}</h1><span class="mono cap">${c}</span></div>`;
const tagOf = v => v.tag ? `<span class="tag">${v.tag}</span>` : '';

function home() {
  const b = (n, t, c, h, img) => `<a class="block" href="${h}"><span class="mono">${n}</span><img src="${img}" alt="" loading="lazy"><h2>${t}</h2><span class="mono">${pad(c)} ENTRIES →</span></a>`;
  return `<header class="hero"><h1><span id="ady">ADY</span></h1><div class="band">FILMMAKER · PHOTOGRAPHER · DESIGNER</div></header>
  <section id="work" class="wrap" style="padding-top:24px"><div class="blocks">
  ${b('01', 'VIDEOGRAPHY', videos.length, '#/videography', videos[2].cover)}
  ${b('02', 'PHOTOGRAPHY', photos.length, '#/photography', photos[0].src)}
  ${b('03', 'DESIGN', designs.length, '#/design', designs[0].src)}</div>
  <a class="bcdbar" href="#/bcd"><b>BCD</b><span><span class="mono">BUREAU OF CINEMATIC DESIGN</span><br><strong style="font-size:24px">IDEAS FIND PEOPLE. PEOPLE MAKE THINGS.</strong></span><span style="font-size:48px">→</span></a></section>`;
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
const plist = () => `<main class="wrap">${head('Photography', pad(photos.length) + ' IMAGES')}<div class="photos">${photos.map(lbBtn).join('')}</div></main>`;
const dlist = () => `<main class="wrap">${head('Design', pad(designs.length) + ' POSTERS')}<div class="pw">${designs.map(lbBtn).join('')}</div></main>`;

function about() {
  return `<main><div class="wrap about"><h1 class="page">About</h1>
  <p>I make films, photographs and designs. I shoot, edit and design my own work, and I’m still working out what it all adds up to.</p>
  <p>I’m interested in where storytelling meets visual experiments, and in making things that don’t have to ask permission.</p>
  <p>Creativity should stay personal and experimental, not shaped by formulas or expectations.</p></div>
  <div class="band2" style="margin-top:56px"><div class="wrap"><p>Creativity has been corporatized. Take it back.</p><p class="mono" style="font-size:14px;margin-top:24px;font-family:var(--mono)">Expression is not a product.</p></div></div>
  <section class="wrap"><div class="head"><span class="mono">ACHIEVEMENTS</span></div>
  <div class="ach"><b>DRISHYAM</b><div>Photography competition, JCC College. Winner. <a href="#/photography" style="color:var(--green)">Winning photograph: Teekhi Sabzi ↗</a></div></div>
  <div class="ach"><b>WTF STOP</b><div>Reel-making competition by Invictus, Sri Guru Gobind Singh College (online). Winner. <a href="#/videography/creativity" style="color:var(--green)">Winning reel: Creativity ↗</a></div></div></section></main>`;
}
function bcd() {
  return `<main class="wrap"><div style="display:flex;gap:32px;align-items:center;flex-wrap:wrap;margin-top:112px"><img src="img/bcd-logo.jpg" alt="BCD logo" style="width:200px;border:1px solid var(--grey)"><div><h1 class="page" style="margin:0;font-size:clamp(32px,6vw,72px)">Bureau of Cinematic Design</h1><p class="mono" style="margin-top:12px">IDEAS FIND PEOPLE. PEOPLE MAKE THINGS.</p></div></div>
  <section style="padding-bottom:24px"><p style="max-width:62ch">A Delhi-based creative collective of about 20 people: filmmakers, photographers, designers and editors. BCD connects creative people, shares project ideas and pitches, helps people find collaborators and runs creative competitions.</p></section>
  <div class="strip">${bcdPosters.map(p => `<button data-lb="${p[0]}" style="background:none;border:0;cursor:zoom-in"><img src="${p[0]}" alt="${p[1]}" loading="lazy"></button>`).join('')}</div>
  <section>${head('Activities', '')}
  ${competitions.map((c, i) => `<h2 class="mono" style="font-size:14px;margin-bottom:12px">${pad(i + 1)} ${c.title}</h2><div class="ent">${[c.poster, ...c.entries].map(s => `<button data-lb="${s}" style="background:none;border:0;cursor:zoom-in"><img src="${s}" alt="${c.title}" loading="lazy"></button>`).join('')}</div>`).join('')}
  <h2 class="mono" style="font-size:14px;margin-bottom:12px">03 DOUBLE EXPOSURE COLLABORATION</h2>
  <p style="max-width:62ch;margin-bottom:16px">After a group discussion, two members collaborated on a double-exposure photograph, published on BCD’s Instagram.</p><div class="ph mono">IMAGE TO BE ADDED</div></section></main>`;
}
function contact() {
  return `<main class="wrap"><h1 class="page">Contact</h1><div class="mono" style="font-size:16px;line-height:2.2">
  <div>INSTAGRAM <a href="${IG}" target="_blank" rel="noopener" style="color:var(--green)">@adywasonaroll ↗</a></div>
  <div>EMAIL ${EMAIL ? `<a href="mailto:${EMAIL}" style="color:var(--green)">${EMAIL}</a>` : '<span class="cap">[TO BE ADDED]</span>'}</div>
  <div>OTHER LINKS <span class="cap">[TO BE ADDED]</span></div></div></main>`;
}
const footer = () => `<footer class="mono"><span>© ACID TM® — STILL IN THE MAKING.</span><span class="cap">CREATIVITY WITHOUT PERMISSION.</span></footer>`;

/* ===== ROUTER ===== */
const routes = { '': home, work: home, videography: vlist, photography: plist, design: dlist, about, bcd, contact };
const app = document.getElementById('app');

function fit() {
  const s = document.getElementById('ady');
  if (!s) return;
  s.style.cssText = 'display:inline-block;font-size:100px';
  const w = s.getBoundingClientRect().width;
  if (w) s.style.fontSize = (100 * document.documentElement.clientWidth / w) + 'px';
}
function render() {
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  const v = a === 'videography' && b && videos.find(x => x.slug === b);
  app.innerHTML = (v ? vdetail(v) : (routes[a] || home)()) + footer();
  document.title = (v ? v.title : a ? a.toUpperCase() : 'ADY') + ' — ACID TM®';
  if (a === 'work') document.getElementById('work').scrollIntoView(); else window.scrollTo(0, 0);
  fit();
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
window.addEventListener('resize', fit);
if (document.fonts) document.fonts.ready.then(fit);
render();
