import { useState, useEffect, useRef, useCallback } from "react";

const LAUNCH = new Date("2026-09-01T00:00:00");

function useCountdown(target) {
  const calc = useCallback(() => {
    const diff = target - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  }, [target]);
  const [t, setT] = useState(calc);
  useEffect(() => {
    const i = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(i);
  }, [calc]);
  return t;
}

function useMouse(){
  const t=useRef({x:.5,y:.5});
  const[p,sP]=useState({x:.5,y:.5});
  useEffect(()=>{
    let r;
    const m=e=>{t.current={x:e.clientX/window.innerWidth,y:e.clientY/window.innerHeight}};
    const l=()=>{sP(p=>({x:p.x+(t.current.x-p.x)*.03,y:p.y+(t.current.y-p.y)*.03}));r=requestAnimationFrame(l)};
    window.addEventListener("mousemove",m,{passive:true});
    r=requestAnimationFrame(l);
    return()=>{window.removeEventListener("mousemove",m);cancelAnimationFrame(r)};
  },[]);
  return p;
}

function useFlip(v) {
  const prev = useRef(v);
  const [flip, setFlip] = useState(false);
  useEffect(() => {
    if (prev.current !== v) {
      setFlip(true);
      prev.current = v;
      const t = setTimeout(() => setFlip(false), 350);
      return () => clearTimeout(t);
    }
  }, [v]);
  return flip;
}

function CD({v,l}){
  const s=String(v).padStart(2,"0");
  const f=useFlip(s);
  return (
    <div className="cd-b">
      <span className={`cd-n${f?" fl":""}`}>{s}</span>
      <span className="cd-l">{l}</span>
    </div>
  );
}

const STARS=Array.from({length:60},()=>({x:Math.random()*100,y:Math.random()*100,s:.3+Math.random()*1.2,t:3+Math.random()*7,d:Math.random()*8}));
const DUST=Array.from({length:18},()=>({x:Math.random()*100,y:50+Math.random()*50,s:1+Math.random()*2.5,dur:25+Math.random()*40,del:Math.random()*30,op:.06+Math.random()*.12,dx:-15+Math.random()*30}));

