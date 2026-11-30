---
title: Developer access (MCP tokens)
description: Let another AI app or script, such as Claude Desktop, use Clara for you with a token.
order: 6
---
# Developer access (MCP tokens)

A token lets another AI app or a script use Clara on your behalf. For example, you can connect Claude Desktop and ask it to look at your drafts. The app uses a token instead of your password, and you choose exactly what the token may do.

**Where to find it:** sidebar → **Settings** → **MCP & developer access**. Only admins can manage tokens.

The page is headed **Clara MCP server**. It shows the server address to give your app, then the list of tokens. Paste the address and the token into your app's settings.

## Create a token

1. Click **Create token**.
2. Enter a **Name** that says who uses it, for example "Claude Desktop".
3. Under **Scopes**, tick what the token may do. **read** is ticked by default. See "What each scope allows" below.
4. Under **Products**, choose **All products I can access** or **Only the products selected below** and tick the products.
5. Tick **Include organization-wide content and knowledge** if the token needs content that belongs to no product.
6. Choose when it **Expires**. The default is 90 days. You can also pick 7, 30, 60, 180 or 365 days, 2 years, **No expiry**, or **Custom date and time…**. A custom expiry asks for a date, a time and a **Timezone**.
7. Click **Create token**.

<video src="/assets/docs/account/mcp-create-token.mp4" poster="/assets/docs/account/mcp-create-token.jpg" autoplay muted loop playsinline aria-label="Clicking Create token, naming it Claude Desktop with the read scope, clicking Create token and reaching the one-time &quot;Copy your new token now&quot; dialog with the token blurred"></video>

If you ticked a scope that can act without asking, a second step opens: **Confirm token access**. It says "This token can do the following without a prompt for each one. Only grant it to a client you trust." Click **Grant access and create token**, or **Back** to change the scopes.

## Copy the token

Clara shows the token once, under "Copy your new token now". Clara does not store it and can't recover it.

1. Click **Copy**.
2. Paste the token into your app or password manager.
3. Click **I have saved it**.

> **Note:** Treat a token like a password. Anyone who has it can do what its scopes allow until it expires or you revoke it.

## What each scope allows

- **read:** see products, content, calendar, brand, knowledge, competitors, workflows, videos and usage.
- **analyze:** run website audits, Search Console syncs, search ranking checks and competitor scans. These call outside services at your organization's cost.
- **draft:** create and edit drafts, images and carousels, and schedule, move and comment on calendar items.
- **produce:** start longer jobs, such as positioning analysis, music and demo recordings.
- **manage:** delete content and videos, change workspace settings and autonomy, and pause or resume workflows.
- **publish:** approve and publish content, and move approved calendar items.

Your organization's autonomy settings and approval rules still apply. See [Autonomy](/docs/automate/autonomy). A client with **manage** can also change those settings, so grant it with care.

## See and revoke tokens

The list shows each token's **Name**, **Token** (its first characters), **Scopes**, the products it covers, **Last used** and **Expires**. Use the filters **Active**, **Expired**, **Revoked** and **All**.

1. Find the token and click **Revoke**.
2. In "Revoke this token?", click **Revoke token**.

<video src="/assets/docs/account/mcp-revoke-token.mp4" poster="/assets/docs/account/mcp-revoke-token.jpg" autoplay muted loop playsinline aria-label="Clicking Revoke on the Claude Desktop token and confirming with Revoke token; &quot;Token revoked.&quot; shows and the list is empty"></video>

**You should see:** "Token revoked." Anything using the token stops working immediately.

> **Note:** If you are not an admin, the page says "You do not have permission to manage MCP access. Ask an organization admin." If developer access is not turned on for your Clara setup, the page says "MCP is disabled: server secret not configured." and the person who runs Clara needs to set it up.

## FAQ

**Which scope do I need?** For looking things up, **read**. To have an app write drafts, add **draft**. To approve or publish, add **publish**. Start with the smallest set and add more later by creating a new token.

**What if I lost the token?** Clara can't show it again. Revoke it and create a new one.

**Can a token do more than I can?** It can't reach products you can't access, and your organization's autonomy and approval rules still apply to everything it does.

**How do I stop a client at once?** Click **Revoke** on its token. It stops working immediately.

**Can I change a token's scopes?** No. Revoke it and create a new one.

## Next steps
- [People and roles](/docs/account/people)
- [Autonomy](/docs/automate/autonomy)
- [Troubleshooting and FAQ](/docs/help/troubleshooting)
