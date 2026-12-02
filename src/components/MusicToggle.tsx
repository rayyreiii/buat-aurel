import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { music } from '../config/letter';
import { MusicBox } from '../lib/musicBox';

export interface MusicHandle {
  /** Start the music (call from inside a click/tap so the browser allows audio). */
  play: () => void;
}

/**
 * Small round music button. Browsers only allow sound after a tap, so the
 * music starts together with "Buka suratnya" (via `play()`), and can be
 * switched off/on any time with this button.
 * Uses `music.src` from the config if set, otherwise the built-in music box.
 */
export default function MusicToggle({ ref }: { ref?: Ref<MusicHandle> }) {
  const [on, setOn] = useState(false);
  const onRef = useRef(false);
  onRef.current = on;
  const [unavailable, setUnavailable] = useState(false);
  const boxRef = useRef<MusicBox | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const useFile = useRef(Boolean(music.src));

  const clearFade = () => {
    if (fadeRef.current !== null) window.clearInterval(fadeRef.current);
    fadeRef.current = null;
  };

  const fadeAudio = (audio: HTMLAudioElement, to: number, done?: () => void) => {
    clearFade();
    fadeRef.current = window.setInterval(() => {
      const next = audio.volume + (to > audio.volume ? 0.02 : -0.03);
      if ((to > audio.volume && next >= to) || (to <= audio.volume && next <= to)) {
        audio.volume = Math.max(0, Math.min(1, to));
        clearFade();
        done?.();
      } else {
        audio.volume = Math.max(0, Math.min(1, next));
      }
    }, 50);
  };

  const startBox = async () => {
    try {
      boxRef.current ??= new MusicBox();
      await boxRef.current.start(music.volume);
      return true;
    } catch {
      setUnavailable(true);
      return false;
    }
  };

  const start = async () => {
    if (useFile.current) {
      try {
        if (!audioRef.current) {
          const a = new Audio(import.meta.env.BASE_URL + music.src.replace(/^\//, ''));
          a.loop = true;
          a.preload = 'auto';
          audioRef.current = a;
        }
        const a = audioRef.current;
        a.volume = 0;
        await a.play();
        fadeAudio(a, music.volume);
        return true;
      } catch {
        // file missing or blocked → fall back to the music box
        useFile.current = false;
        audioRef.current = null;
      }
    }
    return startBox();
  };

  const stop = () => {
    if (audioRef.current && useFile.current) {
      const a = audioRef.current;
      fadeAudio(a, 0, () => a.pause());
    }
    boxRef.current?.stop();
  };

  const toggle = async () => {
    if (on) {
      setOn(false);
      stop();
    } else {
      setOn(true);
      const ok = await start();
      if (!ok) setOn(false);
    }
  };

  useImperativeHandle(ref, () => ({
    play: () => {
      if (onRef.current || !music.autoplayOnOpen) return;
      onRef.current = true;
      setOn(true);
      void start().then((ok) => {
        if (!ok) setOn(false);
      });
    },
  }));

  // pause quietly while the tab is in the background
  useEffect(() => {
    const onVis = () => {
      const hidden = document.visibilityState === 'hidden';
      boxRef.current?.setHidden(hidden);
      const a = audioRef.current;
      if (a && useFile.current && on) {
        if (hidden) a.pause();
        else void a.play().catch(() => undefined);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [on]);

  useEffect(
    () => () => {
      clearFade();
      audioRef.current?.pause();
      boxRef.current?.stop();
    },
    [],
  );

  if (unavailable) return null;

  return (
    <button
      type="button"
      className={`music-toggle ${on ? 'is-on' : ''}`}
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? music.labelOn : music.labelOff}
      title={on ? music.labelOn : music.labelOff}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="music-icon">
        <path
          d="M9 17.5V6.2c0-.5.3-.9.8-1l8-1.9c.6-.1 1.2.3 1.2 1v10.9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="6.6" cy="17.6" rx="2.6" ry="2.1" fill="currentColor" />
        <ellipse cx="16.6" cy="15.4" rx="2.6" ry="2.1" fill="currentColor" />
        <path d="M9 9.2l10-2.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="music-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {!on && <span className="music-slash" aria-hidden="true" />}
    </button>
  );
}
