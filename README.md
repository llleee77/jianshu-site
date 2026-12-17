# 简书移动端网站（三级项目）· 高级网页设计I

> 作者：万超然（24001011008）　大连东软信息学院　2026 年 12 月

## 项目概况

以"简书"为模仿对象，使用 HTML5 / CSS3 / 原生 JavaScript（ES6+）独立完成的移动端网站，
含 9 个前台页面与 5 个后台管理页面。数据由 SQLite 数据库与 RESTful 接口驱动（路径 A：真实后端 + 真实数据库），
并接入 LLM（DeepSeek 兼容接口）实现 AI 阅读助手功能。

- 在线仓库：https://github.com/llleee77/jianshu-elements
- 本地访问：启动后打开 http://localhost:8008
- 测试账号：`admin / admin123`（管理员，可进后台）　`wanxiaoran / 123456`（普通用户）

## 技术架构

| 层 | 技术 |
| --- | --- |
| 前端 | HTML5 + CSS3（Flex/Grid）+ 原生 JS（ES6+），零框架、零 CDN |
| 图标/字体 | 自制 iconfont 字体（fontTools 生成）+ 本地 SVG 图片 |
| 图表 | ECharts 5.5（本地引入） |
| 后端 | Node.js + Express |
| 数据库 | SQLite（node:sqlite 内置模块） |
| 鉴权 | HMAC-SHA256 无状态 token（登录态保持，管理接口 401 拦截） |
| 密码存储 | SHA256 + 随机盐（高阶功能） |
| LLM | DeepSeek 兼容 chat/completions 接口（后端转发，密钥不出前端） |

## 本地运行步骤

```bash
# 1. 安装依赖（仅需 express，node:sqlite 为 Node 22+ 内置）
npm install

# 2. 启动后端（默认端口 3000）
npm start

# 3. 浏览器访问
http://localhost:8008
```

## 页面清单

前台 9 页：`index.html`（首页：轮播+列表）、`list.html`（列表：筛选+过滤+分页）、
`detail.html`（详情：URL 传参+评论+相关推荐+AI 摘要）、`login.html`、`register.html`、
`profile.html`（个人中心）、`search.html`（搜索+历史）、`about.html`（关于）、
`ai-assistant.html`（LLM 调用页）。

后台 5 页：`admin/admin.html`（仪表盘）、`admin-articles.html`、`admin-categories.html`、
`admin-users.html`、`admin-login.html`。

## JS 效果与动画

JS 效果 8 项：轮播图（自动+指示点+触摸滑动）、Tab 选项卡（频道筛选）、搜索过滤（input 实时过滤）、
滚动监听（返回顶部）、本地存储（token 保持+搜索历史）、表单校验（正则+验证码）、分页（前台+后台）、
URL 传参详情加载。

动画 4 处：轮播指示点呼吸（animation 1.5s infinite）、卡片悬停抬升（transition 0.3s ease）、
页面淡入（animation fadein 0.5s）、canvas 粒子背景（requestAnimationFrame）。

## LLM 调用说明

后端接口 `POST /api/ai/chat` 转发 DeepSeek 兼容接口。需要在 `backend/.env` 中配置：

```
LLM_API_KEY=你的密钥
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_MODEL=deepseek-chat
```

未配置 Key 时接口返回提示（前端展示配置说明），功能代码完整可运行。


## 演示视频

- 命名：`24001011008-万超然.mp4`，时长 1-3 分钟，露头像 + 声音清晰
- 内容脚本：见工作区《答辩演示操作卡.md》（启动 → 前台四步 → 后台 → 技术要点 → AI 说明）
- 提交位置：`三级项目完整材料/` 文件夹内
