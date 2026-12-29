import { useEffect, useState } from 'react';

/** Read/write a JSON value in localStorage. Falls back safely if storage is unavailable. */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch (error) {
      console.warn(`Could not read localStorage key "${key}"`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Could not save localStorage key "${key}"`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
