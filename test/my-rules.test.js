// YOUR tests. Add at least 5 tests here for rules that the provided tests do not cover.
// Give each test a name that says which rule it checks (see docs/booking-rules.md).
//
// Ideas: the 12-digit "91..." phone form; a hold placed exactly 60 minutes before
// the slot starts; the 23:00 slot at Vijay Nagar on a Friday (and that it does not
// exist on a Thursday); a phone whose hold limit frees up when one hold expires;
// releasing a hold twice; a released hold making the slot free again; the
// Christmas Day price of the Rau football pitch.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from './helpers/server.js';

let app;
before(async () => { app = await startServer('2026-12-17T10:00:00+05:30'); });
after(async () => { await app.close(); });

test('example: the health check answers', async () => {
  const res = await app.get('/api/health');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { ok: true });
});

const has = (res, id) => res.body.slots.some((s) => s.slotId === id);
const hold = (slotId, phone) => app.post('/api/holds', { slotId, name: 'Kavitha', phone });

test('late 23:00 slot exists on a Friday', async () => {
  const res = await app.get('/api/slots?pitch=VN-C1&date=2026-12-18');
  assert.ok(has(res, 'VN-C1-2026-12-18-23'));
});

test('late 23:00 slot does not exist on a Thursday', async () => {
  const res = await app.get('/api/slots?pitch=VN-C1&date=2026-12-24');
  assert.ok(!has(res, 'VN-C1-2026-12-24-23'));
});

test('12-digit phone starting with 91 is accepted', async () => {
  const res = await hold('VN-C1-2026-12-19-18', '919876543210');
  assert.equal(res.status, 201);
});

test('released hold makes the slot free again', async () => {
  const first = await hold('VN-C1-2026-12-20-18', '9876500001');
  await app.del('/api/holds/' + first.body.holdId);
  const second = await hold('VN-C1-2026-12-20-18', '9876500002');
  assert.equal(second.status, 201);
});

test('hold exactly 60 minutes before start is allowed', async () => {
  app.setNow('2026-12-18T17:00:00+05:30');
  const res = await hold('VN-C1-2026-12-18-18', '9876500003');
  assert.equal(res.status, 201);
});
