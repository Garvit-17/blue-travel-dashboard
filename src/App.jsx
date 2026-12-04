import React from 'react';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import Header from './components/Header/Header.jsx';
import MainContent from './components/MainContent/MainContent.jsx';
import { useTransactions } from './hooks/useTransactions.js';
import { formatPeriod } from './utils/format.js';
import styles from './App.module.css';

export default function App() {
  const { status, data, error, retry } = useTransactions();
  const period = React.useMemo(() => formatPeriod(data), [data]);

  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.content}>
        <Header period={period} />
        <MainContent status={status} transactions={data} error={error} onRetry={retry} />
      </div>
    </div>
  );
}
