import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Lily from '../components/Lily';
import { letter, letterUi, siteTitle } from '../config/letter';
import { useLater, useReducedMotion } from '../lib/hooks';
import './letter.css';

type Anim = 'in-next' | 'in-prev' | 'out-next' | 'out-prev';

const TILTS = [-0.6, 0.45, -0.3, 0.55, -0.5, 0.35, -0.45, 0.6, -0.35, 0.4];

export default function LetterScene({ onFinish }: { onFinish: () => void }) {
  const total = letter.length;
  const reduced = useReducedMotion();
  const later = useLater();
  const [index, setIndex] = useState(0);
  const [anim, setAnim] = useState<Anim>('in-next');
  const busy = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (busy.current) return;
      const to = index + dir;
      if (to < 0) return;
      if (to >= total) {
        busy.current = true;
        onFinish();
        return;
      }
      const swap = () => {
        setIndex(to);
        setAnim(dir > 0 ? 'in-next' : 'in-prev');
        busy.current = false;
        const top = topRef.current;
        if (top && top.getBoundingClientRect().top < 0) {
          top.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      };
      if (reduced) {
        swap();
        return;
      }
      busy.current = true;
      setAnim(dir > 0 ? 'out-next' : 'out-prev');
      later(swap, 280);
    },
    [index, total, onFinish, reduced, later],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const remaining = total - index - 1;
  const deco = index % 3;
  const tilt = TILTS[index % TILTS.length];

  return (
    <section className="letter-scene" aria-label={siteTitle}>
      <div ref={topRef} className="letter-top">
        <p className="eyebrow">
          <svg viewBox="0 0 20 30" className="eyebrow-petal" aria-hidden="true" focusable="false">
            <use href="#s-petal" />
          </svg>
          {siteTitle}
          <svg viewBox="0 0 20 30" className="eyebrow-petal is-flipped" aria-hidden="true" focusable="false">
            <use href="#s-petal" />
          </svg>
        </p>
      </div>

      <div className="paper-stack" data-remaining={Math.min(remaining, 2)}>
        <div className="sheet sheet-under sheet-under-2" aria-hidden="true" />
        <div className="sheet sheet-under sheet-under-1" aria-hidden="true" />

        <article
          key={index}
          className={`sheet paper anim-${anim}`}
          style={{ '--tilt': `${tilt}deg` } as CSSProperties}
          aria-roledescription="halaman surat"
          aria-label={letterUi.progress(index + 1, total)}
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse') return;
            swipe.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const s = swipe.current;
            swipe.current = null;
            if (!s) return;
            const dx = e.clientX - s.x;
            const dy = e.clientY - s.y;
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) go(dx < 0 ? 1 : -1);
          }}
          onPointerCancel={() => {
            swipe.current = null;
          }}
        >
          <span className="paper-tape" aria-hidden="true" />

          {deco === 0 && (
            <div className="paper-deco paper-deco--sprig" aria-hidden="true">
              <Lily progress={1} />
            </div>
          )}
          {deco === 1 && (
            <div className="paper-deco paper-deco--petals" aria-hidden="true">
              <svg viewBox="0 0 20 30">
                <use href="#s-petal" />
              </svg>
              <svg viewBox="0 0 20 30">
                <use href="#s-petal-blush" />
              </svg>
            </div>
          )}
          {deco === 2 && (
            <div className="paper-deco paper-deco--stars" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <use href="#s-star" />
              </svg>
              <svg viewBox="0 0 20 20">
                <use href="#s-star" />
              </svg>
              <svg viewBox="0 0 20 20">
                <use href="#s-star" />
              </svg>
            </div>
          )}

          <p className="paper-number" aria-hidden="true">
            {index + 1}
            <span>/{total}</span>
          </p>

          <p className="letter-text" data-letter-index={index}>
            {letter[index]}
          </p>

          <div className="paper-foot" aria-hidden="true">
            <span className="paper-foot-line" />
            <svg viewBox="0 0 24 22" className="paper-foot-heart">
              <use href="#s-heart" />
            </svg>
            <span className="paper-foot-line" />
          </div>
        </article>
      </div>

      <nav className="letter-nav" aria-label={letterUi.progress(index + 1, total)}>
        <div className="letter-progress">
          <ol className="progress-petals" aria-hidden="true">
            {letter.map((_, i) => (
              <li key={i} className={i < index ? 'is-read' : i === index ? 'is-current' : ''}>
                <svg viewBox="0 0 20 30">
                  <use href={i === index ? '#s-petal-blush' : '#s-petal'} />
                </svg>
              </li>
            ))}
          </ol>
          <p className="progress-text" aria-live="polite">
            {letterUi.progress(index + 1, total)}
          </p>
        </div>
        <div className="letter-buttons">
          <button type="button" className="btn btn-ghost" onClick={() => go(-1)} disabled={index === 0}>
            <span aria-hidden="true" className="btn-arrow">‹</span>
            {letterUi.back}
          </button>
          <button type="button" className="btn btn-primary" onClick={() => go(1)}>
            {letterUi.next}
            <span aria-hidden="true" className="btn-arrow">›</span>
          </button>
        </div>
      </nav>
    </section>
  );
}
