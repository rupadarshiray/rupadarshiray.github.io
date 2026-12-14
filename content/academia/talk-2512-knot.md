---
created: 2025-12-04T16:02:28
modified: 2025-12-04T16:02:28
tags:
  - talk/series
  - talk/attended
aliases: []
title: Rama Mishra - Polynomial knot theory
type: campus
---

> [!abstract]
> 
> You are cordially invited to the Research Spotlight Series by
> 
> Prof Rama Mishra (IISER Pune). There will be three talks in this series.
> 
> Here are the details.
> 
> 
> **Title**:  Polynomial knot theory
> 
> 1) **Lecture 1**: 
> 
> **Abstract**: In the first lecture, we will talk about the famous conjecture of Abhayankar on non-rectifiable embeddings of the affine line in the affine space as a motivation for representing knots by polynomial embeddings. We will discuss Shastri's results and also mention the existence of polynomial isotopy.  
> 
> **Time:** 4pm-5pm  
> 
> **Classroom**: AB2-2A
> 
>   
> 
> 2) **Lecture 2**: 
> 
> **Abstract:** In this lecture, we will discuss how to construct a polynomial representation for all torus knots. We will discuss the notion of degree sequence and the minimal degree sequence for knots. Finally, we will discuss how to determine minimal degree sequence for a few families of knots.
> 
>   
> 
> **Time:** 4pm-5pm  
> 
> **Classroom**: AB2-2A  
> 
>   
> 
> 3) **Lecture 3**: 
> 
> **Abstract:** In this lecture, we will discuss how polynomial knots can be used to determine other invariants of knots;  how one could look at rational knots to represent knots in real projective space and also a possibility of obtaining knotted surfaces represented by polynomial embeddings.
> 
> **Time:** 4pm-5pm  
> 
> **Classroom**: AB2-2A


