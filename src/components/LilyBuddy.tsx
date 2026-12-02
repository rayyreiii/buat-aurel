import { memo, useId } from 'react';
import { leafPath, petalPath } from '../lib/geometry';

export type BuddyMood = 'nervous' | 'hopeful' | 'happy';
export type BuddyArms = 'rest' | 'fidget' | 'wave' | 'hug';

/**
 * A small front-facing lily with a soft little face.
 * Leaves double as arms; mood + arm pose are driven by CSS classes.
 */

const BACK_ROT = [0, 120, 240];
const FRONT_ROT = [60, 180, 300];

const BACK_PETAL = petalPath(36, 14.5, 0.05);
const FRONT_PETAL = petalPath(39, 15.5, 0.08);
const FRONT_SHINE = petalPath(27, 6.5, 0.07);
const LEAF = leafPath(30, 7.2);

interface Props {
  mood: BuddyMood;
  arms?: BuddyArms;
  className?: string;
}

function LilyBuddy({ mood, arms = 'rest', className = '' }: Props) {
  const uid = 'bud' + useId().replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg
      viewBox="0 0 120 170"
      className={`buddy mood-${mood} arms-${arms} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-pf`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#D8E0BC" />
          <stop offset="0.35" stopColor="#FBFAF2" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${uid}-pb`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#CBD4AE" />
          <stop offset="0.4" stopColor="#EEEBDD" />
          <stop offset="1" stopColor="#F6F2E8" />
        </linearGradient>
        <radialGradient id={`${uid}-face`} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#FFFEF7" />
          <stop offset="0.75" stopColor="#F6F4E4" />
          <stop offset="1" stopColor="#E6EACC" />
        </radialGradient>
        <linearGradient id={`${uid}-leaf`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#7C976F" />
          <stop offset="1" stopColor="#B2C59E" />
        </linearGradient>
        <filter id={`${uid}-sh`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.8" floodColor="#7A6248" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* stem + leaf arms */}
      <path d="M60 76C61.5 102 57.5 132 60 170" fill="none" stroke="#86A074" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(59.4 110)">
        <g className="buddy-arm buddy-arm--l">
          <path d={LEAF} fill={`url(#${uid}-leaf)`} />
          <path d="M0 -2Q2 -15 0.8 -28" fill="none" stroke="#D2DEC2" strokeWidth="0.7" opacity="0.8" />
        </g>
      </g>
      <g transform="translate(60.4 104)">
        <g className="buddy-arm buddy-arm--r">
          <path d={LEAF} fill={`url(#${uid}-leaf)`} transform="scale(-1 1)" />
          <path d="M0 -2Q-2 -15 -0.8 -28" fill="none" stroke="#D2DEC2" strokeWidth="0.7" opacity="0.8" />
        </g>
      </g>

      {/* head */}
      <g transform="translate(60 58)">
        <g className="buddy-head">
          <g filter={`url(#${uid}-sh)`}>
            {BACK_ROT.map((r) => (
              <path
                key={`b${r}`}
                d={BACK_PETAL}
                transform={`rotate(${r})`}
                fill={`url(#${uid}-pb)`}
                stroke="#D0C5AE"
                strokeWidth="0.7"
              />
            ))}
            {FRONT_ROT.map((r) => (
              <g key={`f${r}`} transform={`rotate(${r})`}>
                <path d={FRONT_PETAL} fill={`url(#${uid}-pf)`} stroke="#D6CBB5" strokeWidth="0.7" />
                <path d={FRONT_SHINE} transform="translate(3 -6)" fill="#ffffff" opacity="0.6" />
              </g>
            ))}
          </g>

          {/* little stamen "hair" */}
          <g className="buddy-tuft">
            <path d="M-2 -12Q-6 -22 -9 -30" fill="none" stroke="#BCCB98" strokeWidth="1" strokeLinecap="round" />
            <path d="M0 -12Q0 -24 0.5 -33" fill="none" stroke="#BCCB98" strokeWidth="1" strokeLinecap="round" />
            <path d="M2 -12Q6 -22 9 -30" fill="none" stroke="#BCCB98" strokeWidth="1" strokeLinecap="round" />
            <ellipse cx="-9" cy="-30.5" rx="2.6" ry="1.4" transform="rotate(-50 -9 -30.5)" fill="#C29A5C" />
            <ellipse cx="0.5" cy="-33.5" rx="2.6" ry="1.4" fill="#C29A5C" />
            <ellipse cx="9" cy="-30.5" rx="2.6" ry="1.4" transform="rotate(50 9 -30.5)" fill="#C29A5C" />
          </g>

          <circle r="16.5" fill={`url(#${uid}-face)`} stroke="#D8D5BA" strokeWidth="0.7" />

          <g className="buddy-face">
            <ellipse className="buddy-blush" cx="-10.6" cy="5.4" rx="3.5" ry="2.1" fill="#E8A9A6" />
            <ellipse className="buddy-blush" cx="10.6" cy="5.4" rx="3.5" ry="2.1" fill="#E8A9A6" />

            {mood === 'nervous' && (
              <>
                <g className="buddy-eyes">
                  <g className="buddy-pupils">
                    <ellipse cx="-6.2" cy="-0.6" rx="2" ry="2.5" fill="#4B3F3B" />
                    <ellipse cx="6.2" cy="-0.6" rx="2" ry="2.5" fill="#4B3F3B" />
                    <circle cx="-5.5" cy="-1.6" r="0.75" fill="#fff" />
                    <circle cx="6.9" cy="-1.6" r="0.75" fill="#fff" />
                  </g>
                </g>
                <path d="M-8.8 -4.8L-4.4 -6.3M8.8 -4.8L4.4 -6.3" stroke="#4B3F3B" strokeWidth="0.9" strokeLinecap="round" />
                <path
                  d="M-3.6 7.4q0.9 -1.3 1.8 0t1.8 0t1.8 0t1.8 0"
                  fill="none"
                  stroke="#4B3F3B"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g transform="translate(18 -12)">
                  <g className="buddy-sweat">
                    <path d="M0 0c1.7 2.5 2.5 3.9 2.5 5.1a2.5 2.5 0 0 1 -5 0c0 -1.2 .8 -2.6 2.5 -5.1z" fill="#D5E5EA" stroke="#A9C3CC" strokeWidth="0.6" />
                  </g>
                </g>
              </>
            )}

            {mood === 'hopeful' && (
              <>
                <g className="buddy-eyes">
                  <ellipse cx="-6.2" cy="-0.6" rx="2.4" ry="2.9" fill="#4B3F3B" />
                  <ellipse cx="6.2" cy="-0.6" rx="2.4" ry="2.9" fill="#4B3F3B" />
                  <circle cx="-5.3" cy="-1.7" r="0.95" fill="#fff" />
                  <circle cx="7.1" cy="-1.7" r="0.95" fill="#fff" />
                  <circle cx="-6.9" cy="0.6" r="0.45" fill="#fff" />
                  <circle cx="5.5" cy="0.6" r="0.45" fill="#fff" />
                </g>
                <path d="M-3 6.2q3 3.2 6 0" fill="none" stroke="#4B3F3B" strokeWidth="1.05" strokeLinecap="round" />
              </>
            )}

            {mood === 'happy' && (
              <>
                <path
                  d="M-8.6 0.6q2.3 -3 4.6 0M4 0.6q2.3 -3 4.6 0"
                  fill="none"
                  stroke="#4B3F3B"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <path d="M-3.5 4.8q3.5 5.6 7 0z" fill="#C98583" stroke="#4B3F3B" strokeWidth="0.8" strokeLinejoin="round" />
              </>
            )}
          </g>
        </g>
      </g>
    </svg>
  );
}

export default memo(LilyBuddy);
