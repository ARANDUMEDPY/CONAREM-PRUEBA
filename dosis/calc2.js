/* Dosis · calculadoras y escalas (v39). Motor genérico: DZ.C2 (definiciones), DZ.c2html (formulario), DZ.c2res (resultado). */
(function(){
const fmt=DZ.fmt;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n=v=>{if(v===undefined||v===null||v==='')return null;const x=parseFloat(String(v).replace(/\./g,m=>m).replace(',','.'));return isFinite(x)?x:null};
const f1=x=>fmt(x,1),f2=x=>fmt(x,2);
const sel=(k,l,o,def)=>({k,l,type:'sel',o,def});
const chk=(k,l,p)=>({k,l,type:'chk',p});
const num=(k,l,u,def)=>({k,l,type:'num',u,def});
const R=(b,x,lv)=>({b,x:x||[],lv:lv||''});
const sumChk=(f,v)=>f.reduce((a,x)=>a+(x.type==='chk'&&v[x.k]?x.p:0),0);
const sumSel=(f,v)=>f.reduce((a,x)=>a+(x.type==='sel'?Number(v[x.k]!=null?v[x.k]:x.def||0):0),0);
const pts=x=>x+(x===1?' punto':' puntos');
const r03=[['0','0 · Nunca'],['1','1 · Varios días'],['2','2 · Más de la mitad de los días'],['3','3 · Casi todos los días']];
const r07=Array.from({length:8},(_,i)=>[String(i),String(i)]);

/* Preparaciones habituales para goteo: [nombre, cantidad, unidad de cantidad (mg|ug|UI), volumen mL, unidad de dosis, dosis habitual] */
const GOT={
nora:['Noradrenalina 8 mg (2 amp) en 250 mL',8,'mg',250,'ug/kg/min','0,05–1 µg/kg/min'],
adre:['Adrenalina 4 mg en 250 mL',4,'mg',250,'ug/min','2–10 µg/min'],
dopa:['Dopamina 400 mg en 250 mL',400,'mg',250,'ug/kg/min','5–20 µg/kg/min'],
dobu:['Dobutamina 250 mg en 250 mL',250,'mg',250,'ug/kg/min','2,5–20 µg/kg/min'],
vaso:['Vasopresina 20 UI en 100 mL',20,'UI',100,'UI/min','0,03 UI/min (fija)'],
ntg:['Nitroglicerina 50 mg en 250 mL',50,'mg',250,'ug/min','10–200 µg/min'],
ntg25:['Nitroglicerina 25 mg en 250 mL',25,'mg',250,'ug/min','5–200 µg/min'],
npr:['Nitroprusiato 50 mg en 250 mL',50,'mg',250,'ug/kg/min','0,3–10 µg/kg/min'],
labe:['Labetalol 200 mg en 200 mL',200,'mg',200,'mg/min','0,5–2 mg/min'],
esmo:['Esmolol 2.500 mg en 250 mL',2500,'mg',250,'ug/kg/min','50–300 µg/kg/min'],
dilt:['Diltiazem 125 mg en 125 mL',125,'mg',125,'mg/h','5–15 mg/h'],
amio:['Amiodarona 900 mg en 500 mL D5 %',900,'mg',500,'mg/min','1 mg/min × 6 h, luego 0,5 mg/min'],
hep:['Heparina 25.000 UI en 250 mL',25000,'UI',250,'UI/kg/h','18 UI/kg/h (según TTPa)'],
ins:['Insulina regular 100 UI en 100 mL',100,'UI',100,'UI/kg/h','0,1 UI/kg/h (cetoacidosis)'],
furo:['Furosemida 100 mg en 100 mL',100,'mg',100,'mg/h','10–40 mg/h'],
octr:['Octreotida 500 µg en 250 mL',500,'ug',250,'ug/h','50 µg/h'],
mida:['Midazolam 50 mg en 50 mL',50,'mg',50,'mg/kg/h','0,02–0,1 mg/kg/h'],
fent:['Fentanilo 500 µg en 50 mL',500,'ug',50,'ug/kg/h','0,5–2 µg/kg/h'],
prop:['Propofol 1 % (10 mg/mL) sin diluir',500,'mg',50,'mg/kg/h','1–4 mg/kg/h'],
dexm:['Dexmedetomidina 200 µg en 50 mL',200,'ug',50,'ug/kg/h','0,2–1,4 µg/kg/h'],
ket:['Ketamina 500 mg en 50 mL',500,'mg',50,'mg/kg/h','0,1–0,5 mg/kg/h (analgesia)'],
otro:['Otra preparación (cargar abajo)',null,'mg',null,'mg/h','']
};
const UNITS=[['ug/kg/min','µg/kg/min'],['ug/min','µg/min'],['ug/kg/h','µg/kg/h'],['ug/h','µg/h'],['mg/kg/h','mg/kg/h'],['mg/h','mg/h'],['mg/min','mg/min'],['UI/kg/h','UI/kg/h'],['UI/h','UI/h'],['UI/min','UI/min']];
const ULAB=Object.fromEntries(UNITS);
/* pasa la dosis a cantidad por hora en la unidad base (µg o UI) */
const perHour=(d,u,w)=>{const kg=/\/kg\//.test(u)?w:1;const perMin=/\/min$/.test(u)?60:1;const mass=u.startsWith('mg')?1000:1;return d*kg*perMin*mass};
const amtBase=(a,au)=>au==='mg'?a*1000:a;

const C2={
goteo:{t:'Goteos: dosis a mL/h',s:'Usa el peso del paciente. Bomba en mL/h; macrogotero 20 gotas/mL.',cat:'Guardia y UTI',
 f:[sel('prep','Preparación',Object.entries(GOT).map(([k,g])=>[k,g[0]]),'nora'),num('dose','Dosis','según la unidad'),sel('u','Unidad de la dosis',UNITS,''),num('amt','Cantidad del fármaco en la bolsa','mg, µg o UI'),sel('au','Unidad de esa cantidad',[['mg','mg'],['ug','µg'],['UI','UI']],''),num('vol','Volumen total','mL'),num('mlh','O cargar los mL/h para ver la dosis','mL/h')],
 r:(v,c)=>{const g=GOT[v.prep||'nora'];const u=v.u||g[4],au=v.au||g[2],amt=n(v.amt)!=null?n(v.amt):g[1],vol=n(v.vol)!=null?n(v.vol):g[3];
  if(!amt||!vol)return R('Cargar la cantidad y el volumen de la preparación.',[],'');
  const conc=amtBase(amt,au)/vol;const cu=au==='UI'?'UI':'µg';const concTxt=au==='UI'?fmt(conc,conc<10?2:0)+' UI/mL':(conc>=1000?fmt(conc/1000,2)+' mg/mL':fmt(conc,1)+' µg/mL');
  if(/UI/.test(u)!==(au==='UI'))return R('La unidad de la dosis no coincide con la de la preparación (UI frente a mg o µg).',[],'risk');
  const x=['Concentración: '+concTxt+'. Dosis habitual: '+(g[5]||'—')+'.'];
  const d=n(v.dose),m=n(v.mlh);
  if(d!=null){const mlh=perHour(d,u,c.w)/conc;x.push(f1(mlh/3)+' macrogotas/min · '+f1(mlh)+' microgotas/min.');
   if(m!=null){const dd=m*conc/perHour(1,u,c.w);x.push(f1(m)+' mL/h equivalen a '+fmt(dd,dd<1?3:2)+' '+ULAB[u]+'.')}
   return R(f1(mlh)+' mL/h',x,mlh>500?'risk':'ok')}
  if(m!=null){const dd=m*conc/perHour(1,u,c.w);return R(fmt(dd,dd<1?3:2)+' '+ULAB[u],x.concat([f1(m)+' mL/h con '+fmt(c.w)+' kg.']),'ok')}
  return R('Cargar la dosis (o los mL/h).',x,'')},
 note:'Para "Otra preparación", completar cantidad, unidad y volumen. Controlar siempre con la indicación escrita y doble chequeo de enfermería.'},

gaso:{t:'Gasometría y anión gap',s:'Trastorno primario, compensación, anión gap corregido, delta/delta y gap osmolar.',cat:'Laboratorio',
 f:[num('ph','pH',''),num('pco2','PCO₂','mmHg'),num('hco3','HCO₃','mEq/L'),num('na','Na','mEq/L'),num('cl','Cl','mEq/L'),num('alb','Albúmina','g/dL'),num('osm','Osmolalidad medida (opcional)','mOsm/kg'),num('glu','Glucemia (opcional)','mg/dL'),num('urea','Urea (opcional)','mg/dL')],
 r:v=>{const ph=n(v.ph),pc=n(v.pco2),h=n(v.hco3);if(ph==null||pc==null||h==null)return R('Cargar pH, PCO₂ y HCO₃.');
  const x=[];let prim,lv='warn';
  if(ph<7.35){prim=h<22?'Acidosis metabólica':'Acidosis respiratoria'}else if(ph>7.45){prim=h>26?'Alcalosis metabólica':'Alcalosis respiratoria'}else{prim=(pc<35||pc>45||h<22||h>26)?'pH normal con valores alterados: trastorno mixto':'Sin trastorno ácido-base';lv=prim.startsWith('Sin')?'ok':'warn'}
  if(prim==='Acidosis metabólica'){const e=1.5*h+8;x.push('PCO₂ esperada (Winter): '+f1(e-2)+'–'+f1(e+2)+' mmHg. '+(pc>e+2?'PCO₂ más alta: acidosis respiratoria asociada.':pc<e-2?'PCO₂ más baja: alcalosis respiratoria asociada.':'Compensación adecuada.'))}
  if(prim==='Alcalosis metabólica'){const e=40+0.7*(h-24);x.push('PCO₂ esperada: ≈ '+f1(e)+' mmHg (± 5). '+(pc>e+5?'Más alta: acidosis respiratoria asociada.':pc<e-5?'Más baja: alcalosis respiratoria asociada.':'Compensación adecuada.'))}
  if(prim==='Acidosis respiratoria'){const a=24+(pc-40)/10,cr=24+3.5*(pc-40)/10;x.push('HCO₃ esperado: aguda ≈ '+f1(a)+', crónica ≈ '+f1(cr)+' mEq/L. '+(h<a-2?'HCO₃ más bajo: acidosis metabólica asociada.':h>cr+2?'HCO₃ más alto: alcalosis metabólica asociada.':''))}
  if(prim==='Alcalosis respiratoria'){const a=24-2*(40-pc)/10,cr=24-5*(40-pc)/10;x.push('HCO₃ esperado: aguda ≈ '+f1(a)+', crónica ≈ '+f1(cr)+' mEq/L. '+(h<cr-2?'HCO₃ más bajo: acidosis metabólica asociada.':h>a+2?'HCO₃ más alto: alcalosis metabólica asociada.':''))}
  const na=n(v.na),cl=n(v.cl),al=n(v.alb);
  if(na!=null&&cl!=null){const ag=na-(cl+h);const agc=al!=null?ag+2.5*(4-al):ag;x.push('Anión gap '+f1(ag)+(al!=null?' · corregido por albúmina '+f1(agc):'')+' (normal 12 ± 2).');
   if(agc>14&&h<24){const dd=(agc-12)/(24-h);x.push('Delta/delta '+f2(dd)+': '+(dd<1?'acidosis con AG normal asociada.':dd>2?'alcalosis metabólica asociada.':'acidosis con AG alto pura.'))}
   const os=n(v.osm),gl=n(v.glu),ur=n(v.urea);if(os!=null&&gl!=null&&ur!=null){const calc=2*na+gl/18+ur/6;const gap=os-calc;x.push('Osmolalidad calculada '+f1(calc)+' · gap osmolar '+f1(gap)+(gap>10?': pensar en metanol o etilenglicol.':' (normal < 10).'))}}
  return R(prim,x,lv)}},

heart:{t:'Score HEART',s:'Dolor torácico: riesgo de evento cardíaco a 6 semanas.',cat:'Cardiología',
 f:[sel('h','Historia',[['0','0 · Poco sospechosa'],['1','1 · Moderadamente sospechosa'],['2','2 · Muy sospechosa']],'0'),sel('e','ECG',[['0','0 · Normal'],['1','1 · Repolarización inespecífica, BRI, HVI, marcapasos'],['2','2 · Infradesnivel ST significativo']],'0'),sel('a','Edad',[['0','0 · < 45 años'],['1','1 · 45–64'],['2','2 · ≥ 65']],'0'),sel('r','Factores de riesgo',[['0','0 · Ninguno'],['1','1 · 1–2'],['2','2 · ≥ 3 o aterosclerosis conocida']],'0'),sel('t','Troponina',[['0','0 · ≤ límite normal'],['1','1 · 1–3 veces'],['2','2 · > 3 veces']],'0')],
 r:(v,c,f)=>{const s=sumSel(f,v);return R(pts(s),[s<=3?'Bajo riesgo (eventos ≈ 1,7 %): alta con troponinas seriadas negativas.':s<=6?'Riesgo intermedio (≈ 17 %): observación, troponinas seriadas y prueba funcional o angiotomografía.':'Alto riesgo (≈ 50 %): internar y tratar como SCA sin ST.'],s<=3?'ok':s<=6?'warn':'risk')}},

wellstep:{t:'Wells para TEP',s:'Probabilidad clínica de tromboembolismo pulmonar.',cat:'Cardiología',
 f:[chk('tvp','Signos clínicos de TVP',3),chk('alt','El TEP es el diagnóstico más probable',3),chk('fc','FC > 100',1.5),chk('inm','Inmovilización ≥ 3 días o cirugía en las últimas 4 semanas',1.5),chk('prev','TEP o TVP previa',1.5),chk('hem','Hemoptisis',1),chk('ca','Cáncer activo',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(fmt(s,1)+' puntos',[s<=4?'TEP improbable: pedir dímero D (si es negativo, descarta).':'TEP probable: angiotomografía (o eco Doppler y centellograma si no se puede).'],s<=4?'ok':'risk')}},

wellstvp:{t:'Wells para TVP',s:'Probabilidad clínica de trombosis venosa profunda.',cat:'Cardiología',
 f:[chk('ca','Cáncer activo',1),chk('par','Parálisis, paresia o yeso en el miembro',1),chk('enc','Encamado > 3 días o cirugía en las últimas 12 semanas',1),chk('dol','Dolor en el trayecto venoso profundo',1),chk('ent','Pierna entera hinchada',1),chk('pan','Pantorrilla > 3 cm más que la otra',1),chk('fov','Edema con fóvea solo en esa pierna',1),chk('col','Venas superficiales colaterales',1),chk('prev','TVP previa',1),chk('alt','Otro diagnóstico igual o más probable',-2)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(pts(s),[s>=2?'TVP probable: eco Doppler.':'TVP improbable: dímero D; si es positivo, eco Doppler.'],s>=2?'risk':'ok')}},

child:{t:'Child-Pugh',s:'Gravedad de la cirrosis.',cat:'Hepatología',
 f:[sel('bi','Bilirrubina',[['1','< 2 mg/dL'],['2','2–3 mg/dL'],['3','> 3 mg/dL']],'1'),sel('al','Albúmina',[['1','> 3,5 g/dL'],['2','2,8–3,5 g/dL'],['3','< 2,8 g/dL']],'1'),sel('inr','INR',[['1','< 1,7'],['2','1,7–2,3'],['3','> 2,3']],'1'),sel('as','Ascitis',[['1','No'],['2','Leve o controlada'],['3','Moderada a tensa']],'1'),sel('eh','Encefalopatía',[['1','No'],['2','Grado I–II'],['3','Grado III–IV']],'1')],
 r:(v,c,f)=>{const s=sumSel(f,v);const cl=s<=6?'A':s<=9?'B':'C';return R('Child '+cl+' · '+pts(s),[cl==='A'?'Compensada. Sobrevida a 1 año ≈ 100 %.':cl==='B'?'Compromiso funcional significativo. Sobrevida a 1 año ≈ 80 %. Evaluar trasplante.':'Descompensada. Sobrevida a 1 año ≈ 45 %. Derivar para trasplante.'],cl==='A'?'ok':cl==='B'?'warn':'risk')}},

meld:{t:'MELD-Na',s:'Pronóstico a 90 días en cirrosis y prioridad para trasplante.',cat:'Hepatología',
 f:[num('bi','Bilirrubina','mg/dL'),num('inr','INR',''),num('cr','Creatinina','mg/dL','cr'),num('na','Sodio','mEq/L'),chk('dial','Diálisis ≥ 2 veces en la última semana',0)],
 r:v=>{let bi=n(v.bi),inr=n(v.inr),cr=n(v.cr),na=n(v.na);if(bi==null||inr==null||cr==null)return R('Cargar bilirrubina, INR y creatinina.');
  bi=Math.max(bi,1);inr=Math.max(inr,1);cr=v.dial?4:Math.min(Math.max(cr,1),4);
  let m=Math.round(10*(0.957*Math.log(cr)+0.378*Math.log(bi)+1.12*Math.log(inr)+0.643));
  if(na!=null&&m>11){const s=Math.min(Math.max(na,125),137);m=Math.round(m+1.32*(137-s)-0.033*m*(137-s))}
  return R('MELD-Na '+m,[m<10?'Mortalidad a 90 días ≈ 2 %.':m<20?'Mortalidad a 90 días ≈ 6 %.':m<30?'Mortalidad a 90 días ≈ 20 %.':m<40?'Mortalidad a 90 días ≈ 50 %.':'Mortalidad a 90 días > 70 %.','≥ 15: derivar para evaluar trasplante.'],m<15?'ok':m<25?'warn':'risk')}},

gbs:{t:'Glasgow-Blatchford',s:'Hemorragia digestiva alta: necesidad de intervención.',cat:'Gastroenterología',
 f:[num('urea','Urea','mg/dL'),num('hb','Hemoglobina','g/dL'),sel('sex','Sexo',[['m','Hombre'],['f','Mujer']],'sex'),num('pas','PA sistólica','mmHg'),chk('fc','FC ≥ 100',1),chk('mel','Melena',1),chk('sin','Síncope',2),chk('hep','Hepatopatía',2),chk('ic','Insuficiencia cardíaca',2)],
 r:(v,c,f)=>{const u=n(v.urea),hb=n(v.hb),pas=n(v.pas);if(u==null||hb==null||pas==null)return R('Cargar urea, hemoglobina y PAS.');
  const um=u/6.006;let s=um>=25?6:um>=10?4:um>=8?3:um>=6.5?2:0;const fem=(v.sex||c.sex)==='f';
  s+=fem?(hb<10?6:hb<12?1:0):(hb<10?6:hb<12?3:hb<13?1:0);s+=pas<90?3:pas<100?2:pas<110?1:0;s+=sumChk(f,v);
  return R(pts(s),[s<=1?'Muy bajo riesgo: puede manejarse en forma ambulatoria con endoscopía diferida (ESGE).':'Necesita internación y endoscopía dentro de las 24 h.'+(s>=12?' Riesgo muy alto.':'')],s<=1?'ok':s<12?'warn':'risk')}},

qsofa:{t:'qSOFA',s:'Riesgo de mala evolución en la infección. No sirve para descartar sepsis.',cat:'Guardia y UTI',
 f:[chk('fr','FR ≥ 22',1),chk('pas','PAS ≤ 100',1),chk('men','Alteración del estado mental',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(pts(s),[s>=2?'Alto riesgo: buscar disfunción de órganos (lactato, SOFA) y tratar como sepsis.':'No descarta sepsis: usar NEWS2 y la clínica.'],s>=2?'risk':'ok')}},

news2:{t:'NEWS2',s:'Detección de deterioro clínico en el adulto.',cat:'Guardia y UTI',
 f:[sel('fr','FR',[['3','≤ 8'],['1','9–11'],['0','12–20'],['2','21–24'],['3b','≥ 25']],'0'),sel('sat','SatO₂ (escala 1)',[['3','≤ 91 %'],['2','92–93 %'],['1','94–95 %'],['0','≥ 96 %']],'0'),sel('o2','Oxígeno suplementario',[['0','No'],['2','Sí']],'0'),sel('pas','PAS',[['3','≤ 90'],['2','91–100'],['1','101–110'],['0','111–219'],['3b','≥ 220']],'0'),sel('fc','FC',[['3','≤ 40'],['1','41–50'],['0','51–90'],['1b','91–110'],['2','111–130'],['3b','≥ 131']],'0'),sel('con','Conciencia',[['0','Alerta'],['3','Confusión nueva, responde a la voz, al dolor o no responde']],'0'),sel('t','Temperatura',[['3','≤ 35,0'],['1','35,1–36,0'],['0','36,1–38,0'],['1b','38,1–39,0'],['2','≥ 39,1']],'0')],
 r:(v,c,f)=>{const vals=f.map(x=>parseInt(v[x.k]!=null?v[x.k]:x.def,10)||0);const s=vals.reduce((a,b)=>a+b,0);const tres=vals.some(x=>x===3);
  return R(pts(s),[s>=7?'Alto: respuesta de emergencia, evaluación inmediata y considerar UTI.':s>=5?'Medio: evaluación urgente por el médico; controles c/1 h.':tres?'Bajo-medio (un parámetro en 3): evaluación médica pronta.':'Bajo: controles c/4–6 h (c/12 h si es 0).'],s>=7?'risk':(s>=5||tres)?'warn':'ok')}},

phq9:{t:'PHQ-9',s:'Gravedad de la depresión (últimas 2 semanas).',cat:'Psiquiatría',
 f:[sel('a','Poco interés o placer',r03,'0'),sel('b','Desánimo, depresión o desesperanza',r03,'0'),sel('c','Problemas para dormir o dormir de más',r03,'0'),sel('d','Cansancio o poca energía',r03,'0'),sel('e','Poco apetito o comer de más',r03,'0'),sel('g','Sentirse mal consigo mismo o un fracaso',r03,'0'),sel('h','Dificultad para concentrarse',r03,'0'),sel('i','Lentitud o inquietud notoria',r03,'0'),sel('j','Pensamientos de que estaría mejor muerto o de hacerse daño',r03,'0')],
 r:(v,c,f)=>{const s=sumSel(f,v);const x=[s<5?'Mínima.':s<10?'Leve.':s<15?'Moderada.':s<20?'Moderadamente grave.':'Grave.'];if(Number(v.j||0)>0)x.push('Ítem 9 positivo: evaluar el riesgo de suicidio hoy, aunque el puntaje sea bajo.');return R(pts(s),x,Number(v.j||0)>0||s>=20?'risk':s>=10?'warn':'ok')}},

fib4:{t:'FIB-4',s:'Fibrosis hepática (hígado graso, hepatitis B y C).',cat:'Hepatología',
 f:[num('age','Edad','años','age'),num('ast','AST','UI/L'),num('alt','ALT','UI/L'),num('plt','Plaquetas','× 10³/µL')],
 r:v=>{const a=n(v.age),s=n(v.ast),l=n(v.alt),p=n(v.plt);if([a,s,l,p].some(x=>x==null)||!l||!p)return R('Cargar edad, AST, ALT y plaquetas.');const f=a*s/(p*Math.sqrt(l));const lo=a>65?2:1.3;
  return R('FIB-4 '+f2(f),[f<lo?'Bajo riesgo de fibrosis avanzada'+(a>65?' (corte 2,0 en > 65 años).':'.'):f>2.67?'Alto riesgo de fibrosis avanzada'+(f>3.25?'; en hepatitis C, sugiere cirrosis.':'.'):'Indeterminado: elastografía.'],f<lo?'ok':f>2.67?'risk':'warn')}},

apri:{t:'APRI',s:'Fibrosis por AST y plaquetas (criterio de OMS para hepatitis B).',cat:'Hepatología',
 f:[num('ast','AST','UI/L'),num('uln','Límite normal de AST','UI/L'),num('plt','Plaquetas','× 10³/µL')],
 r:v=>{const s=n(v.ast),u=n(v.uln)||40,p=n(v.plt);if(s==null||!p)return R('Cargar AST y plaquetas (límite normal por defecto: 40).');const a=(s/u)*100/p;
  return R('APRI '+f2(a),[a>2?'> 2: probable cirrosis.':a>0.5?'> 0,5: fibrosis significativa (en hepatitis B, criterio de tratamiento OMS 2024).':'≤ 0,5: fibrosis significativa poco probable.'],a>2?'risk':a>0.5?'warn':'ok')}},

hasbled:{t:'HAS-BLED',s:'Riesgo de sangrado con anticoagulación. No contraindica: marca qué corregir.',cat:'Cardiología',
 f:[chk('h','HTA no controlada (PAS > 160)',1),chk('r','Función renal alterada (diálisis, trasplante, Cr > 2,26)',1),chk('l','Hepatopatía (cirrosis o bilirrubina > 2 veces y transaminasas > 3 veces)',1),chk('s','ACV previo',1),chk('b','Sangrado mayor previo o predisposición',1),chk('i','INR lábil',1),chk('e','Edad > 65',1),chk('d','Antiagregantes o AINE',1),chk('a','Alcohol (≥ 8 tragos por semana)',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(pts(s),[s>=3?'Alto riesgo de sangrado: corregir lo modificable (PA, AINE, alcohol) y controlar más seguido. No es motivo para no anticoagular.':'Riesgo de sangrado bajo a moderado.'],s>=3?'warn':'ok')}},

ckdepi:{t:'Filtrado glomerular CKD-EPI 2021',s:'Para estadificar la ERC (sin raza). Para dosis, usar el clearance.',cat:'Nefrología',
 f:[num('cr','Creatinina','mg/dL','cr'),num('age','Edad','años','age'),sel('sex','Sexo',[['m','Hombre'],['f','Mujer']],'sex')],
 r:(v,c)=>{const cr=n(v.cr),a=n(v.age);if(!cr||a==null)return R('Cargar creatinina y edad.');const fem=(v.sex||c.sex)==='f';const k=fem?0.7:0.9,al=fem?-0.241:-0.302;
  let g=142*Math.pow(Math.min(cr/k,1),al)*Math.pow(Math.max(cr/k,1),-1.2)*Math.pow(0.9938,a)*(fem?1.012:1);g=Math.round(g);
  const st=g>=90?'G1':g>=60?'G2':g>=45?'G3a':g>=30?'G3b':g>=15?'G4':'G5';return R(g+' mL/min/1,73 m² · '+st,['Confirmar con 2 valores separados ≥ 3 meses y sumar albuminuria (A1–A3) para el estadio KDIGO.'],g>=60?'ok':g>=30?'warn':'risk')}},

calcio:{t:'Calcio corregido por albúmina',s:'Si hay hipoalbuminemia. Mejor el calcio iónico si está disponible.',cat:'Laboratorio',
 f:[num('ca','Calcio total','mg/dL'),num('alb','Albúmina','g/dL')],
 r:v=>{const ca=n(v.ca),al=n(v.alb);if(ca==null||al==null)return R('Cargar calcio y albúmina.');const cc=ca+0.8*(4-al);return R(f1(cc)+' mg/dL',[cc<8.5?'Hipocalcemia.':cc>10.5?'Hipercalcemia'+(cc>=14?' grave.':'.'):'Normal (8,5–10,5).'],cc>=14||cc<7.5?'risk':(cc<8.5||cc>10.5)?'warn':'ok')}},

cortic:{t:'Equivalencia de corticoides',s:'Potencia antiinflamatoria equivalente.',cat:'Farmacología',
 f:[sel('dr','Corticoide actual',[['hc','Hidrocortisona'],['pred','Prednisona'],['mp','Metilprednisolona'],['dexa','Dexametasona']],'pred'),num('d','Dosis diaria','mg')],
 r:v=>{const E={hc:['Hidrocortisona',20],pred:['Prednisona',5],mp:['Metilprednisolona',4],dexa:['Dexametasona',0.75]};const d=n(v.d);if(d==null)return R('Cargar la dosis diaria.');const k=v.dr||'pred';const u=d/E[k][1];
  return R(fmt(d)+' mg de '+E[k][0].toLowerCase()+' equivalen a:',Object.entries(E).filter(([x])=>x!==k).map(([,e])=>e[0]+': '+fmt(u*e[1],e[1]<1?2:1)+' mg/día').concat(['La hidrocortisona tiene efecto mineralocorticoide; la dexametasona no. Más de 3 semanas con > 20 mg/día de prednisona: bajar de a poco (eje suprarrenal).']),'ok')}},

opio:{t:'Conversión de opioides',s:'En equivalentes de morfina oral (MME). Al rotar, reducir 25–50 % por tolerancia cruzada incompleta.',cat:'Farmacología',
 f:[sel('de','Opioide actual',[['mvo','Morfina VO (mg)'],['miv','Morfina IV o SC (mg)'],['tra','Tramadol VO (mg)'],['cod','Codeína VO (mg)'],['oxi','Oxicodona VO (mg)'],['fiv','Fentanilo IV (µg)'],['ftd','Fentanilo transdérmico (µg/h)']],'mvo'),num('d','Dosis total en 24 h (parche: µg/h)',''),sel('a','Pasar a',[['mvo','Morfina VO'],['miv','Morfina IV o SC'],['tra','Tramadol VO'],['oxi','Oxicodona VO'],['fiv','Fentanilo IV'],['ftd','Fentanilo transdérmico']],'miv')],
 r:v=>{const F={mvo:[1,'mg/día'],miv:[3,'mg/día'],tra:[0.2,'mg/día'],cod:[0.15,'mg/día'],oxi:[1.5,'mg/día'],fiv:[0.3,'µg/día'],ftd:[2.4,'µg/h']};const N={mvo:'morfina VO',miv:'morfina IV o SC',tra:'tramadol VO',cod:'codeína VO',oxi:'oxicodona VO',fiv:'fentanilo IV',ftd:'fentanilo transdérmico'};
  const d=n(v.d);if(d==null)return R('Cargar la dosis de 24 h.');const de=v.de||'mvo',a=v.a||'miv';const mme=d*F[de][0];const eq=mme/F[a][0];
  const x=['Equivalente: '+fmt(eq,1)+' '+F[a][1]+' de '+N[a]+'.','Dosis inicial sugerida (−25 a −50 %): '+fmt(eq*0.5,1)+'–'+fmt(eq*0.75,1)+' '+F[a][1]+', con rescates del 10 % de la dosis diaria.'];
  if(a==='tra'&&eq>400)x.push('El tramadol no debe superar 400 mg/día: elegir otro opioide.');if(mme>=90)x.push('≥ 90 MME/día: riesgo alto de sobredosis; indicar naloxona y controlar de cerca.');x.push('Metadona: no usar esta tabla (conversión no lineal).');
  return R(fmt(mme,0)+' MME/día',x,mme>=90?'warn':'ok')}},

ciwa:{t:'CIWA-Ar',s:'Gravedad de la abstinencia alcohólica (repetir c/1–4 h).',cat:'Psiquiatría',
 f:[sel('nv','Náuseas y vómitos (0–7)',r07,'0'),sel('tr','Temblor (0–7)',r07,'0'),sel('su','Sudoración (0–7)',r07,'0'),sel('an','Ansiedad (0–7)',r07,'0'),sel('ag','Agitación (0–7)',r07,'0'),sel('ta','Alteraciones táctiles (0–7)',r07,'0'),sel('au','Alteraciones auditivas (0–7)',r07,'0'),sel('vi','Alteraciones visuales (0–7)',r07,'0'),sel('ce','Cefalea (0–7)',r07,'0'),sel('or','Orientación (0–4)',r07.slice(0,5),'0')],
 r:(v,c,f)=>{const s=sumSel(f,v);return R(pts(s),[s<10?'Leve: sin benzodiacepinas; controles.':s<=18?'Moderada: benzodiacepina según síntomas (diazepam 10–20 mg).':'Grave: benzodiacepina, monitoreo estrecho y evaluar UTI.'],s<10?'ok':s<=18?'warn':'risk')}},

padua:{t:'Padua',s:'Riesgo de trombosis en el paciente clínico internado.',cat:'Guardia y UTI',
 f:[chk('ca','Cáncer activo',3),chk('tev','TEV previo',3),chk('mov','Movilidad reducida ≥ 3 días',3),chk('trom','Trombofilia conocida',3),chk('tr','Trauma o cirugía en el último mes',2),chk('ed','Edad ≥ 70',1),chk('ic','Insuficiencia cardíaca o respiratoria',1),chk('iam','IAM o ACV agudo',1),chk('inf','Infección aguda o enfermedad reumática',1),chk('ob','Obesidad (IMC ≥ 30)',1),chk('hor','Tratamiento hormonal',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(pts(s),[s>=4?'Alto riesgo: profilaxis farmacológica si no hay riesgo alto de sangrado.':'Bajo riesgo: movilización, sin profilaxis farmacológica.'],s>=4?'warn':'ok')}}
};
DZ.C2=C2;DZ.GOT=GOT;DZ.C2H={n,sel,chk,num,R,sumChk,sumSel,pts,f1,f2,fmt,esc};

/* Valores por defecto tomados del perfil (edad, creatinina, sexo) */
const defv=(x,c)=>x.def==='talla'?(c.talla!=null?String(c.talla):''):x.def==='w'?String(c.w):x.def==='age'?(c.age!=null?String(c.age):''):x.def==='cr'?(c.cr!=null?String(c.cr):''):x.def==='sex'?(c.sex||'m'):(x.def!=null?x.def:'');
DZ.c2val=(id,v,c)=>{const o={};C2[id].f.forEach(x=>{o[x.k]=v[x.k]!==undefined&&v[x.k]!==''?v[x.k]:defv(x,c)});
 if(id==='goteo'){const g=GOT[o.prep||'nora']||GOT.nora;if(!o.u)o.u=g[4];if(!o.au)o.au=g[2];if(o.amt===''&&g[1]!=null)o.amt=String(g[1]).replace('.',',');if(o.vol===''&&g[3]!=null)o.vol=String(g[3])}
 return o};
DZ.c2res=(id,v,c)=>{const d=C2[id];const vv=DZ.c2val(id,v,c);let r;try{r=d.r(vv,c,d.f)}catch(e){r=R('Revisar los datos cargados.')}
 return '<b>'+esc(r.b)+'</b>'+r.x.map(t=>'<span>'+esc(t)+'</span>').join('')};
DZ.c2lv=(id,v,c)=>{try{return C2[id].r(DZ.c2val(id,v,c),c,C2[id].f).lv}catch(e){return''}};
DZ.c2html=(id,v,c)=>{const d=C2[id];if(!d)return'';const vv=DZ.c2val(id,v,c);
 const fld=x=>{const did='c2-'+id+'-'+x.k;const dk=id+':'+x.k;
  if(x.type==='chk')return '<label class="c2chk"><input type="checkbox" data-c2="'+dk+'"'+(vv[x.k]===true||vv[x.k]==='1'?' checked':'')+'><span>'+esc(x.l)+'</span>'+(x.p?'<em>'+(x.p>0?'+':'')+fmt(x.p,1)+'</em>':'')+'</label>';
  if(x.type==='sel')return '<label class="cf" for="'+did+'"><span>'+esc(x.l)+'</span><select id="'+did+'" data-c2="'+dk+'">'+x.o.map(([val,l])=>'<option value="'+esc(val)+'"'+(String(vv[x.k])===String(val)?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>';
  return '<label class="cf" for="'+did+'"><span>'+esc(x.l)+'</span><span class="ci"><input id="'+did+'" data-c2="'+dk+'" type="text" inputmode="decimal" autocomplete="off" value="'+esc(vv[x.k]||'')+'">'+(x.u?'<small>'+esc(x.u)+'</small>':'')+'</span></label>'};
 const chks=d.f.filter(x=>x.type==='chk'),rest=d.f.filter(x=>x.type!=='chk');
 return '<div class="calc c2" id="c-'+id+'"><h3>'+esc(d.t)+'</h3><p class="cs">'+esc(d.s)+'</p>'+(rest.length?'<div class="cg c2g">'+rest.map(fld).join('')+'</div>':'')+(chks.length?'<div class="c2l">'+chks.map(fld).join('')+'</div>':'')+'<div class="cres c2r lv-'+(DZ.c2lv(id,v,c)||'n')+'" id="c2r-'+id+'" role="status">'+DZ.c2res(id,v,c)+'</div>'+(d.note?'<p class="cs" style="margin-top:8px">'+esc(d.note)+'</p>':'')+'</div>'};

/* Calculadoras enlazadas a sus temas */
const LINK={dtorax:['heart'],scasest:['heart'],tep:['wellstep'],tvp:['wellstvp'],cirrosisamb:['child','meld'],ascitis:['child','meld'],eh:['child'],pbe:['child','meld'],hepaguda:['meld'],hda:['gbs'],sepsis:['qsofa','news2','goteo'],nac:['news2'],fiebresf:['qsofa','news2'],neutro:['news2'],depresion:['phq9'],vhc:['fib4','apri'],vhb:['apri','fib4'],fa:['hasbled'],anticoag:['hasbled'],erc:['ckdepi'],ira:['ckdepi'],acidobase:['gaso'],cad:['gaso','goteo'],hipercalcemia:['calcio'],alcohol:['ciwa'],profilaxis:['padua'],infusiones:['goteo'],sedoanalgesia:['goteo','opio'],iot:['goteo'],ica:['goteo'],hta:['goteo'],diseccion:['goteo'],suprarrenal:['cortic'],asma:['cortic'],epoc:['cortic','gaso'],taqui:['goteo'],hiperk:['gaso'],mgfos:['calcio']};
for(const t of DZ.TOPICS){const add=LINK[t.id];if(!add)continue;t.calc=[...new Set([...(t.calc||[]),...add])]}
})();
