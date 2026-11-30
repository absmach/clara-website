---
title: Record a walkthrough
description: Show your real product on screen. Clara records the steps you check and keeps the recording for your videos.
order: 4
---
# Record a walkthrough

A walkthrough is a screen recording of your product that Clara makes for you. You say which page to start on and what to show. Clara drafts the steps, you check them, and Clara records. You can use the recording in a video.

**Where to find it:** sidebar → **Plays** → **Video** → **Record a walkthrough**. You can also click **Record a walkthrough** inside the **Create video** dialog.

> **Note:** Use a demo account or demo data, never real customer data. Clara clicks and types on the real site while it records, and those actions can change data.

The page title is **Record a walkthrough** ("Show the real product. Clara remembers when and where each action happens."). A bar at the top shows the three stages: **Brief**, **Steps** and **Recording**.

## Describe your walkthrough

1. In **Starting page**, enter the address of the page to start on. Saved sites appear as chips under **Saved sites**. Click one to use it.
2. If the site needs a sign-in, tick **This site needs a login** (see below).
3. In **What should we show?**, describe the flow. Use at least 10 characters. For example: "Show how to create a report. Click New report, fill Report name with Monthly overview, then pause on the preview."
4. Optional: tick **Inspect the starting page before drafting**. Clara opens the page and reads the names of its buttons and fields. It does not click or type while inspecting.
5. Click **Draft steps**. To write the steps yourself, click **Write the steps myself**.

<video src="/assets/docs/video/walkthrough-brief.mp4" poster="/assets/docs/video/walkthrough-brief.jpg" autoplay muted loop playsinline aria-label="Record a walkthrough, Brief stage: the starting page and what to show typed, Draft steps clicked, and the Steps stage opens with Review recording steps."></video>

## A site behind a login

Tick **This site needs a login** and fill in:

- **Login page**
- **Username or email**
- **Password**

Clara signs in first, in a step that is never recorded. The password is saved encrypted and never shown again. Teammates can use the site without seeing it.

If the sign-in form is unusual, open "The form is unusual? Name its fields" and fill in **Username field label**, **Password field label** and **Sign-in button**.

## Review the steps

Under **Review recording steps**, give the walkthrough a **Recording title**. Each step is written as a sentence, such as "Click the Month button".

Each step has buttons to move it up or down, **Edit** it, or remove it. When you click **Edit**, you can change:

- **Action**: **Pause**, **Click**, **Fill field**, **Press a key**, **Wait for** or **Scroll to**.
- **Find a**: **Button**, **Link**, **Field** or **Text**.
- **Name on the page**: the label exactly as the page shows it.
- **Demo value**: the text to type, for a fill step.
- **What this shows (optional)**: a note in your own words. Clara uses it when it writes the video.

Click **Add step** to add one. If a name is close to one Clara found, you see "Did you mean ...?" with the right label.

### Check a step on the real page

Click **Edit** on a step, then click **Run to here & inspect**. Clara runs steps 1 to that step on the site and lists what it finds under **Labels found after step N**. On a public page, a step that clicks a link to another site can't be run. You then see "Inspection stopped. Some selected actions may have run. Check the demo state and steps before trying again." Check the steps and try again.

After a successful run:

1. Under **What should happen next?**, describe the next part.
2. Click **Draft next steps**.
3. Click **Use these steps** when the draft looks right.

<video src="/assets/docs/video/walkthrough-steps.mp4" poster="/assets/docs/video/walkthrough-steps.jpg" autoplay muted loop playsinline aria-label="Steps stage of a saved walkthrough: Edit clicked on step 2 and its Name on the page field retyped, leaving the Edit panel open above Run to here & inspect."></video>

## Record

Click **Start recording**. You can also click **Save draft** to come back later. After you save, **Save as a copy** appears. Saved drafts are listed on the right under **Saved walkthroughs**. Click **Delete saved draft** to remove one.

The **Recording** stage shows a progress bar and **Cancel recording**. Clara records in the background, so you can leave the page and come back later.

When it is done, a player appears with the length and the number of recorded moments. Click **Use in a new video** to open the **Create video** dialog with this recording attached. If Clara could not find a step's button, or the step led away to another site, it lists that step as skipped, for example "Step 2 was skipped: it led away to another site." Click **Reuse steps as a draft** to fix the steps and record again.

<video src="/assets/docs/video/walkthrough-recording.mp4" poster="/assets/docs/video/walkthrough-recording.jpg" autoplay muted loop playsinline aria-label="Recording stage: the recording runs, then the player shows the length and recorded moments, and Use in a new video opens the Video dialog saying Your recording is attached."></video>

## Saved sites and recent recordings

The right column also lists:

- **Saved sites**, with **Edit** and **Delete**. Each shows "Login saved", "No login" or "Login needs to be entered again".
- **Recent recordings**. Click one to open it.

Click **New recording** at the top to start over.

> **Note:** You need the Editor role or higher. Only an organization admin or the person who saved a site's login can change it. Others see "Its login was saved by a teammate. An admin can change it." Recordings are private to your organization and kept for 30 days.

## FAQ

**Can Clara record a page behind a login?** Yes. Tick **This site needs a login** and enter the sign-in details. Use a demo account.

**Is my password safe?** Clara saves it encrypted and never shows it again. Teammates can use the saved site without seeing the password.

**What if a button name is not found?** The step shows "Not found on the page. Pick a label from the list in the name field." Fix the name, or use **Run to here & inspect** to see the names on the page. If it is still missing at recording time, Clara skips the step and tells you.

**Can I reuse a recording in several videos?** Yes. Open the recording and click **Use in a new video** each time you need it, until it expires after 30 days.

## Next steps
- [Make a video](/docs/video/make-a-video)
- [Plan, storyboard and changes](/docs/video/plan-and-revise)
- [Media library: videos and music](/docs/video/media-library)
