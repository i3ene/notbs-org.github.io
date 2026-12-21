---
title: Using Not Another Business System
description: What the Workspace can do today, how an order moves through it, how to work with the assistant and where to find the administration.
locale: en
slug: using-nabs
translationKey: using-nabs
order: 7
audience: user
---

Use the search at the top (**Ctrl K**) to find an **Article** by name or **Article no.**, open an order or ask the assistant a question. For direct navigation, choose a module and then a section in the left sidebar. On a phone, open **Menu**. The browser tab shows the current page, such as “Workspace · NABS”.

You only see the modules and sections your role allows.

## The start page

The start page (**Workspace**) shows what needs doing today.

- **Today** counts what needs attention, for example “Quotations expiring within 7 days” or “Articles to reorder”. Each row leads to the matching filtered list. When nothing is open, it says “Nothing needs your attention right now.”
- **My tasks** lists the next steps that are yours, with due dates and overdue ones marked. A click opens the record. There is no “done” button: once you do the step, the task goes away.

If you share an area with colleagues, you also see **Open in my area** with **Take over** and, collapsed, **With colleagues**. Hand a task you took over back with **Give back to the area**.

When you are away, choose **Away …** in the account menu, then **Mark as away**, optionally with your last day away. The tasks you took over are open in your area again. **I am back** ends the absence. The menu entry appears when you share an area with others. Administrators can also mark other people away under **Administration → Users**.

## Where to find what

