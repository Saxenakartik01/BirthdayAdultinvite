import { useEffect, useRef } from "react";
import gift from "../assets/gift-yellow.webp";
import { Crown, FONT, INK, Letters, PaperClip, Pic, PINK, Star, Stroke, Svg, Torn } from "../components/art";
import { Calendar, CalendarCheck, Clock, PinLine, PinSolid } from "../components/icons";
import { PARTY } from "../data/party";
import { confettiFrom, directionsUrl, saveTheDate } from "../lib/effects";
import { useCountdown, useParty } from "../state/PartyContext";

const BARS = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 1, 2, 2, 1, 1, 3, 2, 1];

function Ticket() {
  const row = (top: number, left: number, label: string, value: string[]) => (
    <div className="absolute whitespace-nowrap" style={{ top, left }}>
      <div className="text-[8px] font-bold leading-[9px] tracking-[.3px]">{label}</div>
      {value.map((v) => (
        <div key={v} className="text-[10.8px] font-semibold leading-[14.5px]">
          {v}
        </div>
      ))}
    </div>
  );
  const line = (top: number) => <span className="absolute left-[17px] right-[38px] h-px bg-[#d9c6d0]" style={{ top }} />;

  return (
    <Torn x={36} y={148} w={260} h={219} r={-2} fill="#fffcf8" amp={1.8} step={5} seed={31}>
      <div className="absolute inset-0 text-[#2b0a2e]" style={{ fontFamily: FONT.body }}>
        <span className="absolute inset-[7px] border border-[#ecdbe2]" />
        <div className="absolute left-[24px] top-[10px] w-[180px] text-center text-[9.6px] font-semibold leading-[11.5px] tracking-[1.1px]">
          - THE BIRTHDAY {PARTY.shortName} -
          <br />
          CELEBRATION
        </div>
        <Star x={14} y={22} s={18} fill={PINK} stroke="#7a1141" sw={1.3} r={-8} />
        <Star x={190} y={9} s={17} fill="#f0285f" stroke="#7a1141" sw={1.3} r={10} />
        <span className="absolute left-[17px] right-[38px] top-[47px] h-px bg-[#d9c6d0]" />

        <span className="absolute" style={{ left: 24, top: 61, color: PINK }}>
          <Calendar size={22} sw={1.9} />
        </span>
        {row(56, 64, "DATE", [PARTY.dateLabel])}
        {line(88)}
        <span className="absolute" style={{ left: 26, top: 97, color: PINK }}>
          <Clock size={22} />
        </span>
        {row(93, 65, "TIME", [PARTY.timeLabel])}
        {line(124)}
        <span className="absolute" style={{ left: 27, top: 134 }}>
          <PinSolid size={23} color={PINK} />
        </span>
        {row(130, 67, "VENUE", [PARTY.venue])}
        {line(161)}
        <span className="absolute" style={{ left: 31, top: 174, color: PINK }}>
          <PinLine size={22} />
        </span>
        {row(166, 70, "ADDRESS", PARTY.address)}

        {/* barcode */}
        <svg className="absolute" style={{ left: 234, top: 45 }} width="19" height="122" aria-hidden>
          {BARS.reduce<{ y: number; els: React.ReactNode[] }>(
            (acc, w, i) => {
              acc.els.push(<rect key={i} x="0" y={acc.y} width="19" height={w * 1.1} fill={INK} />);
              acc.y += w * 1.1 + 1.6;
              return acc;
            },
            { y: 0, els: [] },
          ).els}
        </svg>
      </div>
    </Torn>
  );
}

function Countdown() {
  const t = useCountdown();
  const boxes = [
    { v: t.days, l: "DAYS", x: 39, w: 55, bg: PINK, fg: "#fff" },
    { v: t.hours, l: "HOURS", x: 99, w: 57, bg: "#ff7a2b", fg: "#fff" },
    { v: t.minutes, l: "MINUTES", x: 161, w: 58, bg: "#9649f2", fg: "#fff" },
    { v: t.seconds, l: "SECONDS", x: 224, w: 60, bg: "#ffdf5e", fg: INK },
  ];
  return (
    <>
      {boxes.map((b) => (
        <div
          key={b.l}
          className="absolute flex flex-col items-center justify-center rounded-[9px]"
          style={{ left: b.x, top: 420, width: b.w, height: 61, background: b.bg, color: b.fg, boxShadow: "0 2px 4px rgba(80,20,60,.22), inset 0 0 0 1px rgba(43,10,46,.16)" }}
        >
          <span className="text-[27px] leading-[29px] tabular-nums" style={{ fontFamily: FONT.strike }}>
            {String(b.v).padStart(2, "0")}
          </span>
          <span className="text-[8px] font-bold leading-[11px] tracking-[.2px]" style={{ fontFamily: FONT.body }}>
            {b.l}
          </span>
        </div>
      ))}
    </>
  );
}

