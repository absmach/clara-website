---
title: Build a workflow
description: Build the steps behind an agent's job, or an automation of your own, and learn the difference between a draft and the version that runs.
order: 3
---
# Build a workflow

A workflow is a list of steps that Clara carries out, such as "research a topic, write a post, ask a person to review it, put it on the Calendar". A workflow either runs as a job of an agent or on its own. You build it on a canvas, or you describe it to Clara and Clara builds it for you.

**Where to find it:** sidebar → **Workflows**

## Draft and published: read this first

Every workflow has two states of its steps.

- The **draft** is what you see and edit on the canvas. Saving stores your changes as the draft. Nothing that runs is affected.
- The **published** version is the one that actually runs: on its schedule, when an event happens, or when you click **Run once**.

You change what runs by publishing the draft. The button that does it has a different name depending on the workflow:

- On a standalone workflow that isn't running yet, it reads **Activate**.
- On a job of an agent that isn't published yet, it reads **Publish job**.
- Once the workflow runs, it reads **Apply changes**. It only appears when the draft differs from what runs.

The line under the workflow's name tells you where you are:

- "Draft · Not running yet": nothing is published.
- "Active · Following its start rules": the workflow runs, and the draft matches it.
- "Active · You have draft changes": the workflow runs the older version until you click **Apply changes**.
- "Paused · Automatic runs are stopped".

> **Note:** If you edit a workflow and nothing changes in its runs, you saved the draft but did not publish it. Click **Apply changes**.

## See your workflows

The **Workflows** page lists every workflow, as cards or as a table. Use **Search workflows…** to find one. The status filter offers **All statuses**, **Active**, **Published**, **Paused** and **Drafts**. **Published** includes both active and paused workflows. A second filter shows the workflows of one agent.

The table has the columns **Name**, **Agent**, **Status**, **How it starts**, **Last run**, **Updated** and **Actions**. A workflow that belongs to an agent shows "Part of" and *the agent name* with a link. With no workflows yet, the page says "Create your first workflow".

## Create a workflow

1. Click **New workflow**.
2. In **Workflow name**, enter a name, for example "Weekly LinkedIn post". Add a **Description** if you like. **Workflow details** reopens this form later.
3. Click **Create and build workflow**.

The workflow opens on its canvas. It has three tabs: **Overview**, **Workflow** and **Activity**.

> **Note:** Only Editors and Admins can create workflows. For others, **New workflow** is disabled and says "You have view-only access. Ask an organization admin for the Editor role to do this."

## Build with Clara

The quickest way to start is to describe what you want.

