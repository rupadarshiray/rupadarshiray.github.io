---
created: 2026-09-25
modified: 2026-10-03T22:03:40
tags: [essay]
title: Math is huge
---

Indeed, there is so much math, the number of mathematicians needed to cover all of math would be a large number. You could ask: do I feel overwhelmed by how much there is to know? For a large part of my life, I did. The following arose from such a conversation.

## The urge to know everything

Even before coming to [[my-masters-at-iiserm|IISER Mohali]], whenever I started reading about a theory, I felt an urge to study every aspect of it. At the time, it was mostly physics. Because it's physics you can sorta do it: understand what the equations mean, become sufficiently good at calculus, and one could almost convince oneself of having understood the theory.

Eventually, however, this urge manifested itself in a rather counterproductive habit. Instead of studying, I started collecting PDFs. I wanted to _know that all things existed_, rather than develop a working understanding of them.

Much of my first two years at Mohali went by like this. I picked up bits and pieces of mathematics but rarely engaged deeply with proofs. Whenever I encountered a proof that required something unfamiliar, I felt compelled to go back to the beginning. Every prerequisite had its own prerequisites, and the sheer thought of having to understand everything was exhausting.

The desire to do everything often resulted in doing nothing.

Courses helped to some extent. They provided a reasonably bounded collection of ideas that I could engage with without worrying too much about everything outside them. I could, for the first time in a while, develop what I would now call a _locally complete understanding_ of a subject.

## Mathematics, Science and Literature is not the Library of Babel

During my fifth and sixth semesters, courses in logic and complex analysis fundamentally changed my perspective on mathematics.

Logic made the formal nature of mathematics much more concrete to me. ZFC was no longer some mysterious foundational entity, but a specific collection of axioms. In principle, one could write a program that enumerates all the theorems provable in ZFC.

But that is not how we do mathematics.

Literature is not the Library of Babel. The value of literature does not lie in enumerating every possible arrangement of letters. Similarly, mathematics is not merely the collection of all formal consequences of a set of axioms.

There is something profoundly human about deciding which questions are worth asking, which objects are worth studying, which connections are meaningful, and which proofs offer genuine insight.

Complex analysis taught me something complementary: the importance of small things. A seemingly innocuous calculation, a manipulation of a power series, or a clever application of an elementary observation could reveal something remarkable.

One did not necessarily need to ascend to increasingly abstract theories to encounter beautiful mathematics. There was already an enormous amount of depth in the things immediately in front of me.

Looking back, I can articulate these changes in perspective much better than I could at the time.

## The vastness of a small subject

About a year later, I went to talk to [[Kapil-Hari-Paranjape|Prof Kapil]] about Riemann surfaces.

He told me that when he started his PhD, he wanted to study curves. He wanted to understand everything about algebraic curves and Riemann surfaces. He imagined that he would spend his mathematical career writing papers about curves.

Eventually, he realised how impossibly vast the theory of curves itself was.

Consider how far we have already narrowed down mathematics:
```
- Mathematics
    - Algebraic geometry
        - Algebraic geometry over algebraically closed fields
            - Algebraic curves (dim = 1)
```

We have restricted ourselves to one-dimensional objects within a particular setting of a particular branch of mathematics. And yet, even forty years of mathematical work would scarcely be enough for one person to read and understand all the literature on the subject.

There is a popular claim that Henri Poincaré was the last mathematician to know all the mathematics of his time. Whether or not this is historically accurate, it captures something important about the growth of mathematical knowledge.

At some point, mathematics became too vast for any individual to comprehend in its entirety. Today, even what we regard as a relatively specialised area of mathematics can contain several lifetimes' worth of intellectual work.

The ambition of knowing everything is hopeless, even after substantially restricting what we mean by _everything_.

## Learning from the bottom up

I think this is one of the reasons why learning mathematics with the intention of doing research is so difficult without mentorship.

Suppose one starts from the top. Mathematics branches into algebra, geometry, topology, analysis, combinatorics, and so on. Each of these branches into numerous subjects, which in turn branch into increasingly specialised theories.

How does one decide where to go? How does one know what is worth learning, what can be postponed, and what deserves years of attention?

