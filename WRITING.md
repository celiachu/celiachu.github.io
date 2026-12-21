# 写作指南

博客基于 Hugo + PaperMod，内容是纯 Markdown 文件，脱离框架也能长期保存和迁移。

## 目录结构

- 中文内容：`content/zh/`（默认语言，URL 无前缀）
- 英文内容：`content/en/`（URL 带 `/en/` 前缀）
- 文章：`content/<lang>/post/<年份>/<slug>.md`
- 固定页面：`content/<lang>/` 下的 `about_me`、`archives`、`art`、`guestbook`、`search` 等

## 新建文章

```bash
hugo new post/my-post-title        # 中文（默认语言）
hugo new post/my-post-title --language en   # 英文
```

也可以直接复制 `archetypes/` 下的模板手动创建。三种模板：

- `archetypes/default.md`：普通文章
- `archetypes/blog.md`：技术/博客文章
- `archetypes/weekly.md`：周报（自动填充 LifeWeekly 编号与系列字段）

## Front Matter 约定

| 字段 | 说明 |
| --- | --- |
| `title` | 标题 |
| `date` | 发布日期（RFC3339 或 `YYYY-MM-DD`） |
| `draft` | `true` 时不进生产构建；本地预览用 `hugo server -D` |
| `description` / `summary` | 摘要，列表页与 meta description |
| `tags` / `categories` | 标签与分类 |
| `series` + `series_order` | 周报等系列，系列页按 `series_order` 排序 |
| `featured` | `true` 进入首页/归档精选区（取最近 3 篇） |
| `math` | 该篇启用 KaTeX 公式渲染（全站默认已开启） |

## URL 与文件名

- **文件名即 slug**：`content/zh/post/2026/weekly_29.md` → `/post/2026/weekly_29/`。
- 改文件名会改变 URL，也会影响按路径关联的 Giscus 评论。除非必要，不要重命名已有文章。
- 中英文互译文章使用相同的相对文件名（如 `weekly_29.md`），Hugo 会自动生成语言切换链接。

## 中英文配对

- 每篇中文文章如有英文译文，放在 `content/en/post/` 对应路径下，保持相同文件名。
- 译文需逐篇校对，尤其是专有名词、引用和技术命令。
- 只发单语文章也可以，不强制配对。

## 内容语法

- 代码块：标准 fenced code block，支持语法高亮与行号。
- 数学公式：行内 `$...$`，KaTeX 渲染（CDN 加载）。
- 图片：推荐外链图床（如现有 loli.net/imgur）；本地图片放 `static/` 并引用 `/` 开头路径。
- 表格、引用、任务列表：Goldmark 标准 Markdown 语法。
- Hugo shortcode 仅保留必要的；`{{< relref >}}` 可用于站内文章互链。

## 发布流程

1. 写好文章，确认 `draft: false`（或新文章先保持 `draft: true`）。
2. `git add` + commit + push 到 `master`。
3. GitHub Actions 自动构建并部署到 `gh-pages` 分支，约 1–2 分钟后线上生效。
4. 草稿文章不要提交到公开仓库；如需私有草稿，先放在本地或私有分支。

## 本地预览

```bash
hugo server --baseURL http://localhost:1313   # 预览正式内容
hugo server -D --baseURL http://localhost:1313  # 包含草稿
hugo --minify        # 生产构建，输出到 public/
```
