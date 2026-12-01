---
created: 2026-12-01T13:27:26
modified: 2026-12-01T13:27:57
tags: []
title: field
---

```base
filters:
  and:
    - "!location.isEmpty()"
views:
  - type: map
    name: View
    order:
      - title
      - file.tags
    coordinates: note.location
    defaultZoom: 5.2
    center: "[21.84921, 79.33298]"

```
