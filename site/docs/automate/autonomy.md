---
title: Choose your level of autonomy
description: Decide what Clara may do on its own, from suggestions only to publishing automatically, and where a person must approve.
order: 5
popular: 6
---
# Choose your level of autonomy

Agents and workflows do the work. Autonomy decides how much of it Clara may do without asking you first. You pick a preset for the whole organization, then keep approval where it matters: for one action, one channel or one product.

**Where to find it:** sidebar (bottom) → **Settings** → **Autonomy**

> **Note:** Only organization admins can open this page. Everyone else is sent back to Home with "Only organization admins can manage autonomy settings."

## Choose a preset

Click one of three cards. A new organization starts on **Co-pilot**.

- **Assistant**: "Suggest work. Nothing runs on its own." External and irreversible actions need your approval. Other actions are suggested.
- **Co-pilot**: "Do internal work on its own. Ask before anything external." Drafting and research run by themselves. External and irreversible actions need your approval.
- **Autopilot**: "Do everything on its own. This includes spending money and publishing." Every action runs automatically, including publishing and actions that spend money, unless you set an action, channel or product to **Needs approval**. Actions marked **Spends money**, such as **Render video**, run on their own too. To keep control, set them to **Needs approval** in the **Actions** table. Ad spend still needs its own approval of the exact plan.

External actions are the ones that leave Clara or change something outside it: publishing to a channel, sending a newsletter, posting on an employee's own profile, replying to a comment, posting in Slack, opening a website fix pull request, preparing or enabling an ad campaign, and starting a workflow. Writing drafts, designing carousel slides, planning a video, scanning competitors, syncing knowledge and running a website audit are internal. Rendering a video spends money, so Assistant and Co-pilot ask for approval first.

If you already have custom settings, the preset opens **Apply** *the preset name*?. It says how many custom settings it replaces. Click **Replace settings** to confirm or **Cancel**. Guardrails, pause and agent restrictions stay in place. For Autopilot, the window adds that Clara will publish posts, reply to comments, send newsletters, open pull requests and post in Slack without asking anyone first.

<video src="/assets/docs/automate/autonomy-presets.mp4" poster="/assets/docs/automate/autonomy-presets.jpg" autoplay muted loop playsinline aria-label="The Autonomy settings: Autopilot, Assistant and Co-pilot are each chosen and Replace settings is clicked in the Apply window, ending on Co-pilot"></video>

> **Note:** Creating an agent never turns Autopilot on. Agents made with **Describe it to Clara**, **Make a copy** or **Set up your marketing team** start with approval required for every action, whatever the preset. Their page says the preset name followed by "with stricter rules for this agent." An agent can only be stricter than the organization, never looser. Agents you set up with **Set up agent**, **Build your own** or **Existing workflow** follow the organization's preset, so on Autopilot they can publish without asking.

## Set a mode for one action

The **Actions** table lists every action with its **Risk** and its **Mode**. Actions are grouped: Drafting, Publishing, Advertising, Email, Website, Research & knowledge, Comments and Other.

Risk is **Read**, **Analyze**, **Reversible** or **External**. Actions that cost money are marked **Spends money**, for example **Render video**.

Each action has a **Mode**:

- **Inherit**: use the preset.
- **Off**: Clara doesn't do it.
- **Suggest**: Clara suggests it, and nothing is done.
- **Needs approval**: Clara prepares it and waits for a person to approve.
- **Automatic**: Clara does it without asking.

1. Click **Search actions…** and type `publish`. Or use the filters for group, risk or mode.
2. Change the **Mode** of an action, for example **Publish to LinkedIn** to **Needs approval**.
3. Click **Save settings** at the bottom of the form.

<video src="/assets/docs/automate/autonomy-action-mode.mp4" poster="/assets/docs/automate/autonomy-action-mode.jpg" autoplay muted loop playsinline aria-label="The Autonomy settings: publish is typed in Search actions, Publish to LinkedIn is set to Needs approval and Save settings is clicked"></video>

## Set a mode for a channel

The **Channels** table works the same way, grouped as Publishing channels, Advertising, Email and Other. A channel mode applies to every action on that channel. When an action and its channel both have a mode, the stricter one wins.

