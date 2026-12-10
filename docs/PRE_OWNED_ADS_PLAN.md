# ITshop laptop sales and rental campaign

Updated 10 December 2026. The campaign is created and paused at USD 1.50/day total for sales and rentals. Campaign ID `24618255107`, Google Ads customer `979-312-6300`. A future start date (11 December) was used during creation; the paused status prevents spending. Do not enable it until final tracking and campaign-goal checks are complete.

## Saved campaign configuration

- Campaign: `ITshop | Laptop Sales & Rentals | Lagos`.
- Two saved ad groups: `Pre-owned Laptop Sales` and `Laptop Rentals`.
- Six phrases, each in exact and phrase match (12 keyword entries verified in Ads).
- Sales: used laptops in lagos; buy used laptop; pre owned laptops; second hand laptops. Landing page: https://rent.itshop.ng/pre-owned.
- Rentals: laptop rental; laptop rental near me. Landing page: https://rent.itshop.ng/laptop-rental-lagos.
- Lagos state, Google Search only, presence targeting; no Display, Search Partners or AI Max.
- Campaign negatives saved: repair, repairs, jobs, vacancy, download, drivers, plus phrases spare parts, replacement screen, replacement battery, free laptop, free laptops, rent to own.
- The correct campaign phone asset is `08179793275`.
- Analytics linked to Ads with auto-tagging; personalized advertising and expanded Analytics access from Ads disabled.
- Imported conversion: `ITshop | Pre-owned Laptops (web) generate_lead`, ID `7938597977`, count One, no conversion value. A custom goal, `ITshop Enquiry Submissions`, containing only this conversion is applied to this campaign. Other businesses' campaign goals remain unchanged.
- Rental tracking also measures successful `/contact` enquiries; it sends no form contents. Fixed the contact form's async form reference so a successful response can reset the form and show confirmation reliably.

Rental Keyword Planner research: Lagos state, English, Google, December 2025–November 2026. Laptop rental: approximately 30 average monthly searches, low competition; laptop rental near me: approximately 10, low competition. Bid estimates were unavailable for these terms. These are rounded historical estimates, not guaranteed traffic or leads.

## Verified Keyword Planner findings

Observed in the signed-in Google Ads account on 10 December 2026. Scope: Lagos state, Nigeria; English; Google Search; December 2025–November 2026. These are rounded historical estimates including close variants, not unique buyers or guaranteed ad impressions. Bid ranges are historical top-of-page estimates, not promised CPCs.

| Keyword | Average monthly searches | Competition | Top-of-page bid low–high (USD) |
| --- | ---: | --- | --- |
| used laptops | 40 | High | 0.01–0.11 |
| second hand laptops | 30 | High | 0.01–0.04 |
| pre owned laptops | 10 | Low | Not available |
| used laptops in lagos | 10 | High | Not available |
| buy used laptop | 10 | High | Not available |
| used dell laptops | 10 | High | Not available |
| used hp laptops | 10 | High | Not available |
| used lenovo laptops | 10 | Medium | Not available |
| uk used laptops | 170 | High | 0.01–0.49 |
| refurbished laptops | 70 | High | 0.01–0.27 |

Recommendation: retain used, second-hand and pre-owned variants with Lagos presence targeting. UK-used and refurbished searches show demand, but do not advertise those conditions or origins without inventory evidence. The small budget makes a focused exact/phrase launch appropriate; validate actual search terms and qualified enquiries before expanding.

Analytics property ID: `569053507`, account `162469442`. Stream: `ITshop Website`, ID `16521687500`, measurement ID `G-FPKNGXQHK4`. Nigeria timezone; NGN; Computers & Electronics; 1–10 employees. Automatic browser-history page views, form interactions, scrolls, outbound clicks, site search, video events and downloads are disabled in the stream settings. The site sends explicit page, contact-click and successful lead events. `generate_lead` is registered as a key event, once per event, with no assumed monetary value. Website code is scoped to the homepage and pre-owned sales pages on the production hostname; it excludes form contents and arbitrary query strings from explicit event parameters, retaining only validated Google Ads click identifiers for attribution. Google signals and ad personalization signals are disabled.

## Campaign settings

- Name: ITshop | Laptop Sales & Rentals | Lagos
- Landing page: https://rent.itshop.ng/pre-owned
- Average daily budget: USD 1.50 total for both ad groups, separate from the existing Service Centre NG campaign.
- Target: Lagos; select **Presence: people in or regularly in the targeted location**.
- Language: English. Search only; initially disable Display and Search partners to concentrate the small budget.
- Initial status: draft or paused. Verify tracking and review the campaign before enabling it.
- Use two ad groups with separate ads and landing pages under the one campaign budget.
- Evaluate Maximize Clicks with a CPC limit using the account's Keyword Planner estimates before choosing a bid limit. No CPC, enquiry volume, or CPA forecast is verified yet.

Google treats this as an average daily budget: most campaigns can spend up to USD 3.00 on a day and USD 45.60 in a full month at an unchanged USD 1.50 budget. This is not a strict USD 1.50 daily cap. Source: https://support.google.com/google-ads/answer/10486637

## Initial keyword shortlist

These match types are the campaign shortlist. See the historical Keyword Planner findings above; not every long-tail variation has sufficient data for a bid estimate.

Exact match:

```text
[used laptops in lagos]
[buy used laptop lagos]
[pre owned laptops lagos]
[second hand laptops lagos]
```

Phrase match:

