---
title: Improve website visibility
description: Check how search engines and AI assistants see your website, and get a prioritised list of what to fix.
order: 1
---
# Improve website visibility

Clara reads your website, checks what search engines and AI answer engines can understand, and turns what it finds into a short list of things to fix, with the evidence for each. Every check writes a report, and Clara keeps the history so you can see what changed. Set it to run weekly and Clara checks and reports on its own.

**Where to find it:** sidebar → **Plays** → category **Research** → **Improve website visibility**

The checks cover three goals:

- **SEO** (search engine optimisation): being found in Google and similar results.
- **AEO** (answer engine optimisation): being quoted as the answer when someone asks an assistant a question.
- **GEO** (generative engine optimisation): being understood and cited by AI assistants that write their own answers.

You don't pick one. Clara groups its findings under five topics. **Technical setup**, **Content** and **Speed** mostly help SEO. **Answering questions** helps AEO. **Clarity about who you are** helps AI assistants describe you correctly (GEO). See [Recommendations](/docs/grow/recommendations).

Clara only reads your site. It never changes it. The one way a change can reach your site is a draft pull request that you review and merge yourself. See [Fixes and pull requests](/docs/grow/website-fixes).

## Add a website and start the first check

1. Open **Plays**, choose the **Research** tab and click the **Improve website visibility** card. A dialog opens: "Three short steps; the last two are optional." The steps are **Website**, **Search Console** and **GitHub**.
2. In **Website**, type the address, for example `example.com`.
3. In **Product**, choose the product the website belongs to, or **Organization-level**.
4. Click **Next**.
5. In the **Search Console** step, connect Google if you want real search numbers. Otherwise click **Skip for now**. See [Google Search Console for a website](/docs/grow/search-console).
6. In the **GitHub** step, connect GitHub and choose the **Repository behind the website** and the **Base branch** if you want Clara to propose fixes as draft pull requests. Otherwise click **Skip and start**. If you connected something, the button reads **Finish and start**.
7. You land on the website's page with the message "The first check has started." The check takes a few minutes. See [Your website overview](/docs/grow/visibility-report).

<video src="/assets/docs/grow/visibility-start.mp4" poster="/assets/docs/grow/visibility-start.jpg" autoplay muted loop playsinline aria-label="Typing example.com in the Improve website visibility dialog, choosing Acme Analytics, clicking Next, seeing that the website already has its page, and clicking Open it to land on its Overview."></video>

If the website is already set up, the dialog shows "already has its page" with an **Open it** button. Existing websites also appear under "Or open one you already check".

> **Note:** Running the play needs the Editor role. Connecting Google or GitHub is for organization admins. If you aren't one, the step says the service "isn't connected. An organization admin connects it on the Connectors page; you can skip this for now."

> **Note:** A website belongs to a product. People without access to that product can't see it. See [Product page and product access](/docs/context/product-page).

## See all your websites

Search for **Website visibility** in the global search to open the **Websites** page. You can also open one website from **My work**, or from the **Improve website visibility** card (the setup dialog lists your websites under "Or open one you already check"). The page is called **Websites**: "How search engines and AI assistants see your websites, and what to do about it."

1. Open the **Websites** page.
2. Each website shows its latest check status: **Not checked yet**, **Running**, **Done**, **Stopped** or **Cancelled**.
3. Click a website to open it.
4. Click **Check a website** to add another one.

With no websites, the page reads **No websites yet**: "Check a website to see how it shows up in search and AI answers."

<video src="/assets/docs/grow/visibility-websites-list.mp4" poster="/assets/docs/grow/visibility-websites-list.jpg" autoplay muted loop playsinline aria-label="The Websites page with one site marked Done and one marked Running; the cursor hovers each, then clicks the first and the website opens on its Overview."></video>

> **Note:** There is no sidebar entry for this page. Reach it with global search or from **My work**.

## FAQ

**What do SEO, AEO and GEO mean?** SEO is being found in search results. AEO is being quoted as the answer to a question. GEO is being understood and cited by AI assistants that write answers. Clara checks all three and groups what it finds under topics such as **Technical setup** and **Content**.

**Does Clara change my website?** No. Clara reads it within safe limits. If you connect GitHub, it can prepare a change and open a draft pull request, but you review and merge it.

**How often does it check?** Once, when you start it. You can set daily, every two days or weekly checks on the website's page. See [Your website overview](/docs/grow/visibility-report).

**Do I need Search Console?** No. Checks work without it. Search Console adds Google's clicks, times shown and average position to the reports.

**Why can't I see a website a colleague added?** A website belongs to a product, and you need access to that product to see it.

## Next steps
- [Your website overview](/docs/grow/visibility-report)
- [Recommendations](/docs/grow/recommendations)
- [Google Search Console for a website](/docs/grow/search-console)
