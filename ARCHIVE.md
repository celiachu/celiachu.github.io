# ARCHIVE.md — 旧博客归档与恢复说明

本文件记录博客历史版本的归档位置与恢复方法。不包含任何凭据或隐私信息。

## 归档点

| 归档 | 位置 | 说明 |
| --- | --- | --- |
| 基线 tag | `hugo-baseline-2026-12` | 2026-12-22 视觉改版与域名切换前的完整源码状态 |
| Git 历史 | `master` 分支全部历史 | 自建站以来的每一次提交均可回溯 |
| 线上产物 | `gh-pages` 分支 | 每次部署的完整静态站点，随时可恢复为 Pages 发布源 |

## 恢复方法

### 恢复到某个历史版本

```bash
git fetch --tags
git checkout hugo-baseline-2026-12   # 或任意 commit/tag
```

### 恢复整个旧站（含文章与配置）

仓库 Git 历史即完整备份。任何时刻的源码状态 = 某个 commit；线上状态 = `gh-pages` 分支。

如需把 `gh-pages` 作为 Pages 发布源临时回滚：在 GitHub 仓库 Settings → Pages 中将发布源切回 `gh-pages` 分支对应目录（根目录），即可恢复上一次部署的静态站点。

### 私有归档仓库（可选）

如建立了独立私有归档仓库（例如 `lifeweekly-archive`），其内容与本仓库 master + gh-pages 分支一致，用于仓库意外丢失时的灾备。恢复方式：将归档仓库 clone 后，推送其分支回 `celiachu/celiachu.github.io`。

## 注意

- 文章正文以 `content/` 下的 Markdown 为准，Git 历史中可找回任意历史版本。
- 外链图片（图床）不在本仓库控制范围内，若图床失效需另行处理。
