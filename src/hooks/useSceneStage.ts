import { useEffect } from "react";
import { sceneState } from "@/lib/sceneState";

const smooth = (t: number) => t * t * (3 - 2 * t);

// Maps the scroll position to a scene stage: each [data-stage] section owns a shape, and the
// cloud morphs between neighbouring shapes while their centres pass the middle of the screen.
export function useSceneStage() {
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"))
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { center: r.top + r.height / 2, stage: Number(el.dataset.stage) };
        })
        .sort((a, b) => a.center - b.center);
      if (!sections.length) return;

      const mid = window.innerHeight / 2;
      const last = sections[sections.length - 1];
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let stage = sections[0].stage;
      if (atBottom || mid >= last.center) {
        stage = last.stage;
      } else {
        for (let i = 0; i < sections.length - 1; i++) {
          const a = sections[i];
          const b = sections[i + 1];
          if (mid >= a.center && mid < b.center) {
            const t = (mid - a.center) / Math.max(1, b.center - a.center);
            stage = a.stage + (b.stage - a.stage) * smooth(Math.min(1, Math.max(0, (t - 0.25) / 0.5)));
            break;
          }
        }
      }
      sceneState.stage = stage;
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}
