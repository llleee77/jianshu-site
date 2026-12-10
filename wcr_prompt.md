# AI 提示词记录（wcr_prompt.md · 附加模式写入）

> 项目：简书移动端网站（三级项目）　作者：万超然 24001011008
> 规则：所有提示词在执行之前以附加方式写入本文件（不覆盖），内容包括时间、使用的模型、提示词内容。

---

## 2026-12-07 14:08　模型：GLM（WorkBuddy）

**提示词原文**：

> 设定规则：从现在开始，所有CSS类名、id名、js变量都以 wcr_ 开始；
> 所有的提示词都在执行之前写入文件 wcr_prompt.md，以附加的方式写入，
> 不覆盖之前的内容，写入的内容包括时间、使用的模型、提示词内容。

**产出与修改**：全项目命名前缀由 wan_ 更名为 wcr_（CSS 类名、HTML id、JS 变量/函数、SQLite 表名）；
agents.md 命名约定同步更新；本文件建立并作为后续提示词的唯一记录入口（附加写入）。

## 2026-12-09 08:14　模型：GLM（WorkBuddy）

**提示词原文**（用户提供老师投影的 agents.md 标准格式照片）：

> 我的有按老师这个要求吗（附老师展示的 agents.md 照片：一件事以姓名首字母开头；每个文件头注释含姓名/学号/时间/大模型；wcr_prompt.md 追加记录时间/提示词全文/大模型；backend/wcr_interface.md 追加接口路径/HTTP 方法/请求参数/响应格式/修改时间；backend/wcr_database.md 追加建表修改 SQL 与 INSERT 测试数据并保证完整重建；统一 JSON 响应格式 {"code": 0, "msg": "提示信息", "data": {...}}，code=0 成功非 0 失败；前端约定：服务端返回的数据和错误信息输出到浏览器控制台 console.log/console.error）

**产出与修改**：响应字段 message 全部改为 msg；全部文件头注释补"大模型：GLM（WorkBuddy）"；接口文档迁移为 backend/wcr_interface.md（追加式含修改时间）；新建 backend/wcr_database.md（追加式 SQL+INSERT+完整重建说明）；前端 common.js 增加 console.log/console.error 输出；agents.md 按老师格式重写。

## 2026-12-10 13:32　模型：GLM（WorkBuddy）

**提示词原文**：

> 好多都是显示这样的（附截图：下导航/页头图标显示为方块）能不能按（附简书 APP 真机截图）这个完善一下美化一下

**产出与修改**：定位根因 = 自制 fontTools 字体文件过小（1KB）浏览器拒绝渲染字形 → 更换为本地下载的开源 Bootstrap Icons 字体（woff2/ttf + 配套 CSS，符合指导书"本地 iconfont 字体文件及配套 CSS"要求）；全站图标类名替换；卡片 meta 行图标化（眼睛/评论/赞）；轮播配色改为简书红系；整体样式向真机对齐。
