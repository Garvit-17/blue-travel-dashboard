import React from 'react';
import styles from './StateMessage.module.css';

/** Loading / error / empty feedback block. `kind` picks the ARIA live role. */
function StateMessage({ kind, title, children, actionLabel, onAction }) {
  const role = kind === 'error' ? 'alert' : 'status';
  return (
    <div className={`${styles.box} ${kind === 'error' ? styles.error : ''}`} role={role}>
      <p className={styles.title}>{title}</p>
      {children && <p className={styles.text}>{children}</p>}
      {actionLabel && (
        <button type="button" className={styles.action} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default React.memo(StateMessage);
