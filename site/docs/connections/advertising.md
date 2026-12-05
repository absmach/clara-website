---
title: Advertising accounts
description: Connect Meta Ads, LinkedIn Ads, TikTok Ads, X Ads or Google Ads so Clara can prepare campaigns for your approval.
order: 8
---
# Advertising accounts

Connect an advertising account so Clara can prepare campaigns in it. Connecting never spends anything: Clara prepares every campaign paused, and an organization admin approves the spend separately in **Advertising**. See [Advertising](/docs/publish/advertising) for that part.

**Where to find it:** sidebar → **Organization connections**, then **Meta Ads**, **LinkedIn Ads**, **TikTok Ads**, **X Ads** or **Google Ads**

Only organization admins can connect an advertising account.

## Meta Ads, LinkedIn Ads and TikTok Ads

These three connect with an access token that you create on the platform. Clara can't create or renew it for you.

1. On the platform, create an access token for your organization's own app that is allowed to manage and report on ads, and copy it. Each platform has its own review steps for this; Clara can't skip them.
2. In Clara, open the card and click **Connect**.
3. Enter the **Advertising account ID** and paste the **Authorized access token**, then click **Connect account**.

Clara checks that the token can reach that exact account and records the account's currency and time zone. The account ID is the number of the ad account, or the advertiser ID on TikTok, not your user ID.

> **Note:** These tokens don't renew themselves. When one expires or is revoked, the card shows **Needs attention**. Click **Reconnect** and paste a fresh token. Pasting a new token never moves Clara to a different account.

## X Ads

X Ads connects by signing in, with an app your organization registers with X. The app needs access to X's advertising API.

1. Open the **X Ads** card and click **Connect**.
2. Click **Continue to X Ads** and sign in as an X user who has access to the advertising account.

If the dialog says "Connection setup is required", the person who runs your Clara has to add the app first, or you can enter your own app's **Client ID** and **Secret** under advanced setup.

X Ads is separate from the X account you publish posts with, see [Social publishing accounts](/docs/connections/social).

## Google Ads

Google Ads joins your Google connection. Tick **Google Ads** when you connect Google, then choose the Ads account on its card. See [Google Ads](/docs/connections/google#google-ads).

## Several accounts

You can connect more than one account of the same platform. Open the connector's page and click **Add account**. When you ask Clara for a campaign, say which account it is for. The proposal shows it as **Destination account**, and the spend you approve is for that account only. To use a different account later, ask for a new proposal.

## FAQ

**Does connecting an ad account let Clara spend money?** No. Clara can only prepare campaigns that start paused or disabled. Spending needs an organization admin's approval in **Advertising**, and then someone has to enable it.

**Why can't Clara read my results after I reconnected?** If the new token can't read reports, results show as unavailable, not zero. Give the token reporting access as well and reconnect.

## Next steps
- [Advertising](/docs/publish/advertising)
- [Connections overview](/docs/connections/overview)
- [Google](/docs/connections/google)
