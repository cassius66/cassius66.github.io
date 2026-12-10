# cassius66.github.io

The source of cassius66.com: Jekyll pages and posts, built and served by
GitHub Pages.

## Why

cassius66.com is a home page, a page of links out, and posts. Fuzz, a
permissionless patronage protocol, is published here as posts, with its test
vectors beside the text.

## Setup

GitHub Pages builds cassius66.com from `master` on every push, with its own
Jekyll (3.10) and the `github-pages` gem. Nothing is built or installed here.

A local preview runs the image GitHub Pages builds with,
`ghcr.io/actions/jekyll-build-pages`, on a copy of the tree. Without a GitHub
token the image cannot look up the base URL, so the copy's `_config.yml`
takes `baseurl: ""`, the value GitHub gives a custom domain.

A post is a file in `_posts/` named `YYYY-MM-DD-slug.md`, its slug its title
in snake case, with front matter carrying `layout: default`, `title:` and
`date:`. It is served at `/posts/slug/`. `posts.md` lists every post, the
newest first by date and time, so a new post needs no other change. The layout
prints the date under the title. Links go only to sources
outside. `_drafts/post_template.md`, never built, shows how a
post is written and how each piece looks. Before a post is pushed, Harper
checks its English: `harper-cli lint _posts/<post>.md`.

## Structure

```text
_config.yml               configuration, what is never served
CNAME                     cassius66.com
_layouts/default.html     the one layout
_includes/                the moving word and the Fuzz text's loop figure
_posts/                   the posts, YYYY-MM-DD-slug.md, the Fuzz text among them
_drafts/                  post_template.md, how a post is written, never built
index.md                  home, its title the moving word
links.md                  links out
posts.md                  every post, the newest first
404.md                    the page GitHub Pages serves for an unknown address
css/styles.css            the one stylesheet
assets/moving-word.js     moves the word on home; a press stops and starts it
assets/images/            the home page's picture and the favicon
```

## Stack

Jekyll on GitHub Pages, with no theme and no font files: the reader's own
fonts and one stylesheet, `css/styles.css`. Home alone loads a script,
`assets/moving-word.js`. No page loads anything from elsewhere.

## License

The Unlicense. Public domain.
