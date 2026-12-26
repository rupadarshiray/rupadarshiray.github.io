---
created: 2021-11-24T14:29:53
modified: 2021-11-24T14:29:53
title: '(My) academia'
---

I am interested in mathematics research, specifically in the following topics.

![[my-math-interests]]

![[academia/research|My research]]


The major events and projects I have been a part of are the following.

```base
views:
  - type: cards
    name: Table
    filters:
      and:
        - type == "formal"
    order:
      - title
      - file.tags
    sort:
      - property: created
        direction: DESC
    image: note.image
    imageFit: contain
    imageAspectRatio: 0.75
    cardSize: 400

```


- [[tags/blackboard|My blackboards]]
- [[my-books|My books]]
- [[my-masters-at-iiserm|My Masters at IISER Mohali]]
	- [[my-notes-during-masters|My notes duing masters]]
	- [[my-ms-thesis|My MS thesis]]
- [[wiki|My Wiki of notes on mathematics]]

The seminars I've been a part of, or have coorganized are below.

```base
filters:
  and:
    - type != "formal"
    - or:
        - file.tags.contains("seminar")
        - file.tags.contains("reading")
formulas:
  title: link(file.path, title)
  coorganized: file.hasTag("coorganized")
views:
  - type: list
    name: Table
    order:
      - formula.title
      - file.tags
    sort:
      - property: created
        direction: DESC
    image: note.image
    imageAspectRatio: 0.5
    cardSize: 200
    columnSize:
      note.title: 720

```

<!---
Some of the problems I have disscussed/solved/etc are as follows.

```base
filters:
  and:
    - file.tags.contains("problem")
formulas:
  title: link(file.path, title)
properties:
  note.title:
    displayName: Problem title
  note.solved:
    displayName: Solved?
views:
  - type: list
    name: Table
    groupBy:
      property: solved
      direction: ASC
    order:
      - formula.title
    sort:
      - property: solved
        direction: ASC
      - property: created
        direction: DESC
    imageFit: contain
    imageAspectRatio: 0.75
    cardSize: 200
    columnSize:
      note.title: 543

```


Some talks, books and courses.

```base
filters:
  and:
    - file.folder.contains("academia")
    - or:
        - file.hasTag("course")
        - file.hasTag("talk")
        - file.hasTag("book")
    - type != "formal"
formulas:
  title: link(file.path, title)
views:
  - type: list
    name: Table
    groupBy:
      property: type
      direction: ASC
    order:
      - formula.title
      - file.tags
    sort:
      - property: created
        direction: DESC

```

<!--
Everything else.

```base
filters:
  and:
    - file.folder.contains("academia")
views:
  - type: table
    name: Table
    filters:
      and:
        - type != "formal"
        - not:
            - file.hasTag("seminar")
        - not:
            - file.hasTag("talk")
        - not:
            - file.hasTag("reading")
        - not:
            - file.hasTag("problem")
        - not:
            - file.hasTag("book")
        - not:
            - file.hasTag("course")
        - not:
            - file.hasTag("preprint")
        - not:
            - file.backlinks.contains(this.file)
        - not:
            - file.name.contains("excalidraw")
    groupBy:
      property: type
      direction: ASC
    order:
      - title
      - file.tags
    sort:
      - property: created
        direction: DESC
    image: note.thumbnail
    imageFit: contain
    imageAspectRatio: 0.75
    cardSize: 200

```

<!---


```base
views:
  - type: cards
    name: Table
    filters:
      and:
        - file.tags.contains("event")
    groupBy:
      property: year
      direction: ASC
    order: []
    sort:
      - property: created
        direction: DESC
    image: note.thumbnail
    imageFit: contain
    imageAspectRatio: 0.75
    cardSize: 200
[[my-masters-at-iiserm|My Masters at IISER Mohali]]
	- [[my-notes-during-masters|My notes duing masters]]
	- [[my-ms-thesis|My MS thesis]]
- [[wiki|My Wiki of notes on mathematics]]
```
--->

<!-- 
- Me learning and teaching how to build an academic workstation:
	- [[obsidian-and-latex]]
	- [[hierarchical-longterm-wiki]], [[constructing-hierarchical-wiki]]
- The list of [[my-books|books that I have]].
- Some [[my-notes|notes that I have made]] through the years.
- [[inculcation|Inculcation]] is a roadmap for learning fancy math and physics.

- Here is me explaining stuff in a video format
	- [[derivatives-differential-forms-and-beyond-youtube]] -->
