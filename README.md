# LybertiLife

个人博客：[blog.lyberti.xyz](https://blog.lyberti.xyz)（`celiachu.github.io` 会 301 跳转到该域名）。使用 Hugo 和固定提交的 PaperMod 主题构建；文章、页面与翻译都保存在本仓库的 Markdown 文件中，不需要 Node.js 或 `package.json`。

## 本地运行

1. 安装 Hugo Extended `0.154.2`。
2. 初始化主题：`git submodule update --init`。
3. 预览：`hugo server --baseURL http://localhost:1313`（必须覆盖 baseURL，否则导航会跳到正式域名）。预览草稿时加 `-D`。
4. 生产构建：`hugo --minify`。输出位于已忽略的 `public/`。

网站配置统一放在 `config.yml`。推送到 `master` 后，`.github/workflows/gh-pages.yml` 使用相同的 Hugo 版本构建，并将 `public/` 发布到 `gh-pages` 分支。GitHub Pages 仓库设置需要以 `gh-pages` 分支为发布源。

## 写文章

- 中文文章放在 `content/zh/post/年份/`，英文译文放在 `content/en/post/年份/`，使用相同的相对文件名。这样 Hugo 可以把两篇文章识别为互译页面。
- 新文章默认是草稿，发布前检查标题、日期、摘要、标签和 `draft: false`。
- 周报使用 `series: ["Weekly Report"]` 和连续的 `series_order`。系列页按期数升序显示；改文件名会改变文章网址，也会影响按路径关联的 Giscus 评论。
- `featured: true` 表示可进入首页及归档页的精选区；两处都展示最近的三篇精选文章。没有设置时仍会出现在普通文章列表。
- `archetypes/default.md`、`archetypes/blog.md`、`archetypes/weekly.md` 是三种新文章模板。英文译文生成后应逐篇校对，尤其是专有名词、引用和技术命令。

## 页面与资源

`content/` 决定内容和路由；`layouts/` 仅包含需要覆盖主题的模板；`assets/css/extended/` 中的 CSS 自动并入主题样式；`assets/js/heatmap.js` 负责归档页热力图。公开图片和图标放在 `static/`。`public/`、`resources/` 和 `server/` 是本地产物，不提交。

文章内的外部图片仍依赖原图床。KaTeX、归档热力图的 ECharts、Giscus 评论分别依赖外部服务。统计使用现有自托管 Umami，脚本地址和网站 ID 在 `config.yml` 的 `params.analytics.umami` 下；统计后端连接的 PostgreSQL 不由静态网站直接访问。预览地址不会计入统计。

## 发布前检查

运行 `hugo --minify`，确认无构建错误；检查中文与英文首页、系列页、归档与热力图、搜索、RSS、文章语言切换、评论区及编辑链接。文章或资源 URL 如需变更，先确认外链与评论映射。

## 统计数据库恢复（2026-09-30）

Umami 后端部署在 `https://umami-alpha-three.vercel.app`，博客统计脚本为 `https://umami-alpha-three.vercel.app/hugo-ladder`。网站 ID 保持 `3f2ade23-d97c-46a8-95db-80ddf979cf49`，历史统计继续关联同一网站。

Supabase 新项目是 `blog-analyze-restored`（`iduxuwxrdohmghzgxjjx`），项目 URL 为 `https://iduxuwxrdohmghzgxjjx.supabase.co`。数据库连接保存在 Vercel 的 Umami 项目 `DATABASE_URL` 环境变量中，使用东京节点 Session pooler（`aws-0-ap-northeast-1.pooler.supabase.com:5432`），用户为 `postgres.iduxuwxrdohmghzgxjjx`。数据库密码只保存在后端环境变量中；静态博客通过 Umami 脚本收集统计。