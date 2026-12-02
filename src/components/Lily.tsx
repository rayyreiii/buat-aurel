import { memo, useId, type CSSProperties } from 'react';
import {
  clamp01,
  easeInOut,
  easeOut,
  leafPath,
  lerp,
  n,
  petalPath,
  smoothstep,
  veinPath,
} from '../lib/geometry';

/**
 * A white lily (side view) drawn entirely in SVG.
 * `progress` goes from 0 (closed green-white bud) to 1 (fully open),
 * so the bloom can be animated smoothly frame by frame.
 */

interface PetalDef {
  angle: number;
  len: number;
  width: number;
  bend: number;
  delay: number;
  mirror: boolean;
}

const BACK: PetalDef[] = [
  { angle: 2, len: 86, width: 17, bend: 0.05, delay: 0.03, mirror: false },
  { angle: -31, len: 80, width: 19, bend: 0.18, delay: 0, mirror: true },
  { angle: 31, len: 80, width: 19, bend: 0.18, delay: 0.06, mirror: false },
];

const FRONT: PetalDef[] = [
  { angle: -66, len: 80, width: 20, bend: 0.31, delay: 0.13, mirror: true },
  { angle: 66, len: 80, width: 20, bend: 0.31, delay: 0.18, mirror: false },
  { angle: 4, len: 58, width: 23, bend: 0.03, delay: 0.09, mirror: false },
];

const STAMENS = [
  { a: -25, l: 64 },
  { a: -15, l: 71 },
  { a: -5, l: 75 },
  { a: 6, l: 74 },
  { a: 16, l: 69 },
  { a: 26, l: 62 },
];

const BUD =
  'M0 4C9 -4 14 -30 11.5 -56C9.5 -72 4 -84 0 -94C-4 -84 -9.5 -72 -11.5 -56C-14 -30 -9 -4 0 4Z';
const CALYX = 'M-6.5 -1C-6.8 7 -3.5 13 0 15C3.5 13 6.8 7 6.5 -1C3 1.6 -3 1.6 -6.5 -1Z';
const SIDE_BUD = 'M0 2C5 -2 7 -14 5.6 -24C4.6 -31 2 -36 0 -39C-2 -36 -4.6 -31 -5.6 -24C-7 -14 -5 -2 0 2Z';

const LEAVES = [
  { x: 99.4, y: 214, angle: -56, len: 76, width: 10.5 },
  { x: 99.6, y: 252, angle: 48, len: 84, width: 11.5 },
  { x: 100.4, y: 184, angle: 26, len: 50, width: 7 },
];

interface LilyProps {
  /** 0 = closed bud, 1 = fully open */
  progress?: number;
  showStem?: boolean;
  extraBud?: boolean;
  className?: string;
  style?: CSSProperties;
}