## Use a different rule for one product

Under **Product overrides**, set a different mode for one product. It replaces the organization setting for that product. It can be looser or stricter.

1. In the empty row, choose a **Product**, an **Action or channel** and a **Mode**.
2. Click **Add**.
3. To change a row, edit it and click **Save**. To remove it, click the bin icon.

Each override saves with its own button. You don't need **Save settings**.

## Set guardrails

Guardrails apply even on Autopilot. When an automatic action breaks one, it waits for approval instead.

- **Posts per day** and **Posts per week**: limits for each channel, across all products. Leave blank for no limit. Zero blocks posts.
- **Minimum spacing (minutes)**: the least time between two posts on a channel.
- **Skip automatic items more than this many minutes late**: a delayed item that is later than this isn't sent. You can reschedule it.
- **Timezone for days and quiet hours**, **Quiet days** and **Quiet hours start** and **end**: no external actions then. Set both hours or neither.
- **Topics and phrases to avoid (one per line)** and **Competitors to avoid mentioning (one per line)**: a draft that contains one is held for approval.

Click **Save settings**.

## Plan ahead

The **Planning** part of the form sets how much Clara plans on its own. Clara plans every Monday at 07:00 in your organization's timezone.

- **Plan ahead**: 1 to 4 weeks.
- **Hours to draft before each slot**.
- **Monthly autonomous run budget**: how many planning and agent runs Clara may start by itself each month.
- **Retire patterns after this many weeks below baseline** and **Minimum scored posts per pattern**: when an agent stops using a topic, format or time that does worse than usual.
- **Weekly agent reports**: reports arrive on Monday at 08:00.
- **Weekly plan and report Slack channel**: where Clara posts the plan and the reports.

## Pause autopilot

1. Click **Pause autopilot** at the top.
2. A banner says "Autopilot is paused. Automatic items stay on the calendar and wait for you to resume."
3. When you are ready, click **Resume autopilot**.

<video src="/assets/docs/automate/autonomy-pause.mp4" poster="/assets/docs/automate/autonomy-pause.jpg" autoplay muted loop playsinline aria-label="The Autonomy settings: Pause autopilot is clicked and the amber banner Autopilot is paused appears, then Resume autopilot is clicked and the banner goes"></video>

Pausing holds automatic actions for approval. It doesn't stop jobs from starting, and it doesn't undo work already done. To stop jobs from starting, also pause the agent. See [Set up and manage an agent](/docs/automate/agent-setup).

## See why Clara decided

The **Decision log** shows the latest 100 decisions. Each has the action, the time, the reason and, if it was an agent, which agent. Filter by **Action**, **Channel** or **Decision**. **View calendar item** opens the post. Clara never stores draft text in the log.

## FAQ

**Why is my post waiting for approval?** One of these held it: the preset asks for approval on external actions, a mode is set to **Needs approval**, a guardrail applies (a quiet hour, a post limit or an avoided phrase), Autopilot is paused, or the agent has its own stricter rules. Open the **Decision log** to read the reason.

**What is the difference between Suggest and Needs approval?** **Suggest** means Clara only proposes the work and nothing is done. **Needs approval** means Clara prepares the work and a person approves it before it goes ahead.

**Why was an automatic post skipped?** It was later than **Skip automatic items more than this many minutes late**. It stays on the Calendar and you can reschedule it.

**Can Clara spend money on its own?** On Autopilot, yes, for actions marked **Spends money**, such as **Render video**. Set them to **Needs approval** to keep a person in control. Ad spend still needs its own approval of the exact plan.

**Can one product have different rules?** Yes. Use **Product overrides**.

**Does Clara publish by itself?** Only when the effective setting for that action, channel and product is **Automatic**, and no guardrail holds it. Assistant and Co-pilot ask first for anything external.

**What happens to my overrides when I click a preset?** Applying a preset replaces the action, channel and product overrides. Guardrails, pause and agent restrictions stay. The confirmation window tells you how many settings it replaces.

## Next steps
- [Build your marketing team](/docs/automate/agents)
- [Set up and manage an agent](/docs/automate/agent-setup)
- [Review and share your work](/docs/publish/review-and-approvals)
