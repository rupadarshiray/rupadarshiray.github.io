---
created: 2023-07-31
modified: 2026-12-03T20:32:47
tags: [reading]
title: A reading of sheaf theoretic proof of de Rham isomorphism
type: campus
---

In summer of '23, I attended a group reading guided by Prof Shane D'Mello on a sheaf theoretic proof of de Rham isomorphism following the textbooks by *Griffiths and Harris* and *Bott and Tu*.

> [!abstract] Summary
> Motivated from the Poincaré lemma, we deduce that the question if a closed differential $k$-form $\omega$ on a smooth manifold $M$ (sections of $k$-exterior of the cotangent bundle $T^*M$) is exact lies in asking if we can glue together the local forms
> 
> $$
> \eta_i\in\Omega^{k-1}(U_i)
> $$
> 
> on the intersections of their domains. So, we must construct a new structure that helps handling this question of local vs global gluability: the sheaf of forms
> 
> $$
> \begin{aligned}
> \operatorname{Open}(M)^{op}&\to\operatorname{Vec}_{\mathbb R}\\
> U&\mapsto\Omega^k(U)
> \end{aligned}
> $$
> 
> and now we construct the sheaf cohomology on the open cover $U_i$ and prove the isomorphism of the Cech cohomology of the sheaf of locally constant functions with the cohomology of the de Rham complex
> 
> $$
> H^k(\Omega^\bullet,\mathrm d)\cong\check H^k(M,\mathbb R)
> $$
> 
> with the help of the very simple but fundamental: snake lemma - used multiple times. This gives one very insightful sheaf-theoretic proof of the de Rham isomorphism! At last using the double complex of the sheaf of forms we prove the isomorphism
> 
> $$
> H^k(\Omega^\bullet,\mathrm d)\cong H^k_{\mathrm{double}}(C^\star(\mathfrak U,\Omega^\star))\cong\check H^k(M,\mathbb R)
> $$
> 
> hence giving a different insight on the same isomorphism.
