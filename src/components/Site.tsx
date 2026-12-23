import { SCREENS } from "../data/party";
import { FONT, GlitterStar, INK, PINK, Torn } from "./art";
import { PHONE_H, PHONE_W } from "./Phone";
import { ScreenContent, ScreenLabel } from "./ScreenContent";

export function Site({ width, height, introOpened }: { width: number; height: number; introOpened: boolean }) {
  const stageWidth = width < 640 ? width : Math.min(width - 48, Math.max(440, Math.round(width * 0.42)), 600);
  const scale = stageWidth / PHONE_W;
  const introScale = Math.min(stageWidth / PHONE_W, Math.max(0.5, (height - 4) / PHONE_H));
  const introWidth = PHONE_W * introScale;
  const introHeight = PHONE_H * introScale;
  const remainingScreens = SCREENS.slice(2);

  return (
    <main className="paper relative min-h-screen w-full overflow-x-hidden pb-[18px]">
      <div className="pointer-events-none absolute left-0 top-0 origin-top-left scale-[.7]">
        <Torn x={-30} y={-28} w={104} h={84} r={-11} fill="#eadcfb" grid="#b79cf0" seed={61} amp={3} />
      </div>
      <div className="pointer-events-none absolute right-[10px] top-[10px]">
        <div className="relative h-[34px] w-[34px]">
          <GlitterStar x={0} y={0} s={34} r={10} />
        </div>
      </div>

      {/* Intro fitted to full viewport while locked; Hero restores to full stageWidth size */}
      <section
        id="screen-0"
        className="mx-auto flex w-full items-center justify-center"
        style={{
          minHeight: introOpened ? PHONE_H * scale : "100dvh",
          height: introOpened ? PHONE_H * scale : "100dvh",
          contain: "layout style paint",
          contentVisibility: "auto",
          containIntrinsicSize: `${stageWidth}px ${PHONE_H * scale}px`,
        }}
      >
        <div
          className="relative box-content overflow-hidden border-y-[1.5px]"
          style={{
            width: introOpened ? stageWidth : introWidth,
            height: introOpened ? PHONE_H * scale : introHeight,
            borderColor: PINK,
            transition: "width 1600ms cubic-bezier(0.22, 1, 0.36, 1), height 1600ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Back layer: Hero at restored full page size */}
          <div className="origin-top-left" style={{ transform: `scale(${scale})`, width: PHONE_W, height: PHONE_H, willChange: "transform" }}>
            <ScreenContent index={1} />
          </div>

          {/* Front layer: Intro (fits full screen, slides up to top when opened) */}
          <div
            aria-hidden={introOpened}
            className="absolute inset-0 z-10 overflow-hidden"
            style={{
              transform: introOpened ? "translateY(-100%)" : "translateY(0%)",
              transition: "transform 2200ms cubic-bezier(0.22, 1, 0.36, 1)",
              pointerEvents: introOpened ? "none" : "auto",
              willChange: "transform",
            }}
          >
            <div className="origin-top-left" style={{ transform: `scale(${introScale})`, width: PHONE_W, height: PHONE_H }}>
              <ScreenContent index={0} />
            </div>
          </div>
        </div>
      </section>

      {introOpened && remainingScreens.map((s, offset) => {
        const i = offset + 2;
        return (
          <section
            key={s.sub}
            id={`screen-${i}`}
            className="mx-auto pt-[22px]"
            style={{
              width: stageWidth,
              contain: "layout style paint",
              contentVisibility: "auto",
              containIntrinsicSize: `${stageWidth}px ${PHONE_H * scale + 80}px`,
            }}
          >
            <div className="mx-auto mb-[14px] w-[300px] max-w-full px-2">
              <ScreenLabel index={i} />
            </div>
            <div
              className="relative box-content overflow-hidden border-y-[1.5px]"
              style={{
                width: stageWidth,
                height: PHONE_H * scale,
                borderColor: PINK,
              }}
            >
              <div className="origin-top-left" style={{ transform: `scale(${scale})`, width: PHONE_W, height: PHONE_H, willChange: "transform" }}>
                <ScreenContent index={i} />
              </div>
            </div>
          </section>
        );
      })}

      <footer className="mt-[16px] flex justify-center px-4">
        <a
          href="https://patrikastudio.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pop inline-flex items-center gap-[5px] rounded-full border-[1.5px] bg-[#fffaf5] px-[18px] py-[8px] text-[13px]"
          style={{
            fontFamily: FONT.body,
            color: INK,
            borderColor: PINK,
          }}
        >
          <span>Designed by</span>
          <span className="font-semibold underline underline-offset-4" style={{ color: PINK }}>
            PatrikaStudio
          </span>
        </a>
      </footer>
    </main>
  );
}
