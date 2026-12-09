/* ============================================================
 * 文件：js/detail.js 详情页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * 功能：URL 传参取 id（URLSearchParams）→ 详情接口 → 渲染
 *       评论展示与发表（登录态）、相关推荐、AI 摘要调用
 * ============================================================ */
'use strict';

const params = new URLSearchParams(location.search);
const articleId = Number(params.get('id')) || 0;

async function loadDetail() {
  if (!articleId) {
    document.getElementById('wcrTitle').textContent = '参数错误：请从列表页进入';
    return;
  }
  const r = await wcrAPI.get('/api/article/detail?id=' + articleId);
  if (r.code !== 0) {
    document.getElementById('wcrTitle').textContent = r.msg;
    return;
  }
  const { article: a, comments, related } = r.data;
  document.title = a.title + ' - 简书';
  document.getElementById('wcrTitle').textContent = a.title;
  document.getElementById('wcrAuthor').textContent = a.author;
  document.getElementById('wcrTime').textContent = (a.created_at || '').slice(0, 16);
  document.getElementById('wcrViews').textContent = a.views;
  document.getElementById('wcrCategory').textContent = a.category || '';
  document.getElementById('wcrContent').innerHTML =
    a.content.split('\n').filter(Boolean).map((p) => `<p>${wcrEsc(p)}</p>`).join('');

  /* 评论 */
  const cmtBox = document.getElementById('wcrComments');
  document.getElementById('wcrCmtCount').textContent = comments.length;
  cmtBox.innerHTML = comments.map((c) => `
    <div class="wcr_comment_item">
      <img class="wcr_comment_avatar" src="images/avatar-0${(c.id % 4) + 1}.svg" alt="头像">
      <div>
        <div class="wcr_comment_name">${wcrEsc(c.user_name)} · ${wcrTimeAgo(c.created_at)}</div>
        <div class="wcr_comment_text">${wcrEsc(c.content)}</div>
      </div>
    </div>`).join('') || '<div style="font-size:13px;color:#999;">还没有评论，快来抢沙发～</div>';

  /* 评论表单（登录后显示） */
  const formBox = document.getElementById('wcrCmtForm');
  if (wcrAuth.user()) {
    formBox.innerHTML = `
      <textarea class="wcr_input" id="wcrCmtText" rows="2" placeholder="发表你的评论…" style="padding:10px;"></textarea>
      <button class="wcr_btn" id="wcrCmtBtn" style="letter-spacing:0;height:38px;margin-top:8px;">发表评论</button>`;
    document.getElementById('wcrCmtBtn').addEventListener('click', async () => {
      const text = document.getElementById('wcrCmtText').value.trim();
      if (!text) return;
      const r2 = await wcrAPI.post('/api/comment/add', { article_id: articleId, content: text });
      if (r2.code === 0) { loadDetail(); }
      else { alert(r2.message); }
    });
  } else {
    formBox.innerHTML = '<div style="font-size:13px;color:#999;">登录后可发表评论 <a href="login.html" style="color:var(--wcr-red);">去登录</a></div>';
  }

  /* 相关推荐 */
  document.getElementById('wcrRelated').innerHTML = related.map((r3) => `
    <a href="detail.html?id=${r3.id}" style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--wcr-line);align-items:center;">
      <img src="${r3.cover}" style="width:70px;height:48px;object-fit:cover;border-radius:6px;" alt="封面">
      <span style="font-size:14px;">${wcrEsc(r3.title)}</span>
    </a>`).join('');
}
loadDetail();

/* ---------- AI 摘要（LLM 调用：后端转发 DeepSeek 兼容接口） ---------- */
document.getElementById('wcrAiBtn').addEventListener('click', async () => {
  const btn = document.getElementById('wcrAiBtn');
  const box = document.getElementById('wcrAiResult');
  btn.disabled = true;
  btn.textContent = 'AI 正在生成…';
  box.textContent = '';
  const r = await wcrAPI.post('/api/ai/chat', {
    message: '请用 3 句话概括这篇文章的核心内容。',
    title: document.getElementById('wcrTitle').textContent,
    abstract: ''
  });
  if (r.code === 0) {
    box.textContent = '🤖 ' + r.data.reply;
  } else {
    box.textContent = '⚠️ ' + r.msg;
  }
  btn.disabled = false;
  btn.textContent = '生成本文 AI 摘要';
});
