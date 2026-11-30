---
title: Email platforms
description: Connect Mailchimp or listmonk so Clara can hand over newsletter issues as drafts or scheduled campaigns.
order: 7
---
# Email platforms

Clara writes your newsletter issues. Your email platform sends them. Connect Mailchimp or listmonk, and Clara can hand an issue over as a draft campaign, schedule it, or send you a test. Your lists, templates and unsubscribes stay in the email platform.

**Where to find it:** sidebar → **Connectors** → **Publishing** → **Mailchimp** or **listmonk**

Only organization admins can connect an email platform. Gmail is a different tool, for one-to-one outreach drafts. See [Google](/docs/connections/google).

## Connect Mailchimp

1. Open the **Mailchimp** card and click **Connect**.
2. In the dialog "Connect Mailchimp", click **Continue to Mailchimp**.
3. Sign in to Mailchimp and approve Clara.
4. Click **More options**, then **Verify connection**.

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

1. Open the newsletter issue from **My work**.
2. In the email platform section, check **Email platform**. If nothing is connected yet, you see a link, "Connect listmonk or Mailchimp".
3. Tick the lists to send to. Optionally set **Sender name**, **Reply-to address** and **Template**.
4. Click **Push as draft**. It shows as a draft in the email platform. Later it says **Update the draft**.
5. To schedule it, set **Send at** and **Timezone**, then click **Schedule**. Mailchimp accepts :00, :15, :30 or :45 minutes.
6. Click **Cancel schedule** to undo a schedule, or **Send test to me** to receive a test.

The section shows the status, such as "Not handed over yet" or "Scheduled for" and the time, and an **Open in** link to the campaign.

> **Note:** Scheduling and sending are external actions. For Mailchimp, scheduling needs approval first. listmonk has no approval step in Clara, so what it can do depends on what its API user may do. Sending always stays with the email platform.

<!-- VERIFY: whether the newsletter hand-over section appears on every newsletter draft or only on issues of a certain type -->

## FAQ

**Does Clara send newsletters itself?** No. Clara hands the issue to Mailchimp or listmonk, and that platform sends it.

**Which list does a campaign use?** The ones you tick in the hand-over section of the issue. Clara reads your lists from the platform.

**Can I only allow drafts, not scheduling?** Yes. On the connection's page, switch off the scheduling tool under **Tools** and click **Save tools**. For listmonk you can also limit the API user's role in listmonk.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Choose your level of autonomy](/docs/automate/autonomy)
- [Review and share your work](/docs/publish/review-and-approvals)
