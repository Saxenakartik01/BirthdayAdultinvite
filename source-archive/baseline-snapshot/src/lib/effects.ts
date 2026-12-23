import { PARTY } from "../data/party";

const COLORS = ["#ff2e7e", "#ff7d26", "#8b3cf7", "#ffe170", "#ff9ccc", "#ffffff"];

/** Lightweight DOM confetti burst. Coordinates are viewport pixels. */
export function confetti(x?: number, y?: number, count = 90) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.createElement("div");
  root.style.cssText =
    "position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:9999";
  document.body.appendChild(root);
  const cx = x ?? window.innerWidth / 2;
  const cy = y ?? window.innerHeight / 2;

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    const w = 5 + Math.random() * 7;
    const round = Math.random() < 0.2;
    p.style.cssText = `position:absolute;left:${cx}px;top:${cy}px;width:${w}px;height:${
      round ? w : w * 0.45
    }px;border-radius:${round ? "50%" : "1px"};background:${
      COLORS[i % COLORS.length]
    };box-shadow:0 0 1px rgba(43,10,46,.35)`;
    root.appendChild(p);
    const angle = Math.random() * Math.PI * 2;
    const power = 70 + Math.random() * 230;
    const dx = Math.cos(angle) * power;
    const dy = Math.sin(angle) * power - 120;
    p.animate(
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${Math.random() * 540}deg)`, opacity: 1, offset: 0.45 },
        {
          transform: `translate(${dx * 1.2}px,${dy + 320}px) rotate(${Math.random() * 1080}deg)`,
          opacity: 0,
        },
      ],
      { duration: 1400 + Math.random() * 900, easing: "cubic-bezier(.2,.6,.4,1)", fill: "forwards" },
    );
  }
  window.setTimeout(() => root.remove(), 2500);
}

export function confettiFrom(el: Element, count = 90) {
  const r = el.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top + r.height / 2, count);
}

let shutterCtx: AudioContext | null = null;

/** Synthesizes a realistic two-stage mechanical camera shutter click via Web Audio API. */
export function playCameraClick() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = (shutterCtx ??= new AudioCtx());
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;
    const triggerStage = (offset: number, duration: number, freq: number, q: number, gainLevel: number, thumpFreq: number) => {
      const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp((-i / len) * 4.5);
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(freq, now + offset);
      filter.Q.setValueAtTime(q, now + offset);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainLevel, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + duration);

      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(now + offset);

      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(thumpFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(thumpFreq * 0.35, now + offset + duration);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(gainLevel * 0.45, now + offset);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + offset + duration);

      osc.connect(oscGain).connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + duration);
    };

    // Shutter open ("ka-") followed by shutter close ("-chick")
    triggerStage(0, 0.022, 2400, 1.4, 0.55, 1100);
    triggerStage(0.048, 0.028, 1500, 1.2, 0.65, 340);
  } catch {
    /* audio unavailable */
  }
}

function eventStart() {
  if (PARTY.startsAt) return new Date(PARTY.startsAt);
  // Until a real date is set: the next 24 May at 7pm.
  const now = new Date();
  const start = new Date(now.getFullYear(), 4, 24, 19);
  if (start < now) start.setFullYear(start.getFullYear() + 1);
  return start;
}

/** Downloads an .ics calendar file for the party. */
export function saveTheDate() {
  const start = eventStart();
  const end = new Date(start.getTime() + PARTY.durationHours * 3600_000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const esc = (s: string) => s.replace(/,/g, "\\,");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//The Party Club//EN",
    "BEGIN:VEVENT",
    `UID:${start.getTime()}@thepartyclub`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(`${PARTY.name} Birthday Celebration`)}`,
    `LOCATION:${esc(`${PARTY.venue}, ${PARTY.address.join(" ")}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "party-club-invite.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${PARTY.venue}, ${PARTY.address.join(" ")}`,
)}`;

export const storage = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* storage unavailable (sandboxed preview) */
    }
  },
  remove(key: string) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
};
