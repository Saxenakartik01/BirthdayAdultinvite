import { useEffect, useState } from "react";
import giftOrange from "../assets/gift-orange.webp";
import giftPink from "../assets/gift-pink.webp";
import giftPurple from "../assets/gift-purple.webp";
import memDisco from "../assets/mem-disco.webp";
import memFriends from "../assets/mem-friends.webp";
import memPalm from "../assets/mem-palm.webp";
import { FONT, HeartLine, INK, Letters, PINK, Star, Stroke, Torn } from "../components/art";
import { Heart, Next, Pause, Play, Prev, Repeat, Shuffle } from "../components/icons";
import { GIFT_PRIZES, QUIZ } from "../data/party";
import { confettiFrom } from "../lib/effects";
import { synth, TRACKS } from "../lib/music";
import { useParty } from "../state/PartyContext";

const GIFTS = [
  { src: giftPink, x: 36, y: 157, w: 82, h: 80, tag: [84, 205] },
  { src: giftPurple, x: 122, y: 151, w: 84, h: 83, tag: [164, 206] },
  { src: giftOrange, x: 207, y: 147, w: 89, h: 87, tag: [252, 204] },
];

const MEMORIES = [
  { src: memPalm, caption: "Sunset trip ☀︎", x: 15, y: 452, w: 93, h: 85, r: -9 },
  { src: memDisco, caption: "Disco nights ✦", x: 107, y: 434, w: 91, h: 98, r: 7 },
  { src: memFriends, caption: "My favourite people ♡", x: 201, y: 438, w: 97, h: 86, r: -3 },
];