export default function Details() {
  const { surprise, go } = useParty();
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!surprise.open || !card.current) return;
    // only the visible copy of this screen fires confetti
    const el = card.current;
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + 12);
    if (hit && el.contains(hit)) confettiFrom(el, 80);
  }, [surprise.open]);

  return (
    <div className="paper paper-pink absolute inset-0">
      <Torn x={-16} y={-14} w={84} h={118} r={-6} fill="#ffc7de" grid="#fff" seed={32} />
      <Torn x={-18} y={520} w={60} h={110} r={6} fill="#fff6ee" seed={38} />
      <Torn x={24} y={5} w={272} h={140} r={-6} fill="#fffaf7" amp={4} seed={33} />
      <Torn x={-22} y={112} w={64} h={60} r={-11} fill="#ff9436" seed={34} />
      <Torn x={262} y={112} w={70} h={136} r={3} fill="#ffc2dc" grid="#fff" seed={35} />
      <Torn x={-24} y={622} w={72} h={66} r={9} fill="#dcc5f8" grid="#c19ff0" seed={36} />
      <Torn x={256} y={636} w={80} h={48} r={-10} fill="#ff9cc6" seed={37} />

      <Letters text="LET’S MAKE" cx={125} cy={35} w={170} cap={31} r={-6} />
      <Letters text="SOME" cx={90} cy={69.5} w={71} cap={25} r={-6} />
      <Letters text="MEMORIES!" cx={161} cy={108} w={242} cap={45} r={-6} color={PINK} />
      <Star x={244} y={16} s={34} fill={PINK} stroke={INK} sw={1.8} r={11} />

      <Ticket />
      <PaperClip x={260} y={119} w={26} h={45} r={36} />

      <Crown x={19} y={381} w={34} r={-18} />
      <div
        className="absolute flex items-center justify-center rounded-[7px] text-[14.2px] text-white"
        style={{ left: 79, top: 385, width: 163, height: 25, background: PINK, fontFamily: FONT.strike, rotate: "-1deg" }}
      >
        THE COUNTDOWN
      </div>
      <Countdown />

      <button
        type="button"
        onClick={(e) => {
          saveTheDate();
          confettiFrom(e.currentTarget, 40);
        }}
        className="btn-pop absolute flex cursor-pointer items-center gap-[11px] rounded-[16px] pl-[14px] text-left text-white"
        style={{ left: 18, top: 496, width: 131, height: 46, background: "#4b1647", boxShadow: "0 3px 6px rgba(60,10,50,.3)" }}
      >
        <CalendarCheck size={24} sw={1.9} />
        <span className="text-[13.4px] leading-[14px]" style={{ fontFamily: FONT.strike }}>
          SAVE
          <br />
          THE DATE
        </span>
      </button>
      <a
        href={directionsUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-pop absolute flex cursor-pointer items-center gap-[9px] rounded-[20px] pl-[15px] text-left text-white"
        style={{ left: 163, top: 495, width: 133, height: 46, background: PINK, boxShadow: "0 3px 6px rgba(190,20,90,.3)" }}
      >
        <PinSolid size={25} color="#fff" hole={PINK} />
        <span className="text-[13.4px] leading-[14px]" style={{ fontFamily: FONT.strike }}>
          GET
          <br />
          DIRECTIONS
        </span>
      </a>

      {/* surprise gift */}
      <button
        type="button"
        aria-label="Open your little birthday surprise"
        onClick={() => surprise.set(true)}
        className="gift-hover absolute cursor-pointer"
        style={{ left: 49, top: 545, width: 116, height: 115 }}
      >
        <Pic src={gift} x={0} y={0} w={116} h={115} alt="Yellow gift box with purple bow" />
      </button>
      <Star x={20} y={560} s={23} fill="#ffd748" stroke="#e8a50c" r={-12} />
      <Stroke d="M39 591l-9 -5M41 604l-11 1" color="#f4b41a" width={2} />

      <div className="tap pointer-events-none absolute" style={{ left: 141, top: 601 }}>
        <Svg x={0} y={0} w={46} h={52} vb="0 0 44 50" r={-24}>
          <path
            d="M13.500 3.500c2.500 0 4 1.800 4 4.200v13.800l1.300-.3c.8-2.200 5-2.300 5.900 0 1.400-1.800 5.100-1.500 5.600 1 1.700-1.700 6-1 6 2.500v8.800c0 8.700-5.300 14.500-13.500 14.500-6 0-9-2.400-12.400-7.500L4 31.500c-1.500-2.400-.8-4.400.9-5.100 1.600-.7 3.200 0 4.600 1.600V7.700c0-2.400 1.500-4.200 4-4.200z"
            fill="#fff"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M18 31v8M24.500 31v8M30.500 31v8" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </Svg>
      </div>
      <Stroke d="M142 601l-5 -8M150 597l0 -9M135 610l-9 -3" color={INK} width={1.8} />

      <p
        className="absolute m-0 text-center text-[13.6px] font-bold uppercase leading-[19px]"
        style={{ left: 196, top: 564, width: 104, rotate: "-9deg", fontFamily: FONT.hand }}
      >
        A little
        <br />
        birthday
        <br />
        surprise
        <br />
        for you!
      </p>
      <Stroke d="M268 646C276 642 284 641 292 643" color={INK} width={1.4} />

      {surprise.open && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#2b0a2e]/55" onClick={() => surprise.set(false)}>
          <div ref={card} className="pop-in relative w-[250px] rounded-[18px] border-2 border-[#2b0a2e] bg-[#fff8f1] px-[20px] pb-[18px] pt-[16px] text-center" onClick={(e) => e.stopPropagation()}>
            <img src={gift} alt="" className="bounce mx-auto h-[86px] w-[86px]" />
            <h3 className="m-0 mt-[8px] text-[27px] leading-[30px]" style={{ fontFamily: FONT.strike, color: PINK }}>
              SURPRISE!
            </h3>
            <p className="m-0 mt-[6px] text-[15px] leading-[21px]" style={{ fontFamily: FONT.hand }}>
              {PARTY.surprise}
            </p>
            <button
              type="button"
              onClick={() => {
                surprise.set(false);
                go(3);
              }}
              className="btn-pop mt-[12px] cursor-pointer rounded-full px-[22px] py-[8px] text-[15px] text-white"
              style={{ background: PINK, fontFamily: FONT.strike }}
            >
              LET’S HAVE SOME FUN →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
