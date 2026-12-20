'use strict';
const $=id=>document.getElementById(id), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const key=new URLSearchParams(location.search).get('lf')||'lf08', data=window.PRUEFUNGEN[key];let questions=[],answers=[],marked=new Set(),current=0,deadline=0,startedAt=0,timer,active=false;
const examField=Number(key.slice(2)), validField=[1,2,3,4,5,6,7,8,9,10,11,12,13].includes(examField);
for(const id of ['exam-back-top','exam-back']){
 const link=$(id);
 link.href=validField?'../index.html#lf'+examField:'../index.html';
 link.textContent=validField?'← Zurück zu LF '+examField:'← Zurück zur Akademie';
}

const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
// Kompakte, lernfeldbezogene Orientierung vor dem Start (keine Lösungshinweise).
const examTopics={
 lf13:{
  intro:'Du überprüfst dein Wissen zur Herstellung therapeutischer Geräte – von Dentition und Dysgnathien über kieferorthopädische Konstruktionen bis zu Defektverschlüssen, Instandsetzung und Qualitätssicherung.',
  topics:['Dentition, Eugnathie, Dysgnathie und therapeutische Zahnbewegungen','KFO-Geräte, Halte-, Stütz- und Bewegungselemente','Intra- und extraorale Defekte, Werkstoffe, Reparatur und Qualitätskontrolle','Fachrechnen: Platzbilanz, Messabweichungen, Mechanik, Material und Kosten']
 },
 lf01:{
  intro:'Du zeigst, wie du analoge und digitale Arbeitsunterlagen für die zahntechnische Fertigung zuverlässig erstellst und kontrollierst.',
  topics:['Zahnanatomie und Zahnschema','Abformwerkstoffe, Gips und Modellherstellung','Digitale Daten, Hygiene, Arbeitsschutz und Qualität','Fachrechnen: Materialbedarf, Maßänderungen und Kosten']
 },
 lf02:{
  intro:'Im Mittelpunkt steht die mittelwertige Simulation von Kieferbewegungen: von der Anatomie des Kausystems bis zur funktionsgerechten Modellmontage.',
  topics:['Kiefergelenk, Muskulatur und Bewegungen','Artikulator, Gesichtsbogen und Modellmontage','Okklusion, Bewegungsführung und Fehleranalyse','Fachrechnen: Geometrie, Winkel und Materialbedarf']
 },
 lf03:{
  intro:'Du bearbeitest Fragen zur Planung, Herstellung und Kontrolle adjustierter Schienen mit besonderem Blick auf Kieferrelation und Funktion.',
  topics:['Schienenarten, Kieferfunktion und Auftragsplanung','Werkstoffe, Konstruktion und Fertigungsverfahren','Passung, Okklusionskontakte und Fehleranalyse','Fachrechnen: Material, Maßänderungen, Platz und Kosten']
 },
 lf04:{
  intro:'Du überprüfst dein Wissen zur Herstellung temporärer Teilprothesen – von der Lückenanalyse bis zum funktionsgerechten, hygienefähigen Zahnersatz.',
  topics:['Lückengebiss, Kennedy-Klassen und Lagerung','Klammern, Basisgestaltung und künstliche Zähne','Kunststoffverarbeitung, Reparatur und Qualitätskontrolle','Fachrechnen: Mischungen, Statik, Maße und Kosten']
 },
 lf05:{
  intro:'Hier geht es um die anatomisch und funktionell richtige Gestaltung von Einzelkronen, sowohl bei der analogen Modellation als auch im digitalen Entwurf.',
  topics:['Zahnanatomie, Zahnflächen und Kauflächenmorphologie','Approximal- und Okklusionskontakte','Präparationsrand, CAD, Werkstoffe und Qualitätskontrolle','Fachrechnen: Dimensionen, Volumen, Materialbedarf und Kosten']
 },
 lf06:{
  intro:'Du zeigst, wie du definitive Teilprothesen indikationsbezogen planst, Halte- und Stützelemente auswählst und ihre Funktion überprüfst.',
  topics:['Lückengebiss, Parodontium und Modellvermessung','Klammern, Verbinder, Abstützung und Einschubrichtung','Gerüstwerkstoffe, Fertigung, Reparatur und Qualität','Fachrechnen: Hebel, Druck, Spannung, Maße und Kosten']
 },
 lf07:{
  intro:'Die Prüfung behandelt die Versorgung zahnloser Kiefer: von der Modellanalyse und Kieferrelation bis zur ästhetischen und funktionellen Totalprothese.',
  topics:['Anatomie, Prothesenlager und Prothesenhalt','Kieferrelation, Zahnaufstellung und Okklusion','Basisgestaltung, Fertigung, Pflege und Fehleranalyse','Fachrechnen: Druck, Hebelwirkung, Material und Kosten']
 },
 lf08:{
  intro:'Du beurteilst monolithische Kronen, Teilkronen und Inlays hinsichtlich Werkstoffwahl, Konstruktion, Befestigung, Fertigung und Qualität.',
  topics:['Keramiken, Werkstoffmechanik und Befestigung','CAD/CAM, Präparationsgrenzen und Schichtstärken','Passung, Kontakte, Oberflächen und Fehleranalyse','Fachrechnen: Sinterschrumpfung, Material, Maße und Kosten']
 },
 lf09:{
  intro:'Im Mittelpunkt steht die Herstellung von Verblendkronen mit geeignetem Gerüst, sicherem Haftverbund und individueller ästhetischer Gestaltung.',
  topics:['Gerüstwerkstoffe, Stiftaufbauten und Verblendsysteme','Haftverbund, Zahnfarbe, Schichtung und Lichtoptik','Brenn- und Polymerisationsprozesse, Qualitätskontrolle','Fachrechnen: Wärmeausdehnung, Schichtstärken und Kosten']
 },
 lf12:{
  intro:'Du zeigst dein Wissen zu implantatgetragenem Zahnersatz – von der prothetischen Vorplanung und navigierten Implantation mit der Praxis bis zur passenden, funktionsgerechten und pflegefähigen Suprakonstruktion.',
  topics:['Implantatsysteme, Anatomie, Einheilung und Emergenzprofil','Backward-Planning, digitale Datensätze, Bohr- und Röntgenschablonen','Abutments, Befestigung, Statik, Passung und Qualitätssicherung','Fachrechnen: Messabweichungen, Hebel, Geometrie, Material und Kosten']
 },
 lf11:{
  intro:'Du zeigst dein Wissen zur Planung, Herstellung und Instandsetzung von Kombinationsprothesen – von der Verankerung am Restgebiss bis zur funktionellen herausnehmbaren Versorgung.',
  topics:['Doppelkronen, Geschiebe, Anker und Stege','Pfeiler, Einschubrichtung, Statik und Sattellagerung','Fräsen, Fügetechnik, Instandsetzung und Qualitätskontrolle','Fachrechnen: Reibung, Hebel, Passung, Fügeflächen und Kosten']
 },
 lf10:{
  intro:'Du zeigst dein Wissen zur Planung und Herstellung von Brücken – vom Pfeilerbefund bis zur stabilen, funktionsgerechten und hygienefähigen Versorgung.',
  topics:['Brückenarten, Pfeiler und Verankerung','Verbinder, Statik und Werkstoffe','Fertigung, Passung, Funktion und Fehleranalyse','Fachrechnen: Hebelmomente, Querschnitte, Maße und Kosten']
 }
};
if(!data){$('lf').textContent='Dieses Lernfeld ist noch nicht verfügbar.';$('begin').disabled=true}else{
 $('lf').textContent=data.title;
 const topic=examTopics[key];
 if(topic){
  $('exam-topic-intro').textContent=topic.intro;
  $('exam-topic-list').replaceChildren(...topic.topics.map(t=>el('li',t)));
  $('exam-topics').hidden=false;
 }
}
function context(q){const a=el("div","","exam-context");if(q.situation)a.append(el("p",q.situation));if(q.details){const t=el("table","","exam-values");for(const [k,v] of q.details){const tr=el("tr","");tr.append(el("th",k),el("td",v));t.append(tr)}a.append(t)}return a}
function render(){const q=questions[current];$('nav').replaceChildren();questions.forEach((_,i)=>{const b=el('button',i+1,[answers[i]!=null?'answered':'',marked.has(i)?'marked':'',i===current?'current':''].join(' '));b.onclick=()=>{current=i;render()};b.setAttribute('aria-label',`Aufgabe ${i+1}${answers[i]!=null?', beantwortet':''}${marked.has(i)?', markiert':''}`);$('nav').append(b)});const count=answers.filter(x=>x!=null).length;$('progress').textContent=`${count} / ${questions.length} beantwortet`;$('bar').value=count;$('question').replaceChildren(el('small',`PRÜFUNGSAUFGABE ${current+1} / ${questions.length} · ${q.category}`),context(q),el('h3',q.question));if(q.rounding)$('question').append(el('p',q.rounding));q.options.forEach((o,i)=>{const l=el('label',''),r=document.createElement('input');r.type='radio';r.name='answer';r.checked=answers[current]===i;r.onchange=()=>{answers[current]=i;render()};l.append(r,el('span',`${'ABCD'[i]}: ${o.text}`));$('question').append(l)});$('mark').textContent=marked.has(current)?'⚑ Markierung entfernen':'⚑ Frage markieren';$('prev').disabled=current===0;$('next').disabled=current===questions.length-1}
function tick(){const s=Math.max(0,Math.ceil((deadline-Date.now())/1000));$('time').textContent=`⏱ ${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;if(!s)finish(true)}
$('begin').onclick=()=>{questions=shuffle(data.questions).map(q=>({...q,options:shuffle(q.options.map((text,i)=>({text,correct:i===q.correct})))}));answers=Array(questions.length).fill(null);marked.clear();current=0;startedAt=Date.now();deadline=startedAt+3600000;active=true;$('start').hidden=true;$('exam').hidden=false;render();tick();timer=setInterval(tick,250)};
$('prev').onclick=()=>{if(current>0){current--;render()}};$('next').onclick=()=>{if(current<questions.length-1){current++;render()}};$('mark').onclick=()=>{marked.has(current)?marked.delete(current):marked.add(current);render()};$('submit').onclick=()=>{if(confirm(`Prüfung endgültig abgeben? ${answers.filter(x=>x==null).length} Aufgaben sind unbeantwortet.`))finish(false)};
function metric(value,label,cls=''){
  const box=el('div','','result-metric '+cls);
  box.append(el('strong',value),el('span',label));return box;
}
function finish(timeout){
  if(!active)return;
  timeout=timeout||Date.now()>=deadline;
  active=false;clearInterval(timer);$('exam').hidden=true;
  const total=questions.length,points=questions.filter((q,i)=>q.options[answers[i]]?.correct).length;
  const open=answers.filter(x=>x==null).length,wrong=total-points-open;
  const p=Math.round(points/total*1000)/10,n=p>=92?1:p>=81?2:p>=67?3:p>=50?4:p>=30?5:6;
  const seconds=Math.floor(Math.max(0,Math.min(Date.now(),deadline)-startedAt)/1000);
  const r=$('result');r.hidden=false;
  r.replaceChildren(el('h2',timeout?'⏱ Prüfungszeit abgelaufen':'🏆 Prüfung abgeschlossen','result-heading'));
  const kpi=el('div','','result-grid');kpi.append(metric(`${points}/${total}`,'Erreichte Punkte'),metric(`${p.toLocaleString('de-DE')} %`,'Prüfungsleistung'),metric(n,'Prüfungsnote'));r.append(kpi);
  const bar=el('progress','','result-bar');bar.max=total;bar.value=points;bar.setAttribute('aria-label','Prüfungsleistung');r.append(bar);
  const counts=el('div','','result-grid');counts.append(metric(points,'Richtig','result-good'),metric(wrong,'Falsch','result-bad'),metric(open,'Offen','result-open'));r.append(counts);
  r.append(metric(`${Math.floor(seconds/60)} Min. ${String(seconds%60).padStart(2,'0')} Sek.`,'⏱ Benötigte Prüfungszeit','result-time'));
  const feedback=['','Hervorragende Prüfungsleistung!','Sehr gute Leistung – vertiefe noch einzelne Themen.','Gute Grundlage – wiederhole deine Fehler gezielt.','Nutze die Lösungen, um dein Wissen weiter zu festigen.','Vertiefe dein Fachwissen und nutze die Lösungen zur gezielten Prüfungsvorbereitung.','Wiederhole die Grundlagen und trainiere die Aufgabenbereiche erneut.'];
  r.append(el('p',feedback[n],'result-feedback'),el('h2','📚 Deine Lösungen inkl. Erklärung','result-solutions'));
  questions.forEach((q,i)=>{
    const chosen=q.options[answers[i]],ok=!!chosen?.correct,correct=q.options.find(o=>o.correct);
    const a=el('article','',ok?'correct':chosen?'wrong':'result-unanswered');
    a.append(el('div',ok?'✓ Richtig · 1/1 Punkt':chosen?'✗ Falsch · 0/1 Punkt':'○ Offen · 0/1 Punkt','result-status '+(ok?'result-good':chosen?'result-bad':'result-open')),el('small',`Aufgabe ${i+1} · ${q.category}`),context(q),el('h3',q.question));if(q.rounding)a.append(el('p',q.rounding));
    a.append(el('p','Deine Antwort: '+(chosen?.text||'Nicht beantwortet'),'result-answer '+(ok?'answer-good':chosen?'answer-bad':'answer-open')));
    if(!ok)a.append(el('p','Lösung: '+correct.text,'result-answer answer-good'));
    a.append(el('strong','Erklärung / Rechenweg','result-explanation-title'),el('p',q.explanation,'result-explanation'));if(q.rechenweg)a.append(el('strong','Vollständiger Rechenweg'),el('p',q.rechenweg,'exam-steps'));if(q.merksatz)a.append(el('strong','Merksatz'),el('p',q.merksatz));r.append(a);
  });
  const b=el('button','Neue Prüfung starten');b.onclick=()=>location.reload();r.append(b);window.scrollTo(0,0);
}
window.addEventListener('beforeunload',e=>{if(active){e.preventDefault();e.returnValue=''}});
