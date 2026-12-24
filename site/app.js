"use strict";
/* JohnPaul's Ancestors: app views. All facts come from data.js and research.js; this file only lays them out. */
const F = window.FAMILY, P = F.people, S = F.sources, R = window.RESEARCH || {details:{},memberships:[],prominence:[],deadEnds:[]};
const BR = {
  roche:  {name:"Roche",  fill:"#e3d8c8", dark:"#94744f", who:"Father’s father", from:"Limerick & Kerry"},
  begley: {name:"Begley", fill:"#d3e3cc", dark:"#5c8752", who:"Father’s mother", from:"South Armagh & Louth"},
  lasalle:{name:"LaSalle",fill:"#cfdce8", dark:"#52779a", who:"Mother’s father", from:"Québec, France & Ireland"},
  kent:   {name:"Kent",   fill:"#e9d4d3", dark:"#a0676b", who:"Mother’s mother", from:"Ireland, Austria & New York"},
  root:   {name:"",       fill:"#ecebe4", dark:"#8c8d85", who:"", from:""}
};
const LINES = ["roche","begley","lasalle","kent"];
const GRADE = {ok:"Confirmed", strong:"Probable", family:"Family memory", lead:"Lead", possible:"Possible line", unknown:"Not yet found"};
const GRADE_NOTE = {ok:"A record names this person and their link to the next generation.", strong:"The records agree, but no single record proves the link outright.", family:"Known from the family; no record found yet.", lead:"A clue that still needs checking.", possible:"One of several candidates; the link is not proven.", unknown:"Nobody has been identified here yet."};
const OPAC = {ok:1, strong:.72, family:.5, lead:.34, possible:.22, unknown:0};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fold = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g,"").replace(/\s+/g," ");
const gen = n => Math.floor(Math.log2(+n));
const cleanName = s => String(s||"").replace(/\s*\(same (man |woman |person )?as [^)]*\)/i,"");
const dupOf = p => { const m=((p.name||"")+" "+(p.full||"")).match(/same (?:man |woman |person )?as (\d+)/i); return m?+m[1]:null; };
const initials = s => { const w=cleanName(s).replace(/\(.*?\)/g,"").split(/[\s-]+/).filter(x=>/^[A-ZÀ-Ý]/.test(x)); return w.length ? (w[0][0]+(w.length>1?w.at(-1)[0]:"")) : "?"; };
const yearOf = s => +((String(s||"").match(/1[5-9]\d\d|20\d\d/)||[0])[0]);
const sortYear = s => yearOf(s)||9999;
const pad4 = n => String(n).padStart(4,"0");
const chev = `<svg class="chev" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true"><path d="M2 1.5 6.5 6 2 10.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
const down = `<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`;
const target = `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/><path d="M8 0v2.5M8 13.5V16M0 8h2.5M13.5 8H16" stroke="currentColor" stroke-width="1.3"/></svg>`;
const pin = `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15s5-4.6 5-8.6A5 5 0 0 0 3 6.4C3 10.4 8 15 8 15z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="6.5" r="1.7" fill="currentColor"/></svg>`;
const pageIco = `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="2.5" width="5.5" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="2.5" width="5.5" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`;
const extIco = `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 2h5v5M14 2 7 9" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`;

function branchOf(n){ n=+n; if(P[n]&&P[n].branch&&P[n].branch!=="root") return P[n].branch; let m=n; while(m>7) m=m>>1; return {4:"roche",5:"begley",6:"lasalle",7:"kent",2:"roche",3:"lasalle",1:"root"}[m]||"root"; }
function rel(n){
  n=+n; if(n===1) return "Starting person";
  const g=gen(n), male=n%2===0;
  const side = n<4 ? "" : ((n >> (g-1)) === 2 ? "Paternal " : "Maternal ");
  const base = g===1 ? (male?"Father":"Mother") : g===2 ? (male?"grandfather":"grandmother") : (g===3?"great-":(g-2)+"× great-") + (male?"grandfather":"grandmother");
  return (side+base).replace(/^./,c=>c.toUpperCase());
}
const isImm = p => /immigrant/i.test(p.full||"") || /^An immigrant to New France/.test(p.story||"");
const ownerCache = {};
const owners = k => ownerCache[k] ||= Object.keys(P).filter(n=>(P[n].src||[]).includes(k)).map(Number).filter(n=>!dupOf(P[n]));
const lineCache = {};
const srcLine = k => lineCache[k] ||= (()=>{ const o=owners(k); if(!o.length) return "root"; const c={}; o.forEach(n=>{const b=branchOf(n); c[b]=(c[b]||0)+1;}); return Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0]; })();
const srcLines = k => new Set(owners(k).map(branchOf).concat([srcLine(k)]));
const NREC = n => ((P[n]||{}).src||[]).filter(k=>S[k]).length;
const WELL = n => NREC(n)>=8;
const MEM={}; R.memberships.forEach(m=>{ (MEM[m.n] ||= []).push(m); });
const PROM={}; R.prominence.forEach(p=>{ if(p.n) (PROM[p.n] ||= []).push(p); });
const DEAD={}; R.deadEnds.forEach(d=>{ if(d.n) (DEAD[d.n] ||= []).push(d); });
const LEADS={}; (R.leads||[]).forEach(l=>{ if(l.n) (LEADS[l.n] ||= []).push(l); });
const stWord = s => { s=String(s||"").toLowerCase(); return s.startsWith("certain")?"confirmed":s.startsWith("possible")?"possible":"probable"; };
function socKey(s){ s=(s||"").toLowerCase(); if(s.includes("fille")) return "fdr"; if(s.includes("carignan")) return "car"; if(s.includes("union")||s.includes("suvcw")||s.includes("duvcw")) return "uv"; if(s.includes("pioneer")||s.includes("1663")||s.includes("first famil")) return "pio"; return "oth"; }
const SOC = {fdr:{t:"Filles du roi",d:"Young women sent to New France at the King’s expense in 1663–73 to marry settlers. Descendants can join the Société des Filles du roi et soldats du Carignan.",b:"Fille du roi"},
  car:{t:"Carignan-Salières Regiment",d:"The French regiment sent in 1665 to defend New France; many of its soldiers stayed and settled.",b:"Carignan-Salières"},
  pio:{t:"Pioneers of New France, before 1663",d:"Settlers established in Canada before royal government began in 1663.",b:"Pioneer before 1663"},
  uv:{t:"Union veterans of the Civil War",d:"Descendants of Union soldiers can join the Sons or Daughters of Union Veterans once each generation is proven.",b:"Union soldier"},
  oth:{t:"Other heritage lines",d:"",b:"Heritage"}};
const HL = {
  3178:"Lieutenant in the Carignan-Salières Regiment, sent to defend New France in 1665. His half-brother François was seigneur (lord of the manor) of Verchères, and François’s daughter Madeleine became a national heroine for defending the fort there in 1692. André himself held no noble title.",
  6278:"A royal river pilot and one of Québec’s first settlers, there from the 1620s. The Plains of Abraham, where the 1759 battle for Québec was fought, are named after him.",
  6350:"An officer of the royal mounted constabulary (exempt de la maréchaussée) in Paris, named in a 1664 Paris act.",
  6284:"A master surgeon (maître chirurgien) in France.",
  3142:"A master joiner and sculptor (maître menuisier et sculpteur) in New France.",
  12682:"A physician (médecin) in Paris.",
  12550:"A sergeant of the provost court of Nancy, in Lorraine.",
  6396:"Militia captain for the Cap de Varennes shore, dealing directly with the seigneurs of Varennes.",
  3160:"A royal notary at Beaumont. His place in the tree rests on Charlotte Adam’s parents, which is probable but not yet proven.",
  6306:"Born into a Protestant (Huguenot) family at Meaux, son of a master leather-dresser; he became Catholic in Canada.",
  3174:"A corporal in the colonial troops (troupes de la Marine), 1692.",
  1574:"A soldier in the colonial troops (troupes de la Marine), 1698.",
  14:"A physician: Columbia College 1923, medical degree 1926, lieutenant in the Army Medical Reserve and assistant surgeon at Roosevelt Hospital.",
  30:"An early figure in the film trade: New York buyer for a London film distributor from 1913, profiled with his portrait in Moving Picture World in 1915.",
  62:"Road commissioner of Hastings-on-Hudson and, for 25 years, superintendent of the Robert Behr estate.",
  28:"A New York City police officer; his brother James served on the force too."
};
const PORTRAIT = {8:"rr_declPR1932", 30:"mpw1915"};
function badges(n){
  const p=P[n]||{}, out=[], seen=new Set();
  (MEM[n]||[]).forEach(m=>{ const k=socKey(m.society); if(seen.has(k)) return; seen.add(k); const st=stWord(m.status); out.push(`<span class="badge" title="${esc(m.society)}: ${esc(m.status)}">${esc(SOC[k].b)}${st!=="confirmed"?` · ${st}`:""}</span>`); });
  if(WELL(n)) out.push(`<span class="badge soft">Well documented · ${NREC(n)} records</span>`);
  if(isImm(p)) out.push(`<span class="badge soft">Immigrant</span>`);
  return out.join("");
}
const face = n => { const p=P[n]; return `<span class="face" style="background:${BR[branchOf(n)].fill}">${esc(p?initials(p.name):"?")}</span>`; };
const thumb = k => S[k]&&S[k].img ? `style="background-image:url('img/thumbs/${esc(S[k].img)}')"` : "";
const thumbTxt = k => S[k]&&S[k].img ? "" : `<svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M2 1h7l3 3v11H2z" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M4.5 7h5M4.5 9.5h5M4.5 12h3" stroke="currentColor" stroke-width="1"/></svg>`;

