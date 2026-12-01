---
title: Social publishing accounts
description: Connect the channels Clara publishes to, and choose between company accounts and personal profiles.
order: 2
---
# Social publishing accounts

Clara publishes your approved posts to the social channels you connect. You connect each channel once. After that, drafts can be scheduled and published to it. Connecting a channel never publishes anything, and each post still needs approval.

**Where to find it:** sidebar → **Connectors** → **Publishing**, then the channel's card

The channels are LinkedIn, X, Facebook Pages, Instagram professional accounts, Threads, TikTok, YouTube, Pinterest, Bluesky and Mastodon. YouTube connects through Google, see [Google](/docs/connections/google).

## Who can connect what

- **Company accounts** are shared by your workspace. Only organization admins can connect them.
- **My accounts** are your own profile, such as your personal LinkedIn. An Editor or an Admin can connect their own. Only you control it. Workspace admins do not get access to your profile automatically.
- **Shared with me** lists profiles whose owners invited you to schedule posts for them.

If you can't connect, the page says "An admin can connect company accounts." or "An Editor or Admin role is needed to use publishing accounts."

## LinkedIn and X

LinkedIn and X each have a page with the three groups above: **Company accounts**, **My accounts** and **Shared with me**. A group appears once it has an account.

Under the title the page says "Sign in with LinkedIn to choose the account to connect." when Clara's own app is available. If instead it says "Setup required. Ask your Clara operator to configure LinkedIn access, or ask an admin to set up a workspace app.", an admin sets up your organization's app first.

### Set up the app (admin, once, only if asked)

1. Click **Set up app**. You can also use **Advanced app setup** or **Edit app** to change it later.
2. Register an app with LinkedIn or X, using the redirect address the dialog shows.
3. Paste the **Client ID** and **Client Secret**, then click **Save app**.

For LinkedIn you can also open **Use a separate app for personal profiles**, add a second **Client ID** and **Client Secret**, and click **Save personal app**. This is optional.

### Connect a company page (admin)

1. Open the LinkedIn card and click **Connect**.
2. In the dialog "Connect LinkedIn", click **Connect LinkedIn account**.
3. Sign in on LinkedIn. You come back to Clara.
4. Back in Clara, under **Company page**, choose **Choose a page**, pick your page, and click **Connect selected page**.

The account now shows under **Company accounts**.

<!-- CLIP: connections/linkedin-company-page — Click Connect on the LinkedIn card, Connect LinkedIn account, then choose a page and click Connect selected page -->

X works the same way. Click **Connect**, then **Connect X account**, and sign in with X.

### Connect your own profile (Editor or Admin)

1. Open the LinkedIn or X card and click **Connect**.
2. Click **Connect my LinkedIn** (or **Connect my X**) and sign in.
3. Your profile appears under **My accounts**.

For LinkedIn you can ask for extra access first. Open **Optional LinkedIn access**, tick what you want and click **Connect with selected permissions**. Basic personal posting doesn't need these.

### Control your own profile

Each profile under **My accounts** shows "Your profile" and either "Publishing authorized · Each draft still needs approval" or "Publishing paused · Owner consent required". It has these buttons:

- **Authorize publishing** lets Clara publish posts you approve. **Pause publishing** stops it. Turning it on again needs fresh approval of pending posts.
- **Manage access** opens "Who can use your profile?". Choose the **Teammates who can schedule posts**. Tick **Also allow these teammates to approve and publish posts** only if they may approve for you. Click **Save access**. Changing access means earlier publication approvals no longer count.
- **My voice & expertise** saves your **Role**, **Expertise**, **Audience**, **Voice**, **Topics you want to discuss** and **Personal experiences Clara may use**, so drafts sound like you. Click **Save my profile**.
- **Draft a post** starts a draft for your profile. Choose a **Product context**, say what you want to contribute, and click **Prepare draft**.
- **Reconnect** appears when access expired. **Disconnect** removes the profile, and planned posts will need a new connection and approval.
- **Account activity & recovery** shows the last time a request to the channel worked or failed.

