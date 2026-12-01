---
title: Review and approvals
description: Nothing goes out until a person approves it. See where approvals appear and what each one does.
order: 1
popular: 7
task: Review and approve work
---
# Review and approvals

Clara's agents and workflows prepare the work. Nothing is published, sent or spent until a person approves it. This page shows where approvals appear, who can give them and what each one starts.

**Where to find it:** **Home** → **Needs your attention**, and the pages in the table below

## What an approval covers

An approval is tied to the exact text, files and account you saw. If the text or the account changes afterwards, Clara asks for approval again. Moving a post to another time keeps its approval.

Approving does not always publish. Each place below says what it triggers.

## Where approvals appear

| Where | What you see | What approving does |
| --- | --- | --- |
| **Home** → **Needs your attention** | A draft waiting for review, with **Open the draft**, **Approve** and **Reject**. When the text makes claims Clara could not confirm, **Review claims** takes the place of **Approve**. | Answers the review step of the workflow that made the draft. The workflow then carries on. **Reject** leaves that draft out. |
| **Home** → **Needs your attention** (media pitch) | A card marked "A pitch waiting for approval", with **Review the pitch**. | You decide it on the Media page: **Approve and send** or **Send back**. |
| **Workflows** → a workflow's **Draft reviews** | **Approve draft**, **Revise with feedback**, **Reject draft**, **Reject and stop the run**. | **Approve draft** lets the run continue with that draft. See "Ask for changes" below. |
| A draft in **My work** | **Approve**, or **Acknowledge and approve** when claims need a look. Shown for drafts that Calendar cannot publish, such as an article. | Records that your team approved the draft. It does not publish or schedule anything. Sending an article to a connected site or to Notion needs this approval first. |
| **Calendar** | An item marked **Needs approval**, with **Approve & schedule**. For planned work from an agent the button is **Approve**. | **Approve & schedule** lets Clara post at the scheduled time. **Approve & publish now**, in the **Publish now** panel, posts straight away. |
| **Video studio** | **Approve** on a video (**Approve & download** in the chat result). | Lets you download the video or attach it to a post. |
| **Carousel** editor | **Approve current revision**. | Marks the slides ready to share. You then schedule the carousel in Calendar or download it. |
| **Comments** | **Approve and post** on a reply. | Posts the reply to LinkedIn or X. |
| **Advertising** | **Approve spend**, then **Enable approved spend**. | Approving spend does not turn the campaign on. See [Advertising](/docs/publish/advertising). |
| **Website fixes** | **Create draft PR**. | Approves one exact change and opens a draft pull request. |

## Approve a draft from Home

1. Open **Home**.
2. In **Needs your attention**, read the card. Click **Open the draft** to see the whole text.
3. Click **Approve**. Clara answers "Approved." and the card leaves the list.

<video src="/assets/docs/publish/home-approve.mp4" poster="/assets/docs/publish/home-approve.jpg" autoplay muted loop playsinline aria-label="Home, Needs your attention with two draft cards: clicking Approve on the first and then on the second; the list ends on You're up to date. Nothing needs your attention."></video>

**You should see:** the list says "You're up to date. Nothing needs your attention." once every card is handled.

If a card shows **Review claims** instead of **Approve**, click it. The draft opens with the claims Clara could not confirm from your knowledge. Check them, then acknowledge them. See [Check the claims](#check-the-claims).

## Reject a draft

1. On the card in **Needs your attention**, click **Reject**.
2. Clara answers "Rejected." and the card leaves the list. That draft is left out and the run goes on without it.

To stop the whole run instead, open the workflow and choose **Reject and stop the run**. Clara asks "Reject this draft and stop the run?" and the run ends.

## Ask for changes

There is no single "Request changes" button. Use the one that fits where you are:

- **Workflow draft review.** Open the workflow's **Activity** tab, type what to change in **Feedback** ("What should Clara change?") and click **Revise with feedback**. Clara revises the draft and the review opens again when it is ready.
- **Media pitch.** Click **Send back**.
- **Any other draft.** Tell Clara what to change in the draft's chat, or edit the draft yourself. Editing reopens its approval.

<video src="/assets/docs/publish/workflow-revise.mp4" poster="/assets/docs/publish/workflow-revise.jpg" autoplay muted loop playsinline aria-label="A workflow page: opening the Activity tab, typing Make the opening shorter. in Feedback under Draft reviews and clicking Revise with feedback; the draft's row then says Clara is revising this draft using your feedback"></video>

## Approve and schedule a post in Calendar

1. Open **Calendar** and click the **need approval** chip at the top. Calendar switches to **Agenda** and lists only items waiting for approval.
2. Click **Approve** on a row, or open the item and click **Approve & schedule**.
3. The item shows **Scheduled** and "Ready for its scheduled time".

<video src="/assets/docs/publish/calendar-approve.mp4" poster="/assets/docs/publish/calendar-approve.jpg" autoplay muted loop playsinline aria-label="Calendar week view: opening a Needs approval card for Tuesday and clicking Approve & schedule; the panel shows Scheduled and Ready for its scheduled time, and the card turns Scheduled"></video>

For the full flow, see [Schedule, move and publish a post](/docs/publish/schedule-a-post).

## Check the claims

Clara checks the factual claims in a draft against your knowledge. When it cannot confirm some of them, the draft shows "One claim to review" or a count such as "2 claims to review", each marked **Unconfirmed** or **Not supported**.

1. Open the draft.
2. Read each claim and check it yourself.
3. Add a note if you like and click **Acknowledge**. Or click **Acknowledge and approve** in Calendar.

Posting is held until the claims are acknowledged.

## Who can approve

- **Organization admins** can approve posts to company accounts, videos, carousels and spend.
- **Editors** write and schedule drafts, and can approve a draft in **My work** (this only records the approval). They can also approve posts to their own personal accounts.
- For anything else, the button is greyed out with "Only organization admins can do this." In Calendar, Editors do not see approve buttons for company accounts.
- **Viewers** can read only.
- A post to a personal account can only be approved by the person who connected it, or someone they delegated approval to, and only if they turned publishing on for it. Admins cannot approve it for them.
- A workflow's **Draft reviews** are open to people who can manage that workflow.

> **Note:** Administrators can let agents act without asking. Under **Settings** → **Autonomy**, items an agent approved on its own say "Automation authorized for …" instead of "Approved by …". Items that still need a person show **Needs approval**. See [Choose your level of autonomy](/docs/automate/autonomy).

## FAQ

**Who can approve?** Organization admins approve posts to company accounts, videos, carousels and spend. Editors can approve drafts in **My work** and posts to their own personal accounts.

**Why did my approval disappear?** The text, the files or the account changed after you approved. Clara asks again so that what goes out is exactly what you saw. Moving a post to another day or time does not remove its approval.

**Does approving publish the post?** It depends where you approve. **Approve & schedule** lets Clara post at the scheduled time. **Approve & publish now** posts straight away. **Approve** on a draft in **My work** only records the approval.

**Can Clara post without asking?** Only if an administrator allows it under **Settings** → **Autonomy**. Even then you can keep **Needs approval** on any action, channel or product.

**Why is Approve greyed out or missing?** You may not be an organization admin. Or the post is to someone else's personal account. Or the post has a problem to fix first, such as no account chosen. The problem and its fix are listed in the panel.

## Next steps
- [Calendar](/docs/publish/calendar)
- [Schedule, move and publish a post](/docs/publish/schedule-a-post)
- [Choose your level of autonomy](/docs/automate/autonomy)
- [Notifications](/docs/chat/notifications)