/* ---------- pan + zoom for an SVG ---------- */
function zoomable(svg, onChange){
  const st={vb:[0,0,100,100],full:[0,0,100,100],pts:new Map(),moved:false,travel:0,dist:0,maxZoom:400};
  const set=v=>{ st.vb=v; svg.setAttribute("viewBox",v.map(x=>+x.toFixed(2)).join(" ")); onChange&&onChange(st); };
  const scale=()=>{ const r=svg.getBoundingClientRect(), v=st.vb; return Math.max(v[2]/r.width,v[3]/r.height); };
  const toSvg=(cx,cy)=>{ const r=svg.getBoundingClientRect(), v=st.vb, k=scale(); const ox=v[0]+v[2]/2-(r.width*k)/2, oy=v[1]+v[3]/2-(r.height*k)/2; return [ox+(cx-r.left)*k, oy+(cy-r.top)*k]; };
  st.set=set; st.toSvg=toSvg;
  st.pct=()=>Math.round(st.full[2]/st.vb[2]*100);
  st.zoom=(f,cx,cy)=>{ const r=svg.getBoundingClientRect(); if(cx==null){cx=r.left+r.width/2; cy=r.top+r.height/2;}
    const v=st.vb, [px,py]=toSvg(cx,cy); let w=v[2]/f, h=v[3]/f;
    const minW=st.full[2]/st.maxZoom, maxW=st.full[2]*1.5;
    if(w<minW){ h*=minW/w; w=minW; } if(w>maxW){ h*=maxW/w; w=maxW; }
    set([px-(px-v[0])*w/v[2], py-(py-v[1])*h/v[3], w, h]); };
  st.fit=()=>set(st.full.slice());
  st.center=(x,y,w)=>{ const r=svg.getBoundingClientRect(); const h=w*r.height/Math.max(1,r.width); set([x-w/2,y-h/2,w,h]); };
  st.pan=(dx,dy)=>{ const v=st.vb,k=scale(); set([v[0]+dx*k,v[1]+dy*k,v[2],v[3]]); };
  svg.addEventListener("wheel",e=>{ e.preventDefault(); hintGone();
    const mouse = !e.ctrlKey && Math.abs(e.deltaY)>=50 && !e.deltaX && e.deltaMode===0 && Number.isInteger(e.deltaY);
    if(e.ctrlKey||e.metaKey||mouse||e.deltaMode===1) st.zoom(Math.exp(-e.deltaY*(e.ctrlKey?0.012:0.002)), e.clientX, e.clientY);
    else st.pan(e.deltaX, e.deltaY); },{passive:false});
  svg.addEventListener("pointerdown",e=>{ st.pts.set(e.pointerId,[e.clientX,e.clientY]); st.moved=false; st.travel=0; st.dist=0; });
  svg.addEventListener("pointermove",e=>{ if(!st.pts.has(e.pointerId)) return; const prev=st.pts.get(e.pointerId); st.pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(st.pts.size===1){ const dx=e.clientX-prev[0], dy=e.clientY-prev[1]; st.travel+=Math.abs(dx)+Math.abs(dy);
      if(st.travel>5){ if(!st.moved){ st.moved=true; hintGone(); try{svg.setPointerCapture(e.pointerId);}catch(_){} svg.classList.add("dragging"); } st.pan(-dx,-dy); } }
    else if(st.pts.size===2){ const [a,b]=[...st.pts.values()], d=Math.hypot(a[0]-b[0],a[1]-b[1]); if(st.dist) st.zoom(d/st.dist,(a[0]+b[0])/2,(a[1]+b[1])/2); st.dist=d; st.moved=true; } });
  const up=e=>{ st.pts.delete(e.pointerId); if(st.pts.size<2) st.dist=0; svg.classList.remove("dragging"); setTimeout(()=>{ if(!st.pts.size) st.moved=false; },0); };
  svg.addEventListener("pointerup",up); svg.addEventListener("pointercancel",up); svg.addEventListener("pointerleave",e=>{ if(e.pointerType==="mouse") up(e); });
  svg.addEventListener("click",e=>{ if(st.moved){ e.stopPropagation(); e.preventDefault(); } },true);
  return st;
}
function hintGone(){ $("#fanHint").classList.add("gone"); }

/* ---------- state ---------- */
let VIEW="tree", TREEMODE="fan", ARTMODE="gallery", TLMODE="stories";
let FOCUS=1, SEL=0, FANGEN=99, PEDGEN=4, ARTLINE="all", TLLINE="all", MAPLINE="all", JOURNEYS=false, CELL=130;
const MAXGEN = Math.max(...Object.keys(P).map(n=>gen(+n)));

/* ---------- fan chart ---------- */
const RW=[92,104,96,88,80,66,54,45,38,33,29,25,22,20,18,16,15,14];
let FCX=0, FCY=0, ANG={}, RG=[];
const polar=(r,a)=>{ const t=a*Math.PI/180; return [FCX+r*Math.cos(t), FCY-r*Math.sin(t)]; };
function arcPath(r0,r1,a0,a1){ const [x0,y0]=polar(r1,a0),[x1,y1]=polar(r1,a1),[x2,y2]=polar(r0,a1),[x3,y3]=polar(r0,a0); const lg=(a0-a1)>180?1:0; return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r1} ${r1} 0 ${lg} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)} A${r0} ${r0} 0 ${lg} 0 ${x3.toFixed(2)} ${y3.toFixed(2)} Z`; }
const hasAnc = n => !!(P[2*n]||P[2*n+1]);
const inLine = (n,f) => { const d=gen(n)-gen(f); return d>=0 && (n>>d)===f; };
function maxRel(f){ let m=4; for(const k in P){ const n=+k; if(inLine(n,f)) m=Math.max(m,gen(n)-gen(f)); } return m; }
const FZ = zoomable($("#fan"), st=>{ if(VIEW==="tree"&&TREEMODE==="fan") setPct(st.pct()); });
function fan(reset){
  const G=Math.min(maxRel(FOCUS), FANGEN); RG=[]; let acc=0;
  for(let g=0;g<=G;g++){ const w=RW[Math.min(g,RW.length-1)]; RG.push([acc,acc+w]); acc+=w; }
  const Rr=acc; FCX=Rr; FCY=Rr;
  let defs="", out=""; ANG={};
  const Wc={};
  const W=n=>{ if(Wc[n]!=null) return Wc[n]; const f=P[2*n],m=P[2*n+1]; return Wc[n]=(f||m)?(f?W(2*n):0)+(m?W(2*n+1):0):1; };
  const lay=(n,a0,a1,g)=>{ ANG[n]=[a0,a1,g]; if(g>=G) return; const f=2*n, m=2*n+1, gf=g+1;
    const sF=!!P[f]||gf<=4, sM=!!P[m]||gf<=4; if(!sF&&!sM) return;
    const share=sF&&sM ? (gf<=2 ? .5 : .25+.5*((P[f]?W(f):1)/((P[f]?W(f):1)+(P[m]?W(m):1)))) : (sF?1:0);
    const md=a0-(a0-a1)*share; if(sF) lay(f,a0,md,gf); if(sM) lay(m,md,a1,gf); };
  lay(FOCUS,180,0,0);
  for(const key of Object.keys(ANG)){
    const n=+key, p=P[n], [a0,a1,g]=ANG[key], [r0,r1]=RG[g], ringW=r1-r0, mid=(a0+a1)/2;
    const br=branchOf(n), grade=p?p.grade:"unknown", c=BR[br];
    const op=OPAC[grade]??.3, empty=grade==="unknown", dash=empty||grade==="lead"||grade==="possible";
    const gap = g>8 ? .35 : g>5 ? .8 : 1.6;
    let shape;
    if(g===0) shape=`<path class="shape" d="M${FCX-r1} ${FCY} A${r1} ${r1} 0 0 1 ${FCX+r1} ${FCY} Z" fill="#fbfaf6" stroke="#d6d4ca" stroke-width="1"/>`;
    else shape=`<path class="shape" d="${arcPath(r0+gap/2,r1-gap/2,a0-(g>8?.02:.25),a1+(g>8?.02:.25))}" fill="${empty?"none":c.fill}" fill-opacity="${empty?0:Math.max(op,.18)}" stroke="${dash?c.dark:"none"}" stroke-opacity="${dash?.45:0}" stroke-width="${dash?(g>8?.4:.9):0}" ${dash?'stroke-dasharray="4 3"':""}/>`;
    const name = p ? cleanName(p.name) : (g>=4 ? "" : "Not yet found");
    const yrs = p ? (p.years||"") : "";
    const tc = empty ? "#a3a39a" : "#2b2c27";
    let label="";
    if(g===0){
      const nm = name.length>16 ? name.split(" ").slice(0,-1).join(" ")||name : name;
      label=`<text x="${FCX}" y="${FCY-34}" text-anchor="middle" fill="#1f201d" font-size="${nm.length>13?19:22}">${esc(nm)}</text><text x="${FCX}" y="${FCY-14}" text-anchor="middle" fill="#8c8d85" font-family="Inter,sans-serif" font-size="10.5">${FOCUS===1?"Start here":esc(yrs||rel(FOCUS))}</text>`;
    } else if(g<=2){
      const rm=(r0+r1)/2+(g===1?6:5), id=`tp${n}`;
      const [sx,sy]=polar(rm,a0-2),[ex,ey]=polar(rm,a1+2), [sx2,sy2]=polar(rm-20,a0-2),[ex2,ey2]=polar(rm-20,a1+2);
      defs+=`<path id="${id}" d="M${sx} ${sy} A${rm} ${rm} 0 0 1 ${ex} ${ey}"/><path id="${id}b" d="M${sx2} ${sy2} A${rm-20} ${rm-20} 0 0 1 ${ex2} ${ey2}"/>`;
      const maxc=g===1?30:18, nm=name.length>maxc?name.slice(0,maxc-1)+"…":name, fs=g===1?22:(nm.length>14?16:18);
      label=`<text fill="${tc}" font-size="${fs}"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${esc(nm)}</textPath></text>`+(yrs?`<text fill="#77786f" font-family="Inter,sans-serif" font-size="11"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${esc(yrs)}</textPath></text>`:"");
    } else if(name){
      const rm=(r0+r1)/2, [tx,ty]=polar(rm,mid), rot=mid<90?-mid:180-mid, arc=rm*(a0-a1)*Math.PI/180;
      const fs=Math.min(g===3?17:14, arc*(yrs?0.36:0.6)), chars=Math.max(3,Math.floor((ringW-6)/(fs*0.48)));
      const nm=name.length>chars?name.slice(0,chars-1)+"…":name, ychars=Math.floor((ringW-6)/(fs*0.45));
      label=`<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) rotate(${rot.toFixed(3)})"><text text-anchor="middle" y="${(yrs?-fs*0.12:fs*0.35).toFixed(3)}" fill="${tc}" font-size="${fs.toFixed(3)}">${esc(nm)}</text>${yrs&&ychars>=4?`<text text-anchor="middle" y="${(fs*0.92).toFixed(3)}" fill="#77786f" font-family="Inter,sans-serif" font-size="${(fs*0.62).toFixed(3)}">${esc(yrs.length>ychars?yrs.slice(0,ychars):yrs)}</text>`:""}</g>`;
    }
    out+=`<g class="seg ${n===SEL?"sel":""}" data-n="${n}" ${p?`tabindex="${g<5?0:-1}" role="button" aria-label="${esc(name)}${yrs?", "+esc(yrs):""}"`:""}>${shape}${label}</g>`;
  }
  out+=`<text x="${FCX-Rr+8}" y="${FCY+26}" font-size="10.5" fill="#a3a39a" letter-spacing="1.6" font-family="Inter,sans-serif">FATHER’S ${FOCUS===1?"SIDE":"LINE"}</text><text x="${FCX+Rr-8}" y="${FCY+26}" font-size="10.5" fill="#a3a39a" text-anchor="end" letter-spacing="1.6" font-family="Inter,sans-serif">MOTHER’S ${FOCUS===1?"SIDE":"LINE"}</text>`;
  $("#fan").innerHTML=`<defs>${defs}</defs>${out}`;
  const w=2*Rr, h=Rr+40;
  FZ.full=[-w*.06, -h*.2, w*1.12, h*1.48];
  if(reset) FZ.fit();
}
function focusFan(n){ FOCUS=n; fan(true); renderTools(); }
(function fanEvents(){
  const svg=$("#fan"), tip=document.createElement("div"); tip.className="ftip"; tip.hidden=true; document.body.append(tip);
  svg.addEventListener("click",e=>{ const g=e.target.closest(".seg"); if(!g) return; const n=+g.dataset.n; if(P[n]) openPerson(n); });
  svg.addEventListener("dblclick",e=>{ const g=e.target.closest(".seg"); if(!g) return; const n=+g.dataset.n; if(P[n]&&hasAnc(n)&&n!==FOCUS) focusFan(n); });
  svg.addEventListener("keydown",e=>{ const g=e.target.closest(".seg"); if(g&&(e.key==="Enter"||e.key===" ")){ e.preventDefault(); openPerson(+g.dataset.n); } });
  svg.addEventListener("pointermove",e=>{ const g=e.target.closest(".seg"); const p=g&&P[+g.dataset.n]; if(!p||e.pointerType!=="mouse"||svg.classList.contains("dragging")){ tip.hidden=true; return; } tip.hidden=false; tip.textContent=cleanName(p.name)+(p.years?" · "+p.years:""); tip.style.left=e.clientX+"px"; tip.style.top=e.clientY+"px"; });
  svg.addEventListener("pointerleave",()=>tip.hidden=true);
})();
function showInTree(n){
  go("tree"); if(TREEMODE!=="fan"){ TREEMODE="fan"; treeMode(); }
  if(!inLine(n,FOCUS)){ FOCUS=1; }
  if(gen(n)-gen(FOCUS)>FANGEN) FANGEN=99;
  SEL=n; fan(false); renderTools();
  const a=ANG[n]; if(!a) return;
  const [a0,a1,g]=a, [r0,r1]=RG[g], [x,y]=polar((r0+r1)/2,(a0+a1)/2);
  const span=Math.max(r1*(a0-a1)*Math.PI/180*4, (r1-r0)*8, 260);
  const w=Math.min(span, FZ.full[2]), r=$("#fan").getBoundingClientRect(), side=$("#side");
  const covered = !side.hidden && innerWidth>760 ? side.getBoundingClientRect().width+12 : 0;
  const k = w/Math.max(1,r.width);
  FZ.center(x + (covered/2)*k, y, w);
}

