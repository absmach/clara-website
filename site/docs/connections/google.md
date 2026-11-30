---
title: Google
description: Sign in to Google once and choose which services Clara may use: Search Console, Analytics, Ads, Gmail, Calendar, YouTube and Drive.
order: 3
---
# Google

One Google sign-in connects every Google service Clara can use. You tick the services you want. Each service asks Google only for its own permissions, and nothing is ticked by default. Connecting never changes anything in Google by itself.

**Where to find it:** sidebar → **Connectors** → **Google** card (at the top of **All connectors**)

Only organization admins can connect Google. Everyone else can see what is connected.

## Connect Google

1. Open the **Google** card. The page lists **Google products**, each with its own card.
2. Click **Connect** at the top right. The dialog "Connect Google" opens.
3. Tick the services Clara may use. The main choices are **Search Console**, **Google Analytics** and **Google Ads**. Open **Other Google services** for **Gmail**, **Google Calendar** and **YouTube**. **Google Drive** is listed too when it is switched on for your Clara.
4. Click **Connect Google** and sign in on Google's page. Approve the permissions it shows.
5. Back in Clara, each service you ticked has its own card on the page.

Each service in the dialog shows its state: **Connected**, **Permission required**, **Reconnect required**, **Provider unavailable**, **Needs attention**, **Setup required** or **Not connected**. To add a service later, click **Connect** again (the dialog and its button now read **Reconnect Google**) and tick it. Click **Remove** next to a service to drop only that one.

<!-- CLIP: connections/google-connect-dialog — Click the Google card, click Connect, tick Search Console, click Connect Google; stop at Google's sign-in page -->

> **Note:** Google may show a screen saying the app isn't verified, or limit which accounts can sign in. That depends on Google's review of the app, and Clara can't change it. If Google asks to choose a YouTube channel, choose the one you want.

If the dialog says "Google connection setup is required. Ask your Clara operator to configure Google's application and pilot access.", the person who runs your Clara has to set it up first.

## Search Console and Analytics

Search Console shows how your website does in Google search. Google Analytics 4 shows visits and signup events. Clara reads both to inform the next draft.

1. Connect Google with **Search Console** ticked.
2. Open the **Google Search Console** card.
3. Under **Websites**, click a website you have audited. Choose which Search Console property it reads its numbers from. Until you do, it says "No property selected".

If an older Search Console connection says "Reconnect to turn on speed tests.", click **Reconnect**. Clara needs one more permission from Google to run website speed tests.

## Google Ads

Clara reads your advertising costs and can prepare campaigns. Spending always needs a separate approval in **Advertising**.

1. Connect Google with **Google Ads** ticked.
2. Open the **Google Ads** card. Under "Choose your Google Ads customer", click **Find accessible Ads accounts**.
3. For a manager account, click **Browse customers**. Then click **Use this customer** on the account Clara should use.

Selecting an account only reads its details. It doesn't create or start a campaign.

## Gmail

Open the **Gmail** card.

1. Under **What Clara may search**, click **Choose** (or **Change**).
2. In **Search**, pick **Only these labels** and tick the labels, or pick **All mail except spam and trash**.
3. Optionally fill in **And only mail matching (optional)**, for example `-category:promotions newer_than:2y`.
4. Click **Save**.

Clara searches only what you chose, as the connected account. Email is never added to your shared knowledge. Click **Stop searching** to take the permission back.

Under **Options**, **Gmail drafts** lets Clara create drafts in your Gmail Drafts folder. Click **Turn on**. Nothing is sent: a person sends each draft from Gmail.

<!-- CLIP: connections/gmail-search-scope — On the Gmail card, click Choose, pick Only these labels, tick two labels, click Save -->

## Google Calendar

Open the **Google Calendar** card. Under **Key dates**, choose a **Calendar** and click **Add calendar**. The launches, events and holidays on it show on Clara's **Calendar** for the next 90 days. Clara adds deadlines and reminders only to these calendars, after approval. Calendars that the account can't write to say "Read only: the account can't add events here".

## YouTube

Open the **YouTube** card. Under **Options**, **YouTube insights** lets Clara read channel statistics, videos and comments. **YouTube replies** lets Clara post a reply you approved. Each has a **Turn on** button.

## Google Drive

Drive is listed only when it is switched on for your Clara. Clara reads only the files you select, never whole folders, and treats them as knowledge. See [Knowledge sources](/docs/context/knowledge-sources).

1. Connect Google with **Google Drive** ticked, then open the **Google Drive** card.
2. Under **Selected files**, click **Choose files in Google Drive**.
3. In Drive, select the files and choose **Open with Clara**.
4. On the page "Add selected Drive files to Clara", choose the **Clara workspace** and click **Check selected files**.
5. Check the list. Choose **Knowledge for**: **Organization** or one of your products. Click **Add these files**.

To stop Clara reading a file, click **Remove selection** next to it. Clara saves its own output to My Drive only after approval.

<!-- CLIP: connections/drive-add-selected-files — On the Add selected Drive files to Clara page, choose the workspace, click Check selected files, then Add these files -->

<!-- VERIFY: how the file selection looks inside Google Drive (Open with Clara menu item), which happens on Google's side and needs a Drive-enabled demo workspace -->

## FAQ

**Do I need one Google connection per service?** No. One sign-in covers all of them. You tick the services, and each asks only for its own permissions.

**Why can't Clara see my whole Drive?** By design. Clara reads only the files you select, and a folder doesn't include what is inside it.

**What does "Permission required" mean?** The Google sign-in you made doesn't include that service yet. Click **Connect**, tick the service and sign in again.

**Does Gmail send emails on its own?** No. Clara can search the mail you allow and create drafts. A person sends each draft from Gmail.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
- [Choose your level of autonomy](/docs/automate/autonomy)
