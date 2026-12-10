/* ============================================================
 * 文件：js/list.js 列表页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * JS 效果：Tab 选项卡分类筛选、关键词过滤（input）、分页
 * ============================================================ */
'use strict';

let currentCid = 0;
let currentPage = 1;
let keyword = '';

const channel = document.getElementById('wcrChannel');
const listBox = document.getElementById('wcrArticleList');
const pager = document.getElementById('wcrPager');
const kwInput = document.getElementById('wcrKw');

async function loadCategories() {
  const r = await wcrAPI.get('/api/category/list');
  if (r.code !== 0) return;
  for (const c of r.data) {
    const s = document.createElement('span');
    s.textContent = c.name;
    s.dataset.cid = c.id;
    channel.appendChild(s);
  }
}
channel.addEventListener('click', (e) => {
  if (e.target.tagName !== 'SPAN') return;
  for (const s of channel.children) s.classList.remove('wcr_on');
  e.target.classList.add('wcr_on');
  currentCid = Number(e.target.dataset.cid) || 0;
  currentPage = 1;
  loadArticles();
});

/* 关键词过滤：input 事件实时过滤（前端过滤当前页） */
kwInput.addEventListener('input', () => {
  keyword = kwInput.value.trim().toLowerCase();
  applyFilter();
});
function applyFilter() {
  const cards = listBox.querySelectorAll('.wcr_card');
  cards.forEach((c) => {
    const title = c.querySelector('h3').textContent.toLowerCase();
    c.style.display = title.includes(keyword) ? '' : 'none';
  });
}

async function loadArticles() {
  const r = await wcrAPI.get(`/api/article/list?page=${currentPage}&size=5${currentCid ? '&cid=' + currentCid : ''}`);
  if (r.code !== 0) return;
  const { total, list } = r.data;
  document.getElementById('wcrTotalBadge').textContent = '共 ' + total + ' 篇';
  listBox.innerHTML = list.map((a) => wcrCardHTML(a, { thumb: true })).join('') || '<div class="wcr_card" style="text-align:center;color:#999;">暂无文章</div>';
  applyFilter();
  renderPager(total);
}
function renderPager(total) {
  const pages = Math.ceil(total / 5);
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
});

(async function init() {
  await loadCategories();
  await loadArticles();
})();
