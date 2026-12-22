import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { applyManifest, loadMedia } from './media.mjs';
import { loadDocs, docPage, docsIndex, llmsTxt, llmsFullTxt, searchIndex, redirectPage, escapeHtml, absoluteLinks } from './docs.mjs';
import { loadPosts, publishedPosts, blogIndex, blogIndexHead, blogPostPage, blogPostHead, postImage, rssFeed, sitemapXml, blogLlmsLines } from './blog.mjs';
import { CONTACT_TOPICS, NOTICE_VERSION } from '../../worker/forms.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const src = path.join(root, 'src');
const out = path.join(root, 'dist');
await mkdir(out, { recursive: true });
// Docs pages and clips are rebuilt from scratch so deleted ones don't linger in dist/.
await rm(path.join(out, 'docs'), { recursive: true, force: true });
await rm(path.join(out, 'assets/docs'), { recursive: true, force: true });
const docs = await loadDocs();
const media = await loadMedia();
// CLARA_BLOG_DRAFTS=1 also builds posts marked `draft: true`, for previews on your own machine.
const allPosts = await loadPosts();
const posts = publishedPosts(allPosts, process.env.CLARA_BLOG_DRAFTS === '1');
await rm(path.join(out, 'blog'), { recursive: true, force: true });
await rm(path.join(out, 'assets/blog'), { recursive: true, force: true });
await cp(path.join(src, 'assets'), path.join(out, 'assets'), { recursive: true });
// A draft's images stay out of the build too, so nothing unannounced is public at a guessable address.
for (const post of allPosts) if (!posts.includes(post)) await rm(path.join(out, 'assets/blog', post.slug), { recursive: true, force: true });
for (const file of ['styles.css', 'site.js', 'logo-directions.css', 'logo-directions.js', 'bloom-directions.css', 'bloom-directions.js', 'automation-redirect.js', 'docs.js', 'docs-search.js', 'docs-player.js', 'docs-toc.js']) await cp(path.join(src, file), path.join(out, file));
const siteUrl = 'https://claragtm.com';
const shareImage = `${siteUrl}/assets/og-image.png`;
const shareImageAlt = 'Clara: You make great things. Let’s tell the world.';
const brand = '<img src="/assets/clara-bloom.svg" width="36" height="36" alt=""/><span>Clara</span>';
const arrow = '<span aria-hidden="true">↗</span>';
// The Worker rejects submissions from pages built with another notice version.
const noticeVersion = NOTICE_VERSION;
const formTail = (submitLabel, note) => `<div class="form-honeypot" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off" /></label></div>
  <div class="turnstile-slot" data-turnstile></div>
  <button class="button" type="submit">${submitLabel} ${arrow}</button>
  <p class="form-status" role="alert" data-form-status hidden></p>
  <p class="form-note">${note} See <a href="/privacy/">our privacy policy</a>.</p>
  <noscript><p class="form-note form-noscript">This form needs JavaScript. You can also write to the team at info@absmach.eu.</p></noscript>`;