| Module          | Sections                                                                                           |
| --------------- | -------------------------------------------------------------------------------------------------- |
| Workspace       | Start page with **Today** and **My tasks**                                                         |
| Order flow      | Every open customer order as a board, by stage                                                     |
| Master data     | Articles, Article classes, Business partners, Import                                               |
| Sales           | Quotations, Orders, Invoices                                                                       |
| Manufacturing   | Material needs, BOM Explorer, Stockable production runs                                            |
| Purchase orders | Purchase orders, Supplier invoices, Reorder, New purchase order for stock                          |
| Finance         | Open items, Export for the tax advisor                                                             |
| Warehouses      | Warehouses, [Goods receipts](../goods-receipt/), Kanban replenishment, Correct stock, Import stock |
| Documents       | Documents, Inbound mail                                                                            |
| Administration  | See [below](#administration)                                                                       |

## An order from start to finish

1. **Quotation:** Under **Sales → Quotations**, open a quotation, review the lines and prices and issue it.
2. **Order:** Convert an accepted quotation to an order and confirm the order.
3. **Purchasing:** On the order, check which quantities are reserved and what is missing. Review the proposed purchases by supplier, then create drafts. Issuing a purchase order is a separate action.
4. **Goods receipt:** Check the delivery against the purchase order and record the quantities received. [Goods receipts](../goods-receipt/) shows each booking and what is still open.
5. **Shipment:** Ship the ready quantities. For articles tracked by serial number, enter the numbers when shipping. Open the delivery note for the shipment.
6. **Invoice:** On the order, choose **Create invoice**, then the delivery notes to bill, the VAT per line and, optionally, payment terms. **Issue invoice** creates it.
7. **Payment:** Open the invoice under **Sales → Invoices** and choose **Record payment**. A partial payment leaves the rest open.

The invoice also offers **Open PDF**, **Download e-invoice (XML)** and **Send to customer**. The invoice list filters by **Open**, **Overdue** and **Paid**.

On a record, the breadcrumb and process bar (Quotation → Order → Reservation → Shipment → Invoice) stay above the work. On wide screens the steps stay beside it, on narrow screens they move above it.

## Order flow and order file

**Order flow** in the sidebar shows every open customer order across the full width, one column per stage, such as Procurement, Shipment or Invoicing. Orders at risk or blocked are marked and counted at the top. Filter by **Delivery date**, and with **Held up by** by the area where it is stuck: **Sales**, **Purchasing**, **Warehouse** or **Finance**. Switch from **Board** to **List** if you prefer.

A click on a card opens the **Order file**. From the order, use **Open order file**. The file shows:

- the process bar and the **Linked records**, such as purchase orders and goods receipts,
- the **Timeline** with everything that happened, the **Lines** and the **Documents** to download,
- when there is a problem, a **Date at risk** or **Blocked** card with the reasons and the **Next step**, linked to the record it concerns.

## Mail in the work step

Incoming mail lands in the step it belongs to. The Quotations, Orders, Purchase orders, Supplier invoices and Goods receipts lists show a **New by mail** block at the top. Quotations, orders, invoices, purchase orders and supplier invoices have a **Mail** section with the conversation. There you can **Reply**, mark a mail **Done**, set its **Priority** or **Delete** it. Use **Assign** to link an unassigned mail to a record (see below).

With **Prepare**, the assistant prepares the next step from the mail: a quotation draft from a customer request, the order for a quotation from a customer order, or the dates on a purchase order from a supplier confirmation. You review the proposal and confirm it. All mail is under **Documents → Inbound mail**.

### Assign a mail

Open the mail under **Documents → Inbound mail** and choose **Assign**.

- If the sender address already belongs to a partner, or the mail names a record number, a **Suggestion** with the reason is shown at the top. **Choose** takes it.
- Otherwise type a number such as `SO-7` under **Record number**, or a name, code or number under **Partner**. Matches appear while you type.
- Then decide: **Link only this mail**, or **Tie the sender to … from now on**. With the second, further mail from that address goes to the partner by itself.
- If you don't know yet, choose **Still unclear**. The mail stays under Inbound mail.

## Check supplier invoices

Under **Purchase orders → Supplier invoices**, use **Upload invoice** for an XML e-invoice or a ZUGFeRD PDF. To take an e-invoice from the inbound mail, use **Check as supplier invoice**. The invoice is compared with the purchase order and the goods receipt; price or quantity deviations are marked line by line.

Then decide: **Approve**, **Dispute** with a reason, or later **Mark paid**. With deviations, you say why you accept them. Nothing is posted.

## Open items and the export for the tax advisor

**Finance → Open items** shows unpaid customer invoices (**Receivables**) and approved supplier invoices not yet paid (**Payables**). Tiles sum the amounts by days past due: **Not due**, **1–30 days**, **31–60 days**, **Over 60 days**. A click filters the list.

Under **Finance → Export for the tax advisor**, choose **Create new export**, the period (such as **Last month**) and customer or supplier invoices. You get a booking batch (CSV) and a ZIP with every invoice document. If the period was exported before, choose whether to export only new invoices or all of them again.

Not Another Business System does not keep accounts. The amounts come straight from the invoices and payments; your tax advisor does the bookkeeping.

## Articles, prices and serial numbers

An article shows its files, its bill of materials and, under **Prices and supplier**, its prices. With **Edit prices and supplier** and **Add quantity price** you set prices by quantity: a different unit price from a given quantity on. Quotation and order lines then show “Price from …”. Proposed purchases point out when a slightly larger quantity costs less in total.

Find a delivered unit by its serial number: type it into the search or follow the link in the order’s shipments. The page shows **Installed now**, **As delivered** and **Service and retrofits**. **Record service** adds maintenance or a part replacement. On the article, the **Delivered machines** tab lists the units it is built into.

## Customer and supplier file

Under **Master data → Business partners**, open a partner and then its **File**. Depending on the role it is the **Customer file** or the **Supplier file**.

- **To do** comes first: for example an overdue invoice, an unanswered mail or a purchase order that arrives later than a customer order needs it. Each line names the next step and links the record.
- The timeline shows quotations, orders, deliveries, invoices, purchase orders, goods receipts and mail with this partner, newest first.
- **Figures** sum things up: for a customer revenue, open items and open orders; for a supplier open purchase orders, **Delivered on time** and open supplier invoices.

Sections your role may not read are left out with a note instead of looking empty.

## Shelves

In a small shop the storage locations are the shelves. On an article, **Stock on shelves** shows how many pieces lie on which shelf and how many lie **On no shelf** yet. With the permission to put stock away, **Move** takes pieces to another shelf. A goods receipt suggests the shelf where the article already lies.

You create the shelves in the warehouse layout under **Warehouses**.

## BOM workbench

Under **Manufacturing → BOM Explorer**, open a BOM revision. The workbench shows tiles at the top: **Material cost**, **Bought parts**, **Assemblies**, parts **Without supplier**, parts **Not in stock** and the **Findings**.

- **Structure:** every level as a tree, with pieces per assembly and per unit, unit price and cost. Icons mark missing suppliers, missing stock and findings. **Only problems** hides everything else.
- **Compare:** two revisions side by side. You see which parts were added, removed or changed, and what that costs.
- **Analysis:** the plausibility check against a **reference**, a released revision you know to be right. It reports parts that are missing, quantities far off (from 1.5 times or below two thirds), parts replaced by one at least 20 % dearer or cheaper, extra parts, parts without a price or main supplier, and material costs 10 % or more off.

**Mark as reference** makes a released revision the reference; you need the permission to release BOMs. **Explain with the assistant** puts the findings into words. The check itself works without AI and changes nothing: you decide what to correct.

## API access and BOM import

Other systems, such as a CAD or PDM system, use the same API as the Workspace. An administrator creates an access with a name and roles under **Administration → API accesses**. The **Secret** is shown once; if it is lost, **New secret** creates another. Everything the system does is recorded under the access's name. An API access never manages users or roles.

With `POST /v1/manufacturing/boms:import` the other system sends a whole bill of materials in one call. Missing articles are registered and empty facts such as the purchase price are filled; the import never overwrites stored facts. The result is drafts. On the draft, **Imported from another system** shows who sent it, the CAD revision, the drawing number and the import report with new articles, deviations and the plausibility check. A person releases it. How to set up an access and call the import: [Access for other systems](https://github.com/notbs-org/core/blob/main/docs/api-access.md).

## Working with the assistant

The input at the top of every page takes searches and questions in your own words. **Ctrl+Enter** (Mac: **Cmd+Enter**) sends the text straight to the assistant. For example:

- “What needs my attention today?”
- “What arrives tomorrow?”
- “Overdue invoices”
- “Revenue this month”
- “Top customers”

The assistant answers with a short sentence and a small table, names the records it used and offers follow-up questions. It only sees what you may see. When something should change, such as a purchase order, it prepares the action and **you confirm** it. Nothing changes without a person. Everything also works without the assistant, through the sidebar.

## Administration

Administrators find these areas under **Administration**:

| Area         | What you do there                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------- |
| Users        | Add people, disable accounts, see the last sign-in, mark someone away.                            |
| Roles        | A matrix of what each role may do. Permissions new in a release are marked.                       |
| Companies    | Check your permissions for each company and organization.                                         |
| Letterhead   | Company name, address and logo for the PDFs.                                                      |
| Mail         | Mailboxes for incoming (IMAP) and outgoing (SMTP) mail, each with its purpose.                    |
| API accesses | Create accesses for other systems with a name and roles, renew the secret, delete an access.      |
| AI & models  | Choose the assistant routing, check models and connections, see the monthly budget.               |
| System       | Review checks and releases. With Diagnostics and the host agent, confirm an update with a backup. |

### AI & models

**Administration → AI & models** shows whether the assistant reaches a model. Each model lists its last successful call and last error; **Test the connection** checks right away. **Assistant routing** shows which model profile is saved for which task and which one is active. **Change routing** picks another one and saves it. You also see the **Shared monthly budget** and the state of the document search.

The operator sets up models, connections and the budget on the server: [Connect an AI model](../ai-model/). Without a model the assistant is off; everything else keeps working.

The release name in the footer, such as `2026.12.19.4`, opens the build of every service and what’s new. How updates and backups work on the server: [Updates and backups](../updates-and-backups/).
