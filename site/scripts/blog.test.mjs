import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { loadPosts, publishedPosts, postProblems, renderPostBody, imageSize, imagesIn, parseDate, readingMinutes, blogIndex, blogPostPage, blogPostHead, rssFeed, sitemapXml, blogLlmsLines } from './blog.mjs';

// A 2x1 PNG header is enough for the size reader.
const png = (w, h) => { const b = Buffer.alloc(33); b.writeUInt32BE(0x89504e47, 0); b.writeUInt32BE(w, 16); b.writeUInt32BE(h, 20); return b; };
const front = (extra = {}) => Object.entries({ title: 'A post', description: 'About a post.', date: '2026-12-01', author: 'Ada', author_role: 'Writer', ...extra }).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${v}`).join('\n');
const post = (extra, body = 'Hello.') => `---\n${front(extra)}\n---\n\n${body}\n`;

async function fixture(files, images = {}) {
  const root = await mkdtemp(path.join(tmpdir(), 'blog-'));
  const blog = path.join(root, 'blog');
  const assets = path.join(root, 'assets');
  await mkdir(blog, { recursive: true });
  for (const [name, text] of Object.entries(files)) await writeFile(path.join(blog, name), text);
  for (const [url, buf] of Object.entries(images)) { const file = path.join(assets, url.replace(/^\/assets\//, '')); await mkdir(path.dirname(file), { recursive: true }); await writeFile(file, buf); }
  return { blog, assets };
}

test('parses front matter, orders newest first and reads the reading time', async () => {
  const { blog, assets } = await fixture({ 'old.md': post({ title: 'Old', date: '2026-01-02' }), 'new.md': post({ title: 'New: with colon', date: '2026-03-04' }, 'word '.repeat(450)), 'README.md': 'not a post' });
  const posts = await loadPosts(blog, assets);
  assert.deepEqual(posts.map(p => p.slug), ['new', 'old']);
  assert.equal(posts[0].title, 'New: with colon');
  assert.equal(posts[0].minutes, 3);
  assert.equal(posts[1].minutes, 1);
});

test('drafts are not published unless asked for', async () => {
  const { blog, assets } = await fixture({ 'live.md': post({}), 'wip.md': post({ draft: 'true' }) });
  const posts = await loadPosts(blog, assets);
  assert.deepEqual(publishedPosts(posts).map(p => p.slug), ['live']);
  assert.deepEqual(publishedPosts(posts, true).map(p => p.slug).sort(), ['live', 'wip']);
});

test('missing folder means no posts', async () => {
  assert.deepEqual(await loadPosts('/nonexistent-blog-dir', '/nonexistent'), []);
});

test('front matter problems are reported together', async () => {
  const { blog, assets } = await fixture({ 'bad.md': post({ title: null, date: '2026-02-31', draft: 'maybe', author_role: null }), 'Bad Name.md': post({}) });
  await assert.rejects(() => loadPosts(blog, assets), error => {
    for (const text of ['front matter needs title', 'needs a date written as YYYY-MM-DD', 'front matter needs author_role', '"draft" must be true or false', 'lowercase words']) assert.ok(error.message.includes(text), text);
    return true;
  });
  const none = await fixture({ 'x.md': '# no front matter' });
  await assert.rejects(() => loadPosts(none.blog, none.assets), /missing front matter/);
});

test('images must exist, live in the post folder and have alt text', async () => {
  const have = new Set(['/assets/blog/p/a.png']);
  const check = (body, extra = {}) => postProblems({ slug: 'p', title: 't', description: 'd', date: '2026-01-01', author: 'a', author_role: 'r', body, ...extra }, url => have.has(url));
  assert.deepEqual(check('![A diagram](/assets/blog/p/a.png "Caption")'), []);
  assert.match(check('![](/assets/blog/p/a.png)').join(), /needs alt text/);
  assert.match(check('![ ](/assets/blog/p/a.png)').join(), /needs alt text/);
  assert.match(check('![Alt](/assets/blog/p/missing.png)').join(), /doesn't exist/);
  assert.match(check('![Alt](/assets/blog/other/a.png)').join(), /must live under \/assets\/blog\/p\//);
  assert.match(check('![Alt](https://example.com/a.png)').join(), /must live under/);
  assert.deepEqual(check('```\n![](x)\n```\n`![](y)`'), []);
  assert.match(check('x', { cover: '/assets/blog/p/a.png' }).join(), /cover_alt/);
  assert.match(check('x', { cover: '/assets/blog/p/gone.png', cover_alt: 'c' }).join(), /doesn't exist/);
  assert.deepEqual(check('x', { cover: '/assets/blog/p/a.png', cover_alt: 'c' }), []);
});

test('loadPosts fails on a missing image and reads sizes from disk', async () => {
  const body = '![Chart](/assets/blog/a/chart.png "The caption")';
  const ok = await fixture({ 'a.md': post({ cover: '/assets/blog/a/cover.png', cover_alt: 'Cover' }, body) }, { '/assets/blog/a/chart.png': png(800, 400), '/assets/blog/a/cover.png': png(1200, 630) });
  const [loaded] = await loadPosts(ok.blog, ok.assets);
  assert.match(loaded.html, /<img src="\/assets\/blog\/a\/chart.png" alt="Chart" width="800" height="400" loading="lazy" decoding="async"\/>/);
  assert.match(loaded.html, /<figcaption>The caption<\/figcaption>/);
  assert.match(loaded.html, /<a class="blog-zoom" href="\/assets\/blog\/a\/chart.png" target="_blank" rel="noopener"/);
  const bad = await fixture({ 'a.md': post({}, body) });
  await assert.rejects(() => loadPosts(bad.blog, bad.assets), /chart\.png doesn't exist/);
});

test('image sizes: PNG, GIF, SVG', () => {
  assert.deepEqual(imageSize(png(10, 20)), { width: 10, height: 20 });
  assert.deepEqual(imageSize(Buffer.from('<svg xmlns="x" viewBox="0 0 300 150"></svg>'), 'a.svg'), { width: 300, height: 150 });
  assert.deepEqual(imageSize(Buffer.from('<svg width="64px" height="32"></svg>'), 'a.svg'), { width: 64, height: 32 });
  assert.equal(imageSize(Buffer.from('nope'), 'a.txt'), null);
});

test('rendering escapes raw HTML, drops unsafe links, and wraps tables', () => {
  const html = renderPostBody('<script>alert(1)</script>\n\n[bad](javascript:alert(1)) [ok](/docs/) [out](https://example.com)\n\n<!-- note -->\n\n| a | b |\n| - | - |\n| 1 | 2 |\n\n## Heading\n\n## Heading');
  assert.doesNotMatch(html, /<script/);
  assert.match(html, /&lt;script&gt;/);
  assert.doesNotMatch(html, /javascript:/);
  assert.match(html, /<a href="\/docs\/">ok<\/a>/);
  assert.match(html, /<a href="https:\/\/example.com" rel="noopener">out<\/a>/);
  assert.match(html, /<div class="blog-table"[^>]*><table>/);
  assert.match(html, /<h2 id="heading">/);
  assert.match(html, /<h2 id="heading-2">/);
});

test('unsafe URLs, a body title and the retired name are rejected', () => {
  const base = { slug: 'p', title: 't', description: 'd', date: '2026-01-01', author: 'a', author_role: 'r' };
  const run = body => postProblems({ ...base, body }, () => true).join();
  assert.match(run('[x](javascript:alert(1))'), /javascript:/);
  assert.match(run('<a href="data:text/html,x">x</a>'), /javascript:/);
  assert.match(run('# Title again'), /start headings at "## "/);
  assert.match(run(`About ${['Mo', 'tif'].join('')}`), /retired product name/);
});

test('dates are real calendar dates', () => {
  assert.ok(parseDate('2026-12-15'));
  assert.equal(parseDate('2026-02-30'), null);
  assert.equal(parseDate('15/12/2026'), null);
  assert.equal(readingMinutes('<p>one two three</p>'), 1);
});

async function sample() {
  const { blog, assets } = await fixture({
    'first.md': post({ title: 'First & <best>', description: 'Say "hi" & more', date: '2026-02-01', cover: '/assets/blog/first/c.png', cover_alt: 'The cover' }, '## Part\n\nText.'),
    'second.md': post({ title: 'Second', date: '2026-03-01' }),
  }, { '/assets/blog/first/c.png': png(1200, 630) });
  return loadPosts(blog, assets);
}

test('index lists newest first with cover, author and reading time; empty state is calm', async () => {
  const posts = await sample();
  const html = blogIndex(posts);
  assert.ok(html.indexOf('/blog/second/') < html.indexOf('/blog/first/'));
  assert.match(html, /width="1200" height="630"/);
  assert.match(html, /1 min read/);
  assert.match(html, /First &amp; &lt;best&gt;/);
  const empty = blogIndex([]);
  assert.match(empty, /first posts are on their way/);
  assert.doesNotMatch(empty, /<ol/);
});

test('article page has title, byline, cover, footer call to action and JSON-LD', async () => {
  const [, first] = await sample();
  const html = blogPostPage(first);
  assert.match(html, /<h1>First &amp; &lt;best&gt;<\/h1>/);
  assert.match(html, /<time datetime="2026-02-01">1 February 2026<\/time>/);
  assert.match(html, /Ada/);
  assert.match(html, /class="blog-cover"/);
  assert.match(html, /data-access>Get early access/);
  assert.match(html, /href="\/blog\/"/);
  const head = blogPostHead(first);
  const ld = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(head)[1]);
  assert.equal(ld['@type'], 'BlogPosting');
  assert.equal(ld.headline, 'First & <best>');
  assert.equal(ld.datePublished, '2026-02-01');
  assert.deepEqual(ld.image, ['https://claragtm.com/assets/blog/first/c.png']);
  assert.doesNotMatch(head, /<best>/);
  assert.match(head, /blog\/first\.md/);
  assert.match(head, /blog\/feed\.xml/);
});

test('feed, sitemap and llms lines', async () => {
  const posts = await sample();
  const feed = rssFeed(posts);
  assert.match(feed, /<rss version="2.0"/);
  assert.match(feed, /<link>https:\/\/claragtm.com\/blog\/second\/<\/link>/);
  assert.ok(feed.indexOf('/blog/second/') < feed.indexOf('/blog/first/'));
  assert.match(feed, /<title>First &amp; &lt;best&gt;<\/title>/);
  assert.match(feed, /<description>Say &quot;hi&quot; &amp; more<\/description>/);
  assert.match(feed, /<pubDate>Sun, 01 Feb 2026 00:00:00 GMT<\/pubDate>/);
  assert.doesNotMatch(rssFeed([]), /<item>/);
  const map = sitemapXml([{ route: '' }, { route: 'blog' }, { route: 'blog/first', lastmod: '2026-02-01' }]);
  assert.match(map, /<loc>https:\/\/claragtm.com\/<\/loc>/);
  assert.match(map, /<loc>https:\/\/claragtm.com\/blog\/first\/<\/loc><lastmod>2026-02-01<\/lastmod>/);
  assert.match(blogLlmsLines(posts).join('\n'), /\[Second\]\(https:\/\/claragtm.com\/blog\/second.md\)/);
  assert.deepEqual(blogLlmsLines([]), []);
});

test('imagesIn ignores code', () => {
  assert.deepEqual(imagesIn('![a](/x.png "t")\n\n```\n![b](/y.png)\n```').map(i => i.src), ['/x.png']);
});

test('image addresses cannot climb out of the post folder', () => {
  const have = () => true;
  const run = body => postProblems({ slug: 'p', title: 't', description: 'd', date: '2026-01-01', author: 'a', author_role: 'r', body }, have).join();
  for (const src of ['/assets/blog/p/../q/a.png', '/assets/blog/p/../../og-image.png', '/assets/blog/p/%2e%2e/a.png', '/assets/blog/p/a.png?x=1', '/assets/blog/p/..\\a.png']) assert.match(run(`![Alt](${src})`), /must live under/, src);
  assert.equal(run('![Alt](/assets/blog/p/sub/a.png)'), '');
  assert.match(postProblems({ slug: 'p', title: 't', description: 'd', date: '2026-01-01', author: 'a', author_role: 'r', body: 'x', cover: '/assets/blog/p/../x.png', cover_alt: 'c' }, have).join(), /must live under/);
});

test('unknown front matter keys and skipped heading levels are reported', async () => {
  const { blog, assets } = await fixture({ 'a.md': post({ 'cover-alt': 'x' }, '## One\n\n#### Four') });
  await assert.rejects(() => loadPosts(blog, assets), error => /unknown front matter key "cover-alt"/.test(error.message) && /skips a level/.test(error.message));
});

test('a linked image has no nested link or figure, and a heading called Main gets its own id', () => {
  const html = renderPostBody('[![Alt text](/assets/blog/p/a.png)](https://example.com)\n\n## Main', () => ({ width: 10, height: 10 }));
  assert.doesNotMatch(html, /<figure/);
  assert.equal([...html.matchAll(/<a /g)].length, 1);
  assert.doesNotMatch(html, /id="main"/);
});

test('titles with ampersands are escaped in the feed and the head', async () => {
  const [, first] = await sample();
  assert.match(rssFeed([first]), /First &amp; &lt;best&gt;/);
  assert.doesNotMatch(rssFeed([first]), /<enclosure/);
  assert.match(blogPostHead(first), /<meta name="author" content="Ada"\/>/);
});

test('a post without a cover falls back to the default card in structured data', async () => {
  const [second] = await sample();
  const ld = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(blogPostHead(second))[1]);
  assert.deepEqual(ld.image, ['https://claragtm.com/assets/og-image.png']);
});

test('a post may embed a <video> clip, but other raw HTML is still shown as text', () => {
  const html = renderPostBody('<video controls src="/assets/docs/launch/a.mp4"></video>\n\n<script>alert(1)</script>');
  assert.doesNotMatch(html, /<p><video/);
  assert.match(html, /<video controls src="\/assets\/docs\/launch\/a\.mp4"><\/video>/);
  assert.doesNotMatch(html, /<script>/);
});

test('a <video> in a post may not carry event handlers, styles or script addresses', () => {
  for (const bad of ['<video controls onloadstart="alert(1)"></video>', '<video controls style="x"></video>', '<video controls src="javascript:alert(1)"></video>', '<video controls poster="//evil.example/p.jpg"></video>', '<video controls><source src="/a.mp4" onerror="x"></video>']) {
    const html = renderPostBody(bad);
    assert.doesNotMatch(html, /<(?:video|source)\b[^>]*(?:\bon\w+=|\bstyle=|javascript:|\/\/evil)/, bad);
    assert.match(html, /&quot;|&lt;/, bad);
  }
  assert.match(renderPostBody('<video controls preload="none" playsinline width="1280" height="720" poster="/a.jpg" aria-label="x"><source src="/a.mp4" type="video/mp4"></video>'), /<video controls/);
});
