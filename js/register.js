/* ============================================================
 * 文件：js/register.js 注册页脚本
 * 作者：万超然  学号：24001011008  时间：2026-12-07　大模型：GLM（WorkBuddy）
 * JS 效果：正则表单校验、验证码、注册接口调用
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

document.getElementById('wcrRegForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errBox = document.getElementById('wcrError');
  const username = document.getElementById('wcrUsername').value.trim();
  const nickname = document.getElementById('wcrNickname').value.trim();
  const password = document.getElementById('wcrPassword').value;
  const password2 = document.getElementById('wcrPassword2').value;
  const code = document.getElementById('wcrCode').value.trim();
  errBox.textContent = '';

  if (!/^[a-zA-Z0-9_]{3,16}$/.test(username)) { errBox.textContent = '用户名需为 3-16 位字母数字下划线'; return; }
  if (password.length < 6) { errBox.textContent = '密码至少 6 位'; return; }
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) { errBox.textContent = '密码需同时包含字母和数字'; return; }
  if (password !== password2) { errBox.textContent = '两次密码输入不一致'; return; }
  if (code.length !== 4) { errBox.textContent = '请输入 4 位验证码'; return; }

  const r = await wcrAPI.post('/api/user/register', { username, password, nickname, cid: captchaCid, code });
  if (r.code === 0) {
    alert('注册成功，请登录');
    location.href = 'login.html';
  } else {
    errBox.textContent = r.msg;
    refreshCaptcha();
  }
});
