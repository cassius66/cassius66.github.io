# cassius66.github.io

The source of cassius66.com: Jekyll pages and posts, built and served by
GitHub Pages.

## Why

cassius66.com is a home page, a page of links out, and posts. Every post is
a pointer: its title, one line, and a link to the thing's own home.

## Setup

GitHub Pages builds cassius66.com from `master` on every push, with its own
Jekyll (3.10) and the `github-pages` gem. Nothing is built or installed here.

A local preview runs the image GitHub Pages builds with,
`ghcr.io/actions/jekyll-build-pages`, on a copy of the tree. Without a GitHub
token the image cannot look up the base URL, so the copy's `_config.yml`
takes `baseurl: ""`, the value GitHub gives a custom domain.

A post is a file in `_posts/` named `YYYY-MM-DD-slug.md`, with front matter
carrying `layout: default`, `title:` and `date:`, and nothing else. It is
served at `/posts/slug/`. Its text is `# ` and its title, at most the first
sentence of the page it points to, word for word, and a line saying where it
moved, linked. `posts.md` lists every post, the newest first by date, so a new
post needs no other change. The layout prints the date under the title.

## Structure

```text
_config.yml               configuration, what is never served
CNAME                     cassius66.com
_layouts/default.html     the one layout
_posts/                   the posts, YYYY-MM-DD-slug.md
index.md                  home, its title the moving word
links.md                  links out
posts.md                  every post, the newest first
404.md                    the page GitHub Pages serves for an unknown address
look/                     the look: its stylesheet, animation and fonts, never edited here
css/styles.css            the layout, from the look's values
assets/images/            the home page's picture and the favicon
```

## Stack

Jekyll on GitHub Pages, with no theme. Two stylesheets: the look's
`look/cassius66.css`, and `css/styles.css`, the layout on
top of it. The home page alone adds the look's `look/mark.css` and
`look/mark.js`, which move its title.

## License

The Unlicense. Public domain.
