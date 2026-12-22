{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],on=(e,t,f)=>e?.addEventListener(t,f);
// ---- PLANNING : modifier ici (matin, midi, soir) ----
const PLAN={
Lundi:[["9h45"],["12h15"],["17h30","18h30","19h30"]],
Mardi:[["9h30"],["12h15"],["17h30","18h30","19h30"]],
Mercredi:[[],["12h15"],["17h30","18h30"]],
Jeudi:[["9h30"],["12h15"],["17h30","18h30","19h30"]],
Vendredi:[["9h30"],["12h15"],["17h45","19h00"]],
Samedi:[["10h00"],[],[]]};
const days=Object.keys(PLAN),val=(d,h)=>`${d.toLowerCase()} à ${h}`;
// menu
const nav=$(".top nav"),bg=$(".burger"),sub=$(".sub");
on(bg,"click",()=>{const o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""});
on($(".sub>button"),"click",e=>{const o=sub.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)});
on(document,"click",e=>{if(sub&&!sub.contains(e.target)){sub.classList.remove("open");$(".sub>button").setAttribute("aria-expanded",false)}});
on(document,"keydown",e=>{if(e.key==="Escape"){sub?.classList.remove("open");if(nav?.classList.contains("open"))bg.click()}});
// kettlebell : tourne au défilement ou au doigt
const tour=$(".tour");
if(tour&&window.TOUR){const F=window.TOUR,im=tour.querySelector("img"),N=F.length;F.forEach(s=>{new Image().src=s});let b=0,x=null,k=0;
 const draw=()=>{const i=((Math.round(b+scrollY/42)%N)+N)%N;if(i!==k){k=i;im.src=F[i]}};
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches)on(window,"scroll",()=>{if(scrollY<1400)draw()});
 on(tour,"pointerdown",e=>{x=e.clientX;tour.setPointerCapture(e.pointerId)});on(tour,"pointermove",e=>{if(x===null)return;b-=(e.clientX-x)/16;x=e.clientX;draw()});for(const t of["pointerup","pointercancel"])on(tour,t,()=>x=null)}
// planning : un horaire touché remplit la phrase
const wk=$("#week"),mo=$("#quand");
if(wk){wk.innerHTML=days.map(d=>`<div class="day"><h2>${d}</h2><div class="chips">${PLAN[d].map((l,i)=>l.length?l.map(h=>`<button class="chip" type="button" aria-pressed="false" data-s="${val(d,h)}" aria-label="Venir essayer le ${val(d,h)}">${h}</button>`).join(""):i<2&&PLAN[d].slice(i+1).flat().length?'<span class="gap"></span>':"").join("")}</div></div>`).join("");
 on(wk,"click",e=>{const b=e.target.closest("button");if(!b)return;$$("#week button").forEach(x=>x.setAttribute("aria-pressed",x===b));let o=$("#choix");if(!o){o=new Option;o.id="choix";mo.prepend(o)}o.value=o.textContent="le "+b.dataset.s;mo.value=o.value;upd();$("#bonjour").scrollIntoView()})}
// la phrase à compléter devient un SMS
const texte=()=>{const n=$("#nom").value.trim(),q=mo.value;return `Bonjour Marlène, ${n?`moi c'est ${n}. J`:"j"}'aimerais ${$("#envie").value} et venir essayer ${$("#bonjour form").dataset.c} (15 €), ${q}. ${q.includes(" à ")?"Est-ce qu'il reste une place ?":"Quand puis-je passer ?"}`};
function upd(){$("#send").href="sms:+33675482092?&body="+encodeURIComponent(texte())}
if($("#bonjour")){on($("#bonjour"),"input",upd);on($("#bonjour form"),"submit",e=>{e.preventDefault();$("#send").click()});upd();
 on($("#copy"),"click",async()=>{let ok=true;try{await navigator.clipboard.writeText(texte())}catch{ok=false}$("#hint").textContent=ok?"C'est copié. Il ne reste plus qu'à l'envoyer au 06 75 48 20 92.":"La copie n'a pas fonctionné. Appelez-nous au 06 75 48 20 92, c'est encore plus simple."});
 const mb=$(".mob");if(mb)new IntersectionObserver(([x])=>mb.classList.toggle("off",x.isIntersecting)).observe($("#bonjour"))}
}
