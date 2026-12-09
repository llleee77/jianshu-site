/* ============================================================
 * 文件：js/admin-articles.js 文章管理脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * 功能：列表 + 搜索 + 分页 + 新增/编辑（弹窗表单）+ 删除
 * ============================================================ */
'use strict';

const tbody = document.getElementById('wcrTbody');
const pager = document.getElementById('wcrPager');
const modal = document.getElementById('wcrModal');
let currentPage = 1;
let editingId = 0;
let categories = [];

async function loadList() {
  const kw = document.getElementById('wcrKw').value.trim();
  const r = await wcrAPI.get(`/api/admin/article/list?page=${currentPage}&size=8${kw ? '&kw=' + encodeURIComponent(kw) : ''}`);
  if (r.code !== 0) return;
  const { total, list } = r.data;
  tbody.innerHTML = list.map((a) => `
    <tr>
      <td>${a.id}</td>
      <td>${wcrEsc(a.title).slice(0, 18)}</td>
      <td>${wcrEsc(a.category)}</td>
      <td>${wcrEsc(a.author)}</td>
      <td class="wcr_td_btns">
        <button class="wcr_btn_edit" data-edit="${a.id}" data-title="${wcrEsc(a.title)}" data-cat="${a.category_id}" data-author="${wcrEsc(a.author)}">编辑</button>
        <button class="wcr_btn_del" data-del="${a.id}">删除</button>
      </td>
    </tr>`).join('') || '<tr><td colspan="5" style="text-align:center;color:#999;">暂无数据</td></tr>';
  wcrRenderPager(pager, total, currentPage, 8, (p) => { currentPage = p; loadList(); });
  bindRow();
}
function bindRow() {
  tbody.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', async () => {
      if (!confirm('确认删除该文章？')) return;
      const r = await wcrAPI.del('/api/admin/article/' + b.dataset.del);
      if (r.code === 0) loadList(); else alert(r.msg);
    });
  });
  tbody.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => {
      editingId = Number(b.dataset.edit);
      document.getElementById('wcrModalTitle').textContent = '编辑文章 #' + editingId;
      document.getElementById('mTitle').value = b.dataset.title;
      document.getElementById('mCategory').value = b.dataset.cat;
      document.getElementById('mAuthor').value = b.dataset.author;
      modal.classList.add('wcr_show');
    });
  });
}

async function loadCategories() {
  const r = await wcrAPI.get('/api/admin/category/list');
  if (r.code !== 0) return;
  categories = r.data;
  document.getElementById('mCategory').innerHTML =
    categories.map((c) => `<option value="${c.id}">${wcrEsc(c.name)}</option>`).join('');
}

/* 新增 */
document.getElementById('wcrAddBtn').addEventListener('click', () => {
  editingId = 0;
  document.getElementById('wcrModalTitle').textContent = '新增文章';
  document.getElementById('mTitle').value = '';
  document.getElementById('mAuthor').value = '万超然';
  modal.classList.add('wcr_show');
});
document.getElementById('mCancel').addEventListener('click', () => modal.classList.remove('wcr_show'));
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
    ? await wcrAPI.put('/api/admin/article/' + editingId, body)
    : await wcrAPI.post('/api/admin/article/add', body);
  if (r.code === 0) {
    modal.classList.remove('wcr_show');
    loadList();
  } else { alert(r.msg); }
});
document.getElementById('wcrKw').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { currentPage = 1; loadList(); }
});

(async function init() {
  await loadCategories();
  await loadList();
})();
