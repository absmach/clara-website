---
title: Social publishing accounts
description: Connect the channels Clara publishes to, and choose between company accounts and personal profiles.
order: 2
---
# Social publishing accounts

Clara publishes your approved posts to the social channels you connect. You connect each channel once. Connecting never publishes anything, and each post still needs approval.

**Where to find it:** sidebar → **Connectors** → **Publishing**, then the channel's card

The channels are LinkedIn, X, Facebook Pages, Instagram professional accounts, Threads, TikTok, YouTube, Pinterest, Bluesky and Mastodon. YouTube connects through Google, see [Google](/docs/connections/google).

## Who can connect what

- **Company accounts** are shared by your workspace. Only organization admins can connect them.
- **My accounts** are your own profile, such as your personal LinkedIn. An Editor or an Admin can connect their own. Only you control it. Workspace admins do not get access automatically.
- **Shared with me** lists profiles whose owners invited you to schedule posts for them.

## LinkedIn and X

LinkedIn and X need an app. Clara's own app is used when your operator has set it up. If the page says "Setup required. Ask your Clara operator to configure LinkedIn access, or ask an admin to set up a workspace app.", an admin sets up your organization's app first.

### Set up the app (admin, once, only if asked)

1. Click **Set up app** (later **Edit app**).
2. Register an app with LinkedIn or X, using the redirect address the dialog shows.
3. Paste the **Client ID** and **Client Secret**, then click **Save app**.

For LinkedIn you can optionally add a separate app for personal profiles under **Use a separate app for personal profiles**.

### Connect a company page (admin)

1. Open the LinkedIn card, click **Connect**, then **Connect LinkedIn account**, and sign in on LinkedIn.
2. Back in Clara, under **Company page**, choose your page and click **Connect selected page**.

X works the same way, without the page step: **Connect**, **Connect X account**, sign in.

<!-- CLIP: connections/linkedin-company-page — Click Connect on the LinkedIn card, Connect LinkedIn account, then choose a page and click Connect selected page -->

### Connect your own profile (Editor or Admin)

1. Open the LinkedIn or X card, click **Connect**, then **Connect my LinkedIn** (or **Connect my X**) and sign in.

For LinkedIn, **Optional LinkedIn access** asks for extra permissions first. Basic personal posting doesn't need them.

### Control your own profile

Each profile under **My accounts** shows whether publishing is authorized or paused. Its controls:

- **Authorize publishing** lets Clara publish posts you approve. **Pause publishing** stops it. Turning it on again needs fresh approval of pending posts.
- **Manage access** chooses the teammates who can schedule posts for you. Tick **Also allow these teammates to approve and publish posts** only if they may approve for you. Changing access means earlier publication approvals no longer count.
- **My voice & expertise** saves your role, expertise, audience, voice, topics and experiences Clara may use, so drafts sound like you.
- **Draft a post** starts a draft for your profile.
- **Reconnect** appears when access expired. **Disconnect** removes the profile, and planned posts then need a new connection and approval.
- **Account activity & recovery** shows when a request to the channel last worked or failed.

<!-- CLIP: connections/personal-profile-controls — On My accounts, click Authorize publishing, then open Manage access and close it -->

## Facebook, Instagram and Threads

These use a Meta app that belongs to your organization. Only Pages are supported, not personal Facebook profiles.

1. An admin opens the card and clicks **Connect**.
2. Under **Add your Meta app**, enter the app ID and secret (the Threads app ID and secret for Threads). Add the redirect address shown in your Meta app, then click **Save Meta app**.
3. Click **Log in with Facebook** (or **Log in with Threads**) and, in Facebook's dialog, choose the Pages Clara may use. For Instagram, choose the Pages whose linked Instagram professional accounts Clara may use.

Instead of logging in, you can paste a token: the Page ID and **Page access token** for Facebook, and the account ID and **Authorized access token** for Instagram and Threads.

Each channel's page lists its accounts. You can **Rename** an account, **Make default** one, or **Remove** it.

## Mastodon

1. Click **Connect** on the Mastodon card.
2. Enter your **Mastodon server**, for example mastodon.social, click **Continue to Mastodon** and approve Clara.

To add a second account, click **Add account** on the card's page. The current default stays selected.

<video src="/assets/docs/connections/mastodon-connect.mp4" poster="/assets/docs/connections/mastodon-connect.jpg" autoplay muted loop playsinline aria-label="On the Mastodon page, Connect is clicked and mastodon.social is typed into Mastodon server. Continue to Mastodon is clicked and Mastodon's own Login to mastodon.social page appears."></video>

## Bluesky

1. Click **Connect** on the Bluesky card.
2. Enter your **Bluesky handle or DID**, click **Continue to Bluesky** and approve Clara.

To use an app password instead, open **Advanced: app password**. In Bluesky, go to Settings, Privacy and security, App passwords, and add one called Clara. Enter it with your handle and click **Connect with app password**. Never use your account password.

## Pinterest and TikTok

- **Pinterest**: click **Connect** and approve Clara. If a dialog asks first, an admin enters a **Client ID** and **Client Secret**.
- **TikTok**: click **Connect** and sign in. On the card, **Options** has **Upload to TikTok drafts** and **Read performance stats**. Both are off until you click **Turn on**, which reconnects TikTok to ask for the extra permission. Uploading sends an approved video to the account's TikTok inbox as a draft, and you finish and post it in TikTok. **Review TikTok posts** opens the page where you check each video, choose who can see it and confirm the creator settings before it is posted. See [Review a TikTok video](/docs/publish/tiktok). Until TikTok audits your organization's TikTok app, TikTok limits who can use it and keeps direct posts private.

> **Note:** Every post still needs approval, and each personal profile also needs its owner's consent.

## FAQ

**Company account or personal profile: which should I use?** Use a company account for posts from your brand. Use a personal profile for posts from a person, such as a founder, who approves them.

**Can a teammate publish from my personal profile?** Only if you allow it under **Manage access**.

**My account says it needs reconnecting. What do I do?** Click **Reconnect** and sign in again. Access was revoked or expired.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Review and share your work](/docs/publish/review-and-approvals)
- [Choose your level of autonomy](/docs/automate/autonomy)
