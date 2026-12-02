---
title: Record a walkthrough
description: Show your real product on screen. Clara records the steps you check and keeps the recording for your videos.
order: 4
---
# Record a walkthrough

A walkthrough is a screen recording of your product that Clara makes for you. You say which page to start on and what to show. Clara drafts the steps, you check them, and Clara records. You can use the recording in a video.

**Where to find it:** sidebar → **Plays** → **Video** → **Record a walkthrough**, or the same button inside the **Create video** dialog.

> **Note:** Use a demo account or demo data, never real customer data. Clara clicks and types on the real site while it records, and those actions can change data.

## Describe your walkthrough

1. In **Starting page**, enter the address of the page to start on, or click a saved site.
2. In **What should we show?**, describe the flow in at least 10 characters. For example: "Show how to create a report. Click New report, fill Report name with Monthly overview, then pause on the preview."
3. Optional: tick **Inspect the starting page before drafting**. Clara reads the names of the page's buttons and fields so the steps use real labels. It doesn't click or type while inspecting.
4. **Draft steps** lets Clara propose the steps; **Write the steps myself** skips that.

<video src="/assets/docs/video/walkthrough-brief.mp4" poster="/assets/docs/video/walkthrough-brief.jpg" autoplay muted loop playsinline aria-label="Record a walkthrough, Brief stage: the starting page and what to show typed, Draft steps clicked, and the Steps stage opens with Review recording steps."></video>

## A site behind a login

Tick **This site needs a login** and enter the login page, username or email, and password. Clara signs in first, in a step that is never recorded. The password is saved encrypted and never shown again, and teammates can use the saved site without seeing it. For an unusual sign-in form, open "The form is unusual? Name its fields" and name the fields and button.

## Review the steps

Each step is a sentence such as "Click the Month button". Reorder, edit or remove steps, or click **Add step**. When you edit a step you set:

- **Action**: what Clara does (pause, click, fill a field, press a key, wait for something, scroll to something).
- **Find a** and **Name on the page**: what to act on and its label exactly as the page shows it. If the name is close to one Clara found, you see "Did you mean ...?".
- **Demo value**: the text to type, for a fill step.
- **What this shows (optional)**: a note Clara uses when it writes the video.

### Check a step on the real page

Click **Run to here & inspect** on a step. Clara runs steps 1 to that step on the site and lists what it finds under **Labels found after step N**. Use it to get label names right. On a public page, a step that clicks a link to another site can't be run, and you see "Inspection stopped. Some selected actions may have run. Check the demo state and steps before trying again."

After a successful run, describe the next part under **What should happen next?**, click **Draft next steps**, then **Use these steps**.

<video src="/assets/docs/video/walkthrough-steps.mp4" poster="/assets/docs/video/walkthrough-steps.jpg" autoplay muted loop playsinline aria-label="Steps stage of a saved walkthrough: Edit clicked on step 2 and its Name on the page field retyped, leaving the Edit panel open above Run to here & inspect."></video>

## Record

Click **Start recording**. Use **Save draft** to come back later; saved drafts are under **Saved walkthroughs**. Clara records in the background, so you can leave the page. Click **Cancel recording** to stop it.

When it is done, click **Use in a new video** to open **Create video** with the recording attached. If Clara couldn't find a step's button, or a step led away to another site, it lists that step as skipped. Click **Reuse steps as a draft** to fix the steps and record again.

<video src="/assets/docs/video/walkthrough-recording.mp4" poster="/assets/docs/video/walkthrough-recording.jpg" autoplay muted loop playsinline aria-label="Recording stage: the recording runs, then the player shows the length and recorded moments, and Use in a new video opens the Video dialog saying Your recording is attached."></video>

## Saved sites and recent recordings

The right column lists **Saved sites** (each shows "Login saved", "No login" or "Login needs to be entered again"; the last means re-enter the password) and **Recent recordings**. Only an organization admin or the person who saved a site's login can change it.

> **Note:** You need the Editor role or higher. Recordings are private to your organization and removed after 30 days.

## FAQ

**What if a button name is not found?** The step shows "Not found on the page. Pick a label from the list in the name field." Fix the name, or use **Run to here & inspect** to see the names on the page. If it is still missing at recording time, Clara skips the step and tells you.

**Can I reuse a recording in several videos?** Yes. Click **Use in a new video** each time.

## Next steps
- [Make a video](/docs/video/make-a-video)
- [Plan, storyboard and changes](/docs/video/plan-and-revise)
- [Media library: videos and music](/docs/video/media-library)
