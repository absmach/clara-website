---
title: Build your marketing team
description: Give agents a role and a set of jobs, and let them do your marketing on a schedule or when something happens.
order: 1
---
# Build your marketing team

This is how Clara works as an autonomous marketing department. You give an agent a role, such as "Social Manager", and it runs its jobs on its own: planning posts, answering comments, watching competitors, checking your website. You direct the work and approve what matters.

An agent has a name, a role, a goal and standing instructions. It has one or more jobs. Each job is a workflow, a list of steps with its own start rules. All the jobs of an agent share its instructions and what it has learned.

**Where to find it:** sidebar → **Agents**

Once active, an agent starts its jobs on a schedule or when something happens, and sends the results to you for approval.

> **Note:** An agent you create yourself isn't switched on. It shows **Not activated** until you click **Activate agent**. The one exception is **Set up your marketing team**, which activates its four agents for you (they still wait for your approval). An agent made from an **Existing workflow** that was already running also starts active. See [Set up and manage an agent](/docs/automate/agent-setup).

## Set up your marketing team in one click

If you are an organization admin, the **My agents** tab can show a box called **Your marketing team**. It offers four agents together: Content Writer, Social Manager, Search Visibility and Competitor Analyst.

1. Open **Agents**. In **Your marketing team**, read the checklist. It asks you to add your website or product knowledge, and to connect a publishing channel. Click an item to go and do it.
2. When the checklist is done, the box lists the agents it will create. Click **Set up your marketing team**.
3. Clara creates and activates the agents, then opens the **Calendar** with a first plan.

<!-- CLIP: automate/team-setup — click Set up your marketing team and watch the four agents appear -->

Everything waits for your approval until you change it. Clara skips Search Visibility if you haven't added a website, and says so. Agents you already have are not created twice. Click the **x** in the corner to dismiss the box.

The agents start working right away: they plan, watch competitors and draft, but nothing is published without your approval.

## See your agents

The **Agents** page has two tabs, **My agents** and **Agent library**.

**My agents** lists the agents you have, as cards or as a table. Use **Search agents…** to find one by name. Use the status filter to show **All statuses**, **Active**, **Paused** or **Not activated**. The cards and table switch changes the view.

The table has the columns **Name**, **Role**, **Jobs**, **Status**, **Next run**, **Goal** and **Actions**. A card shows the same, with a link to open the agent.

An agent is **Active** when you have activated it and at least one job is running. It is **Paused** when you have stopped it, and **Not activated** when nothing is published yet.

## Look through the agent library

The library holds ready-made agents. Each one comes with jobs that already have steps and start rules.

1. Open **Agents**, then the **Agent library** tab.
2. Use **Find an agent…** to search, or the category list (**All categories**, **Content**, **Social**, **Research**) to narrow it down.
3. Click **Preview** on a card. A window shows each job of the agent. For each job you see **When** it starts, **What it does**, **You get** and **What needs you**. A **Needs:** line lists what must be connected first.
4. Click **Close preview**, or **Set up agent** to start setting it up.

<video src="/assets/docs/automate/agent-library-preview.mp4" poster="/assets/docs/automate/agent-library-preview.jpg" autoplay muted loop playsinline aria-label="The Agent library: the cards scroll, Preview opens on Social Manager, the job Fill calendar gaps is selected, and the preview closes"></video>

The library has these agents:

- **Content Writer** (Content). Researches a topic from your product knowledge and public sources, and writes an article. One job: **Write an article**.
- **Social Manager** (Social). Plans your social posts each week, fills gaps in the calendar and adapts what you publish for your other channels. Jobs: **Plan the week**, **Fill calendar gaps**, **Repurpose what we publish**.
- **Competitor Analyst** (Research). Finds and watches your competitors, drafts a response when they make a move and sends a weekly digest. Jobs: **Find competitors**, **React to competitor moves**, **Weekly competitor digest**.
- **Search Visibility** (Research). Checks your website every week, lists the fixes that matter most and writes articles for topics you're missing. Jobs: **Weekly site check**, **Monthly content gap**.
- **Community Manager** (Social). Reads the comments and mentions on the posts Clara publishes, drafts replies and answers the safe ones under your autonomy settings. One job: **Reply to comments**.
- **Release Notes Writer** (Content). Turns your product changes into clear release notes. One job: **Write release notes**.
- **Briefing** (Research). Turns meeting transcripts you opted in into briefs, knowledge suggestions and planner input. One job: **Brief a meeting**.

