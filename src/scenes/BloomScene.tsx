import { useState } from 'react';
import Lily from '../components/Lily';
import { FloatingPetals, Twinkles } from '../components/Petals';
import { bloom } from '../config/letter';
import { useLater, useReducedMotion, useTween } from '../lib/hooks';
import './bloom.css';

type Stage = 'bud' | 'blooming' | 'bloomed' | 'ready';

export default function BloomScene({ onBloom, onNext }: { onBloom: () => void; onNext: () => void }) {
  const reduced = useReducedMotion();
  const later = useLater();
  const [stage, setStage] = useState<Stage>('bud');

  const progress = useTween(stage !== 'bud', 4300, reduced, () => {
    setStage((s) => (s === 'blooming' ? 'bloomed' : s));
    later(() => setStage('ready'), reduced ? 0 : 1500);
  });

  const start = () => {
    if (stage !== 'bud') return;
    setStage('blooming');
    onBloom();
  };

  const opened = stage !== 'bud';
  const done = stage === 'bloomed' || stage === 'ready';

  return (
    <section className={`bloom-scene stage-${stage}`} aria-label={bloom.intro}>
      {opened && <FloatingPetals count={11} seed={31} className="petal-field--soft" />}

      <div className="bloom-stage" onClick={start} aria-hidden="true">
        <div className="bloom-halo" />
        {done && <Twinkles count={7} seed={4} className="bloom-twinkles" />}
        <div className="bloom-sway">
          <Lily progress={progress} extraBud className="bloom-lily" />
        </div>
      </div>

      <div className="bloom-copy">
        <p className={`bloom-line bloom-line--intro ${opened ? 'is-hidden' : ''}`} aria-hidden={opened}>
          {bloom.intro}
        </p>
        <p className={`bloom-line bloom-line--thanks ${done ? '' : 'is-hidden'}`} aria-hidden={!done}>
          {bloom.thanks}
        </p>
      </div>

      <div className="bloom-actions">
        <button
          type="button"
          className={`btn btn-primary ${opened ? 'is-hidden' : ''}`}
          onClick={start}
          disabled={opened}
          tabIndex={opened ? -1 : 0}
        >
          {bloom.bloomButton}
        </button>
        <button
          type="button"
          className={`btn btn-ghost btn-more ${stage === 'ready' ? '' : 'is-hidden'}`}
          onClick={onNext}
          disabled={stage !== 'ready'}
          tabIndex={stage === 'ready' ? 0 : -1}
        >
          {bloom.moreButton}
        </button>
      </div>
    </section>
  );
}