Perhaps a better approach is to reverse the direction.

Start with a particular mathematical object, a theorem, or an open problem that interests you. Work backwards. Understand the ideas that went into its formulation, the tools that have been used to approach it, and the obstacles that remain. Allow the problem to guide your reading.

Instead of trying to understand an entire theory before doing anything with it, one gradually builds an understanding of the theory through engaging with particular questions.

Even this approach benefits enormously from mentorship. An experienced mathematician has a sense of the landscape that a beginner cannot reasonably be expected to possess. They know which paths are promising, which difficulties are substantial, and which apparent prerequisites can safely be ignored for the time being.

One of my regrets from my undergraduate years is not having spent more time talking to professors. Those conversations could have helped me navigate mathematics in ways that collecting books and lecture notes never could.

## Coming to terms with not knowing

For quite some time now, I have not felt that peculiar sense of dread that used to accompany the realisation of how much mathematics I did not know.

The amount of mathematics I am unaware of has certainly not decreased in any meaningful proportion. If anything, I am now more aware of the extent of my ignorance.

What has changed is my relationship with it.

I no longer regard the vastness of mathematics as a problem that I must somehow overcome before I can begin doing mathematics. I can spend an afternoon understanding a particular proof, a week studying a particular construction, or years thinking about a particular question, without feeling that I ought to be doing everything else simultaneously.

There is a difference between wanting to know everything and wanting to understand something deeply. The former is an impossible ambition; the latter can sustain an entire mathematical life.

The incompleteness of one's knowledge is not an unfortunate circumstance peculiar to one's education. It is simply the nature of mathematics.

And, for that matter, the nature of all human knowledge.

## The things that scare me now

Of course, coming to terms with the vastness of mathematics does not mean that I have stopped being overwhelmed. I just have different things to worry about now.

1. Will I get a PhD?
2. I am trying to solve open problems for the first time in my life, and things are not working out at all. [^1] That is a whole new experience.

But there are also some genuinely terrifying things about doing mathematics.

3. Suppose you write a paper proving that $A \implies B$. Naturally, you use several results from other papers. How do you know that there is no circular reasoning somewhere in this enormous network of mathematical literature?

Your implication might be completely new, but perhaps some intermediate lemma that you proved was established using a theorem whose proof, somewhere down the chain of dependencies, requires that very lemma. Of course, this would not necessarily invalidate the lemma itself, but it would invalidate your purported justification of it.

Nightmare fuel.

I already worry about such things while writing my mathematical notes, let alone a research paper. One of the comforts of a self-contained mathematical book is that, when written carefully, its logical dependencies are laid out in front of you. There is a clear direction in which the arguments proceed.

Mathematical literature as a whole is considerably more complicated.

And then, of course, the statement you are trying to prove might just be independent of ZFC. 

4. You could spend years trying to prove something that cannot be proved within the very axiomatic system, usually ZFC, in which you are working.

Another kind of nightmare fuel.

We generally work with the expectation that such foundational obstructions are uncommon in the particular problems we study, although it is difficult to justify any sweeping claim about their rarity.

So yes, there is too much mathematics. But there are other things about mathematics that scare the bejesus out of me far more than its sheer vastness.

## What does it mean to understand a proof?

There is a sentiment that I particularly like:

> I understand the $n$-th step, and I understand the $(n+1)$-st step, but I still don't understand the proof.

Anyone who has spent a reasonable amount of time reading mathematics has probably experienced this.

Understanding every logical step of a proof is not necessarily the same as understanding the proof. One might be able to verify every implication without having any idea why the argument works, why the author chose that particular construction, or what the underlying phenomenon is.

Consider the four-colour theorem. We have a proof of it for a long time. Its correctness is widely accepted. Yet its original computer-assisted proof generated considerable philosophical discussion about the nature of mathematical proof itself. [^2]

There is a distinction between knowing that a statement is true, being able to verify its proof, and understanding why it is true.

This brings me back to the Library of Babel analogy. We do not study mathematical problems, ideas and proofs merely because they are amenable to computation or formal deduction. We study them because they offer the possibility of understanding something.

And the emphasis here is on understanding _by us_.

