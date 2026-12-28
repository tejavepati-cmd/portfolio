"use client";
import {useEffect,useRef} from "react";
import {ArrowUpRight} from "lucide-react";

export default function CursorAccent(){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=ref.current!;
    const tail=root.querySelector("i")!;
    const label=root.querySelector("span")!;
    const query=matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    let disconnect=()=>{};
    function start(){
      disconnect();
      if (!query.matches) return;
      const events=new AbortController(), options={signal:events.signal,passive:true};
      let x=0,y=0,tx=0,ty=0,last=0,frame=0,visible=false;
      function draw(t:number){
        const dx=tx-x,dy=ty-y, length=Math.hypot(dx,dy);
        const factor=1-Math.exp(-Math.max(1,Math.min(t-last,48))/42);
        last=t;
        x+=dx*factor;y+=dy*factor;
        tail.style.transform="translate3d("+tx+"px,"+ty+"px,0) rotate("+Math.atan2(-dy,-dx)+"rad) scaleX("+Math.min(length/100,1.22)+")";
        label.style.transform="translate3d("+(x+(tx>innerWidth-110?-94:18))+"px,"+(y+(ty>innerHeight-60?-46:16))+"px,0)";
        if(length>.65) frame=requestAnimationFrame(draw);
        else {frame=0;tail.style.transform="scaleX(0)"}
      }
      function hide(){
        cancelAnimationFrame(frame);frame=0;visible=false;root.hidden=true;
      }
      document.addEventListener("pointermove",e=>{
        if(e.pointerType!=="mouse" || !(e.target instanceof Element) || e.target.closest("dialog,input,textarea"))return hide();
        tx=e.clientX;ty=e.clientY;
        if(!visible){visible=true;root.hidden=false;x=tx;y=ty}
        const mode=e.target.closest(".workEntry,.reelInfo button")?"view":e.target.closest(".resume")?"resume":"idle";
        if(root.dataset.mode!==mode)root.dataset.mode=mode;
        if(!frame){last=performance.now();frame=requestAnimationFrame(draw)}
      },options);
      window.addEventListener("blur",hide,options);
      document.documentElement.addEventListener("pointerleave",hide,options);
      document.addEventListener("keydown",hide,options);
      document.addEventListener("pointerdown",hide,options);
      window.addEventListener("scroll",hide,options);
      disconnect=()=>{events.abort();hide()};
    }
    start();query.addEventListener("change",start);
    return ()=>{disconnect();query.removeEventListener("change",start)};
  },[]);
  return <div ref={ref} hidden aria-hidden="true" className="pointerLight">
    <i/><span><b>View <ArrowUpRight size={15}/></b><em>Preview</em></span>
  </div>
}
