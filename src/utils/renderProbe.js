import { useEffect } from 'react';

/**
 * Dev-only render observation. After each commit of a component it bumps
 * window.__renderCounts[name]. The effect is a no-op in production builds.
 * Usage in the README under "Render verification".
 */
export function useRenderProbe(name) {
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const counts = (window.__renderCounts ||= {});
    counts[name] = (counts[name] || 0) + 1;
  });
}
