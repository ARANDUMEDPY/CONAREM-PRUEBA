/* Dosis · tanda 13: chikungunya, leptospirosis, tuberculosis, DM2, dislipemia, hipotiroidismo */
(function(){const{L,N,H,O,C,B,P,fmt}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const PCM=O('Paracetamol','paracetamol','1 g VO c/6–8 h','Máx 4 g/día.',0,'2 comp de 500 mg VO c/8 h');
const HIDO=N('Hidratación oral:','2–3 L/día (agua, SRO, jugos), más si hay fiebre.');

T.push({id:'chik',t:'Chikungunya',s:'Chikungunya',esp:'Infectología',upd:'diciembre de 2026',src:['chik','msp-dengue'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Fiebre alta súbita con poliartralgia intensa,','simétrica, de manos, muñecas y tobillos; a veces artritis, exantema, cefalea, mialgias.'),L('Fase crónica (> 3 meses):','artralgias persistentes o artritis inflamatoria; más en > 40 años y con artropatía previa.'),H('Estudios'),L('PCR (RT-PCR) en los primeros 5–7 días;','IgM después del día 5.'),L('Hemograma:','linfopenia; plaquetas en general normales (si bajan mucho, pensar en dengue).'),H('Grupos de riesgo: internar o controlar de cerca'),L('','> 65 años, recién nacidos, embarazadas al término, comorbilidades descompensadas; signos de alarma: mareo o hipotensión, oliguria, confusión, sangrado.'),H('Diagnóstico diferencial'),L('','Dengue (siempre descartarlo antes de dar AINE), zika, leptospirosis, malaria, artritis reumatoidea, parvovirus.')]),
B('cls','Clasificación',[tb(['Fase','Duración','Manejo'],[['Aguda','Hasta 14 días','Reposo, hidratación, paracetamol; evitar AINE hasta descartar dengue'],['Posaguda','15 días a 3 meses','AINE; corticoide en dosis baja si no responde'],['Crónica','> 3 meses','Reumatología: metotrexato o hidroxicloroquina si es inflamatoria']])]),
B('ori','Orientaciones al prescriptor',[L('Paracetamol en la fase aguda:','no dar AINE ni aspirina hasta descartar dengue.'),L('Mosquitero los primeros 7 días','(evita contagiar al mosquito).'),L('Notificación obligatoria.',''),L('No hay antiviral.','')]),
B('amb','Tratamiento',[
PCM,HIDO,
O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h','Solo descartado el dengue (fase posaguda).',0,'1 comp de 400 mg VO c/8 h'),
O('Naproxeno','naproxeno','500 mg VO c/12 h','Fase posaguda.',0,'1 comp de 500 mg VO c/12 h'),
O('Prednisona','prednisona','10 mg/día VO × 5 días y bajar en 10 días','Artritis posaguda que no responde a AINE.',0,'1 comp de 10 mg VO por la mañana')]),
B('av','Derivar a guardia si',[L('Mareo,','hipotensión, sangrado, vómitos persistentes, oliguria, confusión, o embarazada al término.')],1)]},
err:['AINE antes de descartar dengue.','Corticoide en la fase aguda.','No notificar.','Alta sin pautas de alarma en el anciano.']});

T.push({id:'lepto',t:'Leptospirosis',s:'Leptospirosis',esp:'Infectología',upd:'diciembre de 2026',src:['lepto'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Antecedente'),L('Contacto con agua o barro (inundaciones),','ratas, animales, trabajo rural o en cloacas, 2–30 días antes.'),H('Clínica'),L('Leve:','fiebre súbita, cefalea, mialgias intensas (pantorrillas), sufusión conjuntival (ojos rojos sin secreción).'),L('Grave (Weil):','ictericia, insuficiencia renal (a menudo con potasio normal o bajo), hemorragia pulmonar (hemoptisis, disnea), plaquetopenia, miocarditis.'),H('Estudios'),L('','Hemograma, creatinina, potasio, bilirrubina, transaminasas (poco elevadas), CPK (alta), orina, radiografía de tórax.'),L('Confirmación:','PCR en sangre (primera semana) o serología (IgM ELISA, MAT) después del día 5–7.'),H('Diagnóstico diferencial'),L('','Dengue, hantavirus, hepatitis viral, malaria, sepsis, colangitis.')]),
B('cls','Clasificación',[tb(['Forma','Criterio','Tratamiento'],[['Leve','Sin alarma, tolera VO','Doxiciclina VO 7 días'],['Grave','Ictericia, IRA, sangrado, disnea, hipotensión','Penicilina G o ceftriaxona IV, internar']])]),
B('ori','Orientaciones al prescriptor',[L('Tratar ante la sospecha','sin esperar confirmación.'),L('Hemorragia pulmonar:','alta mortalidad; UTI precoz.'),L('IRA:','suele ser no oligúrica con hipopotasemia; diálisis temprana si hay oliguria.'),L('Jarisch-Herxheimer','posible al iniciar el antibiótico.'),L('Notificación obligatoria.','')]),
B('far','Tratamiento',[
O('Doxiciclina','doxiciclina','100 mg VO c/12 h × 7 días','Leve.',0,'1 comp de 100 mg VO c/12 h'),
O('Ceftriaxona','ceftriaxona','1–2 g IV c/24 h × 7 días','Grave.',0,'1 fco de 1 g IV c/24 h'),
O('Penicilina G sódica','penicilinag','1.500.000 UI IV c/6 h × 7 días','Grave; alternativa.',0,'1.500.000 UI IV c/6 h'),
O('Azitromicina','azitromicina','500 mg VO/día × 3 días','Embarazo o alergia.',0,'1 comp de 500 mg VO/día'),
PCM,
O('Cristaloide','cristaloide','Según volemia; cuidado con la sobrecarga pulmonar','',0,'Ringer 500 mL y reevaluar')]),
B('av','Pedir a enfermería que avise si',[L('Hemoptisis,','disnea o saturación < 94 %, diuresis < 0,5 mL/kg/h, ictericia que aumenta, hipotensión.')],1)]},
err:['Esperar la serología para tratar.','No pedir radiografía de tórax (hemorragia pulmonar).','Reponer potasio de forma automática en la IRA sin medir (suele estar bajo).','No preguntar por exposición.']});

