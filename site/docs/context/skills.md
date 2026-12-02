---
title: Skills
description: Save reusable instructions as skills, and use them in chats, plays and workflow steps.
order: 7
---
# Skills

A skill is a set of reusable instructions, such as "write release notes the way we do". Plays, chats and workflow steps can run a skill. Saving a skill makes it live at once. Your brand guidelines are always included on top. Agents can use skills too: add a skill step to an agent's job in the workflow builder. The ready-made agents don't use your skills until you add one.

**Where to find it:** sidebar → **Brand & knowledge** → **Skills**

Each skill is a card showing its status, version, a risk badge and where it came from. Click **View instructions** to read it, or **Use in chat** to start a chat with it.

Status can be **Live**, **Archived**, **Rejected** or **Not live**. The risk badge tells you what the skill's steps may do, from **Read** and **Analyze** to **Reversible**, **External** and **Destructive**.

## Build a skill in chat

1. Click **New skill**, then **Build a skill in chat**.
2. Finish the sentence "Create a skill for", for example "Create a skill for writing release notes for Acme Analytics", and answer Clara's questions.
3. Clara shows the skill as a card. Click **Add to my organization skills**.

## Upload a skill package

1. Click **New skill**, then **Upload a skill**.
2. Choose a `.zip` or `.md` file up to 50 MB. It must include a SKILL.md with a name and description, for example `release-notes/SKILL.md`. Click **Upload**.
3. In **Review before saving**, check the name, description and instructions. You can also set the content type, tags and **Allowed tools / connectors**.
4. Click **Save skill**. **Discard draft** drops it.

<video src="/assets/docs/context/skills-upload.mp4" poster="/assets/docs/context/skills-upload.jpg" autoplay muted loop playsinline aria-label="Clicking New skill, then Upload a skill, choosing release-notes-skill.zip, clicking Upload and then Save skill; the Release notes skill page opens with Source Uploaded and Status Live"></video>

## Import a skill from GitHub

1. Click **New skill**, then **Import from GitHub**.
2. Paste a public GitHub directory URL or a SKILL.md file URL, for example https://github.com/owner/repo/tree/main/path/to/skill.
3. Review the draft as above and click **Save skill**.

Nothing is saved from an upload or import until you click **Save skill**.

## Use a skill

- In any chat, click **Add skills** in the message box and pick one.
- In a play, open **More options** and choose **Additional skill**.

## Manage a skill

Open a skill with **View instructions**. **Export .zip** downloads it as a package, and anyone who can open the skill can do this.

People who manage the skill can also edit it or add a new version (**Edit / create version**, **Upload new version**, **Import new version from GitHub**), **Archive** it, restore an archived version with **Restore**, or delete a version or the skill. **Version history** lists every version. **Execution audit** lists when workflows ran the skill.

## Share a skill

A custom skill is private to its creator until you share it. Organization admins can always manage every skill.

1. Open the skill and find **People**.
2. Choose a **Person** and a **Role**.
3. Click **Grant access**. **Remove** takes access away.

<video src="/assets/docs/context/skills-share.mp4" poster="/assets/docs/context/skills-share.jpg" autoplay muted loop playsinline aria-label="On the Launch checklist skill page, choosing Jane Doe and the Viewer role under People and clicking Grant access; Jane Doe appears in the People list as a Viewer"></video>

- **Viewer** can read the skill and use it.
- **Manager** can also edit it and manage its people.

> **Note:** To create a skill you need the Editor role or be an organization admin. A skill you don't have access to doesn't appear.

## FAQ

**Can a skill publish things?** A skill is instructions. What it may do depends on the tools and connectors you allow and on your autonomy settings. See [Choose your level of autonomy](/docs/automate/autonomy).

## Next steps
- [Brand guidelines](/docs/context/brand)
- [Build your marketing team](/docs/automate/agents)
- [Home and New chat](/docs/chat/new-chat)