<!-- CLIP: connections/personal-profile-controls — On My accounts, click Authorize publishing, then open Manage access and close it -->

## Facebook, Instagram and Threads

These use a Meta app that belongs to your organization.

1. An admin opens the card and clicks **Connect**.
2. Under **Add your Meta app**, enter the **Meta app ID** and **Meta app secret**. For Threads these are **Threads app ID** and **Threads app secret**. A **Login for Business configuration ID (optional)** can be added. Add the redirect address shown in your Meta app, then click **Save Meta app**.
3. Click **Log in with Facebook** (or **Log in with Threads**). In Facebook's own dialog, choose the Pages Clara may use. For Instagram, choose the Pages whose linked Instagram professional accounts Clara may use.

You can use a token instead. For Facebook, enter the **Facebook Page ID** and **Page access token**, then click **Connect Facebook Page**. Instagram and Threads have similar token fields for the account ID and the **Authorized access token**.

Personal Facebook profiles are not supported, only Pages. Facebook, Instagram, Threads and the other channels list their accounts on the card's page. You can **Rename** an account, **Make default** one, or **Remove** it.

## Mastodon

1. Click **Connect** on the Mastodon card.
2. Enter the **Mastodon server**, for example mastodon.social, and click **Continue to Mastodon**.
3. Approve Clara in Mastodon.

Clara shows "Mastodon connected as *name*. Posting still requires approval." To add a second account, click **Add account** on the card's page. The current default stays selected.

<video src="/assets/docs/connections/mastodon-connect.mp4" poster="/assets/docs/connections/mastodon-connect.jpg" autoplay muted loop playsinline aria-label="On the Mastodon page, Connect is clicked and mastodon.social is typed into Mastodon server. Continue to Mastodon is clicked and Mastodon's own Login to mastodon.social page appears."></video>

## Bluesky

1. Click **Connect** on the Bluesky card.
2. Enter your **Bluesky handle or DID** and click **Continue to Bluesky**. Approve Clara there.

To use an app password instead, open **Advanced: app password**. In Bluesky, go to Settings, then Privacy and security, then App passwords, and add one called Clara. Enter your **Handle** and the **App password**, then click **Connect with app password**. Never use your account password.

## Pinterest and TikTok

- **Pinterest**: click **Connect** and approve Clara on Pinterest's sign-in page. If a dialog asks for them first, an admin enters a **Client ID** and **Client Secret** first.
- **TikTok**: click **Connect** and sign in with the TikTok account. On the card, **Options** has **Upload to TikTok drafts** and **Read performance stats**. Both are off until you click **Turn on**, which reconnects TikTok to ask for the extra permission. **Upload to TikTok drafts** lets Calendar send an approved video to the account's TikTok inbox as a draft. You finish and post it in TikTok. On the connected TikTok page, **TikTok posts** has a **Review TikTok posts** button. It opens the TikTok review page, where you check each video, choose who can see it and confirm the creator settings before it is posted. See [Review a TikTok video](/docs/publish/tiktok). Until TikTok audits your organization's TikTok app, TikTok limits who can use it and keeps direct posts private.

> **Note:** Connecting a channel never publishes anything. Every post still needs approval, and each personal profile also needs its owner's consent.

## FAQ

**Company account or personal profile: which should I use?** Use a company account for posts from your brand. Use a personal profile for posts from a person, such as a founder, who approves them. Each profile is its own connection.

**Why does it say the app isn't set up?** LinkedIn and X need an app. Clara's own app is used when your operator has set it up. If not, an admin saves your organization's app under **Set up app**.

**Can a teammate publish from my personal profile?** Only if you allow it. Use **Manage access** to let teammates schedule, and tick the extra option only if they may approve too. Workspace admins have no automatic access.

**My account says it needs reconnecting. What do I do?** Click **Reconnect** and sign in again. The text on the account says access was revoked or expired.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Review and share your work](/docs/publish/review-and-approvals)
- [Choose your level of autonomy](/docs/automate/autonomy)
