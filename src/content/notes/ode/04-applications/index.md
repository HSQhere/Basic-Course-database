---
title: 应用题：电路与振动
subject: ode
slug: applications
chapter: 第 4 章
order: 4
summary: 把 RC/RL 一阶电路和 RLC、弹簧-质量-阻尼二阶系统列成方程并解释结果。
importance: common
minutes: 40
tags: [应用, RC, RL, RLC, 振动]
updated: 2026-12-04
source: 电路（邱关源）一阶/二阶暂态；理论力学 · 振动
---

## 这一章在讲什么

微分方程在工科里的用法不是「解着玩」，而是**把物理系统翻译成方程**。这一章只做两件事：把 RC/RL 列成一阶线性方程，把 RLC 和弹簧-质量-阻尼列成二阶常系数方程，然后解释时间常数、阻尼和稳态。

> [!syllabus] 本章要掌握
> - 建模四步：设变量 → 列方程 → 代初值 → 解释结果
> - RC 充电、RL 电流的一阶方程与时间常数
> - RLC 串联与弹簧-质量-阻尼的对应关系
> - 用阻尼比判断过阻尼 / 临界阻尼 / 欠阻尼

## 知识地图

```mermaid
mindmap
  root((应用题))
    建模步骤
      设变量
      列方程
      代初值
      解释结果
    一阶电路
      RC 充电
      RL 电流
    二阶系统
      RLC 串联
      弹簧质量阻尼
    结果分析
      时间常数
      阻尼类型
```

## 公式与定理

| 系统 | 方程 | 解 / 关键量 |
| --- | --- | --- |
| RC 充电 | $RC\,u_C'+u_C=U_s$ | $u_C=U_s(1-e^{-t/RC})$，$\tau=RC$ |
| RL 电流 | $L\,i'+Ri=U_s$ | $i=\dfrac{U_s}{R}(1-e^{-Rt/L})$，$\tau=L/R$ |
| RLC 串联 | $Lq''+Rq'+\dfrac1Cq=U_s$ | $q$ 为电荷，$i=q'$；$\omega_0=\dfrac{1}{\sqrt{LC}}$ |
| 弹簧-质量-阻尼 | $mx''+cx'+kx=F(t)$ | $\omega_0=\sqrt{k/m}$，$\zeta=\dfrac{c}{2\sqrt{km}}$ |
| 阻尼判断 | $\zeta>1$ 过阻尼，$\zeta=1$ 临界，$\zeta<1$ 欠阻尼 | 欠阻尼会振荡，过阻尼不振荡 |
| 欠阻尼解 | $x=e^{-\zeta\omega_0t}(C_1\cos\omega_dt+C_2\sin\omega_dt)$ | $\omega_d=\omega_0\sqrt{1-\zeta^2}$ |

> [!tip] 电路和力学的对应
> $L\leftrightarrow m$，$R\leftrightarrow c$，$\dfrac1C\leftrightarrow k$，$q\leftrightarrow x$，$U_s\leftrightarrow F$。所以 RLC 和弹簧-质量-阻尼是同一套数学，只要会一个，另一个就是换符号。

## 做题流程

```mermaid
flowchart TD
  A["实际问题"] --> B["设变量，画简图"]
  B --> C{"一阶还是二阶？"}
  C -- 一阶 --> D["列 RC / RL 方程"]
  C -- 二阶 --> E["列 RLC / 牛顿方程"]
  D --> F["代入初值求解"]
  E --> F
  F --> G["解释时间常数 / 阻尼 / 稳态"]
```

## 例题

### 例 1：RC 充电

$R=1\,\mathrm{k\Omega}$，$C=1\,\mathrm{\mu F}$，$U_s=5\,\mathrm{V}$，电容初始电压为 $0$。求 $u_C(t)$。

**思路**：先算时间常数，再套一阶解。

$$\tau=RC=10^3\times10^{-6}=10^{-3}\,\mathrm{s}.$$

$$u_C(t)=5\left(1-e^{-1000t}\right)\,\mathrm{V}.$$

大约经过 $3\tau=3\,\mathrm{ms}$ 就充到 $95\%$。

### 例 2：RL 电流

$L=1\,\mathrm{H}$，$R=2\,\Omega$，$U_s=10\,\mathrm{V}$，初始电流为 $0$。求 $i(t)$。

<details>
<summary>答案与步骤</summary>

时间常数 $\tau=L/R=0.5\,\mathrm{s}$，稳态电流 $U_s/R=5\,\mathrm{A}$。

$$i(t)=5\left(1-e^{-2t}\right)\,\mathrm{A}.$$

</details>

### 例 3：弹簧-质量-阻尼

$m=1$，$c=2$，$k=5$，$x(0)=1$，$x'(0)=0$，无外力。求 $x(t)$ 并判断阻尼类型。

<details>
<summary>答案与步骤</summary>

方程：

$$x''+2x'+5x=0.$$

特征根 $r=-1\pm2i$，所以

$$x=e^{-t}(C_1\cos2t+C_2\sin2t).$$

由 $x(0)=1$ 得 $C_1=1$；求导后代 $x'(0)=0$ 得 $-1+2C_2=0$，$C_2=\dfrac12$。因此

$$x=e^{-t}\left(\cos2t+\frac12\sin2t\right).$$

$\omega_0=\sqrt5$，$\zeta=\dfrac{2}{2\sqrt5}=\dfrac{1}{\sqrt5}<1$，是**欠阻尼**，会振荡衰减。

</details>

## 易错点

> [!pitfall] 应用题四个坑
> - **单位不统一**：$\mathrm{k\Omega}$、$\mathrm{\mu F}$、$\mathrm{mH}$ 先换成基本单位再算 $\tau$。
> - **初值用错**：电容电压不能突变、电感电流不能突变，初值通常从这里来。
> - **阻尼判断**：先算 $\omega_0$ 和 $\zeta$，不要只看 $c$ 的大小。
> - **瞬态与稳态**：$t\to\infty$ 的稳态值要和初值分开说，别把两者混在一起。

## 自测

- [ ] 能写出 RC、RL 的方程、时间常数和稳态值
- [ ] 能说出 RLC 与弹簧-质量-阻尼的对应关系
- [ ] 给定 $m,c,k$ 能算出 $\omega_0,\zeta$ 并判断阻尼类型
- [ ] 能独立完成例 1–3，并解释结果
