---
title: Find information
description: Search your sources the way Clara does, and pin, correct or exclude passages that Clara reads.
order: 5
---
# Find information

**Find information** searches the knowledge Clara has read from your sources and memory. Use it to check what Clara knows before it writes, and to fix passages that are wrong.

**Where to find it:** sidebar → **Brand & knowledge** → **Find information**

This is not the search box in the page header. That one finds pages, plays and your work. See [Search](/docs/chat/search).

## Search your knowledge

1. Type a question, for example "What does your product help teams do?"
2. Choose a **Product**, or **All products**.
3. Under **Evidence up to**, limit the search by source tier. **Tier 1 only** shows only your most reliable sources, and **All tiers** shows everything.
4. Click **Search**.

<video src="/assets/docs/context/search-knowledge.mp4" poster="/assets/docs/context/search-knowledge.jpg" autoplay muted loop playsinline aria-label="Typing What does Acme Analytics help teams do? on Find information and clicking Search; passages from the Acme Analytics product guide appear, then How was this found? shows the search details"></video>

Each result is a passage with the page or file it came from. Click **How was this found?** to see how the search worked: keyword matches, meaning matches, the knowledge graph and the reranker.

If nothing matches, try **All tiers**. If nothing has been read yet, Clara points you to the **Sources** tab. If your sources are limited to products you can't open, ask an admin for access.

## Fix what Clara reads

Organization admins see **Pin**, **Correct** and **Exclude** on each passage.

- **Pin** keeps a passage visible even when a relevance floor would hide it. **Unpin** reverses it.
- **Correct** replaces the passage's text with what you write. Your text is pinned and used everywhere Clara reads. The source itself isn't changed.
- **Exclude** stops Clara using the passage.

<video src="/assets/docs/context/search-correct.mp4" poster="/assets/docs/context/search-correct.jpg" autoplay muted loop playsinline aria-label="Searching Find information for analytics, clicking Correct on the first passage, replacing its text with a short corrected sentence and clicking Save correction; the corrected passage is at the top of the results marked Corrected by you and Pinned"></video>

Results labelled "Memory" come from something Clara kept. You can exclude them, but not pin or correct them.

> **Note:** Pinning, correcting and excluding are for organization admins. Everyone else can search and read.

> **Note:** Exclude and Correct can't be undone from the app yet. Check the passage before you change it.

## FAQ

**What are tiers?** The **Authority tier** you set on each source, from **1 · Authoritative** to **4 · External**. See [Knowledge sources](/docs/context/knowledge-sources).

**Why does a result say Memory?** It comes from something Clara kept, such as a chat, a finished draft or a web page it read. You can turn these off under **Memory** on the **Sources** tab.

## Next steps
- [Knowledge sources](/docs/context/knowledge-sources)
- [Diagnostics](/docs/context/knowledge-diagnostics)
- [Search](/docs/chat/search)
