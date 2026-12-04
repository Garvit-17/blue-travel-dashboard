import React from 'react';
import { useRenderProbe } from '../../utils/renderProbe.js';
import { formatCurrency } from '../../utils/format.js';
import StatusBadge from '../StatusBadge/StatusBadge.jsx';
import styles from './TransactionTable.module.css';

const COLUMNS = ['Booking', 'Date', 'Destination', 'Amount', 'Status'];

/**
 * Scrollable, semantic table. Below 600px the rows are restyled as stacked
 * cards; explicit ARIA roles keep table semantics when CSS changes `display`.
 */
function TransactionTable({ rows }) {
  useRenderProbe('TransactionTable');
  return (
    <div
      className={styles.scroller}
      role="region"
      aria-label="Transactions, scrollable"
      tabIndex={0}
    >
      <table className={styles.table} role="table">
        <caption className={styles.srOnly}>
          Booking transactions, {rows.length} {rows.length === 1 ? 'row' : 'rows'}
        </caption>
        <thead className={styles.thead} role="rowgroup">
          <tr role="row" className={styles.headRow}>
            {COLUMNS.map((name) => (
              <th key={name} scope="col" role="columnheader" className={styles[`col${name}`]}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row) => (
            <tr key={row.id} role="row" className={styles.row}>
              <td role="cell" className={`${styles.cell} ${styles.booking}`}>{row.id}</td>
              <td role="cell" className={`${styles.cell} ${styles.date}`}>{row.date}</td>
              <td role="cell" className={`${styles.cell} ${styles.destination}`}>{row.destination}</td>
              <td role="cell" className={`${styles.cell} ${styles.amount}`}>{formatCurrency(row.amount)}</td>
              <td role="cell" className={`${styles.cell} ${styles.status}`}>
                <StatusBadge status={row.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default React.memo(TransactionTable);
