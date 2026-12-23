import { lazy, Suspense } from "react";
import Hero from "../screens/Hero";
import Intro from "../screens/Intro";
import { SCREENS } from "../data/party";
import { FONT, INK, PINK } from "./art";
import { Chevron } from "./icons";

const Details = lazy(() => import("../screens/Details"));
const Fun = lazy(() => import("../screens/Fun"));
const RsvpScreen = lazy(() => import("../screens/RsvpScreen"));

const COMPONENTS = [Intro, Hero, Details, Fun, RsvpScreen];

export function ScreenContent({ index }: { index: number }) {
  const C = COMPONENTS[index];
  if (index <= 1) return <C />;
  return (
    <Suspense fallback={<div className="paper h-full w-full" />}>
      <C />
    </Suspense>
  );
}

/** "SCREEN 0X  >  TITLE / SUBTITLE" caption used under every phone. */
export function ScreenLabel({ index, onClick }: { index: number; onClick?: () => void }) {
  const s = SCREENS[index];
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      {...(onClick ? { type: "button" as const, onClick, title: "Preview this screen" } : {})}
      className={`label group relative block h-[44px] w-[300px] text-left ${onClick ? "cursor-pointer" : ""}`}
      style={{ color: INK }}
    >
      <span
        className="absolute left-0 top-[6px] flex h-[31px] w-[100px] items-center justify-center rounded-full text-[14px] tracking-[.3px] text-white transition-transform group-hover:scale-105"
        style={{ background: PINK, fontFamily: FONT.strike }}
      >
        SCREEN 0{index + 1}
      </span>
      <span className="absolute left-[111px] top-[5px] transition-transform group-hover:translate-x-[3px]">
        <Chevron size={20} sw={2.4} />
      </span>
      <span
        className={`absolute left-[140px] whitespace-nowrap text-[15.6px] leading-[19.5px] ${s.label ? "top-0" : "top-[12px]"}`}
        style={{ fontFamily: FONT.riot }}
      >
        {s.label && (
          <>
            {s.label}
            <br />
          </>
        )}
        {s.sub}
      </span>
    </Tag>
  );
}
