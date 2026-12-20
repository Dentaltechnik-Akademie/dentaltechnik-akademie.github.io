(function(){
'use strict';
// Mapping reproduces the supplied legend; German/Latin anatomy terminology.
const bone=(number,name,latin,side='',aliases=[])=>({number,name,latin,side,aliases});
const groups={
 cranial:{name:'Hirnschädel',bones:[
  bone(1,'Stirnbein','Os frontale','',['Frontalbein','frontal','frontal bone']),
  bone(2,'Scheitelbein','Os parietale','rechts',['Parietalbein','parietal','parietal bone']),
  bone(3,'Scheitelbein','Os parietale','links',['Parietalbein','parietal','parietal bone']),
  bone(4,'Schläfenbein','Os temporale','rechts',['Temporalbein','temporal','temporal bone']),
  bone(5,'Schläfenbein','Os temporale','links',['Temporalbein','temporal','temporal bone']),
  bone(6,'Hinterhauptbein','Os occipitale','',['Hinterhauptsbein','Occipitalbein','Okzipitalbein','occipital','occipital bone']),
  bone(7,'Keilbein','Os sphenoidale','',['Sphenoidbein','sphenoid','sphenoid bone']),
  bone(8,'Siebbein','Os ethmoidale','',['Ethmoidbein','ethmoid','ethmoid bone'])
 ]},
 facial:{name:'Gesichtsschädel',bones:[
  bone(1,'Oberkiefer','Maxilla','rechts',['Oberkieferknochen','maxillary bone','maxillary']),
  bone(2,'Oberkiefer','Maxilla','links',['Oberkieferknochen','maxillary bone','maxillary']),
  bone(3,'Jochbein','Os zygomaticum','rechts',['Wangenbein','zygomatic','zygomatic bone']),
  bone(4,'Jochbein','Os zygomaticum','links',['Wangenbein','zygomatic','zygomatic bone']),
  bone(5,'Gaumenbein','Os palatinum','rechts',['palatine','palatine bone']),
  bone(6,'Gaumenbein','Os palatinum','links',['palatine','palatine bone']),
  bone(7,'Nasenbein','Os nasale','rechts',['nasal','nasal bone']),
  bone(8,'Nasenbein','Os nasale','links',['nasal','nasal bone']),
  bone(9,'Tränenbein','Os lacrimale','rechts',['Tränenknochen','Os lacrymale','lacrimal','lacrimal bone']),
  bone(10,'Tränenbein','Os lacrimale','links',['Tränenknochen','Os lacrymale','lacrimal','lacrimal bone']),
  bone(11,'Pflugscharbein','Vomer','',['Pflugschar']),
  bone(12,'Unterkiefer','Mandibula','',['Unterkieferknochen','mandible','mandibular bone']),
  bone(13,'Untere Nasenmuschel','Concha nasalis inferior','rechts',['untere Nasenmuschel','inferiore Nasenmuschel','inferior nasal concha','inferior nasal turbinate']),
  bone(14,'Untere Nasenmuschel','Concha nasalis inferior','links',['untere Nasenmuschel','inferiore Nasenmuschel','inferior nasal concha','inferior nasal turbinate'])
 ]}
};
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=String(text);if(cls)e.className=cls;return e};
const label=b=>b.name+(b.side?' ('+b.side+')':'');
const norm=s=>String(s).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const sideRight=['rechts','rechte','rechter','rechtes','rechten','rechtem','r','dexter','dextra','dextrum','dext','right','rehts','rechst','rech','rchts','rechs'];
const sideLeft=['links','linke','linker','linkes','linken','linkem','l','sinister','sinistra','sinistrum','sin','left','liks','link','lnks','linsk'];
function baseKey(s){return norm(s).replace(/\s+/g,'');}
function grade(p){return p>=92?1:p>=81?2:p>=67?3:p>=50?4:p>=30?5:6;}
function keysFor(b){
 const keys=[b.name,b.latin,...b.aliases];
 if(b.latin.startsWith('Os '))keys.push(b.latin.slice(3));
 keys.push(b.name+' '+b.latin,b.latin+' '+b.name);
 return keys.map(baseKey);
}
// Allow only a single-character insertion, deletion, substitution or adjacent transposition.
// Exact answers for a different bone must never be treated as a spelling variant.
function oneEdit(a,b){
 if(a===b)return true;if(Math.abs(a.length-b.length)>1)return false;
 if(a.length===b.length){
  const dif=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])dif.push(i);
  return dif.length===1||(dif.length===2&&dif[1]===dif[0]+1&&a[dif[0]]===b[dif[1]]&&a[dif[1]]===b[dif[0]]);
 }
 const shorter=a.length<b.length?a:b,longer=a.length<b.length?b:a;
 let i=0,j=0,diffs=0;while(i<shorter.length&&j<longer.length){
  if(shorter[i]===longer[j]){i++;j++;}else{if(++diffs>1)return false;j++;}
 }return true;
}
const allBones=Object.values(groups).flatMap(g=>g.bones);
const typeKey=b=>baseKey(b.latin);
function accepted(text,b){
 const words=norm(text).split(' ').filter(Boolean);
 const right=words.some(w=>sideRight.includes(w)),left=words.some(w=>sideLeft.includes(w));
 if((right&&left)||(right&&b.side!=='rechts')||(left&&b.side!=='links'))return false;
 const base=words.filter(w=>!sideRight.includes(w)&&!sideLeft.includes(w)).join(' ');
 const key=baseKey(base),keys=keysFor(b);
 if(keys.includes(key))return true;
 if(key.length<5)return false;
 const other=allBones.filter(candidate=>typeKey(candidate)!==typeKey(b));
 if(other.some(candidate=>keysFor(candidate).includes(key)))return false;
 const near=keys.some(k=>k.length>=6&&oneEdit(k,key));
 // Reject ambiguous near-matches to another bone type, not just exact matches.
 return near&&!other.some(candidate=>keysFor(candidate).some(k=>k.length>=6&&oneEdit(k,key)));
}
function shuffle(a){
 const arr=[...a];for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;
}
let mode='beschriften',items=[],finished=false,phase='study';
function dirty(){return phase==='quiz'&&!finished&&items.some(x=>x.control.value.trim()!=='');}
function canLeave(){return !dirty()||window.confirm('Training verlassen? Deine bisherigen Eingaben gehen verloren.');}
// Label locations use the unchanged 941 × 1672 asset; numbers are separated by group.
const positions={
 cranial:[[49.4,20.2],[19.1,25.7],[80.1,25.7],[16.2,38.3],[83.2,38.3],[49.4,31.9],[49.4,41.7],[49.4,47.4]],
 facial:[[35,67.6],[64.6,67.6],[18,65.3],[81.6,65.3],[41.4,57.4],[57.5,57.4],[33.5,60.1],[66.5,60.1],[25.3,74.9],[73.8,74.9],[49.4,75.2],[49.4,93.1],[38.3,79.7],[60.1,79.7]]
};
function renderStudy(){
 for(const [key,group] of Object.entries(groups)){
  const holder=$('study-'+key);holder.replaceChildren();
  for(const b of group.bones){
   const row=el('div',undefined,'study-row'), name=el('div',label(b),'study-name');
   name.append(el('span',b.latin,'study-latin'));row.append(el('span',b.number,'study-number'),name);holder.append(row);
  }
 }
 for(const id of ['image-labels','zoom-labels']){
  const holder=$(id);holder.replaceChildren();
  for(const [key,group] of Object.entries(groups))for(const b of group.bones){
   const [x,y]=positions[key][b.number-1], short=b.name==='Untere Nasenmuschel'?'Unt. Nasenmuschel':b.name;
   const tight=key==='facial'&&[5,6,7,8].includes(b.number),long=key==='facial'&&[13,14].includes(b.number);
   const item=el('span',short+(b.side?' '+(b.side==='rechts'?'(R)':'(L)'):''),'bone-label'+(tight?' tight':'')+(long?' long':''));
   item.style.left=x+'%';item.style.top=y+'%';holder.append(item);
  }
 }
}
function setPhase(next){
 phase=next;const study=phase==='study',quiz=phase==='quiz';
 $('bild-layout').dataset.phase=phase;
 $('study').hidden=!study;$('answer-form').hidden=!quiz;$('result').hidden=phase!=='result';
 $('image-labels').hidden=quiz;$('zoom-labels').hidden=quiz;
 $('progress').hidden=study;
 $('flip-main').textContent=study?'↻ Karte umdrehen':phase==='result'?'↻ Neu lernen':'↻ Zur Lernseite';
 $('instruction').textContent=study
  ?'Lerne die beschriftete Abbildung und die Fachbegriffe. Drehe die Karte um, sobald du bereit bist.'
  :phase==='result'?'Vergleiche deine Antworten mit der beschrifteten Abbildung und den Lösungen.'
  :mode==='beschriften'
   ?'Trage die deutschen, lateinischen oder englischen Fachbegriffe ein. Kleine eindeutige Tippfehler werden toleriert. Seitenangabe freiwillig; eine falsche Seite zählt als Fehler.'
   :'Ordne jeden Fachbegriff der passenden Nummer zu. Jede Nummer darf in ihrer Gruppe nur einmal vorkommen.';
 if(study){$('progress-label').textContent='Lernseite · 22 Knochen';$('progress').value=0;}
}
function init(next){
 mode=next==='zuordnen'?'zuordnen':'beschriften';finished=false;items=[];
 $('mode-label').setAttribute('aria-pressed',String(mode==='beschriften'));
 $('mode-match').setAttribute('aria-pressed',String(mode==='zuordnen'));
 $('title').textContent=(mode==='beschriften'?'Bildbeschriftung':'Bildzuordnung')+' – Die 22 Schädelknochen';
 renderStudy();
 setPhase('study');
 for(const [key,group] of Object.entries(groups)){
  const holder=$('rows-'+key);holder.replaceChildren();
  const bones=mode==='zuordnen'?shuffle(group.bones):group.bones;
  for(const b of bones){
   const row=el('label',undefined,'bild-row');
   let control;
   if(mode==='beschriften'){
    const num=el('span',b.number,'num');row.append(num);
    control=el('input');control.type='text';control.placeholder='Fachbegriff eingeben';control.autocomplete='off';control.autocapitalize='none';control.spellcheck=false;control.maxLength=120;
    control.setAttribute('aria-label',group.name+' – Nummer '+b.number);
   }else{
    row.append(el('span',label(b),'term'));control=el('select');control.setAttribute('aria-label',group.name+' – '+label(b));
    let opt=el('option','Nr. …');opt.value='';control.append(opt);
    for(let i=1;i<=group.bones.length;i++){opt=el('option',i);opt.value=String(i);control.append(opt);}
   }
   control.value='';control.id='answer-'+key+'-'+b.number;row.append(control);holder.append(row);
   items.push({key,bone:b,control});
   control.addEventListener(mode==='beschriften'?'input':'change',update);
  }
 }
 update();
}
function update(){
 const answered=items.filter(x=>x.control.value.trim()!=='').length;
 let duplicate=false;
 if(mode==='zuordnen'){
  for(const key of Object.keys(groups)){
   const list=items.filter(x=>x.key===key), counts=new Map();
   for(const x of list)if(x.control.value)counts.set(x.control.value,(counts.get(x.control.value)||0)+1);
   for(const x of list){
    const d=!!x.control.value&&counts.get(x.control.value)>1;duplicate=duplicate||d;
    x.control.classList.toggle('duplicate',d);x.control.setAttribute('aria-invalid',String(d));
   }
  }
 }
 $('progress').value=answered;if(phase==='quiz')$('progress-label').textContent=answered+' / 22 bearbeitet';
 $('validation').textContent=duplicate?'Eine Nummer ist in derselben Gruppe mehrfach vergeben. Bitte korrigiere die Zuordnung.':'';
 $('submit').disabled=phase!=='quiz'||answered!==22||duplicate||finished;
}
function evaluate(){
 if(phase!=='quiz'||finished||$('submit').disabled)return;
 const answers=items.map(x=>({...x,value:x.control.value.trim(),ok:mode==='beschriften'?accepted(x.control.value,x.bone):Number(x.control.value)===x.bone.number}));
 const score=answers.filter(x=>x.ok).length,p=100*score/22;
 finished=true;setPhase('result');
 $('score').textContent=score+'/22';$('percentage').textContent=p.toLocaleString('de-DE',{maximumFractionDigits:1})+' %';$('grade').textContent=grade(p);
 const cranial=answers.filter(x=>x.key==='cranial'&&x.ok).length;
 $('summary').textContent='Hirnschädel: '+cranial+'/8 · Gesichtsschädel: '+(score-cranial)+'/14 · '+(22-score)+' nicht richtig';
 for(const key of Object.keys(groups)){
  const holder=$('result-'+key);holder.replaceChildren();
  for(const x of answers.filter(x=>x.key===key).sort((a,b)=>a.bone.number-b.bone.number)){
   const a=el('div',undefined,'bild-answer'+(x.ok?'':' wrong'));
   a.append(el('b',(x.ok?'✓ ':'✕ ')+'Nr. '+x.bone.number+' – '+label(x.bone)),
     el('span',x.bone.latin+(x.bone.side?' · '+x.bone.side:'')),
     el('div','Deine Antwort: '+(mode==='zuordnen'?'Nr. ':'')+x.value));
   holder.append(a);
  }
 }
 $('progress-label').textContent='22 / 22 ausgewertet';$('progress').value=22;
 $('result-heading').focus({preventScroll:true});$('result').scrollIntoView({block:'start',behavior:'smooth'});
}
$('answer-form').addEventListener('submit',e=>{e.preventDefault();evaluate();});
function flip(){
 if(phase==='study'){setPhase('quiz');update();$('title').scrollIntoView({block:'start',behavior:'smooth'});return;}
 if(!canLeave())return;init(mode);$('title').scrollIntoView({block:'start',behavior:'smooth'});
}
$('flip-main').onclick=flip;$('flip-bottom').onclick=flip;
function changeMode(target){
 if(mode===target||!canLeave())return;
 init(target);
 try{const u=new URL(location.href);u.searchParams.set('modus',target);history.replaceState(null,'',u.href);}catch(_){}
}
$('mode-label').onclick=()=>changeMode('beschriften');
$('mode-match').onclick=()=>changeMode('zuordnen');
$('retry').onclick=()=>{init(mode);$('title').scrollIntoView({block:'start',behavior:'smooth'});};
for(const a of document.querySelectorAll('.bild-nav a'))a.addEventListener('click',e=>{if(!canLeave())e.preventDefault();});
window.addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue='';}});
function showZoom(){const d=$('zoom');if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');}
$('zoom-open').onclick=showZoom;$('zoom-shortcut').onclick=showZoom;$('zoom-close').onclick=()=>{const d=$('zoom');if(typeof d.close==='function')d.close();else d.removeAttribute('open');};
init(new URLSearchParams(location.search).get('modus')||'beschriften');
})();
