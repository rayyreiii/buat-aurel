/** Small math + SVG-path helpers shared by the lily illustrations. */

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Round for compact path strings. */
export const n = (v: number) => Math.round(v * 100) / 100;

/**
 * A lily tepal pointing "up" (towards -y) from its base at (0,0).
 * `bend` leans and curls the tip sideways (towards +x) — mirror the
 * group with scale(-1 1) to curl the other way.
 */
export function petalPath(L: number, W: number, bend: number): string {
  const tx = bend * L;
  const tipY = -L * (1 - Math.max(0, bend) * 0.16);
  return (
    `M0 0` +
    `C${n(W * 0.55)} ${n(-L * 0.1)} ${n(W * 1.02 + tx * 0.15)} ${n(-L * 0.38)} ${n(W * 0.86 + tx * 0.45)} ${n(-L * 0.64)}` +
    `C${n(W * 0.7 + tx * 0.75)} ${n(-L * 0.84)} ${n(tx + W * 0.16)} ${n(tipY * 0.97)} ${n(tx)} ${n(tipY)}` +
    `C${n(tx - W * 0.22)} ${n(tipY * 0.93)} ${n(-W * 0.5 + tx * 0.55)} ${n(-L * 0.8)} ${n(-W * 0.74 + tx * 0.38)} ${n(-L * 0.6)}` +
    `C${n(-W * 0.98 + tx * 0.12)} ${n(-L * 0.36)} ${n(-W * 0.52)} ${n(-L * 0.1)} 0 0Z`
  );
}

/** Soft centre vein + two side veins for a petal made by `petalPath`. */
export function veinPath(L: number, W: number, bend: number): string {
  const tx = bend * L;
  return (
    `M0 -3Q${n(tx * 0.22)} ${n(-L * 0.45)} ${n(tx * 0.82)} ${n(-L * 0.86)}` +
    `M0 -4Q${n(W * 0.42)} ${n(-L * 0.32)} ${n(W * 0.38 + tx * 0.42)} ${n(-L * 0.66)}` +
    `M0 -4Q${n(-W * 0.42)} ${n(-L * 0.32)} ${n(-W * 0.4 + tx * 0.3)} ${n(-L * 0.62)}`
  );
}

/** A long lance-shaped leaf pointing up from (0,0). */
export function leafPath(L: number, W: number): string {
  return (
    `M0 0C${n(W * 0.95)} ${n(-L * 0.22)} ${n(W * 1.05)} ${n(-L * 0.62)} ${n(W * 0.12)} ${n(-L)}` +
    `C${n(-W * 0.55)} ${n(-L * 0.66)} ${n(-W * 0.95)} ${n(-L * 0.26)} 0 0Z`
  );
}

/** A tiny seeded RNG so decorative layouts stay stable between renders. */
export function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}
