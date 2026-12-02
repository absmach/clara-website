---
title: Choose your level of autonomy
description: Decide what Clara may do on its own, from suggestions only to publishing automatically, and where a person must approve.
order: 5
popular: 6
---
# Choose your level of autonomy

Agents and workflows do the work. Autonomy decides how much of it Clara may do without asking you first. You pick a preset for the whole organization, then keep approval where it matters: for one action, one channel or one product.

**Where to find it:** sidebar (bottom) → **Settings** → **Autonomy**

> **Note:** Only organization admins can open this page.

## Choose a preset

A new organization starts on **Co-pilot**.

- **Assistant**: suggests work, and nothing runs on its own. External and irreversible actions need your approval.
- **Co-pilot**: does internal work on its own, such as drafting and research, and asks before anything external.
- **Autopilot**: does everything on its own, including publishing and actions that spend money, unless you set an action, channel or product to **Needs approval**. Ad spend still needs its own approval of the exact plan.

External actions leave Clara or change something outside it: publishing to a channel, sending a newsletter, posting on an employee's own profile, replying to a comment, posting in Slack, opening a website fix pull request, preparing or enabling an ad campaign, and starting a workflow. Writing drafts, designing carousel slides, planning a video, scanning competitors, syncing knowledge and running a website audit are internal. Rendering a video spends money, so Assistant and Co-pilot ask first.

Choosing a preset replaces any custom action, channel and product settings, and the confirmation says how many. Guardrails, pause and agent restrictions stay in place.

<video src="/assets/docs/automate/autonomy-presets.mp4" poster="/assets/docs/automate/autonomy-presets.jpg" autoplay muted loop playsinline aria-label="The Autonomy settings: Autopilot, Assistant and Co-pilot are each chosen and Replace settings is clicked in the Apply window, ending on Co-pilot"></video>

> **Note:** Creating an agent never turns Autopilot on. Agents made with **Describe it to Clara**, **Make a copy** or **Set up your marketing team** require approval for every action, whatever the preset. An agent can only be stricter than the organization, never looser. Agents you set up with **Set up agent**, **Build your own** or **Existing workflow** follow the organization's preset, so on Autopilot they can publish without asking.

## Set a mode for one action

The **Actions** table lists every action with its risk (**Read**, **Analyze**, **Reversible**, **External**) and its **Mode**. Actions that cost money, such as **Render video**, are marked **Spends money**. Autopilot runs them too, so set them to **Needs approval** to keep control.

- **Inherit**: use the preset.
- **Off**: Clara doesn't do it.
- **Suggest**: Clara only proposes it, and nothing is done.
- **Needs approval**: Clara prepares it and waits for a person to approve.
- **Automatic**: Clara does it without asking.

Search or filter the table, change a **Mode**, for example **Publish to LinkedIn** to **Needs approval**, then click **Save settings**.

<video src="/assets/docs/automate/autonomy-action-mode.mp4" poster="/assets/docs/automate/autonomy-action-mode.jpg" autoplay muted loop playsinline aria-label="The Autonomy settings: publish is typed in Search actions, Publish to LinkedIn is set to Needs approval and Save settings is clicked"></video>

## Set a mode for a channel

The **Channels** table works the same way. A channel mode applies to every action on that channel. When an action and its channel both have a mode, the stricter one wins.

## Use a different rule for one product

**Product overrides** replace the organization setting for one product. An override can be looser or stricter. Pick a **Product**, an **Action or channel** and a **Mode**, then click **Add**. Each override saves with its own button, so you don't need **Save settings**.

## Set guardrails

Guardrails apply even on Autopilot. When an automatic action breaks one, it waits for approval instead.

- **Posts per day** and **Posts per week**: limits for each channel, across all products. Blank means no limit. Zero blocks posts.
- **Minimum spacing (minutes)**: the least time between two posts on a channel.
- **Skip automatic items more than this many minutes late**: a delayed item later than this isn't sent. You can reschedule it.
- **Quiet days** and **Quiet hours**, in the timezone you set: no external actions then. Set both hours or neither.
- **Topics and phrases to avoid** and **Competitors to avoid mentioning**, one per line: a draft that contains one is held for approval.

## Plan ahead

The **Planning** part sets how much Clara plans on its own. Clara plans every Monday at 07:00 in your organization's timezone.

- **Plan ahead**: 1 to 4 weeks.
- **Hours to draft before each slot**.
- **Monthly autonomous run budget**: how many planning and agent runs Clara may start by itself each month.
- **Retire patterns after this many weeks below baseline** and **Minimum scored posts per pattern**: when an agent stops using a topic, format or time that does worse than usual.
- **Weekly agent reports**: arrive on Monday at 08:00.
- **Weekly plan and report Slack channel**: where Clara posts the plan and the reports.

## Pause autopilot

**Pause autopilot** at the top holds automatic actions for approval. They stay on the calendar until you click **Resume autopilot**.

<video src="/assets/docs/automate/autonomy-pause.mp4" poster="/assets/docs/automate/autonomy-pause.jpg" autoplay muted loop playsinline aria-label="The Autonomy settings: Pause autopilot is clicked and the amber banner Autopilot is paused appears, then Resume autopilot is clicked and the banner goes"></video>

Pausing doesn't stop jobs from starting, and it doesn't undo work already done. To stop jobs from starting, also pause the agent. See [Set up and manage an agent](/docs/automate/agent-setup).

## See why Clara decided

The **Decision log** shows the latest 100 decisions, each with the action, time, reason and agent if there was one. Filter by action, channel or decision. Clara never stores draft text in the log.

## FAQ

**Why is my post waiting for approval?** The preset asks for approval on external actions, a mode is set to **Needs approval**, a guardrail applies (a quiet hour, a post limit or an avoided phrase), Autopilot is paused, or the agent has its own stricter rules. The **Decision log** gives the reason.

**What is the difference between Suggest and Needs approval?** **Suggest** means Clara only proposes the work and nothing is done. **Needs approval** means Clara prepares the work and a person approves it before it goes ahead.

**Why was an automatic post skipped?** It was later than **Skip automatic items more than this many minutes late**. It stays on the Calendar and you can reschedule it.

**Does Clara publish by itself?** Only when the effective setting for that action, channel and product is **Automatic**, and no guardrail holds it. Assistant and Co-pilot ask first for anything external.

## Next steps
- [Build your marketing team](/docs/automate/agents)
- [Set up and manage an agent](/docs/automate/agent-setup)
- [Review and share your work](/docs/publish/review-and-approvals)