const formSuccess = (heading, text) => `<div class="form-success" data-form-success tabindex="-1" hidden><h3>${heading}</h3><p>${text}</p></div>`;
const accessForm = (prefix) => `<form class="access-form" data-form="early-access" data-endpoint="/api/early-access" data-turnstile-action="early_access" data-notice-version="${noticeVersion}" novalidate>
  <label for="${prefix}-name">Your name<input id="${prefix}-name" name="name" autocomplete="name" required maxlength="100" placeholder="Alex Morgan" /></label>
  <label for="${prefix}-email">Work email<input id="${prefix}-email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="alex@company.com" /></label>
  <label for="${prefix}-product">Your product or company<input id="${prefix}-product" name="product" autocomplete="organization" required maxlength="180" placeholder="A name or website is perfect" /></label>
  <label for="${prefix}-goal">What would you like Clara to help with? <span class="optional">Optional</span><textarea id="${prefix}-goal" name="goal" rows="3" maxlength="1800" placeholder="A launch, keeping up with LinkedIn, release notes…"></textarea></label>
  ${formTail('Request early access', 'We keep your answers to reply about early access and send related emails. You can unsubscribe at any time.')}
</form>
${formSuccess('You’re on the list.', 'Thanks for telling us about your product. We’ll be in touch by email about early access and next steps.')}`;
const contactTopics = Object.entries(CONTACT_TOPICS);
const contactForm = `<form class="access-form" data-form="contact" data-endpoint="/api/contact" data-turnstile-action="contact" data-notice-version="${noticeVersion}" novalidate>
  <label for="contact-name">Your name<input id="contact-name" name="name" autocomplete="name" required maxlength="100" placeholder="Alex Morgan" /></label>
  <label for="contact-email">Email<input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="alex@company.com" /></label>
  <label for="contact-company">Company <span class="optional">Optional</span><input id="contact-company" name="company" autocomplete="organization" maxlength="180" placeholder="Where you work" /></label>
  <label for="contact-topic">Topic<select id="contact-topic" name="topic" required>${contactTopics.map(([value, label]) => `<option value="${value}">${label}</option>`).join('')}</select></label>
  <label for="contact-message">Message<textarea id="contact-message" name="message" rows="6" required maxlength="5000" placeholder="How can we help?"></textarea></label>
  ${formTail('Send message', 'Your message goes to the Abstract Machines team inbox. We use it only to reply to you.')}
</form>
${formSuccess('Message sent.', 'Thanks for getting in touch. We’ve emailed you a confirmation, and we’ll reply to the address you gave us.')}`;
const navigation = [['Meet Clara', '/'], ['How it works', '/how-it-works/'], ['Pricing', '/pricing/'], ['Integrations', '/integrations/'], ['Docs', '/docs/'], ['Blog', '/blog/'], ['About', '/about/']];
const navLinks = (route) => navigation.map(([label, href]) => `<a href="${href}"${href === `/${route}${route ? '/' : ''}` ? ' aria-current="page"' : route.startsWith(href.slice(1)) && href !== '/' ? ' aria-current="true"' : ''}>${label}</a>`).join('');
const header = (route) => `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="container header-inner"><a href="/" class="brand" aria-label="Clara home">${brand}</a><nav class="desktop-nav" aria-label="Main navigation">${navLinks(route)}</nav><div class="header-actions"><a class="button button-small" href="/early-access/" data-access>Get early access ${arrow}</a><button class="menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open navigation"><span></span><span></span></button></div></div><nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation" hidden>${navLinks(route)}<a href="/early-access/" data-access>Get early access ↗</a></nav></header>`;
const footerColumn = (title, links) => `<nav aria-label="Footer ${title.toLowerCase()} links"><h2>${title}</h2>${links.map(([label, url]) => `<a href="${url}">${label}</a>`).join('')}</nav>`;
const footer = `<footer class="site-footer"><div class="container"><div class="footer-top"><div class="footer-brand"><a href="/" class="brand" aria-label="Clara home">${brand}</a><p>Your product has a story. Let’s get it out into the world.</p><a class="footer-contact" href="/contact/">Say hello →</a></div>${footerColumn('Product', [['How it works', '/how-it-works/'], ['Agents', '/how-it-works/#agents'], ['Planner', '/how-it-works/#planning'], ['Autonomy', '/how-it-works/#autonomy'], ['Pricing', '/pricing/'], ['Get early access', '/early-access/']])}${footerColumn('Resources', [['Documentation', '/docs/'], ['Getting started', '/docs/start-here/quickstart/'], ['Brand voice', '/docs/context/brand/'], ['Blog', '/blog/'], ['Integrations', '/integrations/']])}${footerColumn('Company', [['About Clara', '/about/'], ['Abstract Machines ↗', 'https://absmach.eu'], ['Explore Atomic ↗', 'https://atomicapp.dev'], ['Contact', '/contact/']])}</div><div class="footer-bottom"><span>© 2026 Abstract Machines</span><div class="footer-legal"><a href="/legal-notice/">Legal notice</a><a href="/terms/">Terms of Service</a><a href="/privacy/">Privacy &amp; cookies</a><a href="/data-deletion/">Delete your data</a><a href="/dpa/">Customer DPA</a></div></div></div></footer>`;
// One card per connector page. To add one: an entry here, site/src/<file>, and a page entry below.
const integrations = [
  { name: 'Notion', slug: 'notion', logo: '/assets/brands/notion.svg', blurb: 'Use your Notion pages and databases as knowledge, and send approved articles to a Notion database.' },
  { name: 'Slack', slug: 'slack', logo: '/assets/brands/slack.svg', blurb: 'Ask Clara for marketing help in your channels and review her drafts in the thread.' },
  { name: 'LinkedIn', slug: 'linkedin', logo: '/assets/brands/linkedin.svg', blurb: 'Publish approved posts to your company page and your own profile, and see how they did.' },
  { name: 'X', slug: 'x', logo: '/assets/brands/x.svg', blurb: 'Publish approved posts and threads, and follow your metrics and mentions.' },
  { name: 'Facebook Pages', slug: 'facebook', logo: '/assets/brands/facebook.svg', blurb: 'Publish approved posts to your Page, read its results and reply to comments.' },
  { name: 'Instagram', slug: 'instagram', logo: '/assets/brands/instagram.svg', blurb: 'Publish approved posts, carousels and Reels to your professional account.' },
  { name: 'Threads', slug: 'threads', logo: '/assets/brands/threads.svg', blurb: 'Publish approved posts to your Threads profile and reply to comments.' },
  { name: 'Bluesky', slug: 'bluesky', logo: '/assets/brands/bluesky.svg', blurb: 'Publish approved posts and threads, and follow likes, reposts and mentions.' },
  { name: 'Mastodon', slug: 'mastodon', logo: '/assets/brands/mastodon.svg', blurb: 'Publish approved statuses and threads on your own Mastodon server.' },
  { name: 'Pinterest', slug: 'pinterest', logo: '/assets/brands/pinterest.svg', blurb: 'Publish approved Pins to the boards you choose and see how they perform.' },
  { name: 'Discord', slug: 'discord', logo: '/assets/brands/discord.svg', blurb: 'Ask Clara for marketing help in your server and finish her drafts with a click.' },
  { name: 'Telegram', slug: 'telegram', logo: '/assets/brands/telegram.svg', blurb: 'Ask Clara for marketing help in your groups and finish her drafts with a tap.' },
  { name: 'Microsoft Teams', slug: 'microsoft-teams', logo: '/assets/brands/microsoftteams.svg', blurb: 'Ask Clara for marketing help in your channels and review her drafts on a card.' },
  { name: 'WordPress', slug: 'wordpress', logo: '/assets/brands/wordpress.svg', blurb: 'Send approved articles to your WordPress site, on WordPress.com or your own server.' },
  { name: 'Strapi', slug: 'strapi', logo: '/assets/brands/strapi.svg', blurb: 'Read your website’s content and publish approved articles to a collection.' },
  { name: 'GitHub', slug: 'github', logo: '/assets/brands/github.svg', blurb: 'Use your repositories as knowledge and get draft pull requests for approved website fixes.' },
  { name: 'Mailchimp', slug: 'mailchimp', logo: '/assets/brands/mailchimp.svg', blurb: 'Hand newsletter issues over as draft or scheduled Mailchimp campaigns.' },
  { name: 'listmonk', slug: 'listmonk', logo: '/assets/brands/listmonk.svg', blurb: 'Hand newsletter issues over as draft or scheduled campaigns on your own listmonk.' },
];
const integrationsList = `<ul class="integration-grid">${integrations.map(i => `<li><a class="integration-card" href="/integrations/${i.slug}/"><span class="integration-logo"><img src="${i.logo}" width="32" height="32" alt="" loading="lazy"/></span><h2>${i.name}</h2><p>${i.blurb}</p><span class="integration-more" aria-hidden="true">Set up ${i.name} →</span></a></li>`).join('')}</ul>`;
const closing = `<section class="closing"><div class="container closing-inner"><h2>You build the product. <em>Clara helps tell its story.</em></h2><a class="button button-light" href="/early-access/" data-access>Get early access ${arrow}</a></div></section>`;
const llmsLink = `<link rel="alternate" type="text/plain" href="${siteUrl}/llms.txt" title="llms.txt"/>`;
const docPages = docs.pages.map(page => ({ route: page.route, title: `${escapeHtml(page.title)} — Clara Docs`, description: escapeHtml(page.description), head: `<link rel="alternate" type="text/markdown" href="${siteUrl}/${page.route}.md"/>${llmsLink}<noscript><style>.docs-player-bar{display:none}</style></noscript>`, body: docPage({ page, ...docs, media }) }));
const pages = [
  { route: 'docs', title: 'Docs — Get started with Clara', description: 'Clara’s user guide: sign up, give Clara your context, make drafts, review and publish, and automate.', head: llmsLink, body: docsIndex({ ...docs, media }) },
  ...docPages,
  { route: 'blog', title: 'Blog — Notes from Clara', description: 'Ideas on product storytelling, useful content, and the thinking behind Clara.', head: blogIndexHead, body: blogIndex(posts) },
  ...posts.map(post => ({ route: post.route, title: `${escapeHtml(post.title)} — Clara Blog`, description: escapeHtml(post.description), head: blogPostHead(post), ogType: 'article', image: postImage(post), lastmod: post.date, body: blogPostPage(post) })),
  { route: '', file: 'home.html', title: 'Clara — Your product. Out in the world.', description: 'Create on-brand content and campaigns with Clara’s chat and Plays. Scale your marketing with visual workflows, agents, and the autonomy you choose.', head: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Clara","url":"https://claragtm.com/","logo":"https://claragtm.com/assets/clara-bloom.svg","description":"Clara is an AI marketing team with agents, workflows, and configurable autonomy, from suggestions to automatic publishing. It is made by Abstract Machines, the team behind Atomic.","parentOrganization":{"@type":"Organization","name":"Abstract Machines","url":"https://absmach.eu/"}}</script>' },
  { route: 'how-it-works', file: 'how-it-works.html', title: 'How Clara works — From product knowledge to published story', description: 'Explore content creation, workflows, agents, and Clara’s marketing planner. Choose how independently Clara works, from Assistant to Autopilot.' },
  { route: 'pricing', file: 'pricing.html', title: 'Clara pricing — Free, Starter and Custom', description: 'Clara’s plans: Free, Starter at $39 a month, and Custom. Credits are the only limit on paid plans. See what a credit buys.' },
  { route: 'about', file: 'about.html', title: 'About Clara — Good products deserve to be understood', description: 'Meet Clara, the AI marketing team from Abstract Machines, the team behind Atomic.' },
  { route: 'early-access', file: 'early-access.html', title: 'Get early access to Clara', description: 'Tell the Clara team about your product and the content you want to create, and request early access to Clara.' },
  { route: 'contact', file: 'contact.html', title: 'Contact the Clara team', description: 'Questions, partnerships, press, or privacy requests: send the team behind Clara a message.' },
  { route: 'integrations', file: 'integrations.html', title: 'Integrations — Clara works where your team already does', description: 'Connect Clara to your social networks, team chat, website, repositories and email platform: what Clara does in each tool and how to add it.' },
  { route: 'integrations/notion', file: 'notion.html', title: 'Clara for Notion', description: 'Use your Notion pages and databases as knowledge for Clara, send approved articles to a Notion database, and how to add Clara to Notion.' },
  { route: 'integrations/slack', file: 'slack.html', title: 'Clara for Slack', description: 'Ask Clara for marketing help in the Slack channels you pick, review drafts in the thread, and how to add Clara to your Slack workspace.' },
  { route: 'integrations/linkedin', file: 'linkedin.html', title: 'Clara for LinkedIn', description: 'Publish approved posts to your company page and your own profile, and see how they did. How to connect Clara to LinkedIn, and what it does with your data.' },
  { route: 'integrations/x', file: 'x.html', title: 'Clara for X', description: 'Publish approved posts and threads to your company account and your own profile, and follow mentions. How to connect Clara to X, and what it does with your data.' },
  { route: 'integrations/facebook', file: 'facebook.html', title: 'Clara for Facebook Pages', description: 'Publish approved posts to your Facebook Page, read its results and reply to comments. How to connect Clara to Facebook Pages, and what it does with your data.' },
  { route: 'integrations/instagram', file: 'instagram.html', title: 'Clara for Instagram', description: 'Publish approved posts, carousels and Reels to your Instagram professional account. How to connect Clara to Instagram, and what it does with your data.' },
  { route: 'integrations/threads', file: 'threads.html', title: 'Clara for Threads', description: 'Publish approved posts to your Threads profile, read their results and reply to comments. How to connect Clara to Threads, and what it does with your data.' },
  { route: 'integrations/bluesky', file: 'bluesky.html', title: 'Clara for Bluesky', description: 'Publish approved posts and threads to Bluesky, follow mentions and reply to them. How to connect Clara to Bluesky, and what it does with your data.' },
  { route: 'integrations/mastodon', file: 'mastodon.html', title: 'Clara for Mastodon', description: 'Publish approved statuses and threads on your Mastodon server, follow mentions and reply to them. How to connect Clara to Mastodon, and what it does with your data.' },
  { route: 'integrations/pinterest', file: 'pinterest.html', title: 'Clara for Pinterest', description: 'Publish approved Pins to the boards you choose and see how they perform. How to connect Clara to Pinterest, and what it does with your data.' },
  { route: 'integrations/discord', file: 'discord.html', title: 'Clara for Discord', description: 'Ask Clara for marketing help in your Discord server, and review her drafts without leaving the channel. How to connect Clara to Discord, and what it does with your data.' },
  { route: 'integrations/telegram', file: 'telegram.html', title: 'Clara for Telegram', description: 'Ask Clara for marketing help in your Telegram groups, and finish her drafts with a tap. How to connect Clara to Telegram, and what it does with your data.' },
  { route: 'integrations/microsoft-teams', file: 'microsoft-teams.html', title: 'Clara for Microsoft Teams', description: 'Ask Clara for marketing help in your Teams channels, and review her drafts on a card. How to connect Clara to Microsoft Teams, and what it does with your data.' },
  { route: 'integrations/wordpress', file: 'wordpress.html', title: 'Clara for WordPress', description: 'Send approved articles to your WordPress site as drafts or posts, on WordPress.com or your own server. How to connect Clara to WordPress, and what it does with your data.' },
  { route: 'integrations/strapi', file: 'strapi.html', title: 'Clara for Strapi', description: 'Read your website’s content from Strapi and publish approved articles to it. How to connect Clara to Strapi, and what it does with your data.' },
  { route: 'integrations/github', file: 'github.html', title: 'Clara for GitHub', description: 'Use your product’s repositories as knowledge, and get draft pull requests for the website fixes you approve. How to connect Clara to GitHub, and what it does with your data.' },
  { route: 'integrations/mailchimp', file: 'mailchimp.html', title: 'Clara for Mailchimp', description: 'Hand your newsletter issues to Mailchimp as draft or scheduled campaigns. How to connect Clara to Mailchimp, and what it does with your data.' },
  { route: 'integrations/listmonk', file: 'listmonk.html', title: 'Clara for listmonk', description: 'Hand your newsletter issues to your own listmonk as draft or scheduled campaigns. How to connect Clara to listmonk, and what it does with your data.' },
  { route: 'privacy', file: 'privacy.html', title: 'Privacy &amp; Cookies — Clara', description: 'How Abstract Machines handles personal data on the Clara website and in the Clara app: what we collect, why, who receives it, and your choices.' },
  { route: 'terms', file: 'terms.html', title: 'Terms of Service — Clara', description: 'The terms for using the Clara website and app: accounts, your content, connected accounts, payment, data, and liability.' },
  { route: 'dpa', file: 'dpa.html', title: 'Customer Data Processing Agreement — Clara', description: 'How Abstract Machines processes personal data for Clara customers: instructions, security, providers, deletion and the processing schedule.' },
  { route: 'data-deletion', file: 'data-deletion.html', title: 'Delete your data — Clara', description: 'How to disconnect an account, remove Clara from a platform, or delete your Clara account and all data.' },
  { route: 'legal-notice', file: 'legal-notice.html', title: 'Legal Notice — Clara', description: 'Who publishes and hosts the Clara website.' },
  { route: '404', file: '404.html', title: 'Page not found — Clara', description: 'Find your way back to Clara.' },
];
// The list beside a legal page, made from its headings.
const legalContents = (html) => `<nav class="legal-contents" aria-label="On this page"><strong>On this page</strong>${[...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map(([, id, text]) => `<a href="#${id}">${text}</a>`).join('')}</nav>`;
for (const page of pages) {
  const source = page.body ?? await readFile(path.join(src, page.file), 'utf8');
  const body = source.replace('{{LEGAL_CONTENTS}}', () => legalContents(source)).replace('{{INTEGRATIONS}}', () => integrationsList).replace('{{ACCESS_FORM}}', accessForm('page')).replace('{{CONTACT_FORM}}', contactForm);
  let html = `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="theme-color" content="#fffcf7"/><title>${page.title}</title><meta name="description" content="${page.description}"/><meta property="og:title" content="${page.title}"/><meta property="og:description" content="${page.description}"/><meta property="og:type" content="${page.ogType ?? 'website'}"/>${page.route === '404' ? '' : `<link rel="canonical" href="${siteUrl}/${page.route ? page.route + '/' : ''}"/><meta property="og:url" content="${siteUrl}/${page.route ? page.route + '/' : ''}"/>`}<meta property="og:site_name" content="Clara"/><meta property="og:image" content="${escapeHtml(page.image?.url ?? shareImage)}"/>${page.image ? `<meta property="og:image:width" content="${page.image.width}"/><meta property="og:image:height" content="${page.image.height}"/>` : '<meta property="og:image:type" content="image/png"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/>'}<meta property="og:image:alt" content="${escapeHtml(page.image?.alt ?? shareImageAlt)}"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${page.title}"/><meta name="twitter:description" content="${page.description}"/><meta name="twitter:image" content="${escapeHtml(page.image?.url ?? shareImage)}"/><meta name="twitter:image:alt" content="${escapeHtml(page.image?.alt ?? shareImageAlt)}"/><link rel="icon" type="image/svg+xml" href="/assets/clara-favicon-bloom.svg"/><link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin/><link rel="stylesheet" href="/styles.css"/>${page.head ?? ''}<script src="/site.js" defer></script>${page.route.startsWith('docs') ? '<script type="module" src="/docs.js"></script>' : ''}</head><body>${header(page.route)}<main id="main">${body}</main>${!['early-access','contact','privacy','dpa','data-deletion','legal-notice','terms','404'].includes(page.route) && !page.route.startsWith('docs') && !page.route.startsWith('blog/') ? closing : ''}${footer}<dialog id="access-dialog" aria-labelledby="access-title"><button class="dialog-close" type="button" aria-label="Close early access form">×</button><div class="dialog-body"><h2 id="access-title">A little clarity for your next chapter.</h2><p class="dialog-intro">Tell us about your product. We’ll talk about early access and how Clara could fit your team.</p>${accessForm('dialog')}</div></dialog></body></html>`;
  // Keep trailing arrows on the same line as the word before them.
  html = html.replace(/(\w) ([↗→←↓])/g, '$1&nbsp;$2');
  const dir = page.route && page.route !== '404' ? path.join(out, page.route) : out;
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, page.route === '404' ? '404.html' : 'index.html'), html);
}
console.log(`Built ${pages.length} pages in dist/.`);

