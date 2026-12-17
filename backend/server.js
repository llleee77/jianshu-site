/* ============================================================
 * 文件：backend/server.js
 * 项目：简书移动端网站（三级项目）· 高级网页设计I
 * 作者：万超然  学号：24001011008
 * 时间：2026-12-07　大模型：GLM（WorkBuddy）
 * 说明：Express + node:sqlite 真实后端（路径 A），提供全部 JSON 接口
 * ============================================================ */
'use strict';

const express = require('express');
const crypto = require('crypto');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

// 加载 backend/.env 环境变量（LLM 密钥等；该文件不入 Git）
try {
  for (const line of require('fs').readFileSync(path.join(__dirname, '.env'), 'utf8').split(/\r?\n/)) {
    const mEnv = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (mEnv && process.env[mEnv[1]] === undefined) process.env[mEnv[1]] = mEnv[2];
  }
} catch (e) { /* .env 不存在时忽略 */ }

const app = express();
const PORT = Number(process.env.PORT) || 3000; // 端口可配置：.env 里加 PORT=xxxx，或环境变量，默认 3000

/* ---------------- 数据库初始化（wcr_ 前缀命名） ---------------- */
const db = new DatabaseSync(path.join(__dirname, 'wanchaoran.db'));

db.exec(`
CREATE TABLE IF NOT EXISTS wcr_user (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  nickname TEXT,
  avatar TEXT DEFAULT 'images/avatar-01.svg',
  role TEXT DEFAULT 'user',
  created_at TEXT DEFAULT (datetime('now','localtime'))
);
CREATE TABLE IF NOT EXISTS wcr_category (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  sort INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS wcr_article (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  abstract TEXT,
  content TEXT,
  cover TEXT DEFAULT 'images/cover-01.svg',
  category_id INTEGER,
  author TEXT,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  diamonds REAL DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now','localtime'))
);
CREATE TABLE IF NOT EXISTS wcr_comment (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  article_id INTEGER,
  user_name TEXT,
  content TEXT,
  created_at TEXT DEFAULT (datetime('now','localtime'))
);
CREATE TABLE IF NOT EXISTS wcr_banner (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image TEXT NOT NULL,
  link TEXT DEFAULT '#',
  sort INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS wcr_message (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  from_user TEXT NOT NULL,
  badge TEXT DEFAULT '',
  content TEXT,
  created_at TEXT DEFAULT (datetime('now','localtime')),
  unread INTEGER DEFAULT 1
);
CREATE TABLE IF NOT EXISTS wcr_captcha (
  cid TEXT PRIMARY KEY,
  code TEXT,
  expire INTEGER
);
`);