T.push({id:'tbc',t:'Tuberculosis pulmonar',s:'Tuberculosis',esp:'Neumología',upd:'diciembre de 2026',src:['ats-tb'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Sospecha'),L('Tos > 2 semanas','con o sin fiebre, sudoración nocturna, pérdida de peso, hemoptisis. Mayor riesgo: VIH, diabetes, privación de libertad, desnutrición, contactos, población indígena.'),H('Estudios'),L('Esputo:','prueba molecular rápida (Xpert MTB/RIF: detecta resistencia a rifampicina), baciloscopía × 2 y cultivo.'),L('Radiografía de tórax:','infiltrados apicales, cavitación, adenopatías, derrame.'),L('VIH a todos;','glucemia, función hepática y renal basal, agudeza visual (etambutol).'),H('Diagnóstico diferencial'),L('','Neumonía de lenta resolución, cáncer de pulmón, micosis (paracoccidioidomicosis, histoplasmosis), micobacterias no tuberculosas, absceso pulmonar.')]),
B('cls','Clasificación',[tb(['Esquema (sensible)','Fase intensiva','Continuación'],[['Estándar','2 meses HRZE','4 meses HR'],['4 meses (≥ 12 años, ATS 2025)','2 meses HPZM (rifapentina + moxifloxacino)','2 meses HPM'],['Resistencia a rifampicina','Esquemas con bedaquilina, pretomanid y linezolid','Por el programa']],'H isoniazida, R rifampicina, Z pirazinamida, E etambutol, P rifapentina, M moxifloxacino.')]),
B('ori','Orientaciones al prescriptor',[L('Notificar y derivar al Programa Nacional de TB','(provee la medicación y el tratamiento observado).'),L('Aislamiento respiratorio','las primeras 2 semanas o hasta negativizar.'),L('Estudiar a los contactos.',''),L('Piridoxina','en diabetes, VIH, alcoholismo, desnutrición, embarazo.'),L('Hepatotoxicidad:','suspender si las transaminasas superan 3 veces el normal con síntomas o 5 veces sin síntomas.')]),
B('amb','Tratamiento',[
O('HRZE (dosis fija combinada)','hrze','Según peso, una toma diaria en ayunas','Fase intensiva 2 meses, luego HR 4 meses.',0,c=>(c.w<55?'3':c.w<=70?'4':'5')+' comp/día en ayunas (verificar presentación)'),
N('Piridoxina 25–50 mg/día','con isoniazida en grupos de riesgo.'),
N('Controles:','baciloscopía al 2.º, 5.º y 6.º mes; transaminasas si hay síntomas o riesgo; agudeza visual mensual.')]),
B('av','Derivar a guardia si',[L('Hemoptisis importante,','disnea, ictericia, vómitos o rash con la medicación.')],1)]},
err:['No pedir VIH.','Iniciar sin estudiar resistencia (prueba molecular).','No notificar ni estudiar contactos.','No avisar de la interacción de rifampicina con anticonceptivos.']});

