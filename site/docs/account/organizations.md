---
title: Organizations
description: Create an organization, switch between organizations and change an organization's details and timezone.
order: 4
---
# Organizations

An organization is a workspace. It has its own products, people, connected accounts, brand guidelines and settings. You can belong to several organizations and switch between them.

**Where to find it:** the organization name at the top of the sidebar, and **Settings** at the bottom of the sidebar.

## Create an organization

1. Click the organization name at the top of the sidebar. The dialog **Organizations** opens.
2. Click **Create organization**.
3. Enter an **Organization name**, for example "Acme Corp".
4. Enter an **Organization identifier**, for example `acme-corp`. It is used in web addresses: lowercase letters, numbers and dashes only.
5. Optional: add a **Description**.
6. Click **Create**.

<video src="/assets/docs/account/org-create.mp4" poster="/assets/docs/account/org-create.jpg" autoplay muted loop playsinline aria-label="Opening the organization switcher, clicking Create organization, typing a name and identifier, clicking Create and landing in the new organization's first chat with &quot;Organization created.&quot;"></video>

**You should see:** "Organization created." You open the new organization. As its first admin, you start in Clara's first chat, which asks about your company.

> **Note:** The identifier must be unused. If it is taken you see "That organization identifier is already taken." There can be a limit on how many organizations one account may create: "You've reached the limit on organizations for this account."

## Switch organization

1. Click the organization name at the top of the sidebar.
2. In the **Organizations** dialog, click the organization you want. A check mark shows the current one.

<video src="/assets/docs/account/org-switch.mp4" poster="/assets/docs/account/org-switch.jpg" autoplay muted loop playsinline aria-label="Opening the organization switcher and choosing Acme Insights Inc; the page reloads in that organization"></video>

Clara reloads the page you were on inside the other organization. Your profile does not change.

## See all your organizations

The **Manage organizations** page lists every organization you belong to. Each row has **Open** and **Manage**. **Invitations** shows how many invitations are waiting for you, and **New organization** creates another one. Open it from the **Invitations** page with its **Organizations** button.

## Change organization details

1. Click **Settings** at the bottom of the sidebar. It opens **General**, titled **Organization details**.
2. Change **Organization name**, **Website** or **Description**.
3. Choose the **Timezone**. Schedules, the calendar and autopilot limits use it by default.
4. If you see **Image model**, choose the model Clara uses for images. Leave it on "Installation default" if you are unsure.
5. Click **Save changes**.

**You should see:** "Organization updated."

The URL identifier is shown but can't be edited. It stays the same when you rename the organization. For brand voice, use the **Brand guidelines** link at the bottom of the form. See [Brand guidelines](/docs/context/brand).

## What else is in Settings

The list on the left of **Settings** has **General**, **People & access**, **Autonomy** and **MCP & developer access**. See [People and roles](/docs/account/people), [Autonomy](/docs/automate/autonomy) and [Developer access](/docs/account/developer-access).

> **Note:** Only organization admins can edit settings. Others see "Only organization admins can edit settings." For everyone who is not an admin, **Settings** opens **Connectors** instead (tooltip: "Personal connections and workspace preferences").

## FAQ

**Can I change the identifier later?** No. You can rename the organization at any time, but the identifier in its web address stays the same. Create a new organization if you need a different one.

**Does switching organizations change my profile?** No. Your name, picture and password are the same everywhere. Products, people, brand guidelines and settings belong to each organization.

**Where do I change the timezone?** In **Settings** → **General** → **Timezone**. An agent, workflow or schedule that has its own timezone keeps it.

**I belong to only one organization. Do I see the switcher?** Yes. The organization name at the top of the sidebar always opens the **Organizations** dialog, where you can create another.

## Next steps
- [People and roles](/docs/account/people)
- [Your profile](/docs/account/profile)
- [Products](/docs/context/products)
