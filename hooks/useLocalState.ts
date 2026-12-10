import { useState, useEffect } from "react";

/**
 * useState that is persisted to localStorage. Returns `hydrated` so callers can
 * avoid flashing default content before the stored value has been read.
 */
export function useLocalState<T>(key: string, defaultValue: T) {
  const [state, setState] = useState<T>(defaultValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored !== null) setState(JSON.parse(stored));
    } catch {}
    setHydrated(true);
  }, [key]);

  useEffect(() => {
    // Don't overwrite the stored value with the default before reading it.
    if (!hydrated) return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state, hydrated]);

  return [state, setState, hydrated] as const;
}
