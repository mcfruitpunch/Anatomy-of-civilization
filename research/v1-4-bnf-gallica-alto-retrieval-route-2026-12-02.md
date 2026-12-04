# V1.4 — 2 December 2026: Gallica ALTO OCR fallback for the 1731 debt decree

Related: [Issue #24](https://github.com/mcfruitpunch/Anatomy-of-civilization/issues/24).

## Repository state checked

- `main` was at `84dc8a9441d5feb16a201f4309ed39fe6957bf8e` (PR #64 merge) before this branch.
- No open PR was returned by the repository-scoped pull-request search.
- Issue #24 remains open and identifies the unread 24 February 1731 debt decree as the priority legal-source gap.
- The latest merged PRs were #59–#64. The recent work already documents the 1731/1733 print witnesses, Columbia/LLMC identifiers, BnF Gallica ARK and prior access failures; this milestone does not repeat their catalogue descriptions or claim a transcription.

## New retrieval method documented

The BnF's official [Gallica API documentation](https://api.bnf.fr/fr/api-document-de-gallica), section “OCR,” documents the `RequestDigitalElement` endpoint for extracting page OCR as ALTO XML, using the digital document identifier and page number. This supplies a documented alternate request path for the existing Gallica ARK `btv1b8602624n`:

`https://gallica.bnf.fr/RequestDigitalElement?O=btv1b8602624n&E=ALTO&Deb=1`

On 2 December 2026, this exact page-1 request was attempted through the available web retrieval interface. The interface returned an internal accessibility error and exposed no ALTO XML, page image or text. **This is not a confirmed HTTP response from BnF and does not show that BnF's endpoint itself is down.** The request is recorded as a failed retrieval attempt, not a successful source examination.

## Implementation

- Added official API documentation and the exact attempted endpoint as separate provenance records in `data/sources.json`.
- Added the dated ALTO request to the 1733 printing's `access_attempts` in `data/louisiana_decree_witnesses.json`.
- Updated the next action to retry through a direct client or institutional access, compare any returned OCR with legible page images, and seek the complete two-page reproduction if needed.
- Extended `scripts/validate-louisiana-decree-witnesses.js` to accept this specific interface-failure status while requiring `text_examined: false`, and to ensure the API documentation and exact request are cited.
- No act date, printing year, legal debtor, creditor role, amount, liability, payment or settlement was changed.

## Evidence levels and limitations

**Documented:** BnF describes an OCR retrieval interface for Gallica printed documents. The current research interface did not return the decree's OCR.

**Not established:** whether ALTO OCR exists for this item, whether it is accurate, whether either printing's operative clauses are identical, or any legal allocation or actual payment.

If OCR is obtained, it must be labelled machine OCR and checked against complete page images. OCR cannot establish handwriting, signatures, document completeness or the meaning of ambiguous legal terms by itself. The atlas must also continue to distinguish the royal administrative perspective from Indigenous nations' histories and enslaved people's experience; absence from colonial indexes is not evidence of absence or consent.

## Next gap

Issue #24 remains open. The highest-priority task is still to obtain both pages of the 24 February 1731 debt act in a readable form, transcribe and collate the 1731 Imprimerie royale and 1733 Saugrain–Prault witnesses, then map legal roles from clauses. Actual payment must be corroborated separately by receipts or ledger entries.

Sources: [BnF Gallica API documentation](https://api.bnf.fr/fr/api-document-de-gallica); [BnF France-Amériques Compagnie des Indes collection](https://heritage.bnf.fr/france-ameriques/en/compagnie-indes); [Columbia Law Library catalogue record 1505745](https://pegasus.law.columbia.edu/record/1505745).


## Fresh catalogue result check (2 December 2026)

A fresh BnF Catalogue général result for the France. Conseil d'État author filter again returned entry 39 as **[Acte. 1731-02-24. Versailles]**, titled *Arrest du Conseil… concernant le payement des dettes de la compagnie des Indes à la Louisiane*, publisher **Impr. royale**, publication year **1731**. The result-list URL is a filtered search, not a stable item-level notice, and no page image was opened. This confirms the catalogue-level bibliographic description only; it does not add the operative text or resolve the debt decree.
