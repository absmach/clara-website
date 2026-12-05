---
title: Knowledge sources
description: Add the websites, docs, repositories and files Clara reads, and keep them up to date.
order: 4
---
# Knowledge sources

A source is a place Clara reads to learn about your business: your website, your docs, a GitHub repository, a Notion page or a file. Agents, chats and plays use sources to write accurately about what you offer.

**Where to find it:** sidebar → **Brand & knowledge** → **Sources**

Organization sources are available across products. Product sources keep their product's access boundaries, so only people with access to that product can use them.

## Add a source

1. Click **Add source**.
2. Under **Attach to**, choose **Organization** or a product.
3. Choose the **Source type** and fill in its fields (see below).
4. Optional: set the **Authority tier**.
5. Click **Add Source**.

<video src="/assets/docs/context/sources-add-website.mp4" poster="/assets/docs/context/sources-add-website.jpg" autoplay muted loop playsinline aria-label="Clicking Add source, leaving Attach to on Organization and Source type on Website / Docs, typing https://example.org and clicking Add Source; the new row appears in the Sources table and shows Ready"></video>

The first sync of a large site can take several minutes. The row ends at **Ready**.

The source types:

- **Website / Docs.** Enter the URL. **Web crawl depth** sets how far Clara follows links. **JavaScript rendering** controls whether Clara renders pages that need scripts to show their text. Automatic renders only pages that look incomplete.
- **GitHub repo.** Enter owner/repo. An optional **Include pattern**, such as docs/, README.md, limits which files Clara reads.
- **Upload document.** PDF, Word, Markdown, text or SVG, up to 20 MB.
- **Notion page or database.** Paste the link. Connect Notion under **Connections** in Clara, and share the page with Clara's integration in Notion first (••• → Connections). A page brings the pages and databases inside it. A database brings its rows.

Google Drive is added from the Google Drive connection page, not from this dialog. It adds the files you pick. Folders apply only to older broad-access connections, which the app confirms.

## Authority tier

**Authority tier** says how much Clara should trust a source. **Automatic** lets Clara decide from the source and its site. Or choose from **1 · Authoritative** to **4 · External**. In [Find information](/docs/context/knowledge-search) you can search only sources up to a tier you pick.

## Keep sources up to date

- **Sync now** on a row reads that source again. While it syncs, the button becomes **Cancel**.
- **Sync all** at the top reads every source again.
- The row menu has **Edit**, **Disable** or **Enable** (to stop Clara using a source without deleting it), and **Delete**. Deleting removes the source and everything Clara stored from it. It can't be undone.

The **Status** column shows where each source is: **Ready**, a syncing step, or a warning or failure such as "Ready, with warnings", "Sync failed: knowledge graph failed", "Synced, but no text found" or "Synced, embeddings failed (keyword search only)". A source that is queued, being read or turned off shows in lower case (pending, syncing, disabled). For anything that needs a look, **View details** opens [Diagnostics](/docs/context/knowledge-diagnostics) at that source.

## Memory

Under the table, **Memory** is what Clara keeps from its own work so later chats and drafts can find it. Corrections you make in a chat win over older material. Memory is never added to the knowledge graph. Each kind has an **On** or **Off** switch:

- **Conversations**: general chats, and the files and links shared in them
- **Generated content**: finished drafts
- **Workflow memory**: run summaries, lessons and preferences
- **Web pages**: pages read to check what drafts and replies cited

> **Note:** Only organization admins can add, edit, sync or delete sources and change Memory. Product sources are managed on the product's own **Sources** tab, and need manager access to that product. See [Product page and product access](/docs/context/product-page).

## FAQ

**Why is my source stuck on syncing?** Large sites take longer. Open **View details** or [Diagnostics](/docs/context/knowledge-diagnostics) to see what is happening, and use **Cancel** and **Sync now** to start over.

**Can Clara read private pages?** Only what the source can reach. A website source reads public pages. For Notion, share the page with Clara's integration first.

## Next steps
- [Find information](/docs/context/knowledge-search)
- [Diagnostics](/docs/context/knowledge-diagnostics)
- [Products](/docs/context/products)
