/* ============================================================
 * 文件：js/profile.js 个人中心脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07
 * 功能：登录态校验（未登录跳转）、用户信息、退出登录（本地存储）
 * ============================================================ */
'use strict';

async function loadProfile() {
  /* 登录态校验：token 失效/未登录跳转登录页 */
  const r = await wanAPI.get('/api/user/profile');
  if (r.code === 401) {
    location.href = 'login.html';
    return;
  }
  if (r.code !== 0) return;
  const u = r.data;
  document.getElementById('wanName').textContent = u.nickname || u.username;
  document.getElementById('wanRole').textContent = u.role === 'admin' ? '管理员 · ' + u.username : '普通用户 · ' + u.username;
  document.getElementById('wanAvatar').src = u.avatar || 'images/avatar-01.svg';
  if (u.role === 'admin') {
    document.getElementById('wanAdminLink').style.display = '';
  }
}
loadProfile();

/* 统计数据（真实接口） */
(async () => {
  const r = await wanAPI.get('/api/admin/stat/overview');
  if (r.code !== 0) return;
  const stats = document.getElementById('wanStats').children;
  stats[0].querySelector('b').textContent = r.data.articles;
  stats[1].querySelector('b').textContent = r.data.comments;
  stats[2].querySelector('b').textContent = r.data.users;
})();

/* 退出登录：清除本地存储（本地存储效果） */
document.getElementById('wanLogout').addEventListener('click', () => {
  wanAuth.logout();
  location.href = 'login.html';
});
