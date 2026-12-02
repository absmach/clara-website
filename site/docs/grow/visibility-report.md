---
title: Your website overview
description: Read a website's latest check, page speed and site health, and set up regular checks.
order: 2
---
# Your website overview

The overview is the first page of a website. It shows how the website did in its latest check and what to do next. It has three tabs: **Overview**, **Recommendations** and **History & trends**.

**Where to find it:** global search → **Website visibility** → your website (or **My work** → the website)

## Start or stop a check

Click **Check now** to start a check. **Cancel check** stops it and keeps what Clara collected so far. If a check stops on its own, the page gives the reason and a **Retry** button, and the previous report stays visible.

> **Note:** **Check now**, **Cancel check** and the schedule need the Editor role.

## Read the overview

- **Google search performance**: clicks, times shown, click rate and average position for the last 28 days, compared with the 28 days before. For average position, lower is better. Without Search Console you see **Connect Search Console**. Checks work without it.
- **Page speed**: switch between **Mobile** and **Desktop**. Four scores come from one test load that Clara runs itself. Three measures (**Loading**, **Responding to taps**, **Layout stability**) come from real visitors, when Google has them. Small sites often have no real-visitor data yet. That is common and is not a bad score.
- **Site health**: open issues by priority. **Fix first** can stop search engines reaching or showing pages. "Since the previous check" counts what was fixed, what is new and what came back. "Came back" means it was fixed before and the check found it again.
- **What to do next**: the top actions. **All recommendations** shows the rest.

<video src="/assets/docs/grow/overview-tour.mp4" poster="/assets/docs/grow/overview-tour.jpg" autoplay muted loop playsinline aria-label="The Overview tab scrolling from the Google search performance area down through Page speed and Site health to What to do next."></video>

<video src="/assets/docs/grow/overview-speed-toggle.mp4" poster="/assets/docs/grow/overview-speed-toggle.jpg" autoplay muted loop playsinline aria-label="Clicking Desktop in the Page speed panel to see the desktop numbers, then clicking Mobile again."></video>

### How many pages Clara checks

"Checked N of M pages found" tells you how much of the site the check covered. Clara follows links and your sitemap up to a limit per check, and skips pages the site's own settings block. Click **Pages checked** for the counts. A banner warns when the check covered only part of the site, because pages it didn't reach may have the same issues and aren't judged.

## Set up regular checks

In the **Regular checks** panel, choose **How often** (**Run once**, **Daily**, **Every two days** or **Weekly (suggested)**), set the time and timezone, and click **Save schedule**. **Pause** stops scheduled checks and **Resume** restarts them.

<video src="/assets/docs/grow/overview-schedule.mp4" poster="/assets/docs/grow/overview-schedule.jpg" autoplay muted loop playsinline aria-label="Choosing Weekly under How often in Regular checks and clicking Save schedule; the summary then reads Weekly at 09:00 with the next check."></video>

Every two days and weekly count from today. Scheduled checks act for whoever saved the schedule. If that person later loses access to the product, the checks stop and ask you to save the schedule again.

If your site answers on both `www` and the bare domain, the panel also shows **Preferred address**. Choose one and click **Save address**. Clara then checks that the other address forwards visitors to it.

## Other panels

- **Search Console**: see [Google Search Console for a website](/docs/grow/search-console).
- **Website code**: where you choose the GitHub repository behind the site. See [Fixes and pull requests](/docs/grow/website-fixes).

## FAQ

**Why is there no real-visitor speed data?** Google publishes it only for sites with enough traffic. The page then shows the test load Clara ran itself.

## Next steps
- [Recommendations](/docs/grow/recommendations)
- [History and trends](/docs/grow/history-and-trends)
- [Improve website visibility](/docs/grow/website-visibility)
