import { useId, useMemo, type CSSProperties, type ReactNode } from "react";

export const INK = "#2b0a2e";
export const PINK = "#ff2e7e";
export const ORANGE = "#ff7d26";
export const PURPLE = "#8b3cf7";
export const YELLOW = "#ffe170";

export const FONT = {
  strike: "'Protest Strike', 'Arial Narrow', sans-serif",
  riot: "'Protest Riot', 'Arial Narrow', sans-serif",
  hand: "'Kalam', cursive",
  body: "'Poppins', system-ui, sans-serif",
};

export const useSafeId = () => useId().replace(/[^a-zA-Z0-9_-]/g, "");

/* ------------------------------------------------------------------ paper */

function rng(seed: number) {
  let a = seed * 9973 + 17;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function tornPath(w: number, h: number, amp = 2.5, step = 7, seed = 1) {
  const r = rng(seed);
  const j = () => (r() - 0.5) * amp * 2;
  const s = () => step * (0.5 + r());
  const p: [number, number][] = [];
  for (let x = 0; x < w; x += s()) p.push([x, j()]);
  p.push([w, j()]);
  for (let y = s(); y < h; y += s()) p.push([w + j(), y]);
  p.push([w, h + j()]);
  for (let x = w - s(); x > 0; x -= s()) p.push([x, h + j()]);
  p.push([0, h + j()]);
  for (let y = h - s(); y > 0; y -= s()) p.push([j(), y]);
  return "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";
}

interface TornProps {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  amp?: number;
  step?: number;
  seed?: number;
  shadow?: boolean;
  grid?: string;
  dots?: string;
  children?: ReactNode;
  style?: CSSProperties;
  className?: string;
}

export function Torn({
  x, y, w, h, r = 0, fill = "#fffaf5", amp = 2.5, step = 7, seed = 1,
  shadow = true, grid, dots, children, style, className = "",
}: TornProps) {
  const d = useMemo(() => tornPath(w, h, amp, step, seed), [w, h, amp, step, seed]);
  const id = useSafeId();
  return (
    <div
      className={`absolute ${className}`}
      style={{ left: x, top: y, width: w, height: h, transform: r ? `rotate(${r}deg)` : undefined, ...style }}
    >
      <svg
        width={w}
        height={h}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 overflow-visible"
        style={shadow ? { filter: "drop-shadow(0 1px 1.6px rgba(70,25,60,.2))" } : undefined}
      >
        {(grid || dots) && (
          <defs>
            <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse">
              <rect width="7" height="7" fill={fill} />
              {grid && <path d="M7 .4H.4V7" fill="none" stroke={grid} strokeWidth=".8" />}
              {dots && <circle cx="3.5" cy="3.5" r="1.1" fill={dots} />}
            </pattern>
          </defs>
        )}
        <path d={d} fill={grid || dots ? `url(#${id})` : fill} />
      </svg>
      {children && <div className="relative h-full w-full">{children}</div>}
    </div>
  );
}

/* --------------------------------------------------------------- lettering */

interface LettersProps {
  text: string;
  /** centre of the word */
  cx: number;
  cy: number;
  /** exact rendered width */
  w: number;
  /** cap height in px */
  cap: number;
  r?: number;
  color?: string;
  font?: "strike" | "riot" | "hand";
  weight?: number;
  stroke?: string;
  strokeWidth?: number;
  skew?: number;
}

export function Letters({
  text, cx, cy, w, cap, r = 0, color = INK, font = "strike", weight = 400,
  stroke, strokeWidth, skew = 0,
}: LettersProps) {
  const ratio = font === "riot" ? 0.73 : 0.72;
  const W = w + 40;
  const H = cap * 2 + 10;
  return (
    <svg
      aria-label={text}
      role="img"
      className="pointer-events-none absolute overflow-visible"
      width={W}
      height={H}
      style={{
        left: cx - W / 2,
        top: cy - H / 2,
        transform: `rotate(${r}deg)${skew ? ` skewX(${skew}deg)` : ""}`,
      }}
    >
      <text
        x={W / 2}
        y={H / 2 + cap / 2}
        textAnchor="middle"
        textLength={w}
        lengthAdjust="spacingAndGlyphs"
        fontSize={cap / ratio}
        fontWeight={weight}
        fill={color}
        stroke={stroke}
        strokeWidth={strokeWidth}
        paintOrder="stroke"
        style={{ fontFamily: FONT[font] }}
      >
        {text}
      </text>
    </svg>
  );
}

/* ----------------------------------------------------------------- basics */

export function Pic({
  src, x, y, w, h, r = 0, alt = "", shadow = true, className = "", style, onClick,
}: {
  src: string; x: number; y: number; w: number; h?: number; r?: number; alt?: string;
  shadow?: boolean; className?: string; style?: CSSProperties; onClick?: (e: React.MouseEvent) => void;
}) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      onClick={onClick}
      className={`absolute max-w-none select-none ${className}`}
      style={{
        left: x, top: y, width: w, height: h,
        rotate: r ? `${r}deg` : undefined,
        filter: shadow ? "drop-shadow(0 4px 5px rgba(70,20,55,.22))" : undefined,
        ...style,
      }}
    />
  );
}

