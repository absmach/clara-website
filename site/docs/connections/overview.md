---
title: Connections overview
description: Connect the accounts and tools Clara works with, see which ones need attention and control who can use them.
order: 1
---
# Connections overview

Clara does the marketing work through the accounts and tools you connect: social channels, Google, your website, team chat and your email platform. Connecting gives Clara access. It never publishes or spends anything by itself. In the sidebar it is **Organization connections** and the page itself is called **Connectors**. Your own personal profiles are on **My connections**; see [Social publishing accounts](/docs/connections/social).

**Where to find it:** sidebar → **Organization connections**

**Needs attention** on a card means the tool turned down Clara's access (see below). A **Google** card at the top connects several Google services with one sign-in (see [Google](/docs/connections/google)).

<video src="/assets/docs/connections/overview-search-and-tabs.mp4" poster="/assets/docs/connections/overview-search-and-tabs.jpg" autoplay muted loop playsinline aria-label="On the Connectors page, linkedin is typed into Find a connector, which narrows the cards to LinkedIn and LinkedIn Ads. The search is cleared, then the Connected tab shows Nothing is connected yet and the Publishing tab shows the publishing connectors."></video>

## Who can connect

Everyone in your organization can see the Connectors page, unless an admin limits a connector to chosen people. Only organization admins can connect, reconnect, disconnect or verify a tool. A person with the **Manager** role on a connector can also change its tools and access.

LinkedIn and X work differently: admins connect company accounts, and Editors and Admins can connect their own profile. See [Social publishing accounts](/docs/connections/social).

> **Note:** Connecting never publishes anything. Posts and emails still go through approval and the settings in [Choose your level of autonomy](/docs/automate/autonomy). A newsletter is handed over by a person clicking a button on the issue; see [Email platforms](/docs/connections/email-platforms). The advertising tools (Google Ads, Meta Ads, LinkedIn Ads, TikTok Ads and X Ads) can only prepare campaigns that start paused or disabled. Spending needs a separate approval in **Advertising**.

## Connect a tool

Open the tool's card, click **Connect** and follow the steps for that tool in this section. Most tools send you to the tool's own sign-in page. Tools that need a token, a site address or an application set up first ask for those in a dialog.

## The tool's page

