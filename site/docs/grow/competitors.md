---
title: Competitors
description: Add the companies you compete with, let Clara watch their public pages and review what changed.
order: 7
---
# Competitors

The Competitors page keeps a list of the companies you compete with. Clara reads their public websites, blogs, feeds and GitHub repositories, and shows what is new or changed. It reads public pages only.

**Where to find it:** sidebar → **Plays** → category **Research** → **Competitors**. The card says **Open studio**.

The page is titled **Competitors**: "Who you compete with, what they've changed lately, and what to do about it." From top to bottom it has the **Competitor registry**, **Suggested competitors**, **What to act on**, and three tabs: **Sources**, **Activity** and **Sync history**.

## Add a competitor

1. Click **Add competitor**.
2. Fill in **Name** and **Website**, for example `https://example.com`. The **Slug** is a short identifier. Clara fills it in if you leave it.
3. Under **Product**, choose **Organization** or one of your products.
4. Under **Relationship**, choose **Direct**, **Indirect** or **Alternative**.
5. Optional: add a **Description**.
6. Click **Save**.

The competitor appears in the registry with the status "Waiting for the first read". Adding a website also adds one monitored source for it. Clara doesn't read it until you click **Sync** on that source (see Add a source below).

<video src="/assets/docs/grow/competitors-add.mp4" poster="/assets/docs/grow/competitors-add.jpg" autoplay muted loop playsinline aria-label="The Add competitor dialog filled with a name, a website and the Direct relationship, then Save; the new card shows Waiting for the first read."></video>

## Let Clara suggest competitors

1. Click **Find competitors**.
2. In the dialog **Find competitors for…** ("Choose what Clara should search for. You approve each suggestion before it is watched."), choose the organization or a product.
3. Click **Start search**. A scope with no website or description yet can't be searched. The dialog links to where you can add one.
4. When Clara finishes, the results appear under **Suggested competitors**. Each shows a confidence label, the reason, and **Where Clara found them** with the pages it used.
5. Click **Approve** to start watching the company, or **Dismiss** to remove it.

Nothing is watched until you approve it.

<video src="/assets/docs/grow/competitors-find.mp4" poster="/assets/docs/grow/competitors-find.jpg" autoplay muted loop playsinline aria-label="The Suggested competitors list with Approve and Dismiss beside each; opening Where Clara found them on two suggestions shows the pages that led Clara to them."></video>

> **Note:** **Find competitors** shows only for people who may manage competitors for the organization or a product.

## Read the registry

Each competitor card shows its name, website, product and relationship, and a status line:

- "Waiting for the first read" (stays until the first **Sync**)
- "Reading their site now"
- "No new activity"
- "N new or changed pages"
- "Couldn't read their site"
- "No website to read"

When there was activity, **Last 30 days** summarises it, for example "3 blog posts · 1 pricing change". The card also shows how many sources it has and when it last changed.

Use **Find a competitor** to search by name or description, and **Product** to filter. On a card, click **Edit**, **Add source** or **Delete**.

## Add a source

A source is a page, feed or repository Clara watches. A competitor can have several.

1. Click **Add source** on a competitor card, or in the **Sources** tab.
2. In the dialog "A page, feed or repository Clara should watch for changes.", choose the **Competitor**.
3. Choose the **Source type**: **Website / docs**, **RSS / Atom** or **GitHub repository**.
4. Enter the **Website URL**, or for GitHub the **GitHub owner/repo**, for example `acme/analytics`.
5. Optional: change **Depth** (how many links deep to follow, 2 by default) and **Max pages/files** (60 by default).
6. Click **Add source**.

The **Sources** tab lists each source with its **Type**, **Status** and **Last synced**. The actions are **Sync** (read it now), **Enable**, **Disable** and **Delete**. Use **Find a source** to search the list.

When does Clara read a source? When you click **Sync**, when you approve a suggested competitor, and when an agent that watches competitors runs, such as the **Competitor Analyst** agent. The agent can also watch competitors for you, react to their moves and send a weekly digest. See [Build your marketing team](/docs/automate/agents).

## Read the activity

1. Open the **Activity** tab. The table is titled **Observed activity**.
2. Filter by **Source** (**All sources**, **Website / docs**, **RSS / Atom**, **GitHub**), **Page type** (**Blog**, **Pricing**, **Release**, **Product**, **Customers**, **Company** or **Other**) and **Observed after**.
3. Each row shows a **new** or **changed** badge, the page title and an excerpt.
4. Open **Pricing, offers and launches** to see quoted text from the page. It is the competitor's own wording, not verified pricing. Check the source and its conditions.
5. Click **Show more** for older rows.

The **Sync history** tab lists each read, with its result and how many pages it kept.

<video src="/assets/docs/grow/competitors-activity.mp4" poster="/assets/docs/grow/competitors-activity.jpg" autoplay muted loop playsinline aria-label="On the Activity tab, setting Page type to Pricing and expanding Pricing, offers and launches on a row to show the quoted pricing text."></video>

> **Note:** Adding, editing, syncing and approving need the Editor role and access to the product.

## FAQ

**How often are competitors checked?** Clara reads a source when you click **Sync**, when you approve a suggested competitor, and when an agent that watches competitors runs. There is no separate schedule on this page.

**Does Clara read private pages?** No. It reads public pages, feeds and repositories only.

**What does Suggested mean?** Clara found the company and thinks you compete with it. Nothing is watched until you click **Approve**.

**Can I monitor a GitHub repository?** Yes. Add a source with the type **GitHub repository** and enter `owner/repo`.

**Why does a competitor say "Couldn't read their site"?** The last read failed or found nothing. Open the **Sources** tab or **Sync history** for the reason, then click **Sync** to try again.

## Next steps
- [What to act on](/docs/grow/competitor-recommendations)
- [Competitive positioning analysis](/docs/grow/positioning-analysis)
- [Build your marketing team](/docs/automate/agents)
