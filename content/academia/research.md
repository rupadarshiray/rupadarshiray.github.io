---
created: 2026-11-27T02:36:14
modified: 2026-11-27T02:36:14
tags: []
aliases:
title: (My) research
---

My preprints are listed below.

```base
formulas:
  title: link(file.path, title)
  arXiv: link(url, url.replace("https://arxiv.org/abs/", ""))
views:
  - type: cards
    name: View
    filters:
      and:
        - file.tags.contains("preprint")
    order:
      - formula.title
      - formula.arXiv
    sort:
      - property: url
        direction: DESC
    columnSize:
      note.title: 852
    indentProperties: false
    image: note.image
    cardSize: 550
    imageAspectRatio: 0.65
    imageFit: contain

```