T.push({id:'dm2',t:'Diabetes tipo 2',s:'Diabetes tipo 2',esp:'Endocrinología',upd:'diciembre de 2026',src:['ada-26'],nuevo:1,calc:['clcr'],
sc:{consultorio:[
B('dx','Diagnóstico',[H('Criterios (ADA)'),L('Uno de:','glucemia en ayunas ≥ 126 mg/dL, HbA1c ≥ 6,5 %, glucemia a las 2 h de 75 g ≥ 200, o glucemia ≥ 200 con síntomas. Confirmar con una segunda prueba si no hay síntomas.'),L('Prediabetes:','ayunas 100–125, HbA1c 5,7–6,4 %.'),H('Evaluación inicial'),L('','HbA1c, perfil lipídico, creatinina con filtrado, albuminuria (índice albúmina/creatinina), hepatograma, TSH si hay sospecha, ECG, fondo de ojo, examen de pies (monofilamento y pulsos).'),H('Diagnóstico diferencial'),L('','DM1 o LADA (delgado, cetosis, autoanticuerpos), diabetes secundaria (corticoides, pancreatitis, Cushing), MODY.')]),
B('cls','Clasificación',[tb(['Situación','Fármaco a priorizar (ADA 2026)'],[['Enfermedad cardiovascular establecida o alto riesgo','Agonista GLP-1 o iSGLT2 con beneficio probado'],['Insuficiencia cardíaca','iSGLT2'],['ERC (filtrado < 60 o albuminuria)','iSGLT2; GLP-1 si no alcanza'],['Obesidad','GLP-1 (semaglutida)'],['Sin lo anterior','Metformina y escalar según meta y costo'],['HbA1c > 10 % o síntomas catabólicos','Insulina']])]),
B('ori','Orientaciones al prescriptor',[L('Meta general HbA1c < 7 %;','< 8 % en ancianos frágiles o con hipoglucemias.'),L('El beneficio cardiorrenal','de iSGLT2 y GLP-1 es independiente de la HbA1c.'),L('Estatina a todos','entre 40 y 75 años; PA < 130/80; IECA o ARA2 si hay albuminuria.'),L('Evitar sulfonilureas en ancianos','(hipoglucemia).'),L('Insulina basal:','iniciar 10 UI o 0,1–0,2 UI/kg a la noche y subir 2 UI c/3 días hasta ayunas 80–130.')]),
B('amb','Tratamiento',[
O('Metformina','metformina','500–850 mg con la cena; subir hasta 850 mg c/12 h','',0,'1 comp de 850 mg con la cena'),
O('Dapagliflozina','dapagliflozina','10 mg/día','ERC, IC o enfermedad CV. Iniciar si ClCr ≥ 25.',0,'1 comp de 10 mg/día'),
O('Semaglutida','semaglutida','0,25 mg SC semanal × 4 semanas, luego 0,5–1 mg','Obesidad o enfermedad CV.',0,'0,25 mg SC una vez por semana'),
O('Sitagliptina','sitagliptina','100 mg/día (ajustar al filtrado)','Sin hipoglucemia; neutra en peso.',0,'1 comp de 100 mg/día'),
O('Glimepirida','glimepirida','1–4 mg con el desayuno','Barata; riesgo de hipoglucemia.',0,'¼–1 comp de 4 mg con el desayuno'),
O('Insulina NPH','nph','0,1–0,2 UI/kg a la noche','Titular por glucemia de ayunas.',1,c=>fmt(c.w*0.1)+'–'+fmt(c.w*0.2)+' UI SC a las 22 h'),
O('Insulina glargina','glargina','0,1–0,2 UI/kg/día','Menos hipoglucemia nocturna.',1,c=>fmt(c.w*0.1)+'–'+fmt(c.w*0.2)+' UI SC/día'),
O('Atorvastatina','atorvastatina','20–40 mg/día (80 si hay enfermedad CV)','',0,'1 comp de 40 mg a la noche'),
N('Plan:','alimentación, 150 min/semana de actividad física, educación en autocontrol, vacunas (gripe, neumococo, hepatitis B).')])]},
err:['No pedir albuminuria.','Metformina con filtrado < 30.','Sulfonilurea en anciano frágil.','Retrasar la insulina con HbA1c > 10 %.','No examinar los pies.']});

