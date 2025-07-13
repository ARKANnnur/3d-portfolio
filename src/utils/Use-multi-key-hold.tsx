import { useLayoutEffect, useRef } from "react";

export default function useMultiKeyHold() {
  const heldKeys = useRef(new Set<string>());
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  function dispatchKeyEvent(type: 'keydown' | 'keyup', key: string) {
    const event = new KeyboardEvent(type, { key, bubbles: true });
    window.dispatchEvent(event);
  }

  function startKey(key: string) {
    heldKeys.current.add(key);
    dispatchKeyEvent('keydown', key);

    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        heldKeys.current.forEach((k) => {
          dispatchKeyEvent('keydown', k);
        });
      }, 50);
    }
  }

  function stopKey(key: string) {
    heldKeys.current.delete(key);
    dispatchKeyEvent('keyup', key);

    if (heldKeys.current.size === 0 && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  useLayoutEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return { startKey, stopKey };
}