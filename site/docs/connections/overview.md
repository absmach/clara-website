---
title: Connections overview
description: Connect the accounts and tools Clara works with, see which ones need attention and control who can use them.
order: 1
---
# Connections overview

Clara does the marketing work through the accounts and tools you connect: your social channels, Google, your website, your team chat and your email platform. Connecting a tool gives Clara access to it. It never publishes or spends anything by itself. Posting still goes through approval and your autonomy settings. In Clara this page is called **Connectors**.

**Where to find it:** sidebar → **Connectors**

The page is titled **Connectors**, with the line "Connect the tools Clara works with." Each tool is a card with its logo and name. A connected tool shows a green **Connected** label. A tool that has a problem shows **Needs attention**. A tool that isn't connected has no label.

## Find a tool

1. Type in **Find a connector…** to search by name or description.
2. Use the tabs under the search box: **All connectors**, **Connected** (with a count), **Publishing**, **Ads & analytics**, **Content** and **Team & tools**.
3. Click a card to open the tool's own page.

On **All connectors** the cards are grouped under the same headings. Connected tools come first in each group. A **Google** card sits at the top. It connects several Google services with one sign-in (see [Google](/docs/connections/google)).

<video src="/assets/docs/connections/overview-search-and-tabs.mp4" poster="/assets/docs/connections/overview-search-and-tabs.jpg" autoplay muted loop playsinline aria-label="On the Connectors page, linkedin is typed into Find a connector, which narrows the cards to LinkedIn and LinkedIn Ads. The search is cleared, then the Connected tab shows Nothing is connected yet and the Publishing tab shows the publishing connectors."></video>

If nothing matches your search, you see "No connectors match". Click **Clear search**.

## Who can connect

By default everyone in your organization can see the Connectors page and what is connected. An admin can limit a connector to chosen people (see below), and people who aren't chosen then don't see its card. Only organization admins can connect, reconnect, disconnect or verify a tool. For everyone else those buttons are greyed out, and hovering says "Only organization admins can do this." A person with the **Manager** role on a connector can also change its tools and access.

Publishing accounts for LinkedIn and X work a little differently. Admins connect the company accounts, and Editors and Admins can connect their own profile. See [Social publishing accounts](/docs/connections/social).

> **Note:** Connecting never publishes anything. Posts and emails still go through approval and the settings in [Choose your level of autonomy](/docs/automate/autonomy). A newsletter is handed over by a person clicking a button on the issue; see [Email platforms](/docs/connections/email-platforms). The advertising tools (Google Ads, Meta Ads, LinkedIn Ads, TikTok Ads and X Ads) can only prepare campaigns that start paused or disabled. Spending needs a separate approval in **Advertising**.

## Connect a tool

1. Open the tool's card.
2. Click **Connect** at the top right. Most tools take you straight to the tool's own sign-in page, where you approve Clara. Tools that need details from you (a token, a site address) or an application set up first open a dialog titled "Connect" followed by the tool's name.
3. Follow the steps for that tool on its page in this section.

When the connection is saved, the status next to the tool's name changes to **Connected**.

## The tool's page

A tool's page shows its name and a status: **Connected**, **Needs attention** or **Not connected**. It then shows:

- **Details**: **Authentication** (how it is connected), **Provider** and **Enabled tools** (for example "4 of 6"). When Clara has used the connection, a line says "Last worked" with the time. If the last attempt failed, you also see "Last failed" with the reason.
- **Tools**: the actions Clara may use through this connection. Each has a button that reads **Enabled** or **Disabled**. Click it to switch, then click **Save tools**. A search box appears when there are more than 10.
- **Who can use this connector?**: admins always keep access. Under **Who can use this connector by default?** choose **All members** or **Only people granted below**. To give one person access, choose a **Person** and a **Role** (**Viewer** or **Manager**), then click **Grant access**. **Revoke** removes it. **Manager** lets that person change the connector's tools and access. **Viewer** lets them see and use it.
- **More options**: **Connection settings** (for some tools), **Verify connection**, **Disconnect**, and jumps to **Accounts** and **Tools and access**.

<video src="/assets/docs/connections/tool-page-tools-and-access.mp4" poster="/assets/docs/connections/tool-page-tools-and-access.jpg" autoplay muted loop playsinline aria-label="On a custom connector's page, the first tool in the Tools list is switched from Enabled to Disabled and Save tools is clicked. The page then scrolls to Who can use this connector? and Who can use this connector by default? is changed from All members to Only people granted below."></video>

## Check a connection

