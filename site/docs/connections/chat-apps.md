---
title: Slack and chat apps
description: Connect Slack, Discord, Telegram or Microsoft Teams so your team can ask Clara from chat, approve drafts there and let workflows post to a channel.
order: 6
---
# Slack and chat apps

Connect a chat app so your team can ask Clara for marketing help where they already talk, and so workflows can post to a channel or group. Clara answers only in the channels or groups you pick.

**Where to find it:** sidebar → **Organization connections** → **Team & tools**, then **Slack**, **Discord**, **Telegram** or **Microsoft Teams**

Only organization admins can connect a chat app and choose its channels. In Slack, Teams and Discord, an admin can also pick a channel where drafts waiting for review are posted with **Approve** and **Reject** buttons (see [Approve from chat](#approve-from-chat)). To post any other message, add a Slack, Discord, Telegram or Teams step to a workflow.

Each channel or group has a **Product context**: **Organization only**, or one of your products. Clara answers there using that product's knowledge.

## Slack

Connect Slack with its card's **Connect** button.

### Let Clara listen in Slack

**Let Clara listen in Slack** lets Clara answer in the channels you pick. A model checks untagged messages first. Members can schedule, publish or revise a draft from Slack with the role they have in Clara, matched by their Slack email. Others get general marketing answers, but Clara won't draft or start anything for them.

1. In your Slack app, copy the signing secret. In Clara, paste it into **Slack app signing secret** and click **Enable listening**.
2. Copy Clara's **Events URL** and **Interactivity URL** into your Slack app. Subscribe to the bot events `message.channels`, `message.groups` and `app_mention`, and turn on Interactivity.
3. Invite the bot to each channel.
4. In Clara, choose a **Channel**, an **Engagement** level and a **Product context**, then click **Add or update channel**. Click **Refresh channels** if one is missing.

**Engagement** sets how much Clara joins in:

- **Only when tagged**: she answers only when mentioned.
- **React when relevant**: she may also react to marketing talk.
- **Reply when relevant**: she may also answer a relevant question nobody tagged her in.

If Clara says "Add these bot scopes to your Slack app, then grant them", add the scopes in Slack and click **Grant listening permissions**. To change the signing secret, click **Update**. **Turn off** stops listening.

<!-- CLIP: connections/slack-listening — On the Slack page, enter a signing secret, click Enable listening, choose a channel and click Add or update channel -->

## Discord

1. Open the **Discord** card and click **Connect**.
2. In the Discord Developer Portal, create an application, open **Bot**, reset the token and copy it.
3. In Clara, paste the **Bot token** and click **Connect Discord**.
4. Follow **Set up Discord**: paste the **Interactions Endpoint URL** into the application, turn on **Message Content Intent** on its **Bot** page (without it Clara sees only messages that tag her), and add the bot to a server.
5. Choose a **Channel**, **Engagement** level and **Context**, and click **Add channel**.

Members ask Clara by tagging her or typing `/clara` in the picked channels.

### Link your Discord account

Discord doesn't tell Clara who you are. Until you link, Clara gives only general advice and drafts nothing.

1. Under **Your Discord account**, click **Get a link code**.
2. Within ten minutes, type `/clara-link` followed by the code in a channel Clara is in.

<!-- CLIP: connections/discord-link-code — On the Discord page, click Get a link code and show the code -->

## Telegram

1. In Telegram, ask @BotFather for a new bot with `/newbot` and copy the token.
2. Open the **Telegram** card, click **Connect**, paste the **Bot token** and click **Connect Telegram**.
3. Under **Your Telegram account**, click **Link your account** and press Start in the chat with the bot.
4. Add the bot to your group with the link on the page.
5. In the group, an admin of your organization types `/clara_here`. Then pick the group's product on the page.

Members ask Clara with `/clara` or by replying to her messages. Until you link your own account, Clara gives only general advice and drafts nothing.

## Microsoft Teams

Teams needs a bot made in Microsoft's Azure portal, so setup has more steps.

1. Open the **Microsoft Teams** card, click **Connect**, enter the **Microsoft App ID**, **Directory (tenant) ID** and **Client secret**, and click **Connect Microsoft Teams**.
2. Follow **Set up Microsoft Teams**: paste the messaging address Clara shows into the Azure bot, add the Teams channel to the bot, and make a Teams app that uses it.
3. In a Teams channel, an admin of your organization writes `@Clara here`. Then pick the channel's product on the page.

Members ask Clara by mentioning her.

## Approve from chat

Slack, Microsoft Teams and Discord can show what waits for review, so your team can decide without opening Clara. Telegram can't.

**Where to find it:** the chat app's page → **Approvals in Slack**, **Approvals in Teams** or **Approvals in Discord**. It appears once Clara is set up in at least one channel: in Slack after you turn on listening, in Teams after `@Clara here`, in Discord after you add a channel.

1. Under **Default channel**, choose where review requests go. **No approval posts** turns them off for that app.
2. To send a product's drafts somewhere else, pick a channel next to that product. **Use the default** keeps the default channel.
3. Click **Save approval channels**.

You can set this up in more than one app. Each posts its own message, and a decision made in one updates the others.

### What Clara posts

- Drafts waiting at a workflow's review step.
- Calendar posts waiting for approval. A draft planned for several channels gets one message.

A draft about a product, or from a private chat, is posted as a link only, because the channel's members may not all be allowed to read it. Open it in Clara to read it, then decide in the channel or in Clara. Posts to someone's personal account, and Calendar posts from a private chat, are never posted to a channel: approve those in Clara. Posts that autonomy lets Clara schedule on its own don't wait for anyone, so they aren't posted either.

### Who can decide

A button works only for a Clara member with the same rights as in Clara:

- **Calendar posts:** **Approve** needs the right to approve the post in Clara, which for a company account means an organization admin. **Reject** needs the right to cancel it, which Editors have.
- **A workflow's review step:** both buttons need someone who can manage that workflow and can see the draft's product.

Clara has to know who clicked. In Slack and Teams it matches the email on your chat account to your Clara account. In Discord, link your account first (see [Link your Discord account](#link-your-discord-account)). Anyone else is told they aren't allowed and is sent to Clara.

### What happens after you decide

- The message shows who decided and when, and the buttons go away. **Open in Clara** stays.
- **Approve** on a Calendar post schedules it for its time, exactly as **Approve** in Calendar does. It never posts early.
- **Reject** on a Calendar post takes it off the plan. On a workflow's review step it leaves that draft out, and the run goes on. Chat has no field for a reason or a change request, so to ask for changes, use the draft in Clara (see [Ask for changes](/docs/publish/review-and-approvals#ask-for-changes)).
- If someone decides in Clara first, the message updates too. A post that was cancelled or paused in Clara reads "No longer waiting for review."

Some clicks don't go through:

- If the draft changed after the message was posted, the click is refused and the message is refreshed. Check the new version and click again.
- If the draft has claims Clara could not confirm, acknowledge them in Clara first (see [Check the claims](/docs/publish/review-and-approvals#check-the-claims)).
- If only some of a draft's channels could be approved, for example because one has no account chosen, Clara tells you which and why. The buttons stay until every channel is decided.

<!-- CLIP: connections/slack-approvals — On the Slack page, choose a Default channel under Approvals in Slack and click Save approval channels; then in Slack, click Approve on a draft and the message shows who approved it -->

## FAQ

**Why does Clara not answer in my channel?** Clara answers only in channels you added on the tool's page, and in Slack and Discord only where the bot was invited or added. In Slack, check that listening is on and the events are subscribed. In Discord, check **Message Content Intent**.

**Do I need to link my account?** In Discord and Telegram, yes, once. In Slack and Teams, Clara matches people by the email on their account.

**Why aren't drafts posted to the approvals channel?** Check that a **Default channel** or a product's channel is saved under **Approvals in …**, and that Clara is still in that channel. Posts to personal accounts, posts from a private chat and posts that autonomy approves aren't posted.

**Why does Approve say I'm not allowed?** You need the same right as in Clara, and Clara must recognise you: use the same email in Slack or Teams as in Clara, or link your Discord account.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Review and approvals](/docs/publish/review-and-approvals)
- [Notifications](/docs/chat/notifications)
- [Choose your level of autonomy](/docs/automate/autonomy)
- [Agents](/docs/automate/agents)