T.push({id:'dislipemia',t:'Dislipemia y riesgo cardiovascular',s:'Dislipemia',esp:'Cardiología',upd:'diciembre de 2026',src:['esc-lip','acc-lip26'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Perfil lipídico'),L('','Colesterol total, HDL, triglicéridos, LDL (calculado o directo). No hace falta ayuno salvo triglicéridos > 400.'),L('Lp(a) una vez en la vida','(riesgo genético).'),H('Causas secundarias'),L('','Hipotiroidismo, diabetes, síndrome nefrótico, colestasis, alcohol, fármacos (corticoides, antirretrovirales, tiazidas, isotretinoína).'),L('LDL ≥ 190 mg/dL:','pensar en hipercolesterolemia familiar (xantomas, antecedentes familiares de IAM precoz).')]),
B('cls','Clasificación',[tb(['Riesgo (ESC 2019)','Ejemplos','Meta de LDL (mg/dL)'],[['Muy alto','Enfermedad CV establecida; diabetes con daño de órgano; ERC con filtrado < 30','< 55 y reducción ≥ 50 %'],['Alto','Diabetes sin daño de órgano > 10 años; ERC 30–59; LDL ≥ 190','< 70 y reducción ≥ 50 %'],['Moderado','Diabetes joven < 10 años sin otros factores','< 100'],['Bajo','Sin factores','< 116']],'La guía ACC/AHA 2026 reemplaza a la de 2018: vuelve a usar metas de LDL, no-HDL y apoB según el riesgo, calcula el riesgo con PREVENT-ASCVD (a 10 y 30 años) y pide Lp(a) al menos una vez. Las metas numéricas de esta tabla siguen siendo las de ESC 2019 hasta la revisión clínica.')]),
B('ori','Orientaciones al prescriptor',[L('Estatina de alta intensidad','en riesgo alto o muy alto; si no alcanza la meta, sumar ezetimiba.'),L('Controlar a las 6–8 semanas','(perfil y transaminasas); CPK solo si hay síntomas musculares.'),L('Triglicéridos > 500–1.000:','riesgo de pancreatitis: dieta, alcohol cero, controlar diabetes, fibrato.'),L('Estatina contraindicada','en el embarazo.')]),
B('amb','Tratamiento',[
O('Atorvastatina','atorvastatina','Alta intensidad 40–80 mg/día; moderada 10–20 mg','',0,'1 comp de 40 mg a la noche'),
O('Rosuvastatina','rosuvastatina','Alta intensidad 20–40 mg/día; moderada 5–10 mg','No está en IPS.',0),
O('Ezetimiba','ezetimiba','10 mg/día','Si no alcanza la meta con estatina. No está en IPS.',0),
N('Medidas:','dieta mediterránea, menos grasas saturadas y ultraprocesados, actividad física, dejar de fumar, bajar de peso.')])]},
err:['No calcular el riesgo antes de decidir.','Estatina de baja intensidad en prevención secundaria.','Suspender la estatina por mialgias sin evaluar.','No buscar hipotiroidismo.']});

T.push({id:'hipotiroidismo',t:'Hipotiroidismo',s:'Hipotiroidismo',esp:'Endocrinología',upd:'diciembre de 2026',src:['ata-hipo'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('','Cansancio, frío, constipación, aumento de peso, piel seca, caída de cabello, bradicardia, menstruaciones abundantes, depresión, deterioro cognitivo.'),H('Laboratorio'),L('Primario:','TSH alta con T4 libre baja.'),L('Subclínico:','TSH alta con T4 libre normal; repetir en 6–12 semanas antes de tratar.'),L('Central:','TSH normal o baja con T4 libre baja (hipófisis).'),L('Anticuerpos anti-TPO:','causa autoinmune (Hashimoto).'),H('Diagnóstico diferencial'),L('','Enfermedad no tiroidea en el paciente grave, fase de recuperación de una tiroiditis, fármacos (amiodarona, litio), depresión.')]),
B('cls','Clasificación',[tb(['Situación','Conducta'],[['TSH ≥ 10','Tratar'],['TSH 4,5–10 con síntomas, anti-TPO+ o deseo de embarazo','Considerar tratar'],['TSH 4,5–10 en > 70 años sin síntomas','Observar'],['Embarazo','Tratar y ajustar (meta TSH < 2,5 en el 1.er trimestre)']])]),
B('ori','Orientaciones al prescriptor',[L('Levotiroxina en ayunas,','30–60 min antes del desayuno, separada 4 h de calcio, hierro e IBP.'),L('Dosis plena 1,6 mcg/kg/día','en jóvenes sanos; empezar con 25–50 mcg en ancianos o cardiópatas.'),L('Control de TSH a las 6–8 semanas','de cada cambio; meta en rango normal.'),L('Embarazo:','aumentar la dosis 25–30 % apenas se confirma.')]),
B('amb','Tratamiento',[
O('Levotiroxina','levotiroxina','1,6 mcg/kg/día (ancianos o cardiópatas: 25–50 mcg y subir)','',0,c=>'≈ '+fmt(Math.round(c.w*1.6/12.5)*12.5)+' mcg/día en ayunas'),
N('Controles:','TSH a las 6–8 semanas, luego anual cuando está estable.')])]},
err:['Tratar el subclínico leve en ancianos.','Dosis plena en cardiópatas.','Tomar la levotiroxina con el desayuno o con calcio.','Medir TSH antes de 6 semanas del ajuste.']});
})();
