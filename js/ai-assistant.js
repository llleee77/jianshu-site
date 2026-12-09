/* ============================================================
 * 文件：js/ai-assistant.js AI 阅读助手脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * 功能：LLM 调用（后端 /api/ai/chat 转发 DeepSeek 兼容接口）
 * ============================================================ */
'use strict';

const list = document.getElementById('wcrAiList');
const input = document.getElementById('wcrAiInput');

function addMsg(text, isUser) {
  const div = document.createElement('div');
  div.className = 'wcr_ai_msg ' + (isUser ? 'wcr_ai_msg_user' : 'wcr_ai_msg_bot');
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
  loading.className = 'wcr_ai_msg wcr_ai_msg_bot';
  loading.textContent = '思考中…';
  list.appendChild(loading);
  list.scrollTop = list.scrollHeight;

  const r = await wcrAPI.post('/api/ai/chat', { message: text });
  loading.remove();
  addMsg(r.code === 0 ? r.data.reply : '⚠️ ' + r.msg, false);
}

document.getElementById('wcrAiSend').addEventListener('click', send);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
