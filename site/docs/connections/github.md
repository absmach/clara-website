---
title: GitHub
description: Connect GitHub so Clara can read your repositories as knowledge and open draft pull requests for website fixes.
order: 4
---
# GitHub

Connect GitHub when you want Clara to read your product's repositories as knowledge, or to open draft pull requests for website fixes you approved. Clara never merges them: your team reviews them in GitHub.

**Where to find it:** sidebar → **Organization connections** → **Team & tools** → **GitHub**

Only organization admins can connect GitHub. There are two ways:

- **Sign in with GitHub.** The quickest. Clara uses the account that approves it, so draft pull requests show that person as the author. Fine for reading repositories.
- **Your own GitHub App.** Pull requests and replies to review comments come from the App's bot, a shared named identity.

## Sign in with GitHub

Click **Connect** on the **GitHub** card and approve Clara.

If the dialog says "Connection setup is required. Ask your Clara operator to configure the application.", the person who runs your Clara has to set it up first. An admin can also paste their own app's **Client ID** and **Client Secret** under the advanced setup.

Clara can only see repositories the account you signed in with can see.

## Choose repositories to read

1. On the GitHub page, under **Options**, next to **Repositories**, click **Select repos to ingest**.
2. Search under **Accessible repos** and click **Ingest** next to a repository.

Only repositories you ingest are read, as a knowledge source. See [Knowledge sources](/docs/context/knowledge-sources).

<!-- CLIP: connections/github-select-repos — On the connected GitHub page, click Select repos to ingest, search for a repository, click Ingest -->

## Use your own GitHub App

1. Click **More options**, then **Connection settings**, then **Connect a GitHub App…** (**Switch to a GitHub App…** if GitHub is already connected).
2. Step 1, "Create the App on GitHub": in GitHub, go to Settings, Developer settings, GitHub Apps, New GitHub App. Enter the **Homepage URL**, **Webhook URL** and **Setup URL** from Clara. Leave Callback URL empty and tick "Redirect on update". Give it the permissions Clara lists: Contents, Pull requests and Issues (read and write), and Metadata (read), plus the events it names. Set a webhook secret and generate a private key.
3. Step 2, "Paste its details": enter the **App ID**, the **Private key** (the .pem text or file) and the **Webhook secret**, then click **Save**.
4. Step 3, "Install it on your repositories": click **Install** followed by the App's short name, and choose the repositories of your websites. If GitHub doesn't send you back to Clara, click **I've installed it, check again**.

Clara then shows that pull requests and comments come from the App's bot.

<video src="/assets/docs/connections/github-app-steps.mp4" poster="/assets/docs/connections/github-app-steps.jpg" autoplay muted loop playsinline aria-label="On the GitHub page, More options is opened and Connection settings is clicked. In the Connect GitHub dialog, Connect a GitHub App… is clicked, showing step 1 with the Homepage URL, Webhook URL and Setup URL, each with a Copy button. The dialog scrolls to step 2, Paste its details, and the fake App ID 123456 is typed."></video>

The App stays installed until you disconnect GitHub. To go from an App back to signing in, disconnect GitHub first, then connect again. If GitHub shows "Suspended on GitHub", unsuspend the App there. Clara reconnects by itself.

> **Note:** If GitHub can't tell which organization an install belongs to, Clara says so. Open the **GitHub** card in **Connectors** and click **Install** again under "Install it on your repositories".

## FAQ

**Which repositories can Clara read?** Only those you choose with **Select repos to ingest**, from the ones the connected account or App can access.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