- **Details** show how it is connected, how many of its tools are enabled, and when it last worked or failed, with the reason.
- **Tools** are the actions Clara may use through this connection. Switch each to **Enabled** or **Disabled**, then click **Save tools**. Turn off the ones you don't want Clara to use.
- **Who can use this connector?** Admins always keep access. Choose **All members** or **Only people granted below**, then grant a person **Viewer** (see and use) or **Manager** (also change tools and access).
- **More options** has **Verify connection**, **Disconnect** and, for some tools, **Connection settings**. A custom connector also has **Delete connector** (see [Add your own tool](#add-your-own-tool)).

<video src="/assets/docs/connections/tool-page-tools-and-access.mp4" poster="/assets/docs/connections/tool-page-tools-and-access.jpg" autoplay muted loop playsinline aria-label="On a custom connector's page, the first tool in the Tools list is switched from Enabled to Disabled and Save tools is clicked. The page then scrolls to Who can use this connector? and Who can use this connector by default? is changed from All members to Only people granted below."></video>

## Check or disconnect a connection

**Verify connection** (under **More options**) checks right now that the tool still accepts Clara's access. LinkedIn and X don't have it or a page-level **Disconnect**. Each of their accounts shows its last request under **Account activity & recovery** and has its own **Disconnect**.

**Disconnect** stops every feature that relies on the tool until you reconnect it. You can reconnect at any time.

<!-- CLIP: connections/disconnect-dialog — Open More options, click Disconnect, show the confirmation, then click Cancel -->

## Fix a connection that needs attention

A tool shows **Needs attention** when the tool turned down Clara's access, for example after a password change or when access expired. The page gives the reason.

1. Open the tool's page and click **Reconnect**. Sign in again or paste a fresh token.
2. Click **More options**, then **Verify connection**.

If it still fails, fix the reason shown first, for example by creating a new token in the tool.

## Add your own tool

For developers: on **All connectors** and **Team & tools**, an admin can click **Add custom OpenAPI or MCP connection** to connect a tool Clara doesn't list.

1. Choose **OpenAPI spec** or **MCP server**.
2. For OpenAPI, give a **Name**, **Description** and **Base URL**, then upload, link or paste the spec and click **Create connector**.
3. For MCP, give a **Name**, **Description** and the **MCP server URL**, choose the **Authentication** it needs and click **Discover tools**.

Clara reads the tools from the spec or server. You then choose which ones Clara may use, as above.

To remove a custom connector you no longer need, an admin opens it and clicks **More options**, then **Delete connector**. The confirmation lists the agents and workflows that use its tools. They aren't deleted, but their steps that use this connector fail until you choose another tool. Deleting removes the connector, its saved key and its tools for everyone, and can't be undone. To stop using a tool for a while instead, **Disconnect** it.

## What you can connect

| Tool | What Clara does with it | How you connect |
| --- | --- | --- |
| LinkedIn | Publishes approved posts to company pages and your own profile, reads stats and comments | Sign in with LinkedIn |
| X | Publishes approved posts and threads, reads metrics and mentions | Sign in with X |
| Facebook Pages | Publishes approved posts to a Page you pick, reads insights and comments | Log in with Facebook, or paste a Page token |
| Instagram professional accounts | Publishes approved posts, carousels and Reels to linked accounts | Log in with Facebook, or paste a token |
| Threads | Publishes approved posts to a Threads profile | Log in with Threads, or paste a token |
| TikTok | Prepares video drafts and reads account statistics | Sign in with TikTok |
| YouTube | Uploads approved videos, reads statistics, reads and replies to comments | Through Google |
| Pinterest | Publishes approved Pins, reads analytics | Sign in with Pinterest |
| Bluesky | Publishes approved posts and threads, reads metrics | Continue to Bluesky, or an app password |
| Mastodon | Publishes approved statuses and threads, reads metrics | Sign in on your Mastodon server |
| Gmail | Searches mail you allow, reads replies, creates drafts | Through Google |
| Mailchimp | Hands newsletters over as draft or scheduled campaigns | Sign in with Mailchimp |
| listmonk | Hands newsletters over as draft or scheduled campaigns | Paste an API token |
| Google Ads | Reads costs, prepares campaigns for approval | Through Google |
| [Meta Ads](/docs/connections/advertising) | Prepares paused campaigns for approval | Paste a token |
| [LinkedIn Ads](/docs/connections/advertising) | Prepares paused campaigns for approval | Paste a token |
| [TikTok Ads](/docs/connections/advertising) | Prepares disabled campaigns for approval | Paste a token |
| [X Ads](/docs/connections/advertising) | Prepares paused campaigns for approval | Sign in with X Ads |
| Google Search Console | Reads search performance | Through Google |
| Google Analytics 4 | Reads visits and signup events | Through Google |
| Stripe business reporting | Reads payments | Paste a restricted key |
| Google Drive | Reads files you select as knowledge, saves output after approval | Through Google |
| Notion | Reads shared pages as knowledge, sends articles to a database | Sign in with Notion |
| WordPress (hosted) | Reads and creates posts on a WordPress.com site | Sign in with WordPress.com |
| WordPress (self-hosted) | Reads and creates posts on your own WordPress site | Site address and application password |
| Strapi (CMS) | Reads and publishes CMS content | Paste an API token |
| Google Calendar | Shows key dates, adds reminders after approval | Through Google |
| Google Meet | Reads transcripts of meetings you allow, after they end, for the Briefing agent | Your own Workspace account, from the Briefing agent |
| Slack | Answers in channels you pick, posts from workflows | Sign in with Slack |
| Discord | Answers in channels you pick, posts from workflows | Paste a bot token |
| Telegram | Answers in groups you add, posts from workflows | Paste a bot token |
| Microsoft Teams | Answers when mentioned, posts from workflows | Paste app details |
| GitHub | Reads repositories as knowledge, opens draft pull requests for approved website fixes | Sign in with GitHub, or your own GitHub App |
| Jira | Reads product context, creates issues | Sign in with Jira |

## FAQ

**Why are the Connect buttons greyed out for me?** Only organization admins can connect, reconnect or disconnect a tool. Ask an admin, or ask to be made one.

**Why does a tool say "Setup required" or ask me to contact my Clara operator?** Some tools need an application that whoever runs your Clara has to set up first. Until then, use the advanced option in the dialog if it offers one, or ask them.

## Next steps
- [Social publishing accounts](/docs/connections/social)
- [What Clara can do on each network](/docs/publish/networks)
- [Advertising accounts](/docs/connections/advertising)
- [Google](/docs/connections/google)
- [Slack and chat apps](/docs/connections/chat-apps)
- [Choose your level of autonomy](/docs/automate/autonomy)
