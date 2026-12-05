/* Dosis · tanda 10: hemorragia cerebral, HSA, AIT, EHH, hipopotasemia, toxíndromes, arácnidos */
(function(){const{L,N,H,O,C,B,P,fmt}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const PCM=O('Paracetamol','paracetamol','1 g IV o VO c/6 h','Máx 4 g/día.',0,'1 fco de 1 g IV en 15 min c/6 h');
const OND=O('Ondansetrón','ondansetron','4–8 mg IV c/8 h si náuseas o vómitos','',0,'½–1 amp de 8 mg/4 mL IV lento');
const ENOXP=O('Enoxaparina profiláctica','enoxaparina','40 mg SC/día','',0,'1 jeringa de 40 mg SC/día');

T.push({id:'hic',t:'Hemorragia intracerebral',s:'ACV hemorrágico',esp:'Neurología',upd:'diciembre de 2026',src:['aha-hic'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Déficit focal súbito','con cefalea, vómitos, deterioro de la conciencia y PA muy alta: más sugestivo de hemorragia, pero solo la imagen distingue de isquemia.'),H('Estudios inmediatos'),L('TC sin contraste:','confirma, mide el volumen (A×B×C/2) y busca volcado ventricular.'),L('Angio-TC:','si es lobar, < 70 años, sin HTA o con hemorragia subaracnoidea o intraventricular (aneurisma, malformación); el "spot sign" predice crecimiento.'),L('Laboratorio:','hemograma, plaquetas, TP/INR, TTPa, función renal, glucemia; preguntar por anticoagulantes y hora de la última dosis.'),H('Causas'),L('','HTA (ganglios basales, tálamo, protuberancia, cerebelo), angiopatía amiloide (lobar en ancianos), anticoagulación, malformaciones, tumores, cocaína, trombosis venosa.'),H('Diagnóstico diferencial'),L('','ACV isquémico con transformación hemorrágica, tumor sangrante, trombosis venosa cerebral, contusión traumática.')]),
B('cls','Clasificación',[tb(['Puntaje ICH','Puntos'],[['Glasgow 3–4 / 5–12 / 13–15','2 / 1 / 0'],['Volumen ≥ 30 mL','1'],['Volcado ventricular','1'],['Origen infratentorial','1'],['Edad ≥ 80 años','1']],'Mortalidad a 30 días: 0 pts ≈ 0 %, 1 ≈ 13 %, 2 ≈ 26 %, 3 ≈ 72 %, 4 ≈ 97 %, 5 ≈ 100 %. Útil para comunicar, no para limitar el tratamiento inicial.')]),
B('ori','Orientaciones al prescriptor',[L('PA sistólica objetivo 140 mmHg','(rango 130–150) en la primera hora si llega con 150–220; evitar < 130 y descensos bruscos (AHA 2022).'),L('Revertir la anticoagulación ya:','no esperar al laboratorio si se sabe que toma.'),L('Sin transfusión de plaquetas','en usuarios de antiagregantes salvo cirugía.'),L('Sin anticonvulsivantes profilácticos.',''),L('Neurocirugía:','hemorragia cerebelosa > 3 cm, deterioro o hidrocefalia.'),L('Compresión neumática','desde el ingreso; heparina profiláctica a las 24–48 h si está estable.')]),
B('far','Tratamiento',[
H('Presión arterial'),
O('Labetalol','labetalol','10–20 mg IV en 2 min; repetir c/10 min (máx 300 mg)','Luego infusión 0,5–2 mg/min.',1,'½–1 amp de 20 mg IV lento'),
O('Nitroprusiato','nitroprusiato','0,3–0,5 mcg/kg/min, titular','Si no responde a labetalol.',1),
H('Revertir anticoagulación'),
O('Complejo protrombínico','ccp','Warfarina: 25–50 UI/kg según INR. Anti-Xa: 50 UI/kg','Objetivo INR < 1,3.',1,c=>'INR 2–4: '+fmt(c.w*25)+' UI IV'),
O('Vitamina K','vitk','10 mg IV lento','Siempre con warfarina, junto al complejo.',0,'1 amp de 10 mg en 50 mL SF en 20 min'),
N('Dabigatrán:','idarucizumab 5 g IV (no está en IPS); si no hay, complejo protrombínico 50 UI/kg.'),
N('Heparina no fraccionada:','protamina 1 mg por cada 100 UI recibidas en las últimas 2–3 h.'),
H('Soporte'),PCM,OND,
N('Glucemia 140–180 mg/dL;','normotermia; cabecera a 30°; Na normal (SF, sin soluciones hipotónicas).')]),
B('av','Pedir a enfermería que avise si',[L('Cae ≥ 2 puntos el Glasgow,','anisocoria, PA > 160 o < 120, vómitos o convulsión.')],1)],
sala:[B('pl','Planilla (UTI o unidad de ACV)',[P([
['Dieta','Ayuno hasta evaluar la deglución; luego según tolerancia.'],
['Control de signos vitales','Monitor; PA c/15 min hasta estabilizar, luego c/1 h. Glasgow y pupilas c/1 h.'],
['Hidratación','SF 0,9 % 1.500–2.000 mL/día.'],
['Medicación',['Labetalol según PA (objetivo PAS 140).','Paracetamol 1 g IV c/6 h si dolor o fiebre.','Ondansetrón 4 mg IV c/8 h si vómitos.','Omeprazol 40 mg IV/día.']],
['Estudios','TC de control a las 6–24 h o ante deterioro. Laboratorio diario.'],
['Cuidados de enfermería','Cabecera 30°, compresión neumática, prueba de deglución, cambios de decúbito.'],
['Avisar a guardia si','Cae el Glasgow, anisocoria, PA fuera de rango, convulsión.']])])]},
err:['Bajar la PAS por debajo de 130.','Esperar el INR para revertir.','Transfundir plaquetas por antiagregantes.','Anticonvulsivantes profilácticos.','No pedir angio-TC en hemorragia atípica.']});

T.push({id:'hsa',t:'Hemorragia subaracnoidea',s:'HSA',esp:'Neurología',upd:'diciembre de 2026',src:['aha-hsa'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Cefalea en trueno:','"la peor de mi vida", máxima en < 1 min; con vómitos, rigidez de nuca, síncope, convulsión o deterioro de la conciencia.'),L('Cefalea centinela','días antes en un tercio.'),H('Estudios'),L('TC sin contraste:','sensibilidad cercana al 100 % en las primeras 6 h.'),L('Si la TC es negativa y pasaron > 6 h:','punción lumbar (xantocromía, glóbulos rojos que no aclaran) o angio-TC.'),L('Angio-TC:','localiza el aneurisma.'),L('Además:','ECG (cambios de onda T, QT largo), troponina, Na (pérdida de sal cerebral), coagulograma.'),H('Diagnóstico diferencial'),L('','Migraña en trueno, síndrome de vasoconstricción reversible, disección arterial, trombosis venosa, apoplejía hipofisaria, crisis hipertensiva.')]),
B('cls','Clasificación',[tb(['Hunt y Hess','Clínica'],[['I','Asintomático o cefalea leve'],['II','Cefalea intensa, rigidez, sin déficit salvo par craneal'],['III','Somnolencia, confusión o déficit leve'],['IV','Estupor, hemiparesia'],['V','Coma, descerebración']]),tb(['Fisher modificada','TC','Riesgo de vasoespasmo'],[['1','Fina, sin sangre intraventricular','Bajo'],['2','Fina, con intraventricular','Moderado'],['3','Gruesa, sin intraventricular','Alto'],['4','Gruesa, con intraventricular','Muy alto']])]),
B('ori','Orientaciones al prescriptor',[L('Asegurar el aneurisma (clip o coil)','lo antes posible, idealmente < 24 h: derivar a centro neuroquirúrgico.'),L('PAS < 160','hasta asegurar el aneurisma.'),L('Nimodipina a todos','× 21 días (mejora el pronóstico).'),L('Euvolemia;','evitar hipovolemia e hiponatremia.'),L('Vasoespasmo (días 3–14):','deterioro neurológico nuevo; Doppler transcraneal.'),L('Hidrocefalia aguda:','derivación ventricular externa.')]),
B('far','Tratamiento',[
O('Nimodipina','nimodipina','60 mg VO o SNG c/4 h × 21 días','Si baja la PA: 30 mg c/2 h.',0,'1 comp de 60 mg c/4 h'),
O('Labetalol','labetalol','10–20 mg IV, repetir c/10 min','PAS objetivo < 160.',1,'½–1 amp de 20 mg IV lento'),
O('Paracetamol','paracetamol','1 g IV c/6 h','',0,'1 fco de 1 g IV c/6 h'),
O('Morfina','morfina','2–4 mg IV c/4 h si el dolor persiste','Vigilar la conciencia.',1,'1 amp de 10 mg en 9 mL SF: 2–4 mL IV'),
OND,
O('Levetiracetam','levetiracetam','500–1.000 mg IV c/12 h solo si convulsionó','Sin profilaxis de rutina.',0,'1 fco de 500 mg en 100 mL SF en 15 min'),
N('Reversión de anticoagulantes:','igual que en hemorragia intracerebral.')]),
B('av','Pedir a enfermería que avise si',[L('Cae el Glasgow,','déficit nuevo, PAS > 160, Na < 135, diuresis > 250 mL/h, convulsión.')],1)],
sala:[B('pl','Planilla (UTI)',[P([
['Dieta','Ayuno hasta evaluar la deglución.'],
['Control de signos vitales','Monitor; Glasgow y pupilas c/1 h.'],
['Hidratación','SF 0,9 % 30 mL/kg/día; balance para euvolemia.'],
['Medicación',['Nimodipina 60 mg c/4 h por SNG o VO × 21 días.','Paracetamol 1 g IV c/6 h.','Ondansetrón 4 mg IV c/8 h si vómitos.','Laxante (bisacodilo) para evitar pujos.']],
['Estudios','Na diario, Doppler transcraneal si disponible.'],
['Cuidados de enfermería','Reposo, cabecera 30°, ambiente tranquilo, compresión neumática.'],
['Avisar a guardia si','Deterioro neurológico, PAS > 160, Na < 135, convulsión.']])])]},
err:['No hacer punción lumbar si la TC es negativa y pasaron > 6 h.','Olvidar la nimodipina.','Restricción hídrica en la hiponatremia de la HSA.','Atribuir la cefalea en trueno a migraña sin descartar.']});

