import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  filterAndSortTransactions,
  summarizeTransactions,
  assertTransactionList,
} from './transactions.js';
import { formatCurrency, formatPeriod } from './format.js';

const data = JSON.parse(
  readFileSync(new URL('../../public/api/transactions.json', import.meta.url), 'utf8'),
);

test('dataset has 30 unique bookings', () => {
  assert.equal(data.length, 30);
  assert.equal(new Set(data.map((r) => r.id)).size, 30);
});

test('summary reconciles with the dataset', () => {
  const s = summarizeTransactions(data);
  assert.deepEqual(s, { confirmedSales: 164919, bookings: 30, confirmed: 18, pending: 6 });
});

test('default order is newest first and shows all 30 rows', () => {
  const rows = filterAndSortTransactions(data, 'All', 'desc');
  assert.equal(rows.length, 30);
  assert.equal(rows[0].id, 'BT-1030');
  assert.equal(rows[29].id, 'BT-1001');
});

test('oldest first ascends', () => {
  const rows = filterAndSortTransactions(data, 'All', 'asc');
  assert.equal(rows[0].date, '2026-11-01');
  for (let i = 1; i < rows.length; i++) assert.ok(rows[i - 1].date <= rows[i].date);
});

test('each status filter returns only that status', () => {
  for (const [status, count] of [['Confirmed', 18], ['Pending', 6], ['Cancelled', 6]]) {
    const rows = filterAndSortTransactions(data, status, 'desc');
    assert.equal(rows.length, count);
    assert.ok(rows.every((r) => r.status === status));
  }
});

test('status filter and sort combine', () => {
  const rows = filterAndSortTransactions(data, 'Confirmed', 'asc');
  assert.equal(rows.length, 18);
  for (let i = 1; i < rows.length; i++) assert.ok(rows[i - 1].date <= rows[i].date);
});

test('input array is never mutated', () => {
  const copy = structuredClone(data);
  filterAndSortTransactions(data, 'Pending', 'asc');
  assert.deepEqual(data, copy);
});

test('same-date rows are ordered deterministically by id', () => {
  const rows = [
    { id: 'BT-2', date: '2026-11-01', status: 'Pending', amount: 1 },
    { id: 'BT-10', date: '2026-11-01', status: 'Pending', amount: 1 },
  ];
  assert.deepEqual(filterAndSortTransactions(rows, 'All', 'asc').map((r) => r.id), ['BT-2', 'BT-10']);
  assert.deepEqual(filterAndSortTransactions(rows, 'All', 'desc').map((r) => r.id), ['BT-10', 'BT-2']);
});

test('empty dataset is handled', () => {
  assert.deepEqual(filterAndSortTransactions([], 'All', 'desc'), []);
  assert.deepEqual(summarizeTransactions([]), { confirmedSales: 0, bookings: 0, confirmed: 0, pending: 0 });
});

test('payload validation rejects non-arrays', () => {
  assert.throws(() => assertTransactionList({ rows: [] }));
  assert.deepEqual(assertTransactionList([]), []);
});

test('formatters', () => {
  assert.equal(formatCurrency(164919), '₹164,919');
  assert.equal(formatPeriod(data), 'November 2026');
  assert.equal(formatPeriod([]), '');
});
