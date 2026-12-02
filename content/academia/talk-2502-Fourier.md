---
created: 2025-02-20T17:07:27
modified: 2025-02-20T17:07:27
tags:
  - slides
  - fest
  - talk/byme
title: "Science Fest '25 at IISER Mohali: Signals and Fourier analysis"
type: campus
aliases: []
---

> [!abstract] 
> Date: 1st March
> Time: 9 am - 1 pm & 2 pm - 5 pm
> Venue: Gazebo, Academic Block classroom 
>
> A Solar Astronomy workshop that aims to introduce the fascinating field of Radio Astronomy via a hands-on approach by exploring The Sun and The Milky Way galaxy using an actual radio telescope.  
> 
> Why should you participate? You get to learn the fundamentals of radio astronomy, the electronics behind telescopes, signal processing and Fourier analysis A chance to learn how radio telescopes help us explore the universe through hands-on activities  Discover how radio telescopes help us explore the universe through hands-on activities and engaging sessions. 
> 
> The Workshop will have 4 stages: 
> - Stage 1: Instrumentation and Electronics: Session to explore the engineering behind the construction ”lens” of radio telescope, the antenna.
> - Stage 2: Observation: Session on the astronomical basis of radio astronomy 
> - Stage 3: Data Acquisition and Analysis: Session on signal analysis using computational techniques. 
> - **Stage 4: Mathematics of Signal Analysis: Session on harmonic analysis using Fourier’s method.**
> 	- Lecture by Rupadarshi Ray and Pahul Arora
> 	- Venue: AB1 1A
> 	- Duration: 2 hours

## 1-periodic functions, $\sin, \cos, e^{i\theta}$

Consider the function $$ \sin(2\pi x) $$

which is a function on $\R$ with is *periodic* with period 1, that is,

> [!definition] 1-periodic functions on $\R$ 
> A function $f: \R \to \C$ is **1-periodic** if $$ f(x)= f(x+1) $$ for all $x\in \R$.

Similarly $$ \cos(2\pi x) $$ and the constant function $$ x \mapsto1 $$ are also 1-periodic.

> **Proposition:** The trigonometric functions $$ \cos(2\pi \alpha x), \sin(2\pi \alpha x) $$ are 1-periodic $\iff$ $\alpha\in \Z$.

We may define the exponential with an imaginary input $$ \exp(i\theta):= \cos(\theta) + i \sin(\theta) $$
which gives us a *complex valued* 1-periodic function $$ \exp(2\pi i n x) = \cos(2\pi nx)+i \sin(2\pi nx) $$
for every $n\in \Z$.

## *construction:* absolutely converging trigonometric series $\leftrightarrow$ Fourier coefficients of those 1-periodic functions

We know the *trigonometric series* $$ \sum_{n\in \Z} a_{n} e_{n}(x) $$ are 1-periodic functions when this series converges.

But given such a 1-periodic function, how do we reconstruct the $a_{n}$?

Through this question we stall to fill this table:

|                                                                                      | for 1-periodic functions on $\R$                                                                                                  |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| The Fourier "basis" functions (we do not explore what does "basis" really mean here) | $$ e_{n}(x):= \exp(2\pi inx) $$ where $n\in \Z$                                                                                   |
| *(The "fundamental" frequencies)*                                                    | "any frequency $n\in \Z$" if we use $\cos, \sin,1$ we get a better notion of "frequency", but using $e^{i\theta}$ is just simpler |
| Fourier transform *(computing the amplitude of the fundamental frequencies)*         | ???                                                                                                                               |

Let us have a 1-periodic function that we know can be written as $$ f(x) =  \sum_{n\in \Z} a_{n} e_{n}(x)  $$
but we do not know $a_{n}$. Well, we do a *trick* by Fourier: we multiply $f$ by the complex conjugate of $e_{m}$ $$ \overline{e_{m}(x)} := \exp(-2\pi imx) $$ and integrate 