T.push({id:'ait',t:'Ataque isquémico transitorio',s:'AIT',esp:'Neurología',upd:'diciembre de 2026',src:['aha-ait'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Déficit focal súbito que resuelve por completo','(habitualmente < 1 h) sin infarto en la imagen.'),L('Síntomas típicos:','debilidad o adormecimiento de un lado, alteración del habla, amaurosis fugaz, hemianopsia.'),L('Atípicos (no son AIT aislados):','mareo, síncope, confusión, amnesia, síntomas positivos que avanzan (migraña, convulsión).'),H('Estudios (en < 24–48 h)'),L('RM con difusión','(o TC si no hay), angio-TC o Doppler de vasos de cuello, ECG y Holter (fibrilación auricular), ecocardiograma, glucemia, HbA1c, perfil lipídico.'),H('Diagnóstico diferencial'),L('','Hipoglucemia, convulsión con parálisis de Todd, migraña con aura, síncope, vértigo periférico, compresión nerviosa.')]),
B('cls','Clasificación',[tb(['ABCD²','Puntos'],[['Edad ≥ 60','1'],['PA ≥ 140/90','1'],['Clínica: debilidad unilateral / habla sin debilidad','2 / 1'],['Duración ≥ 60 / 10–59 min','2 / 1'],['Diabetes','1']],'0–3 bajo, 4–5 moderado, 6–7 alto riesgo de ACV a 2 días. Con estenosis carotídea o fibrilación auricular el riesgo es alto con cualquier puntaje.')]),
B('ori','Orientaciones al prescriptor',[L('Es una urgencia:','el riesgo de ACV es máximo en las primeras 48 h.'),L('Doble antiagregación 21 días','(AAS + clopidogrel) si ABCD² ≥ 4 o NIHSS ≤ 3, sin indicación de anticoagular; luego un solo antiagregante (AHA 2021).'),L('Con fibrilación auricular:','anticoagular.'),L('Estenosis carotídea sintomática 70–99 %:','endarterectomía en < 2 semanas.'),L('Internar','si ABCD² ≥ 3 o no se puede completar el estudio en 48 h.')]),
B('far','Tratamiento',[
O('Ácido acetilsalicílico','aas','Carga 160–325 mg, luego 75–100 mg/día','',0,'1 comp de 100 mg VO/día'),
O('Clopidogrel','clopidogrel','Carga 300–600 mg, luego 75 mg/día × 21 días','Con AAS en alto riesgo.',0,'4 comp de 75 mg VO (carga), luego 1/día'),
O('Atorvastatina','atorvastatina','40–80 mg VO/día','Objetivo LDL < 70 mg/dL.',0,'1 comp de 40 mg VO a la noche'),
N('Presión arterial:','iniciar o ajustar antihipertensivos tras las primeras 24 h; objetivo < 130/80.')])],
consultorio:[B('amb','Seguimiento',[N('Control a la semana','con todos los estudios.'),N('Prevención:','dejar de fumar, actividad física, dieta mediterránea, control de diabetes.'),N('Educación:','ante síntomas nuevos, consultar de inmediato (ventana de trombólisis).')])]},
err:['Mandar a la casa sin estudio vascular.','No buscar fibrilación auricular.','Doble antiagregación por más de 90 días.','Etiquetar como AIT un mareo aislado.']});

