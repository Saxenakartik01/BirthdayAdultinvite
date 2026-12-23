import type { ReactNode } from "react";

type P = { size?: number; color?: string; className?: string; sw?: number };

const Base = ({ size = 16, color = "currentColor", className, sw = 2, children }: P & { children: ReactNode }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden
  >
    {children}
  </svg>
);

export const Calendar = (p: P) => (
  <Base {...p}>
    <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
    <path d="M7.5 13.5h.01M12 13.5h.01M16.5 13.5h.01M7.5 17.5h.01M12 17.5h.01M16.5 17.5h.01" strokeWidth="2.8" />
  </Base>
);

export const CalendarCheck = (p: P) => (
  <Base {...p}>
    <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4M7 13.5h6M7 17h4M15 17l1.6 1.5 2.6-3" />
  </Base>
);

export const Clock = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9.2" />
    <path d="M12 7v5.2l3.2 2" />
  </Base>
);

export const PinSolid = ({ size = 16, color = "currentColor", hole = "#fff" }: P & { hole?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <path d="M12 1.5c-4.6 0-8 3.4-8 7.9 0 5.8 8 13.1 8 13.1s8-7.3 8-13.1c0-4.5-3.4-7.9-8-7.9z" fill={color} />
    <circle cx="12" cy="9.3" r="3" fill={hole} />
  </svg>
);

export const PinLine = (p: P) => (
  <Base {...p}>
    <path d="M12 2.5c-4 0-7 3-7 6.8 0 4.9 7 11 7 11s7-6.1 7-11c0-3.8-3-6.8-7-6.8z" />
    <circle cx="12" cy="9.3" r="2.4" />
    <path d="M7 22h10" />
  </Base>
);

export const User = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="7.5" r="4.3" />
    <path d="M3.5 21c.5-4.5 4-7 8.5-7s8 2.500 8.500 7z" />
  </Base>
);

export const Pencil = (p: P) => (
  <Base {...p}>
    <path d="M4 20l1.2-4.8L16.6 3.8a2.4 2.4 0 013.4 3.4L8.800 18.600 4 20zM14.5 6l3.5 3.5" />
  </Base>
);

export const Send = (p: P) => (
  <Base {...p}>
    <path d="M21.5 3L2.5 10.2l7.3 3.2 3.4 8.1L21.500 3zM9.800 13.400L21.500 3" />
  </Base>
);

export const Heart = ({ size = 16, color = "currentColor", filled = false, sw = 2 }: P & { filled?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} stroke={color} strokeWidth={sw} strokeLinejoin="round" aria-hidden>
    <path d="M12 20.500C5 16 2.500 12.300 2.500 8.600 2.500 5.500 4.900 3.500 7.500 3.500c2 0 3.600 1.100 4.500 2.800.9-1.700 2.500-2.800 4.500-2.800 2.600 0 5 2 5 5.100 0 3.700-2.500 7.400-9.500 11.900z" />
  </svg>
);

export const Shuffle = (p: P) => (
  <Base {...p}>
    <path d="M3 6h3.5c5 0 5.5 12 11 12H21M3 18h3.500c2 0 3.200-1.800 4.200-4M13.500 10c1-2.200 2.200-4 4-4H21M18 3l3 3-3 3M18 15l3 3-3 3" />
  </Base>
);

export const Repeat = (p: P) => (
  <Base {...p}>
    <path d="M17 3l3.500 3.500L17 10M3.500 11V10a3.500 3.500 0 013.500-3.500h13M7 21l-3.500-3.500L7 14M20.500 13v1a3.500 3.500 0 01-3.500 3.500H4" />
  </Base>
);

export const Prev = ({ size = 16, color = "currentColor" }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden>
    <rect x="4" y="4.500" width="3.200" height="15" rx="1" />
    <path d="M20 5.500v13a1 1 0 01-1.6.8L9.600 12.800a1 1 0 010-1.600l8.800-6.500a1 1 0 011.600.8z" />
  </svg>
);

export const Next = (p: P) => (
  <span style={{ display: "inline-flex", transform: "scaleX(-1)" }}>
    <Prev {...p} />
  </span>
);

export const Play = ({ size = 16, color = "currentColor" }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden>
    <path d="M7 4.600v14.800a1 1 0 001.500.860l12-7.400a1 1 0 000-1.720l-12-7.400A1 1 0 007 4.600z" />
  </svg>
);

export const Pause = ({ size = 16, color = "currentColor" }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden>
    <rect x="5.500" y="4" width="4.500" height="16" rx="1.200" />
    <rect x="14" y="4" width="4.500" height="16" rx="1.200" />
  </svg>
);

export const Check = (p: P) => (
  <Base {...p}>
    <path d="M5 12.500l4.500 4.500L19 7" />
  </Base>
);

export const Cross = (p: P) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Base>
);

export const Chevron = ({ dir = "right", ...p }: P & { dir?: "right" | "down" | "left" }) => (
  <Base {...p}>
    {dir === "right" && <path d="M8.500 4l8 8-8 8" />}
    {dir === "left" && <path d="M15.500 4l-8 8 8 8" />}
    {dir === "down" && <path d="M4 8.500l8 8 8-8" />}
  </Base>
);
