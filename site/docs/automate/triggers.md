---
title: Triggers and events
description: Choose how a workflow or an agent's job starts: when you ask, on a schedule, when something happens in Clara, or from another app.
order: 4
---
# Triggers and events

Every workflow starts from its **Trigger** block. The trigger decides what sets the workflow off. This is what lets agents work without you: a job can start every Monday, when a post goes live, when a competitor changes a page, or when another tool sends a signal.

**Where to find it:** sidebar → **Workflows** → open a workflow → **Workflow** tab → click the **Trigger** block

> **Note:** Nothing starts by itself until the workflow is active (or, for an agent's job, until the agent is activated). See [Build a workflow](/docs/automate/workflows).

## Choose how it starts

1. Open the workflow and click its **Trigger** block.
2. In **Step details**, open **How it starts** and choose one option:
   - **When I ask**: it starts when you click **Run once**.
   - **On a schedule**: it starts at the times you set.
   - **When something happens**: it starts when an event happens in Clara.
   - **From another app**: it starts when another tool sends a request to Clara.
3. Fill in the settings that appear, then click **Save**.
4. Click **Activate** (**Apply changes** if it already runs).

<video src="/assets/docs/automate/trigger-how-it-starts.mp4" poster="/assets/docs/automate/trigger-how-it-starts.jpg" autoplay muted loop playsinline aria-label="The Trigger block: How it starts is switched through When I ask, On a schedule, When something happens and From another app, then On a schedule is set to every week on Monday at 09:00 with the sentence Every Mon at 09:00 below"></video>

For a job of an agent, the first option reads **On demand or on a schedule**. The times are set on the agent's **Jobs** tab under **Edit start rules**, and the block lists them under **Start rules**. The event and webhook options work the same way as for any workflow. See [Set up and manage an agent](/docs/automate/agent-setup).

## Start on a schedule

1. Set **How it starts** to **On a schedule**.
2. Choose **Repeats**: **Every hour**, **Every day**, **Every week**, **Every month** or **Custom (cron)**.
3. Fill in the fields that appear:
   - Every hour: **At minute**.
   - Every day: **At** (the time).
   - Every week: the days under **On**, and **At**.
   - Every month: **On day of the month** and **At**.
   - Custom (cron): a **Cron expression**, for example `0 10 * * 1-5` for 10:00 on weekdays.
4. Pick the **Timezone**. It starts as your organization's timezone.

A line under the fields describes the schedule in words, so you can check it. A schedule only runs while the workflow is active.

## Start when something happens

1. Set **How it starts** to **When something happens**.
2. Under **When this happens**, choose an event:
   - **Content is published**: Clara published a post to a connected account.
   - **A competitor posts**: a competitor's page or post was seen for the first time, or changed.
   - **The calendar has a gap**: no post is planned on a channel in the next few days.
   - **Someone comments**: someone commented on a post Clara published, or mentioned a connected account.
   - **A meeting transcript is ready**: a transcript you opted in is ready to brief.
3. Narrow it down if you like. The choices depend on the event:
   - **Channel**, with **Any channel** as the default.
   - **Product**, with **Any product** as the default.
   - **Competitor**, with **Any competitor** as the default.
   - For the calendar gap, **Start when nothing is planned for the next (days)**.
4. Click **Save** and activate the workflow.

<video src="/assets/docs/automate/trigger-event.mp4" poster="/assets/docs/automate/trigger-event.jpg" autoplay muted loop playsinline aria-label="The Trigger block set to When something happens: The calendar has a gap is chosen and the days field is set to 5"></video>

Each event starts one run. A later step can use the details of the event, such as the published post, its channel and its link.

Examples of how agents use events:

- Social Manager's **Repurpose what we publish** starts on **Content is published** and rewrites the post for your other channels.
- Social Manager's **Fill calendar gaps** starts on **The calendar has a gap** (three days by default) and writes one post for the quiet channel.
- Competitor Analyst's **React to competitor moves** starts on **A competitor posts**.
- Community Manager's **Reply to comments** starts on **Someone comments**.
- Briefing's **Brief a meeting** starts on **A meeting transcript is ready**.

> **Note:** If no publishing channel is connected, **The calendar has a gap** can't start. The block says so and links to **Open Connectors**. A workflow doesn't react to its own posts: a **Content is published** trigger ignores posts that the same workflow planned. Events that arrive while an agent is paused are dropped, not saved for later.

Autonomy still applies after the run starts. A post can wait for approval, or be held by quiet hours. See [Choose your level of autonomy](/docs/automate/autonomy).

## Start from another app with a webhook

A webhook lets any tool that can send a web request start the workflow. You need to be an organization admin to set it up.

1. Set **How it starts** to **From another app**, then **Save** and **Activate** the workflow. The webhook can only be set up after the workflow is published.
2. Under **Webhook delivery**, click **Configure webhook**.
3. Clara shows "Copy these credentials now." with an **Endpoint** and a **Secret**. Copy both and keep them somewhere safe. Clara shows the secret only once.
4. Under **How to send a request**, click the copy button next to **Example**. Replace `YOUR_WEBHOOK_SECRET` with your secret.
5. Send a request from your other tool. The workflow starts one run. **Recent deliveries** lists each request and its status.

<video src="/assets/docs/automate/trigger-webhook.mp4" poster="/assets/docs/automate/trigger-webhook.jpg" autoplay muted loop playsinline aria-label="A published workflow with a webhook trigger: Configure webhook shows the Endpoint and Secret in the Copy these credentials now box, then the page scrolls to Example and the copy button is clicked"></video>

This part is for whoever sets up the other tool. Send it to a developer.

A request is a signed JSON POST up to 1 MB. It needs these headers:

- `Content-Type: application/json`
- `X-Clara-Webhook-Timestamp`: the current time in Unix seconds. It must be within 5 minutes of Clara's clock.
- `X-Clara-Webhook-Idempotency-Key`: a unique event ID for each event (an idempotency key), up to 247 characters. Sending the same key again is ignored, so retries are safe.
- `X-Clara-Webhook-Signature`: `sha256=` followed by the lowercase hex HMAC-SHA256 of `timestamp.idempotency_key.raw_body`, using your secret. Sign the exact bytes you send.

The complete example from the page, as a shell script. Use your own endpoint and secret.

```
SECRET='YOUR_WEBHOOK_SECRET'
URL='https://your-clara-address/webhooks/workflows/YOUR_WEBHOOK_TOKEN'
BODY='{"hello":"world"}'
TIMESTAMP=$(date +%s)
KEY=$(uuidgen)
SIGNATURE="sha256=$(printf '%s.%s.%s' "$TIMESTAMP" "$KEY" "$BODY" \
  | openssl dgst -sha256 -hmac "$SECRET" | sed 's/^.* //')"

curl -X POST "$URL" \
  -H "Content-Type: application/json" \
  -H "X-Clara-Webhook-Timestamp: $TIMESTAMP" \
  -H "X-Clara-Webhook-Idempotency-Key: $KEY" \
  -H "X-Clara-Webhook-Signature: $SIGNATURE" \
  --data-binary "$BODY"
```

Later steps can use what you send. In a step's brief, write `{{trigger_1.payload.hello}}` to read the `hello` field of the example above. `trigger_1` is the Trigger block's **Step reference**. Click the block and find it in **Step details**, because it can differ in other workflows.

A secret works for one year. Rotate it before then. **Rotate credentials** creates a new secret and shows it once. **Disable** switches the webhook off.

## Start it yourself

Choose **When I ask**, then click **Run once** on the workflow, or on the job in the agent's **Jobs** tab. It starts one run now. **Run once** needs a published version, or a job of an agent.

## FAQ

**Why did my scheduled workflow not run?** Check that the workflow is active, not **Paused** or **Draft**. For an agent's job, check that the agent shows **Active** and the job isn't paused. Then check the time and the timezone.

**Which timezone does a schedule use?** The one you pick in **Timezone**. It starts as your organization's timezone.

**How do I start a workflow from another tool?** Use **From another app** and send a signed request to the webhook endpoint. See the example above.

**Can one event start the same workflow twice?** No. Each event starts one run, even if it is reported again. For a webhook, the idempotency key does this: the same key is ignored.

**Can I see the secret again?** No. Clara shows it once. Click **Rotate credentials** to get a new one, and update your other tool.

**Why does my event workflow not start?** The workflow must be active and published. A filter such as **Channel** or **Product** may not match. For **The calendar has a gap**, a publishing channel must be connected.

## Next steps
- [Build a workflow](/docs/automate/workflows)
- [Set up and manage an agent](/docs/automate/agent-setup)
- [Choose your level of autonomy](/docs/automate/autonomy)
