/* ============================================================
 * 文件：js/message.js 消息页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-10
 * 大模型：GLM（WorkBuddy）
 * 功能：简信列表渲染（本地数据）
 * ============================================================ */
'use strict';

async function loadLetters() {
  const r = await wcrAPI.get('/api/message/list');
  if (r.code !== 0) return;
  const box = document.getElementById('wcrLetterList');
  box.innerHTML = r.data.map((m) => `
    <div class="wcr_letter_item">
      <div class="wcr_letter_avatar_wrap">
        <img class="wcr_letter_avatar" src="images/avatar-04.svg" alt="头像">
        ${m.unread ? `<span class="wcr_letter_dot">${m.unread}</span>` : ''}
      </div>
      <div class="wcr_letter_body">
        <div class="wcr_letter_top">
          <span class="wcr_letter_name">${wcrEsc(m.from_user)} ${m.badge ? `<span class="wcr_letter_badge">${m.badge}</span>` : ''}</span>
          <span class="wcr_letter_time">${(m.created_at || '').slice(5, 16)}</span>
        </div>
        <div class="wcr_letter_text">${wcrEsc(m.content)}</div>
      </div>
    </div>`).join('');
}
loadLetters();
