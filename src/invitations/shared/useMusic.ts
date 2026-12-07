'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/*
 * Music made in the browser, from our own two tunes: a tanpura drone with a slow santoor line
 * in raga Yaman, and a bouncy music box for children. Nothing is downloaded and there is no
 * song licence to pay for.
 */

const sa = 261.63;
const ratios = [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 27 / 16, 15 / 8, 2, 9 / 4, 5 / 2];
const note = (step: number) => (step < 0 ? (sa * ratios[step + 7]) / 2 : sa * ratios[step]);

/** Steps of the scale; null is a rest. */
const melody: (number | null)[] = [
  -1, 1, 2, null, 3, 2, 1, 0, null, null, 2, 3, 5, 6, 7, null, null, null, 7, 6, 5, 4, null, 3, 2, 1, 2, 0, null, null,
  4, 5, 7, 8, 9, 8, 7, null, 6, 5, 3, 2, null, 1, -1, 1, 0, null, null, null,
];

const drone = [sa * 0.75, sa, sa, sa / 2];

type Voice = {
  /** Frequencies in order; null is a rest. */
  notes: (number | null)[];
  /** Seconds between notes. */
  gap: number;
  volume: number;
  ring: number;
  damping: number;
};

export type Tune = 'raga' | 'party';

/** Semitones above middle C. */
const key = (semitones: number | null) => (semitones === null ? null : sa * 2 ** (semitones / 12));

const partyMelody = [
  16, 19, 21, 19, 16, 12, 14, null, 16, 19, 24, 21, 19, null, null, null, 17, 21, 24, 21, 17, 14, 16, null, 14, 19, 16,
  14, 12, null, null, null,
];

const tunes: Record<Tune, { low: Voice; high: Voice }> = {
  raga: {
    low: { notes: drone, gap: 0.95, volume: 0.16, ring: 4, damping: 0.9985 },
    high: { notes: melody.map((step) => (step === null ? null : note(step))), gap: 0.5, volume: 0.32, ring: 2.6, damping: 0.997 },
  },
  party: {
    low: { notes: [-12, -5, -3, -7, -7, -3, -5, -12].map(key), gap: 1.12, volume: 0.2, ring: 2, damping: 0.997 },
    high: { notes: partyMelody.map(key), gap: 0.28, volume: 0.24, ring: 1.4, damping: 0.996 },
  },
};

/** Karplus-Strong string pluck. */
const pluck = (context: AudioContext, frequency: number, seconds: number, damping: number) => {
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
  const data = buffer.getChannelData(0);
  const period = Math.round(context.sampleRate / frequency);
  for (let i = 0; i < data.length; i++) {
    data[i] =
      i < period
        ? (Math.random() + Math.random() + Math.random()) / 1.5 - 1
        : damping * 0.5 * (data[i - period] + data[i - period + 1]);
  }
  const fade = context.sampleRate * 0.4;
  for (let i = 0; i < fade; i++) data[data.length - 1 - i] *= i / fade;
  return buffer;
};

const room = (context: AudioContext) => {
  const buffer = context.createBuffer(2, context.sampleRate * 2.4, context.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  return buffer;
};

const createAmbience = (tune: Tune) => {
  const context = new AudioContext();
  const master = context.createGain();
  const reverb = context.createConvolver();
  const wet = context.createGain();
  // The limiter keeps overlapping plucks from crackling on phone speakers.
  const limiter = context.createDynamicsCompressor();
  reverb.buffer = room(context);
  wet.gain.value = 0.35;
  master.gain.value = 0;
  limiter.connect(context.destination);
  master.connect(limiter);
  master.connect(reverb).connect(wet).connect(limiter);

  const cache = new Map<string, AudioBuffer>();
  const play = (frequency: number, at: number, volume: number, seconds: number, damping: number) => {
    const key = `${frequency}-${seconds}`;
    const buffer = cache.get(key) ?? pluck(context, frequency, seconds, damping);
    cache.set(key, buffer);
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    gain.gain.value = volume;
    source.connect(gain).connect(master);
    source.start(at);
  };

  const voices = [
    { ...tunes[tune].low, at: context.currentTime + 0.1, next: 0 },
    { ...tunes[tune].high, at: context.currentTime + (tune === 'raga' ? 2.4 : 0.4), next: 0 },
  ];

  const schedule = () => {
    const horizon = context.currentTime + 0.4;
    for (const voice of voices) {
      while (voice.at < horizon) {
        const frequency = voice.notes[voice.next++ % voice.notes.length];
        if (frequency !== null) play(frequency, voice.at, voice.volume, voice.ring, voice.damping);
        voice.at += voice.gap;
      }
    }
  };
  const timer = window.setInterval(schedule, 120);

  const fade = (to: number) => {
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(to, context.currentTime, 0.35);
  };

  return {
    resume: () => {
      void context.resume();
      schedule();
      fade(1.8);
    },
    pause: () => {
      fade(0);
      window.setTimeout(() => {
        if (master.gain.value < 0.05) void context.suspend();
      }, 1200);
    },
    dispose: () => {
      window.clearInterval(timer);
      void context.close();
    },
  };
};

export const useMusic = (tune: Tune = 'raga') => {
  const ambience = useRef<ReturnType<typeof createAmbience> | null>(null);
  const [playing, setPlaying] = useState(false);

  const start = useCallback(() => {
    ambience.current ??= createAmbience(tune);
    ambience.current.resume();
    setPlaying(true);
  }, [tune]);

  const toggle = useCallback(() => {
    if (!playing) return start();
    ambience.current?.pause();
    setPlaying(false);
  }, [playing, start]);

  // Stay quiet while the guest is in another app.
  useEffect(() => {
    const follow = () => {
      if (!playing) return;
      if (document.hidden) ambience.current?.pause();
      else ambience.current?.resume();
    };
    document.addEventListener('visibilitychange', follow);
    return () => document.removeEventListener('visibilitychange', follow);
  }, [playing]);

  useEffect(
    () => () => {
      ambience.current?.dispose();
      ambience.current = null;
    },
    [],
  );

  return { playing, start, toggle };
};
