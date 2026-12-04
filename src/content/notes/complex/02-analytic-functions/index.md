---
title: 解析函数与初等函数
subject: complex
slug: analytic-functions
chapter: 第 2 章
order: 2
summary: 可导与解析的判别、C-R 方程，以及指数、对数、三角和幂函数的复变版本。
importance: core
minutes: 45
tags: [解析, 柯西-黎曼, 初等函数, 对数]
updated: 2026-12-04
source: 2026 复变课件 2.1–2.2；第二章复习课件
---

## 这一章在讲什么

实变函数里「可导」是一个很自然的操作；到了复变函数，可导的要求强得多——**从任何方向逼近都必须得到同一个导数**。这个额外的约束就是柯西-黎曼（C-R）方程，也是「解析」这个词的全部分量。

> [!syllabus] 本章要掌握
> - 用定义判断可导，用 C-R 方程判断可导／解析
> - 区分「在一点可导」与「在区域内解析」
> - 由实部（或虚部）求解析函数
> - 指数、三角、双曲、对数、幂函数的定义与主值
> - 用指数形式或对数解复方程

## 知识地图

```mermaid
mindmap
  root((解析函数))
    导数
      定义
      可导必连续
      求导法则
    解析
      邻域内处处可导
      C-R 方程
      判别方法
    初等函数
      指数函数
      三角函数
      双曲函数
      对数函数
      幂函数
```

## 公式与定理

| 名称 | 公式 | 条件 / 用途 |
| --- | --- | --- |
| 导数定义 | $f'(z_0)=\lim_{\Delta z\to0}\dfrac{f(z_0+\Delta z)-f(z_0)}{\Delta z}$ | 极限与路径无关才算可导 |
| C-R 方程 | $u_x=v_y,\quad u_y=-v_x$ | 可导的必要条件；加上偏导连续则充分 |
| 解析定义 | 在 $z_0$ 的某邻域内处处可导 | 只在一点可导不算解析 |
| 指数函数 | $e^z=e^x(\cos y+i\sin y)$ | 处处解析，周期 $2\pi i$ |
| 三角公式 | $\sin z=\dfrac{e^{iz}-e^{-iz}}{2i}$，$\cos z=\dfrac{e^{iz}+e^{-iz}}{2}$ | 复平面处处解析 |
| 双曲公式 | $\operatorname{sh}z=\dfrac{e^z-e^{-z}}{2}$，$\operatorname{ch}z=\dfrac{e^z+e^{-z}}{2}$ | 与三角只差一个 $i$ |
| 对数函数 | $\operatorname{Ln}z=\ln\lvert z\rvert+i(\arg z+2k\pi)$ | 多值；主值取 $\operatorname{Arg}z\in(-\pi,\pi]$ |
| 幂函数 | $z^\alpha=e^{\alpha\operatorname{Ln}z}$ | 一般多值，$\alpha$ 为整数时单值 |
| 导数法则 | $(z^n)'=nz^{n-1}$，$(e^z)'=e^z$，$(\sin z)'=\cos z$ | 与实变形式相同 |

> [!theorem] 判别解析的两步
> 1. 先看 $u,v$ 是否满足 C-R 方程；
> 2. 再看偏导数是否在**某邻域内连续**。两步都成立，才能说解析。

## 做题流程

```mermaid
flowchart TD
  A["判断可导 / 解析"] --> B{"是已知初等函数？"}
  B -- 是 --> C["在定义域内直接判解析"]
  B -- 否 --> D["写出 u 与 v"]
  D --> E["验证 C-R 方程"]
  E --> F{"只在一点成立？"}
  F -- 是 --> G["该点可导，但不解析"]
  F -- 否 --> H["邻域内成立则解析"]
```

## 例题

### 例 1：$\lvert z\rvert^2$ 只在原点可导

讨论 $f(z)=\lvert z\rvert^2$ 的可导性与解析性。

**思路**：写成 $u+iv$，再用 C-R。

$u=x^2+y^2$，$v=0$。于是 $u_x=2x$，$u_y=2y$，$v_x=v_y=0$。

C-R 要求 $2x=0$ 且 $2y=0$，只有 $z=0$ 满足。所以 $f$ 只在原点可导；原点的任何邻域内都不解析，因此**处处不解析**。

### 例 2：由实部求解析函数

设 $u=x^3-3xy^2$，求解析函数 $f(z)=u+iv$，且 $f(0)=0$。

<details>
<summary>答案与步骤</summary>

由 $v_y=u_x=3x^2-3y^2$，对 $y$ 积分得

$$v=3x^2y-y^3+\varphi(x).$$

再由 $v_x=-u_y=6xy$，得 $6xy+\varphi'(x)=6xy$，所以 $\varphi'(x)=0$，$\varphi=C$。

因此 $f=z^3+Ci$。由 $f(0)=0$ 得 $C=0$，即

$$f(z)=z^3.$$

</details>

### 例 3：解复方程

解方程 $e^z=1+\sqrt{3}i$。

<details>
<summary>答案与步骤</summary>

右边模为 $2$，幅角为 $\pi/3$，所以

$$e^z=2e^{i(\pi/3+2k\pi)}.$$

两边取对数：

$$z=\ln 2+i\left(\frac{\pi}{3}+2k\pi\right),\qquad k\in\mathbb{Z}.$$

</details>

## 易错点

> [!pitfall] 别把必要条件当充分条件
> C-R 方程只是**可导的必要条件**。要保证可导，还需要偏导数连续；要保证解析，必须在整个邻域内成立。
>
> - $\overline{z}$、$\lvert z\rvert^2$ 都不是解析函数；
> - 复对数 $\operatorname{Ln}z$ 是多值的，写主值时要单独说明；
> - 复变函数里 $\sin z$、$\cos z$ 可以无界，不能照搬实变的有界性。

## 自测

- [ ] 能用定义证明 $f(z)=\overline{z}$ 处处不可导
- [ ] 能写出 C-R 方程，并说明它为什么不是充分条件
- [ ] 会由 $u$ 或 $v$ 求另一个，并确定常数
- [ ] 会求 $\operatorname{Ln}(-1)$ 的全部值与主值
- [ ] 会解 $e^z=a$、$\sin z=0$ 这类方程
