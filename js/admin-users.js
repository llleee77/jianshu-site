/* ============================================================
 * 文件：js/admin-users.js 用户管理脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07
 * 功能：列表 + 搜索 + 分页 + 删除
 * ============================================================ */
'use strict';

const tbody = document.getElementById('wanTbody');
const pager = document.getElementById('wanPager');
let currentPage = 1;

async function loadList() {
  const kw = document.getElementById('wanKw').value.trim();
  const r = await wanAPI.get(`/api/admin/user/list?page=${currentPage}&size=8${kw ? '&kw=' + encodeURIComponent(kw) : ''}`);
  if (r.code !== 0) return;
  const { total, list } = r.data;
  tbody.innerHTML = list.map((u) => `
    <tr>
      <td>${u.id}</td>
      <td>${wanEsc(u.username)}</td>
      <td>${wanEsc(u.nickname)}</td>
      <td>${u.role === 'admin' ? '<span style="color:var(--wan-red)">管理员</span>' : '用户'}</td>
      <td>${(u.created_at || '').slice(0, 10)}</td>
      <td><button class="wan_btn_del" data-del="${u.id}" data-name="${wanEsc(u.username)}">删除</button></td>
    </tr>`).join('') || '<tr><td colspan="6" style="text-align:center;color:#999;">暂无数据</td></tr>';
  wanRenderPager(pager, total, currentPage, 8, (p) => { currentPage = p; loadList(); });
  bindRow();
}
function bindRow() {
  tbody.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', async () => {
      if (!confirm('确认删除用户 ' + b.dataset.name + '？')) return;
      const r = await wanAPI.del('/api/admin/user/' + b.dataset.del);
      if (r.code === 0) loadList(); else alert(r.message);
    });
  });
}
document.getElementById('wanKw').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { currentPage = 1; loadList(); }
});

loadList();
