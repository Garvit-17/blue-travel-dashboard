import { useCallback, useEffect, useState } from 'react';
import { assertTransactionList } from '../utils/transactions.js';

const ENDPOINT = `${import.meta.env.BASE_URL}api/transactions.json`;
const LOADING = { status: 'loading', data: [], error: null };

/** Loads the static mock endpoint; exposes status, data, error and retry. */
export function useTransactions() {
  const [state, setState] = useState(LOADING);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState(LOADING);

    fetch(ENDPOINT, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed (HTTP ${response.status}).`);
        return response.json();
      })
      .then((payload) =>
        setState({ status: 'success', data: assertTransactionList(payload), error: null }),
      )
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ status: 'error', data: [], error: error.message });
      });

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
