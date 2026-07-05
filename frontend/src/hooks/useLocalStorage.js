import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  const isSSR = typeof window === "undefined";

  const [state, setState] = useState(() => {
    if (isSSR) return typeof initialValue === "function" ? initialValue() : initialValue;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return typeof initialValue === "function" ? initialValue() : initialValue;
      }
      return JSON.parse(raw);
    } catch {
      return typeof initialValue === "function" ? initialValue() : initialValue;
    }
  });

  useEffect(() => {
    if (isSSR) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage errors (quota, private mode, etc.)
    }
  }, [key, state]);

  return [state, setState];
}
