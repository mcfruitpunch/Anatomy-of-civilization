#!/usr/bin/env node
// Keep Company claim direction separate from adjudicated liability, transfer, and payment.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const load = name => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', name + '.json'), 'utf8'));
const audit = load('louisiana_claim_direction_audit');
const documents = new Map(load('archival_documents').map(d => [d.id, d]));
const sources = new Map(load('sources').map(s => [s.id, s]));
const flows = load('financial_flows');
const allowed = [
  'id','document','date','date_basis','claim_direction','creditor_or_claimant','party_described_as_owing',
  'decision_maker','instrument_or_proceeding','alleged_payee','amount_reported','amount_verified',
  'liability_adjudicated','payment_verified','evidence_level','archival_locator','relation_to_doc_024','source_ids'
].sort();
function validate(data) {
  assert.equal(data.version, '1.0');
  assert(/not a financial-flow ledger/i.test(data.purpose));
  assert.equal(data.claims.length, 11);
  assert.equal(new Set(data.claims.map(x => x.id)).size, data.claims.length);
  for (const c of data.claims) {
    assert.deepEqual(Object.keys(c).sort(), allowed, c.id + ': unexpected field');
    const doc = documents.get(c.document);
    assert(doc, c.id + ': unknown archival document');
    assert.equal(c.date, doc.date, c.id + ': date must match its document record');
    assert(c.source_ids.every(id => doc.sources.includes(id)), c.id + ': audit sources must also be attached to the archival document');
    assert(c.archival_locator && c.date_basis && c.instrument_or_proceeding);
    assert(Array.isArray(c.source_ids) && c.source_ids.length);
    for (const id of c.source_ids) {
      const s = sources.get(id);
      assert(s && s.reviewed === true && /^https:\/\//.test(s.url) && s.locator, c.id + ': source provenance missing: ' + id);
    }
    assert.equal(c.amount_verified, false, c.id + ': no amount is verified in this direction audit');
    assert.equal(c.liability_adjudicated, false, c.id + ': no specific liability is adjudicated here');
    assert.equal(c.payment_verified, false, c.id + ': no payment is verified here');
    assert(c.amount_reported && Object.keys(c.amount_reported).sort().join(',') === 'text,unit,value,verification');
    if (c.amount_reported.value !== null) assert(['index_card_only_not_original_account','certified_copy_transcribed_not_payment'].includes(c.amount_reported.verification), c.id + ': reported amount must remain source-level and non-payment');
  }
  const byId = id => { const c = data.claims.find(x => x.id === id); assert(c, 'Missing ' + id); return c; };
  const treasury = byId('claim-1732-company-to-treasury');
  assert.equal(treasury.document, 'doc-040');
  assert.equal(treasury.claim_direction, 'company_to_french_treasury_as_catalogue_abstract_describes');
  assert.equal(treasury.creditor_or_claimant, 'French treasury (HNOC abstract wording)');
  assert.equal(treasury.party_described_as_owing, 'Company of the Indies (HNOC abstract wording)');
  assert.equal(treasury.amount_reported.value, null);
  const reduction = byId('claim-1735-half-reduction');
  assert.equal(reduction.document, 'doc-041');
  assert.equal(reduction.claim_direction, 'unresolved_from_catalogue_abstract');
  assert.equal(reduction.creditor_or_claimant, null);
  assert.equal(reduction.party_described_as_owing, null);
  assert.equal(reduction.decision_maker, null);
  assert.equal(reduction.alleged_payee, null);
  const companyCreditor = byId('claim-1735-company-creditor-ordinance');
  assert.equal(companyCreditor.claim_direction, 'company_as_creditor_per_catalogue_abstract');
  assert.equal(companyCreditor.creditor_or_claimant, 'Company of the Indies (HNOC abstract says debts to the Company)');
  const duval = byId('claim-1732-duval-index-card-direction-conflict');
  assert.equal(duval.claim_direction, 'heading_prose_conflict');
  assert.equal(duval.amount_reported.value, null);
  const labbe = byId('claim-1736-labbe-company-receivable-card-report');
  assert.equal(labbe.claim_direction, 'company_receivable_reported_by_index_card');
  assert.equal(labbe.amount_reported.value, 5845);
  assert.equal(labbe.amount_verified, false);
  const decree = byId('claim-1731-company-creditor-rights');
  assert.equal(decree.claim_direction, 'company_creditor_rights_preserved_against_unnamed_provincial_debtors');
  assert.equal(decree.amount_reported.value, null);
  const paper = byId('claim-1733-company-notes-letter');
  assert.equal(paper.document, 'doc-033');
  assert.equal(paper.claim_direction, 'unresolved_company_notes_and_bills_correspondence');
  assert.equal(paper.date, '1733-09-30');
  assert.equal(paper.relation_to_doc_024, 'not established; no explicit decree cross-reference');
  assert.match(paper.archival_locator, /ANOM C13 vol\.16:166/);
  assert.equal(paper.liability_adjudicated, false);
  assert.equal(paper.payment_verified, false);
  // The C 13, vol.16:166 outgoing Council letter is not the separate
  // C 13c, 1:318 reply about a proposed one-half reduction of Company debts.
  assert.equal(reduction.document, 'doc-041');
  assert.match(reduction.archival_locator, /ANOM C 13c, 1:318/);
  assert.notEqual(paper.archival_locator, reduction.archival_locator);

  const salmon = byId('claim-1734-company-house-advance-claims');
  assert.equal(salmon.document, 'doc-042');
  assert.equal(salmon.claim_direction, 'company_claim_for_repayment_of_house_advances_per_catalogue');
  assert.equal(salmon.creditor_or_claimant, 'Company of the Indies (catalogue wording only)');
  assert.equal(salmon.party_described_as_owing, 'Louisiana inhabitants and concessionnaires (collective catalogue wording only; individuals not identified)');
  assert.equal(salmon.amount_reported.value, null);
  assert.equal(salmon.decision_maker, null);
  assert.equal(salmon.alleged_payee, null);
  assert.equal(salmon.liability_adjudicated, false);
  assert.equal(salmon.payment_verified, false);
  const pierron = byId('claim-1735-aug-pierron-leveque-company-receivable-card');
  assert.equal(pierron.document, 'doc-031');
  assert.equal(pierron.claim_direction, 'company_receivable_reported_by_index_card');
  assert.equal(pierron.creditor_or_claimant, 'Company of the Indies (typed index-card wording)');
  assert.equal(pierron.party_described_as_owing, 'Nicolas Pierron and Magdelaine L\'Eveque (typed index-card wording; legal roles/signatures unverified)');
  assert.equal(pierron.amount_reported.value, null);
  assert.equal(pierron.amount_verified, false);
  assert.equal(pierron.payment_verified, false);
  assert.equal(pierron.relation_to_doc_024, 'not established; no explicit decree cross-reference');
  const boisson = byId('claim-1735-sep-boisson-chesne-company-receivable-card');
  assert.equal(boisson.document, 'doc-032');
  assert.equal(boisson.claim_direction, 'company_receivable_reported_by_index_card');
  assert.equal(boisson.creditor_or_claimant, 'Company of the Indies (typed index-card wording)');
  assert.equal(boisson.party_described_as_owing, 'Claude Boisson and Magdelaine Chesne (typed index-card wording; legal roles/signatures unverified)');
  assert.equal(boisson.amount_reported.value, null);
  assert.equal(boisson.amount_verified, false);
  assert.equal(boisson.payment_verified, false);
  assert.equal(boisson.relation_to_doc_024, 'not established; no explicit decree cross-reference');
  const jan24 = byId('claim-1731-company-to-crown-retrocession-submission');
  assert.equal(jan24.document, 'doc-021');
  assert.equal(jan24.claim_direction, 'company_authorized_submission_to_pay_french_crown_as_retrocession_equivalent');
  assert.equal(jan24.amount_reported.value, 1450000);
  assert.equal(jan24.amount_reported.unit, 'livres_as_written_not_normalized');
  assert.equal(jan24.amount_reported.verification, 'certified_copy_transcribed_not_payment');
  assert.equal(jan24.amount_verified, false);
  assert.equal(jan24.liability_adjudicated, false);
  assert.equal(jan24.payment_verified, false);
  assert(/not established/.test(jan24.relation_to_doc_024));
  const newSourceIds = new Set(['src-hnoc-1732-company-treasury-memo','src-hnoc-1735-company-half-debt-reply','src-anom-1734-salmon-letter-catalogue','src-saadani-2008-louisiana-impasse','src-lcd-retrocession-1731','src-lcd-indexing-method-and-wpa','src-lcd-1735-aug-promissory-index','src-lcd-1735-sep-promissory-index','src-lhc-wpa-black-books-lhq-method','src-lhc-black-books-links-1735','src-lhc-lhq-inventory-1922-25','src-lhc-colonial-document-access']);
  assert(!flows.some(f => (f.sources || []).some(id => newSourceIds.has(id))), 'Catalogue abstracts must not become financial flows');
  return true;
}
validate(audit);
const reject = (id, mutate) => {
  const bad = structuredClone(audit);
  const c = bad.claims.find(x => x.id === id);
  assert(c, 'Missing negative fixture ' + id);
  mutate(c);
  assert.throws(() => validate(bad));
};
reject('claim-1732-company-to-treasury', x => { x.party_described_as_owing = 'French Crown'; });
reject('claim-1735-half-reduction', x => { x.claim_direction = 'company_to_french_treasury_as_catalogue_abstract_describes'; });
reject('claim-1735-half-reduction', x => { x.payment_verified = true; });
reject('claim-1736-labbe-company-receivable-card-report', x => { x.amount_verified = true; });
reject('claim-1731-company-creditor-rights', x => { x.payment_verified = true; });
reject('claim-1734-company-house-advance-claims', x => { x.party_described_as_owing = 'French Crown'; });
reject('claim-1734-company-house-advance-claims', x => { x.amount_reported.value = 50000; });
reject('claim-1734-company-house-advance-claims', x => { x.payment_verified = true; });
reject('claim-1731-company-to-crown-retrocession-submission', x => { x.amount_reported.value = 3600000; });
reject('claim-1731-company-to-crown-retrocession-submission', x => { x.amount_verified = true; });
reject('claim-1731-company-to-crown-retrocession-submission', x => { x.payment_verified = true; });
reject('claim-1735-aug-pierron-leveque-company-receivable-card', x => { x.claim_direction = 'company_to_french_treasury_as_catalogue_abstract_describes'; });
reject('claim-1735-aug-pierron-leveque-company-receivable-card', x => { x.amount_reported.value = 210; });
reject('claim-1735-aug-pierron-leveque-company-receivable-card', x => { x.payment_verified = true; });
reject('claim-1735-aug-pierron-leveque-company-receivable-card', x => { x.relation_to_doc_024 = 'established'; });
reject('claim-1735-sep-boisson-chesne-company-receivable-card', x => { x.party_described_as_owing = 'French Crown'; });
reject('claim-1735-sep-boisson-chesne-company-receivable-card', x => { x.amount_reported.value = 5000; });
reject('claim-1735-sep-boisson-chesne-company-receivable-card', x => { x.payment_verified = true; });
reject('claim-1735-sep-boisson-chesne-company-receivable-card', x => { x.relation_to_doc_024 = 'established'; });

console.log('OK: eleven Louisiana claim-direction records; Company creditor/debtor distinctions preserved; ambiguous 1735 reply and card conflicts remain unresolved; no liability or payment promoted');
