/* ============================================================
 * 文件：js/ai-assistant.js AI 阅读助手脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07
 * 功能：LLM 调用（后端 /api/ai/chat 转发 DeepSeek 兼容接口）
 * ============================================================ */
'use strict';

const list = document.getElementById('wanAiList');
const input = document.getElementById('wanAiInput');

function addMsg(text, isUser) {
  const div = document.createElement('div');
  div.className = 'wan_ai_msg ' + (isUser ? 'wan_ai_msg_user' : 'wan_ai_msg_bot');
  div.textContent = text;
  list.appendChild(div);
  list.scrollTop = list.scrollHeight;
}

async function send() {
  const text = input.value.trim();
  if (!text) return;
  addMsg(text, true);
  input.value = '';
  const loading = document.createElement('div');
  loading.className = 'wan_ai_msg wan_ai_msg_bot';
  loading.textContent = '思考中…';
  list.appendChild(loading);
  list.scrollTop = list.scrollHeight;

  const r = await wanAPI.post('/api/ai/chat', { message: text });
  loading.remove();
  addMsg(r.code === 0 ? r.data.reply : '⚠️ ' + r.message, false);
}

document.getElementById('wanAiSend').addEventListener('click', send);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
