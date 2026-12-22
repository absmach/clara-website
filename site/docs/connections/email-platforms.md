---
title: Email platforms
description: Connect Mailchimp or listmonk so Clara can hand over newsletter issues as drafts or scheduled campaigns.
order: 7
---
# Email platforms

Clara writes your newsletter issues. Your email platform sends them. Connect Mailchimp or listmonk, and Clara can hand an issue over as a draft campaign, schedule it, or send you a test. Your lists, templates and unsubscribes stay in the email platform.

**Where to find it:** sidebar → **Connections** → **Publishing** → **Mailchimp** or **listmonk**

Only organization admins can connect an email platform. Handing over an issue needs the Editor role. Gmail is a different tool, for one-to-one outreach drafts. See [Google](/docs/connections/google).

## Connect Mailchimp

Click **Connect** on the **Mailchimp** card and approve Clara, then use **More options**, **Verify connection** to confirm it works.

<!-- CLIP: connections/mailchimp-connect-verify — Click Connect on the Mailchimp card, then (after sign-in) open More options and click Verify connection -->

## Connect listmonk

listmonk is an email tool you host yourself.

1. In listmonk, open **Users**, then **User roles**, click **New user role** and name it Clara. Tick only `lists:get_all`, `templates:get`, `campaigns:get_all`, `campaigns:manage_all` and `campaigns:send`.
2. Open **Users**, then **Users**, and click **New user**. Set Type to **API**, give it a username such as clara and the role **Clara**, then save. Copy its token, which listmonk shows only once.
3. In Clara, open the **listmonk** card and click **Connect**.
4. Enter the **listmonk address** (for example https://lists.example.com), the **API user** and the **API token**, then click **Connect listmonk**. Clara checks that it can read your lists, templates and campaigns before saving.

<!-- CLIP: connections/listmonk-connect — Click Connect on the listmonk card, fill in demo values and click Connect listmonk -->

## What Clara can do with it

Clara can list your mailing lists and templates, create or update a draft campaign from an issue, schedule or cancel a campaign, and send a test. Under **Tools** on the connection's page you can switch each action off. To allow drafts only, switch off scheduling and click **Save tools**.

## Hand over a newsletter issue

1. Open the newsletter issue from **My work**. The hand-over appears once the issue is generated.
2. In the side panel, under **Send with your email platform**, choose the **Email platform** (if you connected both) and tick the lists to send to (Clara reads your lists from the platform). For Mailchimp you can also set the sender name, reply-to address and a template.
3. Click **Push as draft**. It appears as a draft in the email platform. Later the button reads **Update the draft**.
4. To schedule it, set **Send at** and **Timezone**, then click **Schedule**. Mailchimp accepts :00, :15, :30 or :45 minutes.

> **Note:** You start every hand-over yourself, and Clara adds no approval step of its own. What it may do is what your email platform allows (for listmonk, the API user's role). Only people who should be able to schedule should have the Editor role. Sending always stays with the email platform.

> **Note:** Unlike Mailchimp, scheduling a campaign on listmonk doesn't wait for approval in Clara. Check the campaign and its send time before you ask Clara to schedule it.

## FAQ

**Does Clara send newsletters itself?** No. Clara hands the issue to Mailchimp or listmonk, and that platform sends it.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Notion and WordPress](/docs/connections/notion-wordpress)
- [Review and share your work](/docs/publish/review-and-approvals)
