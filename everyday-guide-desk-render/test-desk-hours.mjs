import test from 'node:test';
import assert from 'node:assert/strict';
import { getDeskHours, findUSZone } from './public/assets/desk-hours.js';

const row = (date, zone) => getDeskHours(new Date(date)).rows.find(row => row.id === zone);

test('winter hours preserve 11 AM–8 PM on the New York clock', () => {
  const hours = getDeskHours(new Date('2026-11-27T17:00:00Z'));
  assert.equal(hours.opens, '2026-11-27T16:00:00.000Z');
  assert.equal(hours.closes, '2026-11-28T01:00:00.000Z');
  const expected = ['11 AM–8 PM','10 AM–7 PM','9 AM–6 PM','8 AM–5 PM','7 AM–4 PM','6 AM–3 PM','9 AM–6 PM','6 AM–3 PM','12 PM–9 PM','5 AM–2 PM','2 AM–11 AM (next day)'];
  assert.deepEqual(hours.rows.map(row => row.display), expected);
});

test('summer adjusts Hawaii, Arizona and territories independently of Eastern', () => {
  const hours = getDeskHours(new Date('2027-07-15T17:00:00Z'));
  assert.equal(hours.opens, '2027-07-15T15:00:00.000Z');
  assert.equal(hours.closes, '2027-07-16T00:00:00.000Z');
  const expected = ['11 AM–8 PM','10 AM–7 PM','9 AM–6 PM','8 AM–5 PM','7 AM–4 PM','5 AM–2 PM','8 AM–5 PM','6 AM–3 PM','11 AM–8 PM','4 AM–1 PM','1 AM–10 AM (next day)'];
  assert.deepEqual(hours.rows.map(row => row.display), expected);
});

test('daylight-saving transition dates use the offset in effect at desk opening', () => {
  assert.equal(row('2027-03-13T17:00:00Z','Pacific/Honolulu').range,'6 AM–3 PM');
  assert.equal(row('2027-03-14T17:00:00Z','Pacific/Honolulu').range,'5 AM–2 PM');
  assert.equal(row('2027-11-06T17:00:00Z','America/Phoenix').range,'8 AM–5 PM');
  assert.equal(row('2027-11-07T17:00:00Z','America/Phoenix').range,'9 AM–6 PM');
});

test('territory next-day labels handle year boundaries', () => {
  assert.equal(row('2026-12-31T17:00:00Z','Pacific/Guam').display,'2 AM–11 AM (next day)');
});

test('visitor time zones map to U.S. rows without inferring unsupported locations', () => {
  assert.equal(findUSZone('America/Detroit').id,'America/New_York');
  assert.equal(findUSZone('America/Indiana/Indianapolis').id,'America/New_York');
  assert.equal(findUSZone('America/Juneau').id,'America/Anchorage');
  assert.equal(findUSZone('Pacific/Saipan').id,'Pacific/Guam');
  assert.equal(findUSZone('America/St_Thomas').id,'America/Puerto_Rico');
  assert.equal(findUSZone('Asia/Manila'),undefined);
});
