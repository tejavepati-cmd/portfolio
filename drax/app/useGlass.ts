import { useEffect } from "react";
import { gsap } from "gsap";

export function useGlass(story: boolean) {
  useEffect(() => {
    if (story) return;
    const media = gsap.matchMedia();
    media.add("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)", () => {
      const events = new AbortController();
      document.querySelectorAll<HTMLElement>("#projects .workEntry").forEach(row => {
        const highlight = row.querySelector<HTMLElement>(".reflection")!;
        const opts = { duration: .42, ease: "power3.out" };
        const x = gsap.quickTo(highlight, "x", opts);
        const y = gsap.quickTo(highlight, "y", opts);
        row.addEventListener("pointermove", e => {
          if (e.pointerType !== "mouse") return;
          const bounds = row.getBoundingClientRect();
          x(e.clientX - bounds.left);
          y(e.clientY - bounds.top);
        }, { signal: events.signal });
      });
      return () => events.abort();
    });
    return () => media.revert();
  }, [story]);
}
