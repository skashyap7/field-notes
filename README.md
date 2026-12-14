# Field Notes

A personal notes and musings site for GitHub Pages. The front page opens with a scroll-driven shutter: the cover is cut into slats that turn open as you scroll and reveal the graphic behind.

## Publish it

Every push to `main` runs `.github/workflows/pages.yml`, which builds the site with Jekyll and deploys it to GitHub Pages.

1. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions** (one time only).
2. Push to `main`. The site goes live at `https://skashyap7.github.io/field-notes/`.

If you rename the repo, update `baseurl` in `_config.yml` to match.

## Write a note

Add a file to `_posts/` named `YYYY-MM-DD-title.md`:

```markdown
---
title: "On slow reading"
subtitle: "Optional one-line standfirst."
kind: Musing      # shown as a red label; any word works
tags: [books, attention]
---

Your first paragraph becomes the excerpt on the front page.
```

## Customise

- **Name, tagline, author**: `_config.yml`
- **Colours and fonts**: the variables at the top of `assets/css/style.css`
- **Cover text** (the part that splits into slats): the `<template id="shutter-cover">` block in `_layouts/home.html`
- **Graphic behind the shutter**: `drawArt()` in `assets/js/shutter.js`. You can swap it for an image by replacing the `<canvas>` with an `<img class="shutter-art">`.
- **Reveal speed**: make `.shutter { height: 260vh }` taller for a slower reveal, or shorter for a faster one.

Readers who turn on reduced motion skip the shutter and see the open page straight away.

## Preview locally (optional)

```bash
bundle install
bundle exec jekyll serve
```
