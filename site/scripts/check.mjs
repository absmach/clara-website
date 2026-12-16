import { readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
import { loadMedia, manifestProblems, CDN_BASE } from './media.mjs';
import { loadPosts, publishedPosts, postUrl } from './blog.mjs';
import { loadDocs, siteUrl, referenceProblems, pageKeys, redirectKeys, retiredName, REDIRECT_TARGET } from './docs.mjs';

// The strings that used to be shown to readers. A page may still mention LLMs in its own words.
const BOT_TEXT = /\bllms(-full)?\.txt\b|View this page as Markdown|for assistants and other tools/i;
const root = fileURLToPath(new URL('../dist/', import.meta.url));
async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    files.push(...(entry.isDirectory() ? await walk(file) : [file]));
  }
  return files;
}
const files = await walk(root);
const pages = new Map();
for (const file of files.filter(file => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, `Duplicate IDs: ${file}`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `One h1 required: ${file}`);
  assert.match(html, /<title>[^<]+<\/title>/, `Missing title: ${file}`);
  assert.match(html, /<meta name="description" content="[^"]+"/, `Missing description: ${file}`);
  assert.doesNotMatch(html, retiredName, `Retired brand: ${file}`);
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(image[0], /\balt="[^"]*"/, `Missing image alt: ${file}`);
    assert.match(image[0], /\bwidth="\d+"/, `Missing image width: ${file}`);
    assert.match(image[0], /\bheight="\d+"/, `Missing image height: ${file}`);
  }
  pages.set(file, { html, ids });
}
for (const [file, { html, ids }] of pages) {
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [pathname, fragment] = href.split('#');
    let target = pathname ? path.resolve(root, '.' + pathname) : file;
    const info = await stat(target).catch(() => null);
    assert.ok(info, `Missing local resource ${href} in ${file}`);
    if (info.isDirectory()) target = path.join(target, 'index.html');
    assert.ok(files.includes(target), `Missing local resource ${href} in ${file}`);
    if (fragment) assert.ok(pages.get(target)?.ids.includes(fragment), `Missing fragment ${href} in ${file}`);
  }
  for (const match of html.matchAll(/\b(?:aria-controls|aria-labelledby|for)="([^"]+)"/g)) {
    for (const id of match[1].split(' ')) assert.ok(ids.includes(id), `Missing ID ${id} in ${file}`);
  }
}
for (const file of files.filter(file => file.endsWith('.css'))) {
  const css = await readFile(file, 'utf8');
  for (const match of css.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) {
    assert.ok(files.includes(path.resolve(root, '.' + match[1])), `Missing CSS asset: ${match[1]}`);
  }
}