T.push({id:'ehh',t:'Estado hiperosmolar hiperglucémico',s:'Estado hiperosmolar',esp:'Endocrinología',upd:'diciembre de 2026',src:['ada-hc2'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Criterios (consenso 2024)'),L('Glucemia ≥ 600 mg/dL,','osmolalidad efectiva > 300 mOsm/kg (2 × Na + glucemia/18), sin cetoacidosis importante (pH ≥ 7,30, HCO₃ ≥ 15, cetonemia < 3 mmol/L).'),L('Clínica:','días de poliuria y polidipsia, deshidratación grave, alteración de la conciencia (proporcional a la osmolalidad), a veces convulsiones o déficit focal.'),H('Estudios'),L('','Glucemia, electrolitos, creatinina, gasometría, cetonemia, osmolalidad, hemograma, orina, ECG, cultivos y radiografía de tórax (buscar desencadenante).'),L('Na corregido:','Na + 1,6 × (glucemia − 100)/100.'),H('Desencadenantes'),L('','Infección (la más frecuente), ACV, IAM, fármacos (corticoides, tiazidas, antipsicóticos), abandono del tratamiento.'),H('Diagnóstico diferencial'),L('','Cetoacidosis (puede coexistir: estado mixto), ACV, sepsis, intoxicaciones.')]),
B('cls','Clasificación',[tb(['','Cetoacidosis','Hiperosmolar'],[['Glucemia','≥ 200 (o diabetes conocida)','≥ 600'],['pH','< 7,30','≥ 7,30'],['Cetonemia','≥ 3 mmol/L','< 3'],['Osmolalidad efectiva','Variable','> 300'],['Déficit de agua','≈ 6 L','≈ 9 L']])]),
B('ori','Orientaciones al prescriptor',[L('El tratamiento principal es el líquido:','con hidratación sola baja la glucemia.'),L('Insulina en dosis baja','(0,05 U/kg/h) solo cuando la glucemia deja de bajar con líquidos, salvo cetonemia ≥ 1,5 (consenso 2024).'),L('Bajar la osmolalidad despacio:','3–8 mOsm/kg/h; glucemia 50–75 mg/dL/h (edema cerebral, mielinólisis).'),L('Potasio:','reponer si K < 5,0; no iniciar insulina si K < 3,5.'),L('Tromboprofilaxis','(alto riesgo trombótico).')]),
B('far','Tratamiento',[
O('Solución fisiológica 0,9 %','cristaloide','1.000–1.500 mL en la 1.ª hora, luego 250–500 mL/h según balance','Cambiar a 0,45 % si el Na corregido sube. Agregar dextrosa al 5 % cuando la glucemia < 300.',0,c=>'SF 1.000 mL en 1 h, luego '+fmt(c.w*4)+'–'+fmt(c.w*7)+' mL/h'),
O('Insulina regular IV','insulina','0,05 U/kg/h','Cuando la glucemia no baja con líquidos. Objetivo 200–300 mg/dL hasta que mejore la conciencia.',1,c=>fmt(c.w*0.05,1)+' U/h (insulina 100 U en 100 mL SF = 1 U/mL → '+fmt(c.w*0.05,1)+' mL/h)'),
O('Cloruro de potasio','kcl','20–40 mEq por litro de suero si K 3,5–5,0','K < 3,5: reponer antes de la insulina.',1,'20 mEq en cada frasco de 1.000 mL'),
ENOXP]),
B('av','Pedir a enfermería que avise si',[L('Glucemia < 200 o baja > 100 mg/dL/h,','K < 3,5 o > 5,5, diuresis < 0,5 mL/kg/h, empeora la conciencia o convulsiona.')],1)],
sala:[B('pl','Planilla (UTI o intermedia)',[P([
['Dieta','Ayuno hasta mejorar la conciencia.'],
['Control de signos vitales','Monitor; glucemia capilar c/1 h; Glasgow c/2 h.'],
['Hidratación','SF 0,9 % según balance; dextrosa 5 % al llegar a 300 mg/dL.'],
['Medicación',['Insulina regular en infusión 0,05 U/kg/h según glucemia.','KCl 20–40 mEq/L según potasio.','Enoxaparina 40 mg SC/día.']],
['Estudios','Electrolitos y osmolalidad c/2–4 h; gasometría y cetonemia según evolución.'],
['Cuidados de enfermería','Balance hídrico estricto, sonda vesical si no se puede medir la diuresis.'],
['Avisar a guardia si','Glucemia < 200 o caída > 100/h, K fuera de rango, deterioro neurológico.']])])]},
err:['Insulina antes de hidratar.','Bajar la glucemia demasiado rápido.','Iniciar insulina con K < 3,5.','No buscar la infección desencadenante.','Olvidar la tromboprofilaxis.']});

