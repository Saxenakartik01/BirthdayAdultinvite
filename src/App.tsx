import { useCallback, useEffect, useState } from "react";
import { Site } from "./components/Site";
import { PartyProvider } from "./state/PartyContext";

function useViewport() {
  const read = () => ({ w: document.documentElement.clientWidth || window.innerWidth, h: window.innerHeight });
  const [size, setSize] = useState(read);
  useEffect(() => {
    const onResize = () => setSize(read());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

export default function App() {
  const { w, h } = useViewport();
  const [introOpened, setIntroOpened] = useState(false);

  useEffect(() => {
    if (introOpened) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [introOpened]);

  const go = useCallback((i: number) => {
    if (i === 0) setIntroOpened(false);
    else setIntroOpened(true);
    const targetId = i <= 1 ? "screen-0" : `screen-${i}`;
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <PartyProvider go={go}>
      <Site width={w} height={h} introOpened={introOpened} />
    </PartyProvider>
  );
}
