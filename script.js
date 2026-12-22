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
// kettlebell : tourne au défilement ou au doigt
const tour=$(".tour");
if(tour&&window.TOUR){const F=window.TOUR,im=tour.querySelector("img"),N=F.length;let b=0,x=null,k=0;
 const draw=()=>{const i=((Math.round(b+scrollY/42)%N)+N)%N;if(i!==k){k=i;im.src=F[i]}};
 const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;Promise.all(F.map(s=>{const q=new Image;q.src=s;return q.decode().catch(()=>{})})).then(()=>{if(calm)return;const t0=performance.now(),tr=t=>{if(x!==null)return;const e=Math.min(1,(t-t0)/1900);b=N*(1-(1-e)**3);draw();if(e<1)requestAnimationFrame(tr);else b=0};requestAnimationFrame(tr)});
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches)on(window,"scroll",()=>{if(scrollY<1000)draw()});
 on(tour,"pointerdown",e=>{x=e.clientX;tour.classList.add("used");tour.setPointerCapture(e.pointerId)});on(tour,"pointermove",e=>{if(x===null)return;b-=(e.clientX-x)/16;x=e.clientX;draw()});for(const t of["pointerup","pointercancel"])on(tour,t,()=>x=null)}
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
// ---- animations ----
for(const n of["pageswap","pagereveal"])on(window,n,e=>{const v=e.viewTransition;if(v)for(const k of["ready","finished","updateCallbackDone"])v[k].catch(()=>{})});
const calme=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.body.insertAdjacentHTML("afterbegin",'<div class="prog"></div>');
{const h=$("h1");if(h&&!calme){const w=h.textContent.trim().split(/ +/);h.setAttribute("aria-label",h.textContent);h.innerHTML=w.map((m,i)=>`<span class="wd" aria-hidden="true" style="--i:${i}"><span></span></span>`).join(" ");h.querySelectorAll(".wd>span").forEach((s,i)=>s.textContent=w[i])}}
// texte qui s'allume au défilement
for(const s of $$(".lit")){const p=s.querySelector("p"),w=p.textContent.split(" ");p.textContent="";w.forEach((m,i)=>{const e=document.createElement("span");e.textContent=m;p.append(e,i<w.length-1?" ":"")});const l=[...p.children];
 if(calme){l.forEach(e=>e.classList.add("on"));continue}
 const f=()=>{const r=s.getBoundingClientRect(),v=innerHeight,k=(v*.45-r.top)/(r.height-v*.75);l.forEach((e,i)=>e.classList.toggle("on",i/l.length<k))};on(window,"scroll",f,{passive:true});on(window,"resize",f);f()}
// phrases à toucher
for(const b of $$(".flip"))on(b,"click",e=>{const r=b.getBoundingClientRect();if(e.detail){b.style.setProperty("--x",e.clientX-r.left+"px");b.style.setProperty("--y",e.clientY-r.top+"px")}b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
// voyage dans le temps
{const r=$("#trip");if(r){const s=r.closest("section"),l=$$(".tl li"),f=()=>{s.dataset.n=r.value;l.forEach((e,i)=>e.classList.toggle("on",i==r.value));r.setAttribute("aria-valuetext",l[r.value].querySelector("h3").textContent)};on(r,"input",f);f()}}
// chiffres qui comptent
if(!calme)for(const b of $$(".facts b")){const m=b.textContent.match(/^(\d+)( cours)$/);if(!m)continue;const o=new IntersectionObserver(([x])=>{if(!x.isIntersecting)return;o.disconnect();const t0=performance.now(),g=t=>{const e=Math.min(1,(t-t0)/1100);b.textContent=Math.round(m[1]*(1-(1-e)**3))+m[2];if(e<1)requestAnimationFrame(g)};requestAnimationFrame(g)});o.observe(b)}
// questionnaire
{const q=$("#qbox");if(q){const Q=[["Qu'est-ce qui vous ferait le plus de bien ?",["Retrouver la forme","Avoir un défi à relever","Voir du monde et décompresser"]],["Le sport et vous, en ce moment ?",["On ne se connaît plus vraiment","J'aime déjà marcher ou courir","J'aime, mais jamais seul"]],["Qu'est-ce qui vous fait revenir ?",["Ne jamais m'ennuyer","Voir mes progrès","L'ambiance"]]],
 R=[["CrossFit","Des séances variées pour retrouver la forme, à votre niveau et sans routine.","cours-crossfit.html"],["Hyrox","Un objectif clair et des progrès que l'on voit. Même si vous partez de loin.","cours-hyrox.html"],["Cours collectifs","L'énergie d'un petit groupe où l'on vous connaît par votre prénom.","cours-collectifs.html"]];
 let n=0,s=[0,0,0];const bar=()=>`<div class="qtop">${Q.map((_,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</div>`;
 const draw=foc=>{if(n<3)q.innerHTML=bar()+`<h3 tabindex="-1">${Q[n][0]}</h3><div class="opts">${Q[n][1].map((o,i)=>`<button type="button" data-i="${i}">${o}</button>`).join("")}</div>`;else{const r=R[s.indexOf(Math.max(...s))];q.innerHTML=bar()+`<div class="res"><div><p>Pour vous, on commencerait par</p><h3 class="t" tabindex="-1">${r[0]}</h3><p>${r[1]}</p></div><div class="cta"><a class="btn b1" href="essai.html">Réserver ma séance d'essai</a><a class="btn b2" href="${r[2]}">Découvrir ce cours</a><button class="again" type="button">Recommencer</button></div></div>`}if(foc)q.querySelector("h3").focus({preventScroll:true})};
 on(q,"click",e=>{const b=e.target.closest("button");if(!b)return;if(b.classList.contains("again")){n=0;s=[0,0,0]}else{s[b.dataset.i]+=n?1:1.5;n++}draw(true)});draw()}}
}
