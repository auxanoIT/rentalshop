# Crawl, responsive and Lighthouse audit — December 3, 2026

## Crawlability

Checked 126 URLs from the production sitemap and the additional public internal links discovered in their rendered HTML. All sitemap URLs returned 200 without redirecting. Each had a title, description, canonical URL matching its path and exactly one H1. No duplicate page titles or broken public internal links were found. Existing robots rules exclude admin, Studio, cart, checkout, payment, tracking and API paths. All 88 pre-owned detail pages appear in the sitemap.

This is a local crawl using the configured rent.itshop.ng canonical origin, not proof of Google indexing or a check of the deployed domain. Database/CMS content and authenticated workflows require their deployment configuration and were not covered.

## Responsiveness

Passed 56 viewport/page checks: 320, 360, 390, 768, 1024, 1280 and 1440px across the homepage, pre-owned catalogue/detail, computers category, rental detail, contact, cart and checkout. A rental variant table previously expanded the entire page to 747px on narrow phones. Adding min-w-0 to its grid column keeps table scrolling inside its own wrapper. Homepage sections were also scrolled into view at 320, 768 and 1440px to verify deferred content renders without sideways overflow.

## Lighthouse

Lighthouse 13.7.0 against a local Next.js production build on port 3001, using bundled Chromium and the default simulated mobile preset. The final mobile reports are optimized-*.html/json under .local/reports/. Desktop used Lighthouse's official desktop configuration. Raw reports are local audit artifacts, excluded from Git.

| Page | Mobile performance before | Mobile performance after | Accessibility after | Best practices after | SEO after | LCP after | CLS after |
|---|---:|---:|---:|---:|---:|---|---|
| home | 42 | 67 | 100 | 100 | 100 | 1.5 s | 0 |
| pre-owned | 72 | 79 | 100 | 100 | 100 | 1.3 s | 0 |
| product | 72 | 76 | 100 | 100 | 100 | 1.5 s | 0 |
| computers | 72 | 76 | 100 | 100 | 100 | 1.9 s | 0 |

Desktop performance: homepage 65; pre-owned catalogue 99. Both scored 100 for accessibility, best practices and SEO.

Scores are individual lab runs and can vary with machine load, caching and throttling. The first baseline homepage audit overlapped with the initial crawl/responsive work, so its score difference is not a controlled A/B benchmark. Final audits ran without those checks competing for CPU. Lighthouse guidance: https://developer.chrome.com/docs/devtools/lighthouse/

## Changes

- Chat loads only when the visitor opens it, reducing third-party startup work. The same support widget opens after loading; a contact link appears if its script fails.
- Generated 14 dedicated 560px WebP card thumbnails: 127,200 bytes total versus 556,380 bytes for the full images, about 77% smaller. Detail pages keep larger artwork. Card images remain eager-loading; all 88 listings were checked for successful image loading.
- Disabled automatic route prefetch for homepage navigation/carousels, header/footer and pre-owned card links. Links still navigate normally when clicked.
- Kept the homepage hero stable until the visitor chooses a slide. Hidden slides are inert, preventing offscreen links from receiving keyboard focus. Slide indicators now have larger touch targets.
- Replaced generic See more text with See more pre-owned laptops.
- Deferred offscreen homepage section layout/paint with content-visibility while retaining server-rendered content in the HTML. Carousel measurements run when visible.
- Fixed the narrow-screen rental table overflow.

## Remaining limits

The homepage is not yet at a green performance score: its final simulated mobile total blocking time was 4,720 ms. Initial client hydration and rendering remain the main area for deeper work. Product/category pages also retain blocking time from the client application. No claim of perfect performance or guaranteed SEO rankings is made. Test the deployed site again after release and compare against real-user Core Web Vitals before treating local scores as production outcomes.

## Validation

Production build and TypeScript checks passed. ESLint passed on changed application files. Verified click-to-load chat with a controlled script response, all 88 thumbnail loads, rental mobile containment, all crawl checks and the viewport matrix. No production deployment, database migration or external publication was performed.
