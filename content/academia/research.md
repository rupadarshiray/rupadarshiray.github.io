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
  list: "[link(file.path, title), link(url)]"
views:
  - type: cards
    name: View
    filters:
      and:
        - file.tags.contains("preprint")
    order:
      - formula.list
    sort:
      - property: url
        direction: DESC
    columnSize:
      note.title: 852
    indentProperties: false
    image: note.image

```


