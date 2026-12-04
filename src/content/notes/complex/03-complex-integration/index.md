---
title: 复变函数的积分
subject: complex
slug: complex-integration
chapter: 第 3 章
order: 3
summary: 参数化换元、柯西-古萨定理、复合闭路、柯西积分公式与高阶导数公式。
importance: core
minutes: 55
tags: [复积分, 柯西定理, 柯西公式, 高阶导数]
updated: 2026-12-04
source: 2026 复变课件 3.1–3.4；第三章复习课件
---

## 这一章在讲什么

复积分有两种算法：**硬算**和**用定理**。硬算就是参数化后换成定积分；用定理则是利用「解析」这个条件，把一大类积分直接变成 $0$，或者用柯西公式把积分变成函数值。考试里大多数题都应该走第二条路。

> [!syllabus] 本章要掌握
> - 把复积分参数化成定积分（换元法，基本功）
> - 柯西-古萨定理：解析函数沿闭路积分为 $0$
> - 复合闭路定理：多连通区域怎么拆
> - 原函数与不定积分：解析且单连通时可以像实变一样算
> - 柯西积分公式与高阶导数公式

## 知识地图

```mermaid
mindmap
  root((复积分))
    定义与计算
      参数化
      路径换元
      路径无关
    基本定理
      柯西古萨定理
      复合闭路定理
    原函数
      不定积分
      牛顿莱布尼茨公式
    柯西公式
      积分公式
      高阶导数公式
```

## 公式与定理

| 名称 | 公式 | 条件 / 用途 |
| --- | --- | --- |
| 参数化 | $\displaystyle\int_C f(z)\,dz=\int_a^b f(z(t))z'(t)\,dt$ | $z=z(t)$ 是 $C$ 的参数方程 |
| 柯西-古萨 | $\displaystyle\oint_C f(z)\,dz=0$ | $f$ 在单连通区域内解析，$C$ 为闭曲线 |
| 复合闭路 | $\displaystyle\oint_C f\,dz=\sum_{k=1}^n\oint_{C_k} f\,dz$ | 区域内的闭曲线可以拆成内边界之和 |
| 原函数 | $\displaystyle\int_{z_0}^{z_1}f(z)\,dz=F(z_1)-F(z_0)$ | $f$ 在单连通区域内解析，$F'=f$ |
| 柯西公式 | $\displaystyle f(z_0)=\frac{1}{2\pi i}\oint_C\frac{f(z)}{z-z_0}\,dz$ | $f$ 在 $C$ 内及上解析，$z_0$ 在内部 |
| 高阶导数 | $\displaystyle f^{(n)}(z_0)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz$ | 同上；分母幂次决定用几阶导 |
| 估值不等式 | $\displaystyle\left\lvert\int_C f\,dz\right\rvert\le ML$ | $\lvert f\rvert\le M$，$L$ 为曲线长度 |

> [!tip] 先看奇点，再选公式
> 拿到积分先问：**被积函数在闭路内部有没有奇点？** 没有 → 柯西-古萨直接 $0$；有一个 → 柯西公式；分母是高次幂 → 高阶导数公式；有多个 → 复合闭路或留数。

## 做题流程

```mermaid
flowchart TD
  A["复积分"] --> B{"在区域内解析？"}
  B -- 是 --> C{"是闭路？"}
  C -- 是 --> D["积分为 0"]
  C -- 否 --> E["找原函数，代端点"]
  B -- 否 --> F["找奇点位置"]
  F --> G{"奇点在内部？"}
  G -- 否 --> D
  G -- 是 --> H{"分母是一次幂？"}
  H -- 是 --> I["柯西积分公式"]
  H -- 否 --> J["高阶导数公式 / 留数"]
```

## 例题

### 例 1：参数化是基本功

计算 $\displaystyle\int_C \overline{z}\,dz$，其中 $C$ 是从 $0$ 到 $1$，再到 $1+i$ 的折线。

**思路**：分段参数化，每段分别算。

第一段 $C_1$：$z=t$，$0\le t\le1$，$dz=dt$，$\overline{z}=t$：

$$\int_{C_1}\overline{z}\,dz=\int_0^1 t\,dt=\frac12.$$

第二段 $C_2$：$z=1+it$，$0\le t\le1$，$dz=i\,dt$，$\overline{z}=1-it$：

$$\int_{C_2}\overline{z}\,dz=\int_0^1(1-it)i\,dt=\int_0^1(i+t)\,dt=\frac12+i.$$

所以

$$\int_C\overline{z}\,dz=1+i.$$

> [!note] 为什么不能直接说 $0$
> $\overline{z}$ 不是解析函数，柯西-古萨定理不适用。这个例子也说明：被积函数不解析时，积分通常与路径有关。

### 例 2：柯西公式的基本形

计算 $\displaystyle\oint_{\lvert z\rvert=2}\frac{1}{z-1}\,dz$。

<details>
<summary>答案与步骤</summary>

$f(z)=1$ 在 $\lvert z\rvert\le2$ 内解析，$z_0=1$ 在内部。由柯西公式，

$$\oint_{\lvert z\rvert=2}\frac{1}{z-1}\,dz=2\pi i\cdot f(1)=2\pi i.$$

若把闭路换成 $\lvert z\rvert=\tfrac12$，奇点 $1$ 在外部，积分就是 $0$。

</details>

### 例 3：高阶导数公式

计算 $\displaystyle\oint_{\lvert z\rvert=1}\frac{\cos z}{z^3}\,dz$。

<details>
<summary>答案与步骤</summary>

取 $f(z)=\cos z$，$z_0=0$，$n=2$。由高阶导数公式，

$$\oint_{\lvert z\rvert=1}\frac{\cos z}{z^3}\,dz=\frac{2\pi i}{2!}f''(0).$$

$f''(z)=-\cos z$，所以 $f''(0)=-1$，积分等于 $-\pi i$。

</details>

### 例 4：多个奇点用复合闭路

计算 $\displaystyle\oint_{\lvert z\rvert=2}\frac{1}{z(z-1)}\,dz$。

<details>
<summary>答案与步骤</summary>

部分分式：

$$\frac{1}{z(z-1)}=\frac{1}{z-1}-\frac{1}{z}.$$

$z=1$ 与 $z=0$ 都在 $\lvert z\rvert<2$ 内，分别用柯西公式：

$$\oint\frac{1}{z-1}\,dz=2\pi i,\qquad \oint\frac{1}{z}\,dz=2\pi i.$$

两者相减得 $0$。

</details>

## 易错点

> [!pitfall] 积分最容易丢分的地方
> - **方向**：闭曲线正向是逆时针；题目说顺时针要加负号。
> - **奇点位置**：奇点在闭路外时，柯西公式不能用，积分直接是 $0$。
> - **解析范围**：柯西-古萨要求函数在**闭路及其内部**解析，只在曲线上解析不够。
> - **分母幂次**：$\dfrac{f(z)}{(z-z_0)^{n+1}}$ 对应 $n$ 阶导数，前面的系数是 $\dfrac{n!}{2\pi i}$，别漏阶乘。

## 自测

- [ ] 能独立完成例 1 的两段参数化，并解释为什么结果不是 $0$
- [ ] 能判断奇点在闭路内还是外，并选对公式
- [ ] 记住柯西公式与高阶导数公式的系数
- [ ] 能用部分分式把多个奇点拆开
- [ ] 会用估值不等式给出积分模的上界
