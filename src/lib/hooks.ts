import { useCallback, useEffect, useRef, useState } from 'react';

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

/** Live `prefers-reduced-motion` flag. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.(REDUCED_QUERY).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.(REDUCED_QUERY);
    if (!mq) return;
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

/** setTimeout that is automatically cleared when the component unmounts. */
export function useLater() {
  const ids = useRef<number[]>([]);
  useEffect(() => {
    const list = ids.current;
    return () => {
      list.forEach((id) => window.clearTimeout(id));
      list.length = 0;
    };
  }, []);
  return useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    ids.current.push(id);
    return id;
  }, []);
}

/**
 * Animates a number from 0 → 1 over `duration` ms once `active` turns true.
 * With `instant` (reduced motion) it jumps straight to 1.
 */
export function useTween(active: boolean, duration: number, instant: boolean, onDone?: () => void) {
  const [value, setValue] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (!active) return;
    if (instant || duration <= 0) {
      setValue(1);
      doneRef.current?.();
      return;
    }
    let raf = 0;
    let finished = false;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(t);
      if (t < 1) raf = requestAnimationFrame(tick);
      else if (!finished) {
        finished = true;
        doneRef.current?.();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, duration, instant]);

  return value;
}
