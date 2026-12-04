import { useEffect, useState } from 'react';

const read = () => (window.location.hash === '#transactions' ? 'transactions' : 'overview');

/** Tracks which anchor (#overview / #transactions) is current. */
export function useActiveSection() {
  const [section, setSection] = useState(read);
  useEffect(() => {
    const onChange = () => setSection(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return section;
}