export function Svg({
  x, y, w, h, vb, r = 0, children, className = "", style,
}: {
  x: number; y: number; w: number; h: number; vb?: string; r?: number;
  children: ReactNode; className?: string; style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute overflow-visible ${className}`}
      width={w}
      height={h}
      viewBox={vb ?? `0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      style={{ left: x, top: y, rotate: r ? `${r}deg` : undefined, ...style }}
    >
      {children}
    </svg>
  );
}

/** Freehand stroke(s) drawn in absolute screen coordinates. */
export function Stroke({ d, color = PINK, width = 2.5, opacity = 1 }: { d: string; color?: string; width?: number; opacity?: number }) {
  return (
    <svg aria-hidden className="pointer-events-none absolute left-0 top-0 overflow-visible" width="1" height="1">
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" opacity={opacity} />
    </svg>
  );
}

export function Confetti({ x, y, w = 9, h = 5, r = 0, color }: { x: number; y: number; w?: number; h?: number; r?: number; color: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute"
      style={{
        left: x, top: y, width: w, height: h, rotate: `${r}deg`, background: color,
        borderRadius: 1.5, boxShadow: "0 1px 1px rgba(60,10,50,.15)",
      }}
    />
  );
}

/* ---------------------------------------------------------------- doodles */

export function starPoints(cx: number, cy: number, R: number, r: number, n = 5) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI / n) * i - Math.PI / 2;
    const rad = i % 2 ? r : R;
    return `${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`;
  }).join(" ");
}

export function Star({
  x, y, s, fill = YELLOW, stroke = INK, sw = 1.6, r = 0, inner = 0.46,
}: { x: number; y: number; s: number; fill?: string; stroke?: string; sw?: number; r?: number; inner?: number }) {
  return (
    <Svg x={x} y={y} w={s} h={s} vb="0 0 40 40" r={r}>
      <polygon
        points={starPoints(20, 21, 19, 19 * inner)}
        fill={fill}
        stroke={stroke}
        strokeWidth={(sw * 40) / s}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function GlitterStar({ x, y, s, r = 0 }: { x: number; y: number; s: number; r?: number }) {
  const id = useSafeId();
  const specks = useMemo(() => {
    const rand = rng(7);
    const cols = ["#ffffff", "#e7c8ff", "#8b3cf7", "#c58bff", "#ff9be0", "#6a22c9"];
    return Array.from({ length: 380 }, () => ({
      x: rand() * 60, y: rand() * 60, r: 0.35 + rand() * 1.2, c: cols[Math.floor(rand() * cols.length)],
    }));
  }, []);
  const pts = starPoints(30, 31, 30, 14);
  return (
    <Svg x={x} y={y} w={s} h={s} vb="0 0 60 60" r={r}>
      <clipPath id={id}>
        <polygon points={pts} />
      </clipPath>
      <polygon points={pts} fill="#b77cf5" stroke="#d9b4ff" strokeWidth="2" strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        {specks.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.c} />
        ))}
      </g>
    </Svg>
  );
}

export function Crown({ x, y, w, r = 0 }: { x: number; y: number; w: number; r?: number }) {
  const d = "M6 33 L3 8 L14 19 L23 3 L31 19 L43 7 L40 32 Z";
  return (
    <Svg x={x} y={y} w={w} h={w * 0.86} vb="0 0 46 40" r={r}>
      <path d={d} fill="none" stroke={INK} strokeWidth="6.2" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#ffcb2e" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M8 38 Q23 35 39 37" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
      <path d="M8 38 Q23 35 39 37" fill="none" stroke="#ffcb2e" strokeWidth="2.4" strokeLinecap="round" />
    </Svg>
  );
}

