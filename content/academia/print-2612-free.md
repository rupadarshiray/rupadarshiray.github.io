---
created: 2026-12-09T10:53:12
modified: 2026-12-09T10:53:12
tags: [preprint]
title: A real hyperbolic convex cocompact group with a free subgroup without Cannon-Thurston map and another free subgroup with proper conjugation
url: https://arxiv.org/abs/2612.12693
project: [[research-2606-Kleinian-higher|Kleinian groups in higher dimensions]]
image: https://i.imgur.com/Poty0Mo.png
---

<div style="background:#ffffff;color:#1c1a17;border:1px solid rgb(218,216,214);border-radius:3px;overflow:hidden;margin:1.5rem 0;font-family:'IBM Plex Sans',Arial,sans-serif;font-size:14px;line-height:1.6;">
  <div style="background:#1c1a17;padding:14px 20px;display:flex;align-items:center;min-height:32px;">
    <a href="https://arxiv.org/" style="display:inline-flex;align-items:center;text-decoration:none;color:#ffffff;background:none;">
      <img src="https://static.arxiv.org/static/base/1.0.1/images/arxiv-logo-primary-light.svg" alt="arXiv" style="width:100px;height:auto;display:block;margin:0;border:0;border-radius:0;">
    </a>
  </div>
  <div style="background:#f0f0ee;border-bottom:1px solid rgb(218,216,214);padding:10px 20px;font-size:15px;font-weight:600;color:#1f5e96;">
    <a href="https://arxiv.org/archive/math" style="color:#1f5e96;text-decoration:none;">Mathematics</a>
    &gt;
    <a href="https://arxiv.org/list/math.GT/recent" style="color:#1f5e96;text-decoration:none;">Geometric Topology</a>
  </div>
  <div style="padding:20px;">
    <div style="font-size:12px;color:#666666;margin-bottom:12px;">
      [Submitted on 25 Nov 2026]
    </div>
    <div style="font-size:15px;margin-bottom:18px;">
      Authors: <a href="https://arxiv.org/search/math?query=Ray%2C+Rupadarshi&searchtype=author&abstracts=show&order=-announced_date_first&size=200" style="color:#1565c0;text-decoration:underline;">Rupadarshi Ray</a>
    </div>
    <div style="margin:18px 0;">
      <a href="https://arxiv.org/pdf/2612.12693" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;background:#a5d6fe;color:#1c1a17;border:1px solid rgb(143,193,232);border-radius:4px;padding:8px 20px;font-size:14px;font-weight:600;text-decoration:none;">
        View PDF
      </a>
    </div>
    <img src="https://i.imgur.com/Poty0Mo.png">
	<div style="font-size:15px;line-height:1.7;color:#1c1a17;margin:20px 0;text-align:left;">
	  <strong style="color:#1c1a17;">Abstract:</strong>
	  We start with a modified variant of the group constructed by Baker and Riley (2013) and show it is isomorphic to the fundamental group of an octagonal complex. By results of Desgroseilliers and Haglund (2013), this octagonal complex group admits a convex cocompact embedding into isometry group of the reall hyperbolic space of some dimension d. We then construct a discrete, finitely generated and free subgroup of the convex cocompact group whose orbit map does not admit a Cannon-Thurston map. 	  Further, we construct another nonelementary finitely generated free subgroup <i>C</i> of the convex cocompact group and an element <i>b</i> such that <i>bCb</i><sup>−1</sup> is a proper subgroup of <i>C</i>.
	</div>
    <div style="border-top:1px solid rgb(218,216,214);padding-top:14px;margin-top:20px;font-size:13px;display:grid;grid-template-columns:75px minmax(0,1fr);gap:6px 12px;overflow-wrap:anywhere;">
      <strong style="color:#1c1a17;">Subjects:</strong>
      <span>Geometric Topology (math.GT); Group Theory (math.GR)</span>
      <strong style="color:#1c1a17;">Cite as:</strong>
      <span>
        <a href="https://arxiv.org/abs/2612.12693" style="color:#1565c0;text-decoration:underline;">arXiv:2612.12693</a> [math.GT]
        <br>
        (or <a href="https://arxiv.org/abs/2612.12693v1" style="color:#1565c0;text-decoration:underline;">arXiv:2612.12693v1</a> [math.GT] for this version)
      </span>
      <strong style="color:#1c1a17;">DOI:</strong>
      <a href="https://doi.org/10.48550/arXiv.2612.12693" style="color:#1565c0;text-decoration:underline;">10.48550/arXiv.2612.12693</a>
    </div>
    <div style="border-top:1px solid rgb(218,216,214);margin-top:20px;padding-top:14px;font-size:13px;">
      <strong style="font-size:16px;color:#1c1a17;">Submission history</strong>
      <div style="margin-top:8px;">
        From: Rupadarshi Ray
        <br>
        <strong style="color:#1c1a17;">[v1]</strong> Wed, 25 Nov 2026 06:41:22 UTC (27 KB)
      </div>
    </div>
  </div>
  <div style="background:#f0f0ee;border-top:1px solid rgb(218,216,214);padding:8px 20px;font-size:11px;color:#6b6459;">
    Unofficial arXiv preview · <a href="https://arxiv.org/abs/2612.12693" style="color:#1565c0;text-decoration:none;">View original page ↗</a>
  </div>
