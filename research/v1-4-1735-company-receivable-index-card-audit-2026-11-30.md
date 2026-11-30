# V1.4 — 1735 Company receivable index-card audit (30 November 2026)

## Scope and repository snapshot

Starting main: `c0ad4a58f04870219b2be182b4805c11fa227dc3`. Issue #24 remains open. The February 24, 1731 Company-debt decree remains catalogue-only; both operative pages are unread.

This bounded milestone upgrades two already-catalogued 1735 Louisiana Historical Center records from catalogue metadata to **transcribed English index-card evidence**, while examining their accessible manuscript image derivatives without claiming a French transcription.

## Firsthand image examination

### 6 August 1735 — LHC record 1735-08-06-01

Institutional record: [LHC document 2403](https://lacolonialdocs.org/document/2403).

The record page identifies a French Superior Council item in New Orleans, dated 6 August 1735, categorized as a private IOU/promissory note, with three displayed pages and six image links. The six links resolve to three distinct derivatives (the card, handwritten front and reverse are each linked twice).

- [English index card — image 126670](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-126670.jpg)
- [Handwritten front — image 126668](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-126668.jpg)
- [Handwritten reverse — image 126669](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-126669.jpg)

Card transcription:

> “Acknowledgment of debt by Nicolas Pierron and his wife, Magdelaine L'Eveque to Company.”

The card cites *Louisiana Historical Quarterly* (LHQ), vol. 5, no. 2, its card-year string “1922-23,” page 270, document 5. The LHC's official issue inventory identifies vol. 5, no. 2 as April 1922. The printed page itself was not examined.

### 1 September 1735 — LHC record 1735-09-01-02

Institutional record: [LHC document 2420](https://lacolonialdocs.org/document/2420).

The record page identifies a French Superior Council item in New Orleans, dated 1 September 1735, categorized as a private IOU/promissory note, with three displayed pages and six image links resolving to three distinct derivatives.

- [English index card — image 126735](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-126735.jpg)
- [Handwritten front — image 126733](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-126733.jpg)
- [Handwritten reverse — image 126734](https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-126734.jpg)

Card transcription:

> “Acknowledgment of indebtedness to the Company by Claude Boisson and his wife, Magdelaine Chesne.”

The card cites LHQ vol. 8, no. 1, its card-year string “1925-26,” page 141, document 2. The LHC issue inventory identifies vol. 8, no. 1 as January 1925. The printed page itself was not examined.

## What the evidence supports

Both cards describe a private acknowledgment of indebtedness **to the Company**. At index-card level, this supports the Company as creditor (receivable direction), not as debtor for these two records.

The handwritten note fronts/reverses were visually examined, but their French text, signatures and endorsements were not reliably transcribed. No amount, consideration, due date, legal roles of the named wives, enforceability, adjudication, settlement, receipt or payment is established.

These records are dated after the 1731 retrocession, but no explicit cross-reference connects either to the separate 24 February 1731 debt decree. Chronology and the general Company-colonist credit subject are not proof of decree scope.

## Translation/access route and limitation

The Louisiana State Museum's public reference page links WPA Black Book 22 (1735 January–June) and Black Book 23 (1735 July–December). Both Dropbox preview pages were opened, but the PDF contents could not be downloaded or read through available tools in this run:

- [Black Book 22 — January–June 1735](https://www.dropbox.com/scl/fi/pl17e5bgproco3u1c0mfk/Black_Book_22_1735_Jan-June.pdf?dl=0&rlkey=qni60fw5w2inqsz750r1c2p0s&st=82tsa177)
- [Black Book 23 — July–December 1735](https://www.dropbox.com/scl/fi/sydbatqp828ryib66u40s/Black_Book_23_1735_July-Dec.pdf?dl=0&rlkey=runw490km8ialc0rzte9w06tj&st=amk0peis)

The LHC support references explain that Black Books are WPA translations produced in the 1930s, organized chronologically, with missing pages and inconsistent identification numbers. The LHQ supplies summarized translations, but not every document is included. The LHC access guide states that LHQ is available online to members and in person at the reading room. These are retrieval routes and translation layers—not substitutes for the handwritten records.

## Human context and limits

The two cards name wives, but do not establish whether they were co-obligors, signatories, guarantors or merely included in the index description. Preserve their names as written on the cards; do not infer genealogy or legal agency beyond the record.

The LHC's own indexing guidance warns that women and enslaved people can be omitted. These two creditor cards cannot represent all people affected by colonial credit, coercion or enslavement. No enslaved person or Indigenous community is identified in either card; do not imply a connection.

## Implementation

The branch adds:
- Card-level source locators and transcriptions to `doc-031` and `doc-032`.
- `extract-019` and `extract-020`, with no reported numbers.
- Two dated events that describe the index-card reports, not verified underlying debt transactions.
- Two claim-direction entries that classify the Company as creditor at index-card level.
- A structured image/access audit with distinct image IDs, duplicate-link pairs, LHQ citations and Black Book retrieval status.
- Two retrieval leads for the cited WPA Black Books and LHQ pages.
- Liability review-level updates, keeping `paid`, `transfer` and `liable` null.
- A validator and negative fixtures to prevent amount, payment, legal-role or decree-connection promotion.

No financial-flow record is created.

## Next source gap

1. Read Black Book 22 and 23 entries through an accessible copy or the LHC reading room.
2. Obtain LHQ vol. 5 no. 2 p. 270 doc. 5 and vol. 8 no. 1 p. 141 doc. 2; compare translations to the cards and original pages.
3. Obtain higher-quality manuscript scans and transcribe both handwritten notes, including any endorsements.
4. Search separately for receipts, court judgments or account entries showing settlement.
5. Continue prioritizing the two operative pages of the **24 February 1731 debt decree** and compare the 1731/1733 print witnesses.

## Sources examined

- Louisiana Historical Center records [1735-08-06-01](https://lacolonialdocs.org/document/2403) and [1735-09-01-02](https://lacolonialdocs.org/document/2420), including card and manuscript derivatives.
- Louisiana Historical Center, [LHQ issue inventory](https://static1.squarespace.com/static/58092328579fb31efea7a49e/t/5f5a551feaa9c51a0d6442de/1599755552950/LHCLHQInventory.pdf), cross-checking issue dates only.
- Louisiana State Museum, [Colonial Document Support References](https://louisianastatemuseum.org/sites/default/files/2024-04/Colonial%20Document%20Support%20References.pdf), WPA/LHQ method.
- Louisiana Colonial Documents Digitization Project, [Access guide](https://www.lacolonialdocs.org/post/9/access) and [indexing process](https://www.lacolonialdocs.org/post/8/the-process).
