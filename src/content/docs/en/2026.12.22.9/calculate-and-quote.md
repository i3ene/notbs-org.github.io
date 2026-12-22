---
title: Calculate and quote
description: Work out a price internally from material, hours and costs, turn it into the customer's quotation and issue changes as a new version.
locale: en
slug: calculate-and-quote
translationKey: calculate-and-quote
order: 12
audience: user
---

You can write a quotation directly, with articles, services and free lines. Or you work out the price first. A short video shows how: [Calculate a job and quote it](/en/demos/#video-calculation).

## Calculate

Calculations have their own permission. Without it, nobody sees hours, costs, markup or margin.

1. Open **Sales → Calculations** and choose **New calculation**. You don't need a customer yet.
2. Use **Add package** for each thing the customer gets, for example "Gripper and tool change". Each package becomes one line of the quotation.
3. Add material, labour or costs to the package. Material can come from an article or a bill of materials, drafts included. Service articles bring their hourly rates.
4. Costs of the whole project, such as project management or travel, go under **Costs of the whole project**. They are split across the packages by hours or by value.
5. **From cost to price** shows how material, markup, labour and reserve add up to the price. Change **Material markup**, **Reserve** and **Rounding per package** there. After saving, price and **margin** are calculated again.

If a quantity or price is still missing, the page says so. If purchase prices have changed since the last calculation, you choose whether to calculate again or keep the prices.

The assistant suggests missing items and hours from earlier calculations and names the quotation they come from. This works without an AI model. Suggesting packages from a customer's inquiry, or texts, needs a [connected model](../ai-model/).

## Write the offer

**Write the offer** takes over packages, texts and prices. **Offer for the customer** shows exactly what the customer sees. The calculation stays internal: it appears neither in the quotation nor in the customer's PDF. You have the **Internal PDF** for yourself.

You need the customer when you issue the quotation at the latest. **Issue quotation** asks for the validity and assigns the number. Nothing is sent to the customer at this point; send the PDF with **Send to customer** or yourself.

## Lines and texts

- Find **articles** by name or number while typing. You can enter your own price instead of the catalog price.
- **Services** are charged by the hour or as a flat rate, depending on how the article is set up.
- **Free lines** need no article, only a name and a price.
- Use **Add text** to describe a line, with paragraphs, bold, italic and lists. You can take the article's sales text or one of your recent texts. The text also appears on the order and the invoice.
- Discounts work per line and for the whole quotation.

## The customer wants a change

Choose **Start new version** in the issued quotation. Version 2 starts as a copy under the same number. Version 1 stays valid until you issue version 2. After that, the customer can only accept version 2; version 1 stays readable.

**Versions** shows what changed between two versions and opens the PDF of each. People who may read calculations also see the internal causes there.

## An order without a quotation

Not every order starts with a quotation. Under **Sales → Orders** you create an order directly: with articles, services, free lines, your own prices, discounts and a delivery date.

Mark services as done in the order. You can then invoice them, even without a delivery note.

Next: [Work with the Workspace](../using-nabs/).
