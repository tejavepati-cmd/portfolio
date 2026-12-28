"use client";
import {
  useEffect,
  useState,
  useRef,

} from "react";
import { useGlass } from "./useGlass";
import CursorAccent from "./CursorAccent"; import { useSectionMotion } from "./useSectionMotion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowDown,
  ArrowUp,

  ArrowUpRight,
  Download,
  CodeXml,
  Layers,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Workflow,
  ChevronDown,
  Menu,
  X,
  Mail,
  MapPin,


  Check,
  Copy,
  Plus,
} from "lucide-react";
import Story from "./Story";
import {
  person as p,
  projects,
  lab,
  skills,
  journey,
  principles,
  exploring,
  contact,
} from "./content";

const nav = ["Home", "About", "Projects", "Skills", "Journey", "Contact"];
const icons = [
  CodeXml,
  Layers,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Workflow,
];

function Logo() {
  return (
    <a className="logo" href="#home" aria-label={p.brand + " homepage"}>
      <svg width="38" height="32" viewBox="0 0 44 36" aria-hidden="true">
        <path
          fill="#ff541d"
          d="M10 2h17a16 16 0 0 1 0 32H14l5-8h8a8 8 0 0 0 0-16H5z"
        />
        <path fill="#ff541d" d="M10 15h10L9 34H0z" />
      </svg>
      <span>{p.brand}</span>
    </a>
  );
}
function Socials() {
  return (
    <div className="socials flex items-center">
      {p.github && (
        <a href={p.github} aria-label="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.13c-3.21.7-3.89-1.36-3.89-1.36-.52-1.35-1.28-1.71-1.28-1.71-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.74-1.54-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05a4.45 4.45 0 0 1 1.19 3.09c0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.06.78 2.14v3.17c0 .3.21.67.8.55A11.5 11.5 0 0 0 12 .8" />
          </svg>
        </a>
      )}
      {p.linkedin && (
        <a href={p.linkedin} aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9.4h3ZM6.5 8A1.75 1.75 0 1 1 6.5 4.5a1.75 1.75 0 1 1 0 3.5Zm12.7 11h-3v-4.68c0-1.12-.02-2.56-1.56-2.56s-1.81 1.22-1.81 2.48V19h-3V9.4h2.88v1.31h.04a3.15 3.15 0 0 1 2.84-1.56c3.04 0 3.61 2 3.61 4.6Z" />
          </svg>
        </a>
      )}
      {p.email && (
        <a href={"mailto:" + p.email} aria-label="Email Teja">
          <Mail />
        </a>
      )}
    </div>
  );
}
function Header() {
  const [current, set] = useState("home"),
    [open, toggle] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = nav.map((n) =>
      document.getElementById(n.toLowerCase())!,
    );
    function watch() {
      let id = "home";
      sections.forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.36) id = el.id;
      });
      set(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 5
          ? "contact"
          : id,
      );
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        toggle(false);
        menu.current?.focus();
      }
    };
    watch();
    addEventListener("scroll", watch, { passive: true });
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("scroll", watch);
      removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <header
      onClick={(e) => {
        if((e.target as Element).closest('a[href="#about"]') && matchMedia('(prefers-reduced-motion:reduce),(max-height:540px)').matches){e.preventDefault();document.querySelector('.bio')?.scrollIntoView()}
        if ((e.target as Element).closest("a")) toggle(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Logo />
        <button
          className="menu"
          ref={menu}
          aria-controls="nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {nav.map((n) => (
            <a
              key={n}
              href={"#" + n.toLowerCase()}
              aria-current={
                current === n.toLowerCase() ? "location" : undefined
              }
            >
              {current === n.toLowerCase() && <motion.span aria-hidden="true" className="lens" layoutId="navLens" transition={{duration:.36,ease:[.22,1,.36,1]}}/>}
              {n==="Journey"?"Experience":n}
            </a>
          ))}
        </nav>
        <a href={p.resume} className="resume magnet" download="Vepati-Teja.pdf">Résumé <Download size={16}/></a>
      </div>
    </header>
  );
}
function Resume() {
  return p.resume ? (
    <a className="button magnet" href={p.resume} download="Vepati-Teja.pdf">
      <Download size={18} /> Download Resume
    </a>
  ) : null;
}
function Hero(){return (<div id="home" className="prologue"><section className="hero">
 <div className="sunrise"></div>
 <div className="meta wrap"><span><MapPin size={16}/> Vijayawada, India</span><a href={p.github}>GitHub <ArrowUpRight size={16}/></a></div>
 <div className="greet">Hey, I’m</div>
 <h1 className="name" aria-label={p.name}><svg viewBox="0 0 1100 360" preserveAspectRatio="none" aria-hidden="true"><text y="358" textLength="1100" lengthAdjust="spacingAndGlyphs">{p.name.toUpperCase()}</text></svg>
 <svg className="ink" viewBox="0 0 400 72" fill="none" preserveAspectRatio="none" aria-hidden="true"><path d="M6 51Q136 18 390 9 Q167 36 97 64 Q255 35 372 37" pathLength="1" stroke="var(--a)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1"/></svg></h1>
 <div className="portrait"><div className="portraitIn">
 <svg className="face" role="img" aria-label="Portrait of Vepati Teja" viewBox="30 470 436 283">
 <clipPath id="silhouette"><path d="M49 754 L58 735 Q57 727 76 713 Q74 705 86 688 L125 620 L135 610 Q141 594 161 597 L202 593 L218 585 L214 576 L214 562 Q212 560 215 535 L218 534 L217 519 L222 510 Q224 492 235 489 L241 485 L255 481 L263 477 L270 480 L274 478 L279 482 L283 481 L290 486 Q305 488 312 505 L316 511 L314 514 L316 521 L312 538 L304 560 L301 576 L309 579 L320 591 L326 594 L329 593 L365 611 Q391 614 404 627 L435 658 Q456 683 448 705 Q443 721 411 716 Q366 710 344 714 L334 744 L333 760Z"/></clipPath>
 <image href={p.portrait} width="585" height="1040" clipPath="url(#silhouette)"/>
 </svg>
 </div></div>
 <div className="intro"><p>Aspiring AI Engineer<br/>&amp; Full-Stack Developer</p>
 <a href="#projects" className="action magnet">View projects <ArrowUpRight size={19}/></a></div>
 

 <a href="#contact" className="seal" aria-label="Get in touch">
 <svg viewBox="0 0 140 140"><defs><path id="circle" d="M70 70m-54 0a54 54 0 1 1 108 0a54 54 0 1 1-108 0"/></defs><text><textPath href="#circle" textLength="338">GET IN TOUCH ✳ GET IN TOUCH ✳ </textPath></text></svg>
 <span><ArrowUpRight size={48} strokeWidth={1.6}/></span></a>

 <div className="bio">
 <h2>Building intelligent systems.<br/>Turning ideas into <mark>reality.</mark></h2>
 {p.about.map(text=><p key={text}>{text}</p>)}<a href="#projects">Explore my projects <ArrowDown size={18}/></a>
 </div>
 </section><div id="about" aria-label="About me"></div></div>
)}
function Skills() {
  const [mode, filter] = useState(0);
  useSectionMotion("skills", mode);
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="sectionTop">
          <h2>Technical skills</h2>
          <div className="filters">
            {["All", "Hands-on", "Currently learning"].map((s, i) => (
              <button
                key={s}
                onClick={() => filter(i)}
                aria-pressed={mode === i}
              >
                {mode === i && <motion.span aria-hidden="true" className="lens" layoutId="skillLens" transition={{duration:.34,ease:[.22,1,.36,1]}}/>}
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="skillgrid" aria-live="polite">
          {skills.map((s, i) => {
            const Icon = icons[i];
            if (mode && mode !== (s.learning ? 2 : 1)) return null;
            return (
              <motion.div
                layout="position"
                key={s.name}
                className="skill"
                transition={{ duration: 0.28 }}
              >
                <div className="discipline"><Icon size={23} /><div><h3>{s.name}</h3>{s.learning && <small>Currently learning</small>}</div></div><ul className="technologies">{s.items.map(name => <li key={name}>{name}</li>)}</ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Projects() {
  const [index, select] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const [story, switchView] = useState(false);
  const all = [...projects, lab],
    item = all[index];
  const section = useRef<HTMLElement>(null);
  const openCase = (i: number) => {
    select(i);
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  };
  useSectionMotion("projects", story);
  useGlass(story);
  return (
    <section className="section" id="projects" ref={section}>
      <div className="wrap">
        <div className="label">Selected work</div>
        <div className="sectionTop">
          <h2>Featured projects</h2>
          <div className="filters">
            {["List", "Story"].map((label, i) => (
              <button
                key={label}
                aria-pressed={story === (i === 1)}
                onClick={() => {
                  switchView(i === 1);
                  section.current?.scrollIntoView();
                }}
              >
                {story === (i === 1) && <motion.span aria-hidden="true" className="lens" layoutId="projectLens" transition={{duration:.34,ease:[.22,1,.36,1]}}/>}
                {label}
              </button>
            ))}
          </div>
        </div>
        {story ? (
          <Story items={all} openCase={openCase} />
        ) : (
          <div className="workList">
            {all.map((q,i) => (
              <button className="workEntry" key={q.name} aria-haspopup="dialog"
                aria-label={"Read case study for " + q.name} onClick={() => openCase(i)}>
                <span className="reflection" aria-hidden="true" /><span className="indexNo">0{i+1}</span>
                <span className="workName"><strong>{q.name}</strong><small>{q.status}</small></span>
                <span className="workDesc">{q.summary}
                  <span className="workStack">{q.tech.join("  ·  ")}</span>
                </span>
                <ArrowUpRight className="workArrow" aria-hidden="true"/>
              </button>
            ))}
          </div>
        )}
        <dialog
          ref={modal}
          aria-labelledby="caseTitle"
          onClick={(e) => {
            if (e.target === modal.current) modal.current.close();
          }}
        >
          <div className="case">
            <button
              className="close"
              aria-label="Close case study"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
            <div className="study">
              <div className="label">
                {item.status}
              </div>
              <h2 id="caseTitle">{item.name}</h2>
              <h3>Problem</h3>
              <p>{item.problem}</p>
              <h3>Approach</h3>
              <p>{item.solution}</p>
              <h3>Technologies & focus</h3>
              <p>{item.tech.join(" · ")}</p>
              {item.repo && (
                <a href={item.repo}>
                  View repository <ArrowUpRight />
                </a>
              )}
              {item.demo && (
                <a href={item.demo}>
                  Open demo <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
function Journey() {
  useSectionMotion("journey");
  const [active, pick] = useState(0);
  return (
    <section id="journey" className="section">
      <div className="wrap journey">
        <div>
          <div className="label">My journey</div>
          <h2>Education &amp; experience</h2>
        </div>
        <div className="rail">
          {journey.map((j, i) => (
            <div className="event" key={j.title}>
              <button
                aria-expanded={active === i}
                aria-controls={"entry" + i}
                onClick={() => pick(active === i ? -1 : i)}
              >
                <span aria-hidden="true" className="folio"><span>0{i+1}</span></span><span className="entryCopy">
                  <small>{j.date}</small>
                  <strong>{j.title}</strong>
                  {j.place}
                </span>
                <ChevronDown />
              </button>
              <div
                className="answer"
                id={"entry" + i}
                aria-hidden={active !== i}
              >
                <div>
                  <p>{j.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Explore() {
  useSectionMotion("explore");
  return (
    <section id="explore" className="section lab"><div className="wrap labGrid"><div className="chapter"><div className="label">{p.tagline}</div><h2>{p.headline.map(line => <span key={line} className="lineMask"><span>{line} </span></span>)}</h2></div><div className="chapter"><p>{p.intro}</p><Socials/></div></div>
      <div className="wrap halves">
        <div className="chapter">
          <h2>Currently exploring</h2>
          <ul className="topics">
            {exploring.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="chapter">
          <h2>My philosophy</h2>
          <ul className="beliefs">
            {principles.map((t) => (
              <li key={t}>
                <Plus size={16} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
function Contact() {
  useSectionMotion("contact");
  const [copied, set] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(p.email);
      set(true);
      setTimeout(() => set(false), 1800);
    } catch {
      location.href = "mailto:" + p.email;
    }
  }
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="label">Contact</div>
        <h2 aria-label={contact}>{contact.split(" ").map(word => <span className="wordMask" key={word} aria-hidden="true"><span>{word}</span>{" "}</span>)}</h2><p className="availability">{p.availability}</p>
        {p.email && (
          <div className="mail">
            <a href={"mailto:" + p.email}>{p.email}</a>
            <button
              aria-label={copied ? "Email copied" : "Copy email"}
              onClick={copy}
            >
              {copied ? <Check /> : <Copy />}
            </button>
          </div>
        )}
        <div className="links">
          {p.github && (
            <a href={p.github}>
              GitHub <ArrowUpRight />
            </a>
          )}
          {p.linkedin && (
            <a href={p.linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
          )}
          <Resume />
        </div>
      </div>
    </section>
  );
}
export default function Page() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion:no-preference) and (min-height:541px)",()=>{   const intro=gsap.timeline({defaults:{ease:'power3.out'}})
   intro.from('.name text',{y:58,duration:.88,opacity:0}).from('.portraitIn',{yPercent:24,opacity:0,duration:1},.08).from('.ink path',{strokeDashoffset:1,duration:.94},.54)
   const story=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:'.prologue',start:'top top',end:'bottom bottom',scrub:.38,invalidateOnRefresh:true}})
   story.to('.name',{yPercent:-104,opacity:0,duration:.65},0)
    .to('.greet,.meta,.ink',{autoAlpha:0,y:-45,duration:.39},0)
    
    .to('.seal',{rotation:120,scale:.22,autoAlpha:0,duration:.54},0)
    .to('.intro',{yPercent:80,autoAlpha:0,duration:.5},0)
    .to('.sunrise',{clipPath:'circle(145% at 75% 82%)',duration:.8},.06)
    .to('.portrait',{left:()=>innerWidth>760?'75%':'50%',scale:()=>innerWidth>760?1.08:innerHeight<720?.51:.68,bottom:0,duration:.97},0)
    .fromTo('.bio',{autoAlpha:0,y:55},{autoAlpha:1,y:0,duration:.49,pointerEvents:'auto'},.46)
    .fromTo('.bio mark',{'--fill':'0%'},{'--fill':'100%',duration:.32},.78).to('.bio',{opacity:1,duration:.18})
});
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("header .logo path",{x:-12,opacity:0,stagger:.07,duration:.55})
      const buttons = Array.from(
        document.querySelectorAll<HTMLElement>(".magnet"),
      );
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const el = e.currentTarget as HTMLElement,
          r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.09,
          y: (e.clientY - r.top - r.height / 2) * 0.13,
          overwrite: true,
          duration: 0.22,
        });
      };
      const clear = (e: PointerEvent) => {
        gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.35 });
      };
      buttons.forEach((el) => {
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", clear);
      });
      return () =>
        buttons.forEach((el) => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", clear);
          gsap.set(el, { clearProps: "transform" });
        });
    });
    return () => mm.revert();
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#home">
        Skip to content
      </a>
      <CursorAccent /><Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <Explore />
        <Contact />
      </main>
      <footer className="wrap flex items-center justify-between">
        <Logo />
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </MotionConfig>
  );
}