- [thesis_hitesh.pdf](http://dr.iiserpune.ac.in:8080/xmlui/bitstream/handle/123456789/716/thesis_hitesh.pdf?sequence=1&isAllowed=y)
- [44_11.pdf](https://www.jstage.jst.go.jp/article/tmj1949/44/1/44_1_11/_pdf)
- [0803.3195v1.pdf](https://arxiv.org/pdf/0803.3195)
- [Geometric_Knot_Theory(MS_Thesis_20151006).pdf](http://dr.iiserpune.ac.in:8080/jspui/bitstream/123456789/4807/1/Geometric_Knot_Theory%28MS_Thesis_20151006%29.pdf)
- [Parameterized Knots](https://home.adelphi.edu/~stemkoski/knotgallery/)

> [!seealso] Keywords
> 
> - Bridge number
> - superbridge number
> - Fourier knots

- Based knots are **embeddings** that preserve a base point $$\phi: (\R \sqcup \left\{ \infty \right\}, \infty) \hookrightarrow (\R^{3} \sqcup\left\{ \infty \right\}, \infty) $$ such that a velocity $\phi ^{*}v = v^{\prime}$
- This boils down to a proper embedding $$\tilde{\phi}: \R \hookrightarrow \R^{3} $$ with some *asymptotic behaviour* outside some compact $[a,b] \subset\R$. This gives us a **non-compact knot**:

> [!definition] Non-compact knots
> A proper smooth embedding $$\psi: \R \hookrightarrow \R^{3} $$ which is *asymptotic outside a compact set*: $$ \norm{\psi(t)} \xrightarrow{t\to \infty} \infty  $$ is called a **non-compact knot**.

These will extend to an embedding $$ (\R \sqcup \left\{ \infty \right\}, \infty) \hookrightarrow (\R^{3} \sqcup\left\{ \infty \right\}, \infty)  $$
Now we can consider $$ f,g,h\in \R[t] $$such that $$\begin{align} \R &\hookrightarrow \R^{3}\\ t &\mapsto (f(t), g(t), h(t))   \end{align}$$ such that it is

- one-one
- derivative is non-zero (embedding)

(it is automatically proper and asymptotic)

> [!question]
> Does this extend as $$ \C \hookrightarrow \C^{3} $$ ?

No, because there might be $t_{1},t_{2}\in \C$ such that $$ \begin{align} f(t_{1})=f(t_{2}) \\ g(t_{1})=g(t_{2})\\ h(t_{1})=h(t_{2}) \end{align} $$
However, we may perturb coefficients of $h$ slightly to get an embedding $$ \C \hookrightarrow \C^{3} $$

A polynomial map $$\phi: \C \to \C^{n} $$ gives a $\C$-algebra homomorphism $$\phi_{*}: \C [\C^{n}] \to \C[\C]$$
and we know

> [!note] Fact
> (for algebraically closed fields) $\phi$ is an embedding if $\phi_{*}$ is surjective

> [!definition] Algebraically equivalent polynomial embeddings
> Let $$ \phi_{1},\phi_{2}: \C \to \C^{n}  $$ be two polynomial embeddings. They are **algebraically equivalent** if there is a polynomial automorphism $$ F: \C^{n} \to \C^{n} $$ such that $$ F\circ \phi_{1} = \phi_{2}$$

> [!definition] Rectifiable polynomial embeddings
> If a polynomial embedding $\phi$ is equivalent to $$ t \mapsto (t,0,\dots,0) $$ then $\phi$ is called **rectifiable**.

So a notion of "unknot".

> [!question]
> Given an embedding $$ \C \hookrightarrow \C^{n} $$ Is it rectifiable?


> [!theorem]- **(Ahyankar-Moh theorem)** Every polynomial embedding $\C \hookrightarrow \C^{2}$ is rectifiable.


> [!theorem]- **(V S)** For $n\geq 4$, every polynomial embedding $\C \hookrightarrow \C^{n}$ is rectifiable.

For $n=3$, it is still open!

> [!bug] **(Conjecture by Abhayankar, 1977)** 
> 1. There exists $$ \C \hookrightarrow \C^{2} $$ non-rectifiable polynomial embeddings
> 2. for $n\geq 3$ $$ t \mapsto (t^{n}, t^{n+1}, t+t^{n+2}) $$ are non-rectifiable!


- **Craigero** disproved conjecture 2 for $n=3,4$ 
	- $$ t \mapsto(t^{3}, t^{4}, t+ t^{5}) $$ is rectifiable
- **(Bhatwadekar, Ray)** disproved $n=5$



Consider $$ \begin{align} \R &\hookrightarrow \R^{3} \\  t &\mapsto(t^{3}, t^{4}, t+ t^{5})   \end{align} $$
Such a $\R$-polynomial is $\R$-rectifiable if there is a polynomial automorphism $$ \R^{3}\to \R^{3} $$ such that $(\phi\circ F)(t) = (t,0,0)$.

> [!seealso] Keywords
> 
> - fundamental group at $\infty$
> - rectifiable $\iff ?$ fundamental group at $\infty$

> [!theorem]- **(Shastri's theorem, 1992)** Let $K$ be a non-trivial non-compact knot. Then there exists $f,g,h\in \R[t]$ such that $$ t \mapsto (f(t), g(t), h(t)) $$ is an embedding of $\C \hookrightarrow \C^{3}$ and as an embedding $\R \hookrightarrow \R^{3}$ it is isotopic to $K$.

- For a knot $$ t \mapsto (\alpha(t), \beta(t), \gamma(t)) $$ 
	- Get a *generic* immersion, which is upto isotopy, on the $xy$-plane $$ t \mapsto (f(t), g(t)) $$ 
	- We want know the over/under crossing data. Choose an odd number of non-crossing points ![[Drawing 251204164657.excalidraw]] $$  t_{1}, \dots, t_{2n+1} $$
	- In $[t_{i-1}, t_{i}]$ are all over, now consider $$ h(t):= \pm \prod_{t} (t-t_{i})$$

> [!theorem]- Any two polynomial representation of a given knot are polynomially isotopic!

> [!definition] Shastri's trefoil
> $$ t \mapsto (t^{3}-3t, t^{4}-4t^{2}, t^{5}-10t) $$ 
> 
> 
> <iframe src="https://www.desmos.com/calculator/tlyc4gifay" style="width:100%; border:none;height:500px;"></iframe>
> 
> ^[ https://www.desmos.com/calculator/tlyc4gifay]


## $\C$-curves and their intersection numbers

> [!definition] Let $f,g\in \C[X,Y]$ intersect at $(0,0)$ and they do not have any common component passing through $(0,0)$. Then $$ I_{(0,0)}(V(f), V(g)) := \dim_{\C}  \frac{\C[[X,Y]]}{(f,g)} $$ is the **intersection number** of the curves $V(f), V(g)$.


Let $f,g\in \C[t]$  and $$ C: (f(t), g(t)) $$ and $p=(0,0)$ be a multiple point. Let $$ \alpha_{1},\dots,\alpha_{k} $$ be all the values of $t$ such that $(f,g)(t)=(0,0)$. Then $$\begin{align}  f(t) &= (t-\alpha_{1})\dots(t-\alpha_{k}) f_{1}(t) \\ g(t)&= (t-\alpha_{1})\dots(t-\alpha_{k}) g_{1}(t) \end{align}$$

...


Write $g(t)$ as a Puiseasux series in $f(t)$.

$C_{i}$ is the local branch of $C$ at $(0,0)$ corresponding to $\alpha_{i}$

Then intersection multiplicity is $$ \sum_{i,j}  I(C_{i}, C_{j}, (0,0))$$

> [!theorem]- **(Campo?)** Let $f,g\in \C[t]$ of degrees $m,n$ such that $(m,n)=1$. Then $C:(f,g)$ has $$ \frac{(m-1)(n-1)}{2} $$ intersections counted with multiplicity.

> [!theorem]- 


## Milnor number


## polynomial representations

> [!theorem]- $T(2,2n+1)$ can be represented by a polynomial of degree $(3,4n,4n+1)$


