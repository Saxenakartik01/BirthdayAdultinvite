import { useState } from "react";
import cake from "../assets/cake.webp";
import camera from "../assets/camera.webp";
import disco from "../assets/disco.webp";
import {
  Balloon, Butterfly, Confetti, Crown, FONT, HeartLine, Letters, ORANGE, Pic, PINK, PURPLE,
  Star, Streamer, Stroke, Tape, Torn, YELLOW,
} from "../components/art";
import { Chevron } from "../components/icons";
import { confettiFrom, playCameraClick } from "../lib/effects";
import { useParty } from "../state/PartyContext";

const CONFETTI: [number, number, number, number, number, string][] = [
  [17, 23, 15, 8, 48, PURPLE], [9, 52, 8, 18, 34, "#ffd23f"], [148, 17, 10, 6, -32, "#ff6fae"],
  [186, 6, 13, 7, 24, "#ffd23f"], [212, 47, 6, 11, 40, ORANGE], [296, 118, 7, 11, 28, PURPLE],
  [290, 142, 11, 7, -40, "#ffd23f"], [301, 300, 6, 13, 32, "#ff6fae"], [16, 398, 19, 9, 34, ORANGE],
  [10, 376, 24, 7, 42, PURPLE], [190, 409, 8, 6, 12, "#ff6fae"], [122, 528, 17, 6, -18, "#ffc93a"],
  [172, 536, 6, 6, 0, "#ff6fae"], [293, 522, 11, 5, 52, ORANGE], [100, 648, 16, 5, -14, PURPLE],
  [28, 336, 5, 10, -24, "#ffd23f"], [260, 530, 5, 5, 0, PURPLE], [118, 98, 6, 6, 20, "#ff6fae"],
];

const CANDLES = [
  { left: "32.5%", top: "7%", delay: "0s" },
  { left: "50%", top: "4.5%", delay: "0.18s" },
  { left: "67%", top: "7%", delay: "0.32s" },
];

