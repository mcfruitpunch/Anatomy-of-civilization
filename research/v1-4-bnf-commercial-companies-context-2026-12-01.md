# V1.4 — BnF scholarly context for chartered companies (1 December 2026)

## Scope

One bounded source-verification milestone: verify and add an institutional scholarly source that improves the atlas's corporate/colonial context. This does **not** resolve Issue #24 or add evidence about the operative articles of the 24 February 1731 debt decree.

## Source checked

Catherine Desbarats, **“Commercial Companies,”** Bibliothèque nationale de France, Patrimoines Partagés — France-Amériques, published May 2021. The page credits Desbarats as a McGill University scholar. [BnF page](https://heritage.bnf.fr/france-ameriques/en/commercial-companies).

The page describes early-modern companies as legal persons capable of borrowing, owning property and suing; it explains that royal privileges could grant exclusive trade, state powers and colonial responsibilities. Desbarats interprets the companies as participants in French imperial expansion and the violence associated with it. For Law's Company of the Indies, the page describes fiscal/monetary privileges and direct Louisiana governance, including the attempted transformation into plantation society and catastrophic mortality among enslaved people.

**Epistemic status:** institutional scholarly contextual synthesis/interpretation. It is not direct testimony from Indigenous or enslaved people, and it is not a transcription of the debt decree. No original folios were examined for this extract. No debt amount, legal liability, settlement or payment claim was imported.

## Digital retrieval check

The BnF France-Amériques “Compagnie des Indes” collection page links its entry for the 24 February 1731 debt decree to Gallica ARK `btv1b8602624n`, labelled as a 1733 printing. The portal route and title were rechecked. Direct Gallica page/image/PDF requests were inaccessible through this retrieval interface; it did not return a readable scan or a reliably exposed HTTP status code in this run, so the scan remains unread.

A BnF Catalogue général search result also identifies a 1731 Imprimerie royale printing of the act dated 24 February 1731, but this search result did not yield a stable individual notice permalink in this run. It remains catalogue-level evidence, not a verified text.

## Implementation

- Added source `src-bnf-desbarats-commercial-companies-2021`.
- Added `extract-021`, explicitly classified as scholarly synthesis.
- Cited the source on the 1717 Compagnie d'Occident event for general context.
- Added a regression validator to ensure the contextual source is not attached as a direct witness to `doc-024`, that no numbers are imported, and that the debt decree remains catalogue-only.

No changes to debt-liability, payment, settlement or financial-flow claims. Issue #24 remains open.

## Next gap

Obtain a legible scan or authorized reproduction of the operative text of the 24 February 1731 decree (1731 Imprimerie royale or 1733 Paris printing), then transcribe and compare its clauses. Continue the authorized Columbia/LLMC or BnF access route; do not infer liability from title or later catalogues.
