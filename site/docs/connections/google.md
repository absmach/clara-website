---
title: Google
description: Sign in to Google once and choose which services Clara may use: Search Console, Analytics, Ads, Gmail, Calendar, YouTube and Drive.
order: 3
---
# Google

One Google sign-in connects every Google service Clara can use. You tick the services you want. Each service asks Google only for its own permissions, and nothing is ticked by default. Connecting never changes anything in Google by itself. Clara sends email only when a person approves a media pitch.

**Where to find it:** sidebar → **Connections** → **Google** card (at the top of **All connectors**)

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

Google Meet is coming soon.

## FAQ

**Do I need one Google connection per service?** No. One sign-in covers all of them.

**Why can't Clara see my whole Drive?** By design. New connections add only the files you pick.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
- [Choose your level of autonomy](/docs/automate/autonomy)
