#!/usr/bin/env node
// Protect Natchez continuity framing from colonial disappearance narratives and genealogical overreach.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const load = n => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', n + '.json'), 'utf8'));
const sources = new Map(load('sources').map(s => [s.id, s]));
const entities = new Map(load('entities').map(e => [e.id, e]));
const events = new Map(load('events').map(e => [e.id, e]));
const cases = new Map(load('cases').map(c => [c.id, c]));
const flows = load('financial_flows');
const dissertation = sources.get('src-smyth-natchez-diaspora-2016');
const natchezNation = sources.get('src-natchez-nation-official');
assert(dissertation && dissertation.reviewed === true, 'Natchez diaspora dissertation abstract must be reviewed');
assert.equal(dissertation.year, 2016);
assert.equal(dissertation.url, 'https://escholarship.org/uc/item/05k3f9xj');
assert(/abstract/.test(dissertation.locator) && /oral history/.test(dissertation.locator) && /PDF.*not examined/i.test(dissertation.locator),
  'Keep dissertation and oral-history access level explicit');
assert(natchezNation && natchezNation.reviewed === true && /sovereign/.test(natchezNation.locator),
  'Natchez Nation source must remain a current community self-description');
const entity = entities.get('ent-natchez-nation');
assert(entity && entity.sources.includes('src-smyth-natchez-diaspora-2016') && entity.sources.includes('src-natchez-nation-official'));
assert(/continuing Natchez presence/.test(entity.description) && /individual descent/.test(entity.description),
  'Entity must affirm community continuity without genealogy claims');
const event = events.get('evt-1731-jan-retrocession-document');
assert(event && event.sources.includes('src-smyth-natchez-diaspora-2016') && /diaspora and survival/.test(event.summary));
const study = cases.get('retrocession1731');
const interpretation = study.interpretations.find(i=>i.label==='Natchez dispersal is not extinction or consent');
assert(interpretation && interpretation.status==='supported interpretation');
assert.deepEqual(interpretation.sources,['src-smyth-natchez-diaspora-2016','src-natchez-nation-official']);
assert(/cannot be treated as evidence that Natchez people became extinct or consented/.test(interpretation.claim),
  'Do not turn colonial dispersal into extinction or consent');
assert(/does not establish individual genealogy/.test(interpretation.claim));
assert(study.consequences_sources.includes('src-smyth-natchez-diaspora-2016'));
assert(!flows.some(f=>(f.sources||[]).includes('src-smyth-natchez-diaspora-2016')),
  'Diaspora/community-context sources cannot create a financial flow');
function verifyClaim(claim) {
  assert(/does not establish individual genealogy/.test(claim), 'Genealogy boundary missing');
  assert(!/individual [A-Z][a-z]+ is descended/i.test(claim), 'No individual descent claim');
}
verifyClaim(interpretation.claim);
assert.throws(()=>verifyClaim(interpretation.claim+' Individual John is descended from the Great Sun.'));
console.log('OK: Natchez diaspora and contemporary community context; no extinction, consent, genealogy, or financial-flow overclaim');
