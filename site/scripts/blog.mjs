// Blog: Markdown posts in site/blog/<slug>.md, rendered by build.mjs.
// Everything that is not file output lives here so check.mjs and the tests can reuse it.
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Marked } from 'marked';
import { parseFrontMatter, escapeHtml, retiredName, siteUrl, keepOrEscapeHtml } from './docs.mjs';

export const blogRoot = fileURLToPath(new URL('../blog/', import.meta.url));
export const assetsRoot = fileURLToPath(new URL('../src/assets/', import.meta.url));
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WORDS_PER_MINUTE = 220;
const UNSAFE = /^\s*(?:javascript|data|vbscript):/i;

export const imageDir = slug => `/assets/blog/${slug}/`;
// An image address must sit directly inside the post's folder: no "..", backslashes, queries or encoded dots.
export const inPostFolder = (url, slug) => url.startsWith(imageDir(slug)) && !/[\\?#%]|(?:^|\/)\.\.?(?:\/|$)/.test(url.slice(imageDir(slug).length - 1));

// Real calendar date in YYYY-MM-DD, or null.
export function parseDate(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? ''));
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] ? d : null;
}
export const formatDate = date => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' });
export const rfc822 = date => new Date(`${date}T00:00:00Z`).toUTCString();

// Width and height of a PNG, JPEG, GIF, WebP or SVG file, or null.
export function imageSize(buf, name = '') {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf.length > 10 && buf.toString('latin1', 0, 3) === 'GIF') return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      i += 2 + buf.readUInt16BE(i + 2);
    }
    return null;
  }
  if (buf.length > 30 && buf.toString('latin1', 0, 4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP') {
    const kind = buf.toString('latin1', 12, 16);
    if (kind === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (kind === 'VP8L') { const b = buf.readUInt32LE(21); return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 }; }
    if (kind === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    return null;
  }
  if (/\.svg$/i.test(name) || buf.toString('utf8', 0, 512).includes('<svg')) {
    const tag = /<svg\b[^>]*>/i.exec(buf.toString('utf8'))?.[0] ?? '';
    const num = attr => { const v = new RegExp(`\\s${attr}="([\\d.]+)(?:px)?"`).exec(tag); return v ? Math.round(parseFloat(v[1])) : null; };
    const box = /viewBox="[\d.\-]+[\s,]+[\d.\-]+[\s,]+([\d.]+)[\s,]+([\d.]+)"/.exec(tag);
    const width = num('width') ?? (box && Math.round(+box[1]));
    const height = num('height') ?? (box && Math.round(+box[2]));
    return width && height ? { width, height } : null;
  }
  return null;
}

// Every image token in a post, outside code blocks.
export function imagesIn(body) {
  const found = [];
  const walk = tokens => { for (const t of tokens ?? []) { if (t.type === 'image') found.push({ src: t.href, alt: t.text, title: t.title }); walk(t.tokens); walk(t.items); if (t.type === 'table') { for (const c of t.header) walk(c.tokens); for (const r of t.rows) for (const c of r) walk(c.tokens); } } };
  walk(new Marked().lexer(body));
  return found;
}

const hasUnsafeUrl = body => {
  let bad = false;
  const walk = tokens => { for (const t of tokens ?? []) { if ((t.type === 'link' || t.type === 'image') && UNSAFE.test(t.href)) bad = true; if (t.type === 'html' && /\b(?:href|src|poster)\s*=\s*["']?\s*(?:javascript|data|vbscript):/i.test(t.text)) bad = true; walk(t.tokens); walk(t.items); } };
  walk(new Marked().lexer(body));
  return bad;
};
const hasH1 = body => { let found = false; for (const t of new Marked().lexer(body)) if (t.type === 'heading' && t.depth === 1) found = true; return found; };

// Problems with one post. `fileExists(urlPath)` is injected so tests don't need the file system.
export function postProblems(post, fileExists) {
  const problems = [];
  const where = `blog/${post.slug}.md`;
  const need = message => problems.push(`${where}: ${message}`);
  if (!SLUG.test(post.slug)) need('the file name must be lowercase words joined by hyphens (it becomes the address)');
  for (const key of ['title', 'description', 'author', 'author_role']) if (!post[key]) need(`front matter needs ${key}`);
  if (!parseDate(post.date)) need('front matter needs a date written as YYYY-MM-DD');
  if (post.draft !== undefined && !['true', 'false'].includes(String(post.draft))) need('"draft" must be true or false');
  if (post.cover) {
    if (!post.cover_alt) need('"cover" needs a "cover_alt" that describes the image');
    if (!inPostFolder(post.cover, post.slug)) need(`cover ${post.cover} must live under ${imageDir(post.slug)}`);
    else if (!fileExists(post.cover)) need(`cover ${post.cover} doesn't exist`);
  } else if (post.cover_alt) need('"cover_alt" is set but there is no "cover"');
  for (const message of headingProblems(post.body)) need(message);
  if (hasH1(post.body)) need('the title comes from the front matter: start headings at "## "');
  for (const image of imagesIn(post.body)) {
    if (!image.alt?.trim()) need(`image ${image.src} needs alt text: ![describe the image](${image.src})`);
    if (!inPostFolder(image.src, post.slug)) need(`image ${image.src} must live under ${imageDir(post.slug)}`);
    else if (!fileExists(image.src)) need(`image ${image.src} doesn't exist`);
  }
  if (hasUnsafeUrl(post.body)) need('links and images can\'t use javascript:, data: or vbscript: addresses');
  if (retiredName.test(`${post.title} ${post.description} ${post.author} ${post.author_role} ${post.cover_alt ?? ''} ${post.body}`)) need('uses the retired product name; the product is Clara');
  return problems;
}

// Front matter keys a post may use. Anything else is probably a typo.
export const POST_KEYS = ['title', 'description', 'date', 'author', 'author_role', 'cover', 'cover_alt', 'draft'];

// Headings must not skip a level: "## " then "#### " reads badly and confuses screen readers.
function headingProblems(body) {
  const problems = [];
  let previous = 1;
  for (const t of new Marked().lexer(body)) {
    if (t.type !== 'heading') continue;
    if (t.depth > previous + 1) problems.push(`heading "${t.text}" skips a level (after h${previous}, use h${previous + 1})`);
    previous = t.depth;
  }
  return problems;
}

// Raw HTML in a post is limited to comments and <video> clips (see keepOrEscapeHtml in docs.mjs). Anything else is shown as text.
const slugify = text => text.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');

// `info(src)` returns { width, height } for a post image.
export function renderPostBody(body, info = () => null) {
  let inLink = false;
  const used = new Map([['main', 1]]); // the page's own #main
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const base = slugify(text) || 'section';
        const n = used.get(base) || 0;
        used.set(base, n + 1);
        const id = n ? `${base}-${n + 1}` : base;
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      html({ text }) { return keepOrEscapeHtml(text); },
      link({ href, title, tokens }) {
        inLink = true;
        const text = this.parser.parseInline(tokens);
        inLink = false;
        if (UNSAFE.test(href)) return text;
        const external = /^https?:\/\//i.test(href);
        return `<a href="${escapeHtml(href)}"${title ? ` title="${escapeHtml(title)}"` : ''}${external ? ' rel="noopener"' : ''}>${text}</a>`;
      },
      image({ href, title, text }) { return imageHtml({ src: href, alt: text, title }, info(href), inLink); },
      paragraph({ tokens }) {
        const inline = this.parser.parseInline(tokens);
        const only = tokens.length === 1 && tokens[0].type === 'image';
        return only ? `${inline}\n` : `<p>${inline}</p>\n`;
      },
    },
  });
  // Tables scroll sideways inside their own box on small screens.
  // Scrollable boxes can take keyboard focus, so people without a mouse can scroll them.
  return marked.parse(body).replace(/<p>(<video\b[\s\S]*?<\/video>)<\/p>/g, '$1').replace(/<table>/g, '<div class="blog-table" tabindex="0" role="region" aria-label="Scrollable table"><table>').replace(/<\/table>/g, '</table></div>').replace(/<pre>/g, '<pre tabindex="0">');
}

function imageHtml({ src, alt, title }, size, bare = false) {
  if (UNSAFE.test(src)) return '';
  const dims = size ? ` width="${size.width}" height="${size.height}"` : '';
  const img = `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${dims} loading="lazy" decoding="async"/>`;
  if (bare) return img;
  return `<figure class="blog-figure"><a class="blog-zoom" href="${escapeHtml(src)}" target="_blank" rel="noopener" title="Open full size">${img}</a>${title ? `<figcaption>${escapeHtml(title)}</figcaption>` : ''}</figure>\n`;
}

const textOf = html => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
export const readingMinutes = html => Math.max(1, Math.ceil(textOf(html).split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE));

// The file for a /assets/... address, or null.
async function readAsset(root, urlPath) {
  try { return await readFile(path.join(root, urlPath.replace(/^\/assets\//, ''))); } catch { return null; }
}

// Reads every post in `dir` (drafts included, marked `draft: true`). Throws when anything is wrong.
export async function loadPosts(dir = blogRoot, assets = assetsRoot) {
  let files = [];
  try { files = (await readdir(dir)).filter(f => f.endsWith('.md') && f.toLowerCase() !== 'readme.md').sort(); } catch { /* no blog folder */ }
  const problems = [];
  const posts = [];
  for (const file of files) {
    const raw = await readFile(path.join(dir, file), 'utf8');
    const slug = file.slice(0, -3);
    let parsed;
    try { parsed = parseFrontMatter(raw); } catch (error) { problems.push(`blog/${file}: ${error.message}`); continue; }
    if (!parsed.data) { problems.push(`blog/${file}: missing front matter (title, description, date, author, author_role)`); continue; }
    const d = parsed.data;
    for (const key of Object.keys(d)) if (!POST_KEYS.includes(key)) problems.push(`blog/${file}: unknown front matter key "${key}" (allowed: ${POST_KEYS.join(', ')})`);
    const post = { slug, route: `blog/${slug}`, raw, body: parsed.body, title: d.title, description: d.description, date: d.date, author: d.author, author_role: d.author_role, cover: d.cover || '', cover_alt: d.cover_alt || '', draft: d.draft };
    // Look the images up on disk once, then check against what was found.
    const sizes = new Map();
    for (const url of [post.cover, ...imagesIn(post.body).map(i => i.src)].filter(Boolean)) {
      const buf = await readAsset(assets, url);
      sizes.set(url, buf && (imageSize(buf, url) ?? 'unreadable'));
    }
    const before = problems.length;
    problems.push(...postProblems(post, url => Boolean(sizes.get(url))));
    for (const [url, size] of sizes) if (size === 'unreadable') problems.push(`blog/${file}: can't read the size of ${url} (use PNG, JPEG, GIF, WebP or SVG)`);
    post.draft = String(d.draft) === 'true';
    post.sizes = sizes;
    if (problems.length === before) {
      post.html = renderPostBody(post.body, url => sizes.get(url));
      post.minutes = readingMinutes(post.html);
    }
    posts.push(post);
  }
  if (problems.length) throw new Error(`Blog problems:\n${problems.map(p => `  - ${p}`).join('\n')}`);
  posts.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  return posts;
}

export const publishedPosts = (posts, includeDrafts = false) => posts.filter(p => includeDrafts || !p.draft);

const absolute = p => (/^https?:\/\//.test(p) ? p : `${siteUrl}${p}`);
const DEFAULT_IMAGE = `${siteUrl}/assets/og-image.png`;
export const postUrl = post => `${siteUrl}/${post.route}/`;

function meta(post, withAuthor = true) {
  const parts = [];
  if (withAuthor) parts.push(`<span class="blog-by"><span class="blog-author">${escapeHtml(post.author)}</span>, <span class="blog-role">${escapeHtml(post.author_role)}</span></span>`);
  parts.push(`<time datetime="${post.date}">${formatDate(post.date)}</time>`, `<span>${post.minutes} min read</span>`);
  return parts.join('');
}

export function blogIndex(posts) {
  const cards = posts.map((post, n) => {
    const art = post.cover
      ? `<img src="${escapeHtml(post.cover)}" alt="${escapeHtml(post.cover_alt)}" width="${post.sizes.get(post.cover).width}" height="${post.sizes.get(post.cover).height}" loading="${n ? 'lazy' : 'eager'}" decoding="async"/>`
      : '<span class="blog-card-blank" aria-hidden="true"><img src="/assets/clara-bloom.svg" width="56" height="56" alt=""/></span>';
    return `<li><article class="blog-card"><a class="blog-card-media" href="/${post.route}/" tabindex="-1" aria-hidden="true">${art}</a><div class="blog-card-copy"><p class="blog-meta">${meta(post, false)}</p><h2><a href="/${post.route}/">${escapeHtml(post.title)}</a></h2><p>${escapeHtml(post.description)}</p><p class="blog-card-author">${escapeHtml(post.author)}, ${escapeHtml(post.author_role)}</p></div></article></li>`;
  }).join('');
  const empty = '<div class="blog-empty"><h2>The first posts are on their way.</h2><p>We’ll write here about telling your product’s story and what we’re building. Until then, the user guide shows how Clara works.</p><p><a class="quiet-link" href="/docs/">Read the docs <span aria-hidden="true">→</span></a></p></div>';
  return `<section class="page-hero blog-hero"><div class="container"><h1>Notes from <em>Clara.</em></h1><p class="lead">Telling your product’s story, making useful content, and what we’re building along the way.</p></div></section><section class="blog-index"><div class="container">${posts.length ? `<ol class="blog-list">${cards}</ol>` : empty}</div></section>`;
}

export function blogPostPage(post) {
  const size = post.cover && post.sizes.get(post.cover);
  const cover = post.cover ? `<figure class="blog-cover"><img src="${escapeHtml(post.cover)}" alt="${escapeHtml(post.cover_alt)}" width="${size.width}" height="${size.height}" decoding="async"/></figure>` : '';
  return `<article class="blog-post"><header class="blog-head"><a class="breadcrumb" href="/blog/"><span aria-hidden="true">←</span> Blog</a><h1>${escapeHtml(post.title)}</h1><p class="blog-lede">${escapeHtml(post.description)}</p><p class="blog-meta">${meta(post)}</p></header>${cover}<div class="blog-body">${post.html}</div><footer class="blog-foot"><div class="blog-cta"><h2>Your product has a story. <em>Let’s tell it.</em></h2><p>Clara turns what your team already knows into drafts you review and approve.</p><a class="button" href="/early-access/" data-access>Get early access <span aria-hidden="true">↗</span></a></div><a class="blog-back" href="/blog/"><span aria-hidden="true">←</span> All posts</a></footer></article>`;
}

// JSON-LD must not be able to close its own script tag.
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');

export function blogPostHead(post) {
  const url = postUrl(post);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    author: { '@type': 'Person', name: post.author, jobTitle: post.author_role },
    publisher: { '@type': 'Organization', name: 'Clara by Abstract Machines', url: siteUrl },
    inLanguage: 'en',
  };
  data.image = [post.cover ? absolute(post.cover) : DEFAULT_IMAGE];
  return `<link rel="alternate" type="text/markdown" href="${siteUrl}/${post.route}.md"/>${feedLink}<meta name="author" content="${escapeHtml(post.author)}"/><meta property="article:published_time" content="${post.date}"/><meta property="article:modified_time" content="${post.date}"/><meta property="article:author" content="${escapeHtml(post.author)}"/><script type="application/ld+json">${json(data)}</script>`;
}

export const feedLink = `<link rel="alternate" type="application/rss+xml" title="Clara blog" href="${siteUrl}/blog/feed.xml"/>`;
export const blogIndexHead = `${feedLink}<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@type': 'Blog', name: 'Clara blog', url: `${siteUrl}/blog/`, inLanguage: 'en' })}</script>`;

// Page-level share image: the cover, or the default card.
export const postImage = post => (post.cover ? { url: absolute(post.cover), width: post.sizes.get(post.cover).width, height: post.sizes.get(post.cover).height, alt: post.cover_alt } : null);

const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function rssFeed(posts) {
  const items = posts.map(p => `<item><title>${xml(p.title)}</title><link>${postUrl(p)}</link><guid isPermaLink="true">${postUrl(p)}</guid><pubDate>${rfc822(p.date)}</pubDate><dc:creator>${xml(p.author)}</dc:creator><description>${xml(p.description)}</description></item>`).join('');
  const updated = posts[0] ? `<lastBuildDate>${rfc822(posts[0].date)}</lastBuildDate>` : '';
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>Clara blog</title><link>${siteUrl}/blog/</link><description>Telling your product’s story, making useful content, and what we’re building along the way.</description><language>en</language>${updated}<atom:link href="${siteUrl}/blog/feed.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>\n`;
}

// entries: [{ route, lastmod? }]
export function sitemapXml(entries) {
  const urls = entries.map(e => `<url><loc>${xml(`${siteUrl}/${e.route ? `${e.route}/` : ''}`)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`;
}

export const blogLlmsLines = posts => (posts.length ? ['## Blog', '', ...posts.map(p => `- [${p.title}](${siteUrl}/${p.route}.md): ${p.description}`), ''] : []);
