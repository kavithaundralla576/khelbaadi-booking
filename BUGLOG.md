# Task 2: Booking Engine Bug Fixes

| # | Complaint | Symptom | Root cause | Fix | Test that proves it |
|---|---|---|---|---|---|
| 1 | C10 | Started slots showed free on US server | slots.js slotStartMs read server time | Added +05:30 | holds.test.js: a slot that has already started cannot be held |
| 2 | C3 | 5 pm charged off-peak | pricing.js used hour > 17 | hour >= 17 | pricing.test.js: weekday box cricket: off-peak before 17:00, peak from 17:00 |
| 3 | C4 | Wrong weekend price | pricing.js getDay() used server zone | getUTCDay() | pricing.test.js: a Monday is not a weekend |
| 4 | C4 | No special date surcharge | pricing.js searched a string in objects | some() on d.date | pricing.test.js: a special date on a weekday adds Rs 200 |
| 5 | C2 | No 11 pm slot | slots.js ignored lateClose | Use late closing time on those days | slots.test.js: VN-C1 on a Saturday also has the late 23:00 slot |
| 6 | C5 | +91 number refused | phone.js removed only spaces | Remove hyphens and prefix | my-rules.test.js: 12-digit phone starting with 91 is accepted |
| 7 | C1 | Two groups got one slot | holds.js awaited between check and insert, no unique rule | await moved first, transaction, unique index | holds.test.js: twenty people press Hold on the same slot at the same moment: exactly one wins |
| 8 | C6 | Expired hold still blocked the slot | slots.js and holds.js ignored expires_at | Check expires_at, release expired holds | holds.test.js: when a hold expires, the slot is free again |
| 9 | C7 | Old holds counted in 2-slot limit | holds.js counted expired holds | Count only unexpired | holds.test.js: one phone number may hold at most 2 slots at a time, however it is written |
| 10 | C8 | Confirm worked after expiry | confirmHold had no expiry check | Return 410 HOLD_EXPIRED | holds.test.js: confirming at or after expiry gives 410 HOLD_EXPIRED |
| 11 | C8 | Two references for one game | confirmHold booked again | Return the same reference | holds.test.js: confirming twice returns the same booking (safe to retry) |
| 12 | C9 | Rs 160,000 shown | format.js showed paise as rupees | Divide by 100, en-IN | format.test.js: paise are shown as rupees |

## The migration I added
002_unique_slot_claim.sql creates a unique index: one active or confirmed hold per slot. A JavaScript check alone is not enough, because two requests can both pass the check before either one saves.

## Replay results
- 28 Nov: Every response matches what was expected. fingerprint 43ce276db1
- 5 Dec: fingerprint c81cc53bd3

## One thing I learned
I learned how to find bugs, how to fix them, and how to check the corrections. I learned many different things in this task.
