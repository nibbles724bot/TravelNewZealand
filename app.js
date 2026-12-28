const $ = (s) => document.querySelector(s);
const phone = matchMedia('(max-width: 860px)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const glide = () => (calm.matches ? 'auto' : 'smooth');

// 愛心和勾選只存在自己的瀏覽器
const load = (key) => { try { return new Set(JSON.parse(localStorage.getItem(key)) || []); } catch { return new Set(); } };
const save = (key, set) => { try { localStorage.setItem(key, JSON.stringify([...set])); } catch { /* 私密模式不能儲存 */ } };
const hearts = load('nz-hearts');
const done = load('nz-todo');
for (const id of hearts) if (!WISHES.some((w) => w.id === id)) hearts.delete(id);

/* 夢想 */
function drawHearts(fresh) {
  $('#meadow').innerHTML = meadow(hearts.size, fresh, phone.matches);
  $('#count').textContent = hearts.size ? `加了 ${hearts.size} 顆心，草地上有 ${hearts.size + 1} 隻羊。` : '喜歡就點愛心，草地上會多一隻羊。';
}
const thumb = (id) => `<img src="photos/${id}-s.webp" alt="" loading="lazy" decoding="async">`;
const shot = (id, inner = thumb(id)) => `<button type="button" class="shot" data-photo="${id}" aria-label="放大照片：${PHOTOS[id].cap}">${inner}</button>`;
$('#wishes').innerHTML = WISHES.map((w) => `<li>${shot(w.photo)}
  <button class="heart" type="button" data-id="${w.id}" aria-pressed="${hearts.has(w.id)}" aria-label="想做：${w.name}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27S4 20 4 11.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 12 3.5C28 20 16 27 16 27z"/></svg></button>
  <h3>${w.name}</h3><p>${w.cost}</p><a href="#day-${w.day}" aria-label="第 ${w.day} 天：${w.name}">第 ${w.day} 天</a></li>`).join('');
$('#wishes').addEventListener('click', (e) => {
  const b = e.target.closest('.heart');
  if (!b) return;
  const on = !hearts.has(b.dataset.id);
  hearts[on ? 'add' : 'delete'](b.dataset.id);
  b.setAttribute('aria-pressed', on);
  save('nz-hearts', hearts);
  drawHearts(on);
});
drawHearts(false);

/* 行程 */
const pager = $('#pager');
$('#chips').innerHTML = DAYS.map((d, i) => `<button type="button" data-day="${i + 1}" aria-label="第 ${i + 1} 天">${i + 1}</button>`).join('');
pager.innerHTML = DAYS.map((d, i) => `<article class="day" id="day-${i + 1}" aria-labelledby="t-${i + 1}">
  ${d.photos ? `<div class="art photo">${shot(d.photos[0], `<img src="photos/${d.photos[0]}.webp" alt="" ${i > 1 ? 'loading="lazy"' : ''} decoding="async">`)}${photoGrass}</div>` : `<div class="art">${dayArt(d)}</div>`}
  <div class="text"><p class="nth">第 ${i + 1} 天</p><h3 id="t-${i + 1}">${d.title}</h3>
  <ul class="plan">${d.plan.map((p) => `<li>${p}</li>`).join('')}</ul>
  <p class="tip">${d.tip}</p>
  <dl class="facts"><div><dt>過夜</dt><dd>${d.stay}</dd></div><div><dt>開車</dt><dd>${d.drive || '不用開'}</dd></div></dl></div>
  ${d.photos?.length > 1 ? `<ul class="shots">${d.photos.slice(1).map((id) => `<li>${shot(id)}<span>${PHOTOS[id].cap}</span></li>`).join('')}</ul>` : ''}</article>`).join('');
let current = 0;
// 網址和分頁標題跟著目前看的地方走，複製網址就能分享那一天
const BASE_TITLE = document.title;
function showUrl(hash, title = BASE_TITLE) {
  if (location.hash !== hash) history.replaceState(history.state, '', hash || location.pathname + location.search);
  document.title = title;
}
const dayUrl = (n) => showUrl(`#day-${n}`, `第 ${n} 天 ${DAYS[n - 1].title}｜${BASE_TITLE}`);
const onDays = () => $('#days').classList.contains('active');
// 天數列平常不動，只有選到邊緣時才移一點，讓前後一天也看得到
function keepVisible(b) {
  const bar = $('#chips');
  const room = b.offsetWidth + 26;
  if (b.offsetLeft - room < bar.scrollLeft) bar.scrollLeft = b.offsetLeft - room;
  else if (b.offsetLeft + b.offsetWidth + room > bar.scrollLeft + bar.clientWidth) bar.scrollLeft = b.offsetLeft + b.offsetWidth + room - bar.clientWidth;
}
function markDay(n) {
  if (n === current) return;
  current = n;
  if (onDays()) dayUrl(n);
  ready(n - 1);
  ready(n + 1);
  for (const b of $('#chips').children) {
    const on = +b.dataset.day === n;
    on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
    if (on) keepVisible(b);
  }
}
// 先把那天的照片準備好，切過去才不會閃；最多等 0.4 秒
function ready(n) {
  const img = DAYS[n - 1] && $(`#day-${n} .photo img`);
  if (!img) return Promise.resolve();
  img.loading = 'eager';
  return Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 400))]);
}
let turn = 0;
function jump(n) {
  turn += 1;
  $(`#day-${n}`).scrollTop = 0;
  pager.scrollTo({ left: (n - 1) * pager.clientWidth, behavior: 'instant' });
  markDay(n);
  if (onDays()) dayUrl(n);
}
// 手機點天數：照片好了就直接換，不做動畫
async function switchTo(n) {
  if (n === current) return;
  const mine = ++turn;
  await ready(n);
  if (mine !== turn) return;
  jump(n);
}
function goDay(n, behavior = glide()) {
  if (phone.matches) return jump(n);
  $(`#day-${n}`).scrollIntoView({ behavior });
  markDay(n);
  dayUrl(n);
}
$('#chips').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) switchTo(+b.dataset.day); });
pager.addEventListener('scroll', () => { if (phone.matches && pager.clientWidth) markDay(Math.round(pager.scrollLeft / pager.clientWidth) + 1); }, { passive: true });

