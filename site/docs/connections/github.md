---
title: GitHub
description: Connect GitHub so Clara can read your repositories as knowledge and open draft pull requests for website fixes.
order: 4
---
# GitHub

Connect GitHub when you want Clara to read your product's repositories as knowledge, or to open draft pull requests for website fixes you approved.

**Where to find it:** sidebar → **Connectors** → **Team & tools** → **GitHub**

Only organization admins can connect GitHub.

There are two ways to connect:

- **Sign in with GitHub.** The quickest way. Clara uses the GitHub account that approves it, so draft pull requests show that person as the author.
- **Your own GitHub App.** Pull requests and replies to review comments come from the App's bot instead of a person. Use it for a shared, named identity.

## Sign in with GitHub

1. Open the **GitHub** card and click **Connect**.
2. Approve Clara on GitHub's sign-in page.

If a dialog opens instead and says "Connection setup is required. Ask your Clara operator to configure the application.", the person who runs your Clara has to set it up first. An admin can also paste their own app's **Client ID** and **Client Secret** under the advanced setup in the dialog.

GitHub's own rules still apply: Clara can only see repositories the account you signed in with can see.

## Choose repositories to read

1. On the GitHub page, under **Options**, next to **Repositories**, click **Select repos to ingest**.
2. Under **Accessible repos**, use **Search repos** to find one.
3. Click **Ingest** next to a repository. It is added as a knowledge source.

See [Knowledge sources](/docs/context/knowledge-sources) for how it is read.

<!-- CLIP: connections/github-select-repos — On the connected GitHub page, click Select repos to ingest, search for a repository, click Ingest -->

## Use your own GitHub App

This part is only for people creating their own GitHub App. The terms below come from GitHub.

1. Click **More options**, then **Connection settings**. In the dialog, find the line "Connect your own GitHub App so pull requests come from Clara, and so it can answer review comments." Click **Connect a GitHub App…**. If GitHub is already connected, the button reads **Switch to a GitHub App…**.
2. Step 1, "Create the App on GitHub": in GitHub, go to Settings, then Developer settings, then GitHub Apps, then New GitHub App. Enter the **Homepage URL**, **Webhook URL** and **Setup URL** from Clara. Each has a **Copy** button. Leave Callback URL empty and tick "Redirect on update". Give it the permissions Clara lists: Contents, Pull requests and Issues (read and write), and Metadata (read), and the events it names. Set a webhook secret and generate a private key.
3. Step 2, "Paste its details": enter the **App ID**, paste the **Private key** (the .pem text, or choose the file) and enter the **Webhook secret**. Click **Save**.
4. Step 3, "Install it on your repositories": click **Install** followed by the App's name as GitHub shows it (its short name, for example **Install acme-clara**), choose the repositories of your websites, and GitHub sends you back to Clara. If it doesn't, click **I've installed it, check again**.

Clara then says "GitHub connected: Clara now acts as" followed by the bot's name. The panel says "Pull requests and comments come from" that bot.

<video src="/assets/docs/connections/github-app-steps.mp4" poster="/assets/docs/connections/github-app-steps.jpg" autoplay muted loop playsinline aria-label="On the GitHub page, More options is opened and Connection settings is clicked. In the Connect GitHub dialog, Connect a GitHub App… is clicked, showing step 1 with the Homepage URL, Webhook URL and Setup URL, each with a Copy button. The dialog scrolls to step 2, Paste its details, and the fake App ID 123456 is typed."></video>

The App stays installed until you disconnect GitHub. To go from an App back to signing in, disconnect GitHub first, then connect again. If GitHub shows "Suspended on GitHub. Unsuspend it to continue; Clara reconnects by itself.", unsuspend the App in GitHub.

> **Note:** If GitHub can't tell which organization an install belongs to, Clara says so. Open **Connectors**, open the **GitHub** card, and start the install again from there.

## FAQ

**Sign in or GitHub App: which should I use?** Sign in is quicker and fine for reading repositories. Choose a GitHub App when pull requests should come from a named bot, or when Clara should answer review comments.

**Who shows as the author of a pull request?** With sign in, the GitHub account that connected Clara. With a GitHub App, the App's bot. Choose a GitHub App when pull requests should come from a shared, named identity.

**Which repositories can Clara read?** Only those you choose with **Select repos to ingest**, from the ones the connected account or App can access.

**Does Clara merge pull requests?** Clara opens draft pull requests for fixes you approved. Your team reviews them in GitHub.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
