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

While the line under the workflow's name says "Active · You have draft changes", the older version keeps running until you click **Apply changes**.

> **Note:** If you edit a workflow and nothing changes in its runs, you saved the draft but did not publish it. Click **Apply changes**.

## Create a workflow

The **Workflows** page lists every workflow, with search and status filters. A workflow that belongs to an agent shows "Part of" and the agent's name. **Published** in the filter includes both active and paused workflows.


**New workflow** creates a workflow and opens it on its canvas. It has three tabs: **Overview**, **Workflow** (the canvas) and **Activity**.

> **Note:** Only Editors and Admins can create workflows.

## Build with Clara

The quickest way to start is to describe what you want.

1. On the **Workflow** tab, click **Build with Clara** (or **Describe your workflow** on an empty canvas).
2. Type your request, for example "Every Monday, research a topic about website analytics, write a LinkedIn post and ask me to review it".
3. Clara designs the steps on the canvas. Keep chatting to change them: "Add a wait of two days before the review."
4. Check every block, then click **Save** and **Activate** (or **Publish job** for an agent's job).

<video src="/assets/docs/automate/workflow-build-with-clara.mp4" poster="/assets/docs/automate/workflow-build-with-clara.jpg" autoplay muted loop playsinline aria-label="A new workflow: Build with Clara is opened, the request is typed, Clara designs a Trigger, Generate content and Human review, then Save and Activate are clicked and the header reads Active"></video>

Clara may ask a question first. The canvas changes only when Clara has a design, and nothing is saved until you click **Save**.

## Build by hand

1. Add blocks from the **Building blocks** list by clicking or dragging them onto the canvas.
2. Connect them by dragging from the dot on the right of a block to the next block.
3. Click a block to edit it in **Step details**. **Remove node** deletes the block and its connections after you confirm.
4. Click **Save**.

To remove a connection, hover over it and click the bin icon.

Every workflow needs a **Trigger** block. It decides how the workflow starts. See [Triggers and events](/docs/automate/triggers). If something is wrong, a message above the canvas says what, for example "Some steps are connected in a circle." Fix it before you activate.

### The building blocks

The blocks fall into groups:

- **Trigger**: how the workflow starts.
- **AI & content**: **Research & angle**, **Generate content** (grounded in your product knowledge and brand), **Review and revise** (checks a draft and revises it within a fixed limit), **Decide** (chooses a branch or fills declared parameters), **Skill** (reusable specialist instructions), **Recall** and **Remember** (read and save the workflow's lessons and run summaries), **Human review** and **Plan publication** (puts a draft on the Calendar under your autonomy settings).
- **Actions**: **Notify team**, **Run campaign**, **Sync knowledge** and **Connector** (read from or act in an external system).
- **Research & SEO**: competitor scraping, **Find competitors** (suggests competitors for you to approve), media discovery, **SEO audit**, **Search Console sync**, **SERP check** and **SEO report**.
- **Control flow**: **Condition** (branch on a rule), **Wait** and **For each**.

The Community Manager's job also uses a **Reply to a comment** block, which isn't in the list.

> **Note:** **Plan publication** puts a draft on the Calendar. What happens next follows your [autonomy settings](/docs/automate/autonomy): the post can wait for approval or go out by itself.

## Add a wait

Add a **Wait** block between two blocks and set **Days**, **Hours**, **Minutes** and **Seconds** in **Step details**, then save. The workflow pauses at this step and carries on later. A wait can last up to 30 days.

<video src="/assets/docs/automate/workflow-wait-block.mp4" poster="/assets/docs/automate/workflow-wait-block.jpg" autoplay muted loop playsinline aria-label="A workflow with Trigger, Generate content and Human review: a Wait block is dragged onto the canvas, connected between Generate content and Human review, 2 is typed in Days and Save is clicked; the block reads Waits 2 days"></video>

## Repeat an action for a list of items

A **For each** block does one action for every item in a list, for example one post per product.

1. In **Items (JSON array)**, enter the list, for example `["acme-analytics", "acme-insights"]`. **Use example** fills in a sample.
2. Set **Maximum items** (1 to 100) and **Concurrency** (1 to 10, how many run at once).
3. Choose the **Action for each item**: **Generate content**, **Sync knowledge** or **Connector**. Other blocks can't go inside a loop.
4. In **Action configuration (JSON object)**, write `{{item}}` where the current item goes. `{{item.field}}` picks a field of an item, and `{{index}}` is its position. Example: `{"type": "linkedin", "product_slug": "{{item}}", "description": "A post about {{item}}"}`.

## Ask a person to approve a draft

Add a **Human review** block after the step that writes the draft. The run stops there until someone decides.

1. On the workflow's **Activity** tab, open the draft under **Draft reviews** and read it.
2. Decide:
   - **Approve draft** lets the run go on.
   - **Revise with feedback** asks Clara to rewrite it using your **Feedback**. It is reviewed again, up to five times.
   - **Reject draft** leaves this draft out while the run goes on.
   - **Reject and stop the run** ends the run and closes its other waiting drafts.

<video src="/assets/docs/automate/workflow-draft-reviews.mp4" poster="/assets/docs/automate/workflow-draft-reviews.jpg" autoplay muted loop playsinline aria-label="The workflow Activity tab with a draft under Draft reviews: Approve draft is clicked and the draft shows as approved"></video>

> **Note:** Approving a draft does not publish it. Add a **Plan publication** step after the review to put it on the Calendar.

## Run, pause and follow a workflow

- **Run once** starts one run now. It needs a published version, or the workflow must be a job of an agent. It is disabled while a run is in progress.
- **Pause** stops automatic runs. For a standalone workflow, click **Activate** to start it again. For an agent's job, click **Resume**.
- The **Activity** tab lists each run and how far it got. **Clear history** removes finished runs.

## Give a teammate access to one workflow

Organization admins can always open every workflow. To give someone else access:

On the **Overview** tab, under **People**, click **Manage access**, choose a **Person** and a **Role**, then click **Grant access**. A **Viewer** can read the workflow. A **Manager** can also edit it, run it and manage its people. **Remove** takes access away.

## FAQ

**Why didn't my edit change what runs?** You saved the draft but didn't publish it. Click **Apply changes** (or **Activate** or **Publish job** the first time).

**Can I run a workflow without waiting for its schedule?** Yes. **Run once** starts one run now and doesn't change the schedule.

**Can a workflow run without an agent?** Yes. A standalone workflow has its own trigger and its own **Activate** button. You can turn it into an agent's first job later. See [Set up and manage an agent](/docs/automate/agent-setup).

## Next steps
- [Triggers and events](/docs/automate/triggers)
- [Set up and manage an agent](/docs/automate/agent-setup)
- [Choose your level of autonomy](/docs/automate/autonomy)