T.push({id:'hipok',t:'Hipopotasemia',s:'Hipopotasemia',esp:'Nefrología',upd:'diciembre de 2026',src:['hipok'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('K < 3,5 mEq/L.','Debilidad, calambres, íleo, rabdomiólisis; arritmias (más en cardiópatas y con digoxina).'),L('ECG:','onda T aplanada, onda U, ST descendido, QT largo, extrasístoles, torsade de pointes.'),H('Causas'),L('Pérdida renal:','diuréticos, vómitos (alcalosis), hiperaldosteronismo, hipomagnesemia, acidosis tubular.'),L('Pérdida digestiva:','diarrea, laxantes, fístulas.'),L('Redistribución:','insulina, salbutamol, alcalosis, tirotoxicosis.'),H('Estudios'),L('','Mg (siempre), gasometría, creatinina, glucemia, ECG; K en orina (< 20 mEq/día o < 13 mEq/g creatinina = pérdida extrarrenal).')]),
B('cls','Clasificación',[tb(['Gravedad','K (mEq/L)','Conducta'],[['Leve','3,0–3,4','Oral'],['Moderada','2,5–2,9','Oral; IV si no tolera o hay síntomas'],['Grave','< 2,5 o con síntomas o ECG alterado','IV con monitor']])]),
B('ori','Orientaciones al prescriptor',[L('Cada 10 mEq suben el K ≈ 0,1 mEq/L','(el déficit total es grande: K 3,0 ≈ 200–400 mEq).'),L('Por vía periférica:','máx 10–20 mEq/h y 40 mEq/L. Más rápido solo por vía central con monitor.'),L('Diluir en SF,','no en dextrosa (la insulina empeora el K).'),L('Corregir el magnesio:','si no, el K no sube.'),L('Vía oral preferida','si tolera y no es grave.')]),
B('far','Tratamiento',[
O('Cloruro de potasio IV','kcl','10–20 mEq/h','Grave: monitor y control de K c/2–4 h.',1,'20 mEq en 500 mL SF a 250 mL/h (10 mEq/h)'),
O('Potasio oral','kor','40–100 mEq/día en 2–4 tomas','Leve o moderada.',0,'Según la presentación disponible; controlar K a las 24–48 h'),
O('Sulfato de magnesio','magnesio','2 g IV en 1 h si Mg bajo o arritmia','',0,'1 amp de 2 g en 100 mL SF en 1 h'),
O('Espironolactona','espironolactona','25–50 mg VO/día','Si hay pérdida renal persistente (diuréticos, hiperaldosteronismo).',0,'1 comp de 25 mg VO/día')]),
B('av','Pedir a enfermería que avise si',[L('Arritmia,','debilidad que progresa, dolor o ardor en la vía periférica, K < 3,0 en el control.')],1)]},
err:['Potasio en bolo.','No medir magnesio.','Diluir en dextrosa.','Reponer rápido por vía periférica.']});

