/* =====================================================================
   منيو مراسي — منطق الصفحة (لا تحتاج تعديله لتغيير الأصناف)
   يعتمد على: config.js (SITE) و menu-data.js (MENU)
   ===================================================================== */

/* ---------- السايدبار والحقوق من ملف الإعدادات ---------- */
(function(){
 const ph='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
 document.getElementById("dl").innerHTML=SITE.delivery.map(n=>`<a class="sbl" href="tel:${n}">${ph}<span dir="ltr">${n}</span></a>`).join("");
 const wa=document.getElementById("wa");
 wa.href="https://wa.me/"+SITE.whatsapp.number;
 wa.querySelector("span").textContent=SITE.whatsapp.display;
 document.getElementById("wan").textContent=SITE.whatsapp.note;
 document.querySelectorAll(".cp,.sbf").forEach(e=>e.textContent=SITE.copyright);
})();

(function(){
 const ok=e=>e.target&&e.target.closest&&e.target.closest("input,textarea");
 ["contextmenu","copy","cut","dragstart","selectstart"].forEach(t=>document.addEventListener(t,e=>{if(!ok(e))e.preventDefault()}));
 document.addEventListener("keydown",e=>{
  if(ok(e)||!(e.ctrlKey||e.metaKey))return;
  if(["c","x","a","u","s"].includes(e.key.toLowerCase()))e.preventDefault();
 });
})();
(function(){
 const r=document.documentElement,btn=document.getElementById("tg"),mq=matchMedia("(prefers-color-scheme:light)"),mc=document.querySelector('meta[name="theme-color"]');
 const dark=()=>{const t=r.getAttribute("data-theme");return t?t==="dark":!mq.matches};
 function sync(){const d=dark();btn.setAttribute("aria-checked",d);if(mc)mc.content=d?"#0a1a33":"#f4f7fb"}
 btn.addEventListener("click",()=>{const t=dark()?"light":"dark";r.setAttribute("data-theme",t);try{localStorage.setItem("theme",t)}catch(e){}sync()});
 if(mq.addEventListener)mq.addEventListener("change",sync);
 sync();
})();
(function(){const b=document.querySelector(".brand");if(!b)return;
 b.innerHTML=[...b.dataset.t].map((c,i)=>`<span aria-hidden="true" style="--i:${i}">${c}</span>`).join("");
})();
const m=document.getElementById("m"),tb=document.getElementById("tb");
let ci=0;
MENU.forEach((g,gi)=>{
 const gid="g"+gi;
 tb.insertAdjacentHTML("beforeend",`<a href="#${gid}" data-g="${gid}">${g.t}</a>`);
 const secs=g.c.map(c=>{
  const id="c"+(ci++);
  const rows=c[2].map(s=>{
   const [n,p,d]=s.split("|"),ps=p.split("/");
   const pr=ps.map((x,k)=>`<b>${x}${c[1]?`<i>${c[1][k]}</i>`:""}</b>`).join("");
   return `<div class="it" data-s="${n} ${d||""}"><div>${n}${d?`<small>${d}</small>`:""}</div><div class="pr">${pr}</div></div>`;
  }).join("");
  return `<section id="${id}" class="cl${g.c.length===1?" solo":""}"><h2 role="button" tabindex="0" aria-expanded="false">${c[0]}<span class="ar">▾</span></h2><div class="card">${rows}</div></section>`;
 }).join("");
 m.insertAdjacentHTML("beforeend",`<div class="grp" id="${gid}"><div class="gh" role="heading" aria-level="2"><span>${g.t}</span></div><div class="gl${g.c.length===1?" one":""}">${secs}</div></div>`);
});
function op(s,o){s.classList.toggle("cl",!o);s.querySelector("h2").setAttribute("aria-expanded",o)}
function flt(){
 const v=document.getElementById("q").value.trim();let any=false;
 document.querySelectorAll("section").forEach(s=>{
  let n=0;
  s.querySelectorAll(".it").forEach(r=>{const h=!r.dataset.s.includes(v);r.style.display=h?"none":"";if(!h)n++;});
  s.style.display=n?"":"none";if(n)any=true;op(s,!!v&&n>0);
 });
 document.querySelectorAll(".grp").forEach(g=>{g.style.display=[...g.querySelectorAll("section")].some(x=>x.style.display!=="none")?"":"none"});
 tb.style.display=v?"none":"";
 document.getElementById("no").style.display=any?"none":"block";
}
document.getElementById("q").addEventListener("input",flt);
tb.firstElementChild.classList.add("on");
const bar=document.querySelector(".bar"),topb=document.querySelector(".top"),rm=matchMedia("(prefers-reduced-motion:reduce)"),root=document.documentElement;
let lock=false,raf=0;
const stuckH=()=>getComputedStyle(bar).position==="sticky"?topb.offsetHeight+bar.offsetHeight:0;
function mark(id){
 tb.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.dataset.g===id));
 const a=tb.querySelector("a.on");if(!a)return;
 const r=a.getBoundingClientRect(),t=tb.getBoundingClientRect();
 tb.scrollBy({left:(r.left+r.width/2)-(t.left+t.width/2),behavior:rm.matches?"auto":"smooth"});
}
function stop(){if(raf){cancelAnimationFrame(raf);raf=0}lock=false;root.style.scrollBehavior=""}
function goTo(y,done){
 const from=scrollY,max=root.scrollHeight-innerHeight;y=Math.max(0,Math.min(y,max));
 const d=y-from;
 if(rm.matches||Math.abs(d)<2){scrollTo({top:y,behavior:"instant"});done&&done();return}
 const dur=Math.min(900,Math.max(380,Math.abs(d)*.35)),t0=performance.now();
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 root.style.scrollBehavior="auto";
 (function step(now){
  const p=Math.min(1,(now-t0)/dur);
  scrollTo({top:from+d*ease(p),behavior:"instant"});
  if(p<1)raf=requestAnimationFrame(step);else{raf=0;root.style.scrollBehavior="";done&&done()}
 })(t0);
}
tb.addEventListener("click",e=>{
 const a=e.target.closest("a");if(!a)return;e.preventDefault();
 const g=document.getElementById(a.dataset.g),h=g.querySelector(".gh");
 stop();lock=true;mark(g.id);
 const off=stuckH();
 goTo(h.getBoundingClientRect().top+scrollY-off-10,()=>{
  lock=false;h.classList.remove("pulse");void h.offsetWidth;h.classList.add("pulse");
  h.setAttribute("tabindex","-1");h.focus({preventScroll:true});
 });
});
document.addEventListener("animationend",e=>{if(e.target.parentNode&&e.target.parentNode.classList.contains("pulse"))e.target.parentNode.classList.remove("pulse")});
["wheel","touchstart","mousedown","keydown"].forEach(t=>addEventListener(t,e=>{if(lock&&!tb.contains(e.target))stop()},{passive:true}));
let io;
function setup(){
 document.documentElement.style.setProperty("--th",topb.offsetHeight+"px");
 const h=stuckH();
 document.documentElement.style.setProperty("--bh",h+"px");
 if(!("IntersectionObserver" in window))return;
 if(io)io.disconnect();
 io=new IntersectionObserver(es=>es.forEach(en=>{if(lock||!en.isIntersecting)return;mark(en.target.id)}),{rootMargin:`-${h+20}px 0px -60% 0px`});
 document.querySelectorAll(".grp").forEach(g=>io.observe(g));
}
setup();
if("ResizeObserver" in window){const ro=new ResizeObserver(setup);ro.observe(bar);ro.observe(topb)}else addEventListener("resize",setup);
function tgl(h){const s=h.parentNode;op(s,s.classList.contains("cl"))}
m.addEventListener("click",e=>{const h=e.target.closest("h2");if(h)tgl(h)});
m.addEventListener("keydown",e=>{const h=e.target.closest("h2");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();tgl(h)}});

(function(){
 const sb=document.getElementById("sb"),v=document.getElementById("sbv"),b=document.getElementById("mb"),x=document.getElementById("sbx"),r=document.documentElement;
 let t;
 function open(){clearTimeout(t);v.hidden=false;void v.offsetWidth;sb.classList.add("on");v.classList.add("on");sb.setAttribute("aria-hidden","false");b.setAttribute("aria-expanded","true");r.classList.add("nos");x.focus({preventScroll:true})}
 function close(f){sb.classList.remove("on");v.classList.remove("on");sb.setAttribute("aria-hidden","true");b.setAttribute("aria-expanded","false");r.classList.remove("nos");t=setTimeout(()=>{v.hidden=true},320);if(f)b.focus({preventScroll:true})}
 b.addEventListener("click",()=>sb.classList.contains("on")?close(true):open());
 x.addEventListener("click",()=>close(true));
 v.addEventListener("click",()=>close(true));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sb.classList.contains("on"))close(true)});
})();
