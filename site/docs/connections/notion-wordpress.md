---
title: Notion and WordPress
description: Connect Notion and your WordPress or Strapi website so Clara can read your pages and send approved articles there.
order: 5
---
# Notion and WordPress

Connect Notion when your team keeps notes and plans there, or when you want approved articles to land in a Notion database. Connect WordPress or Strapi when articles should go to your website as drafts or posts.

**Where to find it:** sidebar → **Connections** → **Content**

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

1. Open the card, click **Connect** and enter the **Site address** (for example https://blog.example.com).
2. Click **Continue to WordPress**. Sign in as an Author, Editor or Administrator and approve Clara. WordPress sends you back to Clara.

If your site can't approve Clara this way (it needs https, and some hosts turn it off), open **Use an application password instead**. In WordPress, open **Users**, then **Profile**, then **Application Passwords**, add one named Clara and copy it. Enter the **Site address**, **WordPress user** and **Application password**, then click **Connect with this password**. Clara checks the details before saving them.

Clara can read posts, categories and tags, create drafts, upload images, and publish or update posts. Approval and your autonomy settings decide when it does.

<!-- CLIP: connections/wordpress-self-hosted — Click Connect on WordPress (self-hosted), fill in the demo site address, user and application password, and click Connect WordPress -->

### SEO title, description and focus keyword

Clara writes an article's SEO title, description and focus keyword to Yoast SEO or Rank Math when the site lets it. Neither plugin opens these fields to Clara on its own, so on a self-hosted site add this small plugin. Save it as `wp-content/mu-plugins/clara-seo-fields.php` (a must-use plugin, always on):

```php
<?php
/**
 * Plugin Name: Clara SEO fields
 * Description: Lets Clara set Yoast SEO and Rank Math titles, descriptions and focus keywords through the REST API.
 */
add_action('init', function () {
    $keys = [
        '_yoast_wpseo_title', '_yoast_wpseo_metadesc', '_yoast_wpseo_focuskw',
        'rank_math_title', 'rank_math_description', 'rank_math_focus_keyword',
    ];
    foreach ($keys as $key) {
        register_post_meta('post', $key, [
            'show_in_rest' => true,
            'single' => true,
            'type' => 'string',
            'auth_callback' => function () { return current_user_can('edit_posts'); },
        ]);
    }
});
```

Without it, the post is still created or updated, and the article page says the search fields weren't set, so you can set them in WordPress. WordPress.com's free and lower plans don't allow plugins.

### Use more than one WordPress site

1. On the **WordPress (self-hosted)** page, click **Add another site** and enter its details.
2. Click **Make default** on the site that most articles should go to.
3. To send one product's articles elsewhere, tick that product next to **Articles of:** on that site.

A product's articles go to the site chosen for it. Everything else goes to the default site. **Rename** changes a site's label. **Remove** deletes a site, except the default one.

## Connect Strapi

Strapi is a content system for websites.

1. In Strapi, open **Settings**, then **API Tokens**, and click **Create new API Token**. Name it Clara, set Token duration to **Unlimited** and Token type to **Custom**.
2. Under Permissions, tick **find** (to read) and **create** (to publish) for each content type Clara should use. Nothing else is needed.
3. Open the **Strapi (CMS)** card, click **Connect**, and enter your **Strapi address**, **A collection Clara uses** (its plural API ID, as in /api/articles) and the **API token**.
4. Click **Connect Strapi**. Clara checks that the token can read that collection.

Clara can read and publish content through it.

> **Note:** If Clara says a site or Notion "needs reconnecting", open the card and click **Reconnect**. See [Connections overview](/docs/connections/overview).

## Next steps
- [Connections overview](/docs/connections/overview)
- [Knowledge sources](/docs/context/knowledge-sources)
- [Choose your level of autonomy](/docs/automate/autonomy)
