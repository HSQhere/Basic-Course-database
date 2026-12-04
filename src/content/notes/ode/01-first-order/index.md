---
title: 一阶微分方程
subject: ode
slug: first-order
chapter: 第 1 章
order: 1
summary: 可分离变量、齐次、一阶线性——先识别类型，再套对应方法。
importance: core
minutes: 40
tags: [一阶方程, 可分离, 一阶线性, 建模]
updated: 2026-12-04
source: 高等数学下册 · 微分方程；电路 RC/RL 暂态建模
---

## 这一章在讲什么

一阶方程看起来花样很多，其实考试里就三类：**可分离变量、齐次型、一阶线性**。做题的第一步不是算，而是判断它属于哪一类。类型判断对了，方法就是固定的。

> [!syllabus] 本章要掌握
> - 把方程写成 $\dfrac{dy}{dx}=f(x)g(y)$ 并分离变量
> - 识别齐次型 $y'=\varphi(y/x)$，用 $u=y/x$ 换元
> - 一阶线性标准形 $y'+P(x)y=Q(x)$ 的通解公式
> - 用初始条件确定常数
> - 能把简单的 RC/RL 电路列成一阶方程

## 知识地图

```mermaid
mindmap
  root((一阶方程))
    可分离变量
      分离后两边积分
      注意常解
    齐次型
      令 u 等于 y 比 x
      化为可分离
    一阶线性
      标准形
      通解公式
    建模
      按物理定律列式
      初值定常数
```

## 公式与定理

| 类型 | 形式 / 解法 | 条件 / 注意 |
| --- | --- | --- |
| 可分离变量 | $\dfrac{dy}{dx}=f(x)g(y)\Rightarrow\displaystyle\int\frac{dy}{g(y)}=\int f(x)\,dx+C$ | 先检查 $g(y)=0$ 是否给出常解 |
| 齐次型 | $y'=\varphi\left(\dfrac{y}{x}\right)$，令 $u=\dfrac{y}{x}$，则 $y'=u+xu'$ | 换元后应化为可分离方程 |
| 一阶线性 | $y'+P(x)y=Q(x)$ | 先化成标准形，$P,Q$ 的符号别抄错 |
| 通解公式 | $y=e^{-\int P\,dx}\left(\displaystyle\int Q\,e^{\int P\,dx}dx+C\right)$ | 积分因子是 $e^{\int P\,dx}$ |
| 初始条件 | 把 $x_0,y_0$ 代入通解求 $C$ | 有初值才是特解 |

> [!tip] 识别顺序
> 先看能不能分离；不能分离再看右边是不是只含 $y/x$；还不是，就整理成 $y'+P(x)y=Q(x)$。三类都不是，才考虑换元或其他方法。

## 做题流程

```mermaid
flowchart TD
  A["一阶方程"] --> B{"能写成 g(y)dy = f(x)dx？"}
  B -- 能 --> C["分离变量，两边积分"]
  B -- 不能 --> D{"右边只含 y/x？"}
  D -- 是 --> E["令 u=y/x，化为可分离"]
  D -- 否 --> F{"是 y' + P(x)y = Q(x)？"}
  F -- 是 --> G["套一阶线性通解公式"]
  F -- 否 --> H["换元或超出本课范围"]
```

## 例题

### 例 1：可分离变量

解 $y'=2xy$，且 $y(0)=1$。

**思路**：把 $y$ 和 $x$ 分到两边。

$$\frac{dy}{y}=2x\,dx\Rightarrow \ln\lvert y\rvert=x^2+C.$$

所以 $y=Ce^{x^2}$。代入 $y(0)=1$ 得 $C=1$，因此

$$y=e^{x^2}.$$

### 例 2：齐次型换元

解 $y'=\dfrac{x+y}{x}$，且 $y(1)=0$。

<details>
<summary>答案与步骤</summary>

右边写成 $1+\dfrac{y}{x}$，令 $u=\dfrac{y}{x}$，则 $y=xu$，$y'=u+xu'$。代入：

$$u+xu'=1+u\Rightarrow xu'=1\Rightarrow u=\ln\lvert x\rvert+C.$$

所以 $y=x\ln\lvert x\rvert+Cx$。由 $y(1)=0$ 得 $C=0$，即

$$y=x\ln\lvert x\rvert.$$

</details>

### 例 3：一阶线性

解 $y'+y=e^{-x}$，且 $y(0)=0$。

<details>
<summary>答案与步骤</summary>

这里 $P=1$，$Q=e^{-x}$，积分因子 $e^{\int 1\,dx}=e^x$。由通解公式：

$$y=e^{-x}\left(\int e^{-x}e^x\,dx+C\right)=e^{-x}(x+C).$$

代入 $y(0)=0$ 得 $C=0$，所以

$$y=xe^{-x}.$$

</details>

## 易错点

> [!pitfall] 一阶方程四个坑
> - **丢常解**：分离变量时除以 $g(y)$，要先单独检查 $g(y)=0$。
> - **绝对值**：$\int \frac{dy}{y}=\ln\lvert y\rvert$，最后再根据初值去掉绝对值。
> - **齐次判断**：只有右边能写成 $y/x$ 的函数才算齐次，$y'=\frac{y}{x}+x$ 不是。
> - **标准形**：一阶线性必须先整理成 $y'+P(x)y=Q(x)$，$P$ 的符号容易错。

## 自测

- [ ] 能判断 $y'=x^2y$、$y'=\frac{y}{x}+1$、$y'+2xy=x$ 各属于哪一类
- [ ] 能独立解出例 1–3，并检查初值
- [ ] 知道分离变量时为什么要单独检查 $g(y)=0$
- [ ] 能把 RC 电路的 $RC\,u_C'+u_C=U_s$ 认成一阶线性方程
