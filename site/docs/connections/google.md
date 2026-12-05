---
title: Google
description: Sign in to Google once and choose which services Clara may use: Search Console, Analytics, Ads, Gmail, Calendar, YouTube and Drive. Google Meet transcripts connect from the Briefing agent.
order: 3
---
# Google

One Google sign-in connects every Google service Clara can use. Google Meet is the exception: each person connects it from the Briefing agent (see [Google Meet](#google-meet) below). You tick the services you want. Each service asks Google only for its own permissions, and nothing is ticked by default. Connecting never changes anything in Google by itself. Clara sends email only when a person approves a media pitch.

**Where to find it:** sidebar → **Organization connections** → **Google** card (at the top of **All connectors**)

Only organization admins can connect Google. Others can see what is connected unless an admin limited the connector to chosen people.

## Connect Google

1. Open the **Google** card and click **Connect**. If the button reads **Setup required**, the Google application isn't set up yet (see below).
2. Tick the services Clara may use. **Gmail**, **Google Calendar** and **YouTube** are under **Other Google services**. **Google Drive** appears only when it is switched on for your Clara.
3. Click **Connect Google**, sign in and approve the permissions Google shows.

Each ticked service gets its own card. To add a service later, click **Connect** again and tick it. **Remove** drops only that service. If a service says **Permission required**, the sign-in doesn't include it yet: connect again and tick it. **Reconnect required** means access expired. **Provider unavailable** means Google can't be reached right now, so try again later. **Choose Ads customer** means you still need to pick the Ads account (see Google Ads below).

<!-- CLIP: connections/google-connect-dialog — Click the Google card, click Connect, tick Search Console, stop before clicking Connect Google -->

> **Note:** Google may show an "app isn't verified" screen or limit which accounts can sign in. That depends on Google's review of the app, and Clara can't change it. If Google asks you to choose a YouTube channel, choose the one you want.

If the dialog says "Google connection setup is required. Ask your Clara operator to configure Google's application and pilot access.", the person who runs your Clara has to set it up first.

## Search Console and Analytics

Search Console shows how your website does in Google search. Google Analytics 4 shows visits and signup events. Clara reads both to inform the next draft.

1. Connect Google with **Search Console** ticked and open the **Google Search Console** card.
2. Under **Websites**, click a website you have audited and choose the Search Console property it reads its numbers from. Until you do, it says "No property selected".

If an older connection says "Reconnect to turn on speed tests.", click **Reconnect** to give Clara the extra permission it needs.

## Google Ads

Clara reads your advertising costs and can prepare campaigns. Spending always needs a separate approval in **Advertising**.

1. Connect Google with **Google Ads** ticked and open the **Google Ads** card.
2. Click **Find accessible Ads accounts**. For a manager account, click **Browse customers**, then **Use this customer** on the account Clara should use.

Selecting an account only reads its details. It doesn't create or start a campaign. For what a Google Ads campaign from Clara can contain, see [Advertising](/docs/publish/advertising#what-each-platform-can-run).

## Gmail

Clara searches only what you choose, as the connected account. Email is never added to your shared knowledge.

1. On the **Gmail** card, under **What Clara may search**, click **Choose**.
2. Pick **Only these labels** and tick them, or **All mail except spam and trash**. Optionally narrow it with a Gmail search such as `-category:promotions newer_than:2y`.
3. Click **Save**.

**Stop searching** takes the permission back. Under **Options**, **Gmail drafts** lets Clara create drafts in your Drafts folder. It never sends them: a person sends each draft from Gmail. The one email Clara sends is a media pitch, after a person approves it.

<!-- CLIP: connections/gmail-search-scope — On the Gmail card, click Choose, pick Only these labels, tick two labels, click Save -->

## Google Calendar

Add a calendar under **Key dates** on the **Google Calendar** card. Its launches, events and holidays show on Clara's **Calendar** for the next 90 days. Clara adds deadlines and reminders only to these calendars, after approval, and only where the account can write.

## YouTube

On the **YouTube** card, under **Options**, **YouTube insights** lets Clara read channel statistics, videos and comments. **YouTube replies** lets Clara post a reply you approved. Each needs **Turn on**.

## Google Drive

Clara reads only the files you pick when you connect, and treats them as knowledge. (Folders apply only to older connections that were given broad Drive access.) See [Knowledge sources](/docs/context/knowledge-sources).

1. Connect Google with **Google Drive** ticked, open the **Google Drive** card and click **Choose files in Google Drive** under **Selected files**.
2. In Drive, select the files and choose **Open with Clara**.
3. Choose the **Clara workspace** and click **Check selected files**. Only workspaces where you are an admin and the connected Google account matches are offered. You can add up to 20 files at a time.
4. Choose **Knowledge for**: **Organization** or a product you manage, then click **Add these files**.

**Remove selection** stops Clara reading a file. Clara saves its own output to My Drive only after approval.

<!-- CLIP: connections/drive-add-selected-files — On the Add selected Drive files to Clara page, choose the workspace, click Check selected files, then Add these files -->

## Google Meet

Clara can read the transcript of a Google Meet meeting after it ends, and the **Briefing** agent turns it into a brief. Clara never joins a call. You need a Google Workspace account, and transcription has to be turned on during the meeting. Personal Gmail accounts can't be used.

Each person connects their own Workspace account from the Briefing agent, and Clara reads only that person's meetings.

1. Set up **Briefing** from the **Agent library** (see [Set up and manage an agent](/docs/automate/agent-setup)), then open its **Meetings** tab.
2. Click **Connect Google Meet** and sign in with your Workspace account. Clara asks only to read Meet and Calendar. It uses Calendar to match meetings to their titles.
3. Under **Meetings Clara may read**, choose what Clara may read, then click **Save preferences**.
4. Click **Refresh meetings** to list your finished meetings from the last 30 days.
5. Click **Activate agent** on Briefing so it starts when a transcript is ready.

**Meetings Clara may read** has three choices:

- **Only meetings I opt in** is the default. Nothing is read until you click **Allow Clara to read** on a meeting in the list. Use it when most of your meetings shouldn't reach Clara.
- **All meetings I own** reads every meeting you organize.
- **Calendar title contains a keyword or label** reads only meetings whose calendar title contains the keyword you enter, for example `[clara]`. Use it to opt meetings in from your calendar as you create them.

**Stop reading** on a meeting always wins over the broader choices. New meetings belong to the Briefing agent's product.

Clara waits until Google has finished the transcript. A meeting that was recorded without transcription shows "No transcript was recorded". Google keeps transcripts for 30 days, so allow a meeting within that time.

### What happens with a transcript

- **The brief** appears in **My work**, and **Read brief** on the meeting opens it. Each point cites the transcript lines it comes from. Everyone who can see the organization, or the meeting's product, can read the brief.
- **Product facts** wait under **Suggested knowledge updates** on the meeting, for a person with Knowledge access to **Accept** or **Dismiss**. Only people in your organization who were recognized as participants can see what comes from the transcript. Ask participants to connect their Google account so Clara can recognize them.
- **Decisions and launches** go to the planner as input for the next plan. They don't publish or schedule anything by themselves.
- **Questions and follow-ups** wait for approval before they are sent to Slack, unless your [autonomy settings](/docs/automate/autonomy) for Slack say otherwise. **Send follow-ups to Slack** sends them when they are waiting.

After a meeting is read, it shows "Clara read this meeting" in the list. Google doesn't let Clara add that note to the calendar event or the meeting chat.

You can also ask in chat to list your meetings, allow or stop reading one, read a brief or forget a meeting.

### Forget a meeting or disconnect

**Forget** on a meeting deletes its transcript, its brief and its suggested knowledge updates, including facts you already accepted from it. Clara won't read that meeting again. Messages already sent to Slack and plans already made from it stay.

**Disconnect** stops Clara reading any new meetings. It doesn't delete meetings already read: use **Forget** for those.

## FAQ

**Do I need one Google connection per service?** No. One sign-in covers all of them.

**Why can't Clara see my whole Drive?** By design. New connections add only the files you pick.

**Why doesn't my meeting show up?** Clara lists only finished meetings from the last 30 days that you organized with a Workspace account. Click **Refresh meetings**. If it says "No transcript was recorded", transcription was off during the call.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
- [Choose your level of autonomy](/docs/automate/autonomy)
