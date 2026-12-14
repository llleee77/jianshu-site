# 接口文档（追加式记录 · 万超然 24001011008）

> 规则：每次创建或修改接口后，在本文件**追加**：接口路径、HTTP 方法、请求参数（含示例）、响应格式（含 JSON 示例）、修改时间。
> 基地址：`http://localhost:3000`　统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`　code=0 成功，非 0 失败
> **接口总数：24 个**（GET 13 / POST 6 / PUT 2 / DELETE 3）
> 管理接口需请求头 `Authorization: Bearer <token>`，未登录返回 `{ "code": 401, "msg": "未登录" }`

## 1. 文章分页列表
- **修改时间**：2026-12-07

- **方法/路径**：`GET /api/article/list?page=1&size=4&cid=0`
- **参数**：page 页码、size 每页条数、cid 分类 id（可选）
- **响应示例**：

```json
{ "code": 0, "msg": "ok", "data": { "total": 6, "page": 1, "size": 4, "list": [
  { "id": 6, "title": "用 Canvas 做一个粒子背景", "abstract": "requestAnimationFrame 驱动的粒子系统…",
    "cover": "images/cover-06.svg", "author": "阿乐", "views": 342,
    "created_at": "2026-12-07 13:24:01", "category": "技术" } ] } }
```

## 2. 文章详情
- **修改时间**：2026-12-07

- **方法/路径**：`GET /api/article/detail?id=1`
- **参数**：id 文章 id（URL 传参）
- **响应示例**：

```json
{ "code": 0, "msg": "ok", "data": {
  "article": { "id": 1, "title": "探索勾股数组", "content": "勾股定理是人类早期发现的伟大定理之一…", "views": 3701 },
  "comments": [ { "id": 1, "user_name": "wanxiaoran", "content": "写得真好…" } ],
  "related": [ { "id": 3, "title": "CSS Grid 布局完全入门", "cover": "images/cover-03.svg" } ] } }
```

## 3. 文章搜索
- **修改时间**：2026-12-07

- **方法/路径**：`GET /api/article/search?kw=CSS&page=1`
- **响应示例**：`{ "code": 0, "msg": "ok", "data": { "total": 1, "page": 1, "size": 5, "list": [ … ] } }`

## 4. 分类列表
- **修改时间**：2026-12-07

- **方法/路径**：`GET /api/category/list`
- **响应示例**：`{ "code": 0, "msg": "ok", "data": [ { "id": 1, "name": "技术" }, … ] }`

## 5. 评论列表
- **修改时间**：2026-12-07

- **方法/路径**：`GET /api/comment/list?aid=1`

## 6. 发表评论（需登录）
- **修改时间**：2026-12-07

- **方法/路径**：`POST /api/comment/add`
- **请求体**：`{ "article_id": 1, "content": "写得真好" }`
- **请求头**：`Authorization: Bearer <token>`

## 7. 获取图形验证码（高阶功能）
- **修改时间**：2026-12-07

- **方法/路径**：`GET /api/user/captcha`
- **响应示例**：`{ "code": 0, "data": { "cid": "a1b2c3…", "svg": "<svg …>3D5F</svg>" } }`

## 8. 注册
- **修改时间**：2026-12-07

- **方法/路径**：`POST /api/user/register`
- **请求体**：`{ "username": "wanxiaoran", "password": "abc123", "nickname": "超然台", "cid": "…", "code": "3d5f" }`
- **失败示例**：`{ "code": 1, "msg": "用户名已存在", "data": null }`

## 9. 登录
- **修改时间**：2026-12-07

- **方法/路径**：`POST /api/user/login`
- **请求体**：`{ "username": "admin", "password": "admin123", "cid": "…", "code": "3d5f" }`
- **响应示例**：

```json
{ "code": 0, "msg": "ok", "data": { "token": "eyJ1aWQ…", "username": "admin",
  "nickname": "管理员", "role": "admin", "avatar": "images/avatar-01.svg" } }
```

## 10. 个人中心（需登录）
- **修改时间**：2026-12-07

- **方法/路径**：`GET /api/user/profile`　请求头携带 token
- **未登录响应**：`{ "code": 401, "msg": "未登录", "data": null }`

## 11. AI 阅读助手（LLM 调用）
- **修改时间**：2026-12-07

- **方法/路径**：`POST /api/ai/chat`
- **请求体**：`{ "msg": "请用 3 句话概括这篇文章的核心内容。", "title": "探索勾股数组" }`
- **成功响应**：`{ "code": 0, "msg": "ok", "data": { "reply": "本文介绍了勾股数组的构造公式…" } }`
- **未配置 Key**：`{ "code": 2, "msg": "AI 功能需要配置 API Key…", "data": null }`

## 12. 仪表盘统计（需登录+管理员）
- **修改时间**：2026-12-07

- **方法/路径**：`GET /api/admin/stat/overview`
- **响应示例**：

```json
{ "code": 0, "msg": "ok", "data": {
  "articles": 6, "users": 2, "comments": 3, "views": 4518,
  "byCategory": [ { "name": "技术", "value": 3 }, … ],
  "recent": [ { "day": "2026-12-01", "count": 0 }, … ] } }
```

## 13–15. 后台文章管理（需登录+管理员）
- **修改时间**：2026-12-07

- **列表**：`GET /api/admin/article/list?page=1&size=8&kw=CSS`
- **新增**：`POST /api/admin/article/add`，请求体 `{ "title": "…", "abstract": "…", "content": "…", "category_id": 1, "author": "万超然" }`
- **修改**：`PUT /api/admin/article/3`
- **删除**：`DELETE /api/admin/article/3`

## 16–18. 后台分类管理（需登录+管理员）
- **修改时间**：2026-12-07

- `GET /api/admin/category/list`、`POST /api/admin/category/add`、`PUT /api/admin/category/2`、`DELETE /api/admin/category/2`

## 19–20. 后台用户管理（需登录+管理员）
- **修改时间**：2026-12-07

- `GET /api/admin/user/list?page=1&kw=wcr`
- `DELETE /api/admin/user/2`

## 未登录访问管理接口示例（鉴权拦截）

```
GET /api/admin/stat/overview   （无 Authorization 头）
→ { "code": 401, "msg": "未登录", "data": null }
```

## 22. 轮播图列表

- **修改时间**：2026-12-14
- **方法/路径**：`GET /api/banner`
- **参数**：无
- **响应示例**：`{ "code": 0, "msg": "ok", "data": [ { "id": 1, "image": "images/banner-01.svg", "link": "detail.html?id=12" }, … ] }`
- **说明**：首页轮播图由本接口渲染，link 指向对应文章详情页

## 23. 简信列表

- **修改时间**：2026-12-14
- **方法/路径**：`GET /api/message/list`
- **参数**：无
- **响应示例**：`{ "code": 0, "msg": "ok", "data": [ { "id": 1, "from_user": "简宝玉", "badge": "🐱", "content": "Hello！…", "created_at": "2026-12-04 10:33:00", "unread": 1 }, … ] }`
- **说明**：消息页简信列表数据源

## 24. 未读消息数

- **修改时间**：2026-12-14
- **方法/路径**：`GET /api/message/unread`
- **参数**：无
- **响应示例**：`{ "code": 0, "msg": "ok", "data": { "unread": 2 } }`
- **说明**：全站底部导航"消息"红点徽标的未读数（SUM(unread) 实时计算）
