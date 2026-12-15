---
layout: default
title: The Title In Title Case
date: 2026-12-31 12:00:00 +0000
---

# The Title In Title Case

How to write a post on cassius66.com, and how each piece looks. This file sits
in `posts/_drafts/`, which GitHub Pages never builds.

## The Rules

1. Copy this file to `posts/_posts/YYYY-MM-DD-the_title_in_title_case.md`: the day
   it goes live, then the title in snake case. It answers at
   `/posts/the_title_in_title_case/`; the date is not in the address. A date
   later than the push stays hidden.
2. Front matter: `layout: default`, `title:` and `date:`. The first line is `#`
   and the same title. Headings are `##` and `###`, in Title Case.
3. Cite a source in the text as (Author, Year), and list it under References,
   by author, as Author, A. (Year). *Title*. Where it was published. Link.
   Fuzz's technical text and Marks Of Fuzz cite as specifications do instead:
   a work by its name, such as NIP-01 or BIP-322, listed under References with
   the commit read, normative and informative works apart.
4. Links are few, and each is necessary: it takes the reader to another page
   they need to read or check this one. Never a link within the same page;
   headings are enough, and footnotes, which Jekyll links, are the exception.
   A page links another page once, where it first needs it. A link goes to a
   page, never to a heading inside it; a citation names the entry in words,
   such as Fuzz Publishing, Withdrawal. A source outside the site is linked
   once. No pictures, no styles, no scripts.
5. Before you push, run Harper:
   `harper-cli lint posts/_posts/YYYY-MM-DD-the_title_in_title_case.md`.

## Each Piece

### Text

A paragraph is plain text. *Emphasis* is one star on each side, **strong** is
two. A source is cited like this (Author, 2026).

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

Author, A. (2026). *Title of the work*. Where it was published. <https://example.org/>
