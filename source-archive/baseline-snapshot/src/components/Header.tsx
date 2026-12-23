/* Header artwork, positioned in the 1672 × 941 storyboard coordinate space. */
import { GlitterStar, HeartLine, Letters, PINK, Stroke, Tape, Torn } from "./art";

export function CornerArt() {
  return (
    <>
      <Torn x={-26} y={-18} w={112} h={92} r={-11} fill="#eadcfb" grid="#b79cf0" seed={61} amp={3} />
      <GlitterStar x={70} y={9} s={70} r={-9} />
    </>
  );
}

export function Logo() {
  return (
    <>
      <h1 className="sr-only">The Party Club</h1>
      {/* pink scribble that loops around CLUB */}
      <Stroke
        d="M437 41C478 31 501 40 499 55C497 78 455 103 394 118C330 133 285 130 289 112C291 103 300 96 312 91"
        width={3.2}
      />
      <Letters text="THE" cx={203} cy={27} w={39} cap={23} r={-10} />
      <Letters text="PARTY" cx={261} cy={70} w={213} cap={59} r={-10} />
      <Letters text="CLUB" cx={395} cy={90} w={163} cap={48} r={-10} />
      <Stroke d="M277 93V115M267 98L287 110M287 98L267 110" width={2.6} />
      <Stroke d="M357 32l3 -12M367 37l10 -10M371 49l12 -3" width={2.8} />
    </>
  );
}

export function NoteCard() {
  return (
    <>
      <Torn x={522} y={17} w={347} h={79} r={-4} fill="#efe2d2" seed={62} amp={4.5} step={9} />
      <Letters text="BIRTHDAY INVITATION WEBSITE" cx={699} cy={37} w={283} cap={16.5} r={-4} font="riot" />
      <Letters text="UI/UX STORYBOARD" cx={649.5} cy={66} w={183} cap={16.5} r={-4} font="riot" />
      <Tape x={812} y={68} w={92} h={33} r={-41} />
    </>
  );
}

export function Tagline() {
  return (
    <>
      <Letters text="A FUN, INTERACTIVE & MEMORABLE" cx={1117} cy={34} w={325} cap={16.5} r={-4.8} font="riot" />
      <Letters text="BIRTHDAY EXPERIENCE" cx={1119} cy={60} w={208} cap={16.5} r={-4.8} font="riot" />
      <Stroke d="M1085 86C1128 78 1186 71 1239 69" width={2.8} />
      <HeartLine x={1258} y={36} w={45} sw={3} r={9} color={PINK} />
    </>
  );
}