We are human beings with particular cognitive abilities and limitations. We find certain arguments natural, certain constructions beautiful, and certain explanations illuminating. Mathematical understanding is, in this sense, a deeply human endeavour.

I would recommend William Thurston's essay _On Proof and Progress in Mathematics_ (which, admittedly, I have not finished reading myself), as well as Dennis Sullivan's discussions of simplicity in mathematics and his Abel Prize lectures.

There is much more to mathematical progress than the accumulation of new theorems.

## Mathematics as a human enterprise

Something that has increasingly helped me understand mathematics is making chronological timelines of subjects, drawing mathematical genealogy trees, and constructing roadmaps of theories.

These activities are not substitutes for actually doing mathematics. I know all too well how easily they can become another version of collecting PDFs. But they do help me see the broader mathematical and human picture of a subject.

Why did a particular definition arise? What problem was someone trying to solve? Why did mathematicians start studying a particular class of objects? Which ideas were inherited from previous generations, and which represented a departure from them?

A mathematical theory, when presented in a textbook, can appear to have emerged almost inevitably from a sequence of definitions and theorems. Its actual development is rarely so orderly.

We study objects such as algebraic varieties and geometric manifolds because generations of mathematicians have found them sufficiently rich to deserve their attention. The questions we ask today are shaped by the questions that people before us chose to ask.

There is nothing in ZFC that singles out algebraic geometry as a subject that human beings ought to devote their lives to.

The fact that we are human beings living on this particular planet, with this particular intellectual history, is important here. Mathematics as a human activity is inseparable from the history of the people who have practised it.

It is a somewhat amusing realisation for someone like me, who is generally uncomfortable with appeals to culture and heritage, particularly in their conservative manifestations. Yet there is something genuinely beautiful about participating in an intellectual tradition that has developed over centuries.

We inherit not only theorems, but also questions, intuitions, tastes, ways of thinking, and occasionally prejudices about what constitutes interesting mathematics.

## Knocking on doors

I am increasingly convinced that simply knocking on professors' doors and gossiping about mathematics is an important part of how academia works.

Not every conversation needs to have a specific purpose. You do not always need to have a well-formulated question, a research proposal, or a theorem to discuss. Sometimes, just talking to someone about what they are working on, what they find interesting, or how a particular subject developed can be immensely valuable.

I wish I had done more of this during my time at Mohali. It is considerably harder to do when one is sitting at home.

Of course, we now have tools that make navigating unfamiliar mathematical literature much easier. Asking generative machines to construct a chronological timeline of a particular subject, suggest references, or produce a preliminary reading roadmap can be surprisingly useful, especially for mathematical side quests.

One still needs to verify the references and exercise considerable judgement. A plausible-looking literature survey is not necessarily a reliable one. And I would almost always prefer a conversation with someone who actually works in the subject.

A roadmap can tell you where the roads are. A mathematician can tell you ***why*** someone bothered to build them.

Reaching out to people is something I am trying to get better at myself. I have been contacting postdocs and other mathematicians, sometimes to ask about a paper, sometimes just to have a conversation.

Let's see how that goes.

## One result at a time

Perhaps all of this amounts to something rather obvious.

Once you stop worrying about what mathematics exists out there, and abandon the ambition of learning an entire subject before engaging with any part of it, mathematics becomes much more bearable.

You can focus on one result at a time. Understand its statement, work through its proof, examine its examples, and try to understand why it is true. You can allow yourself to be fascinated by a small calculation without immediately worrying about the entire theory surrounding it.

It sounds obvious now that I say it. But some obvious things need to be said, particularly because they are not always obvious to the people who need to hear them.

Make timelines. Draw mathematical family trees. Talk to mathematicians. Read about the history of the objects you study. Follow your curiosity into neighbouring subjects. But remember that the purpose of navigating this enormous landscape is ultimately to spend some time inhabiting a small part of it.

We are not here to enumerate all the theorems of ZFC.

We are here to understand things.

[^1]: I was working on [[research-2606-Kleinian-higher|Kleinian groups in higher dimensions]] at the time and did not yet find the sources for [[print-2612-free|the print]].

[^2]: And now we have so many more generative machine-produced proofs.
