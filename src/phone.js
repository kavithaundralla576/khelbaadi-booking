// Indian mobile numbers. booking-rules.md section 4.
// Customers type the same number in many ways; we always store 10 digits.

/** Returns the 10-digit mobile number, or null if the text is not a valid Indian mobile number. */
export function normalisePhone(raw) {
  if (typeof raw !== 'string') return null;
  const s = raw.replace(/[ -]/g, '').replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, '');
  return /^[6-9]\d{9}$/.test(s) ? s : null;
}
