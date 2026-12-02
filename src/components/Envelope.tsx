import { memo } from 'react';
import Lily from './Lily';

export type EnvelopeStep = 0 | 1 | 2 | 3 | 4;
// 0 idle · 1 untie (lily lifts, seal pops) · 2 flap opens · 3 letter rises · 4 fade into letter

function sealPath(): string {
  const bumps = 15;
  const pts: string[] = [];
  for (let i = 0; i <= bumps * 2; i++) {
    const a = (i / (bumps * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? 26.5 : 24.6;
    pts.push(`${(30 + Math.cos(a) * r).toFixed(2)} ${(30 + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
}
const SEAL = sealPath();

const FLAP = 'M7 0H293Q300 0 298 6L168 104Q150 117 132 104L2 6Q0 0 7 0Z';

function Envelope({ step, onClick }: { step: EnvelopeStep; onClick?: () => void }) {
  const cls = [
    'envelope',
    step >= 1 ? 'is-untied' : '',
    step >= 2 ? 'is-open' : '',
    step >= 3 ? 'is-risen' : '',
    step >= 4 ? 'is-leaving' : '',
  ].join(' ');

  return (
    <div className={cls} onClick={onClick} aria-hidden="true">
      <svg className="svg-defs" focusable="false">
        <defs>
          <pattern id="env-liner" width="18" height="18" patternUnits="userSpaceOnUse">
            <rect width="18" height="18" fill="#EFD3CD" />
            <circle cx="4" cy="4" r="1" fill="#C6A769" opacity="0.55" />
            <path d="M13 11.5c0-1 .8-1.6 1.5-1.6.5 0 .9.3 1.1.7.2-.4.6-.7 1.1-.7.7 0 1.5.6 1.5 1.6 0 1.5-2.6 3-2.6 3s-2.6-1.5-2.6-3z" transform="translate(-4.6 0)" fill="#FBEDEA" opacity="0.9" />
          </pattern>
          <linearGradient id="env-paper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FCF7EC" />
            <stop offset="1" stopColor="#F2E6D0" />
          </linearGradient>
          <linearGradient id="env-paper-bottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFBF3" />
            <stop offset="1" stopColor="#F6EBD8" />
          </linearGradient>
          <linearGradient id="env-flap-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F4E9D5" />
            <stop offset="1" stopColor="#FCF6EC" />
          </linearGradient>
          <radialGradient id="env-wax" cx="0.4" cy="0.35" r="0.75">
            <stop offset="0" stopColor="#E3B2AF" />
            <stop offset="0.6" stopColor="#C98C8A" />
            <stop offset="1" stopColor="#AE7372" />
          </radialGradient>
          <linearGradient id="env-ribbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E9C1BC" />
            <stop offset="0.5" stopColor="#D9A7A5" />
            <stop offset="1" stopColor="#C99190" />
          </linearGradient>
        </defs>
      </svg>

      <div className="env-shadow" />

      <div className="env-back">
        <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-fill">
          <rect width="300" height="200" rx="9" fill="#E8D9BF" />
          <path d="M8 8H292L150 120Z" fill="url(#env-liner)" opacity="0.9" />
        </svg>
      </div>

      <div className="env-letter">
        <div className="env-letter-inner">
          <span className="env-letter-line" style={{ width: '46%' }} />
          <span className="env-letter-line" />
          <span className="env-letter-line" />
          <span className="env-letter-line" style={{ width: '82%' }} />
          <span className="env-letter-line" style={{ width: '64%' }} />
          <svg className="env-letter-heart" viewBox="0 0 24 22">
            <use href="#s-heart" />
          </svg>
        </div>
      </div>

      <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-front">
        <path d="M0 6L150 110L300 6V191Q300 200 291 200H9Q0 200 0 191Z" fill="url(#env-paper)" />
        <path d="M2 200L150 100L298 200Z" fill="url(#env-paper-bottom)" />
        <path d="M3 198L148 100M297 198L152 100" stroke="#9C7F57" strokeOpacity="0.16" strokeWidth="1" fill="none" />
        <path d="M1 7L150 110L299 7" stroke="#9C7F57" strokeOpacity="0.14" strokeWidth="1" fill="none" />
      </svg>

      <div className="env-flap">
        <svg viewBox="0 0 300 116" className="env-flap-face env-flap-front">
          <path d={FLAP} fill="url(#env-flap-grad)" stroke="#9C7F57" strokeOpacity="0.18" />
        </svg>
        <svg viewBox="0 0 300 116" className="env-flap-face env-flap-back">
          <g transform="translate(0 116) scale(1 -1)">
            <path d={FLAP} fill="#EADCC3" />
            <path d="M10 0H290L166 96Q150 107 134 96Z" fill="url(#env-liner)" />
          </g>
        </svg>
      </div>

      <div className="env-seal">
        <svg viewBox="0 0 60 60">
          <path d={SEAL} fill="url(#env-wax)" />
          <circle cx="30" cy="30" r="18.5" fill="none" stroke="#F2CBC7" strokeOpacity="0.55" strokeWidth="1.2" />
          <path
            d="M30 39.5s-9-5.6-9-11.6c0-3 2.3-5 4.9-5 1.8 0 3.3 1 4.1 2.5.8-1.5 2.3-2.5 4.1-2.5 2.6 0 4.9 2 4.9 5 0 6-9 11.6-9 11.6z"
            fill="#B97B7A"
            stroke="#F4D5D1"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="env-lily">
        <Lily progress={1} extraBud className="env-lily-svg" />
      </div>

      <div className="env-bow">
        <svg viewBox="0 0 80 60">
          <path d="M37 30C30 38 24 50 19 57L26 56L29 60C32 50 36 40 40 32Z" fill="url(#env-ribbon)" />
          <path d="M43 30C50 38 55 49 59 57L52 56L49 60C47 50 44 40 40 32Z" fill="url(#env-ribbon)" />
          <path d="M40 29C33 17 18 10 12 16C6 22 14 34 38 32Z" fill="url(#env-ribbon)" stroke="#B97E7D" strokeOpacity="0.4" strokeWidth="0.8" />
          <path d="M40 29C47 17 62 10 68 16C74 22 66 34 42 32Z" fill="url(#env-ribbon)" stroke="#B97E7D" strokeOpacity="0.4" strokeWidth="0.8" />
          <path d="M18 18C23 16 31 21 36 28" fill="none" stroke="#F7E1DD" strokeWidth="1.2" opacity="0.7" strokeLinecap="round" />
          <ellipse cx="40" cy="30.5" rx="5" ry="4.4" fill="#CF9896" stroke="#B97E7D" strokeOpacity="0.5" />
          <path d="M37.6 29c1-1.2 3.6-1.4 4.8 0" stroke="#F7E1DD" strokeWidth="0.9" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

export default memo(Envelope);