1. On the **Workflow** tab, click **Build with Clara**. On an empty canvas you can click **Describe your workflow** instead.
2. A panel opens with "Tell me what you want to automate." Type your request, for example "Every Monday, research a topic about website analytics, write a LinkedIn post and ask me to review it". Press Enter to send, Shift+Enter for a new line, and the up and down arrows to bring back earlier messages.
3. Clara designs the steps on the canvas and says "I've updated the canvas." Keep chatting to change them: "Add a wait of two days before the review."
4. Check every block. Click one to see its settings.
5. Click **Save**, then **Activate** (or **Publish job** for an agent's job).

<video src="/assets/docs/automate/workflow-build-with-clara.mp4" poster="/assets/docs/automate/workflow-build-with-clara.jpg" autoplay muted loop playsinline aria-label="A new workflow: Build with Clara is opened, the request is typed, Clara designs a Trigger, Generate content and Human review, then Save and Activate are clicked and the header reads Active"></video>

Clara may ask you a question first. Answer it in the same panel. The canvas changes only when Clara has a design for you, and nothing is saved until you click **Save**.

## Build by hand

1. In the **Building blocks** list on the left, click a block to add it, or drag it onto the canvas. Click **Blocks** to show the list again if you collapsed it.
2. Connect blocks: drag from the dot on the right side of a block to the next block. To remove a connection, hover over it and click the bin icon.
3. Click a block to edit it in the **Step details** panel. **Remove node** deletes the block and its connections after you confirm.
4. Use the zoom buttons and **Fit workflow** to see the whole canvas, and **Tidy layout** to rearrange the blocks in a neat grid.
5. Click **Save**.

Every workflow needs a **Trigger** block. It decides how the workflow starts. See [Triggers and events](/docs/automate/triggers).

If something is wrong, a message appears above the canvas in plain words, for example "Some steps are connected in a circle." Fix it before you activate.

### The building blocks

**Triggers**
- **Trigger**: start manually, on a schedule, from a webhook or on an event.

**AI & content**
- **Research & angle**: research current sources and select a shared angle.
- **Generate content**: write a draft grounded in your product knowledge and brand.
- **Decide**: choose a branch or fill declared parameters.
- **Review and revise**: check a draft and revise within a fixed limit.
- **Plan publication**: put a draft on the Calendar under your autonomy settings.
- **Recall**: read this workflow's product lessons and preferences.
- **Remember**: save a short run summary to this workflow's memory.
- **Human review**: approve a draft or request a revision with feedback.
- **Skill**: apply reusable specialist instructions.

**Actions**
- **Notify team**: notify the people sharing this workflow in Clara.
- **Run campaign**: create or advance a marketing campaign.
- **Sync knowledge**: refresh an approved knowledge source.
- **Connector**: read from or act in an external system.

**Research & SEO**
- **Competitor scrape**: collect competitor pages for a product.
- **Media discovery**: find publications and communities to reach.
- **Find competitors**: suggest competitors for you to approve.
- **SEO audit**: audit a website's search visibility.
- **Search Console sync**: pull a website's Google Search Console data.
- **SERP check**: check where a domain ranks in search results.
- **SEO report**: build the report for an SEO audit.

**Control flow**
- **Condition**: send the work down one path or another based on a rule you set.
- **Wait**: resume after a delay.
- **For each**: do the same action for every item in a list (up to 100).

The Community Manager's job also uses a **Reply to a comment** block, which isn't in the list.

> **Note:** **Plan publication** puts a draft on the Calendar. What happens next follows your [autonomy settings](/docs/automate/autonomy): the post can wait for approval or go out by itself.

## Add a wait

1. Add a **Wait** block between two blocks.
2. In **Step details**, enter **Days**, **Hours**, **Minutes** and **Seconds**. For two days, enter 2 in **Days**.
3. Click **Save**.

The workflow pauses at this step and carries on later. A wait can last up to 30 days.

<video src="/assets/docs/automate/workflow-wait-block.mp4" poster="/assets/docs/automate/workflow-wait-block.jpg" autoplay muted loop playsinline aria-label="A workflow with Trigger, Generate content and Human review: a Wait block is dragged onto the canvas, connected between Generate content and Human review, 2 is typed in Days and Save is clicked; the block reads Waits 2 days"></video>

## Repeat an action for a list of items

A **For each** block does one action for every item in a list, for example one post per product.

1. Add a **For each** block.
2. In **Items (JSON array)**, enter the list, for example `["acme-analytics", "acme-insights"]`. Click **Use example** to fill in a sample.
3. Set **Maximum items** (1 to 100) and **Concurrency** (1 to 10, how many run at once).
4. Under **Action for each item**, choose **Generate content**, **Sync knowledge** or **Connector**. Other blocks can't go inside a loop.
5. In **Action configuration (JSON object)**, fill in the action. Write `{{item}}` where the current item goes. `{{item.field}}` picks a field of an item, and `{{index}}` is its position. Example: `{"type": "linkedin", "product_slug": "{{item}}", "description": "A post about {{item}}"}`.

## Ask a person to approve a draft

Add a **Human review** block after the step that writes the draft. The run stops there until someone decides.

1. Open the workflow and click the **Activity** tab. Waiting drafts appear under **Draft reviews**.
2. Click the draft's name to read it. Optionally type **Feedback**.
3. Click **Approve draft** to let the run go on. Click **Revise with feedback** to ask Clara to rewrite it. It is reviewed again afterwards, up to five times.
4. Click **Reject draft** to leave this draft out while the run goes on. Click **Reject and stop the run** to end the run and close its other waiting drafts.

<video src="/assets/docs/automate/workflow-draft-reviews.mp4" poster="/assets/docs/automate/workflow-draft-reviews.jpg" autoplay muted loop playsinline aria-label="The workflow Activity tab with a draft under Draft reviews: Approve draft is clicked and the draft shows as approved"></video>

> **Note:** Approving a draft does not publish it. Add a **Plan publication** step after the review to put it on the Calendar.

## Run, pause and follow a workflow

- **Run once** starts one run now. It needs a published version, or the workflow must be a job of an agent. It is disabled while a run is in progress.
- **Pause** stops automatic runs. For a standalone workflow, click **Activate** to start it again. For an agent's job, click **Resume**.
- The **Activity** tab lists each run, what started it and how far it got. **Clear history** removes finished runs.

## Give a teammate access to one workflow

Organization admins can always open every workflow. To give someone else access:

1. Open the workflow and the **Overview** tab.
2. Under **People**, click **Manage access**.
3. Choose a **Person** and a **Role**, then click **Grant access**. A **Viewer** can read the workflow. A **Manager** can also edit it, run it and manage its people.
4. Click **Remove** next to a person to take their access away.

## FAQ

**Why didn't my edit change what runs?** You saved the draft but didn't publish it. Click **Apply changes** (or **Activate** or **Publish job** the first time).

**Can I run a workflow without waiting for its schedule?** Yes. Click **Run once**. It starts one run now and doesn't change the schedule.

**How many items can a For each handle?** Up to 100 items, with up to 10 running at the same time.

**How long can a Wait last?** Up to 30 days.

**How do I give a teammate access to one workflow?** Open the workflow's **Overview** tab and use **People** → **Manage access**.

**Can a workflow run without an agent?** Yes. A standalone workflow has its own trigger and its own **Activate** button. You can turn it into an agent's first job later. See [Set up and manage an agent](/docs/automate/agent-setup).

## Next steps
- [Triggers and events](/docs/automate/triggers)
- [Set up and manage an agent](/docs/automate/agent-setup)
- [Choose your level of autonomy](/docs/automate/autonomy)
