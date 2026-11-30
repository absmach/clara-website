---
title: Slack and chat apps
description: Connect Slack, Discord, Telegram or Microsoft Teams so your team can ask Clara from chat and workflows can post to a channel.
order: 6
---
# Slack and chat apps

Connect a chat app so your team can ask Clara for marketing help where they already talk, and so your workflows can post a message to a channel or group. Clara answers only in the channels or groups you pick.

**Where to find it:** sidebar → **Connectors** → **Team & tools**, then **Slack**, **Discord**, **Telegram** or **Microsoft Teams**

Only organization admins can connect a chat app and choose its channels. Clara doesn't send approval requests to chat by itself. To post a message, add a Slack, Discord, Telegram or Teams step to a workflow.

Each channel or group has a **Product context**: **Organization only**, or one of your products. Clara answers there using that product's knowledge.

## Slack

### Connect Slack

1. Open the **Slack** card and click **Connect**.
2. In the dialog "Connect Slack", click **Continue to Slack** and approve Clara.

### Let Clara listen in Slack

Further down the page, **Let Clara listen in Slack** shows **On** or **Off**. When it is on, Clara answers in the Slack channels you pick. A model checks untagged messages first. Members can schedule, publish or revise a draft from Slack with the role they have in Clara, matched by their Slack email. Others get general marketing answers, but Clara won't draft or start anything for them.

1. Create or open your Slack app. Copy its signing secret.
2. In Clara, paste it into **Slack app signing secret** and click **Enable listening**.
3. Copy the **Events URL** and the **Interactivity URL** from Clara into your Slack app. Subscribe to message.channels, message.groups and app_mention, turn on Interactivity, and invite the bot to each channel.
4. Under **Channel**, choose a channel. Choose an **Engagement** level and a **Product context**. Click **Add or update channel**. If a channel is missing, click **Refresh channels**.

**Engagement** has three levels:

- **Only when tagged**: Clara answers only when someone mentions her.
- **React when relevant**: Clara may also react to relevant messages.
- **Reply when relevant**: Clara may also reply to relevant messages nobody tagged her in.

You can change a channel's level later in its row, or remove it with the trash icon. To change the signing secret, click **Update**. **Turn off** stops listening.

If Clara says "Add these bot scopes to your Slack app, then grant them", add the scopes in Slack and click **Grant listening permissions**.

<!-- CLIP: connections/slack-listening — On the Slack page, enter a signing secret, click Enable listening, choose a channel and click Add or update channel -->

## Discord

1. Open the **Discord** card and click **Connect**.
2. In the Discord Developer Portal, create an application, open **Bot**, reset the token and copy it.
3. In Clara, paste the **Bot token** and click **Connect Discord**.
4. Follow **Set up Discord** on the page. Paste the **Interactions Endpoint URL** into the application. On its **Bot** page, turn on **Message Content Intent**. Without it Clara sees only messages that tag her. Click **Add the bot to a server**.
5. Under **Channel**, choose a channel, then an **Engagement** level and a **Context**, and click **Add channel**.
6. Link your own account, as below.

Members ask Clara by tagging her or typing `/clara` in the picked channels.

**Link your Discord account.** Discord doesn't tell Clara who you are. Until you link, Clara gives only general advice and drafts nothing.

1. Under **Your Discord account**, click **Get a link code**.
2. Within ten minutes, type `/clara-link` followed by the code in a channel Clara is in.

<!-- CLIP: connections/discord-link-code — On the Discord page, click Get a link code and show the code -->

## Telegram

1. In Telegram, ask @BotFather for a new bot with `/newbot` and copy the token.
2. Open the **Telegram** card, click **Connect**, paste the **Bot token** and click **Connect Telegram**.
3. Follow **Set up Telegram**. Under **Your Telegram account**, click **Link your account** and press Start in the chat with the bot.
4. Use the **Add @<bot name> to a group** link to add the bot to your group.
5. In the group, an admin of your organization types `/clara_here`. Then pick the group's product on the page.

Members ask Clara with `/clara` or by replying to her messages in the added groups.

## Microsoft Teams

Teams needs a bot made in Microsoft's Azure portal. It has its own longer setup in Clara's documentation.

1. Open the **Microsoft Teams** card, click **Connect** and enter the **Microsoft App ID**, **Directory (tenant) ID** and **Client secret**. Click **Connect Microsoft Teams**.
2. Follow **Set up Microsoft Teams**. Paste the messaging address Clara shows into the Azure bot, add the Teams channel to the bot, and make a Teams app that uses the bot.
3. In a Teams channel, an admin of your organization writes `@Clara here`. Then pick the channel's product on the page.

Members ask Clara by mentioning her.

> **Note:** Until you link your own Discord or Telegram account, Clara gives only general advice there and drafts nothing.

## FAQ

**Why does Clara not answer in my channel?** Clara answers only in channels you added on the tool's page, and in Slack and Discord only where the bot has been invited or added. In Slack, check that listening is **On** and the events are subscribed. In Discord, check **Message Content Intent**.

**Who can approve a draft from Slack?** Members act with their own role in Clara, matched by their Slack email. What they can do from Slack matches what they can do in Clara. People Clara can't match get general answers and can't start or change drafts.

**Do I need to link my account?** In Discord and Telegram, yes. Link your account once, or Clara can't tell who you are. In Slack and Teams, Clara matches people by the email on their account.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Choose your level of autonomy](/docs/automate/autonomy)
- [Agents](/docs/automate/agents)
