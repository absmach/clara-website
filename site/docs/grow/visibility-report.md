---
title: Your website overview
description: Read a website's latest check, page speed and site health, and set up regular checks.
order: 2
---
# Your website overview

The overview is the first page of a website. It shows how the website did in its latest check and what to do next. The page title is the website address, and it has three tabs: **Overview**, **Recommendations** and **History & trends**.

**Where to find it:** global search → **Website visibility** → your website (or **My work** → the website)

## Start or stop a check

1. Click **Check now** to start a new check. Clara tells you "Check started."
2. While it runs, the **Latest check** panel lists the stages: **Read the website**, **Measure page speed**, **Check each page**, **Add Search Console data** and **Write the report**.
3. To stop it, click **Cancel check**. Clara keeps what it collected so far.

If a check stops, the page says "The last check stopped." with the reason and a **Retry** button. The previous report stays visible below. With no report yet, the page reads **No check yet**: "Run the first check to see how this website is doing."

> **Note:** **Check now**, **Cancel check** and the schedule need the Editor role.

## Read the overview

1. **Google search performance** shows **Clicks**, **Times shown**, **Click rate** and **Average position** for the last 28 days, compared with the 28 days before. Hover the info icon on a tile for what it means. For average position, lower is better. Without Search Console you see "See how people find you on Google" and **Connect Search Console**. Checks work without it.
2. **Page speed** has a **Mobile** and **Desktop** switch. It shows four scores from one test load that Clara runs itself: **Performance**, **Accessibility**, **Best practices** and **SEO**. It also shows three measures from real visitors, when Google has them: **Loading** (good is 2.5 seconds or less), **Responding to taps** (200 ms or less) and **Layout stability** (0.1 or less). Small sites often have no real-visitor data yet. That is common and is not a bad score.
3. **Site health** shows the number of open issues and a bar by priority: **Fix first**, **Important** and **Worth doing**. **Fix first** can stop search engines reaching or showing pages. Below it, "Since the previous check" counts what was fixed, what is new and what came back. "Came back" means it was fixed before and the check found it again.
4. **What to do next** lists the top actions, each with a priority badge. Click **All recommendations** to see the rest.

<video src="/assets/docs/grow/overview-tour.mp4" poster="/assets/docs/grow/overview-tour.jpg" autoplay muted loop playsinline aria-label="The Overview tab scrolling from the Google search performance area down through Page speed and Site health to What to do next."></video>

<video src="/assets/docs/grow/overview-speed-toggle.mp4" poster="/assets/docs/grow/overview-speed-toggle.jpg" autoplay muted loop playsinline aria-label="Clicking Desktop in the Page speed panel to see the desktop numbers, then clicking Mobile again."></video>

### How many pages Clara checks

Under **Site health**, "Checked N of M pages found" tells you how much of the site the check covered. Clara follows links and your sitemap up to a limit per check. Click **Pages checked** to see the counts, for example **Found**, **Read**, **Blocked by the site's settings** and **Couldn't be loaded**. A banner warns when the check covered only part of the site, because pages it didn't reach may have the same issues.

## Set up regular checks

1. In the **Regular checks** panel on the right, open **How often** and choose **Run once**, **Daily**, **Every two days** or **Weekly (suggested)**.
2. Set the time under **At**. Open **Timezone** to change the zone.
3. Click **Save schedule**. The panel shows "Next check: ..." with the date.
4. Click **Pause** to stop the scheduled checks, and **Resume** to start them again.

<video src="/assets/docs/grow/overview-schedule.mp4" poster="/assets/docs/grow/overview-schedule.jpg" autoplay muted loop playsinline aria-label="Choosing Weekly under How often in Regular checks and clicking Save schedule; the summary then reads Weekly at 09:00 with the next check."></video>

Every two days and weekly count from today. Scheduled checks act for whoever saved the schedule. If that person later loses access to the product, the checks stop and ask you to save the schedule again.

If your site answers on both `www` and the bare domain, the panel also shows **Preferred address**. Choose one and click **Save address**. Clara then checks that the other address forwards visitors to it.

## Other panels

- **Search Console** shows the connected property. Click **Connect** or **Settings**. See [Google Search Console for a website](/docs/grow/search-console).
- **Website code** is where you choose the GitHub repository behind the site. See [Fixes and pull requests](/docs/grow/website-fixes).

## FAQ

**Why does the check not cover every page?** Clara reads pages it finds by following links and your sitemap, up to a limit per check. It also respects the site's own settings, so pages the site blocks aren't read. Pages it didn't reach aren't judged.

**What is "Fix first"?** The highest priority. It means the problem can stop search engines reaching or showing your pages.

**What does "came back" mean?** The issue was fixed in an earlier check and the latest check found it again.

**Can I check automatically?** Yes. Use **Regular checks** and choose **Daily**, **Every two days** or **Weekly**.

**Why is there no real-visitor speed data?** Google publishes it only for sites with enough traffic. The page then shows a test load that Clara ran itself.

## Next steps
- [Recommendations](/docs/grow/recommendations)
- [History and trends](/docs/grow/history-and-trends)
- [Improve website visibility](/docs/grow/website-visibility)
