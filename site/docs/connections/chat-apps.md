---
title: Slack and chat apps
description: Connect Slack, Discord, Telegram or Microsoft Teams so your team can ask Clara from chat and workflows can post to a channel.
order: 6
---
# Slack and chat apps

Connect a chat app so your team can ask Clara for marketing help where they already talk, and so workflows can post to a channel or group. Clara answers only in the channels or groups you pick.

**Where to find it:** sidebar → **Connectors** → **Team & tools**, then **Slack**, **Discord**, **Telegram** or **Microsoft Teams**

Only organization admins can connect a chat app and choose its channels. Clara doesn't send approval requests to chat by itself. To post a message, add a Slack, Discord, Telegram or Teams step to a workflow.

Each channel or group has a **Product context**: **Organization only**, or one of your products. Clara answers there using that product's knowledge.

## Slack

1. Open the **Slack** card, click **Connect** and approve Clara.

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

## FAQ

**Why does Clara not answer in my channel?** Clara answers only in channels you added on the tool's page, and in Slack and Discord only where the bot was invited or added. In Slack, check that listening is on and the events are subscribed. In Discord, check **Message Content Intent**.

**Do I need to link my account?** In Discord and Telegram, yes, once. In Slack and Teams, Clara matches people by the email on their account.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Choose your level of autonomy](/docs/automate/autonomy)
- [Agents](/docs/automate/agents)
