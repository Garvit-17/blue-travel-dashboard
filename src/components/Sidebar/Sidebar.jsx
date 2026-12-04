import React from 'react';
import { useRenderProbe } from '../../utils/renderProbe.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import styles from './Sidebar.module.css';

const LINKS = [
  { id: 'overview', label: 'Overview' },
  { id: 'transactions', label: 'Transactions' },
];

function Sidebar() {
  useRenderProbe('Sidebar');
  const active = useActiveSection();

  return (
    <aside className={styles.sidebar}>
      <a className={styles.brand} href="#overview">
        <img className={styles.logo} src={`${import.meta.env.BASE_URL}logo.svg`} alt="" width="28" height="28" />
        BLUE TRAVEL
      </a>
      <nav aria-label="Primary">
        <ul className={styles.list}>
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                className={styles.link}
                href={`#${id}`}
                aria-current={active === id ? 'page' : undefined}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default React.memo(Sidebar);
