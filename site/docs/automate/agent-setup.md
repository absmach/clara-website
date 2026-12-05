---
title: Set up and manage an agent
description: Set up an agent from the library, activate it, run a job once, and follow what it learns.
order: 2
---
# Set up and manage an agent

Setting up an agent means giving it standing instructions, choosing its jobs and deciding when they start. Activating it lets those jobs run on their own. This page covers the setup form, the agent's page and how to stop or delete an agent.

**Where to find it:** sidebar → **Agents** → **Agent library** → **Set up agent**

## Set up an agent from the library

1. Click **Set up agent** on a library card.
2. Check the **Agent name** and choose a **Product context**. The agent works from that product's knowledge and brand.
3. Optional: write a **Role (optional)**, for example "Writes and reviews our weekly LinkedIn posts".
4. In **Standing instructions**, describe the audience, the focus, the sources to use and what a good result looks like (up to 8000 characters). Every job follows them, together with your brand guidelines and product knowledge.
5. Under **Jobs**, untick any job you don't want. You can add jobs later. A job that is missing something shows **Waits for:** what it needs.
6. Choose when the jobs start. Most agents keep the times of the library agent (for example "Plan the week" every Monday at 09:00), so you only pick the **Timezone for scheduled jobs**. Agents with a single recurring job (Content Writer, Release Notes Writer) have a **First start rule** instead, where you set the cadence, day, time and timezone.
7. Click **Create agent**.

<video src="/assets/docs/automate/agent-setup-form.mp4" poster="/assets/docs/automate/agent-setup-form.jpg" autoplay muted loop playsinline aria-label="Setting up a Social Manager agent: the Standing instructions are typed, the job Repurpose what we publish is unticked, Create agent is clicked and the new agent shows Not activated"></video>

If a **Before these jobs can work** box lists missing connections, you can still create the agent. The jobs wait until the connection is done.

The new agent shows **Not activated**. A job marked to run once right away, such as **Find competitors**, starts a test run straight after you create it.

> **Note:** Posts the agent plans go on the Calendar and follow your autonomy settings. Unlike the one-click team, an agent from **Set up agent** follows your organization's preset. See [Choose your level of autonomy](/docs/automate/autonomy).

## Activate and pause an agent

1. Open the agent from **My agents** and click **Activate agent**.
2. To stop it, click **Pause agent**.

<video src="/assets/docs/automate/agent-activate.mp4" poster="/assets/docs/automate/agent-activate.jpg" autoplay muted loop playsinline aria-label="A Social Manager agent page: Activate agent is clicked and Status changes to Active, then Pause agent is clicked and the Activate agent button returns"></video>

Activating publishes every job and switches on its start rules. Pausing stops any job from starting until you activate again. Runs already in progress carry on.

A job you paused on its own stays paused when you activate the agent, and Clara tells you how many. Activating doesn't need every connection in place: a job without what it needs waits. Each job does need a **Trigger** step, and Clara names the job that lacks one.

> **Note:** To manage an agent you need the Editor role, access to every job of the agent and access to its product. Others can read it.

**Edit agent** changes the name, product, role, goal, how you measure the goal and the standing instructions. After you save new instructions or a new product context, the agent is paused until you activate it again. **Make a copy** creates an independent copy.

## The agent's page

