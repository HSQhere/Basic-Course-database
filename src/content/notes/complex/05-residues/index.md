---
title: 留数定理与实积分
subject: complex
slug: residues
chapter: 第 5 章
order: 5
summary: 留数的三种算法、留数定理，以及三角积分、有理积分、含指数因子积分三类模型。
importance: core
minutes: 60
tags: [留数, 极点, 实积分, 围道]
updated: 2026-12-04
source: 2026 复变课件 5.1–5.2；第五章复习课件；总复习
---

## 这一章在讲什么

留数是 Laurent 展开中 $(z-z_0)^{-1}$ 项的系数。它看起来只是一个系数，但配合留数定理，就能把**闭路积分**变成「数奇点、算留数、乘 $2\pi i$」；再配合围道，就能把一大类**实积分**变成复积分。这是复变函数里最像「工具」的一章。

> [!syllabus] 本章要掌握
> - 留数的定义与三种计算方法（一阶极点、$m$ 阶极点、无穷远点）
> - 留数定理：闭路积分 = $2\pi i$ 乘内部留数之和
> - 三类实积分的标准围道与转化公式
> - 只记公式、会用即可；不要求推导公式来源

## 知识地图

```mermaid
mindmap
  root((留数))
    定义
      积分定义
      洛朗系数
    计算
      一阶极点
      m 阶极点
      无穷远点
    留数定理
      闭路积分
      留数之和
    三类实积分
      三角有理式
      有理函数
      含指数因子
```

## 公式与定理

| 名称 | 公式 | 条件 / 用途 |
| --- | --- | --- |
| 留数定义 | $\operatorname{Res}f(z_0)=\dfrac{1}{2\pi i}\displaystyle\oint_C f(z)\,dz$ | $z_0$ 是孤立奇点，$C$ 包围它 |
| 一阶极点 | $\operatorname{Res}f(z_0)=\lim_{z\to z_0}(z-z_0)f(z)$ | 分母一次、分子不为零 |
| $m$ 阶极点 | $\operatorname{Res}f(z_0)=\dfrac{1}{(m-1)!}\lim_{z\to z_0}\dfrac{d^{m-1}}{dz^{m-1}}\left[(z-z_0)^mf(z)\right]$ | 分母 $(z-z_0)^m$ |
| 无穷远点 | $\operatorname{Res}f(\infty)=-\operatorname{Res}_{z=0}\left[\dfrac{1}{z^2}f\!\left(\dfrac1z\right)\right]$ | 注意前面的负号 |
| 留数定理 | $\displaystyle\oint_C f(z)\,dz=2\pi i\sum_{k=1}^{n}\operatorname{Res}f(z_k)$ | $f$ 在 $C$ 内除奇点外解析 |
| 留数之和 | 所有有限奇点留数 + $\operatorname{Res}f(\infty)=0$ | 用来检查或间接求无穷远留数 |
| 三角积分 | $z=e^{i\theta}$，$\cos\theta=\dfrac{z+z^{-1}}2$，$\sin\theta=\dfrac{z-z^{-1}}{2i}$，$d\theta=\dfrac{dz}{iz}$ | 积分区间 $0$ 到 $2\pi$ |
| 有理积分 | $\displaystyle\int_{-\infty}^{\infty}\frac{P(x)}{Q(x)}\,dx=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}\frac{P}{Q}$ | $\deg Q\ge\deg P+2$，$Q$ 无实根 |
| 含指数因子 | $\displaystyle\int_{-\infty}^{\infty}R(x)e^{i\alpha x}\,dx=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}\left[R(z)e^{i\alpha z}\right]$ | $\alpha>0$，用 Jordan 引理 |

> [!tip] 三种实积分的识别
> 看到 $0$ 到 $2\pi$、只含 $\sin\theta,\cos\theta$ → 单位圆；看到 $\int_{-\infty}^{\infty}$ 的有理式 → 上半平面大围道；看到 $e^{i\alpha x}$、$\cos\alpha x$、$\sin\alpha x$ → 上半平面 + Jordan 引理。

## 做题流程

```mermaid
flowchart TD
  A["实积分"] --> B{"属于哪一类？"}
  B -- 三角有理式 --> C["令 z=e^{iθ}，化为单位圆积分"]
  B -- 有理函数 --> D["上半平面大围道"]
  B -- 含指数因子 --> E["上半平面 + Jordan 引理"]
  C --> F["找圆内奇点"]
  D --> G["找上半平面奇点"]
  E --> G
  F --> H["算留数，乘 2πi"]
  G --> H
```