markDay(1);

/* 地圖 */
const at = (s) => [(s.lon - 166) * 45.3, (-34 - s.lat) * 60];
const VIEWS = { south: { box: '0 494 380 270', k: 1 }, all: { box: '-60 -10 700 840', k: 2 } };
const line = (names) => names.map((n, i) => (i ? 'L' : 'M') + at(STOPS.find((s) => s.name === n)).join(' ')).join('');
let picked = 0;
let zoom = 'south';
function drawMap() {
  const { box, k } = VIEWS[zoom];
  const [qx, qy] = at(STOPS[6]);
  const [ax, ay] = at(STOPS[8]);
  $('#nz').setAttribute('viewBox', box);
  $('#nz').innerHTML = `<path d="${NZ_PATH}" class="land" stroke-width="${3 * k}"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${3.5 * k}">
  <path d="M${qx} ${qy}Q${qx + 60} ${ay + 120} ${ax} ${ay}" stroke="#7a68c4" stroke-dasharray="${9 * k} ${7 * k}"/>
  <path d="${line(['皇后鎮', '米爾福德峽灣'])}" stroke="#2f8a9c" stroke-dasharray="0.1 ${6.5 * k}"/>
  <path d="${line(STOPS.slice(0, 7).map((s) => s.name))}" stroke="#ef6f8f"/></g>
  ${STOPS.map((s, i) => `<g class="pin" role="button" tabindex="0" data-i="${i}" aria-label="${s.name}" aria-pressed="${i === picked}" transform="translate(${at(s)}) scale(${k})"><circle class="hit" r="15"/><circle class="dot" r="7.5"/>${zoom === 'all' && ![0, 6, 8].includes(i) ? '' : `<text x="${s.dx}" y="${s.dy}" text-anchor="${s.a}">${s.name}</text>`}</g>`).join('')}`;
  document.querySelectorAll('[data-zoom]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.zoom === zoom));
  const s = STOPS[picked];
  $('#stop').innerHTML = `<div class="stop-photo">${shot(s.photo)}</div><h3>${s.name}</h3><p>${s.text}</p><p class="links">${s.days.map((d) => `<a href="#day-${d}">第 ${d} 天</a>`).join('')}</p>
  <div class="step"><button type="button" data-step="-1" ${picked ? '' : 'disabled'}>上一站</button><button type="button" data-step="1" ${picked < STOPS.length - 1 ? '' : 'disabled'}>下一站</button></div>`;
}
function pick(i) {
  picked = i;
  if (STOPS[i].name === '奧克蘭') zoom = 'all';
  drawMap();
}
$('#nz').addEventListener('click', (e) => { const p = e.target.closest('.pin'); if (p) pick(+p.dataset.i); });
$('#nz').addEventListener('keydown', (e) => {
  const p = e.target.closest('.pin');
  if (!p || (e.key !== 'Enter' && e.key !== ' ')) return;
  e.preventDefault();
  pick(+p.dataset.i);
  $(`.pin[data-i="${picked}"]`).focus();
});
$('#stop').addEventListener('click', (e) => {
  const b = e.target.closest('[data-step]');
  if (!b) return;
  const { step } = b.dataset;
  if (picked === STOPS.length - 1) zoom = 'south';
  pick(picked + +step);
  ($(`[data-step="${step}"]:not(:disabled)`) || $('[data-step]:not(:disabled)')).focus();
});
$('.seg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { zoom = b.dataset.zoom; drawMap(); } });
drawMap();

/* 準備 */
$('#todo').innerHTML = TODO.map(([id, name, note]) => `<li><label><input type="checkbox" value="${id}" ${done.has(id) ? 'checked' : ''}><span><b>${name}</b>${note ? `<small>${note}</small>` : ''}</span></label></li>`).join('');
$('#todo').addEventListener('change', (e) => { done[e.target.checked ? 'add' : 'delete'](e.target.value); save('nz-todo', done); });

/* 預算 */
const flipped = load('nz-budget-flip'); // 只記和預設不一樣的勾選
const PEOPLE = ['1', '2', '3', '4'];
let people = +([...load('nz-people')].find((n) => PEOPLE.includes(n)) || 2);
const PER = { person: '每人', room: '每間', car: '每台' };
const counted = (b) => b.pick === undefined || b.pick !== flipped.has(b.id);
const range = (cur, a, z) => `${cur}${a.toLocaleString('en-US')}${a === z ? '' : `–${z.toLocaleString('en-US')}`}`;
const hundred = (n) => Math.round(n / 100) * 100;
// 每一項先換成台幣、取到百位再加總，這樣明細和總額對得起來
function cost(b) {
  const n = { person: people, room: Math.ceil(people / 2), car: 1 }[b.per] * (b.cur === 'NZ$' ? RATE : 1);
  return [hundred(b.min * n), hundred(b.max * n)];
}
function drawBudget() {
  const sum = BUDGET.filter(counted).map(cost).reduce(([a, z], [x, y]) => [a + x, z + y], [0, 0]);
  $('#total').innerHTML = `<p>${people === 1 ? '一個人' : `${people} 個人`}大約</p><b>${range('NT$', ...sum)}</b>${people > 1 ? `<p>平均每人 ${range('NT$', ...sum.map((n) => hundred(n / people)))}</p>` : ''}`;
  for (const b of BUDGET) $(`#c-${b.id}`).textContent = range('NT$', ...cost(b));
  for (const b of $('#people').children) b.setAttribute('aria-pressed', +b.value === people);
}
const costText = (b) => `<span><b>${b.name}</b><small>${PER[b.per]} ${range(b.cur, b.min, b.max)}${b.note ? `，${b.note}` : ''}</small></span><strong id="c-${b.id}"></strong>`;
$('#people').innerHTML = PEOPLE.map((n) => `<button type="button" value="${n}" aria-label="${n} 個人">${n}</button>`).join('');
$('#costs').innerHTML = BUDGET.filter((b) => b.pick === undefined).map((b) => `<li>${costText(b)}</li>`).join('');
$('#extras').innerHTML = BUDGET.filter((b) => b.pick !== undefined).map((b) => `<li><label><input type="checkbox" value="${b.id}" ${counted(b) ? 'checked' : ''}>${costText(b)}</label></li>`).join('');
$('#budget-note').textContent = `紐幣用 1 比 ${RATE} 換算。住宿兩人一間，車子大家共用一台。沒算保險、網路、市區交通、停車和購物。`;
$('#people').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  people = +b.value;
  save('nz-people', [b.value]);
  drawBudget();
});
$('#extras').addEventListener('change', (e) => {
  const { value: id, checked } = e.target;
  flipped[checked === BUDGET.find((b) => b.id === id).pick ? 'delete' : 'add'](id);
  save('nz-budget-flip', flipped);
  drawBudget();
});
drawBudget();

