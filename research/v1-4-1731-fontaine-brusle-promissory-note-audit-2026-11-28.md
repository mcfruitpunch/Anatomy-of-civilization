# V1.4 — 22 February 1731 Fontaine–Bruslé promissory-note boundary audit

**Research date:** 28 November 2026  
**Target:** Louisiana Historical Center record 1731-02-22-02; separate from doc-024, the Company debt decree dated 24 February 1731.

## Repository state checked first

- Starting main: `dc96834aa4335823a76df6a15189874af8ca7a20`.
- Issue #24 remained open and was the priority legal-text task; no open PRs were present at the start.
- The operative text of the 24 February 1731 Company-debt decree remains unread.

## Direct archival examination

The Louisiana Historical Center's [record 1731-02-22-02](https://www.lacolonialdocs.org/document/2022) identifies a French Superior Council source record from New Orleans, dated 22 February 1731, categorized as a private IOU/promissory note, and filed under the succession of Sr. Bruslé. The record shows three image derivatives.

I visually examined the typed English index card #10359 and both handwritten note images:

- [Index card #10359](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-125360.jpg)
- [Handwritten front](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-125358.jpg)
- [Reverse/endorsement side](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-125359.jpg)

The typed index card states:

> “Promissory note of Sr. Fontaine for the sum of 210 piastres (Spanish money) to Sr. Bruslé or order, payable on demand.”

The handwritten front and reverse were viewed, but the handwriting and endorsements were not reliably transcribed. The transcription above is **the English index card**, not the original French note.

## Evidence assessment

**Documented at index-card level:** a personal promissory note is described as Fontaine's obligation to Sr. Bruslé or order, for 210 Spanish piastres, payable on demand, dated 22 February 1731 in the LHC record/card.

**Direct image examination, limited:** manuscript front and reverse visually examined; no reliable French transcription or endorsement interpretation. The card's amount and terms have not been verified against the original handwriting.

**Unresolved:** whether the note was presented, paid, discharged, legally enforced, or whether the named parties can be identified beyond the card's short forms. The Company of the Indies is not identified as a party.

## Relationship to the 24 February 1731 debt decree

The promissory note is dated two days before the separately catalogued Company-debt decree. That chronological proximity does **not** establish that the decree governed the note, that Fontaine or Bruslé were involved in Company debts, or that the personal note was transferred/assumed by the Crown. No cross-reference is visible in the index card.

The note is preserved in a succession context, not recorded here as a Company account. It is modeled as personal debt evidence with a corporate connection field left `not_established`. It is not added to the Company-liability ledger or financial-flow data.

## Monetary context without conversion

Nancy Maria Miller Surrey, *The Commerce of Louisiana During the French Régime, 1699–1763* (1916), Chapter VIII, printed pp.102–107, discusses Spanish piastres circulating in Louisiana and changing official valuations in the 1720s, including later adjustments. The context does not establish the conversion applicable to this specific note. The atlas preserves **210 Spanish piastres as written on the card** and does not convert to livres.

## Human and archival limits

This personal note does not name Indigenous people or enslaved people and does not preserve their perspectives. It is one private instrument in a colonial judicial/archive context; it should not be generalized into colony-wide debt, population, or social conclusions. No full genealogy or identity is inferred for Fontaine or Bruslé.

## Implementation

- Added source `src-lcd-fontaine-promissory-note-1731`, document `doc-045`, extract `extract-018`, event `evt-1731-fontaine-brusle-promissory-note`, and two unresolved-name entities.
- Added `data/louisiana_personal_corporate_boundary_audit.json` to explicitly classify the card-described obligation as personal and not established as Company liability or payment.
- Updated Surrey's existing source locator with Chapter VIII's piastre context, without applying a conversion.
- Added a validator with negative fixtures that blocks promotion to verified amount, payment, Company liability, decree linkage, or a financial-flow entry.
- No financial-flow or Company-liability record was added; the 24 February decree remains catalogue-only.

## Next source-verification task

Obtain a legible preservation scan of the handwritten note and endorsements, then compare it with any receipt, discharge or account in the Bruslé succession. Separately, still prioritize both operative pages of the 24 February 1731 Company-debt decree. A direct text link between the note and decree would be required before connecting them.
