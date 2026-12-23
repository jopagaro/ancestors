"use strict";
const fold=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/\s+/g,' ');
const empty=what=>'<p class="empty">No '+what+' match. Try another name or clear the filters.</p>';
const branches=['roche','begley','lasalle','kent'];
const slides=[
 ['rr_declPR1932','Patrick Roche','Bronx, New York · 1932','rr_declMO1927'],
 ['mpw1915','Albert B. Ladick','Moving Picture World · 1915','wb4'],
 ['rl_hs1943seabees','John LaSalle and fellow Seabees','North Atlantic · 1943','rl_draft1942PJ'],
 ['wb3','The Begley farm','Creggan Bane Glebe · 1864','wb1']
];
let index=0,visibleDocs=[],docList=[],docKey,restoreDoc,restoreProfile,currentView='',page='top',storyFilter='all';
const drawer=$('#drawer'),lb=$('#lb'),menu=$('#moreMenu');
function showSlide(i){
  index=(i+slides.length)%slides.length;
  const [key,name,caption,bg]=slides[index];
  $('#artifact').innerHTML='<img class="sheet" src="img/'+esc(index===0?S[key].more[0]:S[bg].img)+'" alt=""><img class="print" src="img/'+esc(S[key].img)+'" alt="'+esc(name)+'">';
  $('#artifact').setAttribute('aria-label','Open record for '+name);
  $('#caption').innerHTML='<b>'+esc(name)+'</b><small>'+esc(caption)+'</small>';
}
$('#prev').onclick=()=>showSlide(index-1);
$('#nextArt').onclick=()=>showSlide(index+1);
$('#artifact').onclick=$('#caption').onclick=()=>openSrc(slides[index][0]);
function landing(){
  showSlide(0);
  const ids=Object.keys(P).map(Number);
  $('#stats').innerHTML=[[ids.length,'tree entries'],[1+Math.max(...ids.map(gen)),'generations'],[Object.keys(S).length,'sources'],[Object.values(S).filter(s=>s.img).length,'illustrated records'],[F.places.length,'places']].map(([n,t])=>'<div><b>'+n+'</b><span>'+t+'</span></div>').join('');
  $('#lines').innerHTML=branches.map((k,i)=>{
    const b=BR[k],n=i+4;
    return '<article class="line" style="--c:'+b.hex+'"><small>'+b.who+'</small><h3>'+b.name+'</h3><p>'+b.from+'</p><a href="#p'+n+'">'+esc(P[n].name)+' <span>↗</span></a><button data-branch="'+n+'">Explore branch <span>→</span></button></article>';
  }).join('');
  $('#highnotes').innerHTML=[['rl_hs1943seabees','John LaSalle in the North Atlantic'],['wb3','The land at Creggan Bane Glebe'],['mpw1915','A film buyer in New York']].map(([k,t])=>'<button data-record="'+k+'"><img loading="lazy" src="img/thumbs/'+esc(S[k].img)+'" alt=""><small>'+esc(S[k].year)+' &nbsp; / &nbsp; '+esc(S[k].kind)+'</small><b>'+t+' ↗</b></button>').join('');
  $('#upd').textContent='Updated '+F.updated+'.';
}
function organizeProfile(n){
  const panel=$('#panel');
  const tabs=document.createElement('div');tabs.className='profileNav';
  const groups=['Story','Family','Records'].map(t=>{
    const el=document.createElement('div');el.className='profileTab';
    const b=document.createElement('button');b.textContent=t;
    b.onclick=()=>{for(const item of groups){item.el.hidden=item.el!==el;item.b.setAttribute('aria-pressed',item.b===b);}drawer.scrollTop=0;};
    tabs.append(b);return {b,el};
  });
  let which=0,started=false;
  for(const child of [...panel.children]){
    if(child.matches('.thumbs')){groups[2].el.append(child);continue;}
    if(child.matches('.story'))started=true;
    if(!started)continue;
    if(child.matches('h4')){
      which=/^(Brothers|Family|Possible)/.test(child.textContent)?1:/^(Records|Leads)/.test(child.textContent)?2:0;
    }
    if(child.matches('.deadend'))which=2;
    groups[which].el.append(child);
  }
  const path=[];
  for(let m=n;m;m=m>>1)if(P[m])path.unshift(m);
  if(path.length>1){
    const box=document.createElement('details');box.className='ancestry';
    box.innerHTML='<summary>Path from JohnPaul · '+(path.length-1)+' '+(path.length===2?'step':'steps')+'</summary>'+path.map(m=>'<button data-id="'+m+'">'+esc(cleanName(P[m].name))+'</button>').join('');
    box.onclick=e=>{if(e.target.dataset.id)goTo(+e.target.dataset.id)};
    groups[1].el.prepend(box);
  }
  const byPerson={8:'rr_declPR1932',30:'mpw1915'};
  if(byPerson[n]){
    const key=byPerson[n],btn=document.createElement('button');btn.className='portrait';
    btn.innerHTML='<img src="img/thumbs/'+S[key].img+'" alt="'+esc(P[n].name)+'">';
    btn.onclick=()=>openSrc(key);groups[0].el.prepend(btn);
  }
  if(!groups[2].el.childElementCount)groups[2].el.textContent='No individual records are displayed for this person.';
  panel.append(tabs,...groups.map(g=>g.el));groups[0].b.click();
}
function layerState(){
  const profile=drawer.classList.contains('open'),doc=lb.classList.contains('open');
  $('#scrim').hidden=!profile;
  drawer.inert=!profile||doc;
  document.body.style.overflow=profile||doc?'hidden':'';
  for(const el of $$('nav,footer,.skip,main > :not(#drawer,#scrim)'))el.inert=profile||doc;
}
function openProfile(n){
  if(!drawer.classList.contains('open'))restoreProfile=document.activeElement;
  drawer.classList.add('open');layerState();$('#dclose').focus({preventScroll:true});
  if(location.hash!=='#p'+n)history.pushState({view:currentView},'','#p'+n);
}
function dismiss(update=true){
  if(!drawer.classList.contains('open'))return;
  drawer.classList.remove('open');layerState();
  if(update)history.replaceState(null,'','#'+currentView);
  restoreProfile?.focus({preventScroll:true});
}
$('#dclose').onclick=$('#scrim').onclick=()=>dismiss();
function showDocument(k){
  const isNew=!lb.classList.contains('open');
  if(isNew){
    restoreDoc=document.activeElement;
    docList=drawer.classList.contains('open')?(P[SEL]?.src||[]).filter(id=>S[id]):page==='records'?visibleDocs:[];
    if(!docList.includes(k))docList=[k];
  }
  docKey=k;
  lb.classList.add('open');layerState();
  const bar=$('#docnav'),i=docList.indexOf(k);
  bar.hidden=docList.length<2;
  bar.innerHTML='<button aria-label="Previous record" '+(!i?'disabled':'')+'>←</button><span>'+(i+1)+' / '+docList.length+'</span><button aria-label="Next record" '+(i===docList.length-1?'disabled':'')+'>→</button>';
  bar.firstChild.onclick=()=>stepDoc(-1);bar.lastChild.onclick=()=>stepDoc(1);
  $('#lbstage').scrollTop=$('#lbstage').scrollLeft=$('#lb .side').scrollTop=0;
  $('#lbx').focus({preventScroll:true});
}
function stepDoc(d){const k=docList[docList.indexOf(docKey)+d];if(k)openSrc(k)}
function hideDocument(){
  if(!lb.classList.contains('open'))return;
  lb.classList.remove('open');layerState();restoreDoc?.focus({preventScroll:true});
}
lb.insertAdjacentHTML('beforeend','<div id="docnav"></div>');
const views={
 explore:['Fan chart','bigtree','people'],bigtree:['Whole tree','explore','people'],people:['Directory','explore','bigtree'],
 stories:['Stories','timeline','highlights','remember'],timeline:['Timeline','stories','highlights','remember'],highlights:['Highlights','stories','timeline','remember'],remember:['Remember them','stories','timeline','highlights'],
 records:['Source gallery','howweknow','next'],howweknow:['How we know','records','next'],next:['Open questions','records','howweknow']
};
function storyShelf(){
  const choices=[['all','All stories'],...branches.map(b=>[b,BR[b].name])];
  $('#shelf').innerHTML='<div class="chips">'+choices.map(([b,name])=>'<button class="chip '+(b===storyFilter?'on':'')+'" data-filter="'+b+'">'+name+'</button>').join('')+'</div><div class="bookcase">'+F.stories.map((s,i)=>{
    if(storyFilter!=='all'&&s.branch!==storyFilter)return '';
    const key=[s.image_src,...s.src].find(k=>S[k]?.img);
    return '<a href="#story'+i+'" class="book" style="--c:'+BR[s.branch].hex+'"><div>'+(key?'<img loading="lazy" src="img/thumbs/'+esc(S[key].img)+'" alt="">':'<i>№ '+(i+1)+'</i>')+'</div><small>'+esc(s.kicker)+'</small><h3>'+esc(s.title)+'</h3><p>'+esc(s.paras[0])+'</p><b>Read story →</b></a>';
  }).join('')+'</div>';
  $$('#shelf [data-filter]').forEach(b=>b.onclick=()=>{storyFilter=b.dataset.filter;storyShelf()});
}
function closeMenu(){
  menu.open=false;$('#mainlinks').classList.remove('shown');$('#menu').setAttribute('aria-expanded','false');
}
function route(){
  const id=location.hash.slice(1)||'top';
  closeMenu();hideDocument();
  const person=/^p(\d+)$/.exec(id);
  if(person&&P[+person[1]]){
    if(!currentView)render(history.state?.view||'top');
    select(+person[1],{open:true});return;
  }
  render(id);
}
function render(id){
  dismiss(false);
  const reading=/^story\d+$/.test(id)&&!!document.getElementById(id);
  const requested=reading?'stories':id;
  page=views[requested]||requested==='places'?requested:'top';
  currentView=reading?id:page;
  const home=page==='top';
  $('#top').hidden=$('#overview').hidden=!home;
  $$('main > section').forEach(el=>el.hidden=el.id!==page);
  const group=views[page]?[page,...views[page].slice(1)]:[];
  $('#switcher').hidden=!group.length;
  $('#switcher').innerHTML=Object.keys(views).filter(k=>group.includes(k)).map(k=>'<a href="#'+k+'" '+(k===page?'aria-current="page"':'')+'>'+views[k][0]+'</a>').join('');
  $$('nav a.l').forEach(a=>a.classList.toggle('on',a.hash==='#'+page));
  $('#shelf').hidden=!!reading;$('#storygrid').hidden=!reading;
  $('#stories .shead').hidden=!!reading;
  $$('#storygrid article').forEach(a=>a.hidden=a.id!==id);
  if(page==='places'){
    if(!$('#mlines').children.length)map();
    if(MAP){MAP.invalidateSize();if(!MAP.getZoom())mapFit();}
  }
  if(page==='bigtree'&&!$('#btree').dataset.begun){treeHome();$('#btree').dataset.begun='yes';}
  document.title=(reading?F.stories[+id.slice(5)].title:views[page]?.[0]||(!home?'Places':''))+(home?'':' · ')+F.title;
  window.scrollTo({top:0,behavior:'instant'});
}
function visit(id){ if(location.hash==='#'+id)route();else {history.pushState(null,'','#'+id);route()} }
window.addEventListener('hashchange',route);
$('#menu').onclick=()=>{menu.open=$('#mainlinks').classList.toggle('shown');$('#menu').setAttribute('aria-expanded',menu.open)};
matchMedia('(max-width:1080px)').addEventListener('change',closeMenu);
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(link&&link.hash===location.hash){e.preventDefault();route()}
  if(!e.target.closest('nav'))closeMenu();
  if(!e.target.closest('#moreMenu,#menu'))menu.open=false;
  if(link)closeMenu();
  const line=e.target.closest('[data-branch]');if(line){visit('explore');focusFan(+line.dataset.branch);}
  const doc=e.target.closest('[data-record]');if(doc)openSrc(doc.dataset.record);
});
document.addEventListener('keydown',e=>{
  const doc=lb.classList.contains('open'),profile=drawer.classList.contains('open');
  if(e.key==='Escape'){
    if(doc)hideDocument();else if(profile)dismiss();else {closeMenu();$('#qres').classList.remove('open')}
    e.stopImmediatePropagation();return;
  }
  if(doc&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stepDoc(e.key==='ArrowLeft'?-1:1);}
  if(e.key==='Tab'&&(doc||profile)){
    const focusable=[...(doc?lb:drawer).querySelectorAll('button:not(:disabled),a[href],summary')].filter(b=>b.getClientRects().length);
    const first=focusable[0],last=focusable.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
  }
  if(['Enter',' '].includes(e.key)&&e.target.matches('.row[data-n],.doc[data-k],.hcard[data-n],.bn,.pcard')){e.preventDefault();e.target.click()}
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!doc&&!profile){e.preventDefault();$('#q').focus()}
},true);
landing();highlights();directory();stories();puzzles();timeline();gallery();remember();nextSteps();
fan(true);bigTree();
$$('#btree .bn,.hcard[data-n]').forEach(el=>{el.setAttribute('tabindex','0');el.setAttribute('role','button')});
$('#storygrid').insertAdjacentHTML('beforebegin','<div id="shelf"></div>');
$$('#storygrid article').forEach((a,i)=>{
  a.insertAdjacentHTML('beforeend','<div class="readerNav"><a href="#stories">← All stories</a><a href="#story'+((i+1)%F.stories.length)+'">Next story →</a></div>');
});
storyShelf();
$('#explore .fanbox').insertAdjacentHTML('beforebegin','<div class="chips" id="branchChips"><button class="chip on" aria-pressed="true" data-branch="1">All branches</button>'+branches.map((k,i)=>'<button class="chip" data-branch="'+(i+4)+'"><i style="background:'+BR[k].hex+'"></i>'+BR[k].name+'</button>').join('')+'</div>');
route();
