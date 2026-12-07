-- ============================================================
-- 数据库文档：简书移动端网站（三级项目）
-- 数据库：SQLite（node:sqlite 自动建表，本 SQL 亦可用于重建）
-- 作者：万超然 24001011008　时间：2026-12-07
-- 说明：表名以姓名拼音 wan 开头；执行顺序自上而下
-- ============================================================

-- 用户表：登录、注册、个人中心、后台用户管理
CREATE TABLE IF NOT EXISTS wan_user (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,          -- 用户名（登录账号）
  password_hash TEXT NOT NULL,            -- SHA256(salt+密码)
  salt TEXT NOT NULL,                     -- 随机盐
  nickname TEXT,                          -- 昵称
  avatar TEXT DEFAULT 'images/avatar-01.svg',
  role TEXT DEFAULT 'user',               -- admin/user
  created_at TEXT DEFAULT (datetime('now','localtime'))
);

-- 分类表：首页频道筛选、后台分类管理
CREATE TABLE IF NOT EXISTS wan_category (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  sort INTEGER DEFAULT 0
);

-- 文章表：首页/列表页卡片、详情页正文、后台文章管理
CREATE TABLE IF NOT EXISTS wan_article (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  abstract TEXT,                          -- 摘要（列表卡片展示）
  content TEXT,                           -- 正文（详情页展示，多于列表）
  cover TEXT DEFAULT 'images/cover-01.svg',
  category_id INTEGER REFERENCES wan_category(id),
  author TEXT,
  views INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now','localtime'))
);

-- 评论表：详情页评论区
CREATE TABLE IF NOT EXISTS wan_comment (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  article_id INTEGER REFERENCES wan_article(id),
  user_name TEXT,
  content TEXT,
  created_at TEXT DEFAULT (datetime('now','localtime'))
);

-- 验证码表：图形验证码（高阶功能，5 分钟过期）
CREATE TABLE IF NOT EXISTS wan_captcha (
  cid TEXT PRIMARY KEY,
  code TEXT,
  expire INTEGER
);

-- ============ 测试数据 ============

INSERT INTO wan_category (name, sort) VALUES ('技术', 1), ('生活', 2), ('随笔', 3), ('阅读', 4);

INSERT INTO wan_user (username, password_hash, salt, nickname, role) VALUES
  ('admin', '【SHA256(s1+admin123)】', 's1', '管理员', 'admin'),
  ('wanxiaoran', '【SHA256(s2+123456)】', 's2', '万小然', 'user');
-- 注：password_hash 由后端启动时自动计算写入；本 SQL 中占位符由启动代码补全

INSERT INTO wan_article (title, abstract, content, cover, category_id, author, views) VALUES
  ('探索勾股数组', '在经历完整的勾股定理建构历程后，我们开始有了新的探索。', '（正文略，启动时由 server.js 种子数据写入完整内容）', 'images/cover-01.svg', 1, '昊哲', 3700),
  ('视功能训练有用吗？我家孩子的训练记录', '先说一下背景：我家孩子三年级，近视一年半。', '（正文略）', 'images/cover-02.svg', 2, '伽视达眼健康守卫', 17),
  ('CSS Grid 布局完全入门', 'Grid 是 CSS 中最强大的布局系统。', '（正文略）', 'images/cover-03.svg', 1, '万小然', 214),
  ('夜航船上的读书人', '深夜的图书馆总有一种特别的安静。', '（正文略）', 'images/cover-04.svg', 3, '江城子', 89),
  ('马尔克斯《百年孤独》：孤独是宿命还是馈赠', '重读《百年孤独》。', '（正文略）', 'images/cover-05.svg', 4, '林间风', 156),
  ('用 Canvas 做一个粒子背景', 'requestAnimationFrame 驱动的粒子系统。', '（正文略）', 'images/cover-06.svg', 1, '阿乐', 342);

INSERT INTO wan_comment (article_id, user_name, content) VALUES
  (1, 'wanxiaoran', '写得真好，公式推导那段豁然开朗。'),
  (1, '游客', '收藏了，期末复习用。'),
  (2, 'wanxiaoran', '感谢分享，我们也在坚持训练。');
