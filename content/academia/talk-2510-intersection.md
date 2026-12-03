---
created: 2025-10-09T14:45:31
modified: 2025-10-09T14:45:31
tags:
  - talk/series
  - talk/attended
aliases: []
title: Chetan Balwe - Intersection multiplicities
type: campus
---

Two curves given by $V(f), V(g)$ in $\pmb{P}^{2}$ such that $f,g$ are coprime.

Let $f,g\in k(X)[Y]$ which is a PID, so $$ rf+sg=1 $$ for $r,s\in k(X)[Y]$. That means $$ Rf+Sg=d $$ for $R,S\in k[X][Y]$ and $d\in k[X]$.


So $$\begin{align} f(X,Y)=0=g(X,Y) &\implies d(X)=0   \\ \implies \pi_{1}(V(f)\cap V(g)) &\subset \underbrace{ V(d) }_{ \text{finite} } \subset \C \end{align}$$
The fibers of $$ \pi_{1}: \C^{2} \to \C $$ are *lines* whose intersection with $V(f), V(g)$ are finite.

Hence, $$ V(f) \cap V(g) $$ is **finite**.

## Resultants

> [!definition] Resultants 
> Let $$ \begin{align} f(X)&= a_{0} X^{m} + a_{1}X^{m-1} +\dots + a_{m}\\ g(X) &= b_{0} X^{n} + b_{1}X^{n-1} +\dots +b_{n} \end{align} $$ Then the **resultant** of $f,g$ is $$ R(f,g) := \det \begin{bmatrix} a_{0} & a_{1} & \dots & a_{m} \\ & a_{0} & a_{1} & \dots & a_{m}\\ \\ &&\underbrace{ \dots }_{ n }&& a_{0} & a_{1} & \dots & a_{m} \\ b_{1} & b_{2} & \dots & b_{n} \\ & b_{1} & b_{2} & \dots & b_{n} & \\ \\  &\underbrace{ \dots }_{ m }&& b_{1} & b_{2} & \dots & b_{n} \end{bmatrix} $$

> **Proposition:** 
> - $$ R(f,g) = \det \left( \begin{aligned} k[X]_{<n} \oplus  k[X]_{<m} &\to k[X]_{<n+m} \\ (r,s) &\mapsto rf+sg \end{aligned} \right)_{\left\{ x^{i} \right\}} A$$
> - $f,g$ have a common zero in $\pmb{P}^{1}$ $\iff$ $R(f,g)=0$

- [I] $$ (r_{1},s_{1}) + \lambda(r_{2},s_{2}) \mapsto (r_{1}+\lambda r_{2})f + (s_{1}+\lambda s_{2})g  $$


## intersection multiplicity of two curves


Let $V(f), V(g)$ be curves in $k\pmb{P}^{2}$ with no components where $$ f,g\in k[X,Y,Z] $$ be homogeneous of degree $m,n$ respectively.

Then 

> **Proposition:**  $$ R_{Z}(f,g) \in k[X,Y] $$ is a homogeneous polynomial of degree $mn$.


> [!definition] We say $V(f), V(g)$  are in **desirable position** if $[0,0,1]$ is not in $V(f)\cap V(g)$ and any line though $[0,0,1]$ has at most one point of $V(f)\cap V(g)$.

We may choose coordinates such that two curves are in *desirable poisition*.

> [!definition] $$ \begin{align} \iota_{[a_{0},a_{1},a_{2}]}(V(f), V(g)) &:= \text{mult}_{(a_{0},a_{1})} (R_{Z}(f,g))  \\ &= \max \left\{  d \middle\vert (a_{1}X-a_{2}Y) ^{d} | R_{Z}(f,g) \right\}  \end{align}$$ 


## branch representation

> [!definition] Branch representation 
> A **branch representation** in the affine plane $k \pmb{A}^{2}$ is a pair $$ (p(t),q(t)) $$ where $p,q\in k[[t]]$.
> The point $(p(0),q(0))\in k\pmb{A}^{2}$ is called the **centre** of the branch.
> We say $(p(t),q(t))$ is a branch representation on a curve $V(f)$ if $$ f(p(t),q(t))  = 0 \text{ in } k[[t]]$$
> We say a branch representation is **imprimitive** if $\exists \tau,\tilde{p}, \tilde{q}\in k[[t]]$ such that $$ \begin{align} \tau(t) = c_{r} t^{r} +\dots \text{ for } r>1 \\ p(t) = \tilde{p}(\tau(t)) \\ q(t) = \tilde{q}(\tau(t)) \end{align} $$ and otherwise we say the representation is **primitive**.
> We say two branch representations $(p(t), q(t))$ and $(\tilde{p}(t), \tilde{q}(t))$ are **equivalent** if $\exists \tau\in k[[t]]$ such that $p(t) = \tilde{p}(\tau(t)) , q(t) = \tilde{q}(\tau(t))$.
> A **branch** is an equivalence class of primitive representations $$\text{branches}_{k}:= \frac{k[[t]]\times k[[t]]}{\sim} $$


> **Proposition:** There exists an unique *branched on a curve* centered at any smooth point of a curve.

## blowups

Let $$ V(f) $$ be a curve such that $f(0,0)=0$.

We consider new variables $$ \begin{align} x^{\prime}&= x \\ y^{\prime} &= \frac{y}{x}\end{align} $$
Then this gives partially defined function $$ k \pmb{A}^{2}\to k \pmb{A}^{2} $$

![[Drawing 251017162347.excalidraw|center]]


As $f(0,0)=0$ we have $$ f(x,y) = f_{r}(x,y) + \dots $$ where $f_{i}$ is homogeneous of degree $i$ and $r>0$.

Rewriting $$\begin{align}  f(x,y) &= f(x^{\prime},y^{\prime}) \\ &= f_{r}(x^{\prime}, y^{\prime}x^{\prime}) + \dots\\ &= (x^{\prime})^{r} (f_{r}(1,y^{\prime})+\dots)  \end{align}$$
So the image if $V(f)$ has ==at least two components==.
## tangents to a branch

> [!definition] Let $p\in k[[t]]$ then $$ \mathrm{ord}_{p}(p):= \max \left\{ d\middle\vert t^{d} | p(t) \right\} $$ 
> 

Let $\gamma=[(p(t),q(t))]$ be a branch with centre $(0,0)$. Let $$ L:=V(aX+bY) $$ be a line through $(0,0)$. The intersection multiplicity $$ \iota_{p}(L,\gamma) = \mathrm{ord}_{t}(ap(t)+bq(t)) $$
Suppose $$ p(t) = a_{d} t^{d}+\dots, q(t)=b_{e}t^{e}+\dots \implies \iota_{p}(L,\gamma) \geq \min\left\{ d,e \right\}$$
