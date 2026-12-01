---
title: Email platforms
description: Connect Mailchimp or listmonk so Clara can hand over newsletter issues as drafts or scheduled campaigns.
order: 7
---
# Email platforms

Clara writes your newsletter issues. Your email platform sends them. Connect Mailchimp or listmonk, and Clara can hand an issue over as a draft campaign, schedule it, or send you a test. Your lists, templates and unsubscribes stay in the email platform.

**Where to find it:** sidebar → **Connectors** → **Publishing** → **Mailchimp** or **listmonk**

Only organization admins can connect an email platform. Handing over an issue needs the Editor role. Gmail is a different tool, for one-to-one outreach drafts. See [Google](/docs/connections/google).

## Connect Mailchimp

1. Open the **Mailchimp** card and click **Connect**.
2. Sign in to Mailchimp and approve Clara.
3. Click **More options**, then **Verify connection**.

<!-- CLIP: connections/mailchimp-connect-verify — Click Connect on the Mailchimp card, then (after sign-in) open More options and click Verify connection -->

## Connect listmonk

listmonk is an email tool you host yourself.

1. In listmonk, open **Admin**, then **Users**. Create an API user and copy its token.
2. Open the **listmonk** card and click **Connect**.
3. Enter the **listmonk address**, for example https://lists.example.com. Enter the **API user** and the **API token**.
4. Click **Connect listmonk**. Clara checks the details before saving them.

<!-- CLIP: connections/listmonk-connect — Click Connect on the listmonk card, fill in demo values and click Connect listmonk -->

## What Clara can do with it

- List your mailing lists (audiences in Mailchimp) and your campaign templates.
- Create a draft campaign from a newsletter issue, or update it.
- Schedule a campaign, or cancel a scheduled one.
- Send a test.

On the connection's page, under **Tools**, you can switch each action on or off. Click **Enabled** or **Disabled**, then **Save tools**. To allow drafts only, switch off scheduling.

## Hand over a newsletter issue

1. Open the newsletter issue from **My work**. The hand-over appears once the issue has been generated.
2. In the side panel, find **Send with your email platform**. If you connected both Mailchimp and listmonk, choose the **Email platform**. If nothing is connected, you see a link, "Connect listmonk or Mailchimp".
3. Tick the lists to send to. For Mailchimp you can also set **Sender name** and **Reply-to address**. **Template** shows when the platform has templates.
4. Click **Push as draft**. It shows as a draft in the email platform. Later it says **Update the draft**.
5. To schedule it, set **Send at** and **Timezone**, then click **Schedule**. Mailchimp accepts :00, :15, :30 or :45 minutes.
6. Click **Cancel schedule** to undo a schedule, or **Send test to me** to receive a test.

The section shows the status, such as "Not handed over yet" or "Scheduled for" and the time, and an **Open in** link to the campaign.

> **Note:** You start every hand-over yourself, and Clara adds no approval step of its own. What it may do is what your email platform allows (for listmonk, the API user's role). Scheduling is a button you click, so only people who should be able to schedule should have the Editor role. Sending always stays with the email platform.

> **Note:** Unlike Mailchimp, scheduling a campaign on listmonk doesn't wait for approval in Clara. On the connected listmonk page, **Scheduling** reminds you to check the campaign and its send time before you ask Clara to schedule it.

## FAQ

**Does Clara send newsletters itself?** No. Clara hands the issue to Mailchimp or listmonk, and that platform sends it.

**Which list does a campaign use?** The ones you tick in the hand-over section of the issue. Clara reads your lists from the platform.

**Can I only allow drafts, not scheduling?** Yes. On the connection's page, switch off the scheduling tool under **Tools** and click **Save tools**. For listmonk you can also limit the API user's role in listmonk.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Notion and WordPress](/docs/connections/notion-wordpress)
- [Review and share your work](/docs/publish/review-and-approvals)
