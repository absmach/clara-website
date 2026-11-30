---
title: Review a TikTok video
description: Check a video, set the privacy and disclosure choices TikTok requires, and send it to your TikTok account.
order: 6
---
# Review a TikTok video

TikTok asks you to make the final choices yourself before a video is posted. Clara shows a review page with a preview, your caption and each choice TikTok needs. Nothing is sent until you agree on that page.

**Where to find it:** the page **Review your TikTok video**, at `/<your organization>/tiktok`, or the link Clara gives you when you ask for a TikTok draft. <!-- VERIFY: the app has this page at /:org/tiktok but no sidebar item or Connectors button links to it on main. The issue said Settings > Connections > TikTok > Review TikTok videos; no such button exists in the code. Confirm how users should reach it. -->

You need a connected TikTok account and a video that you approved in Clara. To connect the account, see **Connectors**.

> **Note:** TikTok limits who can use Clara's connection until TikTok has audited the app. Until then, direct posts stay private.

## Create a draft

1. Open the page. Its subtitle says "Choose the account, preview your video and make the final publishing choices."
2. Under **New video draft**, choose the **Publishing account**.
3. Choose the **Approved video**. If the list is empty, the page says "No approved videos yet. Approve a video in Clara first, then come back."
4. Type the **Caption**. The limit is 2,200 characters. **Product slug (optional)** links the draft to a product.
5. Click **Preview draft**.

Creating a draft does not send anything to TikTok.

<!-- CLIP: publish/tiktok-draft — Review your TikTok video: choose account and approved video, type a caption, click Preview draft; the review panel opens -->

## Make the final choices

The review panel on the right shows the creator's name and username, the current video limit, a preview of the video and its checked length. Then:

1. Change the caption in **Edit caption** if you like.
2. Under **Who can view this video?**, choose a setting. The choices come from your TikTok account.
3. Under **Allow people to**, tick **Comment**, **Duet** and **Stitch**. An option is greyed out when the creator's TikTok settings block it.
4. If the video promotes a business, tick **Disclose commercial content**. Then tick **Your brand**, **Branded content** or both. Clara shows the TikTok label: **Promotional content** or **Paid partnership**. Branded content cannot be private.
5. If AI made or changed the video, tick **This video contains AI-generated content**.
6. Read the note about TikTok's Music Usage Confirmation. With **Branded content**, it also names the Branded Content Policy.
7. Tick "I reviewed this video and agree to send it to this TikTok account."
8. Click **Publish to TikTok**.

The button stays off until you have chosen a privacy setting, ticked the consent box and, for commercial content, chosen **Your brand** or **Branded content**.

<!-- CLIP: publish/tiktok-publish — TikTok review panel: choose Who can view this video, tick the consent box, click Publish to TikTok; the state changes to queued -->

## Follow the result

The panel shows a state:

- **queued**: Clara checks access again before it sends. Click **Cancel queued intent** to stop it.
- **processing**: TikTok accepted it and is working on it. This can take several minutes. Clara checks every few seconds.
- **published**: TikTok confirmed the post.
- **uncertain**: TikTok may have received it. Clara will not send it again. Click **Refresh status**. If that does not settle it, check the account in TikTok before you start another draft.
- **failed** or **cancelled**: it stopped and will not retry. Create a new draft if you want to try again.

Click **Refresh status** at any time to ask TikTok. **Recent drafts** lists earlier drafts. Click one to open it. **Manage accounts** opens the TikTok connection.

## Send a video to your TikTok inbox from Calendar

This is a different path. A TikTok item in Calendar sends the approved video to the account's TikTok inbox as a draft. Open TikTok to add the caption and post it. For this, an administrator turns on **Upload to TikTok drafts** in **Connectors**, under TikTok. See [Publishing channels and failures](/docs/publish/channels).

## FAQ

**Why can't I make it public?** Until TikTok audits the app, it keeps direct posts private. This is TikTok's rule, not Clara's.

**What does "uncertain" mean?** TikTok may have received the video but did not confirm it. Clara never sends it twice. Use **Refresh status**, then check TikTok.

**Can I edit after publishing?** No. Change the caption and settings before you click **Publish to TikTok**. After that, use TikTok.

**Why is Publish to TikTok greyed out?** You still need to choose who can view the video, tick the consent box, or choose **Your brand** or **Branded content**.

**Why are Duet or Stitch greyed out?** The creator's own TikTok settings turn them off.

## Next steps
- [Publishing channels and failures](/docs/publish/channels)
- [Review and approvals](/docs/publish/review-and-approvals)
