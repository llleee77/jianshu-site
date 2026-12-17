/* ============================================================
 * 文件：js/common.js 公共脚本
 * 项目：简书移动端网站（三级项目）· 高级网页设计I
 * 作者：万超然  学号：24001011008  时间：2026-12-10
 * 大模型：GLM（WorkBuddy）
 * 功能：fetch 封装、token 管理（登录态保持）、公共工具、卡片模板
 * ============================================================ */
'use strict';

const wcrAPI = {
  /* 统一请求：自动携带 token，401 统一拦截 */
  async request(url, options = {}) {
    const token = localStorage.getItem('wcr_token');
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (token) headers['Authorization'] = 'Bearer ' + token;
    try {
      const resp = await fetch(url, { ...options, headers });
      const json = await resp.json();
      // 前端约定：服务端返回的数据与错误信息输出到浏览器控制台
      if (json.code === 0) console.log('[wcr-api]', url, json.data);
      else console.error('[wcr-api]', url, 'code=' + json.code, json.msg);
      // 统一拦截：未登录时清除本地登录态
      if (json.code === 401) {
        localStorage.removeItem('wcr_token');
        localStorage.removeItem('wcr_user');
      }
      return json;
    } catch (err) {
      // 静态发布兜底（指导书路径）：本地后端不可达时（GitHub Pages 等），
      // 自动切换到内置数据（js/mock-data.js），保证在线链接可完整浏览
      const mock = (typeof wcrMock !== 'undefined') && wcrMock.route(url, options);
      if (mock) {
        console.warn('[wcr-api] 静态发布模式（使用内置数据兜底）:', url);
        return mock;
      }
      return { code: 1, msg: '网络错误：' + err.message, data: null };
    }
  },
  get(url) { return this.request(url); },
  post(url, body) { return this.request(url, { method: 'POST', body: JSON.stringify(body) }); },
  put(url, body) { return this.request(url, { method: 'PUT', body: JSON.stringify(body) }); },
  del(url) { return this.request(url, { method: 'DELETE' }); }
};

const wcrAuth = {
  /* 登录态保持：token 与用户信息存 localStorage */
  save(data) {
    localStorage.setItem('wcr_token', data.token);
    localStorage.setItem('wcr_user', JSON.stringify(data));
  },
  user() {
    try { return JSON.parse(localStorage.getItem('wcr_user') || 'null'); }
    catch (e) { return null; }
  },
  token() { return localStorage.getItem('wcr_token') || ''; },
  logout() {
    localStorage.removeItem('wcr_token');
    localStorage.removeItem('wcr_user');
  },
  isAdmin() { const u = this.user(); return !!u && u.role === 'admin'; }
};

/* HTML 转义，防注入 */
function wcrEsc(str) {
  return String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

/* 数字格式化（真机风格：3700 -> 3.7k） */
function wcrFormatNum(n) {
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, '') + 'w';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(n);
}

/* 时间格式化（相对） */
function wcrTimeAgo(t) {
  if (!t) return '';
  const d = new Date(t.replace(' ', 'T'));
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return '刚刚';
  if (diff < 3600) return Math.floor(diff / 60) + ' 分钟前';
  if (diff < 86400) return Math.floor(diff / 3600) + ' 小时前';
  return t.slice(0, 10);
}

/* 渲染文章卡片公共片段
 * opts.thumb：是否显示右侧封面缩略图（文章列表页用）
 * opts.rank  ：热榜序号徽标（1/2/3，首页热榜模式前三级用）
 */
function wcrCardHTML(a, opts = {}) {
  const rankHTML = opts.rank
    ? `<span class="wcr_rank wcr_rank_${opts.rank}">${opts.rank}</span>`
    : '';
  const titleHTML = opts.rank
    ? `<h3>${rankHTML}${wcrEsc(a.title)}</h3>`
    : `<h3>${wcrEsc(a.title)}</h3>`;
  const thumbHTML = opts.thumb
    ? `<img class="wcr_card_thumb" src="${a.cover}" alt="封面">`
    : '';
  return `<a class="wcr_card wcr_hover_lift" href="detail.html?id=${a.id}">
    <div class="wcr_card_row">
      <div class="wcr_card_main">
        ${titleHTML}
        <p>${wcrEsc(a.abstract)}</p>
        <div class="wcr_card_meta">
          <span class="wcr_meta_diamond"><i class="bi bi-gem"></i>${a.diamonds ? a.diamonds.toFixed(1) : '0.0'}</span>
          <span class="wcr_meta_name">${wcrEsc(a.author)}</span>
          <span>${wcrFormatNum(a.views)} 阅读</span>
          <span>${a.comments_count || 0} 评论</span>
          <span>${a.likes || 0} 赞</span>
          <span class="wcr_card_x">×</span>
        </div>
      </div>
      ${thumbHTML}
    </div>
  </a>`;
}

/* 全站未读徽标：从消息接口取未读数，填充所有 .wcr_badge */
(async function initBadges() {
  try {
    const r = await wcrAPI.get('/api/message/unread');
    if (r.code !== 0) return;
    const n = r.data.unread;
    document.querySelectorAll('.wcr_badge').forEach((b) => {
      if (n > 0) b.textContent = n;
      else b.style.display = 'none';
    });
  } catch (e) { /* 接口失败时保留默认徽标 */ }
})();
