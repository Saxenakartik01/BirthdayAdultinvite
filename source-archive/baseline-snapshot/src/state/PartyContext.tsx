import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PARTY, QUIZ } from "../data/party";
import { storage } from "../lib/effects";
import { synth, TRACKS } from "../lib/music";

type Choice = "yes" | "no" | null;

export interface Rsvp {
  choice: Choice;
  name: string;
  message: string;
  sent: boolean;
  error: string;
}

interface Ctx {
  go: (screen: number) => void;
  quiz: {
    index: number;
    selected: number | null;
    revealed: boolean;
    score: number;
    done: boolean;
    answer: (i: number) => void;
    reset: () => void;
  };
  gift: { open: number | null; set: (i: number | null) => void };
  surprise: { open: boolean; set: (v: boolean) => void };
  memory: { open: number | null; set: (v: number | null) => void };
  player: {
    playing: boolean;
    track: number;
    shuffle: boolean;
    repeat: boolean;
    liked: boolean;
    play: () => void;
    toggle: () => void;
    next: () => void;
    prev: () => void;
    setShuffle: () => void;
    setRepeat: () => void;
    setLiked: () => void;
  };
  rsvp: Rsvp & {
    update: (patch: Partial<Rsvp>) => void;
    submit: () => boolean;
    reset: () => void;
  };
}

const PartyContext = createContext<Ctx | null>(null);

export const useParty = () => {
  const c = useContext(PartyContext);
  if (!c) throw new Error("PartyProvider missing");
  return c;
};

const emptyRsvp: Rsvp = { choice: null, name: "", message: "", sent: false, error: "" };

function loadRsvp(): Rsvp {
  try {
    const raw = storage.get("partyclub-rsvp");
    if (raw) return { ...emptyRsvp, ...JSON.parse(raw), sent: false, error: "" };
  } catch {
    /* ignore */
  }
  return emptyRsvp;
}

export function PartyProvider({ children, go }: { children: ReactNode; go: (s: number) => void }) {
  /* Quiz — "A" starts highlighted, exactly as designed. */
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(0);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const answer = useCallback(
    (i: number) => {
      if (revealed || done) return;
      setSelected(i);
      setRevealed(true);
      if (i === QUIZ[qIndex].answer) setScore((s) => s + 1);
    },
    [qIndex, revealed, done],
  );

  useEffect(() => {
    if (!revealed) return;
    const t = window.setTimeout(() => {
      setRevealed(false);
      setSelected(null);
      if (qIndex === QUIZ.length - 1) setDone(true);
      else setQIndex(qIndex + 1);
    }, 1100);
    return () => window.clearTimeout(t);
  }, [revealed, qIndex]);

  const resetQuiz = useCallback(() => {
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setRevealed(false);
  }, []);

  /* Gifts + surprise + memories */
  const [giftOpen, setGiftOpen] = useState<number | null>(null);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [memoryOpen, setMemoryOpen] = useState<number | null>(null);

  /* Playlist */
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [liked, setLiked] = useState(false);
  const [round, setRound] = useState(0);

  const pick = useCallback(
    (dir: 1 | -1) => {
      setTrack((t) => {
        if (shuffle && TRACKS.length > 1) {
          let n = t;
          while (n === t) n = Math.floor(Math.random() * TRACKS.length);
          return n;
        }
        return (t + dir + TRACKS.length) % TRACKS.length;
      });
      setRound((r) => r + 1);
    },
    [shuffle],
  );

  // Keep the latest end-of-track behaviour available to the synth callback.
  const onEnd = useRef(() => {});
  onEnd.current = () => {
    if (repeat) setRound((r) => r + 1);
    else pick(1);
  };

  // (Re)start the synth whenever the track (or loop round) changes while playing.
  useEffect(() => {
    synth.stop();
    if (!playing) return;
    synth.start(TRACKS[track], () => onEnd.current());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track, round]);

  useEffect(() => () => synth.stop(), []);

  const play = useCallback(() => {
    if (playing) return;
    if (synth.active()) synth.resume();
    else void synth.start(TRACKS[track], () => onEnd.current());
    setPlaying(true);
  }, [playing, track]);

  const toggle = useCallback(() => {
    if (playing) {
      synth.pause();
      setPlaying(false);
    } else {
      if (synth.active()) synth.resume();
      else void synth.start(TRACKS[track], () => onEnd.current());
      setPlaying(true);
    }
  }, [playing, track]);

  const skip = useCallback(
    (dir: 1 | -1) => {
      if (!playing) synth.stop();
      pick(dir);
    },
    [playing, pick],
  );

  /* RSVP */
  const [rsvp, setRsvp] = useState<Rsvp>(loadRsvp);
  const update = useCallback((patch: Partial<Rsvp>) => setRsvp((r) => ({ ...r, error: "", ...patch })), []);
  const submit = useCallback(() => {
    if (!rsvp.choice) {
      setRsvp((r) => ({ ...r, error: "Pick YES or SORRY first!" }));
      return false;
    }
    if (!rsvp.name.trim()) {
      setRsvp((r) => ({ ...r, error: "Please add your name" }));
      return false;
    }
    const next = { ...rsvp, name: rsvp.name.trim(), sent: true, error: "" };
    setRsvp(next);
    storage.set("partyclub-rsvp", JSON.stringify(next));
    return true;
  }, [rsvp]);
  const resetRsvp = useCallback(() => {
    storage.remove("partyclub-rsvp");
    setRsvp(emptyRsvp);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      go,
      quiz: { index: qIndex, selected, revealed, score, done, answer, reset: resetQuiz },
      gift: { open: giftOpen, set: setGiftOpen },
      surprise: { open: surpriseOpen, set: setSurpriseOpen },
      memory: { open: memoryOpen, set: setMemoryOpen },
      player: {
        playing,
        track,
        shuffle,
        repeat,
        liked,
        play,
        toggle,
        next: () => skip(1),
        prev: () => skip(-1),
        setShuffle: () => setShuffle((s) => !s),
        setRepeat: () => setRepeat((s) => !s),
        setLiked: () => setLiked((s) => !s),
      },
      rsvp: { ...rsvp, update, submit, reset: resetRsvp },
    }),
    [go, qIndex, selected, revealed, score, done, answer, resetQuiz, giftOpen, surpriseOpen, memoryOpen, playing, track, shuffle, repeat, liked, play, toggle, skip, rsvp, update, submit, resetRsvp],
  );

  return <PartyContext.Provider value={value}>{children}</PartyContext.Provider>;
}

/* Shared countdown target so every copy of the screen stays in sync. */
let cachedTarget: number | null = null;
function countdownTarget() {
  if (cachedTarget) return cachedTarget;
  if (PARTY.startsAt) return (cachedTarget = new Date(PARTY.startsAt).getTime());
  const saved = Number(storage.get("partyclub-target"));
  if (saved && saved > Date.now()) return (cachedTarget = saved);
  cachedTarget = Date.now() + (12 * 86400 + 8 * 3600 + 36 * 60 + 24) * 1000 + 999;
  storage.set("partyclub-target", String(cachedTarget));
  return cachedTarget;
}

export function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  const target = countdownTarget();
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}
