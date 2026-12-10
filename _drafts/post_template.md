---
layout: default
title: The Title In Title Case
date: 2026-12-31 12:00:00 +0000
---

# The Title In Title Case

This file shows how to write a post on cassius66.com, and how each piece looks.
It sits in `_drafts/`, which GitHub Pages never builds. To publish a post, copy
this file into `_posts/` as `YYYY-MM-DD-the_title_in_title_case.md`, set the
date to the day it goes live or earlier (a later date stays hidden), replace
this text, and run Harper on it before you push:

```sh
harper-cli lint _posts/YYYY-MM-DD-the_title_in_title_case.md
```

## The Rules

- The slug in the filename is the title in snake case; the post answers at
  `/posts/the_title_in_title_case/`.
- The front matter holds `layout: default`, `title:` and `date:`, nothing more.
- The first line is `#` and the title, the same words as `title:`. The layout
  prints the date under it.
- Headings are `##` and `###`, in Title Case.
- Plain Markdown: no styles, no scripts, no pictures.
- Name another post in words, without a link. Link only to sources outside,
  and list them under References.

## Each Piece

### Text

A paragraph is plain text. *Emphasis* is one star on each side, **strong** is
two. A source outside is cited in the text as (Author, year) and linked under
References.

> A quotation is a line that starts with `>`.

- A list item starts with a dash.
- So does the next one.

1. A numbered list starts with a number.
2. And counts on.

### Code

Inline code sits in single backticks: `fuzz.FUZZ_VERSION`. A block sits
between three backticks, with its language named:

```json
{"kind": 3740, "tags": [["bitcoin", "bc1q..."]]}
```

### A Table

| Thing | What it is |
|---|---|
| Fuzz | the protocol |
| loudpi | the client |

### A Footnote

A footnote is a caret and a number in square brackets, here.[^1] Jekyll numbers
it, links it to its note at the bottom of the post, and links the note back.

[^1]: The note itself, written anywhere in the file; Jekyll moves it to the end.

## References

Author, A. (2026). *Title of the work*. <https://example.org/>