$$\begin{align}  f(x) \overline{e_{m}(x)}  &= \sum_{n\in \Z} a_{n}  e_{n}(x) \overline{e_{m}(x)} \\  \int_{[0,1]}  f(x) \overline{e_{m}(x)} \dd{x} & = \int_{[0,1]}  \left(  \sum_{n\in \Z} a_{n} e_{n}(x)\overline{e_{m}(x)}  \right) \ \dd{x}\\&\underbrace{ = }_{ \text{uniform} } \sum_{n\in \Z} a_{n} \left( \int_{[0,1]} e_{n}(x) \overline{e_{m}(x)}  \ \dd{x}  \right) \end{align}$$ ^mrln5h

> [!example]
> An example where $$ \int_{[0,1]} f_{n} = n \left( \frac{1}{n} \right) =1 $$ however $\lim_{ n \to \infty }f_{n}=0$. So $$ \lim_{ n \to \infty }  \int_{[0,1]} f_{n} \neq \int_{[0,1]} \lim_{ n \to \infty } f_{n} $$
> 
> https://www.desmos.com/calculator/wm5nluvq7w
> <iframe src="https://www.desmos.com/calculator/wm5nluvq7w" style="width:100%; border:none;height:700px;"></iframe>
> 


Now what's that integral on the left? $$ \begin{align} \int_{[0,1]} e_{n}(x) \overline{e_{m}(x)} \dd{x} & = \int_{[0,1]} \exp(2\pi inx) \exp(-2\pi imx) \dd{x}\\ & = \int_{[0,1]} \exp(2\pi i(n-m)x)  \end{align} $$
which we *compute* by taking cases, as $n=m\implies \exp(2\pi i(n-m)x)=1$ $$ = \begin{cases} \int_{[0,1]} 1 = 1 & n=m\\ \frac{1}{2\pi i(n-m)}  (0-0) = 0 & n\neq m  \end{cases} $$
So we conclude $$ \int_{[0,1]}  e_{n}(x) \overline{e_{m}(x)} \ \dd{x} = \begin{cases} 1 & n=m\\ 0 & n \neq m \end{cases} =: \delta_{n,m}$$
where the last symbol is called the *Kronecker delta*, which is precisely defined above.

> [!intuition]
>  The equation $$  \int_{[0,1]}  e_{n}(x) \overline{e_{m}(x)} \ \dd{x}  =: \delta_{n,m} $$ looks *suspiciously* similar to *dot product* of standard basis $$ \ip{e_{n}, e_{m}} = \delta_{n,m} $$ on a *complex* vector space like $\C^{n}$.
>  If you're new to this, it is good to know that "dot product" (the term is "inner product" in general context) on $\C^{n}$ *is* defined with a complex conjugation $$ \ip{\begin{bmatrix} z_{1}\\z_{2}\\\vdots\\z_{n} \end{bmatrix}, \begin{bmatrix} w_{1}\\w_{2}\\\vdots\\w_{n} \end{bmatrix}} = z_{1} \bar{w}_{1} +z_{2} \bar{w}_{2} +\dots+ z_{n} \bar{w}_{n}$$ so that the dot product of a vector with itself is not negative. 
>  
>  
>  > [!exercise]
>  > Check if $$\ip{v, v} \geq 0$$ under the above defined "dot product".