const css=`
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100;0,9..144,200;0,9..144,300;0,9..144,400;1,9..144,100;1,9..144,200;1,9..144,300&family=DM+Sans:wght@300;400;500;600&display=swap');
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
:root{
  --void:#030806;--deep:#060F09;
  --em:#0E2218;--em2:#163A24;--em3:#1E5232;
  --au:#B8892E;--au2:#D4A844;--au3:#E8C46A;--au005:rgba(184,137,46,.05);--au10:rgba(184,137,46,.10);--au20:rgba(184,137,46,.20);
  --iv:#E8E2D6;--iv60:rgba(232,226,214,.6);--iv30:rgba(232,226,214,.30);--iv15:rgba(232,226,214,.15);--iv08:rgba(232,226,214,.08);--iv04:rgba(232,226,214,.04);--iv02:rgba(232,226,214,.02)
}
html,body{height:100%;overflow-x:hidden}
body{font-family:'DM Sans',sans-serif;background:var(--void);color:var(--iv);-webkit-font-smoothing:antialiased;cursor:none}

/* custom cursor */
.cursor{position:fixed;width:12px;height:12px;border-radius:50%;background:var(--au);pointer-events:none;z-index:99999;mix-blend-mode:difference;transition:transform .15s ease;transform:translate(-50%,-50%)}
.cursor.hover{transform:translate(-50%,-50%) scale(2.5);opacity:.5}

/* ═══ CURTAIN ═══ */
.curt{position:fixed;inset:0;z-index:9000;background:var(--void);display:flex;align-items:center;justify-content:center;flex-direction:column}
.curt.out{opacity:0;visibility:hidden;pointer-events:none;transition:opacity 1.6s cubic-bezier(.4,0,.0,1) .1s,visibility 1.6s .1s}

.curt-line{width:0;height:1px;background:var(--au);animation:cLine 2s cubic-bezier(.22,1,.36,1) .5s forwards}
@keyframes cLine{to{width:min(160px,40vw)}}

.curt-brand{display:flex;gap:0;margin-top:40px;overflow:hidden;height:22px}
.curt-ch{font-family:'Fraunces',serif;font-size:14px;font-weight:300;color:var(--au);letter-spacing:6px;text-transform:uppercase;display:inline-block;opacity:0;transform:translateY(22px);animation:cCh .6s cubic-bezier(.22,1,.36,1) forwards}
@keyframes cCh{to{opacity:1;transform:translateY(0)}}

/* ═══ SCENE ═══ */
.scene{position:relative;width:100%;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 32px}

/* bg */
.bg-g{position:fixed;inset:0;z-index:0}
.bg-g svg{width:100%;height:100%}
.bg-s{position:fixed;inset:0;z-index:1;pointer-events:none}
.st{position:absolute;border-radius:50%;background:var(--iv60);animation:tw var(--t) ease-in-out infinite alternate}
@keyframes tw{0%{opacity:.03;transform:scale(.4)}100%{opacity:.4;transform:scale(1.1)}}

.bg-o{position:fixed;inset:0;z-index:2;pointer-events:none;transition:transform .08s linear}
.ob{position:absolute;border-radius:50%;filter:blur(140px)}
.ob1{width:min(900px,95vw);height:min(900px,95vw);background:radial-gradient(circle,rgba(30,82,50,.18),transparent 70%);top:-25%;right:-20%;animation:od1 28s ease-in-out infinite}
.ob2{width:min(700px,80vw);height:min(700px,80vw);background:radial-gradient(circle,rgba(22,58,36,.14),transparent 70%);bottom:-20%;left:-25%;animation:od2 34s ease-in-out infinite}
.ob3{width:min(400px,50vw);height:min(400px,50vw);background:radial-gradient(circle,rgba(184,137,46,.03),transparent 60%);top:35%;left:45%;animation:brt 10s ease-in-out infinite}
@keyframes od1{0%,100%{transform:translate(0,0) scale(1)}35%{transform:translate(60px,-50px) scale(1.05)}70%{transform:translate(-40px,35px) scale(.95)}}
@keyframes od2{0%,100%{transform:translate(0,0)}50%{transform:translate(-70px,50px) scale(1.08)}}
@keyframes brt{0%,100%{transform:scale(1);opacity:.5}50%{transform:scale(1.35);opacity:1}}

/* flare */
.bg-fl{position:fixed;z-index:3;pointer-events:none;width:100%;height:1px;top:50%;opacity:.6}
.fl-l{position:absolute;inset:0;height:1px;background:linear-gradient(90deg,transparent 10%,rgba(184,137,46,.0) 25%,rgba(184,137,46,.04) 45%,rgba(184,137,46,.08) 50%,rgba(184,137,46,.04) 55%,rgba(184,137,46,.0) 75%,transparent 90%)}
.fl-g{position:absolute;width:160px;height:160px;border-radius:50%;top:50%;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(184,137,46,.04),transparent 70%);filter:blur(30px)}

.bg-d{position:fixed;inset:0;z-index:4;pointer-events:none;overflow:hidden}
.du{position:absolute;border-radius:50%;background:var(--au);animation:dU var(--dur) linear infinite}
@keyframes dU{0%{transform:translate(0,0) scale(1);opacity:0}5%{opacity:var(--op)}90%{opacity:var(--op)}100%{transform:translate(var(--dx),-110vh) scale(.05);opacity:0}}

.bg-n{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:.35;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.025'/%3E%3C/svg%3E");background-size:256px}
.bg-v{position:fixed;inset:0;z-index:6;pointer-events:none;background:radial-gradient(ellipse 60% 50% at 50% 48%,transparent,rgba(3,8,6,.7) 100%)}

.cb{position:fixed;left:0;right:0;z-index:7;background:var(--void);pointer-events:none}
.cb.t{top:0;height:clamp(24px,5vh,60px)}
.cb.b{bottom:0;height:clamp(24px,5vh,60px)}

/* ═══ CONTENT ═══ */
.ct{position:relative;z-index:10;display:flex;flex-direction:column;align-items:center;text-align:center;max-width:1000px;width:100%}

.br{font-family:'Fraunces',serif;font-size:clamp(10px,1.2vw,13px);font-weight:300;letter-spacing:clamp(5px,1.2vw,14px);text-transform:uppercase;color:var(--iv15);margin-bottom:clamp(56px,10vh,120px);opacity:0;animation:sU 1.4s cubic-bezier(.22,1,.36,1) 4.2s forwards}

.tw{margin-bottom:0;perspective:1000px}
.ti{font-family:'Fraunces',serif;font-size:clamp(60px,14vw,190px);font-weight:100;line-height:.85;letter-spacing:clamp(-3px,-1vw,-8px);color:var(--iv)}
.ti em{font-style:italic;font-weight:200;color:var(--au)}
.tc{display:inline-block;opacity:0;transform:translateY(70px) rotateX(60deg) scale(.85);animation:tcR 1s cubic-bezier(.16,1,.3,1) forwards;transform-origin:bottom center}
@keyframes tcR{to{opacity:1;transform:translateY(0) rotateX(0) scale(1)}}

.dv{width:48px;height:1px;background:var(--au20);margin:clamp(32px,5vh,56px) 0 clamp(28px,4vh,48px);opacity:0;animation:sU 1s ease 5.6s forwards}

.st2{font-family:'Fraunces',serif;font-size:clamp(14px,2.2vw,22px);font-weight:200;color:var(--au);letter-spacing:clamp(6px,1.5vw,16px);text-transform:uppercase;opacity:0;animation:sU 1.2s cubic-bezier(.22,1,.36,1) 5.8s forwards}

/* 3 words with gold diamonds */
.vals{display:flex;align-items:center;gap:clamp(14px,2.5vw,32px);margin-top:clamp(36px,5vh,64px);opacity:0;animation:sU 1s ease 6.4s forwards}
.val{font-family:'Fraunces',serif;font-size:clamp(12px,1.4vw,15px);font-weight:300;letter-spacing:clamp(2px,.6vw,5px);text-transform:uppercase;color:var(--iv30)}
.val-d{color:var(--au);font-size:8px;opacity:.4}

.tl{font-size:clamp(13px,1.4vw,16px);line-height:2;color:var(--iv15);max-width:440px;margin-top:clamp(32px,5vh,56px);font-weight:300;letter-spacing:.4px;opacity:0;animation:sU 1s ease 6.8s forwards}

@keyframes sU{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}

/* countdown */
.cd{display:flex;align-items:flex-start;gap:clamp(8px,2vw,24px);margin-top:clamp(56px,8vh,96px);opacity:0;animation:sU 1s ease 7.2s forwards}
.cd-b{display:flex;flex-direction:column;align-items:center;gap:14px}
.cd-n{font-family:'Fraunces',serif;font-size:clamp(42px,9vw,110px);font-weight:100;line-height:1;color:var(--iv);letter-spacing:-3px;min-width:clamp(52px,11vw,130px);transition:transform .35s cubic-bezier(.22,1,.36,1),color .35s}
.cd-n.fl{transform:scaleY(.88);color:var(--au)}
.cd-n::after{content:'';display:block;width:40%;height:1px;background:var(--iv08);margin:8px auto 0}
.cd-l{font-size:9.5px;font-weight:600;letter-spacing:4px;text-transform:uppercase;color:var(--iv08)}
.cd-s{font-family:'Fraunces',serif;font-size:clamp(24px,4vw,48px);font-weight:100;color:var(--iv08);margin-top:clamp(6px,1vw,14px);animation:sp 3s ease-in-out infinite}
@keyframes sp{0%,100%{opacity:.05}50%{opacity:.25}}

/* cta — no card, just a line */
.cta{width:100%;max-width:460px;margin-top:clamp(56px,8vh,96px);opacity:0;animation:sU 1s ease 7.6s forwards}
.cta-top{width:100%;height:1px;background:linear-gradient(90deg,transparent,var(--iv08),transparent);margin-bottom:32px}
.cta-lb{font-size:11px;font-weight:500;color:var(--iv08);letter-spacing:3px;text-transform:uppercase;margin-bottom:24px}
.cta-f{display:flex;gap:10px}
.cta-i{flex:1;padding:18px 24px;background:transparent;border:1px solid var(--iv08);border-radius:100px;font-family:'DM Sans',sans-serif;font-size:14px;color:var(--iv);outline:none;transition:all .5s cubic-bezier(.22,1,.36,1);letter-spacing:.5px}
.cta-i::placeholder{color:var(--iv08)}
.cta-i:focus{border-color:var(--au20);box-shadow:0 0 0 3px var(--au005)}
.cta-bt{padding:18px 36px;background:transparent;color:var(--au);border:1px solid var(--au20);border-radius:100px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:600;letter-spacing:2px;text-transform:uppercase;cursor:none;transition:all .5s cubic-bezier(.22,1,.36,1);white-space:nowrap;position:relative;overflow:hidden}
.cta-bt::before{content:'';position:absolute;inset:0;background:var(--au);transform:scaleX(0);transform-origin:left;transition:transform .5s cubic-bezier(.22,1,.36,1);z-index:0}
.cta-bt:hover::before{transform:scaleX(1)}
.cta-bt span{position:relative;z-index:1;transition:color .4s}
.cta-bt:hover span{color:var(--void)}
.cta-bt:hover{border-color:var(--au);box-shadow:0 0 60px var(--au005)}
.cta-ok{text-align:center;padding:8px 0}
.cta-ok-d{font-size:10px;letter-spacing:6px;text-transform:uppercase;color:var(--au);margin-bottom:16px;opacity:.5}
.cta-ok-t{font-family:'Fraunces',serif;font-size:24px;font-weight:100;color:var(--iv);letter-spacing:1px}
.cta-ok-s{font-size:12px;color:var(--iv08);margin-top:12px;letter-spacing:.5px}

/* footer */
.ft{position:relative;z-index:10;margin-top:auto;padding-top:clamp(80px,14vh,160px);display:flex;flex-direction:column;align-items:center;gap:16px}
.ft-r{width:32px;height:1px;background:var(--iv08)}
.ft-b{font-family:'Fraunces',serif;font-size:11px;font-weight:300;color:var(--iv08);letter-spacing:4px;text-transform:uppercase}

@media(max-width:640px){
  .ti{letter-spacing:-2px}
  .cd{gap:4px}
  .cd-s{font-size:20px}
  .cta-f{flex-direction:column}
  .cta-bt{padding:16px;text-align:center}
  .vals{gap:10px;flex-wrap:wrap;justify-content:center}
  .br{letter-spacing:3px;margin-bottom:36px}
  .cb{height:14px!important}
  .cursor{display:none}
}
@media(max-width:400px){
  .ti{font-size:48px}
  .cd-n{font-size:34px;min-width:40px}
}
`;

