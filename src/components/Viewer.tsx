import { useEffect } from "react";
import { SCREENS } from "../data/party";
import { FONT, PINK } from "./art";
import { Chevron, Cross } from "./icons";
import { Phone, PHONE_H, PHONE_W } from "./Phone";
import { ScreenContent } from "./ScreenContent";

interface Props {
  index: number;
  width: number;
  height: number;
  onChange: (i: number) => void;
  onClose: () => void;
}

/** Full-height, interactive preview of a single screen — the "live" invitation. */
export function Viewer({ index, width, height, onChange, onClose }: Props) {
  const scale = Math.min((height - 86) / PHONE_H, (width - 160) / PHONE_W, 1.7);
  const last = SCREENS.length - 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName);
      if (e.key === "Escape") onClose();
      if (typing) return;
      if (e.key === "ArrowRight" && index < last) onChange(index + 1);
      if (e.key === "ArrowLeft" && index > 0) onChange(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, last, onChange, onClose]);

  const arrow = (dir: "left" | "right", disabled: boolean, to: number) => (
    <button
      type="button"
      aria-label={dir === "left" ? "Previous screen" : "Next screen"}
      disabled={disabled}
      onClick={() => onChange(to)}
      className="btn-pop flex h-[48px] w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#2b0a2e] bg-[#fff8f1] text-[#2b0a2e] shadow-lg disabled:pointer-events-none disabled:opacity-25"
    >
      <Chevron dir={dir} size={22} sw={3} />
    </button>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screen ${index + 1} preview`}
      className="fade-in fixed inset-0 z-[100] flex flex-col items-center justify-center gap-[12px] bg-[#2b0a2e]/80 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close preview"
        onClick={onClose}
        className="btn-pop absolute right-[18px] top-[16px] flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full text-white"
        style={{ background: PINK }}
      >
        <Cross size={20} sw={3} />
      </button>

      <div className="flex items-center gap-[18px]" onClick={(e) => e.stopPropagation()}>
        {arrow("left", index === 0, index - 1)}
        <div style={{ width: PHONE_W * scale, height: PHONE_H * scale }}>
          <div className="origin-top-left" style={{ transform: `scale(${scale})`, width: PHONE_W, height: PHONE_H }}>
            <div key={index} className="slide-in">
              <Phone index={index} onClose={onClose}>
                <ScreenContent index={index} />
              </Phone>
            </div>
          </div>
        </div>
        {arrow("right", index === last, index + 1)}
      </div>

      <div className="flex items-center gap-[14px] text-white" onClick={(e) => e.stopPropagation()}>
        <span className="text-[13px] tracking-[.5px]" style={{ fontFamily: FONT.strike }}>
          SCREEN 0{index + 1} · {SCREENS[index].sub}
        </span>
        <span className="flex gap-[6px]">
          {SCREENS.map((s, i) => (
            <button
              key={s.sub}
              type="button"
              aria-label={`Go to screen ${i + 1}`}
              onClick={() => onChange(i)}
              className="h-[8px] cursor-pointer rounded-full transition-all"
              style={{ width: i === index ? 22 : 8, background: i === index ? PINK : "rgba(255,255,255,.5)" }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
