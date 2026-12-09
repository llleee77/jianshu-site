/* ============================================================
 * 文件：js/admin.js 后台公共脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * 功能：后台鉴权拦截（页面加载校验 token，未登录跳转登录页）、退出
 * ============================================================ */
'use strict';

/* 鉴权拦截：未登录或非管理员 → 跳转后台登录页 */
(async function guard() {
  /* 支持 URL 传 token（登录跳转携带），便于保持登录态 */
  const urlToken = new URLSearchParams(location.search).get('token');
  if (urlToken) {
    localStorage.setItem('wcr_token', urlToken);
    history.replaceState(null, '', location.pathname);
  }
  const r = await wcrAPI.get('/api/user/profile');
  if (r.code === 401 || r.data == null || r.data.role !== 'admin') {
    location.href = 'admin-login.html';
    return;
  }
  document.getElementById('wcrLogout').textContent = r.data.nickname + ' · 退出';
})();

document.getElementById('wcrLogout')?.addEventListener('click', (e) => {
  e.preventDefault();
  wcrAuth.logout();
  location.href = 'admin-login.html';
});

/* 分页渲染公共函数 */
function wcrRenderPager(el, total, page, size, onGo) {
  const pages = Math.ceil(total / size);
  let html = `<button ${page === 1 ? 'disabled' : ''} data-p="${page - 1}">‹</button>`;
  for (let i = 1; i <= pages; i++) {
    html += `<button class="${i === page ? 'wcr_on' : ''}" data-p="${i}">${i}</button>`;
  }
  html += `<button ${page === pages ? 'disabled' : ''} data-p="${page + 1}">›</button>`;
  el.innerHTML = pages > 1 ? html : '';
  el.querySelectorAll('button').forEach((b) => {
    b.addEventListener('click', () => { if (!b.disabled) onGo(Number(b.dataset.p)); });
  });
}
