/* ============================================================
 * 文件：js/login.js 登录页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * JS 效果：表单校验（submit 事件 + 正则）、验证码加载与刷新、
 *          登录成功后 token 存 localStorage（状态保持）
 * ============================================================ */
'use strict';

const captchaImg = document.getElementById('wcrCaptcha');
let captchaCid = '';

async function refreshCaptcha() {
  const r = await wcrAPI.get('/api/user/captcha');
  if (r.code !== 0) return;
  captchaCid = r.data.cid;
  captchaImg.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(r.data.svg);
}
captchaImg.addEventListener('click', refreshCaptcha);
refreshCaptcha();

/* 表单校验 + 登录 */
document.getElementById('wcrLoginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errBox = document.getElementById('wcrError');
  const username = document.getElementById('wcrUsername').value.trim();
  const password = document.getElementById('wcrPassword').value;
  const code = document.getElementById('wcrCode').value.trim();
  errBox.textContent = '';

  /* 正则校验 */
  if (!/^[a-zA-Z0-9_]{3,16}$/.test(username)) {
    errBox.textContent = '用户名需为 3-16 位字母数字下划线';
    return markError('wcrUsername');
  }
  if (password.length < 6) {
    errBox.textContent = '密码至少 6 位';
    return markError('wcrPassword');
  }
  if (code.length !== 4) {
    errBox.textContent = '请输入 4 位验证码';
    return markError('wcrCode');
  }

  const r = await wcrAPI.post('/api/user/login', { username, password, cid: captchaCid, code });
  if (r.code === 0) {
    wcrAuth.save(r.data);          // 登录态保持
    location.href = 'profile.html';
  } else {
    errBox.textContent = r.msg;
    refreshCaptcha();
  }
});

function markError(id) {
  const el = document.getElementById(id);
  el.classList.add('wcr_input_error');
  setTimeout(() => el.classList.remove('wcr_input_error'), 1200);
}
