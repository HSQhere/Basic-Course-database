# 基础学科档案

纯静态 HTML 复习站，部署在 GitHub Pages：

**https://hsqhere.github.io/Basic-Course-database/**

> 只用 HTML + CSS + 少量原生 JS，不依赖 Astro 或任何构建框架。站点已直接提交为静态文件，推送即发布。

## 页面结构

```
index.html                     首页（学科总览）
404.html                       404
styles/site.css                全部样式（设计令牌在文件顶部）
scripts/site.js                Mermaid 渲染 + 目录高亮
assets/katex/                  本地 KaTeX（公式 CSS + 字体）
assets/mermaid/                本地 Mermaid（3.5 MB，离线可用）
favicon.svg
.nojekyll                      关闭 GitHub Pages 的 Jekyll
complex/index.html             科目主页（复变函数与积分变换合并科目）
complex/exams/index.html       历年真题与详解（3 套卷 + 知识点跳转）
circuits/exams/index.html      电路历年真题与详解（4 套卷 + 旧卷考点对照）
complex/<slug>/index.html      复变部分章节页
integral/<slug>/index.html     积分变换部分章节页（已并入 subject 02，旧 /integral/ 入口重定向到 /complex/）
physics/exams/index.html       大学物理（下）历年真题与详解（3 套卷 + 量子速查附录）
ode/  circuits/  mechanics/  physics/
```

链接与资源全部使用**相对路径**，因此放在项目子路径 `/Basic-Course-database/` 下也不会 404。

## 部署

GitHub → Settings → Pages：

- Source：`Deploy from a branch`
- Branch：`main`
- Folder：`/ (root)`
- Save

推送 `main` 后 GitHub Pages 会自动发布仓库根目录。

## 内容维护

内容源与生成器保留在本机的 `authoring/`（未纳入仓库）：

- `authoring/content/<科目>/<章节>/index.md` — Markdown 源
- `authoring/build.mjs` — 生成器（unified + KaTeX + Mermaid）
- `authoring/site.css` / `authoring/site.js` — 样式与脚本模板

改完内容后在仓库根执行：

```bash
node authoring/build.mjs
```

会重新生成根目录下的全部 HTML、CSS、JS。**不需要 Astro。**

Markdown 约定：`$…$` / `$$…$$` 公式、`> [!theorem]` 提示框、```mermaid 图、`<details>` 折叠、`- [ ]` 自测清单。

## 内容范围

- 微分方程：第 1–5 章（一阶、可降阶的高阶方程、二阶常系数、拉普拉斯、电路与振动）
- 复变函数与积分变换：第 1–13 章（复变函数 5 章：复数、解析函数、复积分、级数、留数；积分变换 8 章：傅里叶变换概念/单位脉冲/性质/应用，拉普拉斯变换概念/性质/逆变换/应用），另附《傅里叶变换记忆表》《拉普拉斯变换记忆表》
- 历年真题与详解：精选 2025-2026、2024-2025 A、2023-2024 B 三套卷，逐题解析并链接到对应章节知识点
- 大学物理（下）：第 14–23 章（静电场、导体与电介质、恒定磁场、磁场作用、磁介质、电磁感应、麦克斯韦方程与电磁波、狭义相对论、早期量子论、量子力学初步）。第 23 章按 2025 级期末复习纲要标注必考 / 了解 / 不考，不考内容（薛定谔方程、不确定关系、隧道效应）只作简要介绍。
- 大学物理（下）历年真题：精选 2025-2026、2024-2025 B、2023-2024 三套卷，逐题解析并链接到对应章节知识点；量子物理部分集中在本页附录速查
- 电路：10 章（电路定律、等效变换、一般分析、电路定理、运放、动态时域、相量/正弦稳态、耦合/谐振/三相、复频域、二端口）
- 电路历年真题：精选 2022-2023、2021-2022、2020-2021、2019-2020 A 四套卷逐题解析，并附 2017-2018 A/B 两套旧卷考点对照；每题链接到对应章节知识点
- 理论力学：10 章（静力学基础、平面力系、空间力系、摩擦、点的运动学、合成运动、平面运动、动量、动量矩、动能与达朗贝尔）+ 方法总览附录（各分析方法适用场景与组合套路）
- 规划中：非正弦周期电路、电路矩阵方程

> 大学物理以课件例题为准；第 19 章已按补充课件重写；第 23 章（量子力学初步）依据 2025 级期末复习纲要突出重点，纲要明确不考的部分只作简要介绍。电路非正弦周期（第 13 章）与矩阵方程（第 15 章）暂未展开。

原始资料在 `F:\document\电子书\大学`。没有高数/微分方程教材，微分方程部分是按高数下册标准写的同型题。