```text
"used laptops in lagos"
"buy used laptop"
"pre owned laptops"
"second hand laptops"
```

Later tests, only after reviewing search terms and current inventory: used Dell Latitude, used HP EliteBook, and used Lenovo ThinkPad. Avoid broad match initially. UK-used and refurbished terms need care: do not imply UK origin or refurbishment unless verified for the stock.

Initial negative keywords, reviewed as individual terms rather than blindly excluding all related searches:

```text
rental
rentals
rent
lease
leasing
repair
repairs
replacement
spare parts
drivers
download
manual
jobs
vacancy
free
```

## Responsive search ad draft

Headlines, each within 30 characters:

1. Pre-Owned Laptops in Lagos
2. Shop Pre-Owned Laptops
3. Find Your Next Laptop
4. 90-Day Warranty Included
5. Charger Included
6. Compare Laptop Specifications
7. Enquire Online With ITshop
8. Laptops for Work and Study
9. Talk to Our Laptop Sales Team
10. Browse ITshop Laptops

Descriptions, each within 90 characters:

1. Browse pre-owned laptops. Compare specifications and prices, then enquire online.
2. Find a laptop for work or study. Send your enquiry and our sales team will reach out.
3. Shop pre-owned laptops with a 90-day warranty and charger included.
4. Have a budget in mind? Tell our team what you need and explore suitable laptops.

Verify warranty eligibility across advertised stock before using the warranty asset. Do not claim delivery speed, certification, condition, discounts, or stock quantities without evidence.

Display path: `pre-owned/laptops`

Sitelinks:

- Browse Laptops: https://rent.itshop.ng/pre-owned
- Make an Enquiry: https://rent.itshop.ng/pre-owned/enquire

Sales number: +234 817 979 3275. Call asset scheduling must match staffed hours; hours have not been supplied. Do not use the account's unrelated Service Centre NG assets by default.

## Analytics implementation and verification

Inspect existing properties first; use a dedicated ITshop property if none already measures this site. Web stream URL: https://rent.itshop.ng. Reporting timezone: Africa/Lagos. Product currency: NGN. Google Ads billing remains USD.

- Primary outcome: `generate_lead`, emitted only after the enquiry API confirms success. Mark it as a key event and use the imported event as the campaign's primary conversion.
- Secondary outcomes: WhatsApp clicks and telephone clicks, measured separately from successfully submitted forms. Do not count both a submit click and its successful response as two leads.
- Track page views across Next.js navigation once per navigation. Check existing tag installation before adding another tag.
- Never send names, email addresses, phone numbers, enquiry messages, or form field values to Analytics.
- Use the actual measurement ID from the verified web stream. No fabricated or placeholder ID should be deployed.
- Review the site's analytics notice and consent settings before collection is enabled.
- Verify a page view and successful form event in Realtime/DebugView, including navigation and failed-submit checks. Any live test enquiry needs explicit test details and recipient authorization.
- Link the correct Analytics property and Ads account, enable auto-tagging, and confirm the correct lead conversion is selected for this campaign rather than account-wide unrelated goals.

Recommended lead event: https://support.google.com/analytics/answer/9267735
Location presence setting: https://support.google.com/google-ads/answer/1722038

## Review and scaling

Review actual search terms, qualified enquiries, sales outcomes, CPC and cost per qualified enquiry. Exclude irrelevant searches. Expand model-specific terms only for available products. Increase budget only after the user approves it and the lead quality supports the increase; no automatic budget increase is authorized.

Public market research surfaced Lagos retailers using both used and pre-owned wording, including https://voltprime.com.ng/ and https://www.ictshop.com.ng/. This supports testing wording variants, but does not establish keyword volumes or likely performance.

## Outstanding account work

Browser access was restored using new tabs in the same Auxano profile. Google account verification was completed by the user. The creation draft was verified under Campaigns → Drafts in progress at USD 1.20/day. The existing Service Centre NG campaign has not been changed. Outstanding: final draft review (including campaign conversion goals, contact asset inheritance and bidding warning), negative keywords, Analytics deployment/verification, Ads linking/import, and launch review. The campaign has not been published.

## Latest validation and activation status

Follow-up: changed the website bootstrap to queue the Google tag configuration and the global `send_page_view: false` setting before appending the external gtag script. This addresses a possible loader/configuration race while retaining explicit page views and successful enquiry events. Live verification of this change is pending: local browser access became unavailable in the chat. The user has explicitly authorized activating this campaign at USD 1.50/day total after fixing tracking. On reconnect, verify one page view per load/navigation, change the future start date if needed, enable this campaign only, and verify its resulting delivery/review status. Do not describe the campaign as live until that is observed.

The live gtag script loaded with HTTP 200 and Google accepted page-view requests with HTTP 204 for the correct stream. Two page views were observed per load, including an enhanced-measurement event. Browser-history collection was then explicitly disabled in the stream editor; duplicate requests still appeared on the immediate recheck. Do not assume the setting has propagated or enable spending until a subsequent check confirms one page view per navigation and successful lead collection. No fabricated live lead was submitted during this check.

Campaign remains **Paused**, USD 1.50/day shared, two saved ad groups, two ads, twelve exact/phrase keyword entries and twelve campaign negatives. Both the six phrases and the paused status were verified in Ads.

Rental tracking build, TypeScript, changed-file lint and analytics helper tests passed. Updated the remaining shared header, rental contact/FAQ links and structured-data phone numbers to +234 817 979 3275; TypeScript and changed-file lint passed.