export default function NHI(){
  const[phase,setPhase]=useState(0);
  const[email,setEmail]=useState("");
  const[sent,setSent]=useState(false);
  const[hover,setHover]=useState(false);
  const cd=useCountdown(LAUNCH);
  const m=useMouse();
  const curRef=useRef(null);

  useEffect(()=>{
    const t1=setTimeout(()=>setPhase(1),2600);
    const t2=setTimeout(()=>setPhase(2),4200);
    return()=>{clearTimeout(t1);clearTimeout(t2)};
  },[]);

  /* custom cursor */
  useEffect(()=>{
    const mv=e=>{if(curRef.current){curRef.current.style.left=e.clientX+"px";curRef.current.style.top=e.clientY+"px"}};
    const enter=()=>setHover(true);
    const leave=()=>setHover(false);
    window.addEventListener("mousemove",mv,{passive:true});
    document.querySelectorAll("button,input,a,.pill").forEach(el=>{el.addEventListener("mouseenter",enter);el.addEventListener("mouseleave",leave)});
    return()=>{window.removeEventListener("mousemove",mv)};
  },[phase]);

  const submit=()=>{
    if(!email.includes("@"))return;
    window.location.href=`mailto:mustafa@nordichealthinsights.com?subject=${encodeURIComponent("Jag vill veta först")}&body=${encodeURIComponent(`Hej,\n\nJag vill vara bland de första att få veta när ni lanserar.\n\nMin e-post: ${email}\n\nMvh`)}`;
    setSent(true);
  };

  /* title chars */
  const BD=4.4;let ci=0;
  const ch=(text,italic=false)=>text.split("").map((c,i)=>{
    const d=BD+ci*.055;
    ci++;
    if(c===" ") return <span key={i}>&nbsp;</span>;
    if(italic) return <em key={i} className="tc" style={{animationDelay:`${d}s`}}>{c}</em>;
    return <span key={i} className="tc" style={{animationDelay:`${d}s`}}>{c}</span>;
  });

  /* curtain brand chars */
  const brandText="Nordic Health Insights";
  const brandChars=brandText.split("").map((c,i)=>
    c===" "?<span key={i} style={{width:8,display:"inline-block"}}>&nbsp;</span>:
    <span key={i} className="curt-ch" style={{animationDelay:`${2.0+i*.06}s`}}>{c}</span>
  );

  const ox=(m.x-.5)*40;
  const oy=(m.y-.5)*40;

  return(
    <>
      <style>{css}</style>
      <div ref={curRef} className={`cursor${hover?" hover":""}`}/>

      {/* CURTAIN */}
      <div className={`curt${phase>=2?" out":""}`}>
        <div className="curt-line"/>
        <div className="curt-brand">{brandChars}</div>
      </div>

      <div className="scene">
        <div className="bg-g">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="a" cx="50%" cy="44%" r="58%"><stop offset="0%" stopColor="#091A0F"/><stop offset="100%" stopColor="#030806"/></radialGradient>
              <radialGradient id="b" cx="74%" cy="16%" r="36%"><stop offset="0%" stopColor="#163A24" stopOpacity=".1"/><stop offset="100%" stopColor="#030806" stopOpacity="0"/></radialGradient>
              <radialGradient id="c" cx="20%" cy="78%" r="30%"><stop offset="0%" stopColor="#0E2218" stopOpacity=".08"/><stop offset="100%" stopColor="#030806" stopOpacity="0"/></radialGradient>
            </defs>
            <rect width="1440" height="900" fill="url(#a)"/><rect width="1440" height="900" fill="url(#b)"/><rect width="1440" height="900" fill="url(#c)"/>
          </svg>
        </div>

        <div className="bg-s">
          {STARS.map((s,i)=><div key={i} className="st" style={{left:`${s.x}%`,top:`${s.y}%`,width:s.s,height:s.s,"--t":`${s.t}s`,animationDelay:`${s.d}s`}}/>)}
        </div>

        <div className="bg-o" style={{transform:`translate(${ox}px,${oy}px)`}}>
          <div className="ob ob1"/><div className="ob ob2"/><div className="ob ob3"/>
        </div>

        <div className="bg-fl" style={{top:`${m.y*100}%`}}>
          <div className="fl-l"/><div className="fl-g" style={{left:`${m.x*100}%`}}/>
        </div>

        <div className="bg-d">
          {DUST.map((p,i)=><div key={i} className="du" style={{left:`${p.x}%`,top:`${p.y}%`,width:p.s,height:p.s,"--dur":`${p.dur}s`,"--op":p.op,"--dx":`${p.dx}px`,animationDelay:`${p.del}s`}}/>)}
        </div>

        <div className="bg-n"/><div className="bg-v"/>
        <div className="cb t"/><div className="cb b"/>

        <div className="ct">
          <div className="br">Nordic Health Insights</div>

          <div className="tw">
            <h1 className="ti">{ch("Kommer")}<br/>{ch("snart",true)}</h1>
          </div>

          <div className="dv"/>

          <p className="st2">Kosttillskott</p>

          <div className="vals">
            <span className="val">Vetenskap</span>
            <span className="val-d">◆</span>
            <span className="val">Renhet</span>
            <span className="val-d">◆</span>
            <span className="val">Norden</span>
          </div>

          <p className="tl">Formulerat i Norden. Grundat i vetenskap. Utan kompromisser.</p>

          <div className="cd">
            <CD v={cd.d} l="Dagar"/>
            <span className="cd-s">:</span>
            <CD v={cd.h} l="Timmar"/>
            <span className="cd-s">:</span>
            <CD v={cd.m} l="Minuter"/>
            <span className="cd-s">:</span>
            <CD v={cd.s} l="Sekunder"/>
          </div>

          <div className="cta">
            {!sent?(
              <>
                <div className="cta-top"/>
                <div className="cta-lb">Bli först att veta</div>
                <div className="cta-f">
                  <input className="cta-i" type="email" placeholder="din e-post" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()}/>
                  <button className="cta-bt" onClick={submit}><span>Notifiera mig</span></button>
                </div>
              </>
            ):(
              <div className="cta-ok">
                <div className="cta-ok-d">◆ ◆ ◆</div>
                <div className="cta-ok-t">Du är på listan</div>
                <div className="cta-ok-s">Vi hör av oss innan alla andra.</div>
              </div>
            )}
          </div>
        </div>

        <div className="ft">
          <div className="ft-r"/>
          <div className="ft-b">Nordic Health Insights HB</div>
        </div>
      </div>
    </>
  );
}