function Gifts() {
  const { gift } = useParty();
  return (
    <>
      {GIFTS.map((g, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Surprise gift ${i + 1}`}
          onClick={(e) => {
            gift.set(i);
            confettiFrom(e.currentTarget, 55);
          }}
          className="gift-hover absolute cursor-pointer"
          style={{ left: g.x, top: g.y, width: g.w, height: g.h }}
        >
          <img src={g.src} alt="" draggable={false} className="h-full w-full drop-shadow-[0_4px_4px_rgba(70,20,55,.25)]" />
          <span
            className="absolute flex h-[23px] w-[19px] items-center justify-center rounded-[4px] bg-[#fffaf4] text-[15px] shadow-[0_1px_3px_rgba(0,0,0,.3)]"
            style={{ left: g.tag[0] - g.x - 9.5, top: g.tag[1] - g.y - 11, rotate: "5deg", fontFamily: FONT.strike, color: INK }}
          >
            ?
          </span>
        </button>
      ))}
    </>
  );
}

function Quiz() {
  const { quiz } = useParty();
  const item = QUIZ[quiz.index];
  const letters = ["A", "B", "C", "D"];

  return (
    <>
      <div
        className="absolute rounded-[10px] border-[1.5px] border-[#a97fe4]"
        style={{ left: 20, top: 254, width: 272, height: 149, background: "#d4b6f8", boxShadow: "0 2px 5px rgba(70,20,80,.18)" }}
      />
      <div className="absolute rounded-[8px] bg-[#f9f3ff]" style={{ left: 32, top: 295, width: 250, height: 100 }} />
      <Torn x={28} y={250} w={148} h={41} r={-4} fill="#ffe36b" seed={41}>
        <p className="m-0 pt-[6px] pl-[11px] text-[13.4px] leading-[14.6px]" style={{ fontFamily: FONT.strike }}>
          HOW WELL
          <br />
          DO YOU KNOW ME?
        </p>
      </Torn>
      <span
        className="absolute flex items-center justify-center rounded-full bg-white text-[8.8px] font-bold shadow-sm"
        style={{ left: 240, top: 261, width: 44, height: 19, fontFamily: FONT.body }}
      >
        Q{quiz.index + 1} / {QUIZ.length}
      </span>

      {quiz.done ? (
        <div className="pop-in absolute flex flex-col items-center justify-center text-center" style={{ left: 32, top: 295, width: 250, height: 100 }}>
          <span className="text-[18px] leading-[20px]" style={{ fontFamily: FONT.strike, color: PINK }}>
            YOU SCORED {quiz.score}/{QUIZ.length}!
          </span>
          <span className="text-[12px]" style={{ fontFamily: FONT.hand }}>
            {quiz.score >= 4 ? "Certified bestie status ♡" : quiz.score >= 2 ? "Not bad, party pal!" : "We need more hangouts!"}
          </span>
          <button
            type="button"
            onClick={quiz.reset}
            className="btn-pop mt-[5px] cursor-pointer rounded-full px-[14px] py-[3px] text-[11px] text-white"
            style={{ background: PINK, fontFamily: FONT.strike }}
          >
            PLAY AGAIN
          </button>
        </div>
      ) : (
        <>
          <p
            className="absolute m-0 whitespace-nowrap text-center text-[10.6px] font-semibold"
            style={{ left: 32, top: 303, width: 250, fontFamily: FONT.body }}
          >
            {item.q}
          </p>
          {item.options.map((opt, i) => {
            const active = quiz.selected === i;
            const correct = quiz.revealed && i === item.answer;
            const wrong = quiz.revealed && active && i !== item.answer;
            const bg = correct ? "#1fbf6b" : wrong ? "#7a5a80" : active ? PINK : "#fff";
            const filled = active || correct;
            return (
              <button
                key={opt}
                type="button"
                onClick={(e) => {
                  if (i === item.answer && !quiz.revealed) confettiFrom(e.currentTarget, 24);
                  quiz.answer(i);
                }}
                className="absolute flex cursor-pointer items-center gap-[5px] rounded-full border pl-[5px] text-left transition-colors"
                style={{
                  left: i % 2 ? 171 : 54,
                  top: i < 2 ? 329 : 360,
                  width: i % 2 ? 106 : 110,
                  height: 23,
                  background: bg,
                  borderColor: filled ? bg : "#cdb8dc",
                  color: filled ? "#fff" : INK,
                  fontFamily: FONT.body,
                }}
              >
                <span
                  className="flex h-[13.5px] w-[13.5px] shrink-0 items-center justify-center rounded-full text-[8px] font-bold"
                  style={{ background: filled ? "#fff" : PINK, color: filled ? (correct ? "#168a4d" : PINK) : "#fff" }}
                >
                  {letters[i]}
                </span>
                <span className="whitespace-nowrap text-[8.4px] font-semibold">{opt}</span>
              </button>
            );
          })}
        </>
      )}
    </>
  );
}

function Playlist() {
  const { player } = useParty();
  const [progress, setProgress] = useState(0);
  const track = TRACKS[player.track];

  useEffect(() => {
    if (!player.playing) return;
    const id = window.setInterval(() => setProgress(synth.progress()), 200);
    return () => window.clearInterval(id);
  }, [player.playing]);

  const control = (x: number, label: string, onClick: () => void, child: React.ReactNode, color: string = INK) => (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="absolute flex h-[22px] w-[22px] cursor-pointer items-center justify-center transition-transform hover:scale-125"
      style={{ left: x - 11, top: 614, color }}
    >
      {child}
    </button>
  );

  return (
    <>
      <div
        className="absolute rounded-[13px] border-[1.5px] border-[#b48ce8]"
        style={{ left: 15, top: 549, width: 288, height: 100, background: "#e4ccfc", boxShadow: "0 3px 7px rgba(70,20,80,.2)" }}
      />

      {/* vinyl */}
      <div
        className={`vinyl absolute rounded-full ${player.playing ? "vinyl-on" : ""}`}
        style={{ left: 24, top: 557, width: 83, height: 83 }}
      >
        <span className="absolute inset-[27px] rounded-full" style={{ background: PINK }} />
        <span className="absolute left-[38px] top-[38px] h-[7px] w-[7px] rounded-full bg-white" />
        <span className="absolute left-[47px] top-[33px] h-[3px] w-[3px] rounded-full bg-[#ffe170]" />
      </div>

      <p className="absolute m-0 whitespace-nowrap text-[13px] leading-[15px]" style={{ left: 114, top: 556, fontFamily: FONT.strike }}>
        THE PARTY PLAYLIST ♫
      </p>
      <button
        type="button"
        aria-label="Like playlist"
        aria-pressed={player.liked}
        onClick={(e) => {
          if (!player.liked) confettiFrom(e.currentTarget, 20);
          player.setLiked();
        }}
        className="absolute cursor-pointer transition-transform hover:scale-125"
        style={{ left: 268, top: 562 }}
      >
        <Heart size={18} filled={player.liked} color={player.liked ? PINK : INK} sw={2.2} />
      </button>

      <div className="absolute whitespace-nowrap" style={{ left: 127, top: 578, fontFamily: FONT.body }}>
        <div className="text-[9px] font-bold leading-[11px]">{track.title}</div>
        <div className="text-[8px] font-medium leading-[11px]">{track.artist}</div>
      </div>

      <span className="absolute h-[2px] rounded-full bg-[#8a6aa8]" style={{ left: 127, top: 606, width: 157 }} />
      <span className="absolute h-[2px] rounded-full" style={{ left: 127, top: 606, width: 157 * progress, background: PINK }} />
      {progress > 0 && <span className="absolute h-[6px] w-[6px] rounded-full" style={{ left: 124 + 157 * progress, top: 604, background: PINK }} />}

      {control(137, "Shuffle", player.setShuffle, <Shuffle size={15} sw={2.2} />, player.shuffle ? PINK : INK)}
      {control(172, "Previous track", () => { setProgress(0); player.prev(); }, <Prev size={15} />)}
      <button
        type="button"
        aria-label={player.playing ? "Pause" : "Play"}
        onClick={player.toggle}
        className="btn-pop absolute flex cursor-pointer items-center justify-center rounded-full text-white"
        style={{ left: 193, top: 612, width: 26, height: 26, background: PINK }}
      >
        {player.playing ? <Pause size={12} /> : <span className="ml-[1.5px] flex"><Play size={12} /></span>}
      </button>
      {control(240, "Next track", () => { setProgress(0); player.next(); }, <Next size={15} />)}
      {control(275, "Repeat", player.setRepeat, <Repeat size={15} sw={2.2} />, player.repeat ? PINK : INK)}
    </>
  );
}

export default function Fun() {
  const { gift, memory } = useParty();
  const prize = gift.open !== null ? GIFT_PRIZES[gift.open] : null;
  const photo = memory.open !== null ? MEMORIES[memory.open] : null;

  return (
    <div className="paper absolute inset-0">
      <Torn x={-24} y={-18} w={76} h={128} r={9} fill="#ff4591" seed={42} amp={3} />
      <Torn x={-22} y={96} w={40} h={66} r={-6} fill="#ff9a3c" seed={43} />
      <Torn x={262} y={-14} w={66} h={82} r={-8} fill="#ffc9e0" grid="#fff" seed={44} />
      <Torn x={36} y={9} w={254} h={108} r={-5} fill="#fffaf6" amp={4} seed={45} />
      <Torn x={288} y={240} w={40} h={90} r={4} fill="#ffd1e6" seed={46} />
      <Torn x={-24} y={405} w={44} h={100} r={8} fill="#dcc3f8" seed={47} />
      <Torn x={-14} y={652} w={345} h={30} r={-1} fill="#ff95c1" seed={48} amp={3} />

      <Letters text="LET’S HAVE" cx={159} cy={44} w={214} cap={35} r={-5} />
      <Letters text="SOME" cx={131} cy={85} w={111} cap={38} r={-5} color={PINK} />
      <Letters text="FUN!" cx={237} cy={76} w={81} cap={38} r={-5} />
      <Star x={256} y={15} s={40} fill="#ff9d2e" stroke="#d65c0b" r={13} />
      <Star x={17} y={72} s={35} fill="#ffdd4f" stroke={INK} sw={1.6} r={-10} />
      <Stroke d="M195 114C220 99 279 92 289 100C298 110 258 119 216 120C198 120 188 117 193 111" color="#7a2bd8" width={2.6} />
      <Stroke d="M286 74l8 -7M290 83l9 -2" width={2} />

      {/* gifts */}
      <Torn x={19} y={127} w={118} h={37} r={-8} fill="#ffe477" seed={49}>
        <p className="m-0 pt-[5px] text-center text-[13px] leading-[13.8px]" style={{ fontFamily: FONT.strike }}>
          PICK A SURPRISE
          <br />
          GIFT!
        </p>
      </Torn>
      <Stroke d="M155 143l-5 -8M164 139l0 -10M174 141l6 -8" width={2} />
      <Gifts />

      <Quiz />

      {/* memory wall */}
      {[1, 0, 2].map((i) => {
        const m = MEMORIES[i];
        return (
          <button
            key={m.caption}
            type="button"
            aria-label={`View memory: ${m.caption}`}
            onClick={() => memory.set(i)}
            className="polaroid absolute cursor-pointer bg-[#fffdfa] p-[5px] pb-[9px] shadow-[0_3px_8px_rgba(70,10,50,.28)]"
            style={{ left: m.x, top: m.y, width: m.w, height: m.h, rotate: `${m.r}deg` }}
          >
            <img src={m.src} alt="" draggable={false} className="h-full w-full object-cover" />
          </button>
        );
      })}
      <Torn x={25} y={421} w={121} h={24} r={-5} fill="#ffe36b" seed={50}>
        <p className="m-0 whitespace-nowrap text-center text-[13.2px] leading-[24px]" style={{ fontFamily: FONT.strike }}>
          MEMORY WALL ♡
        </p>
      </Torn>
      <HeartLine x={277} y={520} w={21} color={INK} sw={1.7} r={-8} />

      <Playlist />

      {prize && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#2b0a2e]/55" onClick={() => gift.set(null)}>
          <div className="pop-in w-[238px] rounded-[18px] border-2 border-[#2b0a2e] bg-[#fff8f1] p-[18px] text-center" onClick={(e) => e.stopPropagation()}>
            <div className="bounce text-[54px] leading-[62px]">{prize.emoji}</div>
            <h3 className="m-0 mt-[6px] text-[25px] leading-[28px] uppercase" style={{ fontFamily: FONT.strike, color: PINK }}>
              {prize.title}
            </h3>
            <p className="m-0 mt-[6px] text-[14.5px] leading-[20px]" style={{ fontFamily: FONT.hand }}>
              {prize.text}
            </p>
            <button
              type="button"
              onClick={() => gift.set(null)}
              className="btn-pop mt-[12px] cursor-pointer rounded-full px-[24px] py-[7px] text-[14px] text-white"
              style={{ background: PINK, fontFamily: FONT.strike }}
            >
              YAY!
            </button>
          </div>
        </div>
      )}

      {photo && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#2b0a2e]/70" onClick={() => memory.set(null)}>
          <div className="pop-in w-[248px] bg-[#fffdfa] p-[11px] pb-[8px] text-center shadow-2xl" style={{ rotate: "-3deg" }}>
            <img src={photo.src} alt={photo.caption} className="h-[228px] w-full object-cover" />
            <p className="m-0 mt-[6px] text-[18px]" style={{ fontFamily: FONT.hand }}>
              {photo.caption}
            </p>
            <p className="m-0 text-[9px] opacity-60" style={{ fontFamily: FONT.body }}>
              tap to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
