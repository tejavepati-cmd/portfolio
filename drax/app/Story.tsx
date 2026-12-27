"use client";
import { useRef, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { projects } from "./content";

export default function Story({
  items,
  openCase,
}: {
  items: typeof projects;
  openCase: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, choose] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    function update() {
      const distance = el.offsetHeight - el.children[0].clientHeight;
      if (distance < 2) return;
      const offset =
        document.querySelector("header")!.offsetHeight -
        el.getBoundingClientRect().top;
      choose(
        Math.round(
          Math.max(0, Math.min(1, offset / distance)) * (items.length - 1),
        ),
      );
    }
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [items.length]);
  function jump(i: number) {
    const el = ref.current!,
      distance = el.offsetHeight - el.children[0].clientHeight;
    if (distance < 2) {
      choose(i);
      return;
    }
    const top =
      el.getBoundingClientRect().top +
      scrollY -
      document.querySelector("header")!.offsetHeight;
    window.scrollTo({
      top: top + (distance * i) / (items.length - 1),
      behavior: "smooth",
    });
  }
  const current = items[active];
  return (
    <div ref={ref} className="reel">
      <div className="reelFrame">
        <div className="reelContent" key={current.name}>
          <div className="reelInfo" aria-live="polite">
            <div className="label">{current.type}</div>
            <h3>{current.name}</h3>
            <p>{current.summary}</p>
            <button onClick={() => openCase(active)}>
              Read case study <ArrowUpRight size={18} />
            </button>
          </div>
          <div className="storyText">
            <div className="label">{current.status}</div>
            <p>{current.solution}</p>
            <p className="workStack">{current.tech.join(" · ")}</p>
          </div>
        </div>
        <div className="reelFoot"><span aria-hidden="true" className="storyMeter" />
          <small>Project 0{active + 1} / 0{items.length}</small>
          <div>
            {items.map((item, i) => (
              <button
                key={item.name}
                aria-label={item.name}
                aria-pressed={active === i}
                onClick={() => jump(i)}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

