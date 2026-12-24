# Bug log

Write one row per bug you fixed. A "bug" is one root cause; one complaint can point to two bugs,
and two complaints can point to the same bug.

| # | Complaint(s) | Symptom (what people saw) | Root cause (file, function, why it was wrong) | Fix | Test that proves it |
| --- | --- | --- | --- | --- | --- |
| 1 | C? | | | | `test/...test.js`: "test name" |
| 2 | | | | | |

## The migration I added

File name, what it creates, and why a check in JavaScript alone could not stop double bookings.

## Replay results

- Self-check day 2026-11-28: paste the last line printed by `npm run replay -- data/replay-2026-11-28.jsonl`.
- Proof day 2026-12-05: paste the `fingerprint` line.

## One thing I learned

Two or three sentences.

## Bug 1: Slot time zone
- File: src/slots.js
- Cause: slot time was read in server time, not IST
- Fix: added +05:30 in slotStartMs

## Bug 2: Peak hour
- File: src/pricing.js
- Cause: hour > 17 skipped the 5 pm slot
- Fix: changed to hour >= 17

## Bug 3: Weekend price
- File: src/pricing.js
- Cause: getDay() used server time zone
- Fix: changed to getUTCDay()

## Bug 4: Money display
- File: public/format.js
- Cause: paise shown as rupees, US grouping
- Fix: divide by 100, use en-IN

## Bug 5: Double booking
- File: db/migrations/002_unique_slot_claim.sql, src/holds.js
- Cause: database allowed two holds on one slot
- Fix: unique index, and expired holds are released before a new hold
