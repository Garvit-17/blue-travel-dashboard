/**
 * Pure helpers for deriving what the table shows. None of these mutate the
 * array they receive.
 */

const toTime = (iso) => {
  const t = Date.parse(iso);
  return Number.isNaN(t) ? 0 : t;
};

/**
 * Filter by status ("All" keeps everything) then sort by date.
 * Ties on date fall back to booking id so the order is deterministic.
 */
export function filterAndSortTransactions(rows, status, order) {
  const filtered =
    status === 'All' ? rows : rows.filter((row) => row.status === status);
  const direction = order === 'asc' ? 1 : -1;

  return [...filtered].sort((a, b) => {
    const byDate = toTime(a.date) - toTime(b.date);
    if (byDate !== 0) return byDate * direction;
    return a.id.localeCompare(b.id, 'en', { numeric: true }) * direction;
  });
}

/** Summary-card numbers. Always computed from the full dataset. */
export function summarizeTransactions(rows) {
  let confirmedSales = 0;
  let confirmed = 0;
  let pending = 0;

  for (const row of rows) {
    if (row.status === 'Confirmed') {
      confirmedSales += row.amount;
      confirmed += 1;
    } else if (row.status === 'Pending') {
      pending += 1;
    }
  }

  return { confirmedSales, bookings: rows.length, confirmed, pending };
}

/** Throws if the payload does not look like the documented data contract. */
export function assertTransactionList(payload) {
  if (!Array.isArray(payload)) {
    throw new Error('Unexpected response: expected an array of bookings.');
  }
  return payload;
}
