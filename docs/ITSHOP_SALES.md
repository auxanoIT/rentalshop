# ITshop sales catalogue

The `/pre-owned` route is separate from rental checkout and the estimator. Header, homepage and footer links make it discoverable. Enquiries go to the sales number provided in the inventory workbook, +234 806 062 0007. No sales payment is collected online.

The catalogue supports model/specification search, brand filtering, price sorting and incremental loading in groups of 12. Each device has a shareable `/pre-owned/[productId]` detail page, metadata and a sitemap entry. Summary specifications are extracted from the original description; full condition text remains visible on the detail page.

## Inventory source

Read-only snapshot of [Public Sales List](https://docs.google.com/spreadsheets/d/1D9CV9aVIdmaTJ1tAOXmwyVnzKOfhC8uL/edit), last modified December 1, 2026. The visible tabs are `Laptop Price List` and `ELITEBOOK LAPTOPS`. There are no monitors in the workbook. The hidden `Desktops` tab was excluded from this laptop import.

The public snapshot is `src/data/shop-products.json`: 88 individual listings across 14 models. Repeated serial numbers were deduplicated across the two visible tabs. A sold or unavailable serial number on either tab excludes that device everywhere, even if another row shows it as unsold. Buyer names, costs, shipping accounting and serial numbers are not published. Stock references and individual condition notes are retained.

Items held out pending clarification:

- Dell Latitude 5420, stock 101312: a person's name in the Sold To column.
- Dell Precision 5560, stock 101308: unexplained `task` note in Sold To.
- HP EliteBook 840 G8, stock 101329: two different serial numbers, prices and touch specifications use the same stock reference. Both rows are held out.
- HP EliteBook 840 G8, stocks 101338 and 101340: same serial number, with different prices and touch specifications. Both rows are held out.

Condition issues are shown on product cards. Specifications and battery information can be expanded. No availability is guaranteed from a static snapshot; the page asks buyers to confirm with sales before payment.

## Images

AI-generated model illustrations are saved in `public/images/shop/`, one per model, shared by units of that model. The 14 WebP images total approximately 0.56 MB, resized to a maximum width of 1200px. They are explicitly labelled as illustrations and do not represent actual device wear or guarantee exact physical appearance. Buyers are prompted to request current photos.

Generation uses the built-in image generation tool. Prompts are recorded in `docs/ITSHOP_IMAGE_PROMPTS.json`.

## Updating stock

Review the workbook and update the public snapshot when stock changes. Keep sold devices out across all duplicate rows, preserve condition disclosures, use unique IDs, and resolve conflicting serial/stock references before listing them. This is a static import, not an automatic Google Drive sync.


