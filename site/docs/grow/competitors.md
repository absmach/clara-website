---
title: Competitors
description: Add the companies you compete with, let Clara watch their public pages and review what changed.
order: 7
---
# Competitors

The Competitors page keeps a list of the companies you compete with. Clara reads their public websites, blogs, feeds and GitHub repositories, and shows what is new or changed. It reads public pages only.

**Where to find it:** sidebar → **Plays** → category **Research** → **Competitors** (**Open studio**)

The page has the **Competitor registry**, **Suggested competitors**, **What to act on**, and the tabs **Sources**, **Activity** and **Sync history**.

## Add a competitor

1. Click **Add competitor**.
2. Enter a **Name** and **Website**. The **Slug** is a short identifier; Clara fills it in if you leave it.
3. Under **Product**, choose the organization or one of your products. **Relationship** says how they compete with you: **Direct**, **Indirect** or **Alternative**.

The competitor shows "Waiting for the first read". Adding a website also adds one monitored source, but Clara doesn't read it until you click **Sync** on that source.

<video src="/assets/docs/grow/competitors-add.mp4" poster="/assets/docs/grow/competitors-add.jpg" autoplay muted loop playsinline aria-label="The Add competitor dialog filled with a name, a website and the Direct relationship, then Save; the new card shows Waiting for the first read."></video>

## Let Clara suggest competitors

1. Click **Find competitors** and choose the organization or a product to search for. A scope with no website or description yet can't be searched; the dialog links to where you can add one.
2. Click **Start search**.
3. Results appear under **Suggested competitors** with a confidence label, the reason, and **Where Clara found them**.
4. Click **Approve** to start watching the company, or **Dismiss** to remove it.

Nothing is watched until you approve it.

<video src="/assets/docs/grow/competitors-find.mp4" poster="/assets/docs/grow/competitors-find.jpg" autoplay muted loop playsinline aria-label="The Suggested competitors list with Approve and Dismiss beside each; opening Where Clara found them on two suggestions shows the pages that led Clara to them."></video>

> **Note:** **Find competitors** shows only for people who may manage competitors for the organization or a product.

## Read the registry

Each card shows a status: "Waiting for the first read" (until the first **Sync**), "Reading their site now", "No new activity", "N new or changed pages", "Couldn't read their site" or "No website to read". **Last 30 days** summarises recent activity. Use **Find a competitor** to search and **Product** to filter.

## Add a source

A source is a page, feed or repository Clara watches. A competitor can have several.

1. Click **Add source** on a competitor card or in the **Sources** tab.
2. Choose the **Competitor** and the **Source type**: **Website / docs**, **RSS / Atom** or **GitHub repository**.
3. Enter the **Website URL**, or for GitHub the **GitHub owner/repo**, for example `acme/analytics`.
4. Optional: set **Depth** (how many links deep to follow, 2 by default) and **Max pages/files** (60 by default).

In the **Sources** tab, **Sync** reads a source now, and **Disable** pauses it without deleting it.

Clara reads a source when you click **Sync**, when you approve a suggested competitor, and when an agent that watches competitors runs, such as the **Competitor Analyst** agent. That agent can also react to their moves and send a weekly digest. See [Build your marketing team](/docs/automate/agents).

## Read the activity

1. Open the **Activity** tab.
2. Filter by **Source**, **Page type** (for example **Pricing** or **Blog**) and **Observed after**.
3. Each row is marked **new** or **changed**. Open **Pricing, offers and launches** to see quoted text from the page.

That text is the competitor's own wording, not verified pricing. Check the source and its conditions. The **Sync history** tab lists each read, with its result and how many pages it kept.

<video src="/assets/docs/grow/competitors-activity.mp4" poster="/assets/docs/grow/competitors-activity.jpg" autoplay muted loop playsinline aria-label="On the Activity tab, setting Page type to Pricing and expanding Pricing, offers and launches on a row to show the quoted pricing text."></video>

> **Note:** Adding, editing, syncing and approving need the Editor role and access to the product.

## FAQ

**How often are competitors checked?** There is no schedule on this page. See "Add a source" for when Clara reads.

**Does Clara read private pages?** No. Public pages, feeds and repositories only.

**Why does a competitor say "Couldn't read their site"?** The last read failed or found nothing. Open the **Sources** tab or **Sync history** for the reason, then click **Sync** to try again.

## Next steps
- [What to act on](/docs/grow/competitor-recommendations)
- [Competitive positioning analysis](/docs/grow/positioning-analysis)
- [Build your marketing team](/docs/automate/agents)
