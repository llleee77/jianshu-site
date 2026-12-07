/* ============================================================
 * 文件：js/admin-articles.js 文章管理脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07
 * 功能：列表 + 搜索 + 分页 + 新增/编辑（弹窗表单）+ 删除
 * ============================================================ */
'use strict';

const tbody = document.getElementById('wanTbody');
const pager = document.getElementById('wanPager');
const modal = document.getElementById('wanModal');
let currentPage = 1;
let editingId = 0;
let categories = [];

async function loadList() {
  const kw = document.getElementById('wanKw').value.trim();
  const r = await wanAPI.get(`/api/admin/article/list?page=${currentPage}&size=8${kw ? '&kw=' + encodeURIComponent(kw) : ''}`);
  if (r.code !== 0) return;
  const { total, list } = r.data;
  tbody.innerHTML = list.map((a) => `
    <tr>
      <td>${a.id}</td>
      <td>${wanEsc(a.title).slice(0, 18)}</td>
      <td>${wanEsc(a.category)}</td>
      <td>${wanEsc(a.author)}</td>
      <td class="wan_td_btns">
        <button class="wan_btn_edit" data-edit="${a.id}" data-title="${wanEsc(a.title)}" data-cat="${a.category_id}" data-author="${wanEsc(a.author)}">编辑</button>
        <button class="wan_btn_del" data-del="${a.id}">删除</button>
      </td>
    </tr>`).join('') || '<tr><td colspan="5" style="text-align:center;color:#999;">暂无数据</td></tr>';
  wanRenderPager(pager, total, currentPage, 8, (p) => { currentPage = p; loadList(); });
  bindRow();
}
function bindRow() {
  tbody.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', async () => {
      if (!confirm('确认删除该文章？')) return;
      const r = await wanAPI.del('/api/admin/article/' + b.dataset.del);
      if (r.code === 0) loadList(); else alert(r.message);
    });
  });
  tbody.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => {
      editingId = Number(b.dataset.edit);
      document.getElementById('wanModalTitle').textContent = '编辑文章 #' + editingId;
      document.getElementById('mTitle').value = b.dataset.title;
      document.getElementById('mCategory').value = b.dataset.cat;
      document.getElementById('mAuthor').value = b.dataset.author;
      modal.classList.add('wan_show');
    });
  });
}

async function loadCategories() {
  const r = await wanAPI.get('/api/admin/category/list');
  if (r.code !== 0) return;
  categories = r.data;
  document.getElementById('mCategory').innerHTML =
    categories.map((c) => `<option value="${c.id}">${wanEsc(c.name)}</option>`).join('');
}

/* 新增 */
document.getElementById('wanAddBtn').addEventListener('click', () => {
  editingId = 0;
  document.getElementById('wanModalTitle').textContent = '新增文章';
  document.getElementById('mTitle').value = '';
  document.getElementById('mAuthor').value = '万超然';
  modal.classList.add('wan_show');
});
document.getElementById('mCancel').addEventListener('click', () => modal.classList.remove('wan_show'));
document.getElementById('mSave').addEventListener('click', async () => {
  const title = document.getElementById('mTitle').value.trim();
  if (!title) { alert('标题不能为空'); return; }
  const body = {
    title,
    category_id: Number(document.getElementById('mCategory').value),
    author: document.getElementById('mAuthor').value.trim() || '万超然',
    abstract: document.getElementById('mAbstract').value.trim(),
    content: document.getElementById('mAbstract').value.trim()
  };
  const r = editingId
    ? await wanAPI.put('/api/admin/article/' + editingId, body)
    : await wanAPI.post('/api/admin/article/add', body);
  if (r.code === 0) {
    modal.classList.remove('wan_show');
    loadList();
  } else { alert(r.message); }
});
document.getElementById('wanKw').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { currentPage = 1; loadList(); }
});

(async function init() {
  await loadCategories();
  await loadList();
})();
