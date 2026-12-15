# cassius66.github.io

The source of cassius66.com, built by GitHub Pages from `master`. Browser
defaults and one colour, red `#ee0000`; no scripts, no fonts. The one layout is
`layouts/default.html`; the moving word is `assets/moving-word.svg`;
`posts/fuzz/` holds the Fuzz test vectors, served as files beside `/posts/fuzz/`.

## Writing A Post

1. A post is `posts/YYYY-MM-DD-the_title_in_title_case.md`: the day it goes
   live, then the title in snake case. It answers at the address its front
   matter names, `/posts/the_title_in_title_case/`, without the date. It goes
   live when it is pushed, whatever its date.
2. Front matter: `layout: default`, `title:`, `date:` and `permalink:`. The
   first line is `#` and the same title. Headings are `##` and `###`, in Title
   Case.

   ```yaml
   ---
   layout: default
   title: The Title In Title Case
   date: 2026-12-31 12:00:00 +0000
   permalink: /posts/the_title_in_title_case/
   ---

   # The Title In Title Case
   ```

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
   `harper-cli lint posts/YYYY-MM-DD-the_title_in_title_case.md`.

## License

The Unlicense. Public domain.
