# [Dawnbu 的个人网站](https://dawnbu.github.io/)

## 发一篇博客

在 `_posts` 里新建 Markdown 文件，按 `年-月-日-英文短名.md` 命名，例如 `2026-12-20-my-first-note.md`。开头写好下面三项，空一行后直接写正文。

```markdown
---
title: 第一次给自己的小工具写插件
kind: 开发日志
description: 从一个快捷键开始，试着把重复操作交给插件。
---

## 为什么想做这个插件

正文从这里开始。
```

`kind` 可以填学习笔记、开发日志、随笔等。文章地址为 `/blog/my-first-note/`。每篇文章用不同的英文短名，发布后保留文件名就能保持链接有效。

## 介绍一件作品

参考 [LeafNote](./_works/leafnote.md)，在 `_works` 里新建 Markdown 文件。将封面放在 `assets`，在 `image` 中填写图片路径，在 `repo` 中填写仓库地址。没有公开仓库时可以省略 `repo`。作品地址为 `/projects/文件短名/`。

推送至 `main` 后，GitHub Pages 使用 Jekyll 生成正文、首页列表和[站点地图](https://dawnbu.github.io/sitemap.xml)。仓库公开，请把私人草稿留在仓库外。
