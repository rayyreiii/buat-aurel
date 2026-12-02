import { useState } from 'react';
import Envelope, { type EnvelopeStep } from '../components/Envelope';
import { PetalBurst } from '../components/Petals';
import { opening, siteTitle } from '../config/letter';
import { useLater, useReducedMotion } from '../lib/hooks';
import './opening.css';

export default function OpeningScene({ onOpened, onStart }: { onOpened: () => void; onStart?: () => void }) {
  const reduced = useReducedMotion();
  const later = useLater();
  const [step, setStep] = useState<EnvelopeStep>(0);

  const open = () => {
    if (step !== 0) return;
    onStart?.(); // runs inside the tap, so the browser lets the music start
    if (reduced) {
      setStep(4);
      later(onOpened, 200);
      return;
    }
    setStep(1);
    later(() => setStep(2), 800);
    later(() => setStep(3), 1600);
    later(() => setStep(4), 2850);
    later(onOpened, 3250);
  };

  return (
    <section className={`opening ${step > 0 ? 'is-opening' : ''}`} aria-label={siteTitle}>
      <header className="opening-head">
        <p className="eyebrow">{siteTitle}</p>
        <h1 className="opening-teaser">{opening.teaser}</h1>
      </header>

      <div className="opening-stage">
        <Envelope step={step} onClick={open} />
        {step >= 3 && <PetalBurst count={14} seed={9} />}
      </div>

      <div className="opening-actions">
        <button type="button" className="btn btn-primary btn-open" onClick={open} disabled={step !== 0}>
          <span>{opening.openButton}</span>
          <svg viewBox="0 0 24 22" className="btn-heart" aria-hidden="true" focusable="false">
            <use href="#s-heart" />
          </svg>
        </button>
      </div>
    </section>
  );
}