$('#credits').innerHTML = Object.values(PHOTOS).map((p) => `<li><a href="${p.page}" target="_blank" rel="noopener">${p.cap}</a>，${p.by}，${p.licurl ? `<a href="${p.licurl}" target="_blank" rel="noopener">${p.lic}</a>` : p.lic}</li>`).join('') + '<li>照片都來自 Wikimedia Commons，已縮小並轉檔。</li>';

/* 看大圖：同一天的照片可以接著翻 */
const viewer = $('#viewer');
let album = [];
let shown = 0;
function showPhoto(i) {
  shown = (i + album.length) % album.length;
  const p = PHOTOS[album[shown]];
  Object.assign($('#v-img'), { src: `photos/${album[shown]}.webp`, width: p.w, height: p.h, alt: p.cap });
  $('#v-cap').textContent = p.cap;
  $('#v-by').textContent = `攝影：${p.by}，${p.lic}`;
  viewer.querySelector('.step').hidden = album.length < 2;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-photo]');
  if (!b) return;
  const day = b.closest('.day');
  album = day ? DAYS[day.id.slice(4) - 1].photos : b.closest('#wishes') ? WISHES.map((w) => w.photo) : STOPS.map((s) => s.photo);
  showPhoto(album.indexOf(b.dataset.photo));
  viewer.showModal();
});
viewer.addEventListener('click', (e) => {
  const turn = e.target.closest('[data-turn]');
  if (turn) showPhoto(shown + +turn.dataset.turn);
  else if (e.target === viewer || e.target.closest('[data-close]')) viewer.close();
});
viewer.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') showPhoto(shown + (e.key === 'ArrowLeft' ? -1 : 1)); });
let touchX = null;
viewer.addEventListener('touchstart', (e) => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
viewer.addEventListener('touchend', (e) => {
  const dx = touchX === null ? 0 : e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50 && album.length > 1) showPhoto(shown + (dx < 0 ? 1 : -1));
});

