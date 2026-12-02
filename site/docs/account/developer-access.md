---
title: Developer access (MCP tokens)
description: Let another AI app or script, such as Claude Desktop, use Clara for you with a token.
order: 6
---
# Developer access (MCP tokens)

A token lets another AI app or a script use Clara on your behalf. For example, you can connect Claude Desktop and ask it to look at your drafts. The app uses a token instead of your password, and you choose what the token may do.

**Where to find it:** sidebar → **Settings** → **MCP & developer access**. Only admins can manage tokens.

The page shows the server address to give your app, then the list of tokens. Paste the address and the token into your app's settings.

## Create a token

1. Click **Create token**.
2. Enter a **Name** that says who uses it, for example "Claude Desktop".
3. Under **Scopes**, tick what the token may do. See "What each scope allows" below.
4. Choose which **Products** the token covers. Tick **Include organization-wide content and knowledge** if it needs content that belongs to no product.
5. Choose when it **Expires**. The default is 90 days. **No expiry** is available, so only use it for clients you trust.
6. Click **Create token**.

<video src="/assets/docs/account/mcp-create-token.mp4" poster="/assets/docs/account/mcp-create-token.jpg" autoplay muted loop playsinline aria-label="Clicking Create token, naming it Claude Desktop with the read scope, clicking Create token and reaching the one-time &quot;Copy your new token now&quot; dialog with the token blurred"></video>

If you ticked a scope that can act without asking, Clara asks you to confirm first. The token will do those things without a prompt each time, so only grant it to a client you trust.

## Copy the token

Clara shows the token once. It does not store it and can't recover it. Click **Copy**, paste it into your app or password manager, then click **I have saved it**.

> **Note:** Treat a token like a password. Anyone who has it can do what its scopes allow until it expires or you revoke it.

## What each scope allows

- **read:** see products, content, calendar, brand, knowledge, competitors, workflows, videos and usage.
- **analyze:** run website audits, Search Console syncs, search ranking checks and competitor scans. These call outside services at your organization's cost.
- **draft:** create and edit drafts, images and carousels, and schedule, move and comment on calendar items.
- **produce:** start longer jobs, such as positioning analysis, music and demo recordings.
- **manage:** delete content and videos, change workspace settings and autonomy, and pause or resume workflows.
- **publish:** approve and publish content, and move approved calendar items.

Your organization's autonomy settings and approval rules still apply. See [Autonomy](/docs/automate/autonomy). A client with **manage** can also change those settings, so grant it with care.

## Revoke a token

The list shows each token's scopes, products, **Last used** and expiry. Filter it by **Active**, **Expired**, **Revoked** or **All**.

1. Find the token and click **Revoke**.
2. Confirm with **Revoke token**.

<video src="/assets/docs/account/mcp-revoke-token.mp4" poster="/assets/docs/account/mcp-revoke-token.jpg" autoplay muted loop playsinline aria-label="Clicking Revoke on the Claude Desktop token and confirming with Revoke token; the token leaves the Active list"></video>

Anything using the token stops working immediately.

> **Note:** If the page says "MCP is disabled: server secret not configured.", developer access isn't turned on for your Clara setup. The person who runs Clara needs to set it up.

## FAQ

**Which scope do I need?** For looking things up, **read**. To have an app write drafts, add **draft**. To approve or publish, add **publish**. Start with the smallest set. You can't add scopes to an existing token later, so create a new one when you need more.

**What if I lost the token?** Clara can't show it again. Revoke it and create a new one.

**Can a token do more than I can?** No. It can't reach products you can't access, and your organization's autonomy and approval rules still apply.

**Can I change a token's scopes?** No. Revoke it and create a new one.

## Next steps
- [People and roles](/docs/account/people)
- [Autonomy](/docs/automate/autonomy)
- [Troubleshooting and FAQ](/docs/help/troubleshooting)
