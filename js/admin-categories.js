/* ============================================================
 * 文件：js/admin-categories.js 分类管理脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * 功能：列表 + 搜索 + 新增/编辑/删除
 * ============================================================ */
'use strict';

const tbody = document.getElementById('wcrTbody');
const modal = document.getElementById('wcrModal');
let editingId = 0;
let allData = [];

async function loadList() {
  const kw = document.getElementById('wcrKw').value.trim().toLowerCase();
  const r = await wcrAPI.get('/api/admin/category/list');
  if (r.code !== 0) return;
  allData = r.data.filter((c) => !kw || c.name.toLowerCase().includes(kw));
  tbody.innerHTML = allData.map((c) => `
    <tr>
      <td>${c.id}</td>
      <td>${wcrEsc(c.name)}</td>
      <td>${c.sort}</td>
      <td><button class="wcr_btn_edit" data-edit="${c.id}" data-name="${wcrEsc(c.name)}" data-sort="${c.sort}">编辑</button>
          <button class="wcr_btn_del" data-del="${c.id}">删除</button></td>
    </tr>`).join('') || '<tr><td colspan="5" style="text-align:center;color:#999;">暂无数据</td></tr>';
  bindRow();
}
function bindRow() {
  tbody.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', async () => {
      if (!confirm('删除分类不会删除文章，确认删除？')) return;
      const r = await wcrAPI.del('/api/admin/category/' + b.dataset.del);
      if (r.code === 0) loadList(); else alert(r.msg);
    });
  });
  tbody.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => {
      editingId = Number(b.dataset.edit);
      document.getElementById('wcrModalTitle').textContent = '编辑分类 #' + editingId;
      document.getElementById('mName').value = b.dataset.name;
      document.getElementById('mSort').value = b.dataset.sort;
      modal.classList.add('wcr_show');
    });
  });
}

document.getElementById('wcrAddBtn').addEventListener('click', () => {
  editingId = 0;
  document.getElementById('wcrModalTitle').textContent = '新增分类';
  document.getElementById('mName').value = '';
  document.getElementById('mSort').value = 0;
  modal.classList.add('wcr_show');
});
document.getElementById('mCancel').addEventListener('click', () => modal.classList.remove('wcr_show'));
document.getElementById('mSave').addEventListener('click', async () => {
  const name = document.getElementById('mName').value.trim();
  if (!name) { alert('分类名不能为空'); return; }
  const body = { name, sort: Number(document.getElementById('mSort').value) };
  const r = editingId
    ? await wcrAPI.put('/api/admin/category/' + editingId, body)
    : await wcrAPI.post('/api/admin/category/add', body);
  if (r.code === 0) {
    modal.classList.remove('wcr_show');
    loadList();
  } else { alert(r.msg); }
});
document.getElementById('wcrKw').addEventListener('input', loadList);

loadList();
