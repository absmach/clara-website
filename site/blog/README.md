# Writing a blog post

Posts are Markdown files in this folder. Each one becomes a page at `claragtm.com/blog/<file name>/`, an entry on `/blog/`, in the RSS feed (`/blog/feed.xml`), in `sitemap.xml` and in `llms.txt`, and is also served as raw Markdown at `/blog/<file name>.md`. This README is not built as a post.

## Add a post

1. Create `site/blog/<slug>.md`. The file name is the address, so use lowercase words joined by hyphens: `how-we-plan-a-launch.md`.
2. Start it with front matter, then write the article in Markdown:

```
---
title: How we plan a launch
description: One or two sentences for the blog index, search results and link previews.
date: 2026-12-15
author: Ada Lovelace
author_role: Head of Marketing
cover: /assets/blog/how-we-plan-a-launch/cover.png
cover_alt: A calendar with the launch week highlighted.
draft: true
---

Your first paragraph.

## A section
```

| Key | Needed | What it does |
| --- | --- | --- |
| `title` | yes | The page title and the h1. Don't repeat it as a `# ` heading: start at `## `. |
| `description` | yes | Shown under the title, in the index, the feed and as the meta description. |
| `date` | yes | `YYYY-MM-DD`. The index is newest first. |
| `author`, `author_role` | yes | Shown in the byline and in the structured data. |
| `cover`, `cover_alt` | no | The header image and its alt text. It is also the link-preview image; without one, the site's default card is used. Use 1200 x 630 for good previews. |
| `draft` | no | `draft: true` keeps the post out of the build. Remove it to publish. |

Front matter is flat `key: value` lines. Quote a value only if it starts with a quote itself.

3. Run the preview, check the post at desktop and phone width, then open a pull request. Merging to `main` publishes it.

## Images

Put a post's images in `site/src/assets/blog/<slug>/` and reference them with Markdown:

```
![Describe the image for people who can't see it](/assets/blog/<slug>/chart.png "Optional caption")
```

- Alt text is required. The text in quotes after the address becomes the caption.
- Images are lazy-loaded, never cropped, and open full size when clicked. They can run wider than the text (up to 960px), so use PNG, JPEG, WebP, GIF or SVG at 1200px wide or more for sharp results.
- The build reads each image's size to avoid layout shift, and `pnpm run check` fails if an image is missing, outside the post's folder or has no alt text.

## Video

A post can embed one video clip as a single `<video>` line. Upload the clip and its poster like docs clips (`media/docs/launch/<name>.mp4` and `.jpg`, then `pnpm run media:upload`; see [docs/CONTRIBUTING.md](../docs/CONTRIBUTING.md)) and reference the logical paths:

```
<video controls preload="none" playsinline width="1280" height="720" poster="/assets/docs/launch/<name>.jpg" aria-label="What the video shows."><source src="/assets/docs/launch/<name>.mp4" type="video/mp4"></video>
```

Only `<video>`, `<source>` and `<track>` with plain playback attributes are kept; any other HTML, and any event handler or style, is shown as text. `pnpm run check` fails when a clip or poster isn't in `site/docs/media.json`.

## Drafts and preview

Posts with `draft: true` are skipped by a normal build. To preview everything, including drafts, from the repository root:

```sh
CLARA_BLOG_DRAFTS=1 pnpm run dev
```

Then open [localhost:4173/blog/](http://localhost:4173/blog/). Use `pnpm run build && pnpm run check` before opening a pull request (without the variable, so you see what will be published).

## What you can write

Paragraphs, `##` and `###` headings, lists, links, block quotes, fenced code, tables, bold and italic. Raw HTML is shown as text, not run.