Anyway, we come back to finding $a_{m}$: ![[talk-2502-Fourier#^mrln5h]]

$$ \begin{align} \int_{[0,1]}  f(x) \overline{e_{m}(x)} \dd{x} &= \sum_{n\in \Z} a_{n} \delta_{n,m}  \\ &= \dots+0 \ a_{m-1}  + a_{m} + 0 \ a_{m+1}+\dots \\&= a_{m}  \end{align}$$


Huh! Somehow integrating $f$ times the *complex conjugate* of $e_{m}$ gave us the $m$-th coefficient of *its* trigonometric polynomial. We call this the **$m$-th Fourier coefficient**.

> [!intuition]
> 
> If we have a basis $e_{n}$ that is *orthonormal*, meaning, $$ \ip{e_{n}, e_{m}}= \delta_{n,m}  $$ Then if we can express a vector $$ v = \sum_{n} a_{n}e_{n}  $$ we can compute the coefficients $a_{m}$ by taking the dot product on both sides $$ \ip{v, e_{m}} = \sum_{n} a_{n} \ip{e_{n}, e_{m}} = a_{m}   $$
> The *linear algebra* intuition is running strong here! Let's make the analogy strong by defining the "inner product" of two functions $f,g$ as $$ \ip{f, g} := \int_{[0,1]} f(x) \ \bar{g}(x) \dd{x} $$ We shall not explore this any longer.

We fill the table with more computations:

|                                                                                                                       | for 1-periodic functions on $\R$                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| The Fourier "basis" functions (we do not explore what does "basis" really mean here)                                  | $$ e_{n}(x):= \exp(2\pi inx) $$ where $n\in \Z$                                                                                   |
| The "fundamental" frequencies                                                                                         | "any frequency $n\in \Z$" if we use $\cos, \sin,1$ we get a better notion of "frequency", but using $e^{i\theta}$ is just simpler |
| Fourier transform *(computing the amplitude of the fundamental frequencies)*                                          | $$ \hat{f}(n) = \int_{[0,1]} f(x) \overline{e_{n}(x)} \dd{x} $$                                                                   |
| Fourier inversion *(reconstructing the function from its fundamental frequencies)*                                    | $$ f(x) = \sum_{n\in\Z} \hat{f}(x)e_{n}(x) $$                                                                                     |
| Fourier transform of the $e_{1}$ "basis" function *(what is the fundamental frequency of the "first" basis function)* | $$ \hat{e}_{1}(n) = \begin{cases} 0 & n\neq 1\\1 & n=0  \end{cases} = \delta_{1,n}$$                                              |
| Fourier transform of the $e_{n}$ "basis" function                                                                     | $$ \hat{e}_{m}(n) = \delta_{m,n} $$                                                                                               |

- For $n=0$ the Fourier coefficient is just the integral $$ \hat{f}(0) = \int_{[0,1]} f(x) \dd{x} $$
- Using a change of variables $nx=:t$ we have for $n>0$ $$ \hat{f}(n) = \int_{[0,1]} f(x) e^{2\pi inx} \dd{x} = \int_{[0,n]} f\left( \frac{t}{n} \right) e^{2\pi it} \frac{\dd{t}}{ n}$$ which is evaluating the function $$x \mapsto \frac{1}{x} \int_{[0,x]} f\left( \frac{t}{x} \right) e^{2\pi it}  \dd{t}$$ at the integer values $x=n>0$.

https://www.desmos.com/calculator/cny7rmxmjk


> [!warning] Math warning
> We are discussing Fourier coefficients of (1-periodic) functions which *can be* written as a uniformly or absolutely converging trigonometric series. 
> 
> - Such functions will always be continuous
> - There are non-differentiable functions with such Fourier coefficients.
> - We can compute $\hat{f}(n)$ of *any* absolutely integrable function (say any continuous function), but its Fourier series $$ \sum_{n\in \Z} \hat{f}(n) e_{n}(x)  $$ might not be uniformly or absolutely convergent! Yes, there are continuous functions with Fourier series that **does not** converge to the function (or even converge at all!). ^[https://en.wikipedia.org/wiki/Convergence_of_Fourier_series] If $f$ is not continuous, there is no hope at all of the Fourier series converging uniformly or even pointwise!


## *solving:* the Heat equation (with periodic boundary conditions) using Fourier series


Now we ask the question why did we choose $$ \sin(2\pi nx), \cos(2\pi nx) $$
or more compactly $$ e_{n}(x):= \exp(2\pi inx) =\cos(2n\pi x) + i \sin(2n\pi x)$$
to be our "basis" functions?

Well, historically the motivation was the heat equation 

> [!definition] Heat equation for 1-periodic functions on $\R$
> Let $$ \begin{align} g: [0,1] \to \R \\ g(0)=g(1) \end{align} $$ A continuous function $$ u:(0, \infty) \times [0,1] \to \C $$ is solution of the **Heat equation** on $[0,1]$ with 1-periodic boundary conditions if $$ \begin{align} \pdvf{u}{t} = \pdvf{^{2}u}{x^{2}} \text{ on } (0, \infty)\times[0,1] \\ \forall t>0 , u(t,0) = u(t,1)  \\  \forall x\in [0,1], \ \lim_{ t \to 0 } u(t,x) = g(x) \end{align}$$

We quickly conclude the Heat equation is

- a **linear** PDE of order 2

We also assume the uniqueness of solutions with the given boundary and initial conditions.


### *solving* the Heat equation for initial condition $\sin(2\pi n x)$

We want to find a $$ u(t,x) $$ that solves the heat equation and $$\lim_{ t \to 0 }u(t,x) =   \sin(2\pi n x) $$
We first observe $$\underbrace{  \pdvf{^{2}}{x^{2}}  }_{ \text{operator} }\sin(2\pi n x) = \underbrace{ -(2\pi n)^{2} }_{ \text{eigenvalue} } \underbrace{ \sin(2\pi n x) }_{ \text{eigenvector} }$$
Then consider the function $$ u(t,x) = \underbrace{ \exp({-(2\pi n)^{2}t}) }_{ \exp(\text{eigenvalue }t) }\underbrace{  \sin(2\pi nx) }_{ \text{eigenvector} } $$
We compute $$ \begin{align} \pdvf{u}{t} &= -(2\pi n)^{2} \ u(t)  \\ \pdvf{^{2}u}{x^{2}} &= -(2\pi n)^{2} \ u(t) \\ u(0,x) & = \sin(2n\pi x) \end{align} $$
and because of uniqueness of solution, this *is* the solution.


> [!success]+ https://www.desmos.com/calculator/e4iuhhzkxj
> <iframe src="https://www.desmos.com/calculator/e4iuhhzkxj" style="width:100%; border:none;height:600px;"></iframe>


### *solving* the Heat equation for a function with a Fourier series

Here we use the linearity of the heat equation: any linear combination like $$ \sum_{n\in \Z} a_{n} \exp(-(2\pi n)^{2}t) \sin(2\pi nx)$$
is also a solution! It solves for the initial condition $$ \sum_{n\in \Z} a_{n} \sin(2\pi nx) $$and similarly for cos!

Therefore if we have a 1-periodic function $$ f(x) $$ with an absolutely/uniformly converging Fourier series $$ \hat{f}(n) $$
Then the solution for heat equation with periodic boundary conditions with initial $$ u(0,x) = f(x) =  \sum_{n\in \Z}   \hat{f}(n)  e_{n} (x)$$ is $$ u(t,x) = \sum_{n\in \Z}   \hat{f}(n) \exp(-(2\pi n)^{2}t) e_{n} (x)$$

Well, we are not *proving* anything here, all these are only *symbol-manipulation* at this point, let me state this has a proposition:

> **Proposition:** Let $$ a_{n} $$ be bounded, then the function $$  u(t,x) = \sum_{n\in \Z}   a_{n} \exp(-(2\pi n)^{2}t) e_{n} (x) $$ converges to a smooth function on $(t,x)\in (0, \infty)\times[0,1]$ which solves the heat equation satisfying the boundary condition $$ u(t,0)=u(t,1) $$ for all $t>0$.

This is a general statement about *any* bounded $(a_{n})$. If $f$ is a 1-periodic function and $\hat{f}(n)=:a_{n}$ is *nice* enough, for $t\to 0+$ the above function also goes to $f$, so initial condition is also matched.


### restating the conclusion

Because we solved for the *ODE*
 $$ \dot{a}_{n} = -(2n\pi)^{2}a_{n} $$
we can say 

> [!intuition] 
> Fourier basis converted  a linear PDE on $[0,1]$ or of 1-periodic functions to an *ODE* of the coefficients.


We could have done a slightly different thing here: if Fourier coefficients of the 1-periodic function $$u(t,-) u(t)$$ is $$ \begin{align} u(t,x) \mapsto   \hat{u}(t,n) \end{align} $$
that is $\hat{u}(t,n)$ is a function for $t\in (0, \infty)\times \Z$.

We see 

$$ \begin{array}{} u(t,x) & \mapsto & \hat{u}(t,n)\\ \implies  \pdvf{^{2}}{x^{2}} u &\mapsto &-(2\pi)^{2} n^{2}\hat{u}(t,n)\end{array} $$

So in terms of Fourier coefficients, the heat equation becomes $$ \pdvf{}{t} \hat{u} (t,n) = -(2\pi)^{2} n^{2} \hat{u}(t,n) $$

Hence,

> [!intuition] 
> Fourier transform converts derivatives of of 1-periodic functions to a **polynomial multiplication**.

## *computing:* Fourier coefficients

> [!exercise]
> Find the Fourier coefficients of 
> $$ f(x)=x $$

<!---
## *description:* Fourier coefficients of non-continuous functions, Gibbs phenomenon


> [!exercise]
> 
> Consider the Fourier series of ![[Science Fest - Signal and Fourier analysis.Drawing 250301144041]]
--->

## *construction:* Fourier transform and inverse Fourier transform on $\R$

We want to fill up the analogy:

|                                                                                                                       | for 1-periodic functions on $\R$                                                                                                  | for  *arbitrary* functions on $\R$                                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The Fourier "basis" functions (we do not explore what does "basis" really mean here)                                  | $$ e_{n}(x):= \exp(2\pi inx) $$ where $n\in \Z$                                                                                   | $$ e_{y}(x):=\exp(2\pi iyx) $$ where $y\in \R$                                                                                                                                                                                                                                                      |
| The "fundamental" frequencies                                                                                         | "any frequency $n\in \Z$" if we use $\cos, \sin,1$ we get a better notion of "frequency", but using $e^{i\theta}$ is just simpler | Here, frequency may be any $y\in \R$. A better symbol might be $\omega$, but we shall simply use $y$.                                                                                                                                                                                               |
| Fourier transform *(computing the amplitude of the fundamental frequencies)*                                          | $$ \hat{f}(n) = \int_{[0,1]} f(x) \overline{e_{n}(x)} \dd{x} $$                                                                   | $$ \hat{f}(y) = \int_{\R} f(x) \overline{e_{y}(x)}\dd{x} $$                                                                                                                                                                                                                                         |
| Fourier inversion *(reconstructing the function from its fundamental frequencies)*                                    | $$ f(x) = \sum_{n\in\Z} \hat{f}(x)e_{n}(x) $$                                                                                     | $$ f(x) = \int_{\R} \hat{f}(y) e_{y}(x) \dd{y}  $$                                                                                                                                                                                                                                                  |
| Fourier transform of the $e_{1}$ "basis" function *(what is the fundamental frequency of the "first" basis function)* | $$ \hat{e}_{1}(n) = \begin{cases} 0 & n\neq 1\\1 & n=0  \end{cases} $$                                                            | What is the Fourier transform $\hat{e}_{1}$?? The formula $$ \int_{\R} \hat{e}_{1}(x) \overline{e_{y}(x)}\dd{x} $$ **fails** because at $y=1$ we need to compute the integral $$ \int_{\R} \hat{e}_{1}(x)\overline{e_{1}(x)} \dd{x} = \int_{\R}1\ \dd{x} = \infty???  $$ which is not well-defined! |
| Fourier transform of the $e_{n}$ "basis" function                                                                     | $$ \hat{e}_{m}(n) = \delta_{m,n} $$                                                                                               | ???                                                                                                                                                                                                                                                                                                 |

So we conclude with our first *mathematical* failure:

> [!warning] Failure
> 
> Fourier transform (on $\R$) of $\sin, \cos, e_{n}$ are not well-defined.
>  ^l0hp0i

## *namedrop:* How to define Fourier transform of $\sin$?

Dirac delta!