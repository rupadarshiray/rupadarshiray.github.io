---
created: 2026-07-01
modified: 2026-11-23T01:02:33
tags:
  - research
title: "Kleinian groups in higher dimensions: in search for finitely generated non-convex cocompact groups of purely hyperbolic-type"
image: https://raw.githubusercontent.com/rupadarshiray/images/refs/heads/main/head-2612-02.png
type: formal
---
In the summer of '26, under the guidance of Prof Pranab Sardar, I was studying various open questions related to discrete subgroups of $\mor{Isom}(\R \pmb{H}^{d})$ for $d>3$, informally called, Kleinian groups in higher dimensions.

![](https://raw.githubusercontent.com/rupadarshiray/images/refs/heads/main/head-2612-02.png)

> [!abstract] Summary
>  We look at open problems on discrete groups of $\mor{Isom}(\R\pmb{H}^{d})$ in higher dimensions $d>3$. Restricting the focus to finitely generated, free discrete subgroups of $\mor{Isom}(\R\pmb{H}^{d})$ of purely hyperbolic-type, we first look at classical (and non-classical) Schottky groups, the results of Maskit (on classification of such groups with nonempty domain of discontinuity as precisely the Schottky groups) and Chuckrow (on existence of such groups with empty domain of discontinuity) for $d=3$. Next, we look at the results of Mj on existence of Cannon-Thurston maps for finitely generated Kleinian groups. We wish to prove similar results, or more likely find counterexamples of such, for $d>3$. We look at constructions of counterexamples to finiteness theorems by Ahlfors, Sullivan; construction of fake Schottky groups etc. I studied the fundamentals of Gromov hyperbolic groups, its boundary and Cannon-Thurston extensions of group homomorphisms. The group constructed by Baker and Riley provides a counterexample in the existence of Cannon-Thurston maps in this general setting. Mj asks if we can embed this group as a cocompact (or convex cocompact) subgroup of $\mor{Isom}(\R\pmb{H}^{d})$ for $d>3$.

During this time I [[log-12026-11|stayed at Shantiniketan]].

![[log-12026-11#^7e76ea]]
## Algebraic limits of Schottky groups

Are there any purely hyperbolic, finitely generated free discrete subgroups of $\nit{PSL}(2)(\C)$ which is not a Schottky groups?

If the limit set is a proper subset of the boundary, then no. However, there are such discrete groups with limit set equal to the whole boundary originally found by Chuckrow in her PhD thesis.

## Gromov hyperbolic groups and Kleinian groups


![](https://raw.githubusercontent.com/rupadarshiray/images/refs/heads/main/limit%20set-1.png)



<!---
#yt


| Date    | Topics                                                                                      | Source                             |
| ------- | ------------------------------------------------------------------------------------------- | ---------------------------------- |
| 20 Aug  | [Gromov hyperbolic spaces: definitions](https://youtube.com/live/rlHNXovDfNo)               | Clara Löh - Geometric Group Theory |
| 28 Aug  | [Theorems about Kleinian groups](https://www.youtube.com/live/MyXIWDT8KnY)                  |                                    |
| 21 Sept | [Adding papers on Kleinian groups to my vault](https://www.youtube.com/watch?v=bjDmdnVwbes) |                                    |

--->

## Searching for purely hyperbolic free groups without Cannon-Thurston extensions


I tried to construct a discrete, finitely generated, purely hyperbolic-type, free subgroup of $\mor{Isom}(\R \pmb{H}^4)$ whose orbit map does not admit a Cannon-Thurston map, using combination theorems etc. This did not work out. Maybe one can construct the space of all such discrete free subgroups of $\mor{Isom}(\R \pmb{H}^4)$ and find some way to prove/disprove the existence of ones without CT maps. Every "limits of limit sets" theorem I saw is either for $d=3$ or assumes a CT map of the limiting group.

Then I finally found a way to do it in high dimensions $d$ and wrote it up in the following preprint. 

![[print-2612-free|A real hyperbolic convex cocompact group with a free subgroup without Cannon-Thurston map and another free subgroup with proper conjugation]].