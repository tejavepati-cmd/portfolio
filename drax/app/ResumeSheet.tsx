"use client";
import {useRef,useState} from "react";
import {Download,X} from "lucide-react";
import {person,journey,skills,projects,lab} from "./content";

export default function ResumeSheet(){
  const ref=useRef<HTMLDialogElement>(null);
  const [active,select]=useState(0);
  const [ready,mount]=useState(false);
  const origin=useRef<[number,number]|null>(null);
  return <>
    <button className="resume" aria-haspopup="dialog" onClick={()=>{
      mount(true);
      ref.current?.showModal();
    }}>Résumé <span aria-hidden="true">↗</span></button>
    <dialog ref={ref} id="resumeSheet" aria-label="Vepati Teja résumé"
      onClose={()=>{select(0);mount(false)}}
      onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
      {ready && <div className="cvCard">
        <div className="cvIntro">
          <div className="cvBrand">DRaX &nbsp; / &nbsp; Vijayawada, India</div>
          <button className="cvExit" aria-label="Close résumé" onClick={()=>ref.current?.close()}><X size={20}/></button>
          <h2>Vepati <span>Teja</span></h2>
          <p>{person.title}</p>
        </div>
        <div className="cvSwitch" role="group" aria-label="Résumé sections">
          {["Profile","Projects","Skills"].map((name,i)=><button key={name} aria-pressed={active===i} onClick={()=>select(i)}>{name}</button>)}
        </div>
        <div className="cvRead" tabIndex={0} key={active} aria-live="polite"
          onTouchStart={e=>{const t=e.touches[0];origin.current=e.touches.length===1?[t.clientX,t.clientY]:null}}
          onTouchCancel={()=>{origin.current=null}}
          onTouchEnd={e=>{
            if(!origin.current)return;
            const t=e.changedTouches[0],dx=t.clientX-origin.current[0],dy=t.clientY-origin.current[1];
            origin.current=null;
            if(Math.abs(dx)>Math.max(52,Math.abs(dy)*1.6))select(Math.max(0,Math.min(2,active+(dx<0?1:-1))));
          }}>
          {active===0 && <>
            <p>{person.about[0]}</p>
            <h3>Education</h3>
            {[journey[0],journey[2]].map(j=><section key={j.title}><strong>{j.title}</strong><p>{j.place}</p></section>)}
            <h3>Industrial internship</h3>
            <section><strong>{journey[1].title}</strong><p>{journey[1].detail}</p></section>
          </>}
          {active===1 && [...projects,lab].map(q=><section key={q.name}><strong>{q.name}</strong><p>{q.summary}</p><small>{q.tech.join(" · ")}</small></section>)}
          {active===2 && skills.map(s=><section key={s.name}><strong>{s.name}{s.learning?" · Currently learning":""}</strong><p>{s.items.join(" · ")}</p></section>)}
        </div>
        <div className="cvActions"><a href={"mailto:"+person.email}>Email me ↗</a><a download="Vepati-Teja.pdf" href={person.resume}>Download PDF <Download size={16}/></a></div>
      </div>}
    </dialog>
  </>;
}