T.push({id:'toxi',t:'Intoxicaciones: abordaje y toxíndromes',s:'Toxíndromes',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['aha-tox'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Abordaje inicial'),L('ABC primero,','glucemia capilar siempre, ECG (QRS, QT), temperatura.'),L('Historia:','qué, cuánto, cuándo, por qué vía, con qué más (alcohol), intención.'),L('Laboratorio:','electrolitos con anión GAP, gasometría, creatinina, CPK, hepatograma; paracetamol y salicilatos en toda ingesta intencional; test de embarazo.'),L('Osmolar GAP > 10:','pensar en metanol o etilenglicol.'),H('Diagnóstico diferencial'),L('','Hipoglucemia, sepsis, meningitis, ACV, TEC, trastornos metabólicos, golpe de calor.')]),
B('cls','Clasificación',[tb(['Toxíndrome','Signos','Ejemplos'],[['Simpaticomimético','Taquicardia, HTA, hipertermia, midriasis, sudoración, agitación','Cocaína, anfetaminas'],['Anticolinérgico','Taquicardia, hipertermia, midriasis, piel seca y roja, retención urinaria, delirio','Antihistamínicos, antidepresivos tricíclicos, atropina'],['Colinérgico','Bradicardia, miosis, sialorrea, broncorrea, vómitos, diarrea, fasciculaciones','Organofosforados, carbamatos'],['Opioide','Miosis, bradipnea, depresión de la conciencia','Morfina, fentanilo, tramadol'],['Sedante-hipnótico','Depresión de la conciencia con signos vitales casi normales','Benzodiazepinas, alcohol'],['Serotoninérgico','Hipertermia, clonus, hiperreflexia, diarrea, agitación','ISRS, tramadol, linezolid']])]),
B('ori','Orientaciones al prescriptor',[L('Carbón activado 1 g/kg (máx 50 g)','si llegó < 1 h y tiene la vía aérea protegida; no en cáusticos, hidrocarburos, alcoholes, hierro o litio.'),L('No inducir el vómito.',''),L('QRS > 100 ms','(antidepresivos tricíclicos y otros bloqueantes de sodio): bicarbonato.'),L('Agitación e hipertermia:','benzodiazepinas y enfriamiento; evitar haloperidol en el anticolinérgico.'),L('Consultar al centro de toxicología.','')]),
B('far','Antídotos principales',[
O('Carbón activado','carbon','1 g/kg VO o SNG, máx 50 g','< 1 h, vía aérea segura.',0,c=>fmt(Math.min(c.w,50))+' g en 250 mL de agua'),
O('Naloxona','naloxona','0,04–0,4 mg IV, repetir hasta respirar','Opioides. No está en IPS.',1),
O('N-acetilcisteína','nac','150 mg/kg IV en 1 h, luego 12,5 mg/kg/h × 4 h y 6,25 mg/kg/h × 16 h','Paracetamol (ver nomograma).',1),
O('Atropina','atropina','1–2 mg IV, duplicar c/5 min hasta secar secreciones','Organofosforados.',1,'2–4 amp de 0,5 mg IV'),
O('Bicarbonato de sodio','bicarbonato','1–2 mEq/kg IV en bolo; repetir hasta QRS < 100 ms','Tricíclicos y bloqueantes de sodio.',1,c=>fmt(c.w)+'–'+fmt(c.w*2)+' mEq IV'),
O('Glucagón','glucagon','3–5 mg IV en bolo, luego 1–5 mg/h','Betabloqueantes.',1),
O('Gluconato de calcio','gluconato','3 g IV (30 mL al 10 %)','Bloqueantes cálcicos; agregar insulina en dosis alta.',1,'3 amp de 10 mL IV en 10 min'),
O('Flumazenil','flumazenil','0,2 mg IV','Casi nunca: puede desencadenar convulsiones en consumidores crónicos.',1),
O('Midazolam','midazolam','2–5 mg IV, repetir','Agitación, convulsiones, simpaticomiméticos.',1,'½–1 amp de 5 mg IV lento')]),
B('av','Pedir a enfermería que avise si',[L('Glasgow ≤ 8,','QRS ancho o arritmia, temperatura > 39 °C, convulsión, saturación < 92 %.')],1)]},
err:['No medir glucemia.','No pedir paracetamol en ingesta intencional.','Carbón activado con la vía aérea no protegida.','Flumazenil de rutina.','Haloperidol en un anticolinérgico.']});