- **Overview**: status, next run, goal, autonomy, a **Results** scorecard (posts published, how many beat the channel's usual) and weekly **Reports**, which arrive on Monday morning when weekly reports are on.
- **Jobs**: every job, its start rules and its last run.
- **Activity**: the agent's runs, newest first.
- **Learning**: what the agent has learned.
- **Settings**: the autonomy summary and the **Danger zone**.

Agents whose jobs start on comments or meeting transcripts (Community Manager, Briefing and copies that keep those jobs) also have a **Comments** or **Meetings** tab. Briefing connects Google Meet on its **Meetings** tab; see [Google Meet](/docs/connections/google#google-meet).

## Run a job once and open the draft

1. On the **Jobs** tab, click **Run once** on the job.
2. Open the **Activity** tab. The run updates by itself while it works. You can leave the page; Clara keeps working.
3. When it finishes, click **Open draft 1** to read what it wrote, or **Details & review** to open the run in the workflow.

<video src="/assets/docs/automate/agent-run-once.mp4" poster="/assets/docs/automate/agent-run-once.jpg" autoplay muted loop playsinline aria-label="The Content Writer agent: the Jobs tab with Run once, then the Activity tab where a run waiting for review shows, and Open draft 1 opens its draft"></video>

**Run once** works even if the agent isn't activated. Clara publishes the job with its start rules off and runs it once, and the agent stays inactive. If the job already has a run waiting for your review, finish that first. If a job has no **Trigger** step, **Run once** is disabled until you add one.

A run's "Used N lessons" line links to the lessons it applied.

## Manage the jobs

On the **Jobs** tab:

- **Pause job** stops only this job. **Resume job** starts it again.
- **Remove from agent** takes the job out of the agent. It keeps its history and stays under **Workflows**.
- **Edit start rules** adds, changes, disables or enables the rules that start the job. A rule has a name, optional **Instructions for this run (optional)**, and a schedule. Several rules let one job run with different instructions, for example one brief on Mondays and another on Fridays. **Run once with this brief** runs just one rule.
- Click the job's name to open it in the workflow builder. See [Build a workflow](/docs/automate/workflows).
- **Add job** gives the agent more work: build a new workflow or move an existing one in.

To start a job from an event or another app instead, see [Triggers and events](/docs/automate/triggers).

## Teach the agent: the Learning tab

The **Learning** tab holds what the agent uses to do better next time.

- **Lessons** come from your published posts' results. Clara updates them every week, or on demand with **Refresh lessons**. They stay empty ("Not enough results yet") until enough posts have enough reach.
- To add your own, use **Add a lesson**: write a short sentence and set a **Type** of **No direction**, **Do more** or **Do less**. Example: "Posts with a customer quote do better" with **Do more**. You can edit, disable or delete any lesson.
- **Preferences** record what people changed or rejected in the agent's drafts. Edit a draft before approving it, or reject it with a reason, and Clara remembers.
- **For every agent** holds brand facts and topics to avoid that every agent reads. Organization admins can change them.
- **Retired patterns** are topics, formats or posting times the agent stops using because they did worse than usual. **Restore** brings one back, and **Retire a pattern** retires one yourself.

<video src="/assets/docs/automate/agent-learning.mp4" poster="/assets/docs/automate/agent-learning.jpg" autoplay muted loop playsinline aria-label="The Learning tab: a lesson is typed under Add a lesson, Type is set to Do more, Add is clicked and the lesson appears in Lessons with a Do more label"></video>

## Turn a workflow into an agent

A workflow that already works can become an agent's first job. Its steps, versions and run history stay.

1. Click **New agent**, open the **Existing workflow** tab and click **Use this workflow** on it.
2. Check the name, product, role and instructions, choose the **First start rule** and click **Create agent**.

If the workflow was running, the agent starts active. Otherwise it shows **Not activated**.

## Delete an agent

Open the agent, then **Settings** → **Danger zone** → **Delete agent**, and type the agent's name to confirm.

The agent's role, instructions, start rules and shared memory are deleted. Its jobs stay under **Workflows**, paused, with their history. Published content and Calendar posts are not affected. This can't be undone. To stop an agent without deleting it, use **Pause agent**.

## FAQ

**Why is Run once greyed out?** The job has no **Trigger** step. Open the job in the workflow builder and add one. You also need to be able to manage the agent.

**Why is my agent paused after I changed its instructions?** Saving new instructions or a new product context pauses the agent, so a change never takes effect by surprise. Click **Activate agent** to start it again.

## Next steps
- [Build a workflow](/docs/automate/workflows)
- [Triggers and events](/docs/automate/triggers)
- [Choose your level of autonomy](/docs/automate/autonomy)
