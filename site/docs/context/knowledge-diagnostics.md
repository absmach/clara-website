---
title: Diagnostics
description: See whether each source is ready, what needs attention, and how to fix stuck or failed syncs.
order: 6
---
# Diagnostics

**Diagnostics** shows whether your knowledge is ready to answer from. For each source it says whether it is ready, working or needs attention, and why. The page refreshes by itself while work is running.

**Where to find it:** sidebar → **Brand & knowledge** → **Diagnostics**

## Read the page

The cards at the top count the sources that are ready, those that need attention, and show the newest sync across your sources. A source that needs attention explains the problem in words. When a sync fails, the previous content stays available.

**Source health** lists every source with its **State**, the number of **Passages**, the **Graph** (knowledge graph) status and when it was **Synced**. **State** is **Ready**, **Working**, **Needs attention** or **Disabled** (not used for answers).

## Fix a source

The **Actions** column shows what applies to each source:

- **Cancel** stops a sync that is running.
- **Resync** reads the source again. A source that keeps failing stays in **Needs attention** with its reason.
- **Embed** prepares passages that are missing their embeddings, so meaning search works.
- **Rebuild graph** builds the knowledge graph again after a failure.

A failing source's card also has **Sync again**.

<video src="/assets/docs/context/diagnostics-resync.mp4" poster="/assets/docs/context/diagnostics-resync.jpg" autoplay muted loop playsinline aria-label="On Diagnostics with 3 of 4 sources ready and 1 needing attention, clicking Resync on a Ready example.com source in Source health; the row shows Syncing and a working card appears, then the row returns to Ready and its Synced time changes to Just now without reopening the page"></video>

For many stuck items at once, click **Repair stuck work** at the top of the page. It queues the stuck work again, or says nothing needed repair.

> **Note:** Only organization admins see the action buttons and **Repair stuck work**. Everyone else can read the page.

## FAQ

**What does Embed do?** It adds the meaning-based index for passages that were read but not embedded. Without it, Clara can only match keywords.

**When should I rebuild the graph?** When the graph column shows a failure for a source.

**Why does a source say it needs a fresh connection?** The access Clara had to the source expired or was removed. Reconnect it from **Connections** or edit the source, then resync.

## Next steps
- [Knowledge sources](/docs/context/knowledge-sources)
- [Find information](/docs/context/knowledge-search)
