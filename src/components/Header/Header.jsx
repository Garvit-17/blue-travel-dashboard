import React from 'react';
import { useRenderProbe } from '../../utils/renderProbe.js';
import styles from './Header.module.css';

function Header({ period }) {
  useRenderProbe('Header');
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Booking overview</h1>
      <p className={styles.subtitle}>
        {period ? `${period} • Operations` : 'Operations'}
      </p>
    </header>
  );
}

export default React.memo(Header);
