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
