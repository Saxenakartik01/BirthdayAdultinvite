import bed from "../assets/bed.webp";
import lily from "../assets/lily.webp";
import portrait from "../assets/portrait.webp";
import { Crown, FONT, HeartLine, INK, Letters, Pic, PINK, starPoints, Stroke, Svg, Tape, Torn, useSafeId } from "../components/art";
import { Chevron } from "../components/icons";
import { PARTY } from "../data/party";
import { confettiFrom } from "../lib/effects";
import { useParty } from "../state/PartyContext";

function Sticker() {
  const id = useSafeId();
  return (
    <svg
      className="absolute cursor-pointer overflow-visible transition-transform hover:scale-105"
      style={{ left: 189, top: 331, filter: "drop-shadow(0 3px 5px rgba(70,20,55,.25))" }}
      width="121"
      height="121"
      viewBox="0 0 120 120"
      role="img"
      aria-label="Let's celebrate"
      onClick={(e) => confettiFrom(e.currentTarget, 60)}
    >
      <circle cx="60" cy="60" r="60" fill="#efbdf2" />
      <path id={id} d="M60 60m-43.500 0a43.500 43.500 0 1 1 87 0a43.500 43.500 0 1 1-87 0" fill="none" />
      <g className="spin-slow">
        <text fontSize="13.4" fill={INK} style={{ fontFamily: FONT.strike }}>
          <textPath href={`#${id}`} textLength="271" lengthAdjust="spacing">
            LET’S CELEBRATE • LET’S CELEBRATE •
          </textPath>
        </text>
      </g>
      <polygon points={starPoints(60, 61, 20, 9)} fill="#3b1041" />
    </svg>
  );
}

export default function Hero() {
  const { go } = useParty();

  return (
    <div className="paper absolute inset-0">
      {/* collage background */}
      <Torn x={-14} y={190} w={342} h={495} fill="#ff3d8b" amp={4} step={9} seed={21} />
      <Torn x={-22} y={-12} w={78} h={112} r={11} fill="#ff8a2a" seed={22} amp={3} />
      <Torn x={-14} y={112} w={46} h={96} r={-5} fill="#ffd0e3" grid="#fff" seed={29} />
      <Torn x={262} y={-10} w={64} h={76} r={-7} fill="#e5d3fb" grid="#c4a3f0" seed={23} />
      <Torn x={29} y={14} w={262} h={142} r={-6} fill="#fffaf6" amp={4} seed={24} />
      <Torn x={262} y={272} w={66} h={84} r={-9} fill="#ff983a" seed={25} amp={3} />
      <Torn x={176} y={196} w={108} h={74} r={8} fill="#ff9dc9" seed={30} />
      <Torn x={66} y={192} w={188} h={150} r={-4} fill="#d9b8f6" seed={26} amp={4} />
      <Torn x={-20} y={428} w={80} h={80} r={14} fill="#d6b0f5" seed={31} />

      {/* polaroid frame behind the portrait */}
      <div
        className="absolute bg-white p-[9px] shadow-[0_3px_8px_rgba(80,10,50,.25)]"
        style={{ left: 22, top: 237, width: 186, height: 190, rotate: "-9deg" }}
      >
        <div className="h-full w-full" style={{ background: "linear-gradient(150deg,#f6d9ec,#e8c8f3)" }} />
      </div>

      <Pic
        src={portrait}
        x={42}
        y={183}
        w={208}
        h={402}
        alt="The birthday girl"
        style={{ filter: "drop-shadow(0 3px 6px rgba(70,10,50,.22))" }}
      />

      {/* headline */}
      <Letters text="IT’S MY" cx={133} cy={54} w={150} cap={45} r={-6} />
      <Letters text="BIRTHDAY!" cx={155} cy={108} w={264} cap={63} r={-6} color={PINK} />
      <Crown x={228} y={17} w={51} r={9} />
      <Stroke d="M34 151C92 139 172 133 253 131" width={4} />
      <Stroke d="M70 156C120 149 165 145 214 143" width={1.8} />

      {/* name tag */}
      <Torn x={46} y={154} w={222} h={44} r={-6} fill="#ffe376" seed={27} />
      <Letters text={PARTY.name} cx={156} cy={175.5} w={Math.min(190, PARTY.name.length * 12.7)} cap={22} r={-6} font="riot" />
      <Stroke d="M262 146l5 -9M269 154l11 -5M269 164l10 1" color={INK} width={1.8} />

      <HeartLine x={238} y={247} w={43} color="#4a1259" sw={2.4} r={-10} />
      <Sticker />

      {/* handwritten note */}
      <Torn x={6} y={521} w={172} h={90} r={-10} fill="#fffaf3" seed={28} amp={3}>
        <p className="m-0 whitespace-nowrap pt-[9px] pl-[21px] text-[16.2px] leading-[22px]" style={{ fontFamily: FONT.hand }}>
          Another year.
          <br />
          More memories.
          <br />
          More madness.
        </p>
      </Torn>
      <Stroke d="M63 614C92 605 118 599 149 595" width={2} />

      <Pic src={lily} x={-5} y={420} w={110} h={107} r={-16} alt="Pink lily" />

      {/* mini polaroid */}
      <div
        className="absolute bg-[#fffdfa] shadow-[0_4px_10px_rgba(80,10,50,.3)] transition-transform hover:scale-105"
        style={{ left: 158, top: 466, width: 137, height: 147, rotate: "8deg" }}
      >
        <img src={bed} alt="Candid bedroom photo" draggable={false} className="absolute left-[7px] top-[7px] h-[118px] w-[123px] object-cover" />
      </div>
      <Tape x={246} y={458} w={36} h={15} r={32} color="rgba(255,190,215,.85)" />

      <Svg x={236} y={602} w={90} h={76} r={-8}>
        <path d="M2 8L86 2L90 74L6 76Z" fill="#fff" opacity=".96" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${6 + i * 8} 4V74M3 ${10 + i * 7}H88`} stroke="#ffb3d1" strokeWidth=".8" />
        ))}
      </Svg>

      {/* scroll cue */}
      <button
        type="button"
        aria-label="Go to party details"
        onClick={() => go(2)}
        className="absolute flex cursor-pointer items-center justify-center rounded-full border-[2.2px] bg-white shadow-md transition-transform hover:scale-110"
        style={{ left: 137, top: 606, width: 38, height: 38, borderColor: PINK, color: PINK }}
      >
        <Chevron dir="down" size={18} sw={3} className="nudge" />
      </button>
    </div>
  );
}
