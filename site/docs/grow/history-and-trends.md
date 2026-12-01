---
title: History and trends
description: Compare reports over time, see what changed between checks and follow changes made through Clara.
order: 4
---
# History and trends

Every check writes a report, and Clara keeps them. The **History & trends** tab shows what changed since the last check, how search and speed are moving, and what happened to changes Clara proposed.

**Where to find it:** global search → **Website visibility** → your website (or **My work** → the website)

With no checks yet, the tab reads **No reports yet**: "Each check writes a report. What changed between them shows here."

## Compare two checks

1. Open **History & trends**.
2. Under **Report**, open the picker and choose a report. Each entry reads like "date · Full check · N open".
3. Read **What changed**. It compares the report with the full check before it:
   - **Fixed**: the check no longer finds it. It doesn't say what fixed it.
   - **New**: found for the first time.
   - **Came back**: it was fixed before and is found again.
4. Click an item to open it in **Recommendations**. Long lists show the first eight and a link for the rest.
5. Read **Open issues in this report** (a bar by priority) and **Its top actions**.

<video src="/assets/docs/grow/history-what-changed.mp4" poster="/assets/docs/grow/history-what-changed.jpg" autoplay muted loop playsinline aria-label="On History and trends, choosing the older check from the Report list and then the latest check, with the What changed lists Fixed, New and Came back."></video>

Some reports aren't compared:

- A recheck of a few pages is labelled "Recheck of N pages". It isn't compared with other reports. Its fixes count in the next full check.
- The first full check says "This is the first full check, so there's nothing to compare it with yet."
- A report marked "partial" covered only part of the site, so some changes may not show yet.

## Read the trends

- **Google search over time** shows the last 90 days of **Clicks**, **Times shown**, **Click rate** and **Average position**. Days without data are gaps, not zeros. It needs Search Console. See [Google Search Console for a website](/docs/grow/search-console).
- **Page speed over time** is a table with one row per full check, on phones: **Loading**, **Responding** and **Stability** from real visitors, and a test load from Clara. A dash means there was no data that time.
- **Google AI features** appears only after you import an AI report export from Search Console.

## Follow changes made through Clara

When Clara prepares a change and opens a pull request, **Changes made through Clara** lists the five most recent things that happened:

- "Change proposed for review"
- "Change accepted on the website's code"
- "Change closed without being used"
- "Change accepted, with edits made outside Clara"
- "Change confirmed on the live page"
- "Change not yet seen on the live page"

A line links to the pull request on GitHub when there is one. See [Fixes and pull requests](/docs/grow/website-fixes).

<video src="/assets/docs/grow/history-changes-via-clara.mp4" poster="/assets/docs/grow/history-changes-via-clara.jpg" autoplay muted loop playsinline aria-label="Scrolling the History and trends tab down to Changes made through Clara, which lists a change proposed for review and a change accepted on the website code."></video>

## FAQ

**How long is history kept?** Clara keeps your reports and their findings. The picker shows the 30 most recent. The raw page data behind a report is removed after about 90 days.

**Why is a check labelled partial?** It stopped before it read every page, for example because it reached its page limit or ran out of time. Pages it didn't reach weren't judged.

**Are old reports editable?** No. A report is written once. Your decisions on items (Accept, Dismiss, Snooze) live in **Recommendations**.

## Next steps
- [Recommendations](/docs/grow/recommendations)
- [Fixes and pull requests](/docs/grow/website-fixes)
- [Your website overview](/docs/grow/visibility-report)
