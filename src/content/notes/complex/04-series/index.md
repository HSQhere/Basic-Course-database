---
title: 级数展开与孤立奇点
subject: complex
slug: complex-series
chapter: 第 4 章
order: 4
summary: 幂级数收敛半径、Taylor 与 Laurent 展开、孤立奇点分类——留数计算的直接前提。
importance: core
minutes: 50
tags: [幂级数, 泰勒, 洛朗, 奇点]
updated: 2026-12-04
source: 2026 复变课件 4.1–4.5；第四章复习课件
---

## 这一章在讲什么

解析函数可以「展开成幂级数」，这是复变函数最漂亮的性质之一。Taylor 展开处理**解析点附近**，Laurent 展开处理**奇点附近的环域**。而 Laurent 展开里负幂项的多少，正好决定了奇点的类型，也决定了下一章留数怎么算。

> [!syllabus] 本章要掌握
> - 求幂级数的收敛半径
> - 在指定点做 Taylor 展开
> - 在不同环域做 Laurent 展开（同一个函数，区域不同，展开不同）
> - 判断可去奇点、极点（几阶）、本性奇点
> - 知道「收敛半径 = 到最近奇点的距离」

## 知识地图

```mermaid
mindmap
  root((级数))
    幂级数
      收敛半径
      收敛圆
    泰勒展开
      解析点附近
      系数公式
    洛朗展开
      环域
      负幂项
    孤立奇点
      可去奇点
      极点
      本性奇点
```

## 公式与定理

| 名称 | 公式 | 条件 / 用途 |
| --- | --- | --- |
| 收敛半径（比值） | $R=\lim_{n\to\infty}\left\lvert\dfrac{a_n}{a_{n+1}}\right\rvert$ | 极限存在时使用 |
| 收敛半径（根值） | $\dfrac1R=\limsup_{n\to\infty}\sqrt[n]{\lvert a_n\rvert}$ | 通用判别 |
| Taylor 定理 | $\displaystyle f(z)=\sum_{n=0}^{\infty}\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n$ | $f$ 在 $\lvert z-z_0\rvert<R$ 内解析 |
| Laurent 定理 | $\displaystyle f(z)=\sum_{n=-\infty}^{\infty}c_n(z-z_0)^n$ | 在环域 $r<\lvert z-z_0\rvert<R$ 内解析 |
| 可去奇点 | $\displaystyle\lim_{z\to z_0}f(z)$ 存在且有限 | 没有负幂项，如 $\dfrac{\sin z}{z}$ |
| $m$ 阶极点 | $\displaystyle\lim_{z\to z_0}(z-z_0)^m f(z)$ 为非零常数 | 负幂项最高到 $(z-z_0)^{-m}$ |
| 本性奇点 | 极限不存在，负幂项有无穷多项 | 如 $e^{1/z}$ 在 $0$ |
| 零点与极点 | $z_0$ 是 $f$ 的 $m$ 阶零点 ⇔ 是 $1/f$ 的 $m$ 阶极点 | 判断极点阶数很方便 |

> [!tip] 课堂要求（也是考试常见扣分点）
> 当级数写不出通项时，Taylor 展开**至少写 4 项**，Laurent 展开**至少写 5 项**。只写前两项通常拿不到过程分。

## 做题流程

```mermaid
flowchart TD
  S["拿到函数"] --> Q{"要展开，还是判奇点？"}
  Q -- 展开 --> B{"展开点 z0 是奇点？"}
  B -- 否 --> C["Taylor 展开"]
  B -- 是 --> D["在环域内 Laurent 展开"]
  Q -- 判奇点 --> E{"lim f 存在且有限？"}
  E -- 是 --> F["可去奇点"]
  E -- 否 --> G{"主部只有有限项？"}
  G -- 是 --> H["极点，看最高负幂阶数"]
  G -- 否 --> I["本性奇点"]
```

## 例题

### 例 1：收敛半径

求 $\displaystyle\sum_{n=1}^{\infty}\frac{z^n}{n}$ 的收敛半径。

**思路**：系数 $a_n=1/n$，用比值法。

$$R=\lim_{n\to\infty}\left\lvert\frac{a_n}{a_{n+1}}\right\rvert=\lim_{n\to\infty}\frac{n+1}{n}=1.$$

所以收敛圆是 $\lvert z\rvert<1$。

### 例 2：Taylor 展开

把 $f(z)=\dfrac{1}{1-z}$ 在 $z=0$ 处展开。

<details>
<summary>答案与步骤</summary>

几何级数：

$$\frac{1}{1-z}=1+z+z^2+z^3+\cdots=\sum_{n=0}^{\infty}z^n,\qquad \lvert z\rvert<1.$$

收敛半径 $R=1$，正好是到最近奇点 $z=1$ 的距离。

</details>

### 例 3：同一函数，两个环域

将 $f(z)=\dfrac{1}{z(z-1)}$ 分别在 $0<\lvert z\rvert<1$ 与 $1<\lvert z\rvert<\infty$ 展开。

<details>
<summary>答案与步骤</summary>

**在 $0<\lvert z\rvert<1$：**

$$\frac{1}{z(z-1)}=-\frac{1}{z(1-z)}=-\frac1z(1+z+z^2+\cdots)=-\frac1z-1-z-z^2-z^3-\cdots$$

**在 $1<\lvert z\rvert<\infty$：**

$$\frac{1}{z(z-1)}=\frac{1}{z^2(1-1/z)}=\frac{1}{z^2}\left(1+\frac1z+\frac1{z^2}+\cdots\right)=\frac1{z^2}+\frac1{z^3}+\frac1{z^4}+\cdots$$

同一个函数，环域不同，Laurent 展开完全不同——这是本章最容易错的地方。

</details>

### 例 4：判断奇点类型

指出下列函数在指定点的奇点类型：

1. $\dfrac{\sin z}{z}$ 在 $z=0$
2. $\dfrac{1}{(z-1)^2}$ 在 $z=1$
3. $e^{1/z}$ 在 $z=0$

<details>
<summary>答案</summary>

1. $\sin z/z=1-\dfrac{z^2}{3!}+\cdots$，没有负幂项，是**可去奇点**。
2. 负幂项最高到 $(z-1)^{-2}$，是**二阶极点**。
3. $e^{1/z}=1+\dfrac1z+\dfrac1{2!z^2}+\cdots$，负幂项无穷多，是**本性奇点**。

</details>

## 易错点

> [!pitfall] 展开题的四个坑
> - **不写环域**：Laurent 展开必须写清楚在哪个环域成立。
> - **展开点选错**：在 $z=0$ 展开和在 $z=1$ 展开是两套结果。
> - **负幂项漏项**：$0<\lvert z-z_0\rvert<R$ 时，负幂项往往从 $z^{-1}$ 或 $z^{-2}$ 开始，先通分再展开。
> - **收敛半径算错**：$R$ 等于展开点到最近奇点的距离，画个图比套公式更快。

## 自测

- [ ] 能用比值法求 $\sum \dfrac{z^n}{n!}$、$\sum n z^n$ 的收敛半径
- [ ] 能默写 $e^z$、$\sin z$、$\cos z$、$\dfrac1{1-z}$ 的 Taylor 展开
- [ ] 能在两个不同环域展开同一个分式函数
- [ ] 能判断可去奇点、极点阶数、本性奇点
- [ ] 记住「写不出通项时的项数要求」
