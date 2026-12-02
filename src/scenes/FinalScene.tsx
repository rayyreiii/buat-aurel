import { useRef, useState } from 'react';
import Lily from '../components/Lily';
import LilyBuddy from '../components/LilyBuddy';
import { FloatingHearts, FloatingPetals, Twinkles } from '../components/Petals';
import { finale } from '../config/letter';
import { useLater, useReducedMotion } from '../lib/hooks';
import './final.css';

type HugPhase = 'idle' | 'start' | 'approach' | 'hug';

export default function FinalScene({ onReread }: { onReread: () => void }) {
  const reduced = useReducedMotion();
  const later = useLater();
  const [phase, setPhase] = useState<HugPhase>('idle');
  const [round, setRound] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const hug = () => {
    setRound((r) => r + 1);
    if (reduced) {
      setPhase('hug');
      return;
    }
    setPhase('start');
    later(() => setPhase('approach'), 40);
    // once the stage has expanded, bring it (and the button below) into view
    later(() => stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 620);
    later(() => setPhase('hug'), 1750);
  };

  const hugging = phase === 'hug';

  return (
    <section className="final-scene" aria-label={finale.heading}>
      <FloatingPetals count={9} seed={57} className="petal-field--soft" />

      <div className="final-flower" aria-hidden="true">
        <div className="final-halo" />
        <Twinkles count={8} seed={77} className="final-twinkles" />
        <div className="final-sway">
          <Lily progress={1} extraBud className="final-lily" />
        </div>
      </div>

      <div className="final-copy">
        <h1 className="final-heading">{finale.heading}</h1>
        <p className="final-wish">{finale.wish}</p>
        <p className="final-love">{finale.love}</p>
      </div>

      <div
        ref={stageRef}
        className={`hug-stage is-${phase}`}
        aria-hidden="true"
      >
        <div className="hug-buddy hug-buddy--left">
          <div className="hug-hop">
            <LilyBuddy mood={hugging ? 'happy' : 'hopeful'} arms={hugging ? 'hug' : 'rest'} />
          </div>
        </div>
        <div className="hug-buddy hug-buddy--right">
          <div className="hug-hop">
            <div className="hug-flip">
              <LilyBuddy mood={hugging ? 'happy' : 'hopeful'} arms={hugging ? 'hug' : 'rest'} />
            </div>
          </div>
        </div>
        {hugging && (
          <div className="hug-heart" key={round}>
            <svg viewBox="0 0 24 22">
              <use href="#s-heart" />
            </svg>
            <FloatingHearts count={4} seed={round + 3} />
          </div>
        )}
      </div>

      <div className="final-actions">
        <button type="button" className="btn btn-primary btn-hug" onClick={hug} disabled={phase === 'start' || phase === 'approach'}>
          {finale.hugButton}
        </button>
        <button type="button" className="btn-link" onClick={onReread}>
          {finale.rereadButton}
        </button>
      </div>
    </section>
  );
}
