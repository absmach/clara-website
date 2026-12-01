---
title: Troubleshooting and FAQ
description: Fix the most common problems with signing in, invitations, connections, publishing, schedules and permissions.
order: 1
---
# Troubleshooting and FAQ

Find the message you see, or the thing that did not happen, and follow the fix. Messages are quoted exactly as Clara shows them.

**Where to find it:** this page.

## Signing in

**"Incorrect identifier or password."** The email, username or password is wrong. Check for a typo, then use **Forgot password?** if you are unsure. See [Sign in, sign up and password reset](/docs/account/sign-in).

**"Too many failed login attempts. Wait *the time shown* before trying again with your existing password."** Wait the time shown, then try again.

**"Sign-in is temporarily unavailable. Please try again shortly."** Clara could not check your details just now. Wait a minute and try again.

**"That link may have expired or already been used. Request a new one from your profile."** Your password reset link is old or was already used. Open **Forgot password?** on the **Log in** page and send a new link.

**"That verification link is invalid or has already been used."** The link in the email was already used, or it is not the full link. Copy the whole link from the email and try again. If it still fails, ask your organization admin.

**There is no Sign up button.** Sign-up is closed for your Clara setup. Ask an administrator to create an account for you.

## Invitations

**"Verify your email to accept this invitation."** Open the welcome email Clara sent you and click the link, then accept again.

**"This invitation could not be accepted. It may no longer be available."** The invitation expired, was revoked or was already used. Ask an admin to send a new one. See [Accept an invitation](/docs/account/invitations).

**"Your invitation was sent to *your email address*. Use that address to see it."** You are creating an account. Use the address the invitation went to so the invitation shows up.

## Connections that stopped working

Connected accounts live under **Connectors** in the sidebar.

**A social account shows the badge "Needs reconnecting".** The account's access expired or was removed. Open the connector, find the account row and click **Reconnect**. Sign in again and approve.

**A connector shows "*The tool* needs to be reconnected before Clara can use it."** Open the connector and click **Reconnect**. Then open the more options menu and click **Verify connection**.

<!-- CLIP: help/reconnect-verify — opening a non-social connector with the red reconnect notice, clicking Reconnect and then Verify connection from the more options menu (optional) -->

**"*The tool* wasn't connected: the login was cancelled or declined."** You closed the sign-in window or clicked cancel. Start the connection again and approve it. LinkedIn, X and Mastodon show a similar message.

**"*The tool* wasn't connected: the sign-in took longer than 10 minutes. Connect again."** The sign-in timed out. Start again and finish within 10 minutes.

**"Google didn't grant everything it needs. Connect again and allow every permission listed."** Tick every permission box on Google's screen when you reconnect.

## Publishing did not happen

Open **Calendar** and look at the card. A status of **Failed** or **Blocked** has a reason line. Common reasons:

**"A tool this post needs is turned off on the *channel* connection. Turn it on in Connectors."** Open that connector and turn the tool on.

**"Reconnect this account before trying again."** The account's access ended. Reconnect it under **Connectors**, as above.

**"The profile owner has paused publishing. Ask them to authorize it in Connectors."** The owner of that personal profile opens it in **Connectors** and clicks **Authorize publishing**. Saving a profile does not turn publishing on.

**The item says "Needs approval".** A person has to approve it first. See [Review and share your work](/docs/publish/review-and-approvals).

**"The draft changed since it was approved. Open it to review."** Someone edited the draft after approval. Open it, review it and approve it again.

**"An action may have completed. Review its execution before retrying."** Clara could not tell whether the post went out. Check the channel before you retry, so you don't post twice.

## Nothing ran on schedule

Check these in order:

1. **Workflow status.** Open the workflow. "Draft · Not running yet" means it was never activated: click **Activate**. "Paused · Automatic runs are stopped" means it is paused.
2. **Agent status.** An agent that shows **Not activated** does nothing. Open it and click **Activate agent**. Saving new instructions or a new product context pauses the agent until you activate it again.
3. **Autopilot.** In **Settings** → **Autonomy**, check whether **Pause autopilot** is on ("Autopilot is paused. Automatic items stay on the calendar and wait for you to resume."). Click **Resume autopilot**.
4. **Calendar.** **On hold: agent paused** and **Missed while paused** mean the agent or autopilot was paused when the item was due.
5. **Autonomy limits.** Look at **Quiet days**, quiet hours and **Skip automatic items more than this many minutes late**. Items later than that are skipped.
6. **Timezone.** A schedule with its own timezone does not follow the organization's. Check both.
7. **Connections.** A job that needs a connected channel shows "Waits for..." until you connect it.

See [Autonomy](/docs/automate/autonomy) and [Agents](/docs/automate/agents).

## A workflow or agent can't be started

**Errors above the workflow canvas.** Clara lists what to fix, such as steps connected in a circle, or a job with no start. A workflow with no start says "Add a Trigger step so Clara knows when to start this workflow." On an agent's job, **Run once** is greyed out with "Add a Trigger step to this job first". Add a **Trigger** step, then activate again.

## Buttons are greyed out

**"You have view-only access. Ask an organization admin for the Editor role to do this."** Your role is Viewer. An admin can change it. See [People and roles](/docs/account/people).

**"Only organization admins can do this."** The action is for admins only, for example changing settings or connecting accounts.

## Developer tokens

**An app using a token stopped working.** The token expired or was revoked. Create a new one. See [Developer access](/docs/account/developer-access).

**"That token was not found."** It was already removed. Reload the list.

## FAQ

**Where do I see what Clara did on its own?** In **Settings** → **Autonomy**, the **Decision log** lists what Clara did automatically. For one agent, open it and use its **Activity** tab.

**Where do I get help?** For questions about your organization's setup, such as access, roles or connected accounts, ask your organization admin. For anything else, [contact the Clara team](/contact/) and choose **Support** as the topic. Include the exact message you saw and the page you were on.

**A page shows an error I don't see here. What now?** Reload the page. If it comes back, copy the message and [contact the Clara team](/contact/) with it.

## Next steps
- [Sign in, sign up and password reset](/docs/account/sign-in)
- [People and roles](/docs/account/people)
- [Autonomy](/docs/automate/autonomy)
- [Review and share your work](/docs/publish/review-and-approvals)
