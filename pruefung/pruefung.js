'use strict';
const $=id=>document.getElementById(id), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const key=new URLSearchParams(location.search).get('lf')||'lf08', data=window.PRUEFUNGEN[key];let questions=[],answers=[],marked=new Set(),current=0,deadline=0,startedAt=0,timer,active=false;
$('exam-back').href=key==='lf01'?'../index.html#lf1':'../index.html#lf8';$('exam-back').textContent=key==='lf01'?'← Zurück zu LF 1':'← Zurück zu LF 8';
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
if(!data){$('lf').textContent='Dieses Lernfeld ist noch nicht verfügbar.';$('begin').disabled=true}else $('lf').textContent=data.title;
function render(){const q=questions[current];$('nav').replaceChildren();questions.forEach((_,i)=>{const b=el('button',i+1,[answers[i]!=null?'answered':'',marked.has(i)?'marked':'',i===current?'current':''].join(' '));b.onclick=()=>{current=i;render()};b.setAttribute('aria-label',`Aufgabe ${i+1}${answers[i]!=null?', beantwortet':''}${marked.has(i)?', markiert':''}`);$('nav').append(b)});const count=answers.filter(x=>x!=null).length;$('progress').textContent=`${count} / ${questions.length} beantwortet`;$('bar').value=count;$('question').replaceChildren(el('small',`PRÜFUNGSAUFGABE ${current+1} / ${questions.length} · ${q.category}`),el('h3',q.question));q.options.forEach((o,i)=>{const l=el('label',''),r=document.createElement('input');r.type='radio';r.name='answer';r.checked=answers[current]===i;r.onchange=()=>{answers[current]=i;render()};l.append(r,el('span',`${'ABCD'[i]}: ${o.text}`));$('question').append(l)});$('mark').textContent=marked.has(current)?'⚑ Markierung entfernen':'⚑ Frage markieren';$('prev').disabled=current===0;$('next').disabled=current===questions.length-1}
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
    a.append(el('div',ok?'✓ Richtig · 1/1 Punkt':chosen?'✗ Falsch · 0/1 Punkt':'○ Offen · 0/1 Punkt','result-status '+(ok?'result-good':chosen?'result-bad':'result-open')),el('small',`Aufgabe ${i+1} · ${q.category}`),el('h3',q.question));
    a.append(el('p','Deine Antwort: '+(chosen?.text||'Nicht beantwortet'),'result-answer '+(ok?'answer-good':chosen?'answer-bad':'answer-open')));
    if(!ok)a.append(el('p','Lösung: '+correct.text,'result-answer answer-good'));
    a.append(el('strong','Erklärung / Rechenweg','result-explanation-title'),el('p',q.explanation,'result-explanation'));r.append(a);
  });
  const b=el('button','Neue Prüfung starten');b.onclick=()=>location.reload();r.append(b);r.scrollIntoView();
}
window.addEventListener('beforeunload',e=>{if(active){e.preventDefault();e.returnValue=''}});