T.push({id:'aracnidos',t:'Picadura de araña y escorpión',s:'Arañas y escorpión',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['nqn-ofid'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Loxosceles (araña de los rincones)'),L('Cutáneo:','picadura poco dolorosa; en 6–24 h placa marmórea (zonas violáceas, pálidas y eritematosas) que puede necrosar.'),L('Cutáneo-visceral (más grave):','fiebre, ictericia, orina oscura (hemólisis), insuficiencia renal en 24–72 h.'),L('Laboratorio:','hemograma, bilirrubina, LDH, creatinina, orina completa (hemoglobinuria).'),H('Latrodectus (viuda negra)'),L('','Dolor que se extiende, contracturas (abdomen en tabla), sudoración, HTA, taquicardia, priapismo.'),H('Phoneutria (araña de las bananas)'),L('','Dolor local intenso inmediato; en niños puede dar sialorrea, vómitos, shock.'),H('Escorpión (Tityus)'),L('Local:','dolor intenso, parestesias.'),L('Sistémico:','vómitos (signo de alarma), sudoración, sialorrea, taquicardia o bradicardia, HTA, edema pulmonar, shock. Más grave en niños < 14 años y ancianos.'),L('Estudios en sistémico:','ECG, troponina, glucemia, gasometría, radiografía de tórax.')]),
B('cls','Clasificación',[tb(['Escorpión','Clínica','Conducta'],[['Leve','Solo local','Analgesia, observar 4–6 h (niños)'],['Moderado','Local + vómitos ocasionales, sudoración, taquicardia','Antiveneno 2–3 frascos'],['Grave','Vómitos profusos, edema pulmonar, shock, arritmia','Antiveneno 4–6 frascos, UTI']]),tb(['Loxoscelismo','Clínica','Conducta'],[['Cutáneo leve','Lesión < 3 cm sin necrosis','Sintomático'],['Cutáneo moderado','Placa extensa, necrosis','Antiveneno + prednisona'],['Cutáneo-visceral','Hemólisis, IRA','Antiveneno + prednisona, internar']])]),
B('ori','Orientaciones al prescriptor',[L('Identificar al animal','(foto o el ejemplar) ayuda mucho.'),L('Antiveneno temprano','en escorpionismo moderado-grave y loxoscelismo extenso o visceral; pedir al programa de animales ponzoñosos del Ministerio de Salud.'),L('Dolor local intenso','(escorpión, Phoneutria): infiltrar lidocaína 2 % sin epinefrina.'),L('Antitetánica','según esquema.'),L('No hacer incisiones ni torniquetes.','')]),
B('far','Tratamiento',[
O('Suero antiescorpiónico','antiescorp','Moderado 2–3 frascos, grave 4–6 IV','Diluido en 100 mL SF en 20–30 min.',1),
O('Suero antiloxoscélico','antiloxo','Según el esquema del programa','Ideal < 24–36 h.',1),
O('Prednisona','prednisona','1 mg/kg/día VO × 5 días','Loxoscelismo moderado a grave.',0,c=>fmt(Math.min(c.w,60))+' mg VO/día'),
O('Suero anti-Latrodectus','antilatro','1–2 frascos IV','Solo en el cuadro grave.',1),
N('Lidocaína 2 % sin epinefrina:','3–4 mL infiltrados en el sitio; repetir hasta 3 veces c/1 h.'),
O('Dipirona','dipirona','1–2 g IV c/6 h','',0,'1 amp de 1 g IV lento'),
O('Diazepam','diazepam','5–10 mg IV','Contracturas por Latrodectus.',1,'½–1 amp de 10 mg IV lento'),
OND,
O('Toxoide tetánico','toxoide','0,5 mL IM según esquema','',0,'0,5 mL IM')]),
B('av','Pedir a enfermería que avise si',[L('Vómitos,','disnea, sudoración profusa, orina oscura, ictericia, FC > 120 o < 50.')],1)]},
err:['Dar de alta a un niño picado por escorpión sin observar.','Esperar a la necrosis para tratar el loxoscelismo.','No controlar hemólisis y función renal.','Torniquete o incisión.']});
})();