/* ---------- pedigree ---------- */
const BT={W:224,H:50,GX:284,GAP:14};
const TZ = zoomable($("#btree"), st=>{ if(VIEW==="tree"&&TREEMODE==="pedigree") setPct(st.pct()); }); TZ.maxZoom=60;
const BPOS={};
function pedigree(){
  for(const k in BPOS) delete BPOS[k];
  const lim=PEDGEN>=MAXGEN?99:PEDGEN;
  const include=n=>P[n]&&gen(n)<=lim;
  const OFF={};
  const lay=n=>{
    const f=include(2*n)?lay(2*n):null, m=include(2*n+1)?lay(2*n+1):null, top=[0], bot=[BT.H];
    if(f&&m){ let d=-Infinity; for(let k=0;k<Math.min(f.bot.length,m.top.length);k++) d=Math.max(d,f.bot[k]+BT.GAP-m.top[k]);
      const fo=-d/2, mo=d/2; OFF[2*n]=fo; OFF[2*n+1]=mo;
      for(let k=0;k<Math.max(f.top.length,m.top.length);k++){ const t=[],b=[]; if(k<f.top.length){t.push(f.top[k]+fo);b.push(f.bot[k]+fo);} if(k<m.top.length){t.push(m.top[k]+mo);b.push(m.bot[k]+mo);} top.push(Math.min(...t)); bot.push(Math.max(...b)); }
    } else if(f||m){ const c=f||m, cn=f?2*n:2*n+1; OFF[cn]=0; for(let k=0;k<c.top.length;k++){ top.push(c.top[k]); bot.push(c.bot[k]); } }
    return {top,bot};
  };
  const C=lay(1);
  const place=(n,y)=>{ BPOS[n]={x:gen(n)*BT.GX,y}; for(const c of [2*n,2*n+1]) if(include(c)) place(c,y+OFF[c]); };
  place(1,0);
  const minY=Math.min(...C.top), tot=Math.max(...C.bot)-minY; for(const k in BPOS) BPOS[k].y-=minY;
  const G=Math.max(...Object.keys(BPOS).map(gen));
  let edges="", nodes="", heads="";
  const GN=["You","Parents","Grandparents","Great-grandparents"];
  for(let g=0;g<=G;g++) heads+=`<text x="${g*BT.GX}" y="-30" class="bth">${g<4?GN[g]:(g-2)+"× great-grandparents"}</text><text x="${g*BT.GX}" y="-12" class="bthn">Generation ${g+1}</text>`;
  for(const k of Object.keys(BPOS)){
    const n=+k, b=BPOS[n], p=P[n], c=BR[branchOf(n)];
    for(const ch of [2*n,2*n+1]) if(BPOS[ch]){ const a=BPOS[ch], x1=b.x+BT.W, y1=b.y+BT.H/2, x2=a.x, y2=a.y+BT.H/2, xm=x1+(x2-x1)/2; edges+=`<path d="M${x1} ${y1} H${xm} V${y2} H${x2}" stroke="${BR[branchOf(ch)].dark}"/>`; }
    const nm=cleanName(p.name), sub=[p.years,p.place].filter(Boolean).join(" · "), dash=p.grade==="lead"||p.grade==="family"||p.grade==="possible";
    nodes+=`<g role="button" tabindex="0" class="bn ${n===SEL?"sel":""}" data-n="${n}" transform="translate(${b.x} ${b.y})"><title>${esc(nm)} · ${esc(rel(n))}</title>
      <rect class="box" width="${BT.W}" height="${BT.H}" rx="12" stroke="${c.dark}" stroke-opacity=".35" ${dash?'stroke-dasharray="4 3"':""}/>
      <rect x="0" y="0" width="${BT.W}" height="${BT.H}" rx="12" fill="${c.fill}" fill-opacity="${(OPAC[p.grade]??.4)*.55}" pointer-events="none"/>
      <text x="14" y="21" class="btn1">${esc(nm.length>26?nm.slice(0,25)+"…":nm)}</text><text x="14" y="38" class="btn2">${esc(sub.length>38?sub.slice(0,37)+"…":sub)}</text></g>`;
  }
  $("#btree").innerHTML=`<g class="bte">${edges}</g>${heads}${nodes}`;
  TZ.full=[-60,-180,G*BT.GX+BT.W+120,tot+320];
  TZ.fit();
}
$("#btree").addEventListener("click",e=>{ const g=e.target.closest(".bn"); if(g) openPerson(+g.dataset.n); });
$("#btree").addEventListener("keydown",e=>{ const g=e.target.closest(".bn"); if(g&&(e.key==="Enter"||e.key===" ")){ e.preventDefault(); openPerson(+g.dataset.n); } });

/* ---------- people list ---------- */
let DL="all", DG="all";
const ROWS = Object.entries(P).map(([n,p])=>({n:+n,p})).filter(x=>x.n>1&&!dupOf(x.p)).sort((a,b)=>gen(a.n)-gen(b.n)||a.n-b.n);
function directory(){
  const q=fold($("#dq").value.trim());
  const vis=ROWS.filter(({n,p})=>(DL==="all"||branchOf(n)===DL)&&(DG==="all"||p.grade===DG)&&(!q||fold([p.name,p.full,p.place,p.years].join(" ")).includes(q)));
  $("#dcount").textContent=`${vis.length} of ${ROWS.length} people`;
  $("#dir").innerHTML = vis.length ? `<div class="rows"><div class="row head"><span>Gen</span><span>Name</span><span>Years</span><span>Place</span><span>Line</span><span>Proof</span></div>`+vis.map(({n,p})=>{
    const tag = MEM[n]?SOC[socKey(MEM[n][0].society)].b : WELL(n)?`${NREC(n)} records`: isImm(p)?"Immigrant":"";
    return `<div class="row" tabindex="0" role="button" data-n="${n}"><span class="mut">${gen(n)+1}</span><span class="nm">${esc(cleanName(p.name))}${tag?`<small>${esc(tag)}</small>`:""}</span><span class="mut">${esc(p.years||"")}</span><span class="mut">${esc(p.place||"")}</span><span class="ln"><i style="background:${BR[branchOf(n)].dark}"></i>${BR[branchOf(n)].name}</span><span class="grade ${p.grade}">${GRADE[p.grade]}</span></div>`; }).join("")+`</div>` : `<p class="empty">No one matches. Try another name or clear the filters.</p>`;
}
$("#dir").addEventListener("click",e=>{ const r=e.target.closest("[data-n]"); if(r) openPerson(+r.dataset.n); });
$("#dlines").innerHTML=["all",...LINES].map(b=>`<button class="chip ${b==="all"?"on":""}" data-b="${b}">${b==="all"?"All lines":`<i style="background:${BR[b].dark}"></i>${BR[b].name}`}</button>`).join("");
$("#dgrades").innerHTML=["all","ok","strong","lead","possible"].map(g=>`<button class="chip ${g==="all"?"on":""}" data-g="${g}">${g==="all"?"Any proof":GRADE[g]}</button>`).join("");
$("#dlines").addEventListener("click",e=>{ const c=e.target.closest(".chip"); if(!c) return; DL=c.dataset.b; $$("#dlines .chip").forEach(x=>x.classList.toggle("on",x===c)); directory(); });
$("#dgrades").addEventListener("click",e=>{ const c=e.target.closest(".chip"); if(!c) return; DG=c.dataset.g; $$("#dgrades .chip").forEach(x=>x.classList.toggle("on",x===c)); directory(); });
$("#dq").addEventListener("input",directory);

function treeMode(){
  $("#fan").toggleAttribute("hidden",TREEMODE!=="fan"); $("#btree").toggleAttribute("hidden",TREEMODE!=="pedigree"); $("#plistview").hidden=TREEMODE!=="list";
  $("#fanHint").hidden=TREEMODE==="list";
  if(TREEMODE==="pedigree"&&!$("#btree").childElementCount) pedigree();
  if(TREEMODE==="list"&&!$("#dir").childElementCount) directory();
  renderTools();
}

