/* ============================================================
 * 文件：js/search.js 搜索页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * JS 效果：搜索接口调用、搜索历史（localStorage 本地存储）
 * ============================================================ */
'use strict';

const kwInput = document.getElementById('wcrKw');
const resultBox = document.getElementById('wcrResult');
const historyBox = document.getElementById('wcrHistory');
const HISTORY_KEY = 'wcr_search_history';

/* 搜索历史（本地存储） */
function getHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); }
  catch (e) { return []; }
}
function saveHistory(kw) {
  if (!kw) return;
  let h = getHistory().filter((x) => x !== kw);
  h.unshift(kw);
  h = h.slice(0, 8);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(h));
  renderHistory();
}
function renderHistory() {
  const h = getHistory();
  historyBox.innerHTML = h.length
    ? h.map((x) => `<span style="background:var(--wcr-bg);padding:5px 14px;border-radius:14px;font-size:13px;cursor:pointer;color:var(--wcr-text2);">${wcrEsc(x)}</span>`).join('')
    : '<span style="font-size:13px;color:#999;">暂无搜索历史</span>';
  historyBox.querySelectorAll('span[style*="cursor"]').forEach((s) => {
    s.addEventListener('click', () => { kwInput.value = s.textContent; doSearch(); });
  });
}
document.getElementById('wcrClearHistory').addEventListener('click', () => {
  localStorage.removeItem(HISTORY_KEY);
  renderHistory();
});

/* 搜索执行 */
async function doSearch() {
  const kw = kwInput.value.trim();
  if (!kw) { resultBox.innerHTML = '<div class="wcr_card" style="text-align:center;color:#999;">请输入关键词</div>'; return; }
  saveHistory(kw);
  const r = await wcrAPI.get('/api/article/search?kw=' + encodeURIComponent(kw));
  if (r.code !== 0) { resultBox.innerHTML = '<div class="wcr_card">' + r.msg + '</div>'; return; }
  const { total, list } = r.data;
  resultBox.innerHTML =
    `<div class="wcr_section" style="font-size:13px;color:#999;">找到 <b style="color:var(--wcr-red);">${total}</b> 篇与「${wcrEsc(kw)}」相关的文章</div>` +
    (list.map(wcrCardHTML).join('') || '<div class="wcr_card" style="text-align:center;color:#999;">没有找到相关文章</div>');
}
document.getElementById('wcrSearchBtn').addEventListener('click', doSearch);
kwInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });

/* URL 带关键词进入（从别页跳转） */
const urlKw = new URLSearchParams(location.search).get('kw');
if (urlKw) { kwInput.value = urlKw; }
renderHistory();
if (urlKw) { doSearch(); }
