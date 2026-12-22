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
const days=Object.keys(PLAN),val=(d,h)=>`${d.toLowerCase()} à ${h}`,url=s=>"essai.html"+(s?"?creneau="+encodeURIComponent(s):"");
// menu
const nav=$(".top nav"),bg=$(".burger"),sub=$(".sub");
on(bg,"click",()=>{const o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""});
on($(".sub>button"),"click",e=>{const o=sub.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)});
on(document,"click",e=>{if(sub&&!sub.contains(e.target)){sub.classList.remove("open");$(".sub>button").setAttribute("aria-expanded",false)}});
on(document,"keydown",e=>{if(e.key==="Escape"){sub?.classList.remove("open");if(nav?.classList.contains("open"))bg.click()}});
// réservation rapide
if($("#quick")){let day=days[new Date().getDay()]||"Lundi",pick="";
 $("#qd").innerHTML=days.map(d=>`<button class="chip" type="button" data-d="${d}" aria-label="${d}">${d.slice(0,3)}</button>`).join("");
 const draw=()=>{$$("#qd .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.d===day));$("#ql").textContent=`Horaires du ${day.toLowerCase()}`;$("#qh").innerHTML=PLAN[day].flat().map(h=>`<button class="chip" type="button" data-s="${val(day,h)}" aria-pressed="${val(day,h)===pick}">${h}</button>`).join("")};
 on($("#qd"),"click",e=>{const b=e.target.closest("button");if(b){day=b.dataset.d;pick="";draw()}});on($("#qh"),"click",e=>{const b=e.target.closest("button");if(b){pick=b.dataset.s;draw()}});
 on($("#quick"),"submit",e=>{e.preventDefault();location.href=url(pick)});draw()}
// planning
if($("#week")){$("#week").innerHTML=days.map((d,n)=>`<div class="day" style="--i:${n}"><h2>${d}</h2><div class="chips">${PLAN[d].map((l,i)=>l.length?l.map(h=>`<a class="chip" data-m="${i}" href="${url(val(d,h))}" aria-label="Essayer le ${val(d,h)}">${h}</a>`).join(""):i<2&&PLAN[d].slice(i+1).flat().length?'<span class="gap"></span>':"").join("")}</div></div>`).join("");
 on($(".filt"),"click",e=>{const b=e.target.closest("button");if(!b)return;$$(".filt button").forEach(x=>x.setAttribute("aria-pressed",x===b));$$("#week .chip").forEach(c=>c.classList.toggle("off",b.dataset.m!==""&&c.dataset.m!==b.dataset.m))})}
// conseil tarif
if($("#sim")){const T=[["Carnet de 10 séances","120 €","","12 € la séance, sans abonnement. Vous venez quand vous voulez."],["2 séances par semaine","53 €"," / mois","Environ 6 € la séance. Le bon rythme pour débuter et voir une vraie progression."],["3 séances par semaine","63 €"," / mois","Environ 5 € la séance. Pour progresser plus vite, avec des jours de repos."],["Tous les jours","72 €"," / mois","Un cours par jour si vous le souhaitez, et l'accès libre pour vous entraîner en autonomie."]];
 const bs=$$("#sim button"),f=i=>{const t=T[i];$("#sn").textContent=t[0];$("#sp").firstChild.data=t[1];$("#sp small").textContent=t[2];$("#sd").textContent=t[3]};
 bs.forEach((b,i)=>on(b,"click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));f(i)}));f(1)}
// séance d'essai
if($("#form")){const s=$("#slot");s.insertAdjacentHTML("beforeend",days.map(d=>`<optgroup label="${d}">${PLAN[d].flat().map(h=>`<option value="${val(d,h)}">${d} à ${h}</option>`).join("")}</optgroup>`).join(""));
 const q=new URLSearchParams(location.search).get("creneau");if(q&&[...s.options].some(o=>o.value===q))s.value=q;
 const upd=()=>{const n=$("#nom").value.trim();const m=`Bonjour Marlène, ${n?`je m'appelle ${n} et `:""}je souhaite réserver une séance d'essai à 15 €${s.value?`, ${s.value}`:""}. ${$("#niv").value} ${s.value?"Est-ce qu'il reste une place ?":"Quels créneaux me conseillez-vous ?"}`;$("#msg").textContent=m;$("#send").href="sms:+33675482092?&body="+encodeURIComponent(m)};
 on($("#form"),"input",upd);on($("#form"),"submit",e=>e.preventDefault());
 on($("#copy"),"click",async()=>{let ok=true;try{await navigator.clipboard.writeText($("#msg").textContent)}catch{ok=false}$("#hint").textContent=ok?"Message copié. Envoyez-le au 06 75 48 20 92.":"La copie n'a pas fonctionné. Sélectionnez le message, puis envoyez-le au 06 75 48 20 92."});upd()}
// profils
{const o=$$("#profils [role=tab]"),va=(i,f)=>{o.forEach((b,n)=>{b.setAttribute("aria-selected",n===i);b.tabIndex=n===i?0:-1;$("#p"+n).hidden=n!==i});if(f)o[i].focus()};
 o.forEach((b,i)=>{b.tabIndex=i?-1:0;on(b,"click",()=>va(i));on(b,"keydown",e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();va((i+d+o.length)%o.length,true)}})})}
// apparition au défilement
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&"IntersectionObserver"in window){const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
 for(const e of $$(".head,.portes a,.etapes li,.frise li,.liste li,.rates li,.two>*,.moitie>*"))if(e.getBoundingClientRect().top>innerHeight){e.style.setProperty("--i",e.matches("li,a")?Math.min([...e.parentElement.children].indexOf(e),5):0);e.classList.add("av");io.observe(e)}}
}
