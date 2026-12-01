---
title: Set up and manage an agent
description: Set up an agent from the library, activate it, run a job once, and follow what it learns.
order: 2
---
# Set up and manage an agent

Setting up an agent means giving it standing instructions, choosing its jobs and deciding when they start. Activating it lets those jobs run on their own. This page covers the setup form, the agent's page and how to stop or delete an agent.

**Where to find it:** sidebar → **Agents** → **Agent library** → **Set up agent**

## Set up an agent from the library

1. Open **Agents**, then **Agent library**. Click **Set up agent** on a card. You can also click **Preview** first and then **Set up agent**.
2. Under **Set up** *the agent name*, check **Agent name** and choose a **Product context**. The agent then works from that product's knowledge and brand.
3. Optional: write a **Role (optional)**, for example "Writes and reviews our weekly LinkedIn posts".
4. In **Standing instructions**, describe the audience, the focus, the sources to use and what a good result looks like. You have up to 8000 characters. Every job of the agent follows these instructions, together with your brand guidelines and product knowledge.
5. Under **Jobs**, untick any job you don't want. Each job shows how it **Starts** and, if something is missing, **Waits for:** what it needs. You can add jobs later.
6. Choose when the jobs start:
   - For most agents, pick the **Timezone for scheduled jobs**. The jobs keep the times of the library agent, for example "Plan the week" every Monday at 09:00.
   - For agents with one job that runs on a cadence (Content Writer, Release Notes Writer), set a **First start rule**. Choose a **Cadence**: **Only when I run it**, **Every day**, **Every weekday**, **Every week** or **Custom** (a **Cron expression**). Then set the **Day**, **Start time** and **Timezone**.
7. Click **Create agent**.

<video src="/assets/docs/automate/agent-setup-form.mp4" poster="/assets/docs/automate/agent-setup-form.jpg" autoplay muted loop playsinline aria-label="Setting up a Social Manager agent: the Standing instructions are typed, the job Repurpose what we publish is unticked, Create agent is clicked and the new agent shows Not activated"></video>

If a **Before these jobs can work** box appears, it lists what is missing, with a link such as **Connect account**. You can still create the agent now. The jobs wait until the connection is done.

Click **Preview jobs** at any time to see what each job does before you create the agent.

Clara opens the new agent's page. It shows **Not activated**. A job marked to run once right away, such as **Find competitors**, starts a test run straight after you create the agent.

> **Note:** Posts the agent plans go on the Calendar and follow your autonomy settings. Unlike the one-click team, an agent from **Set up agent** follows your organization's preset. See [Choose your level of autonomy](/docs/automate/autonomy).

## Activate and pause an agent

1. Open the agent from **My agents**.
2. Read the **Overview** tab: **Status**, **Next run**, **Jobs**, **Role**, **Goal**, **Autonomy** and **Standing instructions**.
3. Click **Activate agent**. Clara publishes every job and switches on its start rules. A message says "Agent activated."
4. To stop the agent, click **Pause agent**. None of its jobs starts until you activate it again. Runs already in progress carry on.

<video src="/assets/docs/automate/agent-activate.mp4" poster="/assets/docs/automate/agent-activate.jpg" autoplay muted loop playsinline aria-label="A Social Manager agent page: Activate agent is clicked and Status changes to Active, then Pause agent is clicked and the Activate agent button returns"></video>

A job you paused on its own stays paused when you activate the agent, and Clara tells you how many jobs stay paused. Activating doesn't need every connection to be in place. A job without what it needs simply waits. Each job does need a **Trigger** step, and Clara names the job that doesn't have one.

> **Note:** You need the Editor role, access to every job of the agent and access to its product to manage an agent. Others can read it.

Other buttons in the page header: **Edit agent** changes the name, product, role, goal, how you measure the goal and the standing instructions. **Make a copy** creates an independent copy. After you save new instructions or a new product context, the agent is paused until you activate it again.

## Look around the agent's page

The agent's page has these tabs:

- **Overview**: the summary above, a **Results** scorecard (posts published, how many beat the channel's usual, medians for the last 4 and 12 weeks) and weekly **Reports**. Reports arrive on Monday morning when weekly reports are on.
- **Jobs**: every job, with its status, when it starts and its last run.
- **Activity**: the agent's runs, newest first.
- **Learning**: what the agent has learned.
- **Settings**: the autonomy summary and the **Danger zone**.

An agent has a **Comments** tab, with the comments it has found, when one of its jobs starts on comments. It has a **Meetings** tab when one of its jobs starts on meeting transcripts. Community Manager and Briefing have them, and so do copies of them that keep those jobs.

## Run a job once and open the draft

1. Open the agent and click the **Jobs** tab.
2. Find the job and click **Run once**. A message says "Run started. You can leave this page; Clara will keep working."
3. Open the **Activity** tab. The run appears at the top and updates by itself while it works.
4. When the run finishes, click **Open draft 1** (and **Open draft 2**, and so on) to read what it wrote. Click **Details & review** to open the run in the workflow.

<video src="/assets/docs/automate/agent-run-once.mp4" poster="/assets/docs/automate/agent-run-once.jpg" autoplay muted loop playsinline aria-label="The Content Writer agent: the Jobs tab with Run once, then the Activity tab where a run waiting for review shows, and Open draft 1 opens its draft"></video>

If the job already has a run waiting for your review, **Run once** shows "This trigger already has a run in progress. Open its activity to continue." Open the run from **Activity** and review it first.

**Run once** works even if the agent is not activated. Clara then publishes the job with its start rules off and runs it once. The agent stays inactive, so nothing else runs. If a job has no **Trigger** step, **Run once** is disabled and says "Add a Trigger step to this job first".

On a run, a line such as "Used 3 lessons" links to the **Learning** tab. It tells you how many of the agent's lessons it applied in that run.

## Manage the jobs

On the **Jobs** tab, each job has these buttons:

- **Run once** starts one run now.
- **Pause job** stops only this job. **Resume job** starts it again.
- **Remove from agent** takes the job out of the agent. It keeps its history and stays under **Workflows**.
- **Edit start rules** shows its start rules. Click **Add start rule** to add one, or the pencil to change one. A start rule has a **Name**, optional **Instructions for this run (optional)**, **Repeats** (**On demand**, **Daily**, **Weekdays**, **Weekly**, **Custom**), the **Day**, **Start time** and **Timezone**. Click **Save start rule**. **Disable rule** and **Enable rule** switch a rule off and on without deleting it. When the job has more than one rule, **Run once with this brief** runs just that rule.
- Click the job's name to open it in the workflow builder. See [Build a workflow](/docs/automate/workflows).

Each job also has a short **What this job does** summary. Click **Add job** at the top to give the agent more work. Choose **Build a new workflow** and a **Job name**, then **Create and open builder**. Or choose **Use an existing workflow** and click **Move into agent**.

Different start rules let one job run with different instructions, for example one brief on Mondays and another on Fridays. To start a job from an event or another app instead, see [Triggers and events](/docs/automate/triggers).

## Teach the agent: the Learning tab

The **Learning** tab holds what the agent uses to do better next time.

- **Lessons** come from your published posts' results. **Refresh lessons** asks Clara to update them now. Clara also updates them every week. A line says "Not enough results yet" until enough posts have enough reach.
- To add your own, write a short sentence under **Add a lesson**, choose a **Type** (**No direction**, **Do more**, **Do less**) and click **Add**. Example: "Posts with a customer quote do better" with **Do more**.
- **Preferences** list what people changed or rejected in the agent's drafts. Edit a draft before approving it, or reject it with a reason, and Clara remembers it.
- **For every agent** holds brand facts and topics to avoid that every agent reads. Organization admins can change them.
- **Retired patterns** are topics, formats or posting times the agent stops using because they did worse than usual. Click **Restore** to bring one back. To retire one yourself, use **Retire a pattern**.
- **Recent changes** is a log of what changed and when.

Next to each lesson you can click **Edit text**, **Disable** or **Delete**.

<video src="/assets/docs/automate/agent-learning.mp4" poster="/assets/docs/automate/agent-learning.jpg" autoplay muted loop playsinline aria-label="The Learning tab: a lesson is typed under Add a lesson, Type is set to Do more, Add is clicked and the lesson appears in Lessons with a Do more label"></video>

## Turn a workflow into an agent

You can promote a workflow that already works. Its steps, versions and run history stay. It becomes the agent's first job.

1. Click **New agent**, then the **Existing workflow** tab.
2. Search for the workflow and click **Use this workflow**.
3. Under **Create agent from** *the workflow name*, check the **Agent name**, **Product context**, **Role (optional)** and **Standing instructions**.
4. Choose the **First start rule**, then click **Create agent**.

If the workflow was running, the agent starts active and keeps running. Otherwise it shows **Not activated**.

## Delete an agent

1. Open the agent, then the **Settings** tab.
2. Under **Danger zone**, click **Delete agent**.
3. Type the agent's name to confirm.

The agent's role, instructions, start rules and shared memory are deleted. Its jobs stay under **Workflows**, paused, with their history. Published content and Calendar posts are not affected. This can't be undone. To stop an agent without deleting it, click **Pause agent** instead.

## FAQ

**How do I stop an agent without deleting it?** Open the agent and click **Pause agent**. None of its jobs starts until you activate it again. To stop one job, click **Pause job** on the **Jobs** tab.

**Can I change when a job runs?** Yes. On the **Jobs** tab click **Edit start rules**, then change the rule or add another one.

**What does "Used N lessons" mean on a run?** It is how many of the agent's lessons it applied in that run. Click it to see the lessons on the **Learning** tab.

**What happens to my workflow if I delete the agent?** Nothing is lost. The workflow stays under **Workflows**, paused, with its steps and history.

**Why is Run once greyed out?** The job has no **Trigger** step. Open the job in the workflow builder and add one. You also need to be able to manage the agent to see the button at all.

**Why is my agent paused after I changed its instructions?** Saving new instructions or a new product context pauses the agent, so a change never takes effect by surprise. Click **Activate agent** to start it again.

## Next steps
- [Build a workflow](/docs/automate/workflows)
- [Triggers and events](/docs/automate/triggers)
- [Choose your level of autonomy](/docs/automate/autonomy)
