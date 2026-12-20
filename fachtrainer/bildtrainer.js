(function(){
'use strict';
// Mapping reproduces the supplied legend; German/Latin anatomy terminology.
const bone=(number,name,latin,side='',aliases=[])=>({number,name,latin,side,aliases});
const groups={
 cranial:{name:'Hirnschädel',bones:[
  bone(1,'Stirnbein','Os frontale','',['Frontalbein']),
  bone(2,'Scheitelbein','Os parietale','rechts',['Parietalbein']),
  bone(3,'Scheitelbein','Os parietale','links',['Parietalbein']),
  bone(4,'Schläfenbein','Os temporale','rechts',['Temporalbein']),
  bone(5,'Schläfenbein','Os temporale','links',['Temporalbein']),
  bone(6,'Hinterhauptbein','Os occipitale','',['Hinterhauptsbein','Occipitalbein','Okzipitalbein']),
  bone(7,'Keilbein','Os sphenoidale','',['Sphenoidbein']),
  bone(8,'Siebbein','Os ethmoidale','',['Ethmoidbein'])
 ]},
 facial:{name:'Gesichtsschädel',bones:[
  bone(1,'Oberkiefer','Maxilla','rechts',['Oberkieferknochen']),
  bone(2,'Oberkiefer','Maxilla','links',['Oberkieferknochen']),
  bone(3,'Jochbein','Os zygomaticum','rechts',['Wangenbein']),
  bone(4,'Jochbein','Os zygomaticum','links',['Wangenbein']),
  bone(5,'Gaumenbein','Os palatinum','rechts',[]),
  bone(6,'Gaumenbein','Os palatinum','links',[]),
  bone(7,'Nasenbein','Os nasale','rechts',[]),
  bone(8,'Nasenbein','Os nasale','links',[]),
  bone(9,'Tränenbein','Os lacrimale','rechts',['Tränenknochen','Os lacrymale']),
  bone(10,'Tränenbein','Os lacrimale','links',['Tränenknochen','Os lacrymale']),
  bone(11,'Pflugscharbein','Vomer','',['Pflugschar']),
  bone(12,'Unterkiefer','Mandibula','',['Unterkieferknochen']),
  bone(13,'Untere Nasenmuschel','Concha nasalis inferior','rechts',['untere Nasenmuschel','inferiore Nasenmuschel']),
  bone(14,'Untere Nasenmuschel','Concha nasalis inferior','links',['untere Nasenmuschel','inferiore Nasenmuschel'])
 ]}
};
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=String(text);if(cls)e.className=cls;return e};
const label=b=>b.name+(b.side?' ('+b.side+')':'');
const norm=s=>String(s).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const sideRight=['rechts','rechte','rechter','rechtes','rechten','rechtem','r','dexter','dextra','dextrum','dext','right'];
const sideLeft=['links','linke','linker','linkes','linken','linkem','l','sinister','sinistra','sinistrum','sin','left'];
function baseKey(s){return norm(s).replace(/\s+/g,'');}
function grade(p){return p>=92?1:p>=81?2:p>=67?3:p>=50?4:p>=30?5:6;}
function accepted(text,b){
 const words=norm(text).split(' ').filter(Boolean);
 const right=words.some(w=>sideRight.includes(w)),left=words.some(w=>sideLeft.includes(w));
 if((right&&left)||(right&&b.side!=='rechts')||(left&&b.side!=='links'))return false;
 const base=words.filter(w=>!sideRight.includes(w)&&!sideLeft.includes(w)).join(' ');
 // The unqualified term is sufficient in naming mode. A supplied opposite side is incorrect.
 const keys=[b.name,b.latin,...b.aliases];
 // Common shortened Latin names without "Os". The bones in both groups remain distinct.
 if(b.latin.startsWith('Os '))keys.push(b.latin.slice(3));
 // Permit common correct German/Latin combination (e.g. Stirnbein, Os frontale).
 const key=baseKey(base);
 return keys.some(k=>baseKey(k)===key)||key===baseKey(b.name+' '+b.latin)||key===baseKey(b.latin+' '+b.name);
}
function shuffle(a){
 const arr=[...a];for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;
}
let mode='beschriften',items=[],finished=false;
function dirty(){return !finished&&items.some(x=>x.control.value.trim()!=='');}
function canLeave(){return !dirty()||window.confirm('Training verlassen? Deine bisherigen Eingaben gehen verloren.');}
function init(next){
 mode=next==='zuordnen'?'zuordnen':'beschriften';finished=false;items=[];
 $('mode-label').setAttribute('aria-pressed',String(mode==='beschriften'));
 $('mode-match').setAttribute('aria-pressed',String(mode==='zuordnen'));
 $('title').textContent=(mode==='beschriften'?'Bildbeschriftung':'Bildzuordnung')+' – Die 22 Schädelknochen';
 $('instruction').textContent=mode==='beschriften'
  ?'Schreibe zu jeder Nummer den deutschen oder lateinischen Fachbegriff. Die Seitenangabe ist freiwillig; eine falsche Seite zählt als Fehler.'
  :'Ordne jeden vorgegebenen Fachbegriff der passenden Nummer in seiner Gruppe zu. Jede Nummer darf innerhalb der Gruppe nur einmal verwendet werden.';
 $('result').hidden=true;$('answer-form').hidden=false;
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
 $('progress').value=answered;$('progress-label').textContent=answered+' / 22 bearbeitet';
 $('validation').textContent=duplicate?'Eine Nummer ist in derselben Gruppe mehrfach vergeben. Bitte korrigiere die Zuordnung.':'';
 $('submit').disabled=answered!==22||duplicate||finished;
}
function evaluate(){
 if(finished||$('submit').disabled)return;
 const answers=items.map(x=>({...x,value:x.control.value.trim(),ok:mode==='beschriften'?accepted(x.control.value,x.bone):Number(x.control.value)===x.bone.number}));
 const score=answers.filter(x=>x.ok).length,p=100*score/22;
 finished=true;$('answer-form').hidden=true;$('result').hidden=false;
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