// Retain old bookmarks without a second copy of the content.
const formerFormats = path.join(out, 'what-you-can-make');
await mkdir(formerFormats, { recursive: true });
await writeFile(path.join(formerFormats, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>What you can make — Clara</title><meta name="description" content="Explore what Clara can make on the homepage."/><meta http-equiv="refresh" content="0;url=/#create"/><link rel="stylesheet" href="/styles.css"/></head><body><main class="container section"><h1>What you can make</h1><p><a href="/#create">Continue to the Clara homepage →</a></p></main></body></html>`);

// Raw Markdown next to each page, plus the files for assistants.
for (const page of docs.pages) {
  await writeFile(path.join(out, `${page.route}.md`), absoluteLinks(applyManifest(page.raw, media)));
}
await writeFile(path.join(out, 'docs/search-index.json'), JSON.stringify(searchIndex(docs)));
for (const post of posts) await writeFile(path.join(out, `${post.route}.md`), absoluteLinks(post.raw));
await writeFile(path.join(out, 'blog/feed.xml'), rssFeed(posts));
// Every page worth indexing: not the 404, redirects or the private logo studies.
await writeFile(path.join(out, 'sitemap.xml'), sitemapXml(pages.filter(p => p.route !== '404').map(p => ({ route: p.route, lastmod: p.lastmod }))));
await writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
await writeFile(path.join(out, 'llms.txt'), llmsTxt(docs) + (posts.length ? '\n' : '') + blogLlmsLines(posts).join('\n'));
await writeFile(path.join(out, 'llms-full.txt'), llmsFullTxt(docs, media));
// Cloudflare static assets read _headers. Without it .md files may be served as plain text.
await writeFile(path.join(out, '_headers'), '/docs/*.md\n  Content-Type: text/markdown; charset=utf-8\n/blog/*.md\n  Content-Type: text/markdown; charset=utf-8\n/blog/feed.xml\n  Content-Type: application/rss+xml; charset=utf-8\n/llms.txt\n  Content-Type: text/plain; charset=utf-8\n/llms-full.txt\n  Content-Type: text/plain; charset=utf-8\n');
console.log(`Built ${docs.pages.length} docs pages, ${posts.length} blog posts, their Markdown, the feed, sitemap, llms.txt and llms-full.txt.`);

// The six first guides moved into sections. Keep their old addresses working.
for (const [from, to] of Object.entries(docs.redirects)) {
  const dir = path.join(out, from);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), redirectPage(to));
}

// The Slack page moved under /integrations/. The Slack Marketplace listing may still point at /slack/.
await mkdir(path.join(out, 'slack'), { recursive: true });
await writeFile(path.join(out, 'slack/index.html'), redirectPage('/integrations/slack/', { title: 'Clara for Slack has moved', description: 'The Clara for Slack page is now under Integrations.' }));

// Preserve old Automation bookmarks while consolidating the explanation.
const formerAutomation = path.join(out, 'automation');
await mkdir(formerAutomation, { recursive: true });
await writeFile(path.join(formerAutomation, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>Automation — How Clara works</title><meta name="description" content="Workflows, agents, planning, and autonomy are now together in How Clara works."/><link rel="stylesheet" href="/styles.css"/><script src="/automation-redirect.js" defer></script><noscript><meta http-equiv="refresh" content="0;url=/how-it-works/#workflows"/></noscript></head><body><main class="container section"><h1>Automation is part of How it works.</h1><p><a href="/how-it-works/#workflows">Explore workflows and agents →</a></p></main></body></html>`);

// Private local design comparison; not linked from the marketing navigation.
await mkdir(path.join(out, 'logo-directions'), { recursive: true });
await cp(path.join(src, 'logo-directions.html'), path.join(out, 'logo-directions/index.html'));

await mkdir(path.join(out, 'logo-directions/bloom'), { recursive: true });
await cp(path.join(src, 'bloom-directions.html'), path.join(out, 'logo-directions/bloom/index.html'));