function Lily({ progress = 1, showStem = true, extraBud = false, className, style }: LilyProps) {
  const uid = 'lily' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp01(progress);

  const tilt = lerp(-10, -3, easeInOut(p));
  const headScale = lerp(0.8, 1.08, easeOut(p));
  const budOpacity = 1 - smoothstep(0.04, 0.34, p);
  const petalOpacity = clamp01(p * 9);
  const stamenT = easeOut(clamp01((p - 0.42) / 0.55));

  const renderPetal = (d: PetalDef, key: string, front: boolean) => {
    const t = easeInOut(clamp01((p - d.delay) / 0.74));
    const angle = lerp(d.angle * 0.06, d.angle, t);
    const L = lerp(d.len * 0.84, d.len, t);
    const W = lerp(d.width * 0.42, d.width, easeOut(t));
    const bend = lerp(-0.03, d.bend, Math.pow(t, 1.7));
    return (
      <g key={key} transform={`rotate(${n(angle)})${d.mirror ? ' scale(-1 1)' : ''}`}>
        <path
          d={petalPath(L, W, bend)}
          fill={`url(#${uid}-${front ? 'pf' : 'pb'})`}
          stroke={front ? '#D6CBB5' : '#CDC1A9'}
          strokeWidth={0.8}
          strokeLinejoin="round"
        />
        {front && (
          <path
            d={petalPath(L * 0.74, W * 0.4, bend * 0.9)}
            transform={`translate(${n(W * 0.16)} ${n(-L * 0.1)})`}
            fill="#ffffff"
            opacity={0.55}
          />
        )}
        <path
          d={veinPath(L, W, bend)}
          fill="none"
          stroke="#A9B78A"
          strokeWidth={0.7}
          strokeLinecap="round"
          opacity={front ? 0.42 : 0.3}
        />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 200 320"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-pf`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#CFD9AE" />
          <stop offset="0.2" stopColor="#E9EDD3" />
          <stop offset="0.42" stopColor="#FBFAF1" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${uid}-pb`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#C3CEA0" />
          <stop offset="0.25" stopColor="#E1E3CB" />
          <stop offset="0.55" stopColor="#F1EDE0" />
          <stop offset="1" stopColor="#F8F4EA" />
        </linearGradient>
        <linearGradient id={`${uid}-bud`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#A6B98A" />
          <stop offset="0.3" stopColor="#D9E0C2" />
          <stop offset="0.7" stopColor="#F6F4EA" />
          <stop offset="1" stopColor="#E3E9CF" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7C976F" />
          <stop offset="1" stopColor="#B2C59E" />
        </linearGradient>
        <linearGradient id={`${uid}-cal`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7F9A70" />
          <stop offset="1" stopColor="#B4C69E" />
        </linearGradient>
        <filter id={`${uid}-sh`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="2.2" stdDeviation="2.4" floodColor="#7A6248" floodOpacity="0.2" />
        </filter>
      </defs>

      {showStem && (
        <g>
          {extraBud && (
            <g>
              <path
                d="M100.3 176C110 166 120 152 127 138"
                fill="none"
                stroke="#86A074"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <g transform="translate(127.5 138) rotate(26)">
                <path d={SIDE_BUD} fill={`url(#${uid}-bud)`} stroke="#BFC8A3" strokeWidth="0.7" />
                <path d="M0 -2C1.6 -14 1.6 -26 0 -36" fill="none" stroke="#9FB083" strokeWidth="0.6" opacity="0.5" />
                <path d="M-4 0C-4 4 -2 6 0 7C2 6 4 4 4 0C2 1 -2 1 -4 0Z" fill={`url(#${uid}-cal)`} />
              </g>
            </g>
          )}
          <path
            d="M100 128C102 175 95 225 99 318"
            fill="none"
            stroke="#86A074"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M99.2 132C100.8 178 94.6 226 98.2 316"
            fill="none"
            stroke="#B5C7A1"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.7"
          />
          {LEAVES.map((leaf, i) => (
            <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
              <path d={leafPath(leaf.len, leaf.width)} fill={`url(#${uid}-leaf)`} />
              <path
                d={`M0 -2Q${n(leaf.width * 0.3)} ${n(-leaf.len * 0.5)} ${n(leaf.width * 0.12)} ${n(-leaf.len * 0.94)}`}
                fill="none"
                stroke="#D2DEC2"
                strokeWidth="0.8"
                opacity="0.75"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      )}

      <g transform={`translate(100 120) rotate(${n(tilt)}) scale(${n(headScale)})`}>
        <g filter={`url(#${uid}-sh)`}>
          {p > 0 && <g opacity={n(petalOpacity)}>{BACK.map((d, i) => renderPetal(d, `b${i}`, false))}</g>}

          {stamenT > 0 && (
            <g opacity={n(stamenT)}>
              {STAMENS.map((s, i) => {
                const len = s.l * lerp(0.35, 1, stamenT);
                const rad = (s.a * Math.PI) / 180;
                const ex = Math.sin(rad) * len;
                const ey = -Math.cos(rad) * len;
                return (
                  <g key={i}>
                    <path
                      d={`M0 -4Q${n(ex * 0.25)} ${n(ey * 0.55)} ${n(ex)} ${n(ey)}`}
                      fill="none"
                      stroke="#C2CFA4"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                    />
                    <g transform={`translate(${n(ex)} ${n(ey)}) rotate(${s.a + 78})`}>
                      <ellipse rx={n(4.6 * stamenT)} ry="1.9" fill="#B88A4C" />
                      <ellipse rx={n(2.2 * stamenT)} ry="0.7" cy="-0.5" fill="#DDBB7E" />
                    </g>
                  </g>
                );
              })}
              <path
                d={`M0 -4Q2.5 -40 3 ${n(-82 * lerp(0.35, 1, stamenT))}`}
                fill="none"
                stroke="#B7C58E"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <g transform={`translate(3 ${n(-82 * lerp(0.35, 1, stamenT))})`}>
                <circle r="2.1" cx="-1.6" fill="#AFC086" />
                <circle r="2.1" cx="1.6" fill="#AFC086" />
                <circle r="2.1" cy="-1.6" fill="#BCCB93" />
              </g>
            </g>
          )}

          {p > 0 && <g opacity={n(petalOpacity)}>{FRONT.map((d, i) => renderPetal(d, `f${i}`, true))}</g>}

          {budOpacity > 0.001 && (
            <g opacity={n(budOpacity)} transform={`scale(${n(1 + p * 0.25)} ${n(1 + p * 0.1)})`}>
              <path d={BUD} fill={`url(#${uid}-bud)`} stroke="#BEC7A1" strokeWidth="0.8" />
              <path d="M0 -2C3 -30 4 -60 0 -90" fill="none" stroke="#8FA275" strokeWidth="0.7" opacity="0.35" />
              <path d="M-4 -6C-8 -34 -6 -64 -1 -88" fill="none" stroke="#8FA275" strokeWidth="0.6" opacity="0.28" />
              <path d="M5 -8C9 -36 6 -62 1 -86" fill="none" stroke="#8FA275" strokeWidth="0.6" opacity="0.28" />
              <path d="M-3 -20C-5 -40 -4 -60 -1 -76" fill="none" stroke="#ffffff" strokeWidth="2.2" opacity="0.45" strokeLinecap="round" />
            </g>
          )}

          <path d={CALYX} fill={`url(#${uid}-cal)`} />
        </g>
      </g>
    </svg>
  );
}

export default memo(Lily);
