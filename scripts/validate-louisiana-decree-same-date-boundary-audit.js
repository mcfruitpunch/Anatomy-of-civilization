#!/usr/bin/env node
// Same-date docket boundary: keep a local Superior Council record distinct from the royal debt decree.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const load = name => JSON.parse(fs.readFileSync(path.join(__dirname,'..','data',name+'.json'),'utf8'));
const audit = load('louisiana_decree_same_date_boundary_audit');
const docs = new Map(load('archival_documents').map(d=>[d.id,d]));
const sources = new Map(load('sources').map(s=>[s.id,s]));
const entities = new Map(load('entities').map(e=>[e.id,e]));
const flows = load('financial_flows');
const ledger = load('louisiana_liability_ledger');
const witnesses = load('louisiana_decree_witnesses');
const keys = ['id','document','date','date_basis','archive_record_identifier','archive_record_url','document_kind','inspection_level','images_examined','index_card_heading','index_card_transcription','docket_heading_observed','periodical_reference_on_index_card','periodical_bibliographic_crosscheck','same_date_as_target','direct_link_to_target_established','decree_witness','company_named_in_index_card','company_liability_created','financial_flow_created','payment_verified','next_action'].sort();
const imageKeys=['image_id','role','url','content_examined','transcription_status'].sort();
const periodicalKeys=['source_id','record_url','record_title','catalogue_metadata_year','table_of_contents_section','section_start_page','next_section_start_page','target_page_within_section','target_page_examined','access_result'].sort();
function validate(data){
 assert.equal(data.version,'1.0');
 assert.equal(data.target_document,'doc-024');
 assert.equal(data.audit_date,'2026-11-29');
 assert.match(data.purpose,/same-date.*docket.*misidentified/i);
 assert.equal(data.records.length,1);
 const r=data.records[0];
 assert.deepEqual(Object.keys(r).sort(),keys);
 assert.equal(r.id,'boundary-same-date-lhc-docket-1731-02-24-01');
 assert.equal(r.document,'doc-046');
 assert.equal(r.date,'1731-02-24');
 assert.equal(docs.get('doc-024')?.date,'1731-02-24');
 const d=docs.get(r.document);assert(d,'Unknown local docket');
 assert.equal(d.document_kind,'compiled_record_of_court_judgements');
 assert.equal(d.access_level,'index_card_transcribed_manuscript_images_previewed_not_transcribed');
 assert.deepEqual(d.sources,['src-lcd-same-date-docket-1731','src-google-books-lhq-v5-1922']);
 assert.deepEqual(d.entities,['ent-french-superior-council-la']);
 assert.equal(r.archive_record_identifier,'1731-02-24-01 (LHC page identifier 2023)');
 assert.equal(r.archive_record_url,'https://lacolonialdocs.org/document/2023');
 assert.equal(r.document_kind,'French Superior Council compiled record of judgments in sundry suits');
 assert.match(r.inspection_level,/index_card_transcribed/);
 assert.equal(r.images_examined.length,5);
 r.images_examined.forEach((img,i)=>{
  assert.deepEqual(Object.keys(img).sort(),imageKeys);
  assert.equal(img.content_examined,true);
  const expected=['125365','125361','125362','125363','125364'][i];
  assert.equal(img.image_id,'doc-img-'+expected+'.jpg');
  assert.equal(img.url,'https://lacolonialdocs-data.s3.amazonaws.com/doc-img-800x0/doc-img-'+expected+'.jpg');
 });
 assert.equal(r.index_card_heading,'DECISIONS IN SUNDRY SUITS.');
 assert.deepEqual(r.index_card_transcription,[
  'Attorney General vs Heirs of Mr. Delachaise.',
  'Duverge vs Rossard.',
  'Patin vs Trenaunay de Chanfret.',
  'Marsilly vs Rossard.',
  'Beaudois vs Couillard.',
  'Romany vs Couillard.'
 ]);
 assert.match(r.docket_heading_observed,/24 février 1731/);
 assert.match(r.docket_heading_observed,/R:483/);
 assert.equal(r.periodical_reference_on_index_card,'Louisiana Historical Quarterly, Vol. 5, No. 1, January 1922, page 110.');
 assert.deepEqual(Object.keys(r.periodical_bibliographic_crosscheck).sort(),periodicalKeys);
 const p=r.periodical_bibliographic_crosscheck;
 assert.equal(p.source_id,'src-google-books-lhq-v5-1922');
 assert.equal(p.catalogue_metadata_year,1923);
 assert.equal(p.section_start_page,76);
 assert.equal(p.next_section_start_page,118);
 assert.equal(p.target_page_within_section,110);
 assert.equal(p.target_page_examined,false);
 assert.match(p.access_result,/403/);
 assert.equal(r.same_date_as_target,true);
 assert.equal(r.direct_link_to_target_established,false);
 assert.equal(r.decree_witness,false);
 assert.equal(r.company_named_in_index_card,false);
 assert.equal(r.company_liability_created,false);
 assert.equal(r.financial_flow_created,false);
 assert.equal(r.payment_verified,false);
 for(const id of d.sources){
  const s=sources.get(id);assert(s&&s.reviewed===true&&typeof s.url==='string'&&s.url.startsWith('https://')&&s.locator,'Source provenance missing: '+id);
 }
 const council=entities.get('ent-french-superior-council-la');
 assert(council&&council.sources.includes('src-lcd-same-date-docket-1731'),'Institution entity provenance missing');
 assert(!flows.some(f=>(f.sources||[]).some(id=>d.sources.includes(id))),'Docket cannot create a financial flow');
 assert(!ledger.some(l=>l.document==='doc-046'),'Same-date docket cannot create Company liability');
 assert(!witnesses.some(w=>w.document==='doc-046'),'Same-date docket cannot become a decree witness');
 return true;
}
validate(audit);
const reject=mutate=>{const bad=structuredClone(audit);mutate(bad.records[0]);assert.throws(()=>validate(bad));};
reject(x=>{x.direct_link_to_target_established=true;});
reject(x=>{x.decree_witness=true;});
reject(x=>{x.company_named_in_index_card=true;});
reject(x=>{x.company_liability_created=true;});
reject(x=>{x.financial_flow_created=true;});
reject(x=>{x.payment_verified=true;});
reject(x=>{x.periodical_bibliographic_crosscheck.target_page_examined=true;});
reject(x=>{x.index_card_transcription.push('Company of Indies');});
console.log('OK: same-date local docket remains distinct from the royal 1731 debt decree');