Click **More options**, then **Verify connection**. Clara checks right now that the tool still accepts the connection, and shows the result at the top of the page.

LinkedIn and X don't have **Verify connection** or a page-level **Disconnect**. Each of their accounts shows its last successful request under **Account activity & recovery**, and has its own **Disconnect**.

## Disconnect a tool

1. Click **More options**, then **Disconnect**.
2. Read the warning: "Downstream features that rely on this connector will stop working until it is reconnected."
3. Click **Disconnect**, or **Cancel** to keep it.

You can connect the tool again at any time.

<!-- CLIP: connections/disconnect-dialog — Open More options, click Disconnect, show the confirmation, then click Cancel -->

## Fix a connection that needs attention

A tool shows **Needs attention** when the tool turned down Clara's access, for example because a password changed or the access expired. Its page says "*Tool* needs to be reconnected before Clara can use it." (with the tool's name) and gives the reason.

1. Open the tool's page.
2. Click **Reconnect** at the top right and sign in again, or paste a fresh token.
3. Click **More options**, then **Verify connection**.

If it still fails, the page shows the reason from the tool. Fix that first, for example by creating a new token in the tool.

## Add your own tool

For developers: you can connect a tool Clara doesn't list. On **All connectors** and **Team & tools**, an admin can click **Add custom OpenAPI or MCP connection**.

1. Choose **OpenAPI spec** or **MCP server**.
2. For an OpenAPI spec, enter a **Name**, a **Description** and a **Base URL**. Then upload a JSON or YAML file, link to one with **Or import spec by URL**, or paste it into **Or paste OpenAPI spec**. Click **Create connector**.
3. For an MCP server, enter a **Name**, a **Description** and the **MCP server URL**. Choose **Authentication**: **None**, **API key** or **Bearer token**, and add the key or token if needed. Click **Discover tools**.

Clara reads the tools from the spec or the server. You then choose which of them Clara may use, as described above.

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
| Meta Ads | Prepares paused campaigns for approval | Paste a token |
| LinkedIn Ads | Prepares paused campaigns for approval | Paste a token |
| TikTok Ads | Prepares disabled campaigns for approval | Paste a token |
| X Ads | Prepares paused campaigns for approval | Sign in with X Ads |
| Google Search Console | Reads search performance | Through Google |
| Google Analytics 4 | Reads visits and signup events | Through Google |
| Stripe business reporting | Reads payments | Paste a restricted key |
| Google Drive | Reads files you select as knowledge, saves output after approval | Through Google |
| Notion | Reads shared pages as knowledge, sends articles to a database | Sign in with Notion |
| WordPress (hosted) | Reads and creates posts on a WordPress.com site | Sign in with WordPress.com |
| WordPress (self-hosted) | Reads and creates posts on your own WordPress site | Site address and application password |
| Strapi (CMS) | Reads and publishes CMS content | Paste an API token |
| Google Calendar | Shows key dates, adds reminders after approval | Through Google |
| Slack | Answers in channels you pick, posts from workflows | Sign in with Slack |
| Discord | Answers in channels you pick, posts from workflows | Paste a bot token |
| Telegram | Answers in groups you add, posts from workflows | Paste a bot token |
| Microsoft Teams | Answers when mentioned, posts from workflows | Paste app details |
| GitHub | Reads repositories as knowledge, opens draft pull requests for approved website fixes | Sign in with GitHub, or your own GitHub App |
| Jira | Reads product context, creates issues | Sign in with Jira |

## FAQ

**Why are the Connect buttons greyed out for me?** Only organization admins can connect, reconnect or disconnect a tool. Ask an admin, or ask to be made one.

**What does Verify connection do?** It checks right now that the tool still accepts Clara's access, and shows the result. Use it after you reconnect.

**Does connecting an account let Clara post right away?** No. Connecting only gives Clara access. Posts still need approval unless you chose a level of autonomy that allows otherwise.

**Can I stop members from using one connection?** Yes. On the tool's page, under **Who can use this connector?**, choose **Only people granted below** and grant access to the people who need it. Admins always keep access.

**Why does a tool say "Setup required" or ask me to contact my Clara operator?** Some tools need an application that whoever runs your Clara has to set up first. Until then, use the advanced option in the dialog if it offers one, or ask them.

## Next steps
- [Social publishing accounts](/docs/connections/social)
- [Google](/docs/connections/google)
- [Slack and chat apps](/docs/connections/chat-apps)
- [Choose your level of autonomy](/docs/automate/autonomy)
