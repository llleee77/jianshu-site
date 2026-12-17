/* ============================================================
 * 文件：js/index.js 首页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * JS 效果：1.轮播图 2.Tab 选项卡 3.滚动监听返回顶部 4.canvas 粒子 5.分页
 * ============================================================ */
'use strict';

/* ---------- 轮播图（接口渲染 + 自动播放 + 指示点切换） ---------- */
const banner = document.getElementById('wcrBannerList');
const dotsBox = document.getElementById('wcrBannerDots');
let cur = 0;
let bannerTotal = 0;
let timer = null;

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => goSlide(cur + 1), 3000);
}
function goSlide(n) {
  cur = (n + bannerTotal) % bannerTotal;
  banner.style.transform = `translateX(-${cur * 100}%)`;
  for (const d of dotsBox.children) d.classList.remove('wcr_on');
  if (dotsBox.children[cur]) dotsBox.children[cur].classList.add('wcr_on');
}

async function loadBanner() {
  const r = await wcrAPI.get('/api/banner');
  if (r.code !== 0 || !r.data.length) return;
  banner.innerHTML = r.data.map((b) =>
    `<a href="${b.link}"><img src="${b.image}" alt="轮播"></a>`
  ).join('');
  dotsBox.innerHTML = r.data.map((b, i) =>
    `<span class="${i === 0 ? 'wcr_on' : ''}" data-i="${i}"></span>`
  ).join('');
  bannerTotal = r.data.length;
  dotsBox.addEventListener('click', (e) => {
    if (e.target.tagName !== 'SPAN') return;
    clearInterval(timer);
    goSlide(Number(e.target.dataset.i));
    startTimer();
  });
  startTimer();
}

/* 触摸滑动切页 */
let startX = 0;
banner.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; clearInterval(timer); });
banner.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 40) goSlide(cur + (dx < 0 ? 1 : -1));
  startTimer();
});

/* ---------- canvas 粒子背景（动画：canvas + requestAnimationFrame） ---------- */
const cv = document.getElementById('wcrParticle');
const ctx = cv.getContext('2d');
function fitCanvas() {
  cv.width = cv.offsetWidth;
  cv.height = cv.offsetHeight;
}
fitCanvas();
window.addEventListener('resize', fitCanvas);
const particles = Array.from({ length: 36 }, () => ({
  x: Math.random() * cv.width, y: Math.random() * cv.height,
  vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6,
  r: 1 + Math.random() * 1.8
}));
function frame() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > cv.width) p.vx *= -1;
    if (p.y < 0 || p.y > cv.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fill();
  }
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 70) {
        ctx.strokeStyle = `rgba(255,255,255,${0.35 * (1 - d / 70)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
  }
  requestAnimationFrame(frame);
}
frame();

/* ---------- 频道 Tab（点击切换分类并加载列表） ---------- */
const channel = document.getElementById('wcrChannel');
let currentCid = 0;
let currentPage = 1;

async function loadCategories() {
  const r = await wcrAPI.get('/api/category/list');
  if (r.code !== 0) return;
  for (const c of r.data) {
    if (c.name === '读书') continue; // 真机频道已固定展示"读书"，避免重复
    const s = document.createElement('span');
    s.textContent = c.name;
    s.dataset.cid = c.id;
    channel.appendChild(s);
  }
  bindChannel();
}
function bindChannel() {
  channel.addEventListener('click', (e) => {
    const t = e.target.closest('span[data-cid]');
    if (!t) return;
    for (const s of channel.querySelectorAll('span[data-cid]')) s.classList.remove('wcr_on');
    t.classList.add('wcr_on');
    currentCid = Number(t.dataset.cid) || 0;
    currentSort = t.dataset.sort || '';
    currentPage = 1;
    loadArticles();
  });
}

/* ---------- 文章列表渲染 + 分页 ---------- */
const listBox = document.getElementById('wcrArticleList');
const pager = document.getElementById('wcrPager');
let currentSort = '';

async function loadArticles() {
  const r = await wcrAPI.get(`/api/article/list?page=${currentPage}&size=6${currentCid ? '&cid=' + currentCid : ''}${currentSort ? '&sort=' + currentSort : ''}`);
  if (r.code !== 0) return;
  const { total, list } = r.data;
  const hot = currentSort === 'views';
  listBox.innerHTML = list.map((a, i) =>
    wcrCardHTML(a, { rank: hot && currentPage === 1 && i < 3 ? i + 1 : 0, thumb: false })
  ).join('') || '<div class="wcr_card" style="text-align:center;color:#999;">该分类下暂无文章</div>';
  renderPager(total);
}
function renderPager(total) {
  const pages = Math.ceil(total / 4);
  let html = `<button ${currentPage === 1 ? 'disabled' : ''} data-p="${currentPage - 1}">‹</button>`;
  for (let i = 1; i <= pages; i++) {
    html += `<button class="${i === currentPage ? 'wcr_on' : ''}" data-p="${i}">${i}</button>`;
  }
  html += `<button ${currentPage === pages ? 'disabled' : ''} data-p="${currentPage + 1}">›</button>`;
  pager.innerHTML = pages > 1 ? html : '';
}
pager.addEventListener('click', (e) => {
  if (e.target.tagName !== 'BUTTON' || e.target.disabled) return;
  currentPage = Number(e.target.dataset.p);
  loadArticles();
  document.querySelector('.wcr_main').scrollIntoView({ behavior: 'smooth' });
});

/* ---------- 顶部内容 Tab（推荐/热榜） ---------- */
const contentTabs = document.getElementById('wcrContentTabs');
contentTabs.addEventListener('click', (e) => {
  if (e.target.tagName !== 'A' || !e.target.dataset.sort !== undefined) {
    if (e.target.tagName !== 'A') return;
  }
  if (!e.target.dataset.sort) return;
  for (const a of contentTabs.querySelectorAll('a[data-sort]')) a.classList.remove('wcr_on');
  e.target.classList.add('wcr_on');
  currentSort = e.target.dataset.sort;
  currentPage = 1;
  loadArticles();
});

/* ---------- 滚动监听：返回顶部 ---------- */
const backtop = document.getElementById('wcrBacktop');
window.addEventListener('scroll', () => {
  backtop.classList.toggle('wcr_show', window.scrollY > 120);
});
backtop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- 初始化 ---------- */
(async function init() {
  await loadBanner();
  await loadCategories();
  await loadArticles();
})();
