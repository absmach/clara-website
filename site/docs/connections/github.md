---
title: GitHub
description: Connect GitHub so Clara can read your repositories as knowledge and open draft pull requests for website fixes.
order: 4
---
# GitHub

Connect GitHub when you want Clara to read your product's repositories as knowledge, or to open draft pull requests for website fixes you approved. Clara never merges them: your team reviews them in GitHub.

**Where to find it:** sidebar → **Connections** → **Team & tools** → **GitHub**

Only organization admins can connect GitHub. There are two ways:

- **Sign in with GitHub.** The quickest. Clara uses the account that approves it, so draft pull requests show that person as the author. Fine for reading repositories.
- **Install Clara's GitHub App.** Pull requests and replies to review comments come from Clara's bot, and you choose exactly which repositories it can use.

## Sign in with GitHub

Click **Connect** on the **GitHub** card and approve Clara. If a repository belongs to a GitHub organization, that organization may also need to approve Clara under its third-party access settings.

If the dialog says setup is required, the person who runs your Clara has to set it up first.

Clara can only see repositories the account you signed in with can see.

## Choose repositories to read

1. On the GitHub page, under **Options**, next to **Repositories**, click **Select repos to ingest**.
2. Search under **Accessible repos** and click **Ingest** next to a repository.

Only repositories you ingest are read, as a knowledge source. See [Knowledge sources](/docs/context/knowledge-sources).

<!-- CLIP: connections/github-select-repos — On the connected GitHub page, click Select repos to ingest, search for a repository, click Ingest -->

## Install Clara's GitHub App

1. On the **GitHub** page, click **Install Clara's GitHub App**. You need to be an owner of the GitHub organization, or the personal account, you install it on.
2. On GitHub, choose the account and the repositories Clara may use, then click **Install & Authorize**.
3. GitHub sends you back to Clara, which shows that pull requests and comments come from Clara's bot.

To add or remove repositories later, change the installation's repository access on GitHub. One installation belongs to one Clara organization. Uninstalling the App on GitHub disconnects GitHub in Clara. If GitHub shows "Suspended on GitHub", unsuspend the App there and Clara reconnects by itself.

An organization that set up its own GitHub App before keeps using it until it disconnects GitHub.

## FAQ

**Which repositories can Clara read?** Only those you choose with **Select repos to ingest**, from the ones the connected account or App can access.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
