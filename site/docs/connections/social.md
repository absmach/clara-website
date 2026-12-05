---
title: Social publishing accounts
description: Connect the channels Clara publishes to, and choose between company accounts and personal profiles.
order: 2
---
# Social publishing accounts

Clara publishes your approved posts to the social channels you connect. You connect each channel once. Connecting never publishes anything, and each post still needs approval.

**Where to find it:** sidebar → **Organization connections** → **Publishing** for company accounts, and sidebar → **My connections** for your own profiles

The channels are LinkedIn, X, Facebook Pages, Instagram professional accounts, Threads, TikTok, YouTube, Pinterest, Bluesky and Mastodon. YouTube connects through Google, see [Google](/docs/connections/google). What Clara can post and read on each one is in [What Clara can do on each network](/docs/publish/networks).

## Company accounts and personal profiles

- **Company accounts** belong to the organization and post as your brand. Only organization admins connect them, under **Organization connections**.
- **Personal profiles** belong to one person, such as your own LinkedIn. You connect yours under **My connections**. Only you control it, and admins don't get access to it.
- **Shared with me**, on **My connections**, lists teammates' profiles whose owners let you draft posts for them.

A personal profile belongs to you in this organization only. If you belong to several organizations, you connect it in each one separately. It never becomes the company's account, and a company account never turns into a personal profile.

## Connect your own profile

1. In the sidebar, click **My connections** and choose LinkedIn, X, Bluesky, Mastodon, Threads, YouTube, TikTok or Pinterest.
2. Click **Connect personal profile** and sign in on the network. Bluesky first asks for your **Bluesky handle**, and Mastodon for your **Mastodon server**, for example mastodon.social.

Any member can connect their own profile. LinkedIn and X need the Editor or Admin role. If the page says the provider app needs setting up, an organization admin sets it up first: **Open organization setup** goes to that page.

Connecting lets Clara prepare drafts for your profile. It doesn't let Clara publish. That needs **Authorize publishing**, below.

YouTube and TikTok posts need a video. On TikTok, Clara puts the approved video in your TikTok inbox and you finish posting it in TikTok. A Pinterest Pin needs an image and a board.

### Control your own profile

Each of your profiles shows whether publishing is authorized, or paused until you give consent as the owner. Its controls:

- **Authorize publishing** lets Clara publish posts you approve. **Pause publishing** stops it, including approved posts that are waiting. Turning it on again needs fresh approval of pending posts.
- **Manage access** chooses the teammates who can draft and schedule posts for you. Tick **Also allow these teammates to approve and publish posts** only if they may approve for you. Changing access means earlier publication approvals no longer count.
- **My voice & expertise** saves your role, expertise, audience, voice, topics and experiences Clara may use, so drafts sound like you. Clara doesn't invent experiences or opinions you didn't give it.
- **Draft a post** starts a draft for your profile.
- **Reconnect** appears when access expired. **Disconnect** removes the profile, and planned posts then need a new connection and approval.
- **Account activity & recovery** shows when a request to the channel last worked or failed.

Before each post goes out, Clara checks again that you're still a member and that publishing is still authorized. Posts already published stay on the network when you pause or disconnect.

<!-- CLIP: connections/personal-profile-controls — On My connections, open LinkedIn, click Authorize publishing, then open Manage access and close it -->

## Draft posts for several employees

Use this when several people should post about the same thing from their own profiles, for example a launch.

1. Open **My connections** and click **Employee profiles** at the top of the page. It lists the profiles whose owners gave you access.
2. Tick the profiles, up to 100 at a time. A profile can't be ticked until its owner has added a role and expertise under **My voice & expertise**.
3. Choose the **Product**, describe the topic under **What should employees talk about?** and click **Create personalized drafts**.

Clara writes a separate draft for each person, in that person's voice, and they appear in **My work**. If one profile fails, the others still get their drafts. Each post is approved by its owner, or by a teammate the owner allowed to approve. You need to be able to manage the product.

## LinkedIn and X company accounts

LinkedIn and X need an app. Clara's own app is used when your operator has set it up. If the page says "Setup required. Ask your Clara operator to configure LinkedIn access, or ask an admin to set up a workspace app.", an admin sets up your organization's app first.

### Set up the app (admin, once, only if asked)

1. Register an app with LinkedIn or X, using the redirect address the dialog shows.
2. Paste the **Client ID** and **Client Secret** in **Set up app** and save.

For LinkedIn you can optionally add a separate app for personal profiles under **Use a separate app for personal profiles**.

### Connect a company page (admin)

1. Open the LinkedIn card under **Organization connections**, click **Connect**, then **Connect company page**, and sign in on LinkedIn.
2. Back in Clara, under **Company page**, choose your page and click **Connect selected page**.

X works the same way: click **Connect organization account**, without the page step.

<!-- CLIP: connections/linkedin-company-page — Click Connect on the LinkedIn card, Connect company page, then choose a page and click Connect selected page -->

## Facebook, Instagram and Threads

These use a Meta app that belongs to your organization. Only Pages are supported, not personal Facebook profiles.

1. An admin opens the card and clicks **Connect**.
2. Under **Add your Meta app**, enter the app ID and secret (the Threads app ID and secret for Threads). Add the redirect address shown in your Meta app, then click **Save Meta app**.
3. Click **Log in with Facebook** (or **Log in with Threads**) and, in Facebook's dialog, choose the Pages Clara may use. For Instagram, choose the Pages whose linked Instagram professional accounts Clara may use.

Instead of logging in, you can paste a token: the Page ID and **Page access token** for Facebook, and the account ID and **Authorized access token** for Instagram and Threads.

Each channel's page lists its accounts. You can **Rename** an account, **Make default** one, or **Remove** it.

## Mastodon

Click **Connect** on the Mastodon card and enter your **Mastodon server**, for example mastodon.social, and click **Continue to Mastodon**.

To add a second account, click **Add account** on the card's page. The current default stays selected.

<video src="/assets/docs/connections/mastodon-connect.mp4" poster="/assets/docs/connections/mastodon-connect.jpg" autoplay muted loop playsinline aria-label="On the Mastodon page, Connect is clicked and mastodon.social is typed into Mastodon server. Continue to Mastodon is clicked and Mastodon's own Login to mastodon.social page appears."></video>

## Bluesky

Click **Connect** on the Bluesky card, enter your **Bluesky handle or DID** and click **Continue to Bluesky**.

To use an app password instead, open **Advanced: app password**. In Bluesky, go to Settings, Privacy and security, App passwords, and add one called Clara. Enter it with your handle and click **Connect with app password**. Never use your account password.

## Pinterest and TikTok

- **Pinterest**: click **Connect** and approve Clara. If a dialog asks first, an admin enters a **Client ID** and **Client Secret**.
- **TikTok**: click **Connect** and sign in. On the card, **Options** has **Upload to TikTok drafts** and **Read performance stats**. Both are off until you click **Turn on**, which reconnects TikTok to ask for the extra permission. Uploading sends an approved video to the account's TikTok inbox as a draft, and you finish and post it in TikTok. **Review TikTok posts** opens the page where you check each video, choose who can see it and confirm the creator settings before it is posted. See [Review a TikTok video](/docs/publish/tiktok). Until TikTok audits your organization's TikTok app, TikTok limits who can use it and keeps direct posts private.

> **Note:** Every post still needs approval, and each personal profile also needs its owner's consent.

## FAQ

**Company account or personal profile: which should I use?** Use a company account for posts from your brand. Use a personal profile for posts from a person, such as a founder, who approves them.

**Can a teammate publish from my personal profile?** Only if you allow it under **Manage access**.

**I belong to two organizations. Is my LinkedIn connected in both?** No. Connect it under **My connections** in each organization where you want to post from it.

**My account says it needs reconnecting. What do I do?** Click **Reconnect** and sign in again. Access was revoked or expired.

## Next steps
- [What Clara can do on each network](/docs/publish/networks)
- [Connections overview](/docs/connections/overview)
- [Review and share your work](/docs/publish/review-and-approvals)
- [Choose your level of autonomy](/docs/automate/autonomy)