// User guide: front matter, template, links, clips, raw Markdown and llms files.
const docs = await loadDocs().catch(error => assert.fail(error.message));
const keys = pageKeys(docs.pages);
const redirects = redirectKeys(docs.redirects);
const problems = [];
const media = await loadMedia().catch(error => assert.fail(`docs/media.json: ${error.message}`));
problems.push(...manifestProblems(media));
const clipExists = url => url in media;
for (const page of docs.pages) {
  problems.push(...referenceProblems(page, keys, redirects, clipExists));
  if (!files.includes(path.join(root, page.route, 'index.html'))) problems.push(`${page.route}: no HTML page in dist (run pnpm run build)`);
  if (!files.includes(path.join(root, `${page.route}.md`))) problems.push(`${page.route}.md: not in dist (run pnpm run build)`);
  const html = pages.get(path.join(root, page.route, 'index.html'))?.html ?? '';
  for (const [, url] of html.matchAll(/\b(?:src|poster|href)="(\/assets\/docs\/[^"]+)"/g)) problems.push(`${page.route}: clip address ${url} wasn't rewritten to a ${CDN_BASE} address (is it in docs/media.json?)`);
  if (!html.includes('rel="alternate" type="text/markdown"')) problems.push(`${page.route}: missing the Markdown alternate link`);
}
for (const [from, to] of Object.entries(docs.redirects)) {
  if (!files.includes(path.join(root, from, 'index.html'))) problems.push(`${from}: redirect page missing from dist`);
  if (!REDIRECT_TARGET.test(to)) problems.push(`${from}: redirect target ${to} must look like /docs/section/page/`);
  if (!keys.has(to.replace(/\/+$/, ''))) problems.push(`${from}: redirects to ${to}, which is not a docs page`);
}
const searchFile = path.join(root, 'docs/search-index.json');
if (!files.includes(searchFile)) problems.push('docs/search-index.json missing from dist');
else {
  const index = JSON.parse(await readFile(searchFile, 'utf8'));
  for (const page of docs.pages) {
    const entry = index.find(e => e.route === `/${page.route}/`);
    if (!entry) problems.push(`search-index.json doesn't list ${page.route}`);
    else if (!entry.title || !entry.section || !Array.isArray(entry.headings) || typeof entry.excerpt !== 'string') problems.push(`search-index.json: incomplete entry for ${page.route}`);
  }
}
for (const [file, { html }] of pages) {
  if (file.startsWith(path.join(root, 'docs') + path.sep)) continue; // the docs loop above reports these
  for (const [, url] of html.matchAll(/\b(?:src|poster)="(\/assets\/docs\/[^"]+)"/g)) problems.push(`${path.relative(root, file)}: clip address ${url} wasn't rewritten to a ${CDN_BASE} address (is it in docs/media.json?)`);
}
for (const [file, { html }] of pages) {
  if (!file.startsWith(path.join(root, 'docs') + path.sep)) continue;
  if (/redirect|has moved/i.test(html) && html.includes('http-equiv="refresh"')) continue;
  const visible = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<head>[\s\S]*?<\/head>/, '').replace(/<[^>]+>/g, ' ');
  assert.doesNotMatch(visible, BOT_TEXT, `Visible text for assistants and tools in ${file}`);
  assert.match(html, /rel="alternate" type="text\/plain" href="[^"]*\/llms\.txt"/, `Missing llms.txt alternate link in ${file}`);
}
// The Markdown copies and llms-full.txt must not point at a path that only exists in the source (links, clips, posters).
for (const file of files.filter(f => f.endsWith('.md') || f.endsWith('llms-full.txt'))) {
  if (/\/assets\/docs\//.test(await readFile(file, 'utf8'))) problems.push(`${path.relative(root, file)}: still points at /assets/docs/ (is the file in docs/media.json?)`);
}
for (const name of ['llms.txt', 'llms-full.txt']) if (!files.includes(path.join(root, name))) problems.push(`${name} missing from dist`);
const llms = files.includes(path.join(root, 'llms.txt')) ? await readFile(path.join(root, 'llms.txt'), 'utf8') : '';
for (const page of docs.pages) if (!llms.includes(`/${page.route}.md`)) problems.push(`llms.txt doesn't list ${page.route}`);
// Blog: every published post is built with its Markdown, feed entry, sitemap entry and share tags. Drafts are not built.
const allPosts = await loadPosts().catch(error => assert.fail(error.message));
const buildsDrafts = process.env.CLARA_BLOG_DRAFTS === '1';
const posts = publishedPosts(allPosts, buildsDrafts);
const read = async name => (files.includes(path.join(root, name)) ? readFile(path.join(root, name), 'utf8') : null);
const feed = await read('blog/feed.xml');
const sitemap = await read('sitemap.xml');
if (feed === null) problems.push('blog/feed.xml missing from dist');
if (sitemap === null) problems.push('sitemap.xml missing from dist');
if (!pages.has(path.join(root, 'blog/index.html'))) problems.push('blog/index.html missing from dist');
if (sitemap !== null && !sitemap.includes('<loc>https://claragtm.com/blog/</loc>')) problems.push('sitemap.xml doesn\'t list /blog/');
if (sitemap !== null && sitemap.includes('/404')) problems.push('sitemap.xml lists the 404 page');
for (const post of allPosts) {
  const built = files.includes(path.join(root, post.route, 'index.html'));
  if (post.draft && !buildsDrafts) {
    if (built || files.includes(path.join(root, `${post.route}.md`))) problems.push(`${post.route}: is a draft but was built`);
    if ([feed, sitemap, llms].some(text => text?.includes(`/${post.route}/`) || text?.includes(`/${post.route}.md`))) problems.push(`${post.route}: is a draft but is listed in the feed, sitemap or llms.txt`);
    if (files.some(file => file.startsWith(path.join(root, 'assets/blog', post.slug) + path.sep))) problems.push(`${post.route}: is a draft but its images were copied to dist`);
  }
}
for (const post of posts) {
  const html = pages.get(path.join(root, post.route, 'index.html'))?.html;
  if (!html) { problems.push(`${post.route}: no HTML page in dist (run pnpm run build)`); continue; }
  if (!files.includes(path.join(root, `${post.route}.md`))) problems.push(`${post.route}.md: not in dist`);
  const url = postUrl(post);
  for (const [name, text] of [['feed.xml', feed], ['sitemap.xml', sitemap], ['llms.txt', llms]]) if (text !== null && !text.includes(name === 'llms.txt' ? `/${post.route}.md` : url)) problems.push(`${post.route}: missing from ${name}`);
  for (const [label, pattern] of [['canonical', `<link rel="canonical" href="${url}"/>`], ['og:type article', '<meta property="og:type" content="article"/>'], ['twitter:card', '<meta name="twitter:card" content="summary_large_image"/>'], ['og:image', '<meta property="og:image" content="https://claragtm.com/'], ['Markdown alternate', `rel="alternate" type="text/markdown" href="${siteUrl}/${post.route}.md"`], ['feed link', 'type="application/rss+xml"'], ['Get early access link', 'data-access']]) if (!html.includes(pattern)) problems.push(`${post.route}: missing ${label}`);
  if (post.cover && !html.includes(`<meta property="og:image" content="https://claragtm.com${post.cover}"/>`)) problems.push(`${post.route}: og:image isn't the cover`);
  const ld = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html);
  try { assert.equal(JSON.parse(ld?.[1] ?? 'null')?.['@type'], 'BlogPosting'); } catch { problems.push(`${post.route}: missing or invalid BlogPosting JSON-LD`); }
  const body = /<div class="blog-body">([\s\S]*?)<\/div><footer/.exec(html)?.[1] ?? '';
  for (const img of body.matchAll(/<img\b[^>]*>/g)) if (!/\bloading="lazy"/.test(img[0])) problems.push(`${post.route}: article image isn't lazy-loaded`);
}
assert.deepEqual(problems, [], `Docs and blog problems:\n  - ${problems.join('\n  - ')}`);
const contributing = await readFile(new URL('../docs/CONTRIBUTING.md', import.meta.url), 'utf8');
assert.doesNotMatch(contributing, retiredName, 'Retired brand: docs/CONTRIBUTING.md');
assert.ok(!files.some(file => file.endsWith('CONTRIBUTING.md')), 'CONTRIBUTING.md must not be published');

console.log(`Checked ${pages.size} pages: local links, fragments, assets, IDs, metadata, accessible references, and Clara branding. Docs: ${docs.pages.length} pages with front matter, links, clips and llms files.`);
