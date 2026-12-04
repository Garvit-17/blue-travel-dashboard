import React from 'react';
import { useRenderProbe } from '../../utils/renderProbe.js';
import styles from './SummaryCard.module.css';

function SummaryCard({ label, value }) {
  useRenderProbe(`SummaryCard:${label}`);
  return (
    <div className={styles.card}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
    </div>
  );
}

export default React.memo(SummaryCard);