/* ---------- artifacts ---------- */
const IMGKEYS = Object.keys(S).filter(k=>S[k].img).sort((a,b)=>sortYear(S[a].year)-sortYear(S[b].year)||String(S[a].title).localeCompare(S[b].title));
const ALLKEYS = Object.keys(S).sort((a,b)=>sortYear(S[a].year)-sortYear(S[b].year)||String(S[a].title).localeCompare(S[b].title));
let galKeys=[], idxKeys=[];
function gallery(){
  galKeys=IMGKEYS.filter(k=>ARTLINE==="all"||srcLines(k).has(ARTLINE));
  $("#gal").style.setProperty("--cell",CELL+"px");
  $("#gal").innerHTML=galKeys.map(k=>{ const s=S[k]; return `<div class="art" tabindex="0" role="button" data-k="${k}" aria-label="${esc(s.title)}"><img loading="lazy" src="img/thumbs/${esc(s.img)}" alt=""><div class="cap"><b>${esc(s.title.length>70?s.title.slice(0,68)+"…":s.title)}</b>${esc(s.year)} · ${esc(s.kind)}</div></div>`; }).join("") || `<p class="empty">No images for this line yet.</p>`;
}
$("#gal").addEventListener("click",e=>{ const a=e.target.closest(".art"); if(a) openRecord(a.dataset.k, galKeys); });
$("#gal").addEventListener("keydown",e=>{ const a=e.target.closest(".art"); if(a&&(e.key==="Enter"||e.key===" ")){ e.preventDefault(); openRecord(a.dataset.k, galKeys); } });
function kindGroup(k){ k=(k||"").toLowerCase(); if(k.includes("census")) return "Census"; if(k.includes("newspaper")||k.includes("magazine")||k.includes("obitu")) return "Newspapers"; if(k.includes("church")||k.includes("quebec")||k.includes("parish")||k.includes("bapt")||k.includes("burial")) return "Church"; if(k.includes("civil")||k.includes("government")||k.includes("passenger")||k.includes("military")||k.includes("voter")||k.includes("natural")||k.includes("immigra")) return "Government"; if(k.includes("land")||k.includes("deed")||k.includes("valuation")||k.includes("tithe")||k.includes("grave")||k.includes("cemetery")||k.includes("will")) return "Land & wills"; return "Other"; }
let AL="all", AK="All";
function recordIndex(){
  const q=fold($("#aq").value.trim());
  idxKeys=ALLKEYS.filter(k=>{ const s=S[k]; return (AL==="all"||srcLines(k).has(AL))&&(AK==="All"||kindGroup(s.kind)===AK)&&(!q||fold([s.title,s.pub,s.desc,s.year,s.kind,...owners(k).map(n=>P[n].name)].join(" ")).includes(q)); });
  $("#acount").textContent=`${idxKeys.length} of ${ALLKEYS.length} records · ${IMGKEYS.length} with images`;
  $("#atable").innerHTML = idxKeys.length ? `<div class="rows"><div class="row arow head"><span></span><span>Year</span><span>Record</span><span>Kind</span><span>People</span></div>`+idxKeys.map(k=>{ const s=S[k], o=owners(k);
    return `<div class="row arow" tabindex="0" role="button" data-k="${k}"><span class="th" ${thumb(k)}>${thumbTxt(k)}</span><span class="mut">${esc(s.year)}</span><span><span class="nm" style="font-size:15px">${esc(s.title)}</span><br><span class="mut">${esc(s.pub)}</span></span><span class="mut">${esc(s.kind)}</span><span class="mut">${esc(o.slice(0,2).map(n=>cleanName(P[n].name)).join(", "))}${o.length>2?` +${o.length-2}`:""}</span></div>`; }).join("")+`</div>` : `<p class="empty">No records match.</p>`;
}
$("#atable").addEventListener("click",e=>{ const r=e.target.closest("[data-k]"); if(r) openRecord(r.dataset.k, idxKeys); });
$("#alines").innerHTML=["all",...LINES].map(b=>`<button class="chip ${b==="all"?"on":""}" data-b="${b}">${b==="all"?"All lines":`<i style="background:${BR[b].dark}"></i>${BR[b].name}`}</button>`).join("");
$("#akinds").innerHTML=["All","Census","Church","Government","Newspapers","Land & wills","Other"].map((k,i)=>`<button class="chip ${i?"":"on"}" data-k="${k}">${k}</button>`).join("");
$("#alines").addEventListener("click",e=>{ const c=e.target.closest(".chip"); if(!c) return; AL=c.dataset.b; $$("#alines .chip").forEach(x=>x.classList.toggle("on",x===c)); recordIndex(); });
$("#akinds").addEventListener("click",e=>{ const c=e.target.closest(".chip"); if(!c) return; AK=c.dataset.k; $$("#akinds .chip").forEach(x=>x.classList.toggle("on",x===c)); recordIndex(); });
$("#aq").addEventListener("input",recordIndex);
function artMode(){ $("#gal").hidden=ARTMODE!=="gallery"; $("#aindex").hidden=ARTMODE!=="index"; if(ARTMODE==="index"&&!$("#atable").childElementCount) recordIndex(); renderTop(); renderTools(); }

/* ---------- record viewer ---------- */
const V={list:[],k:null,s:1,x:0,y:0,page:null,info:true,restore:null};
function openRecord(k, list){
  if(!S[k]) return;
  if($("#viewer").hidden) V.restore=document.activeElement;
  V.list = list && list.includes(k) ? list : [k];
  showRecord(k);
  $("#viewer").hidden=false; layers();
  $("#vclose").focus({preventScroll:true});
}
function showRecord(k, page){
  const s=S[k]; V.k=k; V.page=page||s.img||null;
  const i=V.list.indexOf(k);
  $("#vcount").innerHTML=`<b>${pad4(i+1)}</b> / ${pad4(V.list.length)}`;
  $("#vprev").disabled=i<=0; $("#vnext").disabled=i>=V.list.length-1;
  $("#vimg").innerHTML = V.page ? `<img src="img/${esc(V.page)}" alt="${esc(s.title)}" draggable="false">` : `<div class="noimg">${esc(s.title)}<small>No image is saved for this record. ${s.url&&/^http/.test(s.url)?"Open the original with the ↗ button.":""}</small></div>`;
  const ok=s.url&&/^http/.test(s.url); $("#vopen").hidden=!ok; if(ok) $("#vopen").href=s.url;
  $("#vcap").innerHTML=`<b>${esc(s.title)}</b><small>${esc([s.year,s.kind,s.pub].filter(Boolean).join(" · "))}</small>`;
  const who=owners(k), pages=s.img?[s.img,...(s.more||[])]:[], places=F.places.map((p,i)=>[p,i]).filter(([p])=>(p.src||[]).includes(k));
  $("#vside").innerHTML=`<div class="k">${esc(s.kind)} · ${esc(s.year)}</div><h2>${esc(s.title)}</h2><p>${esc(s.desc)}</p>
    ${who.length?`<div class="vh"><span>People in this record</span><span>${who.length}</span></div>${who.map(n=>`<button class="vrow" data-go="${n}">${target}${esc(cleanName(P[n].name))}<small>${esc(rel(n))}</small></button>`).join("")}`:""}
    ${places.length?`<div class="vh"><span>Places</span></div>${places.map(([p,i])=>`<button class="vrow" data-place="${i}">${pin}${esc(p.name)}<small>${esc(p.sub||"")}</small></button>`).join("")}`:""}
    ${pages.length>1?`<div class="vh"><span>Pages</span><span>${pages.length}</span></div>${pages.map((f,j)=>`<button class="vrow ${f===V.page?"on":""}" data-pg="${esc(f)}">${pageIco}${j===0?"Detail":"Page "+j}</button>`).join("")}`:""}
    <div class="vh"><span>Source</span></div><p>${esc(s.pub)}</p>
    ${ok?`<a class="vrow" href="${esc(s.url)}" target="_blank" rel="noopener">${extIco}Open the original<small>${esc((s.url.match(/^https?:\/\/([^/]+)/)||[])[1]||"")}</small></a>`:""}`;
  vReset();
}
function vApply(){ $("#vimg").style.transform=`translate(${V.x}px,${V.y}px) scale(${V.s})`; $("#vzpct").textContent=Math.round(V.s*100)+"%"; }
function vReset(){ V.s=1; V.x=0; V.y=0; vApply(); }
function vZoom(f,cx,cy){ const r=$("#vstage").getBoundingClientRect(); if(cx==null){cx=r.left+r.width/2; cy=r.top+r.height/2;} const ns=Math.min(12,Math.max(1,V.s*f)), px=cx-r.left, py=cy-r.top; V.x=px-(px-V.x)*ns/V.s; V.y=py-(py-V.y)*ns/V.s; V.s=ns; if(ns===1){V.x=0;V.y=0;} vApply(); }
function stepRecord(d){ const k=V.list[V.list.indexOf(V.k)+d]; if(k) showRecord(k); }
function closeRecord(){ if($("#viewer").hidden) return; $("#viewer").hidden=true; layers(); V.restore?.focus?.({preventScroll:true}); }
$("#vprev").onclick=()=>stepRecord(-1); $("#vnext").onclick=()=>stepRecord(1); $("#vclose").onclick=closeRecord;
$("#vinfo").onclick=()=>{ V.info=!V.info; $("#viewer").classList.toggle("noside",!V.info); $("#vinfo").setAttribute("aria-pressed",V.info); };
$("#vzoom").addEventListener("click",e=>{ const b=e.target.closest("[data-z]"); if(b) vZoom(+b.dataset.z>0?1.5:1/1.5); else if(e.target.id==="vzpct") vReset(); });
$("#vside").addEventListener("click",e=>{
  const g=e.target.closest("[data-go]"); if(g){ closeRecord(); openPerson(+g.dataset.go); return; }
  const pl=e.target.closest("[data-place]"); if(pl){ closeRecord(); go("places"); setTimeout(()=>openPlace(+pl.dataset.place,true),60); return; }
  const pg=e.target.closest("[data-pg]"); if(pg){ V.page=pg.dataset.pg; $("#vimg").innerHTML=`<img src="img/${esc(V.page)}" alt="" draggable="false">`; $$("#vside [data-pg]").forEach(x=>x.classList.toggle("on",x===pg)); vReset(); }
});
(function viewerPan(){
  const st=$("#vstage"); let drag=null;
  st.addEventListener("wheel",e=>{ e.preventDefault(); if(e.ctrlKey||e.metaKey||Math.abs(e.deltaY)>=50&&!e.deltaX) vZoom(Math.exp(-e.deltaY*(e.ctrlKey?0.012:0.002)),e.clientX,e.clientY); else if(V.s>1){ V.x-=e.deltaX; V.y-=e.deltaY; vApply(); } },{passive:false});
  st.addEventListener("pointerdown",e=>{ if(e.target.closest("button")) return; drag={x:e.clientX,y:e.clientY,moved:false}; st.setPointerCapture(e.pointerId); });
  st.addEventListener("pointermove",e=>{ if(!drag) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y; if(Math.abs(dx)+Math.abs(dy)>3){ drag.moved=true; st.classList.add("dragging"); } drag.x=e.clientX; drag.y=e.clientY; if(V.s>1){ V.x+=dx; V.y+=dy; vApply(); } });
  const up=e=>{ if(!drag) return; const was=drag; drag=null; st.classList.remove("dragging");
    if(!was.moved && e.type==="pointerup" && e.target.tagName==="IMG") vZoom(V.s>1?1/V.s:2.5, e.clientX, e.clientY); };
  st.addEventListener("pointerup",up); st.addEventListener("pointercancel",up);
  st.addEventListener("dblclick",e=>e.preventDefault());
})();

/* ---------- timeline ---------- */
const storyYear = s => yearOf(s.kicker);
const storyImg = s => (s.image_src&&S[s.image_src]&&S[s.image_src].img) ? s.image_src : (s.src||[]).find(k=>S[k]&&S[k].img);
function peopleLine(ids){
  const ps=ids.filter(n=>P[n]&&!dupOf(P[n])); if(!ps.length) return "";
  const shown=ps.slice(0,3);
  return `<div class="ppl"><span class="faces">${ps.slice(0,4).map(face).join("")}</span><span class="names">${shown.map((n,i)=>`${i?(i===shown.length-1&&ps.length<=3?" and ":", "):""}<button data-go="${n}">${esc(cleanName(P[n].name))}</button>`).join("")}${ps.length>3?` … and ${ps.length-3} other${ps.length-3>1?"s":""}`:""}</span></div>`;
}
function timeline(){
  let html="";
  if(TLMODE==="stories"){
    const list=(F.stories||[]).map((s,i)=>({s,i})).filter(({s})=>TLLINE==="all"||s.branch===TLLINE).sort((a,b)=>storyYear(a.s)-storyYear(b.s));
    html=list.map(({s,i})=>{ const k=storyImg(s), place=s.kicker.replace(/,?\s*\d{4}\s*[–-]\s*\d{4}\s*$/,"").replace(/^[^·]+·\s*/,"");
      return `<article class="tlev"><div class="yr">${storyYear(s)||""}</div><span class="dot" style="background:${BR[s.branch].dark}"></span>
        <div class="pic">${k?`<button data-src="${k}" aria-label="Open ${esc(S[k].title)}"><img loading="lazy" src="img/thumbs/${esc(S[k].img)}" alt=""></button>`:""}</div>
        <div><div class="kick">${esc(BR[s.branch].name)} · ${esc(place)}</div><h3>${esc(s.title)}</h3><p>${esc(s.paras[0])}</p><a class="more" href="#summary/story${i}">Read the whole chapter</a>${peopleLine(s.people||[])}</div></article>`; }).join("");
  } else {
    const T=[...F.timeline].filter(t=>TLLINE==="all"||t.branch===TLLINE||t.branch==="root").sort((a,b)=>a.year-b.year);
    let cent=null;
    html=T.map(t=>{ const c=Math.floor(t.year/100); const head=c!==cent?`<div class="tlyear">${c}00s</div>`:""; cent=c;
      const s=t.src&&S[t.src];
      return head+`<div class="tlev small"><div class="yr">${esc(t.label||t.year)}</div><span class="dot" style="background:${(BR[t.branch]||BR.root).dark}"></span><div class="pic">${s&&s.img?`<button data-src="${t.src}"><img loading="lazy" src="img/thumbs/${esc(s.img)}" alt=""></button>`:""}</div><div><p>${esc(t.text)}</p>${s?`<button class="rec" data-src="${t.src}">${esc(s.title.length>90?s.title.slice(0,88)+"…":s.title)}</button>`:""}</div></div>`; }).join("");
  }
  $("#tl").innerHTML=html||`<p class="empty">Nothing on this line yet.</p>`;
  $("#v-timeline").scrollTop=0;
}
$("#tl").addEventListener("click",e=>{ const s=e.target.closest("[data-src]"); if(s){ openRecord(s.dataset.src); return; } const g=e.target.closest("[data-go]"); if(g) openPerson(+g.dataset.go); });

