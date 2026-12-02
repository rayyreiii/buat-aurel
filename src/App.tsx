import { useCallback, useEffect, useRef, useState } from 'react';
import Atmosphere from './components/Atmosphere';
import MusicToggle, { type MusicHandle } from './components/MusicToggle';
import SvgDefs from './components/SvgDefs';
import { useReducedMotion } from './lib/hooks';
import BloomScene from './scenes/BloomScene';
import FinalScene from './scenes/FinalScene';
import LetterScene from './scenes/LetterScene';
import OpeningScene from './scenes/OpeningScene';
import SurpriseScene from './scenes/SurpriseScene';

type SceneName = 'opening' | 'letter' | 'bloom' | 'surprise' | 'final';
const SCENES: SceneName[] = ['opening', 'letter', 'bloom', 'surprise', 'final'];

/** Dev-only shortcut (`npm run dev` → /?scene=bloom). Not included in the built site. */
function initialScene(): SceneName {
  if (import.meta.env.DEV) {
    const s = new URLSearchParams(window.location.search).get('scene') as SceneName | null;
    if (s && SCENES.includes(s)) return s;
  }
  return 'opening';
}

export default function App() {
  const reduced = useReducedMotion();
  const [scene, setScene] = useState<SceneName>(initialScene);
  const [leaving, setLeaving] = useState(false);
  const [warm, setWarm] = useState(() => scene === 'surprise' || scene === 'final');
  const [visit, setVisit] = useState(0);
  const mainRef = useRef<HTMLElement>(null);
  const musicRef = useRef<MusicHandle>(null);
  const timer = useRef<number | null>(null);
  const firstRender = useRef(true);

  const go = useCallback(
    (next: SceneName, outMs = 650) => {
      if (timer.current !== null) return;
      setLeaving(true);
      timer.current = window.setTimeout(
        () => {
          timer.current = null;
          setScene(next);
          setVisit((v) => v + 1);
          setLeaving(false);
          window.scrollTo(0, 0);
        },
        reduced ? 120 : outMs,
      );
    },
    [reduced],
  );

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  // move focus to the new scene for keyboard / screen-reader users
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [visit]);

  return (
    <div className={`app scene-${scene}`}>
      <SvgDefs />
      <Atmosphere warm={warm} />
      <MusicToggle ref={musicRef} />

      <main ref={mainRef} key={visit} tabIndex={-1} className={`scene-wrap ${leaving ? 'is-leaving' : ''}`}>
        {scene === 'opening' && (
          <OpeningScene onStart={() => musicRef.current?.play()} onOpened={() => go('letter', 250)} />
        )}
        {scene === 'letter' && <LetterScene onFinish={() => go('bloom')} />}
        {scene === 'bloom' && <BloomScene onBloom={() => setWarm(true)} onNext={() => go('surprise')} />}
        {scene === 'surprise' && <SurpriseScene onNext={() => go('final', 800)} />}
        {scene === 'final' && <FinalScene onReread={() => go('letter')} />}
      </main>
    </div>
  );
}
