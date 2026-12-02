/**
 * A tiny music box that plays an ORIGINAL lullaby (written for this site)
 * using the Web Audio API — no audio files, no copyrighted music.
 *
 * Gentle 3/4 waltz in F major, ~34 s loop.
 */

const BPM = 76;
const BEAT = 60 / BPM;
const BAR_BEATS = 3;

// [root midi, quality] per bar — F  Am  Bb  F  Dm  Bb  Gm  C  F  Am  Bb  Gm  F  Bb  C  F
const CHORDS: Array<[number, 'M' | 'm']> = [
  [53, 'M'], [57, 'm'], [58, 'M'], [53, 'M'],
  [50, 'm'], [58, 'M'], [55, 'm'], [48, 'M'],
  [53, 'M'], [57, 'm'], [58, 'M'], [55, 'm'],
  [53, 'M'], [58, 'M'], [48, 'M'], [53, 'M'],
];

// Melody: [midi, beats] — 3 beats per bar, 16 bars
const MELODY: Array<[number, number]> = [
  [81, 1.5], [79, 0.5], [77, 1],
  [76, 1], [81, 1], [84, 1],
  [86, 2], [84, 1],
  [81, 3],
  [77, 1], [81, 1], [86, 1],
  [84, 1.5], [82, 0.5], [81, 1],
  [79, 1], [82, 1], [86, 1],
  [84, 2], [76, 1],
  [77, 1], [81, 1], [84, 1],
  [88, 1.5], [86, 0.5], [84, 1],
  [86, 1], [89, 1], [86, 1],
  [82, 2], [81, 0.5], [79, 0.5],
  [81, 1.5], [84, 0.5], [89, 1],
  [86, 1], [84, 1], [82, 1],
  [79, 1.5], [81, 0.5], [79, 1],
  [77, 3],
];

interface NoteEvent {
  beat: number;
  midi: number;
  len: number;
  vel: number;
}

function buildEvents(): { events: NoteEvent[]; loopBeats: number } {
  const events: NoteEvent[] = [];
  let beat = 0;
  for (const [midi, beats] of MELODY) {
    events.push({ beat, midi, len: Math.max(1.6, beats * BEAT * 1.6), vel: 0.2 });
    beat += beats;
  }
  CHORDS.forEach(([root, q], bar) => {
    const third = root + (q === 'M' ? 4 : 3);
    const fifth = root + 7;
    // rolling eighth-note arpeggio: R 5 8 10 8 5
    const pattern = [root, fifth, root + 12, third + 12, root + 12, fifth];
    pattern.forEach((m, i) => {
      events.push({
        beat: bar * BAR_BEATS + i * 0.5,
        midi: m + 12,
        len: 1.3,
        vel: i === 0 ? 0.085 : 0.05,
      });
    });
  });
  events.sort((a, b) => a.beat - b.beat);
  return { events, loopBeats: CHORDS.length * BAR_BEATS };
}

const { events: EVENTS, loopBeats: LOOP_BEATS } = buildEvents();
const LOOP_SECONDS = LOOP_BEATS * BEAT;

const freq = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export class MusicBox {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bus: GainNode | null = null;
  private timer: number | null = null;
  private stopTimer: number | null = null;
  private index = 0;
  private loopStart = 0;
  playing = false;

  private ensure() {
    if (this.ctx) return this.ctx;
    const Ctor: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) throw new Error('Web Audio not supported');
    const ctx = new Ctor();

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 3400;
    tone.Q.value = 0.4;
    tone.connect(master);

    // soft generated reverb
    const verb = ctx.createConvolver();
    const len = Math.floor(ctx.sampleRate * 2.8);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    verb.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.34;
    verb.connect(wet).connect(tone);

    const bus = ctx.createGain();
    bus.gain.value = 1;
    bus.connect(tone);
    bus.connect(verb);

    this.ctx = ctx;
    this.master = master;
    this.bus = bus;
    return ctx;
  }

  private pluck(midi: number, t: number, len: number, vel: number) {
    const ctx = this.ctx!;
    const f = freq(midi);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(vel, t + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t + len);
    env.connect(this.bus!);

    const o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = f;
    o1.connect(env);

    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = f * 2;
    const g2 = ctx.createGain();
    g2.gain.value = 0.16;
    o2.connect(g2).connect(env);

    // short bright "tine" partial
    const o3 = ctx.createOscillator();
    o3.type = 'sine';
    o3.frequency.value = f * 4.2;
    const g3 = ctx.createGain();
    g3.gain.setValueAtTime(0.06, t);
    g3.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o3.connect(g3).connect(env);

    const end = t + len + 0.05;
    [o1, o2, o3].forEach((o) => {
      o.start(t);
      o.stop(end);
    });
  }

  private schedule = () => {
    const ctx = this.ctx;
    if (!ctx) return;
    const horizon = ctx.currentTime + 0.35;
    for (;;) {
      const ev = EVENTS[this.index];
      const at = this.loopStart + ev.beat * BEAT;
      if (at > horizon) break;
      if (at >= ctx.currentTime - 0.05) this.pluck(ev.midi, Math.max(at, ctx.currentTime), ev.len, ev.vel);
      this.index++;
      if (this.index >= EVENTS.length) {
        this.index = 0;
        this.loopStart += LOOP_SECONDS;
      }
    }
  };

  async start(volume = 0.35) {
    const ctx = this.ensure();
    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    if (ctx.state !== 'running') await ctx.resume();
    if (!this.playing) {
      this.index = 0;
      this.loopStart = ctx.currentTime + 0.15;
      if (this.timer === null) this.timer = window.setInterval(this.schedule, 60);
      this.schedule();
    }
    this.playing = true;
    const g = this.master!.gain;
    g.cancelScheduledValues(ctx.currentTime);
    g.setValueAtTime(Math.max(0.0001, g.value), ctx.currentTime);
    g.exponentialRampToValueAtTime(Math.max(0.001, volume * 0.55), ctx.currentTime + 2.2);
  }

  stop() {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;
    this.playing = false;
    const g = this.master!.gain;
    g.cancelScheduledValues(ctx.currentTime);
    g.setValueAtTime(Math.max(0.0001, g.value), ctx.currentTime);
    g.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);
    this.stopTimer = window.setTimeout(() => {
      if (this.timer !== null) window.clearInterval(this.timer);
      this.timer = null;
      this.stopTimer = null;
      void ctx.suspend();
    }, 800);
  }

  /** Pause/resume the audio clock (e.g. when the tab is hidden). */
  setHidden(hidden: boolean) {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;
    if (hidden) void ctx.suspend();
    else void ctx.resume();
  }
}
