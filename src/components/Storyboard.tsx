import { SCREENS } from "../data/party";
import { CornerArt, Logo, NoteCard, Tagline } from "./Header";
import { Phone, PHONE_H, PHONE_W } from "./Phone";
import { ScreenContent, ScreenLabel } from "./ScreenContent";

export const BOARD_W = 1672;
export const BOARD_H = 941;
const HEADER_H = 136;

/** The full storyboard with header at top and all screens stacked vertically. */
export function Storyboard({ width, onPreview }: { width: number; height: number; onPreview: (i: number) => void }) {
  const headerScale = Math.min(width / BOARD_W, 1);
  const phoneScale = Math.min((width - 48) / PHONE_W, 1.15);

  return (
    <main className="paper min-h-screen w-full overflow-x-hidden pb-[56px]">
      <div className="relative mx-auto shrink-0" style={{ width: BOARD_W * headerScale, height: HEADER_H * headerScale }}>
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: BOARD_W, height: HEADER_H, transform: `scale(${headerScale})` }}
        >
          <CornerArt />
          <Logo />
          <NoteCard />
          <Tagline />
        </div>
      </div>

      <div className="flex flex-col items-center gap-[40px] pt-[12px]">
        {SCREENS.map((s, i) => (
          <section key={s.sub} id={`screen-${i}`} className="flex flex-col items-center" aria-label={`Screen ${i + 1}`}>
            <div style={{ width: PHONE_W * phoneScale, height: PHONE_H * phoneScale }}>
              <div className="origin-top-left" style={{ transform: `scale(${phoneScale})`, width: PHONE_W, height: PHONE_H }}>
                <Phone index={i}>
                  <ScreenContent index={i} />
                </Phone>
              </div>
            </div>
            <div className="mt-[16px]">
              <ScreenLabel index={i} onClick={() => onPreview(i)} />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
