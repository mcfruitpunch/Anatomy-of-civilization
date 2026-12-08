#!/usr/bin/env node
// V1.4: official ANOM IREL series-level digitization is a retrieval lead,
// not proof that the target C13c folio was located, opened, or transcribed.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const load = name => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', name + '.json'), 'utf8'));
const audit = load('louisiana_c13c_irel_access_audit');
const docs = new Map(load('archival_documents').map(d => [d.id, d]));
const sources = new Map(load('sources').map(s => [s.id, s]));
const expected = new Map([
  ['anom-irel-c13c1-f41-1732', {document:'doc-040', archive_reference:'ANOM, COL C13 C 1, fol. 41', hnoc_surrey_item:7589, date:'1732-09-02', date_precision:'estimated_by_hnoc', page_extent:5, hnoc_source:'src-hnoc-1732-company-treasury-memo'}],
  ['anom-irel-c13c1-f318-1735', {document:'doc-041', archive_reference:'ANOM, COL C13 C 1, fol. 318', hnoc_surrey_item:8981, date:'1735-04-20', date_precision:'catalogue_date', page_extent:19, hnoc_source:'src-hnoc-1735-company-half-debt-reply'}]
]);
const keys = ['id','document','archive_reference','hnoc_surrey_item','date','date_precision','page_extent','source_ids','series_level_digitization_confirmed','target_item_matched','image_opened','original_text_read','automated_access_attempt','limitations','next_action'].sort();
const attemptKeys = ['date','action','result','interpretation'].sort();
function verifyEntry(e) {
  assert(e && typeof e === 'object' && !Array.isArray(e), 'Invalid IREL access entry');
  assert.deepEqual(Object.keys(e).sort(), keys, 'Unexpected evidence field');
  const exp = expected.get(e.id); assert(exp, 'Unknown target route');
  for (const [field,value] of Object.entries(exp)) if(field!=='hnoc_source') assert.equal(e[field],value,'Wrong target/date/page extent: '+field);
  const doc = docs.get(e.document); assert(doc, 'Missing archival document');
  assert.equal(doc.date,e.date,'Date must match atlas record');
  assert.equal(doc.access_level,'catalogue_metadata_only','IREL route cannot promote a catalogue abstract');
  assert.equal(e.series_level_digitization_confirmed,true,'Official guide states series-level digitization');
  for (const field of ['target_item_matched','image_opened','original_text_read']) assert.equal(e[field],false,'No target item or text was examined: '+field);
  assert.deepEqual(e.source_ids.sort(),['src-anom-louisiana-c13-irel-digital-inventory','src-francearchives-col-c13c4-digitized-notice',exp.hnoc_source].sort(),'Missing or unrelated provenance');
  for (const id of e.source_ids) {
    const s=sources.get(id);
    assert(s && s.reviewed===true && /^https:\/\//.test(s.url) && s.locator,'Missing reviewed source '+id);
  }
  assert.equal(audit.official_inventory_url,'https://recherche-anom.culture.gouv.fr/archives/archives/fonds/FRANOM_00016_1/view:fonds/n:100');
  assert(/Louisiana \(1675–1819\)/.test(sources.get('src-anom-louisiana-c13-irel-digital-inventory').locator) && /IREL inventory/i.test(sources.get('src-anom-louisiana-c13-irel-digital-inventory').locator));
  assert(/volume 4/i.test(sources.get('src-francearchives-col-c13c4-digitized-notice').locator) && /not COL C13 C 1/i.test(sources.get('src-francearchives-col-c13c4-digitized-notice').locator));
  const a=e.automated_access_attempt; assert(a && typeof a==='object' && !Array.isArray(a));
  assert.deepEqual(Object.keys(a).sort(),attemptKeys,'Unexpected access-attempt field');
  assert.equal(a.date,'2026-12-08');
  assert(/Access Denied/.test(a.result),'Record the observed automated access result');
  assert(/tool-side access denial/i.test(a.interpretation),'Do not convert tool error into public-access unavailability');
  assert(/not.*evidence/i.test(a.interpretation));
  assert(/not been located/i.test(e.limitations) && /No image or French text was examined/i.test(e.limitations));
  assert(/normal browser|institutional access/i.test(e.next_action) && /transcribe/i.test(e.next_action));
  assert(!/payment verified|debt settled|Crown assumed/i.test(e.next_action),'No financial conclusion from an access route');
}
assert.equal(audit.version,'1.0');
assert(/not.*proof/i.test(audit.purpose));
assert.equal(audit.entries.length,2);
assert.deepEqual(audit.entries.map(e=>e.id).sort(),[...expected.keys()].sort());
audit.entries.forEach(verifyEntry);
for(const e of audit.entries){
  for(const field of ['target_item_matched','image_opened','original_text_read']) assert.throws(()=>verifyEntry({...e,[field]:true}), 'Unexamined folio cannot be promoted');
  assert.throws(()=>verifyEntry({...e,paid_amount:1000}), 'Unknown payment field forbidden');
  assert.throws(()=>verifyEntry({...e,automated_access_attempt:{...e.automated_access_attempt,interpretation:'The archive is not publicly accessible'}}), 'Tool error cannot establish public unavailability');
}
assert.throws(()=>verifyEntry({...audit.entries[0],page_extent:19}), 'Do not swap folio extents');
console.log('OK: official ANOM IREL series-level route; exact C13c folios remain unlocated/unread; access denial not promoted to archive unavailability');
