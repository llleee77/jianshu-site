# 数据库文档（追加式记录 · 万超然 24001011008）

> 规则：每次创建、修改数据表或插入数据后，在本文件**追加**对应 SQL 语句（含测试数据的 INSERT），要求能据此完整重建数据库。
> 数据库：SQLite（Node.js 内置 node:sqlite）　文件：backend/wanchaoran.db　表名前缀：wcr_

## 2026-12-07　初始建表（4 张业务表 + 1 张验证码表）

按执行顺序：

```sql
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
  category_id INTEGER REFERENCES wcr_category(id),
  author TEXT,
  views INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now','localtime'))
);
CREATE TABLE IF NOT EXISTS wcr_comment (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  article_id INTEGER REFERENCES wcr_article(id),
  user_name TEXT,
  content TEXT,
  created_at TEXT DEFAULT (datetime('now','localtime'))
);
CREATE TABLE IF NOT EXISTS wcr_captcha (
  cid TEXT PRIMARY KEY,
  code TEXT,
  expire INTEGER
);
```

## 2026-12-07　插入测试数据（INSERT，由 server.js 启动时自动执行）

```sql
INSERT INTO wcr_category (name, sort) VALUES ('技术', 1), ('生活', 2), ('随笔', 3), ('阅读', 4);
INSERT INTO wcr_user (username, password_hash, salt, nickname, role) VALUES
  ('admin', '<SHA256(s1+admin123)>', 's1', '管理员', 'admin'),
  ('wanxiaoran', '<SHA256(s2+123456)>', 's2', '万小然', 'user');
INSERT INTO wcr_article (title, abstract, content, cover, category_id, author, views) VALUES
  ('探索勾股数组', '在经历完整的勾股定理建构历程后…', '（完整正文由 server.js 种子写入）', 'images/cover-01.svg', 1, '昊哲', 3700),
  ('视功能训练有用吗？我家孩子的训练记录', '先说一下背景…', '…', 'images/cover-02.svg', 2, '伽视达眼健康守卫', 17),
  ('CSS Grid 布局完全入门', 'Grid 是 CSS 中最强大的布局系统。', '…', 'images/cover-03.svg', 1, '万小然', 214),
  ('夜航船上的读书人', '深夜的图书馆总有一种特别的安静。', '…', 'images/cover-04.svg', 3, '江城子', 89),
  ('马尔克斯《百年孤独》：孤独是宿命还是馈赠', '重读《百年孤独》。', '…', 'images/cover-05.svg', 4, '林间风', 156),
  ('用 Canvas 做一个粒子背景', 'requestAnimationFrame 驱动的粒子系统。', '…', 'images/cover-06.svg', 1, '阿乐', 342);
INSERT INTO wcr_comment (article_id, user_name, content) VALUES
  (1, 'wanxiaoran', '写得真好，公式推导那段豁然开朗。'),
  (1, '游客', '收藏了，期末复习用。'),
  (2, 'wanxiaoran', '感谢分享，我们也在坚持训练。');
```

## 完整重建说明

1. 删除 `backend/wanchaoran.db`
2. 执行 `npm install` 后运行 `npm start`
3. server.js 检测到空库后按上述顺序自动建表并插入全部测试数据
4. 建表 SQL 原始导出文件另见 `backend/wanchaoran-database.sql`
