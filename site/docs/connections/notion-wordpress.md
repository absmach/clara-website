---
title: Notion and WordPress
description: Connect Notion and your WordPress or Strapi website so Clara can read your pages and send approved articles there.
order: 5
---
# Notion and WordPress

Connect Notion when your team keeps notes and plans there, or when you want approved articles to land in a Notion database. Connect WordPress or Strapi when articles should go to your website as drafts or posts.

**Where to find it:** sidebar → **Connectors** → **Content**

Only organization admins can connect these. Sending an article still follows your approval and autonomy settings. See [Choose your level of autonomy](/docs/automate/autonomy).

## Connect Notion

1. Open the **Notion** card and click **Connect**.
2. In the dialog "Connect Notion", click **Continue to Notion**.
3. Sign in to Notion and choose the pages and databases Clara may use.

Clara can then read the pages and databases you shared with it, as knowledge. In Notion, a page you didn't share stays invisible to Clara.

## Choose where articles go

1. On the **Notion** page, find **Where articles go**.
2. Paste a **Database link** (it looks like https://www.notion.so/...). The database must be one you shared with Clara.
3. Click **Use this database**.

After that, **Send to Notion** on an approved piece adds a row to that database. The row has the title, the text as the row's page, and a status and a date when the database has columns for them. To use another database, paste **Another database's link**. Click **Stop sending** to clear it.

<!-- CLIP: connections/notion-where-articles-go — On the Notion page, paste a database link under Where articles go and click Use this database -->

## Connect WordPress

There are two kinds of WordPress site, each with its own card.

### A site on WordPress.com

1. Open the **WordPress (hosted)** card and click **Connect**.
2. Click **Continue to WordPress (hosted)** and sign in to WordPress.com.

### A site on your own server

1. In WordPress, open **Users**, then **Profile**, then **Application Passwords**. Add one named Clara and copy it. Use an Author, Editor or Administrator account.
2. Open the **WordPress (self-hosted)** card and click **Connect**.
3. Enter the **Site address**, for example https://blog.example.com. Enter the **WordPress user** and the **Application password**.
4. Click **Connect WordPress**. Clara checks the details before saving them.

Clara can then read your posts, categories and tags, create drafts, upload images, and publish or update posts. What it does still depends on approval.

<!-- CLIP: connections/wordpress-self-hosted — Click Connect on WordPress (self-hosted), fill in the demo site address, user and application password, and click Connect WordPress -->

## Use more than one WordPress site

Under **Accounts** on a WordPress card you see each connected site.

1. On the **WordPress (self-hosted)** page, click **Add another site**. Enter its **Site address**, **WordPress user** and **Application password**, and click **Add site**.
2. Click **Make default** on the site that most articles should go to.
3. To send one product's articles to a different site, tick that product next to **Articles of:** on that site.

A product's articles go to the site chosen for it. Everything else goes to the default site. **Rename** changes the label, and **Remove** deletes a site that isn't the main one.

## Connect Strapi

Strapi is a content system for websites. Open the **Strapi (CMS)** card and click **Connect**. Enter the **Strapi base URL** and an **API token**, then click **Save connection**. Clara can read and publish content through it.

> **Note:** If Clara says a site or Notion "needs reconnecting", open the card and click **Reconnect**. See [Connections overview](/docs/connections/overview).

## FAQ

**Where do I create a WordPress application password?** In WordPress, under **Users**, **Profile**, **Application Passwords**. Name it Clara and copy it when it appears, because WordPress shows it once.

**Can different products publish to different sites?** Yes. Connect each site, then tick the products for each site under **Articles of:**. Products with no choice use the default site.

**Why can't Clara see a Notion page?** Clara only sees what you shared with it in Notion. Share the page or database, then try again.

**Does Clara publish to my website on its own?** Clara creates drafts and can publish or update posts, but approval and your autonomy settings decide when.

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
- [Choose your level of autonomy](/docs/automate/autonomy)
