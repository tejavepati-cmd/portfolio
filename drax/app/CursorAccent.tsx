"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";

export default function CursorAccent() {
  const ref = useRef<HTMLDivElement>(null);
  const ribbon = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const options = { duration: .19, ease: "power3.out" };
      const glideX = gsap.quickTo(el, "x", options);
      const glideY = gsap.quickTo(el, "y", options);
      const events = new AbortController();
      const { signal } = events;
      let visible = false;
      // Follow the previous sample in time, tapering to a fine point.
      const strokes = Array.from(ribbon.current!.querySelectorAll("path"));
      const points = Array.from({length: strokes.length + 1}, () => ({x:0,y:0}));
      let frame = 0, last = 0;
      function stop() {
        cancelAnimationFrame(frame);
        frame = 0;
        strokes.forEach(path => path.removeAttribute("d"));
      }
      function draw(now: number) {
        const dt = Math.min(40, Math.max(1, now - last));
        last = now;
        const follow = 1 - Math.exp(-dt / 15);
        let distance = 0;
        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1], b = points[i];
          b.x += (a.x - b.x) * follow;
          b.y += (a.y - b.y) * follow;
          distance += Math.hypot(a.x - b.x, a.y - b.y);
          strokes[i-1].setAttribute("d", "M"+a.x+" "+a.y+"L"+b.x+" "+b.y);
        }
        if (distance < .65) stop();
        else frame = requestAnimationFrame(draw);
      }
      function hide() {
        stop();
        visible = false;
        el.removeAttribute("data-mode");
        el.classList.remove("pressed");
      }
      function move(e: PointerEvent) {
        const target = e.target;
        if (e.pointerType !== "mouse" || !(target instanceof Element) ||
            target.closest("dialog,input,textarea,[contenteditable]")) return hide();
        const mode = target.closest(".workEntry,.reelInfo button") ? "view" :
          target.closest("button,a") ? "link" : "idle";
        if (!visible) points.forEach(pt => {pt.x=e.clientX; pt.y=e.clientY;});
        points[0].x = e.clientX;
        points[0].y = e.clientY;
        if (!frame) {
          last = performance.now();
          frame = requestAnimationFrame(draw);
        }
        if (mode !== el.dataset.mode) el.dataset.mode = mode;
        const x = e.clientX + (e.clientX > innerWidth - 110 ? (mode === "view" ? -96 : -32) : 16);
        const y = e.clientY + (e.clientY > innerHeight - 58 ? -45 : 16);
        if (!visible) {
          glideX.tween.pause();
          glideY.tween.pause();
          gsap.set(el, {x, y});
          visible = true;
        } else {
          glideX(x);
          glideY(y);
        }
      }
      document.addEventListener("pointermove", move, {signal});
      document.addEventListener("pointerover", move, {signal});
      document.addEventListener("pointerdown", e => {
        if (e.pointerType === "mouse") el.classList.add("pressed");
        else hide();
      }, {signal});
      window.addEventListener("pointerup", () => el.classList.remove("pressed"), {signal});
      document.documentElement.addEventListener("pointerleave", hide, {signal});
      document.addEventListener("pointercancel", hide, {signal});
      document.addEventListener("keydown", hide, {signal});
      window.addEventListener("blur", hide, {signal});
      return () => {events.abort(); hide();};
    });
    return () => media.revert();
  }, []);
  return <>
    <svg ref={ribbon} className="pointerRibbon" aria-hidden="true" fill="none" stroke="var(--a)" strokeLinecap="round">
      {Array.from({length: 16}, (_,i) =>
        <path key={i} strokeWidth={5.2 * (1 - i/16)} opacity={.95 - i*.055}/>)}
    </svg>
    <div ref={ref} className="cursorAccent" aria-hidden="true">
    <div><i/><span>View <ArrowUpRight size={16}/></span></div>
  </div></>;
}
