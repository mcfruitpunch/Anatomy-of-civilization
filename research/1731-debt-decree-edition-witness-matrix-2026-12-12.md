# 24 February 1731 Louisiana Company-debt arrêt: edition and catalogue witness matrix

**Checked:** 12 December 2026  
**Purpose:** distinguish the legal act's date from publication dates and separate catalogue records before any transcription or liability analysis.

## What the catalogues establish

| Witness / record | Date represented | Publisher / locator | Evidence actually examined |
|---|---|---|---|
| BnF Catalogue général, filtered result entry 39 | Act dated 24 February 1731, Versailles; publication year 1731 | Imprimerie royale; [BnF filtered catalogue result](https://catalogue.bnf.fr/affiner.do?afficheRegroup=false&critereRecherche=&index=&listeAffinages=FacPays_fr%3BFacNatDoc_a%3BFacLan_fre%3BAUT3_12495798&motRecherche=&nbResultParPage=100&numNotice=&triResultParPage=0&trouveDansFiltre=NoticePUB&typeNotice=) | Catalogue description only. This search URL is not a stable item permalink. |
| Columbia Law Library record 1505745 | Act dated 24 February 1731; printed 1733 | Paris, Saugrain–Prault (per catalogue); [Columbia record](https://pegasus.law.columbia.edu/record/1505745) | Catalogue record only; issue #24 identifies two operative pages as unread. |
| BnF Patrimoines Partagés curated index | Lists the debt arrêt under 1733 | [Compagnies de commerce / Compagnie des Indes](https://heritage.bnf.fr/france-ameriques/en/compagnies-commerce); linked [Gallica ARK btv1b8602624n](https://gallica.bnf.fr/ark:/12148/btv1b8602624n) | Curated index and direct digital-item identifier inspected. Gallica page/manifest requests were inaccessible to the available retrieval interfaces; no page image or OCR read. |

The BnF curated index also separately lists the 1731 retrocession arrêt and the 1733 debt arrêt. This is useful evidence that the institution treats them as distinct documents in its collection index; it does not establish textual identity or amendment between editions.

## Interpretive boundary

**Documented bibliographic facts:** a BnF catalogue result describes an Imprimerie royale publication associated with the act of 24 February 1731 and publication year 1731; Columbia describes a Paris 1733 printing of the same dated act; BnF's curated index links a 1733 Gallica item.

**Not established:** that the 1731 and 1733 printings contain identical wording; that the later printing is a revision, reissue, or correction; that either printed witness is complete; or what either operative page orders.

The 1733 publication year must not be reported as the date of a new 1733 decree. Conversely, the existence of a BnF catalogue record for a 1731 imprint is not proof that its scan is available online or that its clauses have been examined.

## Access attempts and next actions

- Gallica direct item: `ark:/12148/btv1b8602624n`; direct item and IIIF manifest requests could not be retrieved in this run. This is an interface/network access limitation, not evidence that BnF's item is unavailable to readers.
- The earlier Gallica ALTO attempt (2 Dec 2026) for the same 1733 item did not return OCR; see existing source `src-bnf-gallica-alto-request-2026-12-02`.
- Request page-level reproductions or consult the physical 1731 Imprimerie royale copy and the two-page 1733 Columbia copy. Record title page, colophon, signatures, pagination, and both operative pages before comparing wording.
- Keep the separate 23 January retrocession decree, 24 February debt arrêt, local 24 February Superior Council docket, and later 1732–35 correspondence as distinct instruments.

No source-level extract of legal clauses, debtor, creditor, authorized payee, amount, settlement, or payment is added by this note.

## Human and colonial context

The BnF's contextual essay by Catherine Desbarats describes chartered companies as legal persons with powers to borrow, own property, and litigate, while also situating those powers within imperial expansion and colonial violence. That is general institutional context, not the debt arrêt's operative rule. The fiscal documents were produced by colonial authorities and corporate actors; they do not by themselves convey the perspectives or consent of Indigenous nations or enslaved people whose lands, labor, and lives were governed through colonial institutions. Community-authored histories and petitions by enslaved people remain distinct evidence, not decorative context.


## Reproducible Gallica retrieval protocol (13 December 2026)

The BnF's official [Gallica API documentation](https://api.bnf.fr/fr/api-document-de-gallica) documents three distinct services relevant to a printed witness: (1) the Pagination service, queried with the document ARK; (2) the precomputed image service, using the ARK plus a physical-page selector such as `f1` and a resolution qualifier; and (3) OCR retrieval through `RequestDigitalElement`, with `O=` set to the document identifier, `E=ALTO`, and `Deb=` set to the page number. These are official request patterns, not evidence that every page has OCR or that OCR is accurate.

For the curated 1733 item ARK `ark:/12148/btv1b8602624n`, the following were attempted on 13 December 2026: the item landing page, IIIF manifest, Pagination service, first high-resolution page, and first-page ALTO request. The available retrieval interface returned inaccessible/internal errors for these requests. It did not expose HTTP response codes or content. Accordingly, no page count, page image, OCR text, or page-level transcription is recorded. The earlier ALTO attempt is already logged as `src-bnf-gallica-alto-request-2026-12-02`; this run adds no duplicate access-attempt source record.

**Next practical action:** request a two-page reproduction from BnF or consult the Columbia Law Library copy in person/through its reproduction service. Ask BnF to confirm whether its 1731 Imprimerie royale catalogue witness is a separate physical edition and whether its item has digitized images. Keep the two editions separate until their title pages, colophons, pagination, and operative wording have been collated.

**Evidence classification:** official API documentation = retrieval-method evidence; BnF/Columbia entries = catalogue evidence; direct item/page access = not achieved; legal clauses and financial consequences = unverified. No debtor, creditor allocation, settlement, or payment is inferred.
