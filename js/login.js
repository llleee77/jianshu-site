/* ============================================================
 * 文件：js/login.js 登录页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07
 * JS 效果：表单校验（submit 事件 + 正则）、验证码加载与刷新、
 *          登录成功后 token 存 localStorage（状态保持）
 * ============================================================ */
'use strict';

const captchaImg = document.getElementById('wanCaptcha');
let captchaCid = '';

async function refreshCaptcha() {
  const r = await wanAPI.get('/api/user/captcha');
  if (r.code !== 0) return;
  captchaCid = r.data.cid;
  captchaImg.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(r.data.svg);
}
captchaImg.addEventListener('click', refreshCaptcha);
refreshCaptcha();

/* 表单校验 + 登录 */
document.getElementById('wanLoginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errBox = document.getElementById('wanError');
  const username = document.getElementById('wanUsername').value.trim();
  const password = document.getElementById('wanPassword').value;
  const code = document.getElementById('wanCode').value.trim();
  errBox.textContent = '';

  /* 正则校验 */
  if (!/^[a-zA-Z0-9_]{3,16}$/.test(username)) {
    errBox.textContent = '用户名需为 3-16 位字母数字下划线';
    return markError('wanUsername');
  }
  if (password.length < 6) {
    errBox.textContent = '密码至少 6 位';
    return markError('wanPassword');
  }
  if (code.length !== 4) {
    errBox.textContent = '请输入 4 位验证码';
    return markError('wanCode');
  }

  const r = await wanAPI.post('/api/user/login', { username, password, cid: captchaCid, code });
  if (r.code === 0) {
    wanAuth.save(r.data);          // 登录态保持
    location.href = 'profile.html';
  } else {
    errBox.textContent = r.message;
    refreshCaptcha();
  }
});

function markError(id) {
  const el = document.getElementById(id);
  el.classList.add('wan_input_error');
  setTimeout(() => el.classList.remove('wan_input_error'), 1200);
}
