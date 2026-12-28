import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Section = "projects" | "skills" | "journey" | "contact" | "explore";

export function useSectionMotion(id: Section, view?: boolean | number) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.getElementById(id)!;
    const media = gsap.matchMedia();
    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      compact: "(max-width: 800px)",
    }, context => {
      if (!context.conditions?.motion) return;
      const compact = context.conditions.compact;
      // On phones reveal content once without running per-row scroll timelines.
      if (compact && !root.querySelector(".reel")) {
        const cards = root.querySelectorAll<HTMLElement>(".workEntry,.discipline,.technologies,.entryCopy,.lineMask span,.beliefs li,.topics,.wordMask span,.availability,.mail");
        const io=new IntersectionObserver(entries=>{
          for(const entry of entries){
            if(!entry.isIntersecting)continue;
            io.unobserve(entry.target);
            const node=entry.target as HTMLElement;
            if(entry.boundingClientRect.top < innerHeight*.6)continue;
            node.classList.add("phoneEnter");
          }
        },{threshold:0});
        cards.forEach(node=>io.observe(node));
        return ()=>{io.disconnect();cards.forEach(node=>node.classList.remove("phoneEnter"))};
      }
      const enter = (trigger: Element, end: number) => gsap.timeline({
        defaults: { ease: "power2.out", duration: 1 },
        scrollTrigger: {
          trigger, start: "clamp(top 98%)", end: "clamp(top " + end + "%)",
          scrub: .14, invalidateOnRefresh: true
        }
      });

      // Keep the trigger on the section while its title moves.
      if (id === "projects" || id === "skills") {
        const top = root.querySelector(".sectionTop")!;
        enter(top, 65)
          .from(top.querySelector("h2"), {y:28, opacity:.32, clipPath:"inset(0% 0% 58% 0%)"})
          .from(top.querySelector(".filters"), {scale:.91, y:22, opacity:.35},.12);
      }
      if (id === "projects") {
        root.querySelectorAll(".workEntry").forEach(row => {
          enter(row, compact ? 62 : 55)
            .from(row, {scale:compact ? .96 : .935, transformOrigin:"50% 50%",duration:1.12},0)
            .from(row.querySelector(".indexNo"), {y: 16, opacity: .2, duration: .48},0)
            .from(row.querySelector(".workName"), {x: -28, opacity: .2, duration: .72}, .06)
            .from(row.querySelector(".workDesc"), {y: 26, opacity: .2}, .14)
            .from(row.querySelector(".workArrow"), {rotation: 45, scale: .5}, .18);
        });
        const reel = root.querySelector<HTMLElement>(".reel");
        if (reel) {
          const frame = reel.querySelector<HTMLElement>(".reelFrame")!;
          gsap.to(reel.querySelector(".storyMeter"), {scaleX: 1, ease: "none",
            scrollTrigger: {trigger: reel, scrub: .15,
              start: () => "top " + document.querySelector("header")!.offsetHeight + "px",
              end: () => "+=" + Math.max(1, reel.offsetHeight - frame.offsetHeight)}});
        }
      }

      if (id === "skills") {
        root.querySelectorAll(".skill").forEach(row => {
          enter(row, compact ? 62 : 55)
            .from(row.querySelector(".discipline svg"), {rotation:-65,scale:.42,duration:.68},0)
            .from(row.querySelector(".discipline"), {x: compact ? -24 : -54, opacity: .25},0)
            .from(row.querySelectorAll("li"), {x: compact ? 34 : 84, opacity: .08,
              rotationY: -42, y: 16, transformPerspective: 700, stagger: .095, duration: .8}, .08);
        });
      }

      if (id === "journey") {
        root.querySelectorAll(".event").forEach(event => {
          enter(event, 57)
            .from(event.querySelector(".folio span"), {yPercent: 102, ease: "power1.inOut", duration: .77})
            .from(event.querySelector(".entryCopy"), {y: 36, opacity: .24}, .1);
        });
      }

      if (id === "explore") {
        enter(root.querySelector(".labGrid h2")!, compact ? 50 : 43)
          .from(root.querySelector(".labGrid .label"), {opacity: .16, x: -24, duration: .52})
          .from(root.querySelectorAll(".lineMask span"), {
            yPercent: 105, rotation: 3, transformOrigin:"left bottom", stagger: .13, duration: .9
          }, .04);
        const intro = root.querySelector(".labGrid .chapter:last-child")!;
        enter(intro, 62).from(intro.children, {y: 30, opacity: .15, stagger:.12});
        root.querySelectorAll(".halves .chapter").forEach(group => {
          enter(group, 65).from(group.querySelector("h2"), {x:-30,opacity:.18});
        });
        enter(root.querySelector(".topics")!, 46).from(root.querySelectorAll(".topics li"),
          {scale:.86, y:30, opacity:.12, stagger:.08});
        root.querySelectorAll(".beliefs li").forEach(line => {
          enter(line, 63).from(line, {x:32, opacity:.14})
            .from(line.querySelector("svg"), {rotation:-135,scale:.4},0);
        });
      }

      if (id === "contact") {
        // Finish the last scene even when the footer limits the available scroll.
        enter(root, 45).fromTo(root, {"--open": .73, "--curve": "84px"}, {"--open": 1, "--curve": "0px", ease: "power1.inOut"});
        enter(root.querySelector("h2")!, 49)
          .from(root.querySelectorAll(".wordMask span"), {yPercent: 105, rotation: 4,
            transformOrigin:"0% 100%", stagger:.09, duration:.8});
        enter(root.querySelector(".availability")!, 72)
          .from(root.querySelectorAll(".availability,.mail,.links a"), {
            opacity: .22, y: 24, stagger:.065, duration:.8});
      }
    }, root);
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    // Accordion height changes move the contact section.
    let timer=0;
    const observer = new ResizeObserver(() => {clearTimeout(timer);timer=window.setTimeout(()=>ScrollTrigger.refresh(),160)});
    if (id === "journey") observer.observe(root);
    return () => { clearTimeout(timer);observer.disconnect(); cancelAnimationFrame(frame); media.revert(); };
  }, [id, view]);
}

