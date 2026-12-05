---
title: Google Search Console for a website
description: Connect Google Search Console so reports show clicks, times shown and position.
order: 6
---
# Google Search Console for a website

Google Search Console tells you how people find your site on Google. Connect it and every report shows clicks, times shown, click rate and average position. Reports work without it.

**Where to find it:** the **Search Console** panel on your website's overview → **Connect** or **Settings**. Or open **Connections** → **Google Search Console** and choose the website.

## Connect Google

1. Click **Connect** in the **Search Console** panel, then **Connect Google Search Console**.
2. Sign in with a Google account that can see this website in Search Console.

If Google no longer accepts the connection, the badge reads **Needs reconnecting**. Click **Reconnect Google**.

> **Note:** Connecting needs an organization admin. If your organization hasn't added its Google app yet, an admin adds the app's Client ID and Secret on the **Connections** page under Google Search Console first.

## Choose the property

A property is how Search Console groups your site, for example `https://example.com/`. Clara never picks one for you.

1. In **Property**, check which rows cover this website. "Broader property" rows include pages outside it: their totals cover the whole property, while page data is limited to this website. Rows that say "Does not include this website" have no button.
2. Click **Use this property** on the right one.
3. To change later, click **Use this instead**. Clara asks you to confirm, because it drops the history fetched for the old property.

If the account has no properties, add and verify the website in Search Console, then come back.

<!-- CLIP: grow/gsc-connect-property — Connection panel showing Connected, then Property panel and clicking Use this property -->

## Get the numbers

After you choose a property, **Daily history** syncs on its own. Click **Sync now** to fetch the latest. The **Google search performance** tiles then fill in on the overview.

Google finishes each day's data during the next day, so the newest numbers are about a day old. Changes show once both 28-day periods have data. See [Your website overview](/docs/grow/visibility-report).

<video src="/assets/docs/grow/gsc-overview-tiles.mp4" poster="/assets/docs/grow/gsc-overview-tiles.jpg" autoplay muted loop playsinline aria-label="The Overview of a website with Search Console data: the Google search performance tiles Clicks, Times shown, Click rate and Average position, each with a small trend line."></video>

## Import Google AI numbers

In **Google AI features** you can import an export of Search Console's AI performance report, as a zip or a CSV file. It holds times shown only, and stays separate from web search totals. If the export has no **Dates.csv**, fill in **From** and **To**. The numbers then show on **History & trends**.

## FAQ

**Why are my numbers missing?** Search Console data arrives about a day late, and a new connection needs its first days fetched. Check that **Daily history** shows a **Newest complete day**.

**Who can choose the property?** Someone with write access to the Google Search Console connector.

## Next steps
- [Your website overview](/docs/grow/visibility-report)
- [History and trends](/docs/grow/history-and-trends)
- [Improve website visibility](/docs/grow/website-visibility)