/* ---------- places ---------- */
let MAP=null, MLAYER=null, JLAYER=null, MZ0=4, PLACE_SEL=null;
const placePeople = p => [...new Set((p.people||[]).filter(n=>P[n]).map(n=>dupOf(P[n])||n))].filter(n=>P[n]);
function initMap(){
  if(MAP||!window.L){ if(!window.L) $("#map").innerHTML='<p class="empty" style="padding-top:40vh">The map needs an internet connection.</p>'; return; }
  MAP=L.map("map",{zoomControl:false,worldCopyJump:true,attributionControl:true,zoomSnap:.25});
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",{attribution:"Tiles &copy; Esri · Natural Earth",maxZoom:16}).addTo(MAP);
  MAP.createPane("labels"); MAP.getPane("labels").style.zIndex=450; MAP.getPane("labels").style.pointerEvents="none";
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",{maxZoom:16,opacity:.5,pane:"labels"}).addTo(MAP);
  MLAYER=L.layerGroup().addTo(MAP); JLAYER=L.layerGroup().addTo(MAP);
  MAP.on("zoomend",()=>{ drawMarkers(); setPct(Math.round(Math.pow(2,MAP.getZoom()-MZ0)*100)); $("#map").classList.toggle("showlabels",MAP.getZoom()>=7); });
  mapFit(); drawJourneys();
}
function mapPlaces(){ return F.places.map((p,i)=>[p,i]).filter(([p])=>Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&(MAPLINE==="all"||p.branch===MAPLINE)); }
function mapFit(){ const all=mapPlaces().map(([p])=>[p.lat,p.lng]), atl=all.filter(([la,ln])=>ln>-130&&ln<40), pts=atl.length?atl:all; if(pts.length){ MAP.fitBounds(L.latLngBounds(pts).pad(.08),{paddingTopLeft:[20,70],paddingBottomRight:[20,70]}); MZ0=MAP.getZoom(); } drawMarkers(); setPct(100); }
function drawMarkers(){
  if(!MAP) return; MLAYER.clearLayers();
  const z=MAP.getZoom(), items=mapPlaces().map(([p,i])=>({p,i,pt:MAP.project([p.lat,p.lng],z),ppl:placePeople(p)})).sort((a,b)=>b.ppl.length-a.ppl.length);
  const groups=[];
  for(const it of items){ const g=groups.find(g=>g.pt.distanceTo(it.pt)<34); if(g) g.m.push(it); else groups.push({pt:it.pt,m:[it]}); }
  for(const g of groups){
    const lead=g.m[0], ppl=new Set(g.m.flatMap(x=>x.ppl)), n=ppl.size, multi=g.m.length>1;
    const cls=["mk", n===0&&!multi?"one":"", n>=25?"big":"", PLACE_SEL!=null&&g.m.some(x=>x.i===PLACE_SEL)?"on":""].join(" ");
    const label = multi ? (lead.p.sub&&g.m.length>3 ? lead.p.sub.split(",").pop().trim() : lead.p.name) : lead.p.name;
    const icon=L.divIcon({className:"",html:`<div class="${cls}"><b>${n||(multi?g.m.length:"")}</b><span>${esc(label)}</span></div>`,iconSize:[0,0]});
    const mk=L.marker([lead.p.lat,lead.p.lng],{icon,title:multi?`${label}: ${g.m.length} places`:lead.p.name,keyboard:true}).addTo(MLAYER);
    mk.on("click",()=>{ if(multi&&z<13){ MAP.fitBounds(L.latLngBounds(g.m.map(x=>[x.p.lat,x.p.lng])).pad(.4),{maxZoom:Math.min(14,z+3)}); } else openPlace(lead.i, false, g.m.slice(1).map(x=>x.i)); });
  }
}
function drawJourneys(){
  if(!MAP) return; JLAYER.clearLayers(); if(!JOURNEYS) return;
  const by={}; F.places.forEach(p=>by[p.name]=p);
  (F.journeys||[]).forEach(j=>{ const a=by[j.from], b=by[j.to]; if(!a||!b||(MAPLINE!=="all"&&j.branch!==MAPLINE)) return;
    const pts=[], dx=b.lng-a.lng, dy=b.lat-a.lat, len=Math.hypot(dx,dy)||1;
    for(let t=0;t<=1.0001;t+=.02){ const bow=Math.sin(Math.PI*t)*len*.15; pts.push([a.lat+dy*t+(dx/len)*bow, a.lng+dx*t-(dy/len)*bow*.4]); }
    L.polyline(pts,{color:(BR[j.branch]||BR.root).dark,weight:1.5,opacity:.5,dashArray:"4 6",interactive:true}).addTo(JLAYER).bindTooltip(`${esc(j.label)}${j.year?" · "+esc(j.year):""}`,{sticky:true}); });
}
function openPlace(i, fly, nearby){
  const p=F.places[i]; if(!p) return; PLACE_SEL=i;
  if(MAP){ if(fly) MAP.flyTo([p.lat,p.lng],Math.max(MAP.getZoom(),p.approx?6:10),{duration:1}); else drawMarkers(); }
  const ppl=placePeople(p), recs=(p.src||[]).filter(k=>S[k]);
  $("#sidehl").innerHTML = nearby&&nearby.length ? `<span>${nearby.length+1} places here</span>` : "Place";
  $("#sidebody").innerHTML=`<h2 class="pl-h1">${esc(p.name)}</h2><div class="pl-sub">${esc(p.sub||"")}${p.years?` · ${esc(p.years)}`:""}${p.approx?" · approximate":""}</div><div class="pl-n">${ppl.length} ${ppl.length===1?"person":"people"} · ${recs.length} ${recs.length===1?"record":"records"}</div>
    <p class="pl-text">${esc(p.text||"")}</p>
    ${nearby&&nearby.length?`<div class="sh"><h3>Also here</h3></div><div class="chips">${nearby.map(j=>`<button class="chip" data-place="${j}">${esc(F.places[j].name)}</button>`).join("")}</div>`:""}
    ${ppl.length?`<div class="sh"><h3>People</h3><small>${ppl.length}</small></div>${ppl.length>5?`<input class="filter" id="plf" placeholder="Filter by name or year" aria-label="Filter people">`:""}<div id="plpl">${ppl.sort((a,b)=>gen(a)-gen(b)).map(n=>`<div class="plp" data-f="${esc(fold(P[n].name+" "+(P[n].years||"")))}"><button class="person" data-go="${n}">${face(n)}<span><b>${esc(cleanName(P[n].name))}</b><small>${esc(rel(n))}${P[n].years?" · "+esc(P[n].years):""}</small></span>${chev}</button></div>`).join("")}</div>`:""}
    ${recs.length?`<div class="sh"><h3>Records</h3><small>${recs.length}</small></div><div class="srcs">${recs.map(srcRow).join("")}</div>`:""}`;
  $("#sidebody").dataset.ctx="place"; $("#sidebody").dataset.list=recs.join(",");
  openSide();
  const f=$("#plf"); if(f) f.addEventListener("input",()=>{ const q=fold(f.value); $$("#plpl .plp").forEach(r=>r.hidden=q&&!r.dataset.f.includes(q)); });
}

/* ---------- person panel ---------- */
const srcRow = k => `<button class="src" data-src="${k}"><span class="th" ${thumb(k)}>${thumbTxt(k)}</span><span><b>${esc(S[k].title)}</b><small>${esc(S[k].year)} · ${esc(S[k].kind)}</small></span></button>`;
const personBtn = (n,label) => { const p=P[n]; if(!p) return `<button class="person" disabled><span class="face">?</span><span><b>Not yet found</b><small>${label}</small></span></button>`;
  return `<button class="person" data-go="${n}">${face(n)}<span><b>${esc(cleanName(p.name))}</b><small>${label}${p.years?" · "+esc(p.years):""}</small></span>${chev}</button>`; };
