# agents.md — 项目规则（万超然 24001011008）

## 命名约定

- CSS 类名、JS 变量/函数、数据表名一律以姓名拼音 `wcr` 开头：如 `wcr_header`、`wcrAPI`、`wcr_article`
- 文件与目录全部使用英文小写 + 连字符，禁止汉字命名
- HTML 文件名与页面语义一致：`index.html`、`list.html`、`detail.html`、`login.html`、`register.html`、`profile.html`、`search.html`、`about.html`、`ai-assistant.html`
- 后台页面集中在 `admin/` 目录，以 `admin-` 前缀命名

## 目录约定

```
jianshu-site/
├── index.html / list.html / detail.html / login.html /
│   register.html / profile.html / search.html /
│   about.html / ai-assistant.html     # 前台 9 页
├── admin/                             # 后台 5 页（单独计，不计入 8 页）
│   ├── admin.html                     # 仪表盘（ECharts）
│   ├── admin-articles.html            # 文章管理
│   ├── admin-categories.html          # 分类管理
│   ├── admin-users.html               # 用户管理
│   └── admin-login.html               # 后台登录
├── css/wanchaoran.css                 # 全局样式（姓名全拼命名）
├── css/wan-iconfont.css               # 本地 iconfont 字体配套 CSS
├── js/                                # 公共与各页脚本
├── images/                            # 本地 SVG 图片（无外链）
├── fonts/                             # 本地 iconfont 字体文件
├── backend/server.js                  # Express 后端（node:sqlite）
└── backend/wanchaoran.db              # SQLite 数据库文件
```

## 代码风格约定

- 前端禁用 Vue / React / jQuery / Bootstrap / 任何 UI 组件库与 CSS 框架
- 所有静态资源（图片、图标、字体、ECharts）全部本地化，禁止任何 CDN 链接
- 接口统一返回 `{ code, message, data }` 结构；管理接口未登录返回 401
- 每个 HTML/JS 文件头部注释写明：姓名、学号、时间
- 密码使用 SHA256 + 随机盐加密存储（crypto 模块）
- LLM API Key 存放于 `backend/.env`（不提交到 Git），前端不可见
- 使用 ES6+（const/let、箭头函数、模板字符串、async/await）

## 提交约定

- commit message 使用 Conventional Commits 前缀：feat / fix / docs / chore
- 按功能分批提交，禁止一次性 push
