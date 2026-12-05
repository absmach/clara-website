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

| Where | What approving does |
| --- | --- |
| **Home** → **Needs your attention** | Answers the review step of the workflow that made the draft, and the workflow carries on. **Reject** leaves that draft out. **Review claims** replaces **Approve** when the text has claims Clara could not confirm. |
| **Home** → **Needs your attention** (media pitch) | **Review the pitch** takes you to the Media page, where you **Approve and send** or **Send back**. |
| **Workflows** → a workflow's **Draft reviews** | **Approve draft** lets the run continue with that draft. See "Ask for changes" below. |
| A draft in **My work** | **Approve** (or **Acknowledge and approve** when claims need a look) is for drafts Calendar cannot publish, such as an article. It only records that your team approved it. Sending an article to a connected site or to Notion needs this first. |
| **Calendar** | **Approve & schedule** lets Clara post at the scheduled time (**Approve** for planned work from an agent). **Approve & publish now**, in the **Publish now** panel, posts straight away. |
| **Slack**, **Teams** or **Discord** | **Approve** on a review request in your team's approvals channel does the same as approving the workflow draft or Calendar post in Clara. See [Decide from chat](#decide-from-chat). |
| **Video studio** | **Approve** (**Approve & download** in the chat result) lets you download the video or attach it to a post. |
| **Carousel** editor | **Approve current revision** marks the slides ready. You then schedule the carousel in Calendar or download it. |
| **Comments** | **Approve and post** posts the reply to LinkedIn or X. |
| **Advertising** | **Approve spend**, then **Enable approved spend**. Approving spend does not turn the campaign on. See [Advertising](/docs/publish/advertising). |
| **Website fixes** | **Create draft PR** approves one exact change and opens a draft pull request. |

## Approve a draft from Home

**Approve** on a card in **Needs your attention** lets the workflow carry on. **Open the draft** shows the whole text first.

<video src="/assets/docs/publish/home-approve.mp4" poster="/assets/docs/publish/home-approve.jpg" autoplay muted loop playsinline aria-label="Home, Needs your attention with two draft cards: clicking Approve on the first and then on the second; the list ends on You're up to date. Nothing needs your attention."></video>

If a card shows **Review claims** instead of **Approve**, open it, check the claims Clara could not confirm and acknowledge them. See [Check the claims](#check-the-claims).

## Reject a draft

**Reject** on the card leaves that draft out and the run goes on without it. To stop the whole run instead, open the workflow and choose **Reject and stop the run**.

## Ask for changes

There is no single "Request changes" button. Use the one that fits where you are:

- **Workflow draft review.** Open the workflow's **Activity** tab, type what to change in **Feedback** and click **Revise with feedback**. Clara revises the draft and the review opens again when it is ready.
- **Media pitch.** Click **Send back**.
- **Any other draft.** Tell Clara what to change in the draft's chat, or edit the draft yourself. Editing reopens its approval.

<video src="/assets/docs/publish/workflow-revise.mp4" poster="/assets/docs/publish/workflow-revise.jpg" autoplay muted loop playsinline aria-label="A workflow page: opening the Activity tab, typing Make the opening shorter. in Feedback under Draft reviews and clicking Revise with feedback; the draft's row then says Clara is revising this draft using your feedback"></video>

## Approve and schedule a post in Calendar

Click the **need approval** chip to list only items waiting for approval. Click **Approve** on a row, or open the item and click **Approve & schedule**. For the full flow, see [Schedule, move and publish a post](/docs/publish/schedule-a-post).

<video src="/assets/docs/publish/calendar-approve.mp4" poster="/assets/docs/publish/calendar-approve.jpg" autoplay muted loop playsinline aria-label="Calendar week view: opening a Needs approval card for Tuesday and clicking Approve & schedule; the panel shows Scheduled and Ready for its scheduled time, and the card turns Scheduled"></video>

## Decide from chat

If an admin picked an approvals channel in Slack, Teams or Discord, drafts waiting at a workflow's review step and Calendar posts waiting for approval are also posted there with **Approve** and **Reject**. The buttons follow the same rules as in Clara: the same people can decide, the approval is for the version the message shows, and approving a Calendar post schedules it for its time. A decision in either place updates both. To ask for changes or acknowledge claims, open the draft in Clara. Setup and limits are in [Approve from chat](/docs/connections/chat-apps#approve-from-chat).

## Check the claims

Clara checks the factual claims in a draft against your knowledge. Claims it cannot confirm are marked **Unconfirmed** or **Not supported**. Posting is held until you open the draft, check each claim yourself and click **Acknowledge** (**Acknowledge and approve** in Calendar). You can add a note.

## Who can approve

- **Organization admins** can approve posts to company accounts, videos, carousels and spend.
- **Editors** write and schedule drafts, and can approve a draft in **My work** (this only records the approval). They can also approve posts to their own personal accounts.
- Anything else is greyed out with "Only organization admins can do this." In Calendar, Editors do not see approve buttons for company accounts.
- **Viewers** can read only.
- A post to a personal account can only be approved by the person who connected it, or someone they delegated approval to, and only if they turned publishing on for it. Admins cannot approve it for them.
- A workflow's **Draft reviews** are open to people who can manage that workflow.

> **Note:** Administrators can let agents act without asking. Under **Settings** → **Autonomy**, items an agent approved on its own say "Automation authorized for …" instead of "Approved by …". Items that still need a person show **Needs approval**. See [Choose your level of autonomy](/docs/automate/autonomy).

## FAQ

**Why did my approval disappear?** The text, the files or the account changed after you approved. Clara asks again so that what goes out is exactly what you saw. Moving a post to another day or time does not remove its approval.

**Can Clara post without asking?** Only if an administrator allows it under **Settings** → **Autonomy**. Even then you can keep **Needs approval** on any action, channel or product.

**Why wasn't my post sent to the approvals channel?** Posts to personal accounts and posts from a private chat are approved in Clara only. Posts that autonomy approves don't wait for anyone.

**Why is Approve greyed out or missing?** You may not be an organization admin, or the post is to someone else's personal account. Or the post has a problem to fix first, such as no account chosen. The panel lists the problem and its fix.

## Next steps
- [Calendar](/docs/publish/calendar)
- [Schedule, move and publish a post](/docs/publish/schedule-a-post)
- [Choose your level of autonomy](/docs/automate/autonomy)
- [Notifications](/docs/chat/notifications)
- [Slack and chat apps](/docs/connections/chat-apps)
