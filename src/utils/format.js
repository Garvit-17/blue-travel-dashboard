// Grouping follows the supplied design (₹164,919). Swap 'en-US' for 'en-IN'
// here if lakh/crore grouping (₹1,64,919) is preferred.
const currency = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatCurrency = (amount) => `₹${currency.format(amount)}`;

/** "November 2026", or "October 2026 – November 2026" for a spanning dataset. */
export function formatPeriod(rows) {
  if (rows.length === 0) return '';
  const times = rows.map((r) => Date.parse(r.date)).filter((t) => !Number.isNaN(t));
  if (times.length === 0) return '';
  const first = monthYear.format(Math.min(...times));
  const last = monthYear.format(Math.max(...times));
  return first === last ? first : `${first} – ${last}`;
}
