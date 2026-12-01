---
title: Advertising
description: Review a campaign proposal, approve the spend and turn it on, always as separate steps.
order: 8
---
# Advertising

Clara drafts an advertising campaign for you. You prepare it paused, review it and approve the spend. Approving spend does not turn the campaign on. Turning it on is a separate step.

**Where to find it:** sidebar → **Advertising**

The page is always in the sidebar. It becomes useful once you connect an advertising account. The page says "Review the account, creative, audience, budget and end date before enabling spend."

## Connect an advertising account

1. Click **Connectors** at the top of the page.
2. Connect one of: Meta Ads, Google Ads, LinkedIn Ads, X Ads or TikTok Ads.

## Ask Clara for a proposal

1. Click **Draft a proposal**. It opens Home.
2. In the chat, ask Clara to draft a campaign. Say the product, the goal, the budget and when it should end.
3. Come back to **Advertising**. The proposal shows as a card with the platform, currency, name and status.

With no proposals, the page says **Start with a campaign proposal**: "Connect a supported advertising account, then ask Clara to draft a campaign. Preparation keeps campaigns paused. You approve spending separately." Click **Talk to Clara** to start.

<video src="/assets/docs/publish/ads-empty.mp4" poster="/assets/docs/publish/ads-empty.jpg" autoplay muted loop playsinline aria-label="Advertising with no proposals: clicking Draft a proposal opens Home, ready for a chat"></video>

## Review a proposal

Click a card. The review shows:

- the revision number and platform, and the **Destination account**;
- the **Budget** and the **Campaign period**. Budgets are provider settings, not guaranteed actual-spend caps;
- **Creative**, **Audience** and **Campaign settings**;
- **Provider results**, once they are collected;
- **Approval and execution history**.

**Review the prepared ad in** the platform's name opens the ad on the platform, once the campaign is prepared. **View linked marketing campaign** opens the campaign the costs belong to.

## Approve spend and enable it

These are separate steps, in this order.

1. Click **Prepare paused campaign**. Clara creates the campaign on the platform with spending off. The status shows **Prepared · spending disabled**.
2. Review the proposal.
3. In **Authorize this exact advertising spend**, tick "I authorize the displayed account, creative, audience, budget and campaign period."
4. Click **Approve spend**. The status shows **Spend approved · not enabled**. Nothing is spent yet.
5. Click **Enable approved spend** when you want the campaign to run. The status shows **Enabled**.

<!-- CLIP: publish/ads-approve — Advertising: open a prepared proposal, tick the authorization box, click Approve spend, then click Enable approved spend; the status goes to Enabled -->

> **Note:** Only an organization admin can authorize spending. Approving spend does not enable the campaign.

If you change your mind before enabling, an administrator can click **Withdraw approval**. The proposal goes back to **Prepared · spending disabled**.

If the proposal is edited after you approved it, the approval is cleared and the proposal goes back to draft. Prepare it again, review it and approve the spend again.

## Follow the results and stop a campaign

- Click **Refresh results** to collect the latest numbers. Results are also refreshed daily while the campaign is enabled or paused. The table shows impressions, clicks, cost and conversions. The cost is the platform's figure, not an invoice.
- Click **Pause campaign** to stop spending.
- When the status is **Needs reconciliation**, Clara could not confirm what the platform did. Click **Reconcile original request** so Clara reads what happened. Do not start the campaign again until it is settled.

Results that could not be collected show as unavailable, not as zero.

<!-- CLIP: publish/ads-refresh — Advertising: open an enabled proposal and click Refresh results; the Provider results table updates -->

## FAQ

**Will Clara spend money on its own?** No. Campaigns are prepared paused. An organization admin approves the spend, and then someone enables it.

**How do I stop a campaign?** Open it and click **Pause campaign**.

**What is "Needs reconciliation"?** Clara sent a request and the platform's answer was unclear. Click **Reconcile original request** to check what really happened.

**Which ad platforms are supported?** Meta Ads, Google Ads, LinkedIn Ads, X Ads and TikTok Ads. Each needs an account connected in **Connectors**.

**Who sees the costs?** Costs recorded for a linked marketing campaign are visible to people who can view that campaign.

## Next steps
- [Review and approvals](/docs/publish/review-and-approvals)
- [Choose your level of autonomy](/docs/automate/autonomy)
- [Calendar](/docs/publish/calendar)
