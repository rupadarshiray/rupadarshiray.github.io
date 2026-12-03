---
created: 2026-04-08T15:15:25
modified: 2026-04-08T15:15:25
tags:
  - talk/attended
aliases: []
title: Arnav Sinha - How to cut a cake fairly
type: campus
---

[[Arnav-Sinha|Arnav]] gave a talk in the GSG Seminar.

## $n>2$ by Banach and Knuster

## Dubins and Spanier

Let $$ u_{1},\dots ,u_{n} $$
be $n$ many countable additive measures on a $\sigma$-algebra $\goth{U}$ on $U$. Let $P$ be a partition of $U$ into $k$ many measurable subsets $$ A_{1},\dots,A_{k} $$
Then $$ M(P):= [u_{i}(A_{j})] $$
> [!theorem]- If $u$ is non-atomic then $$ \left\{ M(P) \middle\vert P \text{ is a partition} \right\} $$ is a convex and compact set.

This shows

> **Corollary:** Proportional division exists.

> **Corollary:** Superproportional division exists if $u_{1}\neq u_{2}$

- [I] Choose $$ u_{1}(A) > u_{2}(A) $$ 
	- Then $$\begin{align}  P_{0} &:= (A,A^{\mathsf{c}}, \emptyset, \dots)  \\ P_{i} &:= (\dots,U, \dots) \end{align}$$
	- Then there exists a $P$ such that $$ M(P) = x_{1}M(P_{0}) + x_{2}M(P_{i})+\dots  $$ for any tuple $$ (x_{1},\dots) $$ where $x_{i}\geq 0$ and $\sum_{i} x_{i}=1$
	- $$\begin{align}  x_{1} u_{1}(A) &= \lambda\alpha_{1}  \\ x_{1}u_{2}(A^{\mathsf{c}})+x_{2}&=\lambda \alpha_{2} \end{align}$$


