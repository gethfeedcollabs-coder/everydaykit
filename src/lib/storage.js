import { useEffect, useState } from 'react';

// Save small settings in the browser (localStorage). Never sent to a server.
const PREFIX = 'everydaykit:';

export function loadValue(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveValue(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked (private mode). The tool still works, it just won't remember.
  }
}

// Like useState, but the value is remembered between visits.
// Only use inside tool components (they render in the browser only).
export function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => loadValue(key, fallback));
  useEffect(() => saveValue(key, value), [key, value]);
  return [value, setValue];
}