## 例题

### 例 1：一阶极点的留数

求 $f(z)=\dfrac{1}{z(z-1)}$ 在 $z=0$ 与 $z=1$ 的留数。

**思路**：两个都是一阶极点，直接用 $\lim (z-z_0)f(z)$。

$$\operatorname{Res}f(0)=\lim_{z\to0}z\cdot\frac{1}{z(z-1)}=\frac{1}{-1}=-1,$$

$$\operatorname{Res}f(1)=\lim_{z\to1}(z-1)\cdot\frac{1}{z(z-1)}=1.$$

### 例 2：三角有理式

计算 $\displaystyle\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$。

<details>
<summary>答案与步骤</summary>

令 $z=e^{i\theta}$，则 $\cos\theta=\dfrac{z+z^{-1}}2$，$d\theta=\dfrac{dz}{iz}$。代入：

$$\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}=\oint_{\lvert z\rvert=1}\frac{dz}{i(2z^2+5z+2)}.$$

分母 $2z^2+5z+2=(2z+1)(z+2)$，圆内只有 $z=-\tfrac12$。一阶极点留数：

$$\operatorname{Res}_{z=-1/2}\frac{1}{i(2z^2+5z+2)}=\frac{1}{i(4z+5)}\Big|_{z=-1/2}=\frac{1}{3i}.$$

所以原积分

$$=2\pi i\cdot\frac{1}{3i}=\frac{2\pi}{3}.$$

</details>

### 例 3：有理函数

计算 $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{x^2+1}$。

<details>
<summary>答案与步骤</summary>

上半平面奇点只有 $z=i$，是一阶极点：

$$\operatorname{Res}_{z=i}\frac{1}{z^2+1}=\frac{1}{2z}\Big|_{z=i}=\frac{1}{2i}.$$

所以

$$\int_{-\infty}^{\infty}\frac{dx}{x^2+1}=2\pi i\cdot\frac{1}{2i}=\pi.$$

</details>

### 例 4：含指数因子

计算 $\displaystyle\int_{-\infty}^{\infty}\frac{\cos x}{x^2+1}\,dx$。

<details>
<summary>答案与步骤</summary>

先算 $\displaystyle\int_{-\infty}^{\infty}\frac{e^{ix}}{x^2+1}\,dx$，最后取实部。

上半平面奇点 $z=i$，留数：

$$\operatorname{Res}_{z=i}\frac{e^{iz}}{z^2+1}=\frac{e^{iz}}{2z}\Big|_{z=i}=\frac{e^{-1}}{2i}.$$

所以

$$\int_{-\infty}^{\infty}\frac{e^{ix}}{x^2+1}\,dx=2\pi i\cdot\frac{e^{-1}}{2i}=\frac{\pi}{e}.$$

取实部，原积分也是 $\dfrac{\pi}{e}$。

</details>

## 易错点

> [!pitfall] 实积分围道的五个坑
> 1. **只算上半平面**：下半平面的奇点不算；实轴上的奇点要单独处理（主值或小半圆）。
> 2. **次数条件**：有理函数要求分母次数至少比分子高 $2$，否则大圆弧不趋于 $0$。
> 3. **Jordan 引理方向**：含 $e^{i\alpha x}$ 时要求 $\alpha>0$，上半平面闭合。
> 4. **$\cos$ 与 $\sin$**：算 $e^{iz}$ 后，$\cos$ 取实部，$\sin$ 取虚部，别混。
> 5. **无穷远留数的负号**：$\operatorname{Res}f(\infty)=-\operatorname{Res}_{z=0}\left[\frac1{z^2}f(1/z)\right]$。

## 自测

- [ ] 能默写一阶极点、$m$ 阶极点、无穷远点的留数公式
- [ ] 能把 $\int_0^{2\pi}R(\cos\theta,\sin\theta)d\theta$ 化成单位圆积分
- [ ] 能判断有理积分该用上半平面哪些奇点
- [ ] 能区分 $\cos$ 取实部、$\sin$ 取虚部
- [ ] 能用「所有留数之和为 $0$」检查结果
