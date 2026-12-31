# Nook 的接口清单

前端照着它发请求，后端照着它处理。要改，两边一起改。
地址都以 `/api/` 开头，数据都用 JSON。`{slug}` 是项目的名字，比如 `dry-ride`。

| 做什么 | 动词 | 地址 | 要带什么 | 成功时返回 | 出错时返回 |
|---|---|---|---|---|---|
| 查看所有项目 | GET | `/api/projects` | 不用带 | 200，项目列表 | |
| 查看一个项目 | GET | `/api/projects/{slug}` | 不用带 | 200，这个项目，加上正文和留言 | 404，没有这个项目 |
| 点赞 | PUT | `/api/projects/{slug}/like` | 不用带 | 200，新的 `likes` 和 `liked` | 404，没有这个项目 |
| 取消点赞 | DELETE | `/api/projects/{slug}/like` | 不用带 | 200，新的 `likes` 和 `liked` | 404，没有这个项目 |
| 留言 | POST | `/api/projects/{slug}/comments` | `author`、`body` | 201，新的这条留言 | 404，没有这个项目；422，名字或内容不合格 |
| 查看 Ask 能不能用 | GET | `/api/ask` | 不用带 | 200，`available` | |
| 向 Ask 提问 | POST | `/api/ask` | `question` | 200，`answer` 和 `project` | 422，问题不合格；429，今天的次数用完了；503，AI 用不了 |

## 每样东西叫什么

项目：`slug`、`title`、`summary`、`tags`、`image`、`icon`、`icon_color`、`icon_background`、`pinned`（有没有置顶）、`likes`（几个赞）、`liked`（我有没有点过赞）。
查看一个项目时，多出 `body`（正文）和 `comments`（留言列表）。

留言：`author`（名字，1 到 40 个字符）、`body`（内容，1 到 280 个字符）。只有空格算没填。

Ask：`question`（问题，1 到 200 个字符）、`answer`（回答）、`project`（回答来自哪个项目的 `slug`，没有就是 `null`）。