export default function Intro() {
  const { go, player } = useParty();
  const [blown, setBlown] = useState(false);
  const [puffKey, setPuffKey] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [heartFilled, setHeartFilled] = useState(false);

  const handleCakeTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!blown) {
      setBlown(true);
      setPuffKey((k) => k + 1);
      confettiFrom(e.currentTarget, 50);
    } else {
      setBlown(false);
    }
  };

  return (
    <div className="paper absolute inset-0">
      {/* paper scraps along the bottom */}
      <Torn x={-16} y={622} w={128} h={64} r={5} fill="#ffc9de" grid="#fff" seed={11} />
      <Torn x={212} y={616} w={122} h={70} r={-7} fill="#dfcaf8" grid="#c6a7f1" seed={12} />
      <Torn x={-12} y={652} w={335} h={30} r={1.2} fill="#ff93c0" seed={13} amp={3} />

      {CONFETTI.map(([x, y, w, h, r, c], i) => (
        <Confetti key={i} x={x} y={y} w={w} h={h} r={r} color={c} />
      ))}

      <span aria-hidden className="absolute w-px bg-[#8b7288]" style={{ left: 261.5, top: 0, height: 30 }} />
      <Pic src={disco} x={225} y={26} w={74} h={81} alt="Disco ball" className="sway origin-top" />

      <button
        type="button"
        aria-label={blown ? "Relight birthday candles" : "Tap to blow out birthday candles"}
        onClick={handleCakeTap}
        className="group absolute cursor-pointer transition-transform hover:scale-[1.04] active:scale-[0.97]"
        style={{ left: 5, top: 17, width: 134, height: 146 }}
      >
        <img
          src={cake}
          alt="Pink birthday cake with candles"
          draggable={false}
          className="h-full w-full object-contain"
          style={{ filter: "drop-shadow(0 4px 5px rgba(70,20,55,.22))" }}
        />
        {CANDLES.map((c, idx) => (
          <span key={idx} className="pointer-events-none absolute" style={{ left: c.left, top: c.top }}>
            {/* lit flame glow */}
            <span
              className="candle-flicker absolute left-0 top-0 h-[18px] w-[14px] rounded-full transition-opacity duration-200"
              style={{
                opacity: blown ? 0 : 1,
                animationDelay: c.delay,
                background: "radial-gradient(circle, rgba(255,245,150,.85) 0%, rgba(255,165,40,.45) 55%, transparent 100%)",
              }}
            />
            {/* cover baked-in flame when blown out */}
            <span
              className="absolute left-0 top-0 h-[15px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fbf4ed] transition-opacity duration-200"
              style={{ opacity: blown ? 1 : 0 }}
            />
            {/* rising smoke wisp */}
            {blown && (
              <span
                key={`smoke-${puffKey}-${idx}`}
                className="smoke-rise absolute left-0 top-[-2px] h-[10px] w-[10px] rounded-full bg-[#b9a8b8]/70 blur-[2px]"
                style={{ animationDelay: `${idx * 0.08}s` }}
              />
            )}
          </span>
        ))}
        {blown && puffKey > 0 && (
          <svg
            key={`puff-${puffKey}`}
            viewBox="0 0 60 22"
            width="54"
            height="20"
            aria-hidden
            className="puff-whoosh pointer-events-none absolute left-[22px] top-[-2px]"
          >
            <path d="M4 12C16 12 24 6 34 6C40 6 42 10 37 12" fill="none" stroke="#b9a8b8" strokeWidth="2" strokeLinecap="round" />
            <path d="M10 17C22 17 32 14 48 15" fill="none" stroke="#d4c5d2" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        )}
      </button>
      <Crown x={172} y={95} w={47} r={-6} />

      {/* headline */}
      <Torn x={62} y={142} w={177} h={100} r={-6} amp={4} seed={2} />
      <Letters text="HEY!" cx={150} cy={193} w={162} cap={78} r={-6} />
      <Torn x={52} y={229} w={201} h={66} r={-5} fill={PINK} amp={3} seed={3} />
      <Letters text="YOU’RE" cx={152} cy={261.5} w={170} cap={48} r={-5} color="#fff" />
      <Torn x={27} y={285} w={267} h={74} r={-5} fill="#ffe36b" amp={3} seed={4} />
      <Letters text="INVITED!" cx={160} cy={321} w={247} cap={59} r={-5} />

      <Star x={238} y={170} s={33} r={12} fill="#ffd84a" stroke="#f0ae12" />
      <Butterfly x={257} y={152} w={36} r={18} />
      <Streamer x={-2} y={198} w={38} h={66} r={4} />

      <button
        type="button"
        aria-label={heartFilled ? "Unfill heart" : "Fill heart with colour"}
        aria-pressed={heartFilled}
        onClick={() => setHeartFilled((v) => !v)}
        className="btn-pop absolute cursor-pointer"
        style={{ left: 131, top: 370, width: 38, height: 38 }}
      >
        <HeartLine x={0} y={0} w={38} r={-8} fill={heartFilled ? PINK : "none"} />
      </button>

      {/* balloons */}
      <Stroke d="M237 446C229 478 252 498 234 536S230 566 222 576" color="#8b6f86" width={1} />
      <Stroke d="M281 490C268 512 286 532 262 556S254 576 249 584" color="#8b6f86" width={1} />
      <div className="float-slow">
        <Balloon x={197} y={357} w={81} h={93} shape="heart" r={-8} />
      </div>
      <div className="float-slower">
        <Balloon x={251} y={417} w={62} h={73} shape="round" r={11} />
      </div>

      {/* note */}
      <Torn x={39} y={426} w={181} h={62} r={-6} amp={2.5} seed={5} fill="#fffaf3">
        <p
          className="m-0 whitespace-nowrap pt-[9px] pl-[21px] text-[15.2px] leading-[21px]"
          style={{ fontFamily: FONT.hand }}
        >
          Something special
          <br />
          is about to happen...
        </p>
      </Torn>
      <Tape x={17} y={414} w={48} h={19} r={-38} color="rgba(255,180,60,.82)" />

      <button
        type="button"
        aria-label="Take a photo"
        onClick={() => {
          playCameraClick();
          setFlashKey((k) => k + 1);
        }}
        className="btn-pop absolute cursor-pointer"
        style={{ left: 6, top: 503, width: 80, height: 57, rotate: "-13deg" }}
      >
        <img
          src={camera}
          alt="Vintage camera"
          draggable={false}
          className="h-full w-full object-contain"
          style={{ filter: "drop-shadow(0 4px 5px rgba(70,20,55,.22))" }}
        />
        {flashKey > 0 && (
          <span
            key={flashKey}
            aria-hidden
            className="camera-flash pointer-events-none absolute left-[62%] top-[24%] h-[34px] w-[34px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,.98) 0%, rgba(255,245,180,.7) 45%, transparent 75%)" }}
          />
        )}
      </button>
      <Star x={188} y={491} s={39} r={12} fill="#ffb4c6" stroke="#f03462" sw={2} />

      {/* CTA */}
      <button
        type="button"
        onClick={(e) => {
          player.play();
          confettiFrom(e.currentTarget, 110);
          window.setTimeout(() => go(1), 120);
        }}
        className="btn-pop absolute flex cursor-pointer items-center justify-center rounded-full"
        style={{ left: 45, top: 553, width: 226, height: 52, background: PINK, boxShadow: "0 3px 0 #b5125a, 0 7px 13px rgba(190,20,90,.32)" }}
      >
        <span className="pointer-events-none absolute inset-[4px] rounded-full border-[1.6px] border-white/90" />
        <span
          className="flex items-center gap-[7px] text-[20px] leading-none text-white"
          style={{ fontFamily: FONT.strike, transform: "skewX(-5deg)" }}
        >
          OPEN THE PARTY
          <Chevron size={18} sw={3} />
        </span>
      </button>
      <Stroke d="M280 564l11 -11M283 577l15 -3M280 590l11 7" width={2.6} />
      <Stroke d="M36 591l-13 3M39 603l-11 10M33 577l-9 -4" width={2.6} />
      <Stroke d="M236 126l7 -9M244 132l11 -5" color={YELLOW} width={2.5} />
    </div>
  );
}
