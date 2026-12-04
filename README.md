# 基础学科知识库

一个用 Astro 构建的静态复习站，部署在 GitHub Pages：

**https://hsqhere.github.io/Basic-Course-database/**

> 这里只放「基础学科复习」内容，不再混在个人博客里。站点按「知识地图 → 公式定理 → 做题流程 → 例题 → 易错 → 自测」组织，目标是能直接拿来复习和刷题。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321/Basic-Course-database/
npm run build    # 产物在 dist/
npm run check    # Astro/TypeScript 检查
```

注意：`astro.config.mjs` 里设置了 `base: '/Basic-Course-database'`，本地开发地址也会带这个前缀。

## 目录结构

```
src/
  content/notes/<科目>/<章节>/index.md    # 全部复习内容
  lib/review.ts                          # 科目元数据 + 章节读取
  lib/url.ts                             # GitHub Pages 路径前缀
  lib/site.ts                            # 站点标题与导航
  layouts/Base.astro                     # 页面骨架
  layouts/NoteLayout.astro               # 章节页模板（目录、上一章/下一章）
  components/Header.astro / Footer.astro
  components/Toc.astro
  styles/tokens.css / base.css / prose.css / review.css
  plugins/                               # 公式与提示框的 markdown 插件
  pages/index.astro                      # 首页
  pages/[subject]/index.astro            # 科目主页
  pages/[subject]/[chapter]/index.astro  # 章节页
```

## 新增一章

1. 建目录：`src/content/notes/<科目>/<章节-slug>/index.md`
2. 写 frontmatter：

```yaml
---
title: 章节标题
subject: complex        # 必须和 src/lib/review.ts 里的 slug 一致
slug: complex-numbers   # URL 最后一段
chapter: 第 1 章
order: 1
summary: 一句话说明这章解决什么
importance: core        # core | common | aware
minutes: 40
tags: [复数, 开方]
updated: 2026-12-05
source: 2026 复变课件 1.1–1.2
---
```

3. 正文建议固定七段：这一章在讲什么 → 知识地图 → 公式与定理 → 做题流程 → 例题 → 易错点 → 自测。
4. `npm run build` 验证。

## Markdown 约定

**提示框**（`remark-callouts.mjs`）：

```md
> [!theorem] 柯西积分公式
> 定理内容。

> [!formula] 公式名
> ...

> [!example] 例题
> ...

> [!pitfall] 易错
> ...

> [!tip] 提示
> ...
```

类型：`theorem / definition / formula / example / pitfall / warning / tip / note / syllabus / important`。

**知识地图 / 流程图**：直接写 mermaid 代码块，客户端懒加载渲染。

````md
```mermaid
mindmap
  root((主题))
    分支一
      子项
```
````

**折叠答案**：

```md
<details>
<summary>答案与步骤</summary>

这里可以写公式、列表。

</details>
```

**自测清单**：

```md
- [ ] 能独立完成例 1
- [ ] 能说出公式的适用条件
```

## 大学资料位置

原始资料都在：

```
F:\document\电子书\大学
├─ 复变函数和积分变换
│  ├─ 2026复变函数课件       1.1–5.2
│  ├─ 2026积分变换课件       傅里叶、拉普拉斯
│  ├─ 复习课件               第二–五章 + 总复习
│  ├─ 第一章课堂练习.pdf
│  ├─ 第二章课堂练习.pdf
│  └─ 西安交大教材--复变函数(第四版)课后答案.pdf
├─ 大学物理                  第 14–21 章 PDF
├─ 理论力学（第9版I、II两册）哈工大
│  ├─ 分章 PDF 01–13
│  ├─ 教材 I、II
│  └─ 习题全解
└─ 电路
   ├─ 电路 第6版（邱关源、罗先觉）
   ├─ 学习指导与习题分析
   └─ 课件 第1–16章
```

注意：

- **没有**高等数学/微分方程的教材或课件，所以微分方程部分是按高数下册标准写的同型题。
- 复变、积分变换、电路、理论力学、大物都有课件/教材，后续应以课件例题为准。
- 课件里的公式很多是图片/OLE 对象，纯文本提取拿不到公式，需要看 PPT 截图或人工转写。
- 真题和教材插图有版权，**只做同型改编 + 标注考点**，不要整卷扫描上传。

## 部署

仓库：`HSQhere/Basic-Course-database`

GitHub → Settings → Pages → Source: `Deploy from a branch` → Branch: `main` → 目录 `/ (root)` → Save。

因为使用项目站点，构建产物里的资源路径已经带 `/Basic-Course-database` 前缀；不要去掉 `base` 配置。

## 当前进度

- ✅ 复变函数：第 1–5 章（复数、解析函数、复积分、级数、留数）
- ✅ 微分方程：第 1–4 章（一阶、二阶常系数、拉普拉斯、电路与振动）
- ⬜ 积分变换（傅里叶、拉普拉斯）
- ⬜ 电路、理论力学、大学物理（下）
- ⬜ 搜索页（当前没有）
