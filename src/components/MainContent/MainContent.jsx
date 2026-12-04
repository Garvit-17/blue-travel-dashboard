import React, { useMemo, useState } from 'react';
import { useRenderProbe } from '../../utils/renderProbe.js';
import { DEFAULT_SORT, DEFAULT_STATUS } from '../../utils/constants.js';
import { filterAndSortTransactions, summarizeTransactions } from '../../utils/transactions.js';
import { formatCurrency } from '../../utils/format.js';
import SummaryCard from '../SummaryCard/SummaryCard.jsx';
import TransactionFilters from '../TransactionFilters/TransactionFilters.jsx';
import TransactionTable from '../TransactionTable/TransactionTable.jsx';
import StateMessage from '../StateMessage/StateMessage.jsx';
import styles from './MainContent.module.css';

export default function MainContent({ status, transactions, error, onRetry }) {
  useRenderProbe('MainContent');
  const [statusFilter, setStatusFilter] = useState(DEFAULT_STATUS);
  const [sortOrder, setSortOrder] = useState(DEFAULT_SORT);

  // Cards always reflect the full dataset, so they depend only on `transactions`.
  const summary = useMemo(() => summarizeTransactions(transactions), [transactions]);
  const visibleRows = useMemo(
    () => filterAndSortTransactions(transactions, statusFilter, sortOrder),
    [transactions, statusFilter, sortOrder],
  );

  const isEmptyDataset = status === 'success' && transactions.length === 0;

  return (
    <main className={styles.main}>
      <section id="overview" className={styles.section} aria-labelledby="overview-heading">
        <h2 id="overview-heading" className={styles.srOnly}>Sales summary</h2>
        {status === 'success' && (
          <dl className={styles.cards}>
            <SummaryCard label="Confirmed sales" value={formatCurrency(summary.confirmedSales)} />
            <SummaryCard label="Bookings" value={String(summary.bookings)} />
            <SummaryCard label="Confirmed" value={String(summary.confirmed)} />
            <SummaryCard label="Pending" value={String(summary.pending)} />
          </dl>
        )}
      </section>

      <section id="transactions" className={styles.panel} aria-labelledby="transactions-heading">
        <h2 id="transactions-heading" className={styles.heading}>Recent transactions</h2>

        {status === 'loading' && (
          <StateMessage kind="loading" title="Loading bookings…">
            Fetching the latest transactions.
          </StateMessage>
        )}

        {status === 'error' && (
          <StateMessage
            kind="error"
            title="We couldn't load the bookings."
            actionLabel="Try again"
            onAction={onRetry}
          >
            {error}
          </StateMessage>
        )}

        {isEmptyDataset && (
          <StateMessage kind="empty" title="No bookings yet.">
            There are no transactions to show.
          </StateMessage>
        )}

        {status === 'success' && !isEmptyDataset && (
          <>
            <TransactionFilters
              status={statusFilter}
              sortOrder={sortOrder}
              onStatusChange={setStatusFilter}
              onSortChange={setSortOrder}
            />
            <p className={styles.count} role="status">
              Showing {visibleRows.length} of {transactions.length} bookings
            </p>
            {visibleRows.length > 0 ? (
              <TransactionTable rows={visibleRows} />
            ) : (
              <StateMessage kind="empty" title="No bookings match this status." />
            )}
          </>
        )}
      </section>
    </main>
  );
}
