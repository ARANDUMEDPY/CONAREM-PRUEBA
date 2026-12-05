/* Dosis · scores de medicina interna (v40). Usa el motor de calc2.js. Borrador para revisión clínica. */
(function(){const{n,sel,chk,num,R,sumChk,sumSel,pts,f1,f2,fmt}=DZ.C2H;const C2=DZ.C2;
const o=a=>a.map((l,i)=>[String(i),i+' · '+l]);
const r03=[['0','0 · Nunca'],['1','1 · Varios días'],['2','2 · Más de la mitad de los días'],['3','3 · Casi todos los días']];

Object.assign(C2,{
/* ---------- Guardia y UTI ---------- */
sofa:{t:'SOFA',s:'Disfunción de órganos. Aumento ≥ 2 sobre el basal = sepsis.',cat:'Guardia y UTI',
 f:[sel('resp','Respiratorio (PaO₂/FiO₂)',[['0','≥ 400'],['1','< 400'],['2','< 300'],['3','< 200 con soporte ventilatorio'],['4','< 100 con soporte ventilatorio']],'0'),
 sel('coag','Plaquetas (× 10³/µL)',[['0','≥ 150'],['1','< 150'],['2','< 100'],['3','< 50'],['4','< 20']],'0'),
 sel('hep','Bilirrubina (mg/dL)',[['0','< 1,2'],['1','1,2–1,9'],['2','2–5,9'],['3','6–11,9'],['4','≥ 12']],'0'),
 sel('cv','Cardiovascular',[['0','PAM ≥ 70'],['1','PAM < 70'],['2','Dopamina ≤ 5 o dobutamina'],['3','Dopamina > 5 o noradrenalina ≤ 0,1 µg/kg/min'],['4','Dopamina > 15 o noradrenalina > 0,1 µg/kg/min']],'0'),
 sel('snc','Glasgow',[['0','15'],['1','13–14'],['2','10–12'],['3','6–9'],['4','< 6']],'0'),
 sel('ren','Renal (creatinina mg/dL o diuresis)',[['0','< 1,2'],['1','1,2–1,9'],['2','2–3,4'],['3','3,5–4,9 o diuresis < 500 mL/día'],['4','≥ 5 o diuresis < 200 mL/día']],'0')],
 r:(v,c,f)=>{const s=sumSel(f,v);return R(pts(s),[s<2?'Sin disfunción orgánica significativa.':s<=6?'Disfunción orgánica (mortalidad aproximada < 10 %).':s<=9?'Mortalidad aproximada 15–20 %.':s<=12?'Mortalidad aproximada 40–50 %.':'Mortalidad aproximada > 80 %.','Comparar con el SOFA basal: un aumento ≥ 2 con infección define sepsis (Sepsis-3).'],s<2?'ok':s<=9?'warn':'risk')}},
sirs:{t:'Criterios de SIRS',s:'Respuesta inflamatoria sistémica. Sensible pero poco específico.',cat:'Guardia y UTI',
 f:[chk('t','Temperatura > 38 o < 36 °C',1),chk('fc','FC > 90',1),chk('fr','FR > 20 o PaCO₂ < 32 mmHg',1),chk('gb','Leucocitos > 12.000, < 4.000 o > 10 % de cayados',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(s+' de 4',[s>=2?'SIRS presente: buscar infección y disfunción de órganos (SOFA, lactato).':'No cumple SIRS. No descarta infección grave.'],s>=2?'warn':'ok')}},
pam:{t:'PAM e índice de shock',s:'Presión arterial media e índice de shock (FC ÷ PAS).',cat:'Guardia y UTI',
 f:[num('pas','PAS','mmHg'),num('pad','PAD','mmHg'),num('fc','FC','lpm')],
 r:v=>{const s=n(v.pas),d=n(v.pad),fc=n(v.fc);if(s==null||d==null)return R('Cargar PAS y PAD.');const pam=(s+2*d)/3;const x=[pam<65?'PAM < 65: hipoperfusión probable; meta en el shock ≥ 65.':'PAM adecuada (≥ 65).'];let lv=pam<65?'risk':'ok';
  if(fc!=null&&s){const is=fc/s;x.push('Índice de shock '+f2(is)+(is>=1?': alto, sugiere shock aun con PA "normal".':is>=0.9?': límite, vigilar.':': normal (< 0,9).'));if(is>=1)lv='risk';else if(is>=0.9&&lv==='ok')lv='warn'}
  return R('PAM '+fmt(pam,0)+' mmHg',x,lv)}},
oxi:{t:'PaO₂/FiO₂ y gradiente A-a',s:'Oxigenación. Ciudad del Este y Asunción están cerca del nivel del mar (760 mmHg).',cat:'Guardia y UTI',
 f:[num('pao2','PaO₂','mmHg'),num('fio2','FiO₂','%'),num('paco2','PaCO₂','mmHg'),num('age','Edad','años','age'),num('patm','Presión barométrica','mmHg')],
 r:(v,c)=>{const pa=n(v.pao2),fi=n(v.fio2);if(pa==null||fi==null)return R('Cargar PaO₂ y FiO₂ (21 % en aire ambiente).');const F=fi>1?fi/100:fi;const pf=pa/F;const x=[];
  x.push(pf>=300?'Sin criterio de SDRA por oxigenación.':pf>=200?'SDRA leve (con PEEP ≥ 5).':pf>=100?'SDRA moderado.':'SDRA grave.');
  const pc=n(v.paco2);if(pc!=null){const pb=n(v.patm)||760;const pA=F*(pb-47)-pc/0.8;const g=pA-pa;const a=n(v.age);const e=a!=null?a/4+4:null;x.push('Gradiente A-a '+f1(g)+' mmHg'+(e!=null?' (esperado ≤ '+f1(e)+' para la edad)':'')+'. '+(e!=null&&g>e?'Aumentado: V/Q, shunt o difusión.':'Normal: pensar en hipoventilación si hay hipoxemia.'))}
  return R('PaFi '+fmt(pf,0),x,pf<200?'risk':pf<300?'warn':'ok')}},
rass:{t:'RASS',s:'Escala de agitación y sedación de Richmond.',cat:'Guardia y UTI',
 f:[sel('r','Estado',[['4','+4 · Combativo, violento'],['3','+3 · Muy agitado, se quita sondas'],['2','+2 · Agitado, lucha con el ventilador'],['1','+1 · Inquieto, sin agresividad'],['0','0 · Alerta y tranquilo'],['-1','−1 · Somnoliento, despierta a la voz > 10 s'],['-2','−2 · Sedación leve, despierta a la voz < 10 s'],['-3','−3 · Sedación moderada, se mueve a la voz sin contacto visual'],['-4','−4 · Sedación profunda, se mueve solo al estímulo físico'],['-5','−5 · No responde']],'0')],
 r:v=>{const r=Number(v.r||0);return R('RASS '+(r>0?'+':'')+r,[r>=2?'Agitación: buscar dolor, delirium, abstinencia o hipoxemia antes de sedar.':r<=-3?'Sedación profunda: en la mayoría de los pacientes la meta es 0 a −2 (PADIS).':'Dentro de la meta habitual (0 a −2).','Si RASS ≥ −3, evaluar delirium con CAM.'],r>=2||r<=-3?'warn':'ok')}},
cam:{t:'CAM (delirium)',s:'Confusion Assessment Method: delirium si 1 + 2 + (3 o 4).',cat:'Guardia y UTI',
 f:[chk('a','1. Inicio agudo o curso fluctuante',1),chk('b','2. Inatención (no sigue la conversación, se distrae)',1),chk('c','3. Pensamiento desorganizado',1),chk('d','4. Nivel de conciencia alterado (no alerta)',1)],
 r:v=>{const pos=v.a&&v.b&&(v.c||v.d);return R(pos?'CAM positivo: delirium':'CAM negativo',[pos?'Buscar la causa (infección, fármacos, retención urinaria, dolor, hipoxemia, abstinencia) y medidas no farmacológicas.':'No cumple criterios en este momento; repetir si fluctúa.'],pos?'risk':'ok')}},
kdigoira:{t:'Estadio KDIGO de la IRA',s:'Por creatinina o por diuresis; se toma el peor.',cat:'Nefrología',
 f:[num('cb','Creatinina basal','mg/dL'),num('ca','Creatinina actual','mg/dL','cr'),sel('diu','Diuresis',[['0','Normal'],['1','< 0,5 mL/kg/h por 6–12 h'],['2','< 0,5 mL/kg/h por ≥ 12 h'],['3','< 0,3 mL/kg/h por ≥ 24 h o anuria ≥ 12 h']],'0'),chk('dial','Requiere diálisis',0)],
 r:v=>{const b=n(v.cb),a=n(v.ca);let st=Number(v.diu||0);const x=[];if(b!=null&&a!=null&&b>0){const r=a/b;let s=0;if(r>=3||a>=4)s=3;else if(r>=2)s=2;else if(r>=1.5||a-b>=0.3)s=1;st=Math.max(st,s);x.push('Creatinina × '+f2(r)+' sobre la basal.')}
  if(v.dial)st=3;if(!st&&b==null)return R('Cargar creatinina basal y actual, o la diuresis.');x.push(st===3?'Estadio 3: evaluar diálisis, nefrología.':st===2?'Estadio 2: ajustar fármacos, evitar nefrotóxicos.':st===1?'Estadio 1: buscar causa, volemia, suspender nefrotóxicos.':'Sin criterios de IRA.');return R(st?'Estadio '+st:'Sin IRA',x,st>=2?'risk':st===1?'warn':'ok')}},
fena:{t:'Fracción excretada de sodio y de urea',s:'IRA prerrenal o necrosis tubular. Con diuréticos, usar la de urea.',cat:'Nefrología',
 f:[num('una','Na urinario','mEq/L'),num('pna','Na plasmático','mEq/L'),num('ucr','Creatinina urinaria','mg/dL'),num('pcr','Creatinina plasmática','mg/dL','cr'),num('uu','Urea urinaria (opcional)','mg/dL'),num('pu','Urea plasmática (opcional)','mg/dL')],
 r:v=>{const una=n(v.una),pna=n(v.pna),ucr=n(v.ucr),pcr=n(v.pcr);if([ucr,pcr].some(x=>x==null)||!ucr||!pna)return R('Cargar sodio y creatinina en orina y plasma.');const x=[];let b='';let lv='';
  if(una!=null){const fe=una*pcr/(pna*ucr)*100;b='FENa '+f2(fe)+' %';x.push(fe<1?'< 1 %: prerrenal (o NTA por contraste, rabdomiólisis, sepsis precoz).':fe>2?'> 2 %: necrosis tubular aguda u otra causa renal.':'1–2 %: indeterminado.');lv=fe<1?'ok':fe>2?'risk':'warn'}
  const uu=n(v.uu),pu=n(v.pu);if(uu!=null&&pu){const feu=uu*pcr/(pu*ucr)*100;x.push('FEUrea '+f1(feu)+' %: '+(feu<35?'prerrenal (sirve con diuréticos).':feu>50?'renal.':'indeterminado.'))}
  return R(b||'Cargar el sodio urinario',x,lv)}},
parkland:{t:'Reposición en quemaduras (Parkland)',s:'Solo quemaduras de 2.º grado profundo y 3.º grado. Ringer lactato.',cat:'Guardia y UTI',
 f:[num('w','Peso','kg','w'),num('scq','Superficie quemada','%')],
 r:v=>{const w=n(v.w),s=n(v.scq);if(!w||!s)return R('Cargar peso y % de superficie quemada.');const lo=2*w*s,hi=4*w*s;
  return R(fmt(lo)+'–'+fmt(hi)+' mL en 24 h',['Mitad en las primeras 8 h desde la quemadura: '+fmt(lo/2)+'–'+fmt(hi/2)+' mL ('+fmt(lo/16)+'–'+fmt(hi/16)+' mL/h).','Resto en 16 h. Ajustar por diuresis: 0,5 mL/kg/h ('+fmt(w*0.5)+' mL/h).','Las guías actuales empiezan con 2 mL/kg/% para evitar la sobrecarga.'],s>=20?'warn':'ok')}},
/* ---------- Cardiología ---------- */
timi:{t:'TIMI (SCA sin ST)',s:'Riesgo de muerte, IAM o revascularización urgente a 14 días.',cat:'Cardiología',
 f:[chk('a','Edad ≥ 65',1),chk('b','≥ 3 factores de riesgo coronario',1),chk('c','Coronariopatía conocida (estenosis ≥ 50 %)',1),chk('d','Aspirina en los últimos 7 días',1),chk('e','≥ 2 episodios de angina en 24 h',1),chk('f','Desviación del ST ≥ 0,5 mm',1),chk('g','Troponina elevada',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(pts(s),[s<=2?'Bajo riesgo (≈ 5–8 %).':s<=4?'Riesgo intermedio (≈ 13–20 %): estrategia invasiva en < 24–72 h.':'Alto riesgo (≈ 26–41 %): estrategia invasiva temprana.'],s<=2?'ok':s<=4?'warn':'risk')}},
perc:{t:'PERC',s:'Descarta TEP sin dímero D, solo si la probabilidad clínica es baja.',cat:'Cardiología',
 f:[chk('a','Edad ≥ 50',1),chk('b','FC ≥ 100',1),chk('c','SatO₂ < 95 %',1),chk('d','Hemoptisis',1),chk('e','Estrógenos',1),chk('f','TEP o TVP previa',1),chk('g','Cirugía o trauma en las últimas 4 semanas',1),chk('h','Edema unilateral de una pierna',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(s===0?'PERC negativo':'PERC positivo ('+s+')',[s===0?'Con baja sospecha clínica, se descarta TEP sin más estudios.':'No se puede descartar: pedir dímero D (o Wells).'],s===0?'ok':'warn')}},
spesi:{t:'sPESI',s:'Pronóstico del TEP confirmado.',cat:'Cardiología',
 f:[chk('a','Edad > 80',1),chk('b','Cáncer',1),chk('c','Enfermedad cardiopulmonar crónica',1),chk('d','FC ≥ 110',1),chk('e','PAS < 100',1),chk('f','SatO₂ < 90 %',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(pts(s),[s===0?'Bajo riesgo (mortalidad a 30 días ≈ 1 %): considerar alta temprana si no hay otros problemas.':'Riesgo intermedio o alto: evaluar VD (eco o BNP) y troponina; internar.'],s===0?'ok':'warn')}},
qtc:{t:'QT corregido',s:'Bazett y Fridericia (preferir Fridericia con FC > 90).',cat:'Cardiología',
 f:[num('qt','QT medido','ms'),num('fc','FC','lpm'),sel('sex','Sexo',[['m','Hombre'],['f','Mujer']],'sex')],
 r:(v,c)=>{const qt=n(v.qt),fc=n(v.fc);if(!qt||!fc)return R('Cargar QT y FC.');const rr=60/fc;const b=qt/Math.sqrt(rr),fr=qt/Math.cbrt(rr);const lim=(v.sex||c.sex)==='f'?470:450;const m=fc>90?fr:b;
  return R('QTc '+fmt(m,0)+' ms',['Bazett '+fmt(b,0)+' · Fridericia '+fmt(fr,0)+' ms.',m>=500?'≥ 500 ms: riesgo alto de torsades; suspender fármacos que prolongan el QT y corregir K y Mg.':m>lim?'Prolongado (límite '+lim+' ms).':'Normal.'],m>=500?'risk':m>lim?'warn':'ok')}},
duke:{t:'Criterios de Duke modificados',s:'Endocarditis infecciosa.',cat:'Cardiología',
 f:[chk('M1','Mayor: hemocultivos típicos (2 positivos para germen típico o persistentes)',0),chk('M2','Mayor: compromiso endocárdico (vegetación, absceso, dehiscencia o insuficiencia valvular nueva)',0),chk('m1','Menor: cardiopatía predisponente o drogas IV',0),chk('m2','Menor: fiebre ≥ 38 °C',0),chk('m3','Menor: fenómenos vasculares (émbolos, aneurisma micótico, Janeway)',0),chk('m4','Menor: fenómenos inmunológicos (glomerulonefritis, Osler, Roth, FR +)',0),chk('m5','Menor: hemocultivos positivos que no cumplen criterio mayor',0)],
 r:v=>{const M=['M1','M2'].filter(k=>v[k]).length,m=['m1','m2','m3','m4','m5'].filter(k=>v[k]).length;const def=M===2||(M===1&&m>=3)||m===5;const pos=!def&&((M===1&&m>=1)||m>=3);
  return R(def?'Endocarditis definida':pos?'Endocarditis posible':'Rechazada por criterios',[M+' mayores y '+m+' menores.',def||pos?'Ecocardiograma transesofágico si no se hizo; 3 hemocultivos antes del antibiótico.':'Considerar otro diagnóstico; reevaluar si persiste la sospecha.'],def?'risk':pos?'warn':'ok')}},
/* ---------- Neumología e Infectología ---------- */
psi:{t:'PSI / PORT',s:'Gravedad de la neumonía (Fine). Complementa al CURB-65.',cat:'Neumología',
 f:[num('age','Edad','años','age'),sel('sex','Sexo',[['m','Hombre'],['f','Mujer (−10)']],'sex'),chk('nh','Vive en residencia de ancianos',10),chk('neo','Cáncer activo',30),chk('hep','Hepatopatía',20),chk('ic','Insuficiencia cardíaca',10),chk('acv','Enfermedad cerebrovascular',10),chk('ren','Enfermedad renal',10),chk('conf','Confusión',20),chk('fr','FR ≥ 30',20),chk('pas','PAS < 90',20),chk('t','Temperatura < 35 o ≥ 40 °C',15),chk('fc','FC ≥ 125',10),chk('ph','pH < 7,35',30),chk('bun','Urea ≥ 64 mg/dL (BUN ≥ 30)',20),chk('na','Na < 130',20),chk('glu','Glucemia ≥ 250',10),chk('hto','Hematocrito < 30 %',10),chk('o2','PaO₂ < 60 o SatO₂ < 90 %',10),chk('der','Derrame pleural',10)],
 r:(v,c,f)=>{const a=n(v.age);if(a==null)return R('Cargar la edad.');const ext=sumChk(f,v);const fem=(v.sex||c.sex)==='f';const s=a-(fem?10:0)+ext;
  const cl=(a<50&&ext===0)?'I':s<=70?'II':s<=90?'III':s<=130?'IV':'V';
  return R('Clase '+cl+' · '+fmt(s,0)+' puntos',[cl==='I'||cl==='II'?'Mortalidad < 1 %: tratamiento ambulatorio.':cl==='III'?'Mortalidad ≈ 3 %: observación corta o internación breve.':cl==='IV'?'Mortalidad ≈ 8 %: internar.':'Mortalidad ≈ 30 %: internar, evaluar UTI.'],cl==='IV'?'warn':cl==='V'?'risk':'ok')}},
centor:{t:'Centor / McIsaac',s:'Faringitis estreptocócica.',cat:'Infectología',
 f:[chk('a','Fiebre > 38 °C',1),chk('b','Ausencia de tos',1),chk('c','Adenopatías cervicales anteriores dolorosas',1),chk('d','Exudado o hipertrofia amigdalina',1),sel('e','Edad',[['1','3–14 años (+1)'],['0','15–44 años (0)'],['-1','≥ 45 años (−1)']],'0')],
 r:(v,c,f)=>{const s=sumChk(f,v)+Number(v.e||0);return R(pts(s),[s<=1?'Riesgo bajo: sin test ni antibiótico.':s<=3?'Test rápido de estreptococo o cultivo; antibiótico solo si es positivo.':'Riesgo alto: test rápido (o antibiótico empírico si no hay test).'],s<=1?'ok':s<=3?'warn':'risk')}},
mascc:{t:'MASCC',s:'Riesgo de la neutropenia febril. ≥ 21 = bajo riesgo.',cat:'Infectología',
 f:[sel('sx','Carga de síntomas',[['5','Sin síntomas o leves (5)'],['3','Moderados (3)'],['0','Graves (0)']],'5'),chk('hipo','Sin hipotensión (PAS > 90)',5),chk('epoc','Sin EPOC',4),chk('fung','Tumor sólido o hemato sin infección fúngica previa',4),chk('desh','Sin deshidratación que requiera hidratación IV',3),chk('amb','Paciente ambulatorio al inicio de la fiebre',3),chk('edad','Edad < 60',2)],
 r:(v,c,f)=>{const s=sumChk(f,v)+Number(v.sx||5);return R(pts(s),[s>=21?'Bajo riesgo: posible tratamiento oral ambulatorio si hay seguimiento cercano.':'Alto riesgo: internar y antibiótico IV.'],s>=21?'ok':'risk')}},
/* ---------- Neurología ---------- */
nihss:{t:'NIHSS',s:'Gravedad del ACV. Aplicar en orden.',cat:'Neurología',
 f:[sel('a1','1a. Nivel de conciencia',o(['Alerta','Somnoliento','Obnubilado','Coma'])),sel('b1','1b. Preguntas (mes y edad)',o(['Ambas correctas','Una correcta','Ninguna'])),sel('c1','1c. Órdenes (ojos y mano)',o(['Ambas','Una','Ninguna'])),sel('m','2. Mirada',o(['Normal','Parálisis parcial','Desviación forzada'])),sel('v','3. Campos visuales',o(['Normales','Hemianopsia parcial','Hemianopsia completa','Ceguera bilateral'])),sel('f','4. Parálisis facial',o(['Normal','Menor','Parcial','Completa'])),sel('msi','5a. Brazo izquierdo',o(['Sin caída','Cae sin tocar la cama','Algún esfuerzo contra gravedad','Sin esfuerzo contra gravedad','Sin movimiento'])),sel('msd','5b. Brazo derecho',o(['Sin caída','Cae sin tocar la cama','Algún esfuerzo contra gravedad','Sin esfuerzo contra gravedad','Sin movimiento'])),sel('mii','6a. Pierna izquierda',o(['Sin caída','Cae sin tocar la cama','Algún esfuerzo contra gravedad','Sin esfuerzo contra gravedad','Sin movimiento'])),sel('mid','6b. Pierna derecha',o(['Sin caída','Cae sin tocar la cama','Algún esfuerzo contra gravedad','Sin esfuerzo contra gravedad','Sin movimiento'])),sel('at','7. Ataxia de miembros',o(['Ausente','En un miembro','En dos miembros'])),sel('se','8. Sensibilidad',o(['Normal','Pérdida leve a moderada','Pérdida grave o total'])),sel('le','9. Lenguaje',o(['Normal','Afasia leve a moderada','Afasia grave','Mutismo o afasia global'])),sel('di','10. Disartria',o(['Normal','Leve a moderada','Grave'])),sel('ex','11. Extinción o inatención',o(['Ninguna','En una modalidad','En más de una modalidad']))],
 r:(v,c,f)=>{const s=sumSel(f,v);return R(pts(s),[s===0?'Sin déficit medible.':s<=4?'ACV leve.':s<=15?'ACV moderado.':s<=20?'Moderado a grave.':'ACV grave.','Un déficit discapacitante con NIHSS bajo (afasia, hemianopsia) también puede justificar trombólisis.'],s<=4?'ok':s<=15?'warn':'risk')}},
abcd2:{t:'ABCD²',s:'Riesgo de ACV tras un AIT. No reemplaza los estudios urgentes.',cat:'Neurología',
 f:[chk('a','Edad ≥ 60',1),chk('b','PA ≥ 140/90 al ingreso',1),sel('c','Clínica',[['0','Otra'],['1','Trastorno del habla sin debilidad (1)'],['2','Debilidad unilateral (2)']],'0'),sel('d','Duración',[['0','< 10 min'],['1','10–59 min (1)'],['2','≥ 60 min (2)']],'0'),chk('e','Diabetes',1)],
 r:(v,c,f)=>{const s=sumChk(f,v)+Number(v.c||0)+Number(v.d||0);return R(pts(s),[s<=3?'Bajo (ACV a 2 días ≈ 1 %).':s<=5?'Moderado (≈ 4 %).':'Alto (≈ 8 %).','Estudiar en < 24 h (imagen, vasos de cuello, ECG) con cualquier puntaje.'],s<=3?'ok':s<=5?'warn':'risk')}},
/* ---------- Gastro y hepatología ---------- */
bisap:{t:'BISAP',s:'Pancreatitis aguda: mortalidad en las primeras 24 h.',cat:'Gastroenterología',
 f:[chk('b','Urea > 53 mg/dL (BUN > 25)',1),chk('i','Alteración del estado mental',1),chk('s','SIRS (≥ 2 criterios)',1),chk('a','Edad > 60',1),chk('p','Derrame pleural',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(pts(s),[s>=3?'Alto riesgo (mortalidad 5–20 %): monitoreo estrecho, evaluar UTI.':'Bajo riesgo (mortalidad < 2 %).'],s>=3?'risk':'ok')}},
maddrey:{t:'Maddrey',s:'Hepatitis alcohólica: ≥ 32 indica corticoides.',cat:'Hepatología',
 f:[num('tp','Tiempo de protrombina','s'),num('tpc','TP control','s'),num('bi','Bilirrubina total','mg/dL')],
 r:v=>{const tp=n(v.tp),tc=n(v.tpc)||12,bi=n(v.bi);if(tp==null||bi==null)return R('Cargar TP en segundos y bilirrubina (control por defecto 12 s).');const m=4.6*(tp-tc)+bi;
  return R('Maddrey '+f1(m),[m>=32?'Grave: prednisolona 40 mg/día × 28 días si no hay infección ni sangrado activo; Lille al día 7.':'No grave: soporte, nutrición y abstinencia.'],m>=32?'risk':'ok')}},
gasa:{t:'Gradiente albúmina suero-ascitis (GASA)',s:'Origen de la ascitis.',cat:'Hepatología',
 f:[num('as','Albúmina sérica','g/dL'),num('aa','Albúmina en ascitis','g/dL'),num('pa','Proteínas en ascitis (opcional)','g/dL')],
 r:v=>{const a=n(v.as),b=n(v.aa);if(a==null||b==null)return R('Cargar albúmina sérica y en ascitis (mismo día).');const g=a-b;const pa=n(v.pa);const x=[];
  if(g>=1.1){x.push('≥ 1,1: hipertensión portal.');if(pa!=null)x.push(pa<2.5?'Proteínas < 2,5: cirrosis.':'Proteínas ≥ 2,5: cardíaca o Budd-Chiari.')}else{x.push('< 1,1: no portal (carcinomatosis, TBC, pancreática, nefrótico).')}
  return R('GASA '+f1(g)+' g/dL',x,g>=1.1?'warn':'ok')}},
/* ---------- Hematología ---------- */
t4:{t:'4T (trombocitopenia por heparina)',s:'Probabilidad clínica de TIH.',cat:'Hematología',
 f:[sel('t','Trombocitopenia',[['2','Caída > 50 % y nadir ≥ 20.000 (2)'],['1','Caída 30–50 % o nadir 10.000–19.000 (1)'],['0','Caída < 30 % o nadir < 10.000 (0)']],'0'),sel('ti','Tiempo',[['2','Día 5–10, o ≤ 1 día con heparina en los últimos 30 días (2)'],['1','> día 10, o momento poco claro (1)'],['0','< 4 días sin exposición reciente (0)']],'0'),sel('tr','Trombosis u otras secuelas',[['2','Trombosis nueva, necrosis de piel o reacción sistémica (2)'],['1','Trombosis progresiva o recurrente, o sospecha (1)'],['0','Ninguna (0)']],'0'),sel('ot','Otras causas de plaquetopenia',[['2','Ninguna evidente (2)'],['1','Posible (1)'],['0','Definida (0)']],'0')],
 r:(v,c,f)=>{const s=sumSel(f,v);return R(pts(s),[s<=3?'Probabilidad baja: no testear; seguir con heparina.':s<=5?'Intermedia: suspender toda heparina, anticoagulante alternativo y pedir anticuerpos.':'Alta: suspender heparina, anticoagulante alternativo (fondaparinux o argatrobán) y pedir anticuerpos.'],s<=3?'ok':s<=5?'warn':'risk')}},
cid:{t:'CID (ISTH)',s:'Coagulación intravascular diseminada manifiesta.',cat:'Hematología',
 f:[sel('p','Plaquetas',[['0','> 100.000'],['1','50.000–100.000'],['2','< 50.000']],'0'),sel('d','Dímero D o PDF',[['0','No aumentado'],['2','Aumento moderado'],['3','Aumento marcado']],'0'),sel('tp','Prolongación del TP',[['0','< 3 s'],['1','3–6 s'],['2','> 6 s']],'0'),sel('f','Fibrinógeno',[['0','> 100 mg/dL'],['1','≤ 100 mg/dL']],'0')],
 r:(v,c,f)=>{const s=sumSel(f,v);return R(pts(s),[s>=5?'Compatible con CID manifiesta: tratar la causa; plaquetas, plasma o crioprecipitado solo si sangra o va a procedimiento.':'No sugiere CID manifiesta; repetir en 24–48 h si persiste la sospecha.'],s>=5?'risk':'ok')}},
ganzoni:{t:'Déficit de hierro (Ganzoni)',s:'Hierro total a reponer por vía IV.',cat:'Hematología',
 f:[num('w','Peso','kg','w'),num('hb','Hemoglobina actual','g/dL'),num('obj','Hemoglobina objetivo','g/dL'),num('dep','Depósitos','mg')],
 r:v=>{const w=n(v.w),hb=n(v.hb);if(!w||hb==null)return R('Cargar peso y hemoglobina (objetivo 15 g/dL y depósitos 500 mg por defecto).');const obj=n(v.obj)||15,dep=n(v.dep)!=null?n(v.dep):(w<35?15*w:500);const d=w*(obj-hb)*2.4+dep;
  return R(fmt(Math.max(0,Math.round(d/50)*50))+' mg de hierro',['Hierro sacarato: '+Math.ceil(Math.max(0,d)/200)+' dosis de 200 mg (máx 3 por semana).','Controlar hemoglobina a las 4 semanas.'],'ok')}},
/* ---------- Endocrino y laboratorio ---------- */
nacorr:{t:'Sodio corregido y osmolalidad',s:'Hiperglucemia: sodio real y tonicidad.',cat:'Laboratorio',
 f:[num('na','Na medido','mEq/L'),num('glu','Glucemia','mg/dL'),num('urea','Urea (opcional)','mg/dL')],
 r:v=>{const na=n(v.na),g=n(v.glu);if(na==null||g==null)return R('Cargar sodio y glucemia.');const k=na+1.6*(g-100)/100,h=na+2.4*(g-100)/100;const ef=2*na+g/18;const u=n(v.urea);const x=['Na corregido: '+f1(k)+' (Katz) a '+f1(h)+' (Hillier) mEq/L.','Osmolalidad efectiva (tonicidad) '+fmt(ef,0)+' mOsm/kg'+(ef>320?': > 320, compatible con estado hiperosmolar.':'.')];if(u!=null)x.push('Osmolalidad calculada '+fmt(ef+u/6,0)+' mOsm/kg.');
  return R('Na corregido ≈ '+f1(k)+' mEq/L',x,ef>320||k>150?'risk':'ok')}},
imc:{t:'IMC y superficie corporal',s:'Índice de masa corporal y superficie (Mosteller).',cat:'Laboratorio',
 f:[num('w','Peso','kg','w'),num('h','Talla','cm','talla')],
 r:v=>{const w=n(v.w),h=n(v.h);if(!w||!h)return R('Cargar peso y talla.');const m=h/100;const imc=w/(m*m);const sc=Math.sqrt(h*w/3600);
  return R('IMC '+f1(imc)+' kg/m²',[imc<18.5?'Bajo peso.':imc<25?'Normal.':imc<30?'Sobrepeso.':imc<35?'Obesidad grado I.':imc<40?'Obesidad grado II.':'Obesidad grado III.','Superficie corporal '+f2(sc)+' m².'],imc<18.5||imc>=35?'warn':'ok')}},
insulina:{t:'Insulina inicial en sala (basal-bolo)',s:'Paciente que come. ADA: dosis total por peso.',cat:'Endocrinología',
 f:[num('w','Peso','kg','w'),sel('s','Perfil',[['0.3','Sensible: > 70 años, ERC, bajo peso (0,3 UI/kg)'],['0.4','Habitual (0,4 UI/kg)'],['0.5','Resistente: obesidad, corticoides (0,5 UI/kg)']],'0.4'),sel('ay','Come',[['1','Sí'],['0','No (ayuno)']],'1')],
 r:v=>{const w=n(v.w);if(!w)return R('Cargar el peso.');const td=w*Number(v.s||0.4);const ay=v.ay==='0';const bas=ay?td*0.5:td*0.5,pr=td*0.5/3;
  const x=['Basal (glargina o NPH): '+fmt(bas,0)+' UI/día'+(v.s==='0.3'?'':'')+'.'];if(!ay)x.push('Prandial (regular o rápida): '+fmt(pr,0)+' UI antes de cada comida.');else x.push('En ayunas: solo basal (o reducir 20 %) y corrección.');
  x.push('Corrección: '+(v.s==='0.3'?'1 UI':v.s==='0.5'?'2–3 UI':'2 UI')+' por cada 50 mg/dL sobre 150.','Meta en sala: 140–180 mg/dL. Ajustar c/1–2 días.');return R('Dosis total '+fmt(td,0)+' UI/día',x,'ok')}},
/* ---------- Toxicología ---------- */
rumack:{t:'Nomograma de paracetamol (Rumack-Matthew)',s:'Ingesta aguda única con hora conocida, entre 4 y 24 h.',cat:'Toxicología',
 f:[num('h','Horas desde la ingesta','h'),num('c','Concentración de paracetamol','µg/mL')],
 r:v=>{const h=n(v.h),c=n(v.c);if(h==null||c==null)return R('Cargar horas y concentración.');if(h<4)return R('Esperar a las 4 h para medir.',['Antes de las 4 h el nivel no es interpretable. Si la ingesta fue > 150 mg/kg, empezar NAC si el resultado va a demorar > 8 h.'],'warn');if(h>24)return R('Fuera del nomograma',['Después de 24 h: tratar si hay paracetamol detectable o transaminasas elevadas.'],'warn');
  const line=150*Math.pow(2,-(h-4)/4);return R(c>=line?'Sobre la línea: NAC':'Debajo de la línea',['Línea de tratamiento a las '+f1(h)+' h: '+fmt(line,0)+' µg/mL.',c>=line?'Iniciar N-acetilcisteína (esquema de 21 h).':'Sin NAC si la hora es confiable y no hubo ingestas repetidas.'],c>=line?'risk':'ok')}},
/* ---------- Geriatría ---------- */
barthel:{t:'Índice de Barthel',s:'Dependencia en las actividades básicas de la vida diaria (0–100).',cat:'Geriatría',
 f:[sel('com','Comer',[['10','Independiente (10)'],['5','Necesita ayuda para cortar, untar, etc. (5)'],['0','Dependiente (0)']],'10'),
 sel('lav','Bañarse',[['5','Independiente (5)'],['0','Dependiente (0)']],'5'),
 sel('ves','Vestirse',[['10','Independiente, incluye botones y cierres (10)'],['5','Necesita ayuda, hace la mitad solo (5)'],['0','Dependiente (0)']],'10'),
 sel('arr','Arreglarse (cara, pelo, dientes, afeitarse)',[['5','Independiente (5)'],['0','Dependiente (0)']],'5'),
 sel('dep','Deposiciones',[['10','Continente (10)'],['5','Accidente ocasional, ≤ 1 por semana (5)'],['0','Incontinente o necesita enemas (0)']],'10'),
 sel('mic','Micción',[['10','Continente o maneja su sonda solo (10)'],['5','Accidente ocasional, ≤ 1 por día (5)'],['0','Incontinente o sondado sin autonomía (0)']],'10'),
 sel('ret','Uso del baño',[['10','Independiente (10)'],['5','Necesita alguna ayuda (5)'],['0','Dependiente (0)']],'10'),
 sel('tra','Traslado cama-sillón',[['15','Independiente (15)'],['10','Mínima ayuda o supervisión (10)'],['5','Gran ayuda, puede sentarse (5)'],['0','Dependiente, no se sienta (0)']],'15'),
 sel('dea','Deambulación',[['15','Camina 50 m solo, con o sin bastón (15)'],['10','Camina 50 m con ayuda o supervisión (10)'],['5','Independiente en silla de ruedas 50 m (5)'],['0','Inmóvil (0)']],'15'),
 sel('esc','Escaleras',[['10','Independiente (10)'],['5','Necesita ayuda o supervisión (5)'],['0','Incapaz (0)']],'10')],
 r:(v,c,f)=>{const s=sumSel(f,v);const g=s===100?'Independiente':s>=91?'Dependencia escasa':s>=61?'Dependencia moderada':s>=21?'Dependencia severa':'Dependencia total';
  return R(s+' puntos · '+g,['Cortes: 100 independiente; 91–99 escasa; 61–90 moderada; 21–60 severa; 0–20 total. En silla de ruedas el máximo posible es 90.',s<=60?'Planificar el alta con cuidador, kinesiología y prevención de úlceras y caídas.':'Registrar el basal para comparar al alta.'],s>=91?'ok':s>=61?'warn':'risk')}},
/* ---------- Psiquiatría y hábitos ---------- */
stopbang:{t:'STOP-BANG',s:'Riesgo de apnea obstructiva del sueño.',cat:'Neumología',
 f:[chk('s','Ronca fuerte',1),chk('t','Cansancio o somnolencia diurna',1),chk('o','Pausas respiratorias observadas',1),chk('p','HTA',1),chk('b','IMC > 35',1),chk('a','Edad > 50',1),chk('n','Cuello > 40 cm',1),chk('g','Hombre',1)],
 r:(v,c,f)=>{const s=sumChk(f,v);return R(pts(s),[s<=2?'Riesgo bajo.':s<=4?'Riesgo intermedio.':'Riesgo alto: polisomnografía o poligrafía.'],s<=2?'ok':s<=4?'warn':'risk')}},
fager:{t:'Fagerström',s:'Dependencia a la nicotina.',cat:'Psiquiatría',
 f:[sel('a','¿Cuánto tarda en fumar el primero al despertar?',[['3','≤ 5 min (3)'],['2','6–30 min (2)'],['1','31–60 min (1)'],['0','> 60 min (0)']],'0'),sel('b','¿Le cuesta no fumar donde está prohibido?',[['1','Sí (1)'],['0','No (0)']],'0'),sel('c','¿Qué cigarrillo le costaría más dejar?',[['1','El primero de la mañana (1)'],['0','Cualquier otro (0)']],'0'),sel('d','Cigarrillos por día',[['0','≤ 10 (0)'],['1','11–20 (1)'],['2','21–30 (2)'],['3','≥ 31 (3)']],'0'),sel('e','¿Fuma más en las primeras horas del día?',[['1','Sí (1)'],['0','No (0)']],'0'),sel('f','¿Fuma aunque esté enfermo en cama?',[['1','Sí (1)'],['0','No (0)']],'0')],
 r:(v,c,f)=>{const s=sumSel(f,v);return R(pts(s),[s<=3?'Dependencia baja.':s<=6?'Dependencia moderada: fármaco + consejería.':'Dependencia alta: vareniclina o terapia combinada, seguimiento cercano.'],s<=3?'ok':s<=6?'warn':'risk')}},
auditc:{t:'AUDIT-C',s:'Consumo riesgoso de alcohol.',cat:'Psiquiatría',
 f:[sel('a','¿Con qué frecuencia toma alcohol?',[['0','Nunca'],['1','1 vez al mes o menos'],['2','2–4 veces al mes'],['3','2–3 veces por semana'],['4','≥ 4 veces por semana']],'0'),sel('b','¿Cuántos tragos en un día típico?',[['0','1–2'],['1','3–4'],['2','5–6'],['3','7–9'],['4','≥ 10']],'0'),sel('c','¿Con qué frecuencia toma ≥ 6 tragos en una ocasión?',[['0','Nunca'],['1','Menos de 1 vez al mes'],['2','Mensualmente'],['3','Semanalmente'],['4','A diario o casi']],'0'),sel('sex','Sexo',[['m','Hombre'],['f','Mujer']],'sex')],
 r:(v,c)=>{const s=Number(v.a||0)+Number(v.b||0)+Number(v.c||0);const cut=(v.sex||c.sex)==='f'?3:4;return R(pts(s),[s>=cut?'Positivo: consumo de riesgo; intervención breve y evaluar dependencia.':'Negativo.'],s>=cut?'warn':'ok')}},
gad7:{t:'GAD-7',s:'Ansiedad generalizada (últimas 2 semanas).',cat:'Psiquiatría',
 f:[sel('a','Nervioso, ansioso o con los nervios de punta',r03,'0'),sel('b','No poder dejar de preocuparse',r03,'0'),sel('c','Preocuparse demasiado por distintas cosas',r03,'0'),sel('d','Dificultad para relajarse',r03,'0'),sel('e','Tan inquieto que cuesta quedarse quieto',r03,'0'),sel('g','Irritarse o enojarse con facilidad',r03,'0'),sel('h','Miedo a que algo terrible pueda pasar',r03,'0')],
 r:(v,c,f)=>{const s=sumSel(f,v);return R(pts(s),[s<5?'Mínima.':s<10?'Leve.':s<15?'Moderada: considerar tratamiento.':'Grave: tratamiento y seguimiento cercano.'],s<10?'ok':s<15?'warn':'risk')}}
});

/* Enlaces a temas */
const LINK={sepsis:['sofa','sirs','pam'],fiebresf:['sirs','duke'],nac:['psi'],pancreatitis:['bisap'],cirrosisamb:['maddrey','gasa'],hepaguda:['maddrey'],ascitis:['gasa'],pbe:['gasa'],tep:['perc','spesi'],scasest:['timi'],faringo:['centor'],ait:['abcd2'],acv:['nihss'],hic:['nihss'],obesidad:['imc','stopbang'],cad:['nacorr'],ehh:['nacorr'],sodio:['nacorr'],anemia:['ganzoni'],glucosala:['insulina'],dm2:['insulina','imc'],bradi:['qtc'],taqui:['qtc'],sincope:['qtc'],disnea:['oxi'],epoc:['oxi'],iot:['oxi','rass'],neutro:['mascc'],anticoag:['t4'],profilaxis:['t4'],transfusion:['cid'],delirium:['cam','rass'],sedoanalgesia:['rass','cam'],ira:['kdigoira','fena'],quemadura:['parkland'],paracetamol:['rumack'],insomnio:['stopbang'],tabaco:['fager'],alcohol:['auditc'],ansiedad:['gad7'],agitacion:['rass'],acv:['nihss','barthel'],delirium:['cam','rass','barthel'],hic:['nihss','barthel']};
for(const t of DZ.TOPICS){const add=LINK[t.id];if(!add)continue;t.calc=[...new Set([...(t.calc||[]),...add.filter(k=>C2[k])])]}
})();
