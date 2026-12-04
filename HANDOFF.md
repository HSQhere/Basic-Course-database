# 交接说明（给下一个会话）

## 这个项目是什么

`F:\code\Basic Course database` 是「基础学科复习知识库」，从个人博客 `F:\myblognew` 的 `/review/` 迁移出来，改成独立 Astro 静态站，部署到 `HSQhere/Basic-Course-database` 的 GitHub Pages。

## 已经完成

- 站点骨架：Astro 7 + KaTeX + Mermaid，`base: '/Basic-Course-database'`
- 首页、科目主页、章节页三层路由
- 提示框插件（`> [!theorem]` 等）、折叠答案、自测复选框、公式卡样式
- Mermaid 懒加载（`NoteLayout.astro` 里的 `note:mermaid`）
- 复变函数 5 章、微分方程 4 章内容
- 科目元数据在 `src/lib/review.ts`；新增科目/章节只改这里 + `src/content/notes`

## 下一步建议

1. **先本地验证**：`npm install && npm run build`，确认 15 页左右构建成功，打开 `/Basic-Course-database/` 检查。
2. **初始化 git / 连接远端**：
   ```bash
   git init
   git add .
   git commit -m "init: basic course knowledge base"
   git remote add origin https://github.com/HSQhere/Basic-Course-database.git
   git branch -M main
   git push -u origin main
   ```
   推送前确认凭据；不要强推覆盖远端已有内容。
3. **部署 GitHub Pages**：Settings → Pages → Deploy from a branch → main / (root)。
4. **继续内容**：
   - 积分变换（复用复变第 5 章的拉普拉斯，补傅里叶变换）
   - 电路（邱关源第 6 版 + 16 章课件，优先级最高）
   - 理论力学（哈工大第 9 版）
   - 大学物理下（第 14–21 章 PDF）
5. **可选功能**：搜索页（当前没有）、公式速查总表、打印样式已包含在 `review.css`。

## 资料来源

`F:\document\电子书\大学`：

- `复变函数和积分变换/2026复变函数课件`、`2026积分变换课件`、`复习课件`、第一/二章课堂练习
- `大学物理/` 第 14–21 章 PDF
- `理论力学（第9版I、II两册）哈工大/` 分章 PDF、教材、习题全解
- `电路/` 邱关源第 6 版、学习指导、第 1–16 章课件
- **没有**高数/微分方程资料，微分方程内容是按高数下册标准写的同型题

## 已知限制

- PPT 公式多为图片，文本提取不到公式；需要看截图或人工转写。
- 真题/教材插图有版权：只做同型改编 + 考点标注，不整卷上传。
- `src/lib/url.ts` 的 `withBase()` 必须用于所有手写站内链接，否则子路径部署会 404。