</div>

I was working on problems related to [[research-2606-Kleinian-higher|Kleinian groups in higher dimensions]], searching for finitely generated discrete subgroups which are *not* convex cocompact, with (un)desirable properties.

I looked at a lot of techniques like combination theorems, ones used for constructing high dimensional counterexamples, searching in boundaries of deformations spaces and mixing pairs of these. Finally, a (unrelated?) paper by Kapovich led me to the paper by Desgroseilliers and Haglund (2013) which (theorem 1.7) embeds the fundamental group of a compact "polygon complex" inside $\mor{Isom}(\R \pmb{H}^d)$ as a convex cocompact subgroup (for large enough $d$). I have not yet looked at the proof.

After looking at the embedding theorem, I hoped that I could embed the Baker and Riley group in this way. But I wasn't sure if that would work out, so I simplified its presentation a bit. This modified group is (I think) not isomorphic to the one constructed by Baker and Riley. I had to juggle the three properties I wanted from the discrete subgroup: it should be an octagonal complex group, it should have a free subgroup and the free subgroup should not admit a Cannon-Thurston map. I was able to get the first property, and then I had to fine tune for the other two properties. Both the properties needed a bit of playing around with the relations in the group. The no Cannon-Thurston condition turned out to be much easier to show than what Baker and Riley had to do: I know about the boundary dynamics of the real hyperbolic space much better.

 I think this very embedding theorem solves Kapovich's desire to find a "purely high dimensional" way to construct discrete groups as mentioned in his 2007 survey.

The first draft manuscript, completed on October 19, '26, was originally intended to be just a writing sample for my PhD applications. However, on November 2, I saw the preprint [\[2611.03855\] A surface-group action on real-hyperbolic space with no Cannon--Thurston map](https://arxiv.org/abs/2611.03855) which had the exact same construction just intended to construct a surface group, inside a convex cocompact group, without Cannon-Thurston map. This was a fun surprise and this also meant my manuscript was correct (at least in concept)!

I started polishing the proofs again, and found a lot of mistakes/gaps etc. I used generative tools to write some of the proofs out in more detail. Then I used it to search for errors/typos. The agents actually pointed out one of the free subgroups solves another open problem of proper self-conjugation of finitely generated nonelementary discrete subgroups posed by Ohshika and Potyagailo, also mentioned in Kapovich's survey. I wrote all of these in, and checked for more errors. 

I submitted the newer draft to arXiv on November 25. I was in [[seminar-2612-surfaces|Varanasi]] went public. I met Ohshika there and told him about my article!