function lifeEvents(n){
  const list=(R.details[n]||[]).slice().sort((a,b)=>yearOf(a.date)-yearOf(b.date));
  return list.map(d=>`<div class="evt"><div class="d">${esc(d.date||"")}${d.kind?` · ${esc(d.kind)}`:""}${d.conf&&!/^certain/i.test(d.conf)?`<span class="cf">${esc(String(d.conf).split(/[ (;]/)[0])}</span>`:""}</div><div class="t">${esc(d.text)}${d.url&&/^http/.test(d.url)?` <a href="${esc(d.url)}" target="_blank" rel="noopener">source ↗</a>`:""}</div></div>`).join("");
}
let PTAB="Story";
function openPerson(n, push=true){
  n=+n; const p0=P[n]; if(!p0) return;
  if(dupOf(p0)&&P[dupOf(p0)]) { /* show the main entry's details but keep this position */ }
  SEL=n;
  $$("#fan .seg").forEach(s=>s.classList.toggle("sel",+s.dataset.n===n));
  $$("#btree .bn").forEach(s=>s.classList.toggle("sel",+s.dataset.n===n));
  const p=p0, b=BR[branchOf(n)], g=gen(n);
  const srcs=(p.src||[]).filter(k=>S[k]).sort((a,c)=>yearOf(S[a].year)-yearOf(S[c].year));
  const imgs=srcs.filter(k=>S[k].img);
  const stories=(F.stories||[]).map((s,i)=>[s,i]).filter(([s])=>(s.people||[]).includes(n));
  const path=[]; for(let m=n;m>=1;m=m>>1) if(P[m]) path.unshift(m);
  const leads=[2*n,2*n+1].filter(m=>!P[m]&&R.details[m]).flatMap(m=>R.details[m].map(d=>({...d,text:(m%2?"Mother? ":"Father? ")+d.text})));
  const dead=DEAD[n]||[];
  const portrait=PORTRAIT[n]&&S[PORTRAIT[n]]?S[PORTRAIT[n]].img:null;
  const ev=lifeEvents(n);
  $("#sidehl").textContent = n===1 ? "" : `Generation ${g+1}`;
  $("#sidebody").innerHTML=`
    <div class="who"><div class="mono" style="background:${b.fill}">${portrait?`<img src="img/thumbs/${esc(portrait)}" alt="">`:esc(initials(p.name))}</div>
      <div><h2>${esc(cleanName(p.name))}</h2><div class="rel">${esc(rel(n))}${p.years?` · ${esc(p.years)}`:""}${p.living?" · living":""}</div>${p.full&&p.full!==p.name?`<div class="full">${esc(p.full)}</div>`:""}</div></div>
    <div class="acts"><button class="btn dark" data-act="tree"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14V8M8 8 3.5 4.5M8 8l4.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="14" r="1.4" fill="currentColor"/><circle cx="3" cy="4" r="1.6" fill="currentColor"/><circle cx="13" cy="4" r="1.6" fill="currentColor"/></svg>Show in tree</button><button class="btn" data-act="fan" ${hasAnc(n)&&n!==FOCUS?"":"disabled"}>Their ancestors</button></div>
    <div class="ptabs" role="tablist">${["Story","Family","Sources","Notes"].map(t=>`<button role="tab" data-tab="${t}" aria-selected="${t===PTAB}">${t}${t==="Sources"&&srcs.length?` <span style="color:var(--muted)">${srcs.length}</span>`:""}</button>`).join("")}</div>
    <div data-pane="Story">
      ${path.length>1?`<button class="rowbtn" data-act="path"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2v6a3 3 0 0 0 3 3h7M10 8l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>${path.length-1} ${path.length===2?"generation":"generations"} to JohnPaul ${chev}</button><div class="path" hidden>${path.map((m,i)=>`${i?"<span>›</span>":""}<button data-go="${m}">${esc(m===1?"JohnPaul":cleanName(P[m].name))}</button>`).join("")}</div>`:""}
      ${badges(n)?`<div class="badges">${badges(n)}</div>`:""}
      <p class="story">${esc(p.story||"")}</p>
      ${HL[n]?`<p class="story" style="color:var(--ink2)">${esc(HL[n])}</p>`:""}
      ${stories.map(([s,i])=>`<a class="rowbtn" href="#summary/story${i}" style="text-decoration:none;margin-top:12px"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h5a1 1 0 0 1 1 1v9a1 1 0 0 0-1-1H2zM14 3H9a1 1 0 0 0-1 1v9a1 1 0 0 1 1-1h5z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>${esc(s.title)}${chev}</a>`).join("")}
      ${imgs.length?`<div class="sh"><h3>Artifacts</h3><button data-tab="Sources">${imgs.length} ${imgs.length===1?"image":"images"} ›</button></div><div class="strip">${imgs.map(k=>`<button data-src="${k}" title="${esc(S[k].title)}"><img loading="lazy" src="img/thumbs/${esc(S[k].img)}" alt="${esc(S[k].title)}"></button>`).join("")}</div>`:""}
      ${ev?`<div class="sh"><h3>Life events</h3></div><div class="events">${ev}</div>`:""}
    </div>
    <div data-pane="Family">
      <div class="sh" style="margin-top:4px"><h3>Parents</h3></div><div class="fam">${personBtn(2*n,"Father")}${personBtn(2*n+1,"Mother")}</div>
      ${n>1?`<div class="sh"><h3>Child in JohnPaul’s line</h3></div><div class="fam">${personBtn(n>>1,n>>1===1?"JohnPaul":"Child")}</div>`:""}
      ${p.siblings&&p.siblings.length?`<div class="sh"><h3>Brothers and sisters</h3><small>${p.siblings.length}</small></div>${p.siblings.map(s=>`<div class="sib"><b style="font-weight:500">${esc(s.name)}</b>${s.years?` · ${esc(s.years)}`:""}${s.note?`<br><span>${esc(s.note)}</span>`:""}</div>`).join("")}`:""}
      ${p.branches&&p.branches.length?`<div class="sh"><h3>Possible branches</h3><small>${p.branches.length}</small></div><p style="font-size:13px;color:var(--ink2);margin:0 0 6px">${esc(p.branchesIntro||"Families on record nearby, and how each could connect to this line. None of these links is proven yet.")}</p>${p.branches.map(x=>`<details class="pbr"><summary><span class="grade ${esc(x.grade)}">${GRADE[x.grade]||esc(x.grade)}</span> <b style="font-weight:500">${esc(x.name)}</b>${x.years?` <i>${esc(x.years)}</i>`:""}${x.link?`<span class="plink">${esc(x.link)}</span>`:""}</summary>${x.place?`<p>${esc(x.place)}</p>`:""}${x.note?`<p>${esc(x.note)}</p>`:""}${(x.src||[]).filter(k=>S[k]).map(k=>`<button class="rchip" data-src="${k}">${esc(S[k].year)} · ${esc(S[k].kind)}</button>`).join("")}</details>`).join("")}`:""}
    </div>
    <div data-pane="Sources">${srcs.length?`<div class="srcs">${srcs.map(srcRow).join("")}</div>`:`<p class="empty">No record of their own yet; see the child they connect to.</p>`}</div>
    <div data-pane="Notes">
      <div class="note"><b>${GRADE[p.grade]||esc(p.grade)}</b>${esc(GRADE_NOTE[p.grade]||"")}</div>
      ${dupOf(p)?`<div class="note"><b>In the tree more than once</b>JohnPaul descends from this person through more than one line.</div>`:""}
      ${dead.map(d=>`<div class="note"><b>Where this line stops</b><p>${esc(d.why)}</p>${d.next?`<p><i>What would continue it:</i> ${esc(d.next)}</p>`:""}</div>`).join("")}
      ${(LEADS[n]||[]).length?`<div class="sh"><h3>Leads to follow</h3><small>${LEADS[n].length}</small></div><div class="events">${LEADS[n].map(l=>`<div class="evt"><div class="t">${esc(l.lead)}</div>${l.where?`<div class="d">${esc(l.where)}</div>`:""}</div>`).join("")}</div>`:""}
      ${leads.length?`<div class="sh"><h3>Leads for the next generation</h3></div><div class="events">${leads.map(d=>`<div class="evt"><div class="d">${esc(d.date||"")}</div><div class="t">${esc(d.text)}${d.url&&/^http/.test(d.url)?` <a href="${esc(d.url)}" target="_blank" rel="noopener">source ↗</a>`:""}</div></div>`).join("")}</div>`:""}
    </div>`;
  $("#sidebody").dataset.ctx="person"; $("#sidebody").dataset.list=srcs.join(",");
  setTab(PTAB in {Story:1,Family:1,Sources:1,Notes:1}?PTAB:"Story");
  openSide();
  $("#sidebody").scrollTop=0;
  if(push&&location.hash!=="#p"+n) history.pushState(null,"","#p"+n);
}
function setTab(t){ PTAB=t; $$("#sidebody .ptabs [data-tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===t)); $$("#sidebody [data-pane]").forEach(p=>p.hidden=p.dataset.pane!==t); }
$("#sidebody").addEventListener("click",e=>{
  const t=e.target.closest("[data-tab]"); if(t){ setTab(t.dataset.tab); $("#sidebody").scrollTop=0; return; }
  const s=e.target.closest("[data-src]"); if(s){ const l=($("#sidebody").dataset.list||"").split(",").filter(Boolean); openRecord(s.dataset.src, l); return; }
  const g=e.target.closest("[data-go]"); if(g){ openPerson(+g.dataset.go); return; }
  const pl=e.target.closest("[data-place]"); if(pl){ openPlace(+pl.dataset.place,true); return; }
  const a=e.target.closest("[data-act]"); if(!a) return;
  if(a.dataset.act==="tree") showInTree(SEL);
  if(a.dataset.act==="fan"){ go("tree"); TREEMODE="fan"; treeMode(); focusFan(SEL); }
  if(a.dataset.act==="path"){ const pth=a.nextElementSibling; pth.hidden=!pth.hidden; }
});
function openSide(){ $("#side").hidden=false; layers(); }
function closeSide(){
  if($("#side").hidden) return; $("#side").hidden=true; PLACE_SEL=null; if(VIEW==="places") drawMarkers();
  if(/^#p\d+$/.test(location.hash)) history.replaceState(null,"","#"+VIEW+(VIEW==="artifacts"&&ARTMODE==="index"?"/index":""));
  layers();
}
$("#sideClose").onclick=closeSide;

/* ---------- summary document ---------- */
function summary(){
  const ids=Object.keys(P).map(Number);
  const counts={}; let chap=0;
  const chapters=[];
  let h=`<h1>${esc(F.title)}</h1><p class="sub">${esc(F.subtitle)}</p><div class="rule"></div>
    <div class="stats">${[[ids.filter(n=>!dupOf(P[n])).length,"people"],[1+MAXGEN,"generations"],[Object.keys(S).length,"records"],[IMGKEYS.length,"images"],[F.places.length,"places"]].map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join("")}</div>
    <p>This is the family of JohnPaul Roche, traced through his four grandparents’ lines. Every person and fact here is linked to the record it comes from; where a link is only probable, it says so.</p>
    <div class="lines">${LINES.map((k,i)=>`<button data-line="${i+4}"><small>${BR[k].who}</small><b><i style="background:${BR[k].dark}"></i>${BR[k].name}</b><span>${esc(BR[k].from)} · from ${esc(cleanName(P[i+4].name))}</span></button>`).join("")}</div>`;
  chapters.push(["intro","Introduction"]);
  (F.stories||[]).forEach((s,i)=>{
    counts[s.branch]=(counts[s.branch]||0)+1; chap++;
    const src=(s.src||[]).filter(k=>S[k]);
    chapters.push(["story"+i,s.title]);
    h+=`<section class="ch" id="story${i}"><div class="ck">${esc(BR[s.branch].name)} · Chapter ${counts[s.branch]} · ${storyYear(s)||""}</div><h2>${esc(s.title)}</h2>
      ${(s.people||[]).filter(n=>P[n]).length?`<div class="people">${s.people.filter(n=>P[n]).map(n=>`<button data-go="${n}">${esc(cleanName(P[n].name))}</button>`).join("")}</div>`:""}
      ${s.paras.map((t,j)=>`<p>${esc(t)}${j===s.paras.length-1&&src.length?`<sup><a href="#n${i}" data-notes="${i}">${src.length===1?"1":"1–"+src.length}</a></sup>`:""}</p>`).join("")}
      ${src.length?`<div class="notes" id="n${i}">${src.map((k,j)=>`<button data-src="${k}" data-list="${src.join(",")}"><em>${j+1}</em>${esc(S[k].title)}, ${esc(S[k].year)}</button>`).join("")}</div>`:""}</section>`;
  });
  /* how we know */
  if((F.puzzles||[]).length){ chapters.push(["howweknow","How we know"]);
    h+=`<section class="ch" id="howweknow"><div class="ck">Evidence</div><h2>How we know</h2><p>Some links in the tree rest on more than one record read together. These are the hardest ones, step by step.</p>${F.puzzles.map(z=>`<div class="card"><div class="k">${esc(BR[z.branch].name)} line · <span class="grade ${z.grade}">${GRADE[z.grade]}</span></div><h4>${esc(z.title)}</h4><p><i>${esc(z.q)}</i></p><ol>${z.steps.map(st=>`<li>${esc(st.text)} ${st.src.filter(k=>S[k]).map(k=>`<button class="rchip" data-src="${k}">${esc(S[k].year)} · ${esc(S[k].kind)}</button>`).join("")}</li>`).join("")}</ol><p>${esc(z.verdict)}</p></div>`).join("")}</section>`; }
  /* notable */
  chapters.push(["notable","Notable ancestors"]);
  const order=[3178,6278], prom=[...order.filter(n=>P[n]), ...Object.keys(HL).map(Number).filter(n=>P[n]&&!order.includes(n))];
  const groups={}; R.memberships.forEach(m=>{ if(!P[m.n]||dupOf(P[m.n])) return; const k=socKey(m.society); (groups[k] ||= new Map()).set(m.n,m); });
  const ims=Object.entries(P).filter(([n,p])=>isImm(p)&&!dupOf(p)).map(([n,p])=>({n:+n,p})).sort((a,b)=>yearOf(a.p.years||"9999")-yearOf(b.p.years||"9999"));
  h+=`<section class="ch" id="notable"><div class="ck">Prominence</div><h2>Notable ancestors</h2><p>People whose work or rank the records describe.</p>
    ${prom.map(n=>`<div class="card link" data-go="${n}"><div class="k">${esc(rel(n))} · ${esc(BR[branchOf(n)].name)} line${P[n].years?" · "+esc(P[n].years):""}</div><h4>${esc(cleanName(P[n].name))}</h4><p>${esc(HL[n])}</p></div>`).join("")}
    ${["fdr","car","pio","uv","oth"].filter(k=>groups[k]).map(k=>{ const ms=[...groups[k].values()].sort((a,b)=>gen(a.n)-gen(b.n)); return `<h3>${SOC[k].t} · ${ms.length}</h3>${SOC[k].d?`<p style="font-size:16px;color:var(--ink2)">${SOC[k].d}</p>`:""}<div class="imm">${ms.map(m=>`<button data-go="${m.n}" title="${esc(String(m.basis||"").slice(0,300))}">${esc(cleanName(P[m.n].name))} <small>${stWord(m.status)}</small></button>`).join("")}</div>`; }).join("")}
    ${ims.length?`<h3>The immigrants to New France · ${ims.length}</h3><div class="imm">${ims.map(({n,p})=>`<button data-go="${n}">${esc(cleanName(p.name))} <small>${esc((p.place||"").replace(/\s*→.*$/,""))}</small></button>`).join("")}</div>`:""}</section>`;
  /* remember */
  const span=s=>{ const m=String(s||"").match(/(1[5-9]\d\d|20\d\d)\D+(1[5-9]\d\d|20\d\d)/); return m?(+m[2])-(+m[1]):null; };
  const KW=/(killed|shot|died of burns|crash|drown|run over|murder|suicide|took (?:his|her) own life)/i;
  const sentence=t=>{ const ss=String(t||"").split(/(?<=\.)\s+/); return ss.find(x=>KW.test(x)&&!/indict/i.test(x))||""; };
  const rem=[];
  Object.entries(P).forEach(([n,p])=>{ if(dupOf(p)) return; const st=sentence(p.story), a=span(p.years);
    if(st||(a!==null&&a<30)) rem.push({n:+n,name:cleanName(p.name),years:p.years,why:st||`Died aged about ${a}.`,who:rel(n)});
    (p.siblings||[]).forEach(s=>{ const st2=sentence(s.note), a2=span(s.years); if(st2||(a2!==null&&a2<30)) rem.push({n:+n,name:s.name,years:s.years,why:st2||`Died aged about ${a2}.`,who:"Sibling of "+cleanName(p.name)}); }); });
  rem.sort((a,b)=>yearOf(b.years)-yearOf(a.years));
  chapters.push(["remember","Remember them"]);
  h+=`<section class="ch" id="remember"><div class="ck">Prayer list</div><h2>Remember them</h2><p>Family members who died young or by violence, as the records state it.</p><div class="grid2">${rem.map(r=>`<div class="card link" data-go="${r.n}"><h4>${esc(r.name)}</h4><div class="k">${esc(r.years||"")} · ${esc(r.who)}</div><p>${esc(r.why)}</p></div>`).join("")||"<p>No one yet.</p>"}</div></section>`;
  /* open questions */
  const LINE={"roche-limerick":"roche","kerry":"roche","begley":"begley","kent-dunn":"kent","keefe-grady":"lasalle","loiselle":"lasalle","quebec-origins":"lasalle"};
  const by={roche:[],begley:[],lasalle:[],kent:[]};
  R.deadEnds.forEach(d=>{ const b=d.n&&P[d.n]?branchOf(d.n):(LINE[d.line]||"lasalle"); (by[b]||by.lasalle).push(d); });
  chapters.push(["questions","Open questions"]);
  h+=`<section class="ch" id="questions"><div class="ck">What’s next</div><h2>Open questions</h2><p>Where each line stops for now, and what record would carry it further.</p>
    ${(F.questions||[]).map(q=>`<div class="card"><h4>${esc(q.q)}</h4><p>${esc(q.a)}</p></div>`).join("")}
    ${LINES.map(b=>by[b].length?`<h3>${BR[b].name} line</h3>${by[b].map(d=>`<div class="card ${d.n&&P[d.n]?"link":""}" ${d.n&&P[d.n]?`data-go="${d.n}"`:""}><h4>${esc(cleanName(d.name))}</h4><p>${esc(d.why)}</p>${d.next?`<p><i>Next:</i> ${esc(d.next)}</p>`:""}</div>`).join("")}`:"").join("")}
    <p style="text-align:center;color:var(--muted);font-size:14px;margin-top:40px">Research by JohnPaul Roche with Claude and Codex · Updated ${esc(F.updated)}</p></section>`;
  $("#doc").innerHTML=h;
  $("#toc").innerHTML=chapters.map(([id,t])=>`<a href="#summary/${id}" data-id="${id}"><span>${esc(t)}</span></a>`).join("");
  $("#doc").querySelector("h1").id="intro";
  const io=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ $$("#toc a").forEach(a=>a.classList.toggle("on",a.dataset.id===e.target.id)); } }); },{root:$("#v-summary"),rootMargin:"-30% 0px -60% 0px"});
  [$("#intro"),...$$("#doc .ch")].forEach(s=>io.observe(s));
}
$("#doc").addEventListener("click",e=>{
  const s=e.target.closest("[data-src]"); if(s){ openRecord(s.dataset.src,(s.dataset.list||"").split(",").filter(Boolean)); return; }
  const n=e.target.closest("[data-notes]"); if(n){ e.preventDefault(); $("#n"+n.dataset.notes).scrollIntoView({behavior:"smooth",block:"center"}); return; }
  const g=e.target.closest("[data-go]"); if(g){ openPerson(+g.dataset.go); return; }
  const l=e.target.closest("[data-line]"); if(l){ go("tree"); TREEMODE="fan"; treeMode(); focusFan(+l.dataset.line); }
});

