import { useEffect, useState } from 'react';
import LilyBuddy from '../components/LilyBuddy';
import { FloatingHearts } from '../components/Petals';
import { surprise } from '../config/letter';
import { useLater, useReducedMotion } from '../lib/hooks';
import './surprise.css';

/**
 * 0 peeking up · 1 nervous + first message · 2 little bow + second message · 3 continue
 */
export default function SurpriseScene({ onNext }: { onNext: () => void }) {
  const reduced = useReducedMotion();
  const later = useLater();
  const [step, setStep] = useState(reduced ? 3 : 0);

  useEffect(() => {
    if (reduced) {
      setStep(3);
      return;
    }
    later(() => setStep(1), 2100);
    later(() => setStep(2), 6200);
    later(() => setStep(3), 7900);
  }, [reduced, later]);

  const mood = step >= 2 ? 'hopeful' : 'nervous';
  const arms = step >= 2 ? 'wave' : 'fidget';

  return (
    <section className={`surprise-scene step-${step}`} aria-label={surprise.first}>
      <div className="surprise-bubbles" aria-live="polite">
        <p className={`bubble bubble--one ${step >= 1 ? 'is-shown' : ''}`}>{surprise.first}</p>
        <p className={`bubble bubble--two ${step >= 2 ? 'is-shown' : ''}`}>{surprise.second}</p>
      </div>

      <div className="surprise-garden" aria-hidden="true">
        <div className="surprise-buddy">
          <div className="surprise-bow">
            <LilyBuddy mood={mood} arms={arms} className="surprise-buddy-svg" />
          </div>
          {step >= 2 && <FloatingHearts count={3} seed={12} className="surprise-hearts" />}
        </div>
        <svg className="surprise-grass" viewBox="0 0 320 60" preserveAspectRatio="none">
          <path
            d="M0 60V34C30 22 60 30 92 26C130 20 160 30 196 24C236 18 270 28 320 22V60Z"
            fill="#E7E4CC"
          />
          <path
            d="M0 60V42C40 32 80 40 120 36C170 30 210 40 250 34C280 30 300 34 320 32V60Z"
            fill="#D6DCC0"
          />
          <g stroke="#9DB08A" strokeWidth="1.6" strokeLinecap="round" fill="none">
            <path d="M40 40Q42 30 38 22" />
            <path d="M46 40Q47 32 52 26" />
            <path d="M262 36Q262 26 258 20" />
            <path d="M268 36Q270 28 276 24" />
            <path d="M160 38Q159 30 162 25" />
          </g>
        </svg>
      </div>

      <div className="surprise-actions">
        <button
          type="button"
          className={`btn btn-primary ${step >= 3 ? '' : 'is-hidden'}`}
          onClick={onNext}
          disabled={step < 3}
          tabIndex={step >= 3 ? 0 : -1}
        >
          {surprise.continueButton}
        </button>
      </div>
    </section>
  );
}
