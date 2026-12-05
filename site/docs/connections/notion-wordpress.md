---
title: Notion and WordPress
description: Connect Notion and your WordPress or Strapi website so Clara can read your pages and send approved articles there.
order: 5
---
# Notion and WordPress

Connect Notion when your team keeps notes and plans there, or when you want approved articles to land in a Notion database. Connect WordPress or Strapi when articles should go to your website as drafts or posts.

**Where to find it:** sidebar → **Organization connections** → **Content**

Only organization admins can connect these. Sending an article still follows your approval and autonomy settings. See [Choose your level of autonomy](/docs/automate/autonomy).

## Connect Notion

1. Open the **Notion** card and click **Connect**.
2. Sign in and choose the pages and databases Clara may use.

Clara reads only what you shared with it, as knowledge. If it can't see a page, share the page in Notion and try again.

### Choose where articles go

1. On the **Notion** page, under **Where articles go**, paste a **Database link** to a database you shared with Clara.
2. Click **Use this database**.

**Send to Notion** on an approved piece then adds a row with the title, the text as the row's page, and a status and date if the database has columns for them. Paste **Another database's link** to switch, or click **Stop sending** to clear it.

<!-- CLIP: connections/notion-where-articles-go — On the Notion page, paste a database link under Where articles go and click Use this database -->

## Connect WordPress

**WordPress (hosted)** is for a site on WordPress.com: click **Connect** and approve Clara.

**WordPress (self-hosted)** is for your own server:

1. In WordPress, open **Users**, then **Profile**, then **Application Passwords**. Add one named Clara and copy it now, because WordPress shows it once. Use an Author, Editor or Administrator account.
2. Open the card, click **Connect**, and enter the **Site address** (for example https://blog.example.com), the **WordPress user** and the **Application password**.
3. Click **Connect WordPress**. Clara checks the details before saving them.

Clara can read posts, categories and tags, create drafts, upload images, and publish or update posts. Approval and your autonomy settings decide when it does.

<!-- CLIP: connections/wordpress-self-hosted — Click Connect on WordPress (self-hosted), fill in the demo site address, user and application password, and click Connect WordPress -->

### Use more than one WordPress site

1. On the **WordPress (self-hosted)** page, click **Add another site** and enter its details.
2. Click **Make default** on the site that most articles should go to.
3. To send one product's articles elsewhere, tick that product next to **Articles of:** on that site.

A product's articles go to the site chosen for it. Everything else goes to the default site. **Rename** changes a site's label. **Remove** deletes a site, except the default one.

## Connect Strapi

Strapi is a content system for websites. Connect it with its base URL and an API token from the **Strapi (CMS)** card. Clara can read and publish content through it.

> **Note:** If Clara says a site or Notion "needs reconnecting", open the card and click **Reconnect**. See [Connections overview](/docs/connections/overview).

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
- [Choose your level of autonomy](/docs/automate/autonomy)
