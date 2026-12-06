# V1.4 — 6 December 2026: C13c microfilm retrieval route

Related: [Issue #24](https://github.com/mcfruitpunch/Anatomy-of-civilization/issues/24).

## Repository review and task choice

- Inspected current `main` at `9be8f0806119faacc84b90bdf06139d8ecef2908`, the open issue list, recent merged PRs #52–#66, and Issue #24.
- PR #65 already documented the failed-access attempt to the Gallica ALTO endpoint; PR #66 added Natchez diaspora context. No repeat of either task.
- The highest-value accessible next step was to improve the retrieval route for the separate 1732 Treasury memoir and 1735 debt-reduction reply, because both remain catalogue-only and are explicitly tied to C 13c volume 1, folios 41 and 318.

## Newly verified retrieval evidence

**Tulane University Libraries, “Louisiana History Manuscripts on Microfilm: General”**  
[Research guide](https://libguides.tulane.edu/c.php?g=528385&p=3612964)

The guide identifies *The Louisiana colonial records project* (microfilm 2010-1206) and lists:

- Reel 1: C13A
- Reels 2–63: C13A1–C13A52–54
- Reels 64–65: C13B1-1–C13B1-2
- **Reels 66–69: C13C1–C13C4–5**, described as Paris-to-Louisiana correspondence.

This is a separate university-library retrieval route in addition to the UL Lafayette Collection 329 route and the HNOC/Library of Congress cross-citations. It narrows the search to a four-reel C13C group.

## What this does—and does not—establish

- **Documented catalogue fact:** HNOC item 7589 describes an estimated 2 September 1732, five-page memoir on an amount due the French treasury by the Company because of retrocession; citation C 13c, 1:41.
- **Documented catalogue fact:** HNOC item 8981 describes a 20 April 1735, 19-page reply concerning a proposed one-half reduction of the Company's outstanding Louisiana debts; citation C 13c, 1:318.
- **New retrieval lead:** Tulane's guide places the C13C1–C13C4–5 series on reels 66–69.
- **Not yet mapped:** The Tulane guide does not say which specific reel or frame contains volume 1 folio 41 or folio 318. Do not assign an exact reel until the reel-level inventory is consulted.
- **Not firsthand examined:** No C 13c microfilm frames, original manuscript pages, or complete French letter text were examined in this milestone. The HNOC descriptions remain catalogue abstracts. The 1735 reply's creditor/debtor direction, outcome, approval, implementation, and payment remain unresolved.

## Implementation

- Added source `src-tulane-louisiana-c13c-microfilm-route` with access-level limits.
- Attached it to the two existing events `evt-1732-company-treasury-memo` and `evt-1735-company-half-debt-reply`.
- Updated both HNOC source locators to include the Tulane reel-group lead and explicitly preserve the missing folio-to-reel/frame crosswalk.
- No debt amount, financial flow, payment, settlement, or legal liability was added.

## Next retrieval step

Consult Tulane's microfilm inventory or ask Special Collections to identify the exact reel/frame for **C 13c, vol. 1, fols. 41 and 318** within reels 66–69. Then obtain readable frame images and transcribe the two records separately, preserving their distinct dates, directions, and legal status. Issue #24 remains open; the operative pages of the 24 February 1731 decree are still unread.