/* 分頁：手機一次顯示一頁，電腦是一整頁往下捲 */
const tabs = [...document.querySelectorAll('.tabs a')];
const views = [...document.querySelectorAll('.view')];
const mark = (id) => tabs.forEach((a) => (a.hash === `#${id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
function route(first) {
  const day = +(location.hash.match(/^#day-(\d+)$/)?.[1] || 0);
  const id = DAYS[day - 1] ? 'days' : views.find((v) => `#${v.id}` === location.hash)?.id || 'home';
  views.forEach((v) => v.classList.toggle('active', v.id === id));
  mark(id);
  if (id !== 'days') showUrl(id === 'home' && !location.hash ? '' : `#${id}`);
  if (id === 'days') DAYS.forEach((_, i) => ready(i + 1));
  if (DAYS[day - 1]) goDay(day, first === true || phone.matches ? 'auto' : glide());
  else if (phone.matches && id === 'days') goDay(current, 'auto');
}
addEventListener('hashchange', route);
phone.addEventListener('change', () => { drawHearts(false); route(true); });
addEventListener('resize', () => { if (phone.matches && $('#days').classList.contains('active')) goDay(current, 'auto'); });
// 電腦版往下捲：畫面中間是哪一段、哪一天，網址就是哪個
const middle = { rootMargin: '-45% 0px -54% 0px' };
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (phone.matches || !e.isIntersecting) return;
  mark(e.target.id);
  if (e.target.id !== 'days') showUrl(e.target.id === 'home' ? '' : `#${e.target.id}`);
}), middle);
views.forEach((v) => spy.observe(v));
const daySpy = new IntersectionObserver((es) => es.forEach((e) => {
  if (phone.matches || !e.isIntersecting) return;
  const n = +e.target.id.slice(4);
  markDay(n);
  dayUrl(n);
}), middle);
document.querySelectorAll('.day').forEach((d) => daySpy.observe(d));
route(true);

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
