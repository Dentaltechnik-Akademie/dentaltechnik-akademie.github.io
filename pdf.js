'use strict';
// Local PDF writer, A4, standard Helvetica fonts with WinAnsi encoding.
const DentalPDF=(()=>{
const navy='0.082 0.22 0.306',gold='0.68 0.53 0.27',green='0.13 0.42 0.27';
function literal(s){return '('+Array.from(String(s).replace(/[–—−]/g,'-').replace(/•/g,'-').replace(/…/g,'...').replace(/[„“”]/g,'"').replace(/[‘’]/g,"'")).map(c=>{let n=c.charCodeAt(0);if(n===8364)n=128;if(n===8594)n=62;if(n===8776)n=126;if(n>255)n=63;return '\\'+n.toString(8).padStart(3,'0');}).join('')+')';}
function make(){let pages=[],ops=[];const text=(s,x,y,size=12,bold=false,color=navy)=>ops.push(`${color} rg BT /${bold?'F2':'F1'} ${size} Tf 1 0 0 1 ${x} ${842-y} Tm ${literal(s)} Tj ET`);const line=(x,y,w)=>ops.push(`${gold} RG 1 w ${x} ${842-y} m ${x+w} ${842-y} l S`);const rect=(x,y,w,h)=>ops.push(`${gold} RG 1 w ${x} ${842-y-h} ${w} ${h} re S`);const cap=()=>ops.push(`${gold} rg 247 765 m 297 786 l 347 765 l 297 744 l h f 270 750 m 297 739 l 324 750 l 324 730 l 297 720 l 270 730 l h f 337 762 m 340 762 l 340 734 l 337 734 l h f`);
const ctx=typeof document!=='undefined'?document.createElement('canvas').getContext('2d'):null;
function wrap(s,size,bold,width=495){if(String(s).includes('\n'))return String(s).split('\n').flatMap(t=>t?wrap(t,size,bold,width):['']);if(ctx)ctx.font=`${bold?'bold ':''}${size}px Arial`;const measure=t=>ctx?ctx.measureText(t).width:t.length*size*.58;let out=[],row='';for(const word of String(s).split(/\s+/)){let w=word;while(measure(w)>width){let k=1;while(k<w.length&&measure(w.slice(0,k+1))<=width)k++;if(row){out.push(row);row='';}out.push(w.slice(0,k));w=w.slice(k);}if(row&&measure(row+' '+w)>width){out.push(row);row=w;}else row+=(row?' ':'')+w;}if(row)out.push(row);return out;}
function block(s,x,y,size=12,bold=false,color=navy,width=495){for(const r of wrap(s,size,bold,width)){text(r,x,y,size,bold,color);y+=size+5;}return y;}
function page(){if(ops.length)pages.push(ops.join('\n'));ops=[];}
function bytes(){page();const objects=['<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];const kids=[];pages.forEach(s=>{let id=objects.length+1;kids.push(`${id} 0 R`);objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${id+1} 0 R >>`,`<< /Length ${s.length} >>\nstream\n${s}\nendstream`);});objects[1]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(' ')}] >>`;let pdf='%PDF-1.4\n',offset=[0];objects.forEach((s,i)=>{offset.push(pdf.length);pdf+=`${i+1} 0 obj\n${s}\nendobj\n`;});let start=pdf.length;pdf+=`xref\n0 ${offset.length}\n0000000000 65535 f \n`+offset.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${offset.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;return new TextEncoder().encode(pdf);}
const fill=(x,y,w,h,color)=>ops.push(`${color} rg ${x} ${842-y-h} ${w} ${h} re f`);
const smallCap=(color)=>ops.push(`${color} rg 270 772 m 297.5 783 l 325 772 l 297.5 761 l h f 283 764 m 297.5 757 l 312 764 l 312 754 l 297.5 748 l 283 754 l h f 319 770 m 321 770 l 321 754 l 319 754 l h f`);
return {text,line,rect,cap,wrap,block,page,bytes,fill,smallCap};}
function brandedHeader(d,certificate){
const black='0.15 0.15 0.15';
d.smallCap(gold);
d.text('Lern- & Prüfungsakademie',151.16,110,23,true,navy);
d.text('für',291.08,127,11,false,navy);
d.text('ZAHNTECHNIKER AZUBIS',196.62,147,16,true,navy);
d.line(75,142,110);d.line(410,142,110);
d.text('Dein Weg zum Gesellenbrief',210.09,170,13,true,navy);
d.line(75,183,445);
d.text(certificate?'ZERTIFIKAT':'LÖSUNGSBOGEN',certificate?218.75:181.24,211,27,true,gold);
if(certificate)d.text('Digitaler Trainingsnachweis',224.15,231,12,false,black);
}
function solutions(data){
const d=make(), black='0.15 0.15 0.15';let n=0;
function header(){d.page();n++;let y=55;if(n===1){
d.smallCap(gold);
d.text('Lern- & Prüfungsakademie',151.16,110,23,true,navy);
d.text('für',291.08,127,11,false,navy);
d.text('ZAHNTECHNIKER AZUBIS',196.62,147,16,true,navy);
d.line(75,142,110);d.line(410,142,110);
d.text('Dein Weg zum Gesellenbrief',210.09,170,13,true,navy);
d.line(75,183,445);
d.text('Lösungsbogen',45,207,14,true,gold);
d.text(data.title.startsWith('LF 5 ') ? 'Lernfeld 5' : data.title.startsWith('LF 4 ') ? 'Lernfeld 4' : data.title.startsWith('LF 3 ') ? 'Adjustierte Schienen herstellen' : data.title.startsWith('LF 2 ') ? 'Kieferbewegungen mittelwertig simulieren' : data.title.startsWith('LF 1 ') ? 'Lernfeld 1' : 'Lernfeld 8',45,230,16,true,navy);
y=d.block((data.title.startsWith('LF 5 ') ? 'Anatomische Einzelkronen gestalten' : data.title.startsWith('LF 4 ') ? 'Temporäre partielle Prothesen herstellen' : data.title.startsWith('LF 3 ') ? 'Adjustierte Schienen herstellen' : data.title.startsWith('LF 2 ') ? 'Kieferbewegungen mittelwertig simulieren' : data.title.startsWith('LF 1 ') ? 'Arbeitsunterlagen erstellen' : 'Monolithische Kronen, Teilkronen und Füllungen herstellen'),45,252,15,true,navy);
y=d.block(data.title.replace(/^LF\s*\d+\s*–\s*/,''),45,y+2,12,true,black);
d.line(45,y,505);y+=22;
}d.text('Seite '+n,45,810,10);return y;}
function parts(q){if((data.cases||data.analysisCases)&&/^LF [45] /.test(data.title)){const c=(data.cases||data.analysisCases)[q.case];return [[c.title,12,true,navy],...(q.part===1?[[c.situation,10,false,navy]]:[]),[q.question,13,true,navy],['Richtige Antwort: '+q.options[q.correct],12,true,green],['Fachliche Erklärung: '+q.explanation,11,false,navy],['Merksatz: '+q.merksatz,11,true,navy]];}if(data.topics)return [[q.title,12,true,navy],[q.situation,11,false,navy],[(q.details||[]).map(([k,v])=>k+": "+v).join("\n"),10,false,navy],[q.question,13,true,navy],[q.rounding,10,false,navy],["Lösung: "+q.options[q.correct],12,true,green],["Vollständiger Rechenweg:\n"+q.rechenweg,11,false,navy],["Fachliche Erklärung: "+q.explanation,11,false,navy],["Merksatz: "+q.merksatz,11,true,navy]];return [[q.question,13,true,navy],['Richtige Antwort: '+q.options[q.correct],12,true,green],['Fachliche Erklärung: '+q.explanation,11,false,navy],['Merksatz: '+q.merksatz,11,true,navy]];}
function layout(q,scale){return parts(q).map(([s,z,b,c])=>{z=Math.round(z*scale*10)/10;return {rows:d.wrap(s,z,b,505),z,b,c};});}
function height(p){return 19+p.reduce((a,r)=>a+r.rows.length*(r.z+3)+5,0);}
// Common notes area, based on the longest page including the first-page header.
let firstY=252+d.wrap((data.title.startsWith('LF 5 ') ? 'Anatomische Einzelkronen gestalten' : data.title.startsWith('LF 4 ') ? 'Temporäre partielle Prothesen herstellen' : data.title.startsWith('LF 3 ') ? 'Adjustierte Schienen herstellen' : data.title.startsWith('LF 2 ') ? 'Kieferbewegungen mittelwertig simulieren' : data.title.startsWith('LF 1 ') ? 'Arbeitsunterlagen erstellen' : 'Monolithische Kronen, Teilkronen und Füllungen herstellen'),15,true,495).length*20;
firstY+=2+d.wrap(data.title.replace(/^LF\s*\d+\s*–\s*/,''),12,true,495).length*17+22;
let scale=1, layouts, notesY;
function plan(){layouts=data.questions.map(q=>layout(q,scale));notesY=Math.max(...layouts.map((p,i)=>(i===0?firstY:55)+height(p)))+12;}
plan();
while(notesY>665&&scale>.8){scale=Math.max(.8,scale-.05);plan();}
if(notesY>725)throw new Error('Aufgabe zu lang für eine PDF-Seite mit Notizen');
const lineCount=Math.floor((785-notesY-28)/20)+1;
for(let i=0;i<data.questions.length;i++){
let y=header();
d.text(data.analysisCases?'TEILAUFGABE '+String(i+1).padStart(2,'0')+' / 15':data.topics?'RECHENAUFGABE '+String(i+1).padStart(2,'0')+' / '+data.questions.length:data.cases?'KUNDENAUFTRAG '+String(data.questions[i].case+1).padStart(2,'0')+' - TEILAUFGABE '+data.questions[i].part+' / 3':'FRAGE '+String(i+1).padStart(2,'0')+' / '+data.questions.length,45,y,10,true,gold);y+=19;
for(const r of layouts[i]){for(const t of r.rows){d.text(t,45,y,r.z,r.b,r.c);y+=r.z+3;}y+=5;}
d.text('Eigene Notizen',45,notesY+10,10,true,navy);
for(let j=0;j<lineCount;j++)d.line(45,notesY+28+j*20,505);
}return d.bytes();}
const competencies={"Grundlage": "Grundlegende Kenntnisse über monolithische Kronen, Teilkronen und Füllungen sowie deren Werkstoffe und Herstellungsverfahren. Verständnis der digitalen Fertigungsprozesse und der grundlegenden Anforderungen an Passung, Randabschluss, Funktion und Ästhetik.", "Aufbau": "Erweiterte Kenntnisse der indikationsgerechten Werkstoffauswahl, der CAD/CAM-gestützten Konstruktion und der werkstoffspezifischen Fertigungsverfahren. Beurteilung von Materialstärken, Kontaktverhältnissen, Oberflächenqualität und fertigungsbedingten Abweichungen.", "Vertiefung": "Vertiefte Kenntnisse komplexer werkstoffkundlicher, biomechanischer und fertigungstechnischer Zusammenhänge. Differenzierte Beurteilung von Restaurationsqualität, funktionellen Belastungen, Befestigungsverfahren und werkstoffbedingten Fehlerursachen.", "Meisterhaft": "Anspruchsvolle Kenntnisse zur vernetzten Beurteilung werkstoffkundlicher, funktioneller, ästhetischer und fertigungstechnischer Zusammenhänge. Systematische Analyse komplexer Fehlerursachen sowie qualitäts- und patientensicherheitsorientierte Bewertung zahntechnischer Versorgungsentscheidungen."};
function certificate(data,result,name){const d=make();d.rect(27,27,541,788);d.rect(34,34,527,774);brandedHeader(d,true);
let displayName=name.trim()||'Anonyme Teilnahme';let nameSize=23;while(nameSize>12&&d.wrap(displayName,nameSize,true,445).length>2)nameSize--;let nameRows=d.wrap(displayName,nameSize,true,445);if(nameRows.length>2){nameRows=nameRows.slice(0,2);nameRows[1]=nameRows[1].slice(0,-3)+'...';}
let y=270;for(const row of nameRows){d.text(row,75,y,nameSize,true);y+=nameSize+5;}y+=12;
y=d.block(data.analysisCases?'Nachweis über die Teilnahme an der digitalen Fehleranalyse':data.topics?'Nachweis über die Teilnahme am digitalen Fachrechnen':data.cases?'Nachweis über die Teilnahme am digitalen Praxistraining':'Nachweis über die Teilnahme am digitalen Wissenstraining',75,y,14,false,navy,445)+8;y=d.block(data.title,75,y,17,true,navy,445)+10;y=d.block((data.title.startsWith('LF 5 ') ? 'Anatomische Einzelkronen gestalten' : data.title.startsWith('LF 4 ') ? 'Temporäre partielle Prothesen herstellen' : data.title.startsWith('LF 3 ') ? 'Adjustierte Schienen herstellen' : data.title.startsWith('LF 2 ') ? 'Kieferbewegungen mittelwertig simulieren' : data.title.startsWith('LF 1 ') ? 'Arbeitsunterlagen erstellen' : 'Monolithische Kronen, Teilkronen und Füllungen herstellen'),75,y,12,false,navy,445)+12;
for(const [label,value] of [['Punkte',result.points+' / '+data.questions.length],['Ergebnis',result.percent+' %'],['Note',result.grade],['Trainingsdauer',result.duration],['Datum',result.date]]){d.text(label,75,y,14,true);d.text(value,290,y,14);y+=25;}d.line(75,y,445);
const competence=data.title.startsWith('LF 5 ')?(data.topics?'Kenntnisse zu Materialstärken, linearen Maßänderungen, Hilfswerkstoffbedarf, Einheitenumrechnung sowie Material- und Arbeitskosten.':data.analysisCases?'Kenntnisse zur Analyse von Rand-, Passungs-, Kontakt-, Kontur- und Datenfehlern sowie zur werkstoffgerechten Korrektur und Qualitätssicherung.':'Kenntnisse zu Zahnanatomie, Präparationsgrenzen, analoger und digitaler Kronengestaltung, Kontaktbeziehungen, Werkstoffanforderungen und Qualitätsprüfung.'):data.title.startsWith('LF 4 ')?(data.topics?'Kenntnisse zu Mischungsverhältnissen, statischen Berechnungen, Drahtbedarf, Maßänderungen sowie Material- und Arbeitskosten temporärer Teilprothesen.':data.analysisCases?'Kenntnisse zur Analyse und Korrektur von Passungs-, Bruch-, Verbund-, Verarbeitungs- und Funktionsfehlern bei temporären Teilprothesen.':'Kenntnisse zur Planung und Herstellung temporärer partieller Prothesen, Lückengebissklassifikation, Lagerung, Halteelementen, Werkstoffen, Statik und Qualitätssicherung.'):data.title.startsWith('LF 3 ')?'Kenntnisse zur Herstellung adjustierter Schienen, Kieferrelation, individueller Artikulation, Werkstoffverarbeitung, funktioneller Kontaktgestaltung und Qualitätssicherung.':data.title.startsWith('LF 2 ')?'Kenntnisse zur Kiefergelenkanatomie, mittelwertigen Artikulation, Modellmontage, Bewegungssimulation und funktionellen Qualitätssicherung.':data.title.startsWith('LF 1 ')?'Kenntnisse zur Herstellung und Kontrolle analoger und digitaler Arbeitsunterlagen, Werkstoffkunde, Hygiene, Arbeitsschutz und Qualitätssicherung.':data.analysisCases?'Kenntnisse zur systematischen Erkennung zahntechnischer Qualitätsmängel, Analyse ihrer Ursachen und Auswahl werkstoffgerechter Korrekturmaßnahmen bei Passung, Rissbildung, Randqualität, Kontaktverhältnissen, Oberfläche und Ästhetik.':data.topics?'Kenntnisse zur Berechnung von Materialbedarf und Materialkosten, Sinterschrumpfung und Vergrößerungsfaktoren, Schichtstärken, Mischungsverhältnissen sowie Arbeitszeit und anteiligen Arbeitskosten.':data.cases?'Kenntnisse zur fachlich begründeten Bearbeitung zahntechnischer Kundenaufträge, zur Werkstoffauswahl, Arbeitsplanung, Fehlerursachenanalyse und Qualitätssicherung.':competencies[data.title.split(' – ').pop()];if(competence){y+=24;d.text('Trainierte Fachkompetenzen',75,y,14,true,gold);y=d.block(competence,75,y+23,12,false,navy,445)+8;d.line(75,y,445);}
d.block('Digitaler Trainingsnachweis – kein amtliches Prüfungszeugnis.',75,y+24,11,false,navy,445);return d.bytes();}
function download(bytes,name){const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
return {solutions,certificate,download};})();
