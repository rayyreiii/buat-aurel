import { useMemo, type CSSProperties } from 'react';
import { seeded } from '../lib/geometry';
import { useReducedMotion } from '../lib/hooks';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const KINDS = ['s-petal', 's-petal', 's-petal-sage', 's-petal-blush'];

/** Gently falling lily petals across the whole viewport. */
export function FloatingPetals({ count = 12, seed = 7, className = '' }: { count?: number; seed?: number; className?: string }) {
  const reduced = useReducedMotion();
  const petals = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, (_, i) => ({
      left: `${(r() * 100).toFixed(1)}%`,
      delay: `${(i * 1.25 + r() * 1.5).toFixed(2)}s`,
      dur: `${(12 + r() * 8).toFixed(2)}s`,
      drift: `${Math.round(r() * 120 - 60)}px`,
      size: `${Math.round(11 + r() * 11)}px`,
      sway: `${(3 + r() * 2.5).toFixed(2)}s`,
      spin: `${(4 + r() * 5).toFixed(2)}s`,
      opacity: (0.65 + r() * 0.35).toFixed(2),
      kind: KINDS[Math.floor(r() * KINDS.length)],
    }));
  }, [count, seed]);

  if (reduced) return null;

  return (
    <div className={`petal-field ${className}`} aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal-fall"
          style={
            {
              '--left': p.left,
              '--delay': p.delay,
              '--dur': p.dur,
              '--drift': p.drift,
              '--size': p.size,
              '--sway': p.sway,
              '--spin': p.spin,
              '--o': p.opacity,
            } as Vars
          }
        >
          <span className="petal-sway">
            <svg className="petal-spin" viewBox="0 0 20 30">
              <use href={`#${p.kind}`} />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}

/** One-shot puff of petals rising out of a point (e.g. the envelope). */
export function PetalBurst({ count = 12, seed = 3, className = '' }: { count?: number; seed?: number; className?: string }) {
  const reduced = useReducedMotion();
  const petals = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, (_, i) => {
      const spread = (i / (count - 1) - 0.5) * 2; // -1..1
      return {
        bx: `${Math.round(spread * (90 + r() * 70))}px`,
        by: `${Math.round(-(110 + r() * 120))}px`,
        rot: `${Math.round(r() * 540 - 270)}deg`,
        delay: `${(r() * 0.35).toFixed(2)}s`,
        dur: `${(1.8 + r() * 1.1).toFixed(2)}s`,
        size: `${Math.round(10 + r() * 10)}px`,
        kind: KINDS[Math.floor(r() * KINDS.length)],
      };
    });
  }, [count, seed]);

  if (reduced) return null;

  return (
    <div className={`petal-burst ${className}`} aria-hidden="true">
      {petals.map((p, i) => (
        <svg
          key={i}
          className="petal-burst-item"
          viewBox="0 0 20 30"
          style={
            {
              '--bx': p.bx,
              '--by': p.by,
              '--rot': p.rot,
              '--delay': p.delay,
              '--dur': p.dur,
              '--size': p.size,
            } as Vars
          }
        >
          <use href={`#${p.kind}`} />
        </svg>
      ))}
    </div>
  );
}

/** Tiny twinkling gold stars scattered inside the parent element. */
export function Twinkles({ count = 8, seed = 11, className = '' }: { count?: number; seed?: number; className?: string }) {
  const stars = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, () => ({
      x: `${(4 + r() * 92).toFixed(1)}%`,
      y: `${(4 + r() * 92).toFixed(1)}%`,
      size: `${Math.round(6 + r() * 8)}px`,
      delay: `${(r() * 5).toFixed(2)}s`,
      dur: `${(3.2 + r() * 3).toFixed(2)}s`,
    }));
  }, [count, seed]);

  return (
    <div className={`twinkles ${className}`} aria-hidden="true">
      {stars.map((s, i) => (
        <svg
          key={i}
          className="twinkle"
          viewBox="0 0 20 20"
          style={{ '--x': s.x, '--y': s.y, '--size': s.size, '--delay': s.delay, '--dur': s.dur } as Vars}
        >
          <use href="#s-star" />
        </svg>
      ))}
    </div>
  );
}

/** Little hearts that float upwards once (used after the hug / surprise). */
export function FloatingHearts({ count = 4, seed = 5, className = '' }: { count?: number; seed?: number; className?: string }) {
  const hearts = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, (_, i) => ({
      x: `${Math.round((i / Math.max(1, count - 1) - 0.5) * 120 + (r() * 20 - 10))}px`,
      delay: `${(0.15 + i * 0.28 + r() * 0.2).toFixed(2)}s`,
      size: `${Math.round(10 + r() * 8)}px`,
      rise: `${Math.round(-(70 + r() * 50))}px`,
    }));
  }, [count, seed]);

  return (
    <div className={`float-hearts ${className}`} aria-hidden="true">
      {hearts.map((h, i) => (
        <svg
          key={i}
          className="float-heart"
          viewBox="0 0 24 22"
          style={{ '--x': h.x, '--delay': h.delay, '--size': h.size, '--rise': h.rise } as Vars}
        >
          <use href="#s-heart" />
        </svg>
      ))}
    </div>
  );
}
