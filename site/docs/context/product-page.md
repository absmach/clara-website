---
title: Product page and product access
description: Review what Clara understands about a product, set its marketing direction, give it its own brand and sources, and decide who can use it.
order: 2
---
# Product page and product access

Each product has a page where you check what Clara understands, set its marketing direction and brand, add sources and see recent work. This is also where you decide who can open and manage the product.

**Where to find it:** sidebar → **Products** → a product

If you manage the product, the header has **Edit details** (name, website, description, tagline and social links) and **Manage access**. The tabs are **Overview**, **Brand**, **Sources** and **Activity**. Only people who manage the product see **Brand**.

## What the Overview shows

- **What Clara understands.** A summary of the product with a status: **Reviewed context**, **Draft context**, **Generating**, **Needs another look** or **Not reviewed**. A draft was generated but nobody has verified it yet.
- **Marketing direction.** Why customers should choose the product, your current offer and your business goal, with a setup checklist below it. See below.
- **Made with this context.** Recent drafts for this product.

## Let Clara learn the product

1. Open the **Sources** tab and click **Add source**. Add the product's website, docs, a GitHub repository or a file. See [Knowledge sources](/docs/context/knowledge-sources).
2. When the sources are ready, go back to **Overview** and click **Read the full understanding** (or **Open understanding**).
3. Open **Review and edit** and click **Generate from evidence**. Clara writes the understanding from the product's sources.
4. Check it against the sources and fix anything wrong. Each field takes one statement per line. In the form, "Who it helps" is **Supported use cases**, "What we should not claim" is **Unsupported use cases** and "What sets it apart" is **Differentiators**. Click **Save draft**.
5. When it is accurate, click **Verify profile**. The status changes to **Reviewed context**.

<video src="/assets/docs/context/product-understanding.mp4" poster="/assets/docs/context/product-understanding.jpg" autoplay muted loop playsinline aria-label="On the Acme Analytics Overview, opening the understanding, clicking Generate from evidence, reviewing the filled-in form, clicking Save draft and then Verify profile; the product shows Reviewed context"></video>

> **Note:** Clara writes the understanding only from the product's own evidence. Review it before you rely on it.

## Give the product its own brand

The **Brand** tab has the same fields as the organization's [Brand guidelines](/docs/context/brand): **Brand voice**, **Audience**, **Writing guidelines**, **Style**, **Keywords** and **Avoid list** for how the product sounds, and the logos, **Color palette**, **Heading font** and **Body font** for how it looks. Only the tagline is elsewhere, in **Edit details**. Every field starts as **Inherited**, showing the organization's value. Type in a field, upload a logo or pick a colour to override just that one. The product's images, carousels and videos use its own look.

1. Open the **Brand** tab.
2. Change only the fields that should differ from the organization. Upload a logo by clicking it or dragging a file onto it (PNG, JPEG or SVG, up to 1 MB). Pick colours with **Choose colors**.
3. Click **Save brand**.

To take one field back to the organization's value, click **Use organization's** under it, or **Remove** for a logo. **Reset to shared guidelines** clears all of the product's voice, writing guidelines, logos, colours and fonts after you confirm.

The product's logo also appears on its card on the **Products** page and at the top of its page. A product without a logo shows the organization's.

<!-- CLIP: context/product-brand-tab — On a product's Brand tab, type a brand voice, pick an accent colour with Choose colors and click Save brand; the voice field shows Customized -->

## Set the marketing direction

The marketing direction is what your team wants to say and achieve: **Why choose this product?**, the **Current offer** (a free trial, a demo, a launch or a promotion, with its conditions) and the **Business goal**, ideally with a target and a time window. Click **Edit direction**, answer the three questions and click **Save direction**.

Clara uses the direction in your marketing plans and whenever it writes about the product: in chats tagged with the product, in drafts and in videos. It treats your answers as your team's intent, not facts to prove, so it can mention your offer without a source. Replies to comments don't use it. Saving a direction doesn't change existing plans, approvals or verified product facts.

Below the direction, a checklist shows what the product still needs before planning: **Sources added**, **Understanding reviewed** and the direction itself. Each missing step has a link to fix it. When all three are done it shows **Ready for planning**. **Review your plan** opens the plan in **Calendar**.

## Give people access

1. Click **Manage access**.
2. Choose a **Person** from your organization and a **Role**.
3. Click **Grant access**.

<video src="/assets/docs/context/product-manage-access.mp4" poster="/assets/docs/context/product-manage-access.jpg" autoplay muted loop playsinline aria-label="Clicking Manage access on the Acme Insights product, choosing Jane Doe and the Viewer role and clicking Grant access; Jane Doe appears in the list as a Viewer"></video>

- **Viewer** can read the product and what is made with it.
- **Manager** can also edit the product, manage its sources and manage its people.
- Organization admins always have access to every product. They aren't added by hand.

Change a role with the selector next to the person. **Remove access** takes it away.

Only organization members can be added. Admins can follow **Invite people to the organization** from the dialog. Other managers need to ask an admin.

> **Note:** If you open a product you can't access, you see "That product wasn't found, or you don't have access to it." Chats tagged with a product can be opened by everyone with access to it. See [Chat history and sharing](/docs/chat/chats).

## The Sources and Activity tabs

- **Sources** lists the product's sources. Organization-wide context also applies. **Sync all** and **Add source** need manager access.
- **Activity** shows recent work and conversations for the product.

## FAQ

**How do I stop a product using the organization's voice?** Open its **Brand** tab, write the product's own voice and click **Save brand**.

**Why does it say Draft context?** The understanding was generated but nobody has verified it yet. Review it and click **Verify profile**.

## Next steps
- [Products](/docs/context/products)
- [Knowledge sources](/docs/context/knowledge-sources)
- [Brand guidelines](/docs/context/brand)
