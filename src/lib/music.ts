/** Tiny WebAudio synth + lazy HTMLAudio playback so the party playlist really plays. */

const F: Record<string, number> = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196, A3: 220, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, R: 0,
};

type Note = [string, number];

export interface Track {
  title: string;
  artist: string;
  src?: string;
  loadSrc?: () => Promise<string>;
  bpm?: number;
  melody?: Note[];
  bass?: Note[];
  wave?: OscillatorType;
}

const parse = (s: string): Note[] =>
  s.trim().split(/\s+/).map((t) => {
    const [n, d] = t.split(":");
    return [n, Number(d)];
  });

export const TRACKS: Track[] = [
  {
    title: "Birthday Mashup",
    artist: "The Party Club",
    loadSrc: () => import("../assets/party-song.mp3").then((m) => m.default),
  },
  {
    title: "Birthday Vibes",
    artist: "The Party Club",
    bpm: 132,
    wave: "triangle",
    melody: parse(
      "G4:.75 G4:.25 A4:1 G4:1 C5:1 B4:2 G4:.75 G4:.25 A4:1 G4:1 D5:1 C5:2 G4:.75 G4:.25 G5:1 E5:1 C5:1 B4:1 A4:1 F5:.75 F5:.25 E5:1 C5:1 D5:1 C5:2 R:1",
    ),
    bass: parse("R:1 C3:3 G3:3 G3:3 C3:3 C3:3 F3:3 C3:1 G3:2 C3:2"),
  },
  {
    title: "Disco Nights",
    artist: "The Party Club",
    bpm: 118,
    wave: "square",
    melody: parse(
      "E5:.5 R:.5 E5:.5 G5:.5 A5:1 G5:.5 E5:.5 D5:.5 R:.5 D5:.5 E5:.5 G5:1 E5:1 C5:.5 R:.5 C5:.5 D5:.5 E5:1 G5:.5 E5:.5 D5:1 B4:1 D5:2",
    ),
    bass: parse(
      "A3:.5 A3:.5 E3:.5 A3:.5 A3:.5 A3:.5 E3:.5 A3:.5 G3:.5 G3:.5 D3:.5 G3:.5 G3:.5 G3:.5 D3:.5 G3:.5 F3:.5 F3:.5 C3:.5 F3:.5 F3:.5 F3:.5 C3:.5 F3:.5 G3:.5 G3:.5 D3:.5 G3:.5 G3:.5 G3:.5 D3:.5 G3:.5",
    ),
  },
  {
    title: "Golden Hour",
    artist: "The Party Club",
    bpm: 96,
    wave: "sine",
    melody: parse(
      "E5:1.5 D5:.5 C5:1 G4:1 A4:1.5 C5:.5 D5:2 E5:1.5 G5:.5 E5:1 C5:1 D5:1 E5:.5 D5:.5 C5:2",
    ),
    bass: parse("C3:2 E3:2 F3:2 G3:2 C3:2 A3:2 F3:1 G3:1 C3:2"),
  },
];

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let audio: HTMLAudioElement | null = null;
let playSeq = 0;
let timer: number | undefined;
let startedAt = 0;
let length = 1;

function voice(freq: number, at: number, dur: number, type: OscillatorType, vol: number) {
  if (!ctx || !master || !freq) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur * 0.95);
  o.connect(g).connect(master);
  o.start(at);
  o.stop(at + dur);
}

function schedule(track: Track, onEnd: () => void) {
  if (!ctx || !track.bpm || !track.melody || !track.bass || !track.wave) return;
  const beat = 60 / track.bpm;
  const t0 = ctx.currentTime + 0.05;
  let t = t0;
  for (const [n, d] of track.melody) {
    voice(F[n], t, d * beat, track.wave, track.wave === "square" ? 0.05 : 0.16);
    t += d * beat;
  }
  length = t - t0;
  let b = t0;
  for (const [n, d] of track.bass) {
    if (b >= t) break;
    voice(F[n], b, d * beat, "triangle", 0.12);
    b += d * beat;
  }
  startedAt = t0;
  const check = () => {
    if (!ctx) return;
    if (ctx.currentTime >= t0 + length) onEnd();
    else timer = window.setTimeout(check, 120);
  };
  timer = window.setTimeout(check, 120);
}

export const synth = {
  async start(track: Track, onEnd: () => void): Promise<boolean> {
    synth.stop();
    const seq = ++playSeq;
    if (track.src || track.loadSrc) {
      // Create Audio synchronously inside user gesture before awaiting lazy asset URL
      const el = new Audio();
      el.volume = 0.85;
      audio = el;
      const url = track.src ?? (track.src = await track.loadSrc!());
      if (seq !== playSeq || audio !== el) return false;
      el.src = url;
      el.onended = () => onEnd();
      return el.play().then(
        () => true,
        () => false,
      );
    }
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.7;
    master.connect(ctx.destination);
    void ctx.resume();
    schedule(track, onEnd);
    return true;
  },
  pause() {
    if (audio) audio.pause();
    void ctx?.suspend();
  },
  resume() {
    if (audio) void audio.play();
    void ctx?.resume();
  },
  stop() {
    playSeq++;
    if (audio) {
      audio.onended = null;
      audio.pause();
      audio.currentTime = 0;
      audio = null;
    }
    window.clearTimeout(timer);
    void ctx?.close();
    ctx = null;
    master = null;
  },
  progress() {
    if (audio) {
      return audio.duration ? Math.min(1, Math.max(0, audio.currentTime / audio.duration)) : 0;
    }
    if (!ctx) return 0;
    return Math.min(1, Math.max(0, (ctx.currentTime - startedAt) / length));
  },
  active() {
    return !!audio || !!ctx;
  },
};