Each card also shows what the agent needs, for example **Needs: A publishing channel connected**. Missing items never stop you creating the agent. The job that needs them waits until they are connected.

Each library card also has **Make a copy**. It creates your own editable copy of the agent, named like "Content Writer (copy)", and opens it. The copy starts with approval required for every action.

> **Note:** Only people who can edit content (Editor or Admin) see **New agent**, **Set up agent** and **Make a copy**. Viewers see "An editor can set up this agent."

## Create an agent in the New agent window

Click **New agent**. The window has four tabs.

### Describe it to Clara

1. In **Describe it to Clara**, type what you want taken off your plate. Say where the work happens and how often. For example: "Post a weekly roundup of our GitHub releases on LinkedIn every Friday".
2. Or click one of the examples: **Share weekly releases**, **Write helpful articles** or **Follow competitors**.
3. Clara may ask a question first, for example which GitHub repository to use for **Share weekly releases**. Answer it in the same chat. Then Clara answers with a proposal: a name, a role, a goal, instructions, the product, and each job with when it starts. If a job needs an account that isn't connected, a **Connect account** link appears next to it.
4. Click **Create agent**. Or click **Change something** and tell Clara what to change.

<video src="/assets/docs/automate/describe-agent.mp4" poster="/assets/docs/automate/describe-agent.jpg" autoplay muted loop playsinline aria-label="The New agent window on Describe it to Clara: the example Write helpful articles is clicked, Clara prepares the agent, and the proposal scrolls down to Create agent and Change something"></video>

The proposal ends with "Not activated · Approval required". The new agent is yours to edit, and it asks for approval before every action.

### Library

Search ready-made agents and click **Set up** on one. It opens the setup form from the next page.

### Build your own

1. Enter a **Name**, a **Role** and **Standing instructions** (at least 10 characters).
2. Click **Create agent**. Clara opens the workflow builder for the agent's first job, a blank job named **First job**.

Read [Build a workflow](/docs/automate/workflows) to fill in the job.

### Existing workflow

Turn a workflow you already have into an agent. Search for it and click **Use this workflow**. See [Set up and manage an agent](/docs/automate/agent-setup).

## FAQ

**Why is my new agent "Not activated"?** Agents you create from the library, by description or from scratch aren't switched on. Open the agent and click **Activate agent** when you are ready. Until then none of its jobs starts by itself. You can still run a job once to test it.

**What is the difference between an agent and a workflow?** A workflow is a list of steps. An agent is a role that owns one or more workflows, called jobs, and gives them shared instructions and memory. A workflow can also run on its own, without an agent.

**Why does a job say "Waits for…"?** The job needs something that isn't connected yet, for example a publishing channel, your website, or competitors. Connect it and the job can run. The agent itself was created normally.

**Will an agent publish without asking me?** Only if your autonomy settings allow it. Agents made with **Describe it to Clara**, **Make a copy** or **Set up your marketing team** start with approval required for every action. Agents you set up with **Set up agent**, **Build your own** or **Existing workflow** follow your organization's autonomy preset. On Autopilot they can publish without asking. See [Choose your level of autonomy](/docs/automate/autonomy).

**Can I have more than one agent from the same library template?** Yes. Use **Set up agent** again and give it a different name, for example one per product. The one-click team setup only creates agents you don't already have.

## Next steps
- [Set up and manage an agent](/docs/automate/agent-setup)
- [Build a workflow](/docs/automate/workflows)
- [Choose your level of autonomy](/docs/automate/autonomy)
