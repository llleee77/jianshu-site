/* ============================================================
 * 文件：js/message.js 消息页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-10
 * 大模型：GLM（WorkBuddy）
 * 功能：简信列表渲染（本地数据）
 * ============================================================ */
'use strict';

const letters = [
  {
    id: 1, name: '简宝玉', badge: '🐱', time: '12-04 10:33', unread: 1,
    text: 'Hello！ 我是简书的简宝玉，欢迎你的到来，成为万千简书创作者中的一员。写作改变人生，开始你的创作之旅吧！'
  }
];

const box = document.getElementById('wcrLetterList');
box.innerHTML = letters.map((m) => `
  <div class="wcr_letter_item">
    <div class="wcr_letter_avatar_wrap">
      <img class="wcr_letter_avatar" src="images/avatar-04.svg" alt="头像">
      <span class="wcr_letter_dot">${m.unread}</span>
    </div>
    <div class="wcr_letter_body">
      <div class="wcr_letter_top">
        <span class="wcr_letter_name">${wcrEsc(m.name)} <span class="wcr_letter_badge">${m.badge}</span></span>
        <span class="wcr_letter_time">${m.time}</span>
      </div>
      <div class="wcr_letter_text">${wcrEsc(m.text)}</div>
    </div>
  </div>`).join('');
