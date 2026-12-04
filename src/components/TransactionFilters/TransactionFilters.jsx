import React from 'react';
import { useRenderProbe } from '../../utils/renderProbe.js';
import { STATUS_OPTIONS, SORT_OPTIONS } from '../../utils/constants.js';
import styles from './TransactionFilters.module.css';

function TransactionFilters({ status, sortOrder, onStatusChange, onSortChange }) {
  useRenderProbe('TransactionFilters');
  return (
    <div className={styles.filters}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="status-filter">Status:</label>
        <select
          id="status-filter"
          className={styles.select}
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="date-sort">Date:</label>
        <select
          id="date-sort"
          className={styles.select}
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default React.memo(TransactionFilters);
