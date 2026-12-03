---
created: 2025-10-24T16:59:05
modified: 2025-10-24T16:59:05
tags:
  - talk/online
  - talk/attended
aliases: []
title: Arka Banerjee - On a generalization of the Cannon conjecture
type: campus
---

> [!abstract]
> **Speaker**: Dr [Arka Banerjee](https://sites.google.com/view/arkabanerjee) (Auburn University, USA)  
> **Title**: On a generalization of the Cannon conjecture  
> **Abstract**:  The Cannon Conjecture predicts that any torsion-free hyperbolic group with 2-sphere boundary is the fundamental group of a closed aspherical 3-manifold. I will discuss a higher-dimensional analogue of this conjecture for CAT(0) groups that does not hold: for every n≥3 there exist torsion-free CAT(0) groups whose visual boundaries embed in n-sphere but that are not virtually the fundamental group of any compact aspherical (n+1)-manifold. This talk is based on joint work with Kevin Schreve.

[[2508.01075] Cyclic orders and actions of Leary--Minasyan groups on coarse $\mathrm{PD}(n)$ spaces](https://arxiv.org/abs/2508.01075)

---

> [!bug] Cannon's conjecture
> If $G$ is torsion free, word hyperbolic with Gromov boundary $$ \partial G \isom_{\cat{Top}} S^{2} $$ then it is the fundamental group of a closed, hyperbolic 3-manifold.

> [!theorem]- **(Bartels, Luck, Weinberger)** Let $G$ is torsion free, word hyperbolic with Gromov boundary $\partial G \isom S^{n}$ for $n\geq 5$ then $G$ is a fundamental group of closed, aspherical $n+1$-manifold.

> [!bug] Conjecture
> If $G$ is torsion free, CAT(0) group with $\partial G \subseteq S^{2}$, then it is virtually the fundamental group of a compact aspherical 3-manifold.

> [!theorem]- **(B-Screve)** For $n\geq 3$ there are torsion free CAT(0) group $G_{n}$ such that $\partial G_{n} \subseteq S^{n}$ but $G_{n}$ is not virtually the fundamental group of any compact aspherical $n+1$-manifold.

$$ \text{BS}(m,n):= \langle a, t \vert t^{-1}a^{m} t = a^{n} \rangle  $$

![[academia/Drawing 251024172934.excalidraw|center]]

> [!theorem]- **(Kapovich-Kleiner)** $$ \partial \text{BS}(m,n) \subseteq S^{2} $$ but $\text{BS}(m,n)$ is not virtually a fundamental group of any compact aspherical 3-manifold if $\left\vert m \right\vert\neq \left\vert n \right\vert$.

The issue is $\text{BS}(m,n)$ is not CAT(0) when $\left\vert m \right\vert\neq \left\vert n \right\vert$.

$$ \text{BS}(m,n)\isom_{\cat{quasi}} T^{2} \times \R $$

and $$ \partial \text{BS}(m,n) = \text{Cantor set} * \text{two points}$$

![[Drawing 251024173829.excalidraw|center]]


$$ \psi^{-1}\circ \psi : \underbrace{ L^{\prime}  }_{ \leq_{\text{fin}}\Z^{2} }\to \underbrace{ L^{\prime\prime} }_{  \leq_{\text{fin}}\Z^{2} } \equiv A \in \nit{GL}(n,\Q) $$ then
$$ \text{G}(A, L^{\prime}, 2) = \langle L^{\prime}, t \vert t^{-1} c t = Ac \  \forall c\in L^{\prime} \rangle  $$

> [!theorem]- $\text{G}(A,L^{\prime},n)$ is CAT(0) $\iff$ $A\in \nit{GL}(n,\Q)$ conjugate in $\nit{GL}(n,\R)$ to an ortogonal matrix.

> [!theorem]- **(B-Schreve)** $\text{G}(A,L^{\prime},n)$ are not virtually fundamental group of any compact aspherical $n+2$-manifold but $$ \partial \text{G}(A,L^{\prime},n) \subseteq S^{n} $$ when $A\in \nit{GL}(n,\Q)$ is conjugate in $\nit{GL}(n,\R)$ to an orthogonal matrix.

## how do you obstruct a group to be a fundamental group of some class of space?

On the contrary, let $$ \text{G}(A,L^{\prime},n) = \pi_{1}(\underbrace{ M^{n+1} }_{ \text{aspherical} }) $$ then $$ \text{G}(A, L^{\prime},n) \underbrace{ \curvearrowright }_{ \begin{aligned} \text{properly} \\\text{cocompactly}  \end{aligned} } \underbrace{ \widetilde{M}^{n+1} }_{ \text{contractible} } $$
This implies(?) $$ \text{G}(A,L^{\prime},n) \curvearrowright \R^{n+2} $$
 then there exists $$ f:  \text{G}(A,L^{\prime},n) \to \R^{n+2}  $$ coarse equivariant embedding.

> [!todo] 
> We prove such coarse equivariant embedding is not possible!

A concrete *toy* example of proving such a thing:

Consider $$ S= \left\{ 1,2,3,B \right\} $$
and $$ \Z_{3} \curvearrowright S$$
by cyclically permuting using $(1,2,3)$. 

> [!theorem]- There is no $\Z_{3}$-equivariant embedding $$ S \to S^{1} $$

- [I] Suppose there is some embedding $$ S\to S^{1} $$ ![[Drawing 251024175410.excalidraw|center|300]] and the action on $\Z_{3} \curvearrowright S$ extends to $S^{1}$.
- ^[**(Hruska-Stark-Tran)**] Then $\Z_{3}$ acts on the connected components of $S^{1}\setminus S$. So the action must also preserve the cyclic order of the connected component.
	- This means the action permutes the polygon ![[Drawing 251024175909.excalidraw|center|300]]
	- This implies $$ \Z_{3} \leq D_{4} $$ but the order of $D_{4}$ is $8$ and $3$ does **not** divide $8$.
- Thus such an action does not exist.