export function HeartLine({ x, y, w, color = PINK, sw = 2.6, r = 0, fill = "none" }: { x: number; y: number; w: number; color?: string; sw?: number; r?: number; fill?: string }) {
  return (
    <Svg x={x} y={y} w={w} h={w} vb="0 0 40 40" r={r}>
      <path
        d="M19 35C9 28 2 21 3 13C4 6 14 3 20 11C24 3 36 3 37 12C38 20 29 29 17 36"
        fill={fill}
        stroke={color}
        strokeWidth={(sw * 40) / w}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-[fill] duration-200"
      />
    </Svg>
  );
}

export function Balloon({ x, y, w, h, shape, r = 0 }: { x: number; y: number; w: number; h: number; shape: "heart" | "round"; r?: number }) {
  const id = useSafeId();
  const colors = shape === "heart" ? ["#ffc4e6", "#ff5fb4", "#d81b7b"] : ["#eadcff", "#b183fa", "#6d32d4"];
  return (
    <Svg x={x} y={y} w={w} h={h} vb="0 0 80 92" r={r} style={{ filter: "drop-shadow(0 3px 4px rgba(70,20,55,.22))" }}>
      <radialGradient id={id} cx=".34" cy=".3" r=".8">
        <stop offset="0" stopColor={colors[0]} />
        <stop offset=".45" stopColor={colors[1]} />
        <stop offset="1" stopColor={colors[2]} />
      </radialGradient>
      {shape === "heart" ? (
        <>
          <path d="M40 84C20 69 1 52 2 29C3 12 14 3 25 4C33 4 38 10 40 17C43 9 50 3 59 4C71 5 79 15 78 30C77 54 58 70 40 84Z" fill={`url(#${id})`} />
          <path d="M36 83L40 91L45 83Z" fill={colors[2]} />
        </>
      ) : (
        <>
          <ellipse cx="40" cy="42" rx="37" ry="42" fill={`url(#${id})`} />
          <path d="M35 90L40 82L46 90Z" fill={colors[2]} />
        </>
      )}
      <path d="M14 34C14 22 20 15 29 13" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".75" />
      <circle cx="14" cy="45" r="2.6" fill="#fff" opacity=".7" />
    </Svg>
  );
}

export function Butterfly({ x, y, w, r = 0 }: { x: number; y: number; w: number; r?: number }) {
  return (
    <Svg x={x} y={y} w={w} h={w} vb="0 0 40 40" r={r}>
      <g fill="#ff63b0" stroke="#d61f74" strokeWidth=".8">
        <path d="M20 20C15 5 4 1 2 8C0 15 8 22 20 21Z" />
        <path d="M20 20C25 5 36 1 38 8C40 15 32 22 20 21Z" />
        <path d="M20 22C11 21 5 27 8 33C11 39 19 33 20 23Z" fill="#ff93c9" />
        <path d="M20 22C29 21 35 27 32 33C29 39 21 33 20 23Z" fill="#ff93c9" />
      </g>
      <path d="M20 13V32M20 14Q17 8 14 7M20 14Q23 8 26 7" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </Svg>
  );
}

export function Streamer({ x, y, w, h, r = 0, color = "#9b5cf0" }: { x: number; y: number; w: number; h: number; r?: number; color?: string }) {
  const d = "M30 2C8 6 2 16 16 20C32 25 34 33 18 36C2 40 4 50 24 52C38 54 34 62 24 66";
  return (
    <Svg x={x} y={y} w={w} h={h} vb="0 0 40 68" r={r}>
      <path d={d} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#d9bfff" strokeWidth="2" strokeLinecap="round" opacity=".8" />
    </Svg>
  );
}

export function PaperClip({ x, y, w, h, r = 0 }: { x: number; y: number; w: number; h: number; r?: number }) {
  const d = "M7 14V37C7 49 24 49 24 37V9C24 0 11 0 11 9V35C11 40 19 40 19 35V13";
  return (
    <Svg x={x} y={y} w={w} h={h} vb="0 0 30 48" r={r}>
      <path d={d} fill="none" stroke="#b81b66" strokeWidth="4" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#ff6aaa" strokeWidth="2.2" strokeLinecap="round" />
    </Svg>
  );
}

export function Tape({ x, y, w, h, r = 0, color = "rgba(255,214,92,.85)" }: { x: number; y: number; w: number; h: number; r?: number; color?: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute"
      style={{
        left: x, top: y, width: w, height: h, rotate: `${r}deg`, background: color,
        clipPath: "polygon(3% 0,97% 4%,100% 18%,96% 34%,100% 52%,95% 70%,99% 88%,96% 100%,4% 96%,0 82%,5% 64%,1% 46%,4% 28%,0 12%)",
        boxShadow: "inset 0 0 8px rgba(255,255,255,.35)",
      }}
    />
  );
}
