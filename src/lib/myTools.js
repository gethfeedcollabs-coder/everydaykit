// "Your tools" (starred) and "Recently used", remembered in this browser only.
import { useEffect, useState } from 'react';
import { loadValue, saveValue } from './storage.js';

const EVENT = 'everydaykit:mytools';
const MAX_RECENT = 6;

function read() {
  return { favorites: loadValue('favorites', []), recent: loadValue('recent', []) };
}

function write(key, list) {
  saveValue(key, list);
  window.dispatchEvent(new Event(EVENT));
}

export function toggleFavorite(slug) {
  const list = loadValue('favorites', []);
  write('favorites', list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list]);
}

export function markUsed(slug) {
  const list = loadValue('recent', []).filter((s) => s !== slug);
  write('recent', [slug, ...list].slice(0, MAX_RECENT));
}

export function clearRecent() {
  write('recent', []);
}

/** Starts empty (so pre-built pages match), then loads from the browser and stays in sync. */
export function useMyTools() {
  const [state, setState] = useState({ favorites: [], recent: [], loaded: false });
  useEffect(() => {
    const update = () => setState({ ...read(), loaded: true });
    update();
    window.addEventListener(EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(EVENT, update);
      window.removeEventListener('storage', update);
    };
  }, []);
  return state;
}
