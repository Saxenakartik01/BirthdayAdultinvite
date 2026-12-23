import cakePhoto from "../assets/cake-photo.webp";
import disco from "../assets/disco.webp";
import lily from "../assets/lily.webp";
import { FONT, INK, Letters, ORANGE, Pic, PINK, PURPLE, Star, Stroke, Tape, Torn, useSafeId } from "../components/art";
import { Check, Cross, Pencil, Send, User } from "../components/icons";
import { confettiFrom } from "../lib/effects";
import { useParty } from "../state/PartyContext";

export default function RsvpScreen() {
  const { rsvp, go } = useParty();
  const id = useSafeId();

  const choiceStyle = (mine: "yes" | "no") => ({
    outline: rsvp.choice === mine ? `3px solid ${mine === "yes" ? PINK : PURPLE}` : "3px solid transparent",
    outlineOffset: 2,
    opacity: rsvp.choice && rsvp.choice !== mine ? 0.55 : 1,
  });

  return (
    <form
      noValidate
      className="paper absolute inset-0"
      onSubmit={(e) => {
        e.preventDefault();
        const button = (e.nativeEvent as SubmitEvent).submitter;
        if (rsvp.submit() && button) confettiFrom(button, rsvp.choice === "yes" ? 140 : 30);
      }}
    >
      <Torn x={-22} y={-16} w={66} h={82} r={13} fill="#ff8a2b" seed={51} amp={3} />
      <Torn x={204} y={-18} w={130} h={86} r={-5} fill="#ffc3dc" grid="#fff" seed={52} />
      <Torn x={276} y={60} w={52} h={140} r={3} fill="#e2ccfa" seed={53} />
      <Torn x={6} y={12} w={190} h={193} r={-6} fill="#fffaf6" amp={4} seed={54} />
      <Torn x={-24} y={180} w={44} h={60} r={-12} fill="#ff9cc6" seed={55} />

      {/* cake polaroid */}
      <div
        className="absolute bg-[#fffdfa] shadow-[0_4px_10px_rgba(80,10,50,.28)]"
        style={{ left: 157, top: 54, width: 140, height: 147, rotate: "9deg" }}
      >
        <img src={cakePhoto} alt="Birthday cake with candles" draggable={false} className="absolute left-[8px] top-[8px] h-[121px] w-[124px] object-cover" />
      </div>
      <Tape x={201} y={44} w={52} h={19} r={-6} color="rgba(255,111,170,.78)" />
      <Stroke d="M278 46l6 -10M287 53l10 -6M289 64l11 1" width={2.2} />
      {/* headline */}
      <Letters text="SO..." cx={88} cy={44} w={80} cap={33} r={-6} />
      <Letters text="CAN WE" cx={79} cy={81} w={121} cap={33} r={-6} />
      <Letters text="COUNT" cx={84} cy={120} w={106} cap={38} r={-6} color={PINK} />
      <Letters text="YOU IN?" cx={93} cy={163} w={154} cap={41} r={-6} />
      <Stroke d="M22 207C64 195 122 190 176 188" color={ORANGE} width={3.4} />
      <Stroke d="M36 213C76 205 118 200 160 198" color={PURPLE} width={1.8} />

      <Star x={156} y={187} s={25} fill="#ffdc4a" stroke={INK} sw={1.4} r={-8} />
      <Star x={16} y={122} s={21} fill="#ff5ea3" stroke="#d61f70" r={10} />

      {/* yes / no */}
      <button
        type="button"
        aria-pressed={rsvp.choice === "yes"}
        onClick={(e) => {
          rsvp.update({ choice: "yes" });
          confettiFrom(e.currentTarget, 45);
        }}
        className="btn-pop absolute cursor-pointer rounded-[10px] border-2 border-[#f3b92f]"
        style={{ left: 19, top: 224, width: 141, height: 74, background: "#ffe37a", boxShadow: "0 3px 6px rgba(90,40,30,.2)", ...choiceStyle("yes") }}
      >
        <span className="absolute left-[16px] top-[19px] flex h-[32px] w-[32px] items-center justify-center rounded-full text-white" style={{ background: PINK }}>
          <Check size={23} sw={3.8} />
        </span>
        <span className="absolute left-[50px] top-[12px] w-[82px] text-center text-[23px] leading-[26px]" style={{ fontFamily: FONT.strike, color: PINK }}>
          YES!
        </span>
        <span className="absolute left-[50px] top-[40px] w-[82px] whitespace-nowrap text-center text-[13.4px] leading-[16px]" style={{ fontFamily: FONT.strike }}>
          I’M COMING!
        </span>
      </button>
      <button
        type="button"
        aria-pressed={rsvp.choice === "no"}
        onClick={() => rsvp.update({ choice: "no" })}
        className="btn-pop absolute cursor-pointer rounded-[10px] border-2 border-[#ab7cf0]"
        style={{ left: 170, top: 224, width: 132, height: 74, background: "#dcc5fb", boxShadow: "0 3px 6px rgba(60,30,90,.2)", ...choiceStyle("no") }}
      >
        <span className="absolute left-[11px] top-[19px] flex h-[32px] w-[32px] items-center justify-center rounded-full text-white" style={{ background: PURPLE }}>
          <Cross size={21} sw={3.8} />
        </span>
        <span className="absolute left-[46px] top-[10px] w-[78px] text-center text-[13.4px] leading-[16.2px]" style={{ fontFamily: FONT.strike }}>
          SORRY,
          <br />
          CAN’T
          <br />
          MAKE IT!
        </span>
      </button>

      {/* name */}
      <label htmlFor={`${id}-name`} className="absolute text-[8.8px] font-bold" style={{ left: 43, top: 311, fontFamily: FONT.body }}>
        YOUR NAME <span style={{ color: PINK }}>*</span>
      </label>
      <span className="absolute" style={{ left: 17, top: 330, color: PINK }}>
        <User size={22} />
      </span>
      <input
        id={`${id}-name`}
        value={rsvp.name}
        maxLength={60}
        onChange={(e) => rsvp.update({ name: e.target.value })}
        placeholder="Enter your full name"
        autoComplete="name"
        className="absolute origin-top-left scale-[.6] rounded-[12px] border-[1.6px] border-[#d6c2d4] bg-[#fffdfc] px-[18px] text-[16px] outline-none focus:border-[#ff2e7e] focus:ring-[3px] focus:ring-[#ff2e7e]/25"
        style={{ left: 43, top: 326, width: 256 / 0.6, height: 31 / 0.6, fontFamily: FONT.body }}
      />

      {/* message */}
      <span className="absolute" style={{ left: 17, top: 374, color: PINK }}>
        <Pencil size={21} />
      </span>
      <label htmlFor={`${id}-wish`} className="absolute whitespace-nowrap text-[8.8px] font-bold" style={{ left: 47, top: 375, fontFamily: FONT.body }}>
        BIRTHDAY WISH / MESSAGE (OPTIONAL)
      </label>
      <textarea
        id={`${id}-wish`}
        value={rsvp.message}
        maxLength={200}
        onChange={(e) => rsvp.update({ message: e.target.value })}
        placeholder={"Leave a birthday wish, a fun message\nor anything you’d like to tell me! ♡"}
        className="absolute origin-top-left scale-[.6] resize-none rounded-[13px] border-[1.6px] border-[#d6c2d4] bg-[#fffdfc] px-[21px] py-[18px] text-[16px] leading-[26.7px] outline-none focus:border-[#ff2e7e] focus:ring-[3px] focus:ring-[#ff2e7e]/25"
        style={{ left: 24, top: 390, width: 276 / 0.6, height: 81 / 0.6, fontFamily: FONT.body }}
      />
      <span className="pointer-events-none absolute w-[60px] text-right text-[8px] font-medium" style={{ left: 231, top: 454, fontFamily: FONT.body }}>
        {rsvp.message.length} / 200
      </span>

      {rsvp.error && (
        <p role="alert" className="shake absolute m-0 w-full text-center text-[10px] font-bold" style={{ top: 473, color: "#d0105a", fontFamily: FONT.body }}>
          {rsvp.error}
        </p>
      )}

      <button
        type="submit"
        className="btn-pop absolute flex cursor-pointer items-center justify-center gap-[13px] rounded-full text-white"
        style={{ left: 40, top: 492, width: 243, height: 51, background: PINK, boxShadow: "0 3px 0 #bb145d, 0 7px 13px rgba(190,20,90,.3)" }}
      >
        <Send size={21} />
        <span className="text-[18px] leading-none" style={{ fontFamily: FONT.strike, transform: "skewX(-5deg)" }}>
          SEND MY RSVP
        </span>
      </button>
      <Stroke d="M32 507l-13 -8M31 519l-15 0M33 530l-12 9" color={ORANGE} width={2.4} />
      <Stroke d="M291 506l12 -10M293 519l15 -1M290 531l12 9" width={2.4} />

      {/* sign-off collage */}
      <Torn x={-28} y={546} w={76} h={84} r={-14} fill="#ff9437" seed={56} />
      <Torn x={-14} y={636} w={94} h={48} r={8} fill="#ffdd66" seed={57} />
      <Torn x={246} y={616} w={84} h={72} r={-9} fill="#dcc3f8" grid="#c3a0f0" seed={58} />
      <Torn x={13} y={568} w={143} h={94} r={-6} fill="#ffc2dd" dots="#ffb0d2" seed={59} amp={3}>
        <p className="m-0 pt-[13px] text-center text-[16px] leading-[22.5px]" style={{ fontFamily: FONT.hand }}>
          Can’t wait
          <br />
          to celebrate
          <br />
          with you! ♡
        </p>
      </Torn>
      <Pic src={disco} x={175} y={553} w={93} h={102} alt="Disco ball" />
      <Pic src={lily} x={148} y={603} w={109} h={106} r={24} alt="Pink lily" />

      {rsvp.sent && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#2b0a2e]/55">
          <div className="pop-in w-[256px] rounded-[18px] border-2 border-[#2b0a2e] bg-[#fff8f1] px-[18px] py-[20px] text-center">
            <div className="bounce text-[52px] leading-[60px]">{rsvp.choice === "yes" ? "🥳" : "🥺"}</div>
            <h3 className="m-0 mt-[6px] text-[25px] leading-[29px]" style={{ fontFamily: FONT.strike, color: PINK }}>
              {rsvp.choice === "yes" ? "YOU’RE ON THE LIST!" : "WE’LL MISS YOU!"}
            </h3>
            <p className="m-0 mt-[8px] break-words text-[15px] leading-[21px]" style={{ fontFamily: FONT.hand }}>
              {rsvp.choice === "yes" ? `See you on the dance floor, ${rsvp.name}!` : `Thanks for letting us know, ${rsvp.name}.`}
            </p>
            {rsvp.message && (
              <p className="m-0 mt-[10px] max-h-[88px] overflow-auto break-words rounded-[10px] bg-[#ffe5f0] px-[10px] py-[8px] text-[13px]" style={{ fontFamily: FONT.hand }}>
                “{rsvp.message}”
              </p>
            )}
            <div className="mt-[14px] flex justify-center gap-[8px]">
              <button
                type="button"
                onClick={() => rsvp.update({ sent: false })}
                className="btn-pop cursor-pointer rounded-full border-2 px-[14px] py-[6px] text-[13px]"
                style={{ borderColor: INK, fontFamily: FONT.strike }}
              >
                EDIT RSVP
              </button>
              <button
                type="button"
                onClick={() => go(0)}
                className="btn-pop cursor-pointer rounded-full px-[16px] py-[6px] text-[13px] text-white"
                style={{ background: PINK, fontFamily: FONT.strike }}
              >
                BACK TO START
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