/* ---------- top segmented control + bottom tools ---------- */
function renderTop(){
  const seg=$("#topSeg"), opts = VIEW==="artifacts"?[["gallery","Gallery"],["index","Index"]] : VIEW==="timeline"?[["stories","Stories"],["all","All events"]] : null;
  seg.hidden=!opts; if(!opts) return;
  const cur=VIEW==="artifacts"?ARTMODE:TLMODE;
  seg.innerHTML=opts.map(([k,t])=>`<button role="tab" data-k="${k}" aria-selected="${k===cur}">${t}</button>`).join("");
}
$("#topSeg").addEventListener("click",e=>{ const b=e.target.closest("[data-k]"); if(!b) return;
  if(VIEW==="artifacts"){ ARTMODE=b.dataset.k; artMode(); history.replaceState(null,"","#artifacts"+(ARTMODE==="index"?"/index":"")); }
  else { TLMODE=b.dataset.k; renderTop(); timeline(); history.replaceState(null,"","#timeline"+(TLMODE==="all"?"/all":"")); } });
const layersIco=`<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 1.5 5.5 8 9l6.5-3.5zM1.5 8.5 8 12l6.5-3.5M1.5 11 8 14.5 14.5 11" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const fanIco=`<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12a6.5 6.5 0 0 1 13 0M4.5 12a3.5 3.5 0 0 1 7 0M8 5.5V12M3 7.5l2.6 2.2M13 7.5l-2.6 2.2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
const fullIco=`<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`;
const calIco=`<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" stroke-width="1.2"/></svg>`;
const dlIco=`<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`;
function lineMenu(cur, id){ return `<div class="dropup"><button class="pill opt" data-drop="${id}">${layersIco}${cur==="all"?"All lines":BR[cur].name+" line"} ${down}</button><div class="menu" id="${id}" hidden><div class="mh">Show</div>${["all",...LINES].map(b=>`<button data-line-pick="${b}">${b==="all"?"<i style='background:#ccc'></i>All four lines":`<i style="background:${BR[b].dark}"></i>${BR[b].name} <small>${BR[b].who}</small>`}</button>`).join("")}</div></div>`; }
const zoomHTML = pct => `<div class="zoom"><button data-z="-1" aria-label="Zoom out">−</button><span id="zpct" title="Reset view" style="cursor:pointer">${pct}%</span><button data-z="1" aria-label="Zoom in">+</button></div>`;
const fullBtn = `<button class="round opt" data-act="full" aria-label="Full screen" style="font-size:14px">${fullIco}</button>`;
function renderTools(){
  let h="";
  if(VIEW==="tree"){
    const z=TREEMODE==="fan"?FZ:TZ, g=TREEMODE==="fan"?Math.min(FANGEN,maxRel(FOCUS))+1:Math.min(PEDGEN,MAXGEN)+1;
    if(TREEMODE!=="list") h+=`<div class="dropup"><button class="pill opt" data-drop="genMenu">${layersIco}${g} generations ${down}</button><div class="menu" id="genMenu" hidden><div class="mh">Generations shown</div>${[3,4,5,6,8,10,MAXGEN+1].filter((v,i,a)=>a.indexOf(v)===i).map(v=>`<button data-gen="${v-1}">${v===MAXGEN+1?`All ${v}`:v} generations</button>`).join("")}</div></div>`;
    h+=`<div class="dropup"><button class="pill" data-drop="modeMenu">${fanIco}${{fan:"Fan chart",pedigree:"Pedigree",list:"List"}[TREEMODE]} ${down}</button><div class="menu" id="modeMenu" hidden><div class="mh">Show the tree as</div><button data-mode="fan">Fan chart</button><button data-mode="pedigree">Pedigree</button><button data-mode="list">List of everyone</button></div></div>`;
    if(TREEMODE!=="list") h+=zoomHTML(z.pct())+fullBtn;
  } else if(VIEW==="artifacts"){
    if(ARTMODE==="gallery") h+=lineMenu(ARTLINE,"artLine")+zoomHTML(Math.round(CELL/130*100))+fullBtn;
  } else if(VIEW==="timeline"){
    h+=lineMenu(TLLINE,"tlLine");
  } else if(VIEW==="places"){
    h+=lineMenu(MAPLINE,"mapLine")+`<button class="pill opt ${JOURNEYS?"":"off"}" data-act="journeys" aria-pressed="${JOURNEYS}" style="${JOURNEYS?"":"opacity:.6"}">${calIco}Journeys ${JOURNEYS?"on":"off"}</button>`+zoomHTML(MAP?Math.round(Math.pow(2,MAP.getZoom()-MZ0)*100):100)+fullBtn;
  } else if(VIEW==="summary"){
    h+=`<button class="pill" data-act="print">${dlIco}Download</button>`;
  }
  $("#tools").innerHTML=h;
}
function setPct(p){ const z=$("#zpct"); if(z) z.textContent=p+"%"; }
$("#tools").addEventListener("click",e=>{
  const d=e.target.closest("[data-drop]"); if(d){ const m=$("#"+d.dataset.drop), was=!m.hidden; $$("#tools .menu").forEach(x=>x.hidden=true); m.hidden=was; e.stopPropagation(); return; }
  const z=e.target.closest("[data-z]");
  if(z||e.target.id==="zpct"){ const dir=z?+z.dataset.z:0;
    if(VIEW==="tree"){ const zz=TREEMODE==="fan"?FZ:TZ; dir?zz.zoom(dir>0?1.5:1/1.5):zz.fit(); }
    else if(VIEW==="artifacts"){ CELL=dir?Math.min(420,Math.max(90,Math.round(CELL*(dir>0?1.25:0.8)))):130; gallery(); setPct(Math.round(CELL/130*100)); }
    else if(VIEW==="places"&&MAP){ dir?MAP.zoomIn(dir>0?1:-1):mapFit(); }
    return; }
  const g=e.target.closest("[data-gen]"); if(g){ const v=+g.dataset.gen; if(TREEMODE==="fan"){ FANGEN=v>=MAXGEN?99:v; fan(true); } else { PEDGEN=v; pedigree(); } renderTools(); return; }
  const m=e.target.closest("[data-mode]"); if(m){ TREEMODE=m.dataset.mode; treeMode(); return; }
  const l=e.target.closest("[data-line-pick]"); if(l){ const v=l.dataset.linePick;
    if(VIEW==="artifacts"){ ARTLINE=v; gallery(); } else if(VIEW==="timeline"){ TLLINE=v; timeline(); } else if(VIEW==="places"){ MAPLINE=v; drawJourneys(); mapFit(); }
    renderTools(); return; }
  const a=e.target.closest("[data-act]"); if(!a) return;
  if(a.dataset.act==="full"){ if(document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); }
  if(a.dataset.act==="journeys"){ JOURNEYS=!JOURNEYS; drawJourneys(); renderTools(); }
  if(a.dataset.act==="print") window.print();
});

/* ---------- brand menu ---------- */
$("#brandMenu").innerHTML=`<div class="mh">Start the tree from</div><button data-start="1"><i style="background:#ccc"></i>JohnPaul <small>everyone</small></button>${LINES.map((k,i)=>`<button data-start="${i+4}"><i style="background:${BR[k].dark}"></i>${BR[k].name} line <small>${esc(cleanName(P[i+4].name).split(" ")[0])}</small></button>`).join("")}<hr><a href="#summary/intro">About this family</a><a href="#summary/remember">Remember them</a><a href="#summary/questions">Open questions</a><a href="#tree" data-list="1">Everyone, as a list</a>`;
$("#brand").onclick=e=>{ e.stopPropagation(); const m=$("#brandMenu"); m.hidden=!m.hidden; $("#brand").setAttribute("aria-expanded",!m.hidden); };
$("#brandMenu").addEventListener("click",e=>{ const s=e.target.closest("[data-start]"); $("#brandMenu").hidden=true;
  if(s){ go("tree"); TREEMODE="fan"; treeMode(); focusFan(+s.dataset.start); }
  if(e.target.closest("[data-list]")){ e.preventDefault(); go("tree"); TREEMODE="list"; treeMode(); } });
document.addEventListener("click",e=>{ if(!e.target.closest(".menuwrap")){ $("#brandMenu").hidden=true; $("#brand").setAttribute("aria-expanded","false"); } if(!e.target.closest(".dropup")) $$("#tools .menu").forEach(m=>m.hidden=true); });

/* ---------- search palette ---------- */
const IDX=Object.entries(P).filter(([n,p])=>!dupOf(p)).map(([n,p])=>({n:+n,p,t:fold(cleanName(p.name)+" "+(p.full||"")+" "+(p.place||"")+" "+(p.years||""))}));
const SIDX=Object.keys(S).map(k=>({k,t:fold([S[k].title,S[k].year,S[k].kind,S[k].pub].join(" "))}));
const PIDX=F.places.map((p,i)=>({i,t:fold(p.name+" "+(p.sub||""))}));
let qAct=0;
function search(){
  const q=fold($("#q").value.trim()), ws=q.split(/\s+/).filter(Boolean);
  if(!ws.length){ $("#qres").innerHTML=`<div class="grp">Jump to</div>${LINES.map((k,i)=>`<button data-n="${i+4}">${face(i+4)}<span><b>${esc(cleanName(P[i+4].name))}</b><small>${BR[k].name} line · ${BR[k].who}</small></span></button>`).join("")}`; qAct=0; mark(); return; }
  const m=x=>ws.every(w=>x.t.includes(w));
  const ppl=IDX.filter(m).sort((a,b)=>gen(a.n)-gen(b.n)).slice(0,7), recs=SIDX.filter(m).slice(0,5), pls=PIDX.filter(m).slice(0,4);
  $("#qres").innerHTML=(ppl.length?`<div class="grp">People</div>`+ppl.map(x=>`<button data-n="${x.n}">${face(x.n)}<span><b>${esc(cleanName(x.p.name))}</b><small>${esc(rel(x.n))}${x.p.years?" · "+esc(x.p.years):""}</small></span></button>`).join(""):"")
    +(recs.length?`<div class="grp">Records</div>`+recs.map(x=>`<button data-k="${x.k}"><span class="th" ${thumb(x.k)}>${thumbTxt(x.k)}</span><span><b>${esc(S[x.k].title.length>80?S[x.k].title.slice(0,78)+"…":S[x.k].title)}</b><small>${esc(S[x.k].year)} · ${esc(S[x.k].kind)}</small></span></button>`).join(""):"")
    +(pls.length?`<div class="grp">Places</div>`+pls.map(x=>`<button data-pl="${x.i}"><span class="th">${pin}</span><span><b>${esc(F.places[x.i].name)}</b><small>${esc(F.places[x.i].sub||"")}</small></span></button>`).join(""):"")
    ||`<div class="none">Nothing matches “${esc($("#q").value)}”.</div>`;
  qAct=0; mark();
}
function mark(){ const bs=$$("#qres button"); bs.forEach((b,i)=>b.classList.toggle("act",i===qAct)); bs[qAct]?.scrollIntoView({block:"nearest"}); }
function pickResult(b){ closeSearch(); if(b.dataset.n) openPerson(+b.dataset.n); else if(b.dataset.k) openRecord(b.dataset.k); else if(b.dataset.pl){ go("places"); setTimeout(()=>openPlace(+b.dataset.pl,true),80); } }
function openSearch(){ $("#palette").hidden=false; $("#q").value=""; search(); layers(); setTimeout(()=>$("#q").focus(),10); }
function closeSearch(){ if($("#palette").hidden) return; $("#palette").hidden=true; layers(); }
$("#searchBtn").onclick=openSearch;
$("#q").addEventListener("input",search);
$("#q").addEventListener("keydown",e=>{ const bs=$$("#qres button");
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){ e.preventDefault(); if(bs.length){ qAct=(qAct+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length; mark(); } }
  if(e.key==="Enter"&&bs[qAct]){ e.preventDefault(); pickResult(bs[qAct]); } });
$("#qres").addEventListener("click",e=>{ const b=e.target.closest("button"); if(b) pickResult(b); });
$("#palette").addEventListener("click",e=>{ if(e.target===$("#palette")) closeSearch(); });

/* ---------- layers, keys ---------- */
function layers(){
  const modal=!$("#viewer").hidden||!$("#palette").hidden;
  for(const el of [$("header.top"),$("#views"),$("#tabs"),$("#tools")]) el.inert=modal;
  $("#side").inert=modal;
}
document.addEventListener("keydown",e=>{
  const inField=/^(INPUT|TEXTAREA)$/.test(e.target.tagName);
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){ e.preventDefault(); $("#palette").hidden?openSearch():closeSearch(); return; }
  if(e.key==="Escape"){ if(!$("#palette").hidden) closeSearch(); else if(!$("#viewer").hidden) closeRecord(); else if(!$("#side").hidden) closeSide(); else { $("#brandMenu").hidden=true; $$("#tools .menu").forEach(m=>m.hidden=true); } return; }
  if(!$("#viewer").hidden){ if(e.key==="ArrowLeft"){ e.preventDefault(); stepRecord(-1); } if(e.key==="ArrowRight"){ e.preventDefault(); stepRecord(1); } if(e.key==="+"||e.key==="=") vZoom(1.5); if(e.key==="-") vZoom(1/1.5);
    if(e.key==="Tab"){ const f=[...$("#viewer").querySelectorAll("button:not(:disabled),a[href]:not([hidden])")].filter(b=>b.getClientRects().length); if(!f.length) return; if(e.shiftKey&&document.activeElement===f[0]){ e.preventDefault(); f.at(-1).focus(); } else if(!e.shiftKey&&document.activeElement===f.at(-1)){ e.preventDefault(); f[0].focus(); } }
    return; }
  if(inField) return;
  if(e.key==="/"){ e.preventDefault(); openSearch(); }
  if(["Enter"," "].includes(e.key)&&e.target.matches(".row[data-n],.row[data-k]")){ e.preventDefault(); e.target.click(); }
});
window.addEventListener("resize",()=>{ if(VIEW==="tree"){ if(TREEMODE==="fan") FZ.set(FZ.vb); } });

/* ---------- routing ---------- */
const LEGACY={top:"tree",explore:"tree",bigtree:"tree",records:"artifacts",stories:"summary",highlights:"summary/notable",remember:"summary/remember",howweknow:"summary/howweknow",next:"summary/questions",overview:"summary/intro"};
const built={};
function go(view){
  if(VIEW===view&&built[view]) return;
  VIEW=view; document.body.dataset.view=view;
  $$(".view").forEach(v=>v.hidden=v.id!=="v-"+view);
  $$("#tabs a").forEach(a=>{ const on=a.dataset.v===view; a.classList.toggle("on",on); on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"); });
  if(!built[view]){ built[view]=true;
    if(view==="tree") fan(true);
    if(view==="artifacts"){ gallery(); }
    if(view==="timeline") timeline();
    if(view==="places") initMap();
    if(view==="summary") summary();
  }
  if(view==="places"&&MAP) setTimeout(()=>MAP.invalidateSize(),0);
  if(view!=="places"&&!$("#side").hidden&&$("#sidebody").dataset.ctx==="place") closeSide();
  renderTop(); renderTools();
  document.title=({tree:"Tree",artifacts:"Artifacts",timeline:"Timeline",places:"Places",summary:"Summary"}[view])+" · "+F.title;
}
function route(){
  let id=decodeURIComponent(location.hash.slice(1))||"tree";
  const story=/^story(\d+)$/.exec(id); if(story) id="summary/story"+story[1];
  if(LEGACY[id]) id=LEGACY[id];
  if(id==="people"){ id="tree"; TREEMODE="list"; }
  const person=/^p(\d+)$/.exec(id);
  if(person&&P[+person[1]]){ if(!built[VIEW]) go(VIEW); openPerson(+person[1],false); return; }
  const rec=/^r\/(.+)$/.exec(id);
  if(rec&&S[rec[1]]){ if(!built[VIEW]) go(VIEW); openRecord(rec[1]); return; }
  const [view,sub]=id.split("/");
  const v=["tree","artifacts","timeline","places","summary"].includes(view)?view:"tree";
  if(!$("#side").hidden&&$("#sidebody").dataset.ctx==="person") { $("#side").hidden=true; layers(); }
  closeRecord();
  if(v==="artifacts"){ ARTMODE=sub==="index"?"index":"gallery"; }
  if(v==="timeline"){ TLMODE=sub==="all"?"all":"stories"; }
  go(v);
  if(v==="artifacts") artMode();
  if(v==="timeline"){ renderTop(); timeline(); }
  if(v==="tree") treeMode();
  if(v==="summary"){ const t=sub&&document.getElementById(sub); if(t) setTimeout(()=>t.scrollIntoView({block:"start"}),0); else $("#v-summary").scrollTop=0; }
}
window.addEventListener("hashchange",route);
$("#tabs").addEventListener("click",e=>{ const a=e.target.closest("a"); if(a&&location.hash==="#"+a.dataset.v){ e.preventDefault(); route(); } });
route();
setTimeout(hintGone,7000);