/* ---------------- 种子数据（真实简书风格内容，见 wcr-seed.js） ---------------- */
const seedData = require('./wcr-seed');
const seedCheck = db.prepare('SELECT COUNT(*) AS c FROM wcr_category').get();
if (seedCheck.c === 0) {
  for (const c of seedData.categories) {
    db.prepare('INSERT INTO wcr_category (name, sort) VALUES (?, ?)').run(c.name, c.sort);
  }
  for (const u of seedData.users) {
    db.prepare('INSERT INTO wcr_user (username, password_hash, salt, nickname, role) VALUES (?, ?, ?, ?, ?)')
      .run(u.username, sha256(u.password, u.salt), u.salt, u.nickname, u.role);
  }
  for (const a of seedData.articles) {
    db.prepare(`INSERT INTO wcr_article (title, abstract, content, cover, category_id, author, views, likes, diamonds, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(a.title, a.abstract, a.content, a.cover, a.categoryId, a.author, a.views, a.likes, a.diamonds, a.createdAt);
  }
  for (const group of seedData.comments) {
    const art = db.prepare('SELECT id FROM wcr_article WHERE title = ?').get(group.articleTitle);
    if (!art) continue;
    for (const cm of group.list) {
      db.prepare('INSERT INTO wcr_comment (article_id, user_name, content) VALUES (?, ?, ?)').run(art.id, cm.user, cm.content);
    }
  }
  const banners = [
    { image: 'images/banner-01.svg', link: 'detail.html?id=12', sort: 1 },
    { image: 'images/banner-02.svg', link: 'detail.html?id=1', sort: 2 },
    { image: 'images/banner-03.svg', link: 'detail.html?id=8', sort: 3 }
  ];
  for (const b of banners) {
    db.prepare('INSERT INTO wcr_banner (image, link, sort) VALUES (?, ?, ?)').run(b.image, b.link, b.sort);
  }
  const messages = [
    { from_user: '简宝玉', badge: '🐱', content: 'Hello！ 我是简书的简宝玉，欢迎你的到来，成为万千简书创作者中的一员。写作改变人生，开始你的创作之旅吧！', created_at: '2026-12-04 10:33:00', unread: 1 },
    { from_user: '简书大学', badge: '📚', content: '新人写作训练营第 12 期开始报名了，完成打卡可以获得简书钻奖励。', created_at: '2026-12-06 14:20:00', unread: 1 },
    { from_user: '故事', badge: '', content: '你关注的专题「人间真实故事集」更新了 3 篇新文章，快去看看吧。', created_at: '2026-12-09 09:05:00', unread: 0 }
  ];
  for (const m of messages) {
    db.prepare('INSERT INTO wcr_message (from_user, badge, content, created_at, unread) VALUES (?, ?, ?, ?, ?)').run(m.from_user, m.badge, m.content, m.created_at, m.unread);
  }
}

const seed = db.prepare('SELECT COUNT(*) AS c FROM wcr_category').get();
if (seed.c === 0) {
  db.exec(`
  INSERT INTO wcr_category (name, sort) VALUES ('技术', 1), ('生活', 2), ('随笔', 3), ('阅读', 4);
  INSERT INTO wcr_user (username, password_hash, salt, nickname, role) VALUES
    ('admin', '${sha256('admin123', 's1')}', 's1', '管理员', 'admin'),
    ('wanxiaoran', '${sha256('123456', 's2')}', 's2', '超然台', 'user');
  INSERT INTO wcr_article (title, abstract, content, cover, category_id, author, views, created_at) VALUES
    ('探索勾股数组', '在经历完整的勾股定理建构历程后，我们开始有了新的探索。勾股数组满足 a² + b² = c² 的正整数解有着优美的规律。', '勾股定理是人类早期发现的伟大定理之一。在经历完整的勾股定理建构历程，也就是从猜想到证明的这一程后，我们开始有了新的探索：什么样的正整数组满足 a² + b² = c²？\n\n著名的勾股数组有 (3,4,5)、(5,12,13)、(8,15,17)。它们并非孤立存在——欧几里得《几何原本》第十卷的引理给出了构造公式：设 m > n > 0，则 (m²−n², 2mn, m²+n²) 就是一组勾股数。取 m=2,n=1 得 (3,4,5)；取 m=3,n=2 得 (5,12,13)。\n\n更进一步，所有本原勾股数组（gcd=1）都由该公式给出，且斜边与短边之差恰好为 1 或 2。这些数列在斜线上无限延展，构成一 güzel 的数论图景。', 'images/cover-01.svg', 1, '昊哲', 3700, '2026-12-02 09:30:00'),
    ('视功能训练有用吗？我家孩子的训练记录', '先说一下背景：我家孩子三年级，近视一年半。去年最让我头疼的不是度数本身，而是他写作业时总说眼睛累。', '先说一下背景：我家孩子三年级，近视一年半。去年最让我头疼的不是度数本身，而是他写作业时总说眼睛累、有时读题串行，明明看得清却经常跳漏字。\n\n医生建议做视功能调节训练。我们坚持了三个月：每天 15 分钟反转拍、每周一次视觉追踪游戏。三个月后复查，调节滞后量从 1.25D 降到 0.50D，读题串行明显减少。\n\n记录这些，是想告诉同样焦虑的家长：视功能训练不是玄学，但也不是万能药，它解决的是"调节功能"问题，而不是直接降度数。', 'images/cover-02.svg', 2, '伽视达眼健康守卫', 17, '2026-12-06 15:20:00'),
    ('CSS Grid 布局完全入门', 'Grid 是 CSS 中最强大的布局系统。本文用 10 个例子带你从容器到项目，彻底掌握网格布局。', 'Flex 解决的是一维布局，Grid 解决的是二维布局。容器上声明 display: grid，再用 grid-template-columns 定义列轨道，就完成了最基础的网格。\n\nfr 是弹性单位：grid-template-columns: 1fr 2fr 表示两列按 1:2 分配剩余空间。repeat(auto-fill, minmax(120px, 1fr)) 可以实现自动换行的响应式网格。\n\n网格线让项目可以任意摆放：grid-column: 1 / 3 表示横跨第一到第二条网格线。掌握 implicit 与 explicit 网格的区别，就能处理动态数量的子项。', 'images/cover-03.svg', 1, '超然台', 214, '2026-12-04 11:05:00'),
    ('夜航船上的读书人', '深夜的图书馆总有一种特别的安静，像一艘夜航船，载着每一个不肯睡去的读书人。', '深夜的图书馆总有一种特别的安静。灯光把书架的影子拉得很长，像一艘夜航船，载着每一个不肯睡去的读书人。\n\n我常坐在三楼靠窗的位置。窗外是城市的灯，窗内是书的灯。两种灯之间，隔着薄薄一层玻璃，也隔着整整一个世界。\n\n读书不为功利的时候，才最像读书。那晚我把《夜航船》读完最后一页，走出图书馆，晚风很凉，天上有几颗星。', 'images/cover-04.svg', 3, '江城子', 89, '2026-12-01 20:40:00'),
    ('马尔克斯《百年孤独》：孤独是宿命还是馈赠', '重读《百年孤独》，布恩迪亚家族七代人的循环命运，映照出每个人心里那座孤岛。', '第一次读《百年孤独》是被那些重复的名字劝退的。第二次读，才发现重复正是它的主题——历史在循环，孤独也在遗传。\n\n马尔克斯用魔幻现实主义把日常写成神话：俏姑娘蕾梅黛丝抓着床单升天，何塞·阿尔卡蒂奥的血横穿小镇找到母亲。荒诞之下全是真实的人性。\n\n读完最大的感受：孤独不是惩罚，而是每个人认识自己的必经之路。乌尔苏拉活了百年，看透一切却依然热爱生活——这才是马尔克斯想说的。', 'images/cover-05.svg', 4, '林间风', 156, '2026-12-05 18:15:00'),
    ('用 Canvas 做一个粒子背景', 'requestAnimationFrame 驱动的粒子系统，是理解前端动画循环的最佳入门练习。', '粒子系统的核心是三件事：粒子对象数组、每帧更新位置、绘制到画布。\n\nrequestAnimationFrame 让浏览器在下次重绘前调用回调，比 setInterval 更流畅省电。粒子间连线用距离阈值判断，超过阈值不画。\n\n性能优化：粒子上限控制在 80 个以内，devicePixelRatio 适配高清屏，页面不可见时暂停动画。这三招能让粒子背景在低端机上依然流畅。', 'images/cover-06.svg', 1, '阿乐', 342, '2026-12-07 13:24:00');
  INSERT INTO wcr_comment (article_id, user_name, content) VALUES
    (1, 'wanxiaoran', '写得真好，公式推导那段豁然开朗。'),
    (1, '游客', '收藏了，期末复习用。'),
    (2, 'wanxiaoran', '感谢分享，我们也在坚持训练。');
  `);
}

/* ---------------- 工具函数 ---------------- */
function sha256(text, salt) {
  return crypto.createHash('sha256').update(salt + text).digest('hex');
}
function makeToken(uid) {
  const exp = Date.now() + 7 * 24 * 3600 * 1000;
  const payload = uid + '.' + exp;
  const sig = crypto.createHmac('sha256', 'wcr-secret-24001011008').update(payload).digest('hex').slice(0, 32);
  return Buffer.from(payload + '.' + sig).toString('base64url');
}
function parseToken(token) {
  try {
    const raw = Buffer.from(token, 'base64url').toString();
    const parts = raw.split('.');
    if (parts.length !== 3) return null;
    const sig = crypto.createHmac('sha256', 'wcr-secret-24001011008').update(parts[0] + '.' + parts[1]).digest('hex').slice(0, 32);
    if (sig !== parts[2]) return null;
    if (Number(parts[1]) < Date.now()) return null;
    return { uid: Number(parts[0]) };
  } catch (e) { return null; }
}
function requireToken(req) {
  const auth = req.headers['authorization'] || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const payload = parseToken(token);
  if (!payload) return null;
  return db.prepare('SELECT id, username, nickname, role FROM wcr_user WHERE id = ?').get(payload.uid) || null;
}
const OK = (res, data) => res.json({ code: 0, msg: 'ok', data });
const ERR = (res, code, msgText) => res.json({ code, msg: msgText, data: null });

app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

/* ---------------- 前台接口 ---------------- */
// 0. 轮播图（接口驱动）
app.get('/api/banner', (req, res) => {
  OK(res, db.prepare('SELECT id, image, link FROM wcr_banner ORDER BY sort').all());
});
// 0.1 消息列表与未读数
app.get('/api/message/list', (req, res) => {
  OK(res, db.prepare('SELECT id, from_user, badge, content, created_at, unread FROM wcr_message ORDER BY created_at DESC').all());
});
app.get('/api/message/unread', (req, res) => {
  OK(res, { unread: db.prepare('SELECT IFNULL(SUM(unread), 0) AS n FROM wcr_message').get().n });
});
// 1. 文章分页列表
app.get('/api/article/list', (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const size = Math.min(20, Number(req.query.size) || 5);
  const cid = Number(req.query.cid) || 0;
  let sort = 'a.created_at DESC, a.id DESC';
  if (req.query.sort === 'views') sort = 'a.views DESC, a.id DESC';
  else if (req.query.sort === 'likes') sort = 'a.likes DESC, a.id DESC';
  const where = cid ? 'WHERE a.category_id = ' + cid : '';
  const total = db.prepare('SELECT COUNT(*) AS c FROM wcr_article a ' + where).get().c;
  const list = db.prepare(`SELECT a.id, a.title, a.abstract, a.cover, a.author, a.views, a.likes, a.diamonds, a.created_at, c.name AS category,
    (SELECT COUNT(*) FROM wcr_comment cm WHERE cm.article_id = a.id) AS comments_count
    FROM wcr_article a LEFT JOIN wcr_category c ON a.category_id = c.id ${where}
    ORDER BY ${sort} LIMIT ? OFFSET ?`).all(size, (page - 1) * size);
  OK(res, { total, page, size, list });
});
// 2. 文章详情（URL 传参 id，浏览量 +1）
app.get('/api/article/detail', (req, res) => {
  const id = Number(req.query.id);
  const art = db.prepare(`SELECT a.*, c.name AS category,
    (SELECT COUNT(*) FROM wcr_comment cm WHERE cm.article_id = a.id) AS comments_count
    FROM wcr_article a LEFT JOIN wcr_category c ON a.category_id = c.id WHERE a.id = ?`).get(id);
  if (!art) return ERR(res, 404, '文章不存在');
  db.prepare('UPDATE wcr_article SET views = views + 1 WHERE id = ?').run(id);
  const comments = db.prepare('SELECT id, user_name, content, created_at FROM wcr_comment WHERE article_id = ? ORDER BY id DESC').all(id);
  const related = db.prepare('SELECT id, title, cover FROM wcr_article WHERE category_id = ? AND id != ? LIMIT 3').all(art.category_id, id);
  OK(res, { article: art, comments, related });
});
// 3. 文章搜索
app.get('/api/article/search', (req, res) => {
  const kw = String(req.query.kw || '').trim();
  const page = Math.max(1, Number(req.query.page) || 1);
  const size = 5;
  if (!kw) return OK(res, { total: 0, page, size, list: [] });
  const like = '%' + kw + '%';
  const total = db.prepare('SELECT COUNT(*) AS c FROM wcr_article WHERE title LIKE ? OR abstract LIKE ? OR content LIKE ?').get(like, like, like).c;
  const list = db.prepare(`SELECT a.id, a.title, a.abstract, a.cover, a.author, a.views, a.created_at, c.name AS category
    FROM wcr_article a LEFT JOIN wcr_category c ON a.category_id = c.id
    WHERE a.title LIKE ? OR a.abstract LIKE ? OR a.content LIKE ?
    ORDER BY a.views DESC LIMIT ? OFFSET ?`).all(like, like, like, size, (page - 1) * size);
  OK(res, { total, page, size, list });
});
// 4. 分类列表
app.get('/api/category/list', (req, res) => {
  OK(res, db.prepare('SELECT id, name FROM wcr_category ORDER BY sort').all());
});
// 5. 评论列表
app.get('/api/comment/list', (req, res) => {
  OK(res, db.prepare('SELECT id, user_name, content, created_at FROM wcr_comment WHERE article_id = ? ORDER BY id DESC').all(Number(req.query.aid)));
});
// 发表评论（需登录）
app.post('/api/comment/add', (req, res) => {
  const user = requireToken(req);
  if (!user) return ERR(res, 401, '未登录');
  const { article_id, content } = req.body;
  if (!article_id || !content) return ERR(res, 1, '参数不完整');
  db.prepare('INSERT INTO wcr_comment (article_id, user_name, content) VALUES (?, ?, ?)').run(article_id, user.nickname || user.username, content);
  OK(res, { id: db.prepare('SELECT last_insert_rowid() AS id').get().id });
});
// 6. 图形验证码（SVG）
app.get('/api/user/captcha', (req, res) => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) code += chars[crypto.randomInt(chars.length)];
  const cid = crypto.randomBytes(8).toString('hex');
  db.prepare('INSERT INTO wcr_captcha (cid, code, expire) VALUES (?, ?, ?)').run(cid, code.toLowerCase(), Date.now() + 300000);
  const colors = ['#ea6f5a', '#5a8bea', '#6fbe7d', '#b06bea'];
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="44">';
  svg += '<rect width="120" height="44" fill="#f7f8fa" rx="4"/>';
  for (let i = 0; i < 5; i++) svg += `<line x1="${crypto.randomInt(120)}" y1="${crypto.randomInt(44)}" x2="${crypto.randomInt(120)}" y2="${crypto.randomInt(44)}" stroke="${colors[i % 4]}" stroke-width="1" opacity=".5"/>`;
  for (let i = 0; i < 4; i++) svg += `<text x="${10 + i * 27}" y="${28 + crypto.randomInt(8) - 4}" font-size="24" font-family="Arial" fill="${colors[i % 4]}" transform="rotate(${crypto.randomInt(40) - 20} ${10 + i * 27} 26)">${code[i]}</text>`;
  svg += '</svg>';
  OK(res, { cid, svg });
});
// 7. 注册
app.post('/api/user/register', (req, res) => {
  const { username, password, nickname, cid, code } = req.body;
  if (!username || !password) return ERR(res, 1, '用户名和密码不能为空');
  if (!/^[a-zA-Z0-9_]{3,16}$/.test(username)) return ERR(res, 1, '用户名需为 3-16 位字母数字下划线');
  if (password.length < 6) return ERR(res, 1, '密码至少 6 位');
  const cap = db.prepare('SELECT code, expire FROM wcr_captcha WHERE cid = ?').get(cid || '');
  if (!cap || cap.expire < Date.now() || cap.code !== String(code || '').toLowerCase()) return ERR(res, 1, '验证码错误或已过期');
  db.prepare('DELETE FROM wcr_captcha WHERE cid = ?').run(cid);
  if (db.prepare('SELECT id FROM wcr_user WHERE username = ?').get(username)) return ERR(res, 1, '用户名已存在');
  const salt = crypto.randomBytes(8).toString('hex');
  db.prepare('INSERT INTO wcr_user (username, password_hash, salt, nickname) VALUES (?, ?, ?, ?)').run(username, sha256(password, salt), salt, nickname || username);
  OK(res, { username });
});
// 8. 登录（SHA256 加密比对 + 验证码）
app.post('/api/user/login', (req, res) => {
  const { username, password, cid, code } = req.body;
  const cap = db.prepare('SELECT code, expire FROM wcr_captcha WHERE cid = ?').get(cid || '');
  if (!cap || cap.expire < Date.now() || cap.code !== String(code || '').toLowerCase()) return ERR(res, 1, '验证码错误或已过期');
  db.prepare('DELETE FROM wcr_captcha WHERE cid = ?').run(cid);
  const user = db.prepare('SELECT * FROM wcr_user WHERE username = ?').get(username || '');
  if (!user || user.password_hash !== sha256(password || '', user.salt)) return ERR(res, 1, '用户名或密码错误');
  const token = makeToken(user.id);
  OK(res, { token, username: user.username, nickname: user.nickname, role: user.role, avatar: user.avatar });
});
// 9. 个人中心（需登录）
app.get('/api/user/profile', (req, res) => {
  const user = requireToken(req);
  if (!user) return ERR(res, 401, '未登录');
  OK(res, user);
});
// 10. AI 助手（LLM 调用：DeepSeek 兼容接口，key 存 .env 不进前端）
app.post('/api/ai/chat', (req, res) => {
  const { message, title, abstract } = req.body;
  if (!message) return ERR(res, 1, '消息不能为空');
  const key = process.env.LLM_API_KEY || '';
  const apiUrl = process.env.LLM_API_URL || 'https://api.deepseek.com/chat/completions';
  const model = process.env.LLM_MODEL || 'deepseek-chat';
  if (!key) return ERR(res, 2, 'AI 功能需要配置 API Key：请在 backend/.env 中设置 LLM_API_KEY（详见 README）');
  const payload = JSON.stringify({
    model,
    messages: [
      { role: 'system', content: '你是简书网站的 AI 阅读助手，用中文简洁回答读者关于文章的问题。' },
      { role: 'user', content: (title ? `文章《${title}》简介：${abstract || ''}\n\n读者问题：` : '') + message }
    ]
  });
  const up = require('http');
  const lib = apiUrl.startsWith('https') ? require('https') : up;
  const u = new URL(apiUrl);
  const reqOpt = {
    hostname: u.hostname, path: u.pathname + u.search, method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key, 'Content-Length': Buffer.byteLength(payload) }
  };
  const r2 = lib.request(reqOpt, (r3) => {
    let buf = '';
    r3.on('data', (c) => buf += c);
    r3.on('end', () => {
      try {
        const j = JSON.parse(buf);
        OK(res, { reply: j.choices[0].message.content });
      } catch (e) { ERR(res, 2, 'AI 服务响应异常：' + buf.slice(0, 120)); }
    });
  });
  r2.on('error', () => ERR(res, 2, 'AI 服务连接失败'));
  r2.write(payload);
  r2.end();
});

/* ---------------- 后台接口（统一鉴权，未登录返回 401） ---------------- */
function requireAdmin(req, res) {
  const user = requireToken(req);
  if (!user) { ERR(res, 401, '未登录'); return null; }
  if (user.role !== 'admin') { ERR(res, 403, '无管理员权限'); return null; }
  return user;
}
// 11. 统计（仪表盘图表数据，真实查询）
app.get('/api/admin/stat/overview', (req, res) => {
  if (!requireAdmin(req, res)) return;
  const articles = db.prepare('SELECT COUNT(*) AS c FROM wcr_article').get().c;
  const users = db.prepare('SELECT COUNT(*) AS c FROM wcr_user').get().c;
  const comments = db.prepare('SELECT COUNT(*) AS c FROM wcr_comment').get().c;
  const views = db.prepare('SELECT IFNULL(SUM(views),0) AS v FROM wcr_article').get().v;
  const byCategory = db.prepare(`SELECT c.name, COUNT(a.id) AS value FROM wcr_category c
    LEFT JOIN wcr_article a ON a.category_id = c.id GROUP BY c.id ORDER BY c.sort`).all();
  const recent = db.prepare(`SELECT d AS day, IFNULL(cnt, 0) AS count FROM (
    WITH RECURSIVE seq(d) AS (SELECT date('now','localtime','-6 days') UNION ALL SELECT date(d,'+1 day') FROM seq WHERE d < date('now','localtime'))
    SELECT d FROM seq) LEFT JOIN (
    SELECT date(created_at) AS d, COUNT(*) AS cnt FROM wcr_article GROUP BY date(created_at))
    USING (d) ORDER BY d`).all();
  OK(res, { articles, users, comments, views, byCategory, recent });
});
// 12. 后台文章列表（分页+搜索）
app.get('/api/admin/article/list', (req, res) => {
  if (!requireAdmin(req, res)) return;
  const page = Math.max(1, Number(req.query.page) || 1);
  const size = Math.min(20, Number(req.query.size) || 8);
  const kw = String(req.query.kw || '').trim();
  const like = '%' + kw + '%';
  const where = kw ? 'WHERE a.title LIKE ? OR a.author LIKE ?' : '';
  const args = kw ? [like, like] : [];
  const total = db.prepare('SELECT COUNT(*) AS c FROM wcr_article a ' + where).get(...args).c;
  const list = db.prepare(`SELECT a.id, a.title, a.author, a.views, a.created_at, c.name AS category, a.category_id
    FROM wcr_article a LEFT JOIN wcr_category c ON a.category_id = c.id ${where}
    ORDER BY a.id DESC LIMIT ? OFFSET ?`).all(...args, size, (page - 1) * size);
  OK(res, { total, page, size, list });
});
// 13. 新增文章
app.post('/api/admin/article/add', (req, res) => {
  if (!requireAdmin(req, res)) return;
  const { title, abstract, content, cover, category_id, author } = req.body;
  if (!title) return ERR(res, 1, '标题不能为空');
  db.prepare('INSERT INTO wcr_article (title, abstract, content, cover, category_id, author) VALUES (?, ?, ?, ?, ?, ?)').run(title, abstract || '', content || '', cover || 'images/cover-01.svg', Number(category_id) || 1, author || '超然台');
  OK(res, { id: db.prepare('SELECT last_insert_rowid() AS id').get().id });
});
// 14. 修改文章
app.put('/api/admin/article/:id', (req, res) => {
  if (!requireAdmin(req, res)) return;
  const { title, abstract, content, cover, category_id, author } = req.body;
  db.prepare('UPDATE wcr_article SET title=?, abstract=?, content=?, cover=?, category_id=?, author=? WHERE id=?').run(title, abstract || '', content || '', cover || 'images/cover-01.svg', Number(category_id) || 1, author || '超然台', Number(req.params.id));
  OK(res, { id: Number(req.params.id) });
});
// 15. 删除文章
app.delete('/api/admin/article/:id', (req, res) => {
  if (!requireAdmin(req, res)) return;
  db.prepare('DELETE FROM wcr_article WHERE id = ?').run(Number(req.params.id));
  OK(res, { id: Number(req.params.id) });
});
// 16. 后台分类列表
app.get('/api/admin/category/list', (req, res) => {
  if (!requireAdmin(req, res)) return;
  OK(res, db.prepare('SELECT * FROM wcr_category ORDER BY sort').all());
});
// 17. 新增分类
app.post('/api/admin/category/add', (req, res) => {
  if (!requireAdmin(req, res)) return;
  const { name, sort } = req.body;
  if (!name) return ERR(res, 1, '分类名不能为空');
  db.prepare('INSERT INTO wcr_category (name, sort) VALUES (?, ?)').run(name, Number(sort) || 0);
  OK(res, { id: db.prepare('SELECT last_insert_rowid() AS id').get().id });
});
// 18. 修改分类
app.put('/api/admin/category/:id', (req, res) => {
  if (!requireAdmin(req, res)) return;
  db.prepare('UPDATE wcr_category SET name=?, sort=? WHERE id=?').run(req.body.name, Number(req.body.sort) || 0, Number(req.params.id));
  OK(res, { id: Number(req.params.id) });
});
// 19. 删除分类
app.delete('/api/admin/category/:id', (req, res) => {
  if (!requireAdmin(req, res)) return;
  db.prepare('DELETE FROM wcr_category WHERE id = ?').run(Number(req.params.id));
  OK(res, { id: Number(req.params.id) });
});
// 20. 后台用户列表（分页+搜索）
app.get('/api/admin/user/list', (req, res) => {
  if (!requireAdmin(req, res)) return;
  const page = Math.max(1, Number(req.query.page) || 1);
  const size = Math.min(20, Number(req.query.size) || 8);
  const kw = String(req.query.kw || '').trim();
  const like = '%' + kw + '%';
  const where = kw ? 'WHERE username LIKE ? OR nickname LIKE ?' : '';
  const args = kw ? [like, like] : [];
  const total = db.prepare('SELECT COUNT(*) AS c FROM wcr_user ' + where).get(...args).c;
  const list = db.prepare('SELECT id, username, nickname, role, created_at FROM wcr_user ' + where + ' ORDER BY id DESC LIMIT ? OFFSET ?').all(...args, size, (page - 1) * size);
  OK(res, { total, page, size, list });
});
// 21. 删除用户
app.delete('/api/admin/user/:id', (req, res) => {
  const admin = requireToken(req);
  if (!admin) return ERR(res, 401, '未登录');
  if (admin.role !== 'admin') return ERR(res, 403, '无管理员权限');
  db.prepare('DELETE FROM wcr_user WHERE id = ?').run(Number(req.params.id));
  OK(res, { id: Number(req.params.id) });
});

app.listen(PORT, () => {
  console.log(`简书三级项目后端已启动: http://localhost:${PORT}`);
  console.log('账号: admin / admin123（管理员）  wanxiaoran / 123456（普通用户）');
});
