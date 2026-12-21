# AGENTS.md — 供 Coding Agent 的项目约束

## 项目概况

- 个人博客「LybertiLife」，Hugo + PaperMod 主题（git submodule，固定提交）。
- 中英双语：`content/zh/`（默认语言，无前缀）、`content/en/`（`/en/` 前缀）。
- 部署：push 到 `master` → GitHub Actions（`.github/workflows/gh-pages.yml`）→ 构建 `public/` → 发布到 `gh-pages` 分支 → GitHub Pages。
- 主域名 `https://blog.lyberti.xyz/`（`celiachu.github.io` 301 跳转）。`baseURL` 在 `config.yml`。

## 硬性约束

1. **不主动修改文章正文**。`content/` 下的文章是作者的内容，除非任务明确要求，不改写、润色或"修复"文字。
2. **不改文件名/slug**。文件名即 URL，改名会破坏外链与 Giscus 评论映射。
3. **草稿纪律**：`draft: true` 的文章不进生产环境；不要把未准备公开的内容提交到 master。
4. **不引入构建产物**：`public/`、`resources/`、`server/` 已被 gitignore，不要提交。
5. **不改主题 submodule** 的上游代码；需要覆盖时放 `layouts/`、`assets/` 下（Hugo 的覆盖机制）。

## 常用命令

```bash
git submodule update --init   # 首次克隆后初始化 PaperMod 主题
hugo server --baseURL http://localhost:1313   # 本地预览（必须覆盖 baseURL，否则链接跳到正式域名）
hugo server -D --baseURL http://localhost:1313  # 含草稿预览
hugo --minify                # 生产构建（与 CI 一致）
```

CI 使用 Hugo Extended `0.154.2`（与本地保持一致），构建失败不会部署。

## 结构速查

- 站点配置：`config.yml`（语言、菜单、taxonomy、giscus、umami、fuse 搜索参数）
- 主题覆盖模板：`layouts/`（仅放需要自定义的部分）
- 全站样式：`assets/css/extended/custom.css`、`heatmap.css`（自动并入主题）
- 自定义 JS：`assets/js/`（如 heatmap.js）
- 公开静态资源：`static/`（favicon、CNAME 等）
- 文章模板：`archetypes/{default,blog,weekly}.md`

## 验证清单（改动后）

- [ ] `hugo --minify` 无错误
- [ ] 中英文首页、文章页、归档、标签、搜索页正常
- [ ] `public/sitemap.xml`、各语言 `index.xml`（RSS）、搜索 `index.json` 已生成
- [ ] draft 文章不在产物中
- [ ] 文章页语言切换链接正确

## 注意事项

- 统计：Umami 自托管，`extend_head.html` 中 `data-domains` 必须与主域名一致。
- 评论：Giscus，`config.yml` 的 `params.giscus`，按 URL pathname 映射。
- 数学公式：KaTeX CDN（`layouts/partials/math.html`），全站默认开启。
- 归档与恢复说明见 `ARCHIVE.md`；写作流程见 `WRITING.md`。
