/* Event window and shared helpers */
const $=i=>document.getElementById(i),M=["","January","February","March","April","May","June","July","August","September","October","November","December"];
const TYPE={mini:["Mini engagement","Mini engagements"],workshop:["Workshop","Workshops and training"],showcase:["Showcase","Showcases and festival"],clinic:["Clinic","Clinics"],campus:["Campus life","Campus life"]};
const src=p=>"images/"+(p.includes(".")?p:p+".jpg");
const HEX=(f,t)=>`<svg viewBox="0 0 44 48" aria-hidden="true"><path d="M22 1 42 12.500V35.500L22 47 2 35.500V12.500Z" fill="#f47a1f" stroke="#fff" stroke-width="3"/><text x="22" y="31" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="${f}" fill="#1e0d52">${t}</text></svg>`;
const ICON={
 spark:'<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M8 10h60v40H34L20 64V50H8Z" fill="#3a1a94"/><path d="M38 16q3 11 14 14-11 3-14 14-3-11-14-14 11-3 14-14Z" fill="#fff"/><path d="M80 34q3 13 15 16-12 3-15 16-3-13-15-16 12-3 15-16Z" fill="#f47a1f"/></svg>',
 rec:'<svg viewBox="0 0 100 80" aria-hidden="true"><rect x="8" y="8" width="84" height="54" rx="5" fill="#3a1a94"/><rect x="15" y="15" width="70" height="40" fill="#fff"/><circle cx="50" cy="35" r="13" fill="#cf1a62"/><path d="M38 62h24v7h12v6H26v-6h12Z" fill="#1e0d52"/></svg>',
 help:'<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M6 8h54v36H32L20 57V44H6Z" fill="#3a1a94"/><path d="M46 26h48v36H84v12L70 62H46Z" fill="#f47a1f"/><path d="M57 38h26M57 49h18" stroke="#fff" stroke-width="5"/><path d="M16 20h28M16 31h20" stroke="#fff" stroke-width="5"/></svg>'};
const PLAY='<svg viewBox="0 0 44 30" aria-hidden="true"><rect width="44" height="30" rx="8" fill="#e02020"/><path d="M17 8v14l13-7Z" fill="#fff"/></svg>';
const count=t=>EVENTS.filter(e=>!t||e.type===t).length;

let shown=EVENTS.map((_,i)=>i);
const dlg=$("dlg");let cur=0;
const openEvent=i=>{cur=i;const e=EVENTS[i],p=e.pics||[],k=shown.indexOf(i);
 dlg.innerHTML=`<button class="x" id="dx" aria-label="Close">×</button>${p.length?`<div class="gal ${e.fit?"w":""}" id="gal">${p.map((s,n)=>`<img src="${src(s)}" alt="${e.title}, photo ${n+1} of ${p.length}">`).join("")}</div>`:`<span class="ph ic" style="aspect-ratio:3/1;border:0">${ICON[e.icon]}</span>`}${p.length>1?`<div class="dt" id="dt">${p.map((s,n)=>`<button data-n="${n}" aria-label="Photo ${n+1}" aria-current="${!n}"><img src="${src(s)}" alt=""></button>`).join("")}</div>`:""}<div class="tx"><div class="date">${e.date}<small>${TYPE[e.type][0]}</small></div><h2 id="dh">${e.title}</h2>${e.where||e.time?`<p class="wh">${[e.time,e.where].filter(Boolean).join(", ")}</p>`:""}<p>${e.text}</p><div class="act">${e.video?`<a href="${e.video}" target="_blank" rel="noopener">Watch the recording</a>`:""}${e.link?`<a href="${e.link[0]}" target="_blank" rel="noopener">${e.link[1]}</a>`:""}${k>0?`<button id="pv">Previous event</button>`:""}${k<shown.length-1?`<button id="nx">Next event</button>`:""}</div></div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
 const g=$("gal"),d=$("dt");if(d){d.onclick=v=>{const b=v.target.closest("button");if(b)g.scrollTo({left:g.clientWidth*b.dataset.n,behavior:"smooth"})};
  g.onscroll=()=>{const n=Math.round(g.scrollLeft/g.clientWidth);[...d.children].forEach((b,j)=>b.setAttribute("aria-current",j===n))}}};
const step=n=>{const j=shown[shown.indexOf(cur)+n];if(j!==undefined)openEvent(j)};
dlg.addEventListener("click",ev=>{if(ev.target===dlg||ev.target.id==="dx")dlg.close();else if(ev.target.id==="pv")step(-1);else if(ev.target.id==="nx")step(1)});
dlg.addEventListener("keydown",ev=>{if(ev.key==="ArrowRight")step(1);if(ev.key==="ArrowLeft")step(-1)});


