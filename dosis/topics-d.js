/* Dosis · temas nuevos de las guardias paraguayas (2) */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;

T.push({id:'pielo',t:'Pielonefritis e infección urinaria complicada',s:'Pielonefritis',esp:'Infectología',upd:'diciembre de 2026',src:['idsa-itu','idsa-itu-dur'],nuevo:1,calc:['clcr'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Fiebre, dolor lumbar o puño-percusión positiva,','con o sin síntomas urinarios bajos.'),L('Complicada:','varón, embarazo, sonda, obstrucción, litiasis, inmunosupresión o sepsis.'),L('Urocultivo antes del antibiótico','siempre; hemocultivos si está internado.'),L('Ecografía','si hay sepsis, sospecha de obstrucción o no mejora a las 48–72 h.')]),
B('ori','Orientaciones al prescriptor',[L('Elegir según la resistencia local','y los urocultivos previos del paciente.'),L('Riesgo de BLEE:','antibiótico en los últimos 3 meses, internación reciente, sonda o BLEE previo.'),L('Duración:','7 días si mejora, incluidos los varones (IDSA 2025).'),L('Pasar a vía oral','a las 48 h sin fiebre, con el antibiograma.')]),
B('far','Tratamiento empírico IV',[
H('Elegir según la gravedad y el riesgo:'),
O('Ceftriaxona','ceftriaxona','1–2 g IV c/24 h','Sin sepsis y sin riesgo de BLEE.',0,'1–2 frascos de 1 g en 100 mL de SF.'),
O('Ciprofloxacina','ciprofloxacina',c=>c.renal?'400 mg IV c/24 h':'400 mg IV c/12 h','Si la resistencia local a quinolonas es < 10 % o hay alergia grave a betalactámicos. Evitar en el embarazo.'),
O('Piperacilina + tazobactam','piptazo',c=>c.renal?'2,25 g IV c/6 h':'4,5 g IV c/6 h','Con sepsis, sin riesgo de BLEE conocido.',0,'Frasco de 4,5 g en 100 mL; infusión prolongada desde la 2.ª dosis.'),
O('Meropenem','meropenem',c=>c.renal?'500 mg IV c/12 h':'1 g IV c/8 h','Shock séptico o BLEE previo.',true,'1 frasco de 1 g en 100 mL de SF, en 30 min (o 3 h).'),
O('Ertapenem','ertapenem',c=>c.renal?'500 mg IV c/24 h':'1 g IV c/24 h','BLEE sin shock: permite una sola dosis diaria.',0,'1 frasco de 1 g en 50 mL de SF.'),
N('Paso a vía oral, según antibiograma.',''),
O('Ciprofloxacina','ciprofloxacina',c=>c.renal?'500 mg VO c/24 h':'500 mg VO c/12 h','Completar 7 días en total.',0,'1 comprimido de 500 mg.'),
O('Trimetoprima + sulfametoxazol','tmpsmx',c=>c.renal?'160/800 mg VO c/24 h':'160/800 mg VO c/12 h','Solo si es sensible. Completar 7 días.',0,'1 comprimido de 160/800 mg.')]),
B('av','Pedir a enfermería que avise si',[L('PAS < 90,','diuresis < 0,5 mL/kg/h, confusión, fiebre que persiste a las 72 h o dolor que aumenta.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','General; abundante líquido oral si no hay restricción.'],
['Control de signos vitales','PA, FC, temperatura y diuresis c/6 h.'],
['Hidratación','SF 1.500–2.000 mL/día mientras no tome bien por boca.'],
['Medicación',['Antibiótico IV elegido; paso a vía oral a las 48 h sin fiebre.','Paracetamol 1 g c/8 h si fiebre o dolor.','Enoxaparina 40 mg SC c/24 h si está en cama.']],
['Estudios','Urocultivo y hemocultivos, hemograma, PCR, creatinina; ecografía renal y vesical si hay sepsis o no mejora en 48–72 h.'],
['Cuidados de enfermería','Balance hídrico, retirar o cambiar la sonda si la tiene.'],
['Avisar a guardia si','Fiebre a las 72 h, hipotensión, oliguria, dolor que aumenta, hematuria franca.']])])],
consultorio:[B('amb','Pielonefritis no complicada ambulatoria',[
N('Si la resistencia local a quinolonas supera 10 %:','una dosis de ceftriaxona 1 g IV o IM antes de la receta oral.'),
O('Ciprofloxacina','ciprofloxacina','500 mg VO c/12 h, 7 días','',0,'1 comprimido de 500 mg.'),
O('Trimetoprima + sulfametoxazol','tmpsmx','160/800 mg VO c/12 h, 14 días','Solo con antibiograma sensible.',0,'1 comprimido.'),
N('No usar nitrofurantoína','ni fosfomicina: no alcanzan el riñón.'),
N('Control a las 48–72 h;','consultar antes si vomita o empeora.')])]},
err:['Nitrofurantoína para la pielonefritis.','Iniciar antibiótico sin urocultivo.','14 días por costumbre cuando 7 alcanzan.','No buscar obstrucción en la sepsis urinaria.']});

T.push({id:'celulitis',t:'Celulitis y erisipela',s:'Celulitis',esp:'Infectología',upd:'diciembre de 2026',src:['idsa-ppt'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[L('Placa roja, caliente, dolorosa,','unilateral, de bordes difusos (erisipela: bordes netos y sobreelevados).'),L('Purulenta o no:','si hay absceso, el tratamiento principal es drenar.'),L('Descartar:','TVP, estasis venosa (suele ser bilateral), gota, dermatitis de contacto.'),L('Fascitis necrotizante:','dolor desproporcionado, ampollas violáceas, crepitación, anestesia de la piel o sepsis: cirugía de urgencia.')]),
B('ori','Orientaciones al prescriptor',[L('No purulenta:','cubrir estreptococo. No hace falta cubrir SARM de rutina.'),L('Duración:','5 días; prolongar solo si no mejora.'),L('Tratar la puerta de entrada:','tiña interdigital, úlceras, fisuras.'),L('Marcar el borde con lapicera','para seguir la evolución.')]),
B('far','Tratamiento',[
N('Leve, sin signos sistémicos (ambulatorio).',''),H('Elegir una de las opciones:'),
O('Cefalexina','cefalexina','500 mg VO c/6 h, 5 días','',0,'1 cápsula de 500 mg.'),
O('Amoxicilina','amoxicilina','500 mg–1 g VO c/8 h, 5 días','Buena opción en la erisipela.',0,'1–2 comprimidos de 500 mg.'),
O('Clindamicina','clindamicina','300–450 mg VO c/6–8 h','Si hay alergia grave a penicilina. En IPS solo hay IV.'),
N('Moderada, con signos sistémicos (internar).',''),H('Elegir una de las opciones:'),
O('Cefazolina','cefazolina',c=>c.renal?'1 g IV c/12–24 h':'1–2 g IV c/8 h','',0,'1–2 frascos de 1 g en 100 mL de SF.'),
O('Ceftriaxona','ceftriaxona','1–2 g IV c/24 h','',0,'1–2 frascos de 1 g.'),
O('Clindamicina','clindamicina','600 mg IV c/8 h','Alergia a betalactámicos.',0,'1 ampolla de 600 mg en 100 mL de SF, en 30 min.'),
N('Grave o sospecha de fascitis (cirugía ya).',''),
O('Vancomicina + piperacilina-tazobactam','vancomicina',c=>'Vancomicina '+fmt(Math.round(c.w*25/250)*250)+' mg de carga + piperacilina-tazobactam 4,5 g c/6 h','Agregar clindamicina 900 mg IV c/8 h si se sospecha estreptococo o fascitis (inhibe toxinas).',true),
N('Absceso:','drenaje; agregar TMP-SMX 160/800 mg c/12 h o doxiciclina 100 mg c/12 h si hay signos sistémicos o inmunosupresión.')]),
B('av','Pedir a enfermería que avise si',[L('El eritema avanza','más allá de la marca, dolor desproporcionado, ampollas violáceas, crepitación, hipotensión o confusión.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','General (para diabéticos, la indicada).'],
['Control de signos vitales','PA, FC y temperatura c/6 h.'],
['Hidratación','Vía oral; SF si no tolera.'],
['Medicación',['Cefazolina 1–2 g IV c/8 h (o la opción elegida); pasar a cefalexina oral al mejorar.','Paracetamol 1 g c/8 h si dolor o fiebre.','Enoxaparina 40 mg SC c/24 h si está en cama.','Tratar la tiña interdigital si la hay.']],
['Estudios','Hemograma, PCR, glucemia, creatinina, CK; hemocultivos si hay fiebre alta o inmunosupresión; ecografía si se sospecha absceso o TVP.'],
['Cuidados de enfermería','Miembro elevado, marcar el borde del eritema c/24 h, curación de la puerta de entrada.'],
['Avisar a guardia si','Eritema que supera la marca, ampollas, necrosis, dolor que aumenta, fiebre a las 72 h.']])])]},
err:['Cubrir SARM en toda celulitis no purulenta.','Antibiótico 10–14 días por costumbre.','No elevar el miembro.','Confundir la estasis venosa bilateral con celulitis.']});

T.push({id:'hipogli',t:'Hipoglucemia en adultos',s:'Hipoglucemia',esp:'Endocrinología',upd:'diciembre de 2026',src:['ada-soc'],nuevo:1,
sc:{guardia:[
B('dx','Niveles',[L('Nivel 1:','glucemia < 70 mg/dL.'),L('Nivel 2:','< 54 mg/dL.'),L('Nivel 3 (grave):','alteración de la conciencia que requiere ayuda de otro, con cualquier valor.'),L('Buscar la causa:','insulina, sulfonilureas, alcohol, ayuno, insuficiencia renal o hepática, sepsis.')]),
B('ori','Orientaciones al prescriptor',[L('Regla del 15:','15–20 g de glucosa, medir a los 15 min, repetir si sigue < 70.'),L('Sulfonilureas:','la hipoglucemia recurre hasta 24–72 h: internar.'),L('Tiamina antes de la glucosa','en alcohólicos o desnutridos.')]),
B('far','Tratamiento',[
N('Consciente y puede tragar.',''),
O('Glucosa oral','dextrosa','15–20 g VO','Repetir a los 15 min si sigue < 70; luego una colación con hidratos.',0,'4 cucharaditas de azúcar en agua, o 150–200 mL de jugo o gaseosa común.'),
N('No puede tragar o nivel 3.',''),H('Elegir según el acceso:'),
O('Dextrosa IV','dextrosa','25 g IV','Medir a los 15 min; seguir con D10 % a 100 mL/h si la causa persiste.',0,'50 mL de D50 % por vena gruesa, o 250 mL de D10 % en 15 min.'),
O('Glucagón','glucagon','1 mg IM o SC','Si no hay vía. Menos útil en alcohólicos o desnutridos. No está en IPS.'),
N('Por sulfonilureas, si recurre.',''),
O('Octreotida','octreotida','50 mcg SC c/6–8 h','Disminuye la liberación de insulina.',0,'Media ampolla de 0,1 mg.'),
N('Alcoholismo o desnutrición:','tiamina 100 mg IV antes de la glucosa.')]),
B('av','Pedir a enfermería que avise si',[L('Glucemia < 70','en 2 controles seguidos, deterioro de la conciencia o convulsión.')],1)],
sala:[B('pl','Planilla de observación (sulfonilureas o insulina de acción larga)',[P([
['Dieta','General con colaciones c/3 h si está consciente.'],
['Control de signos vitales','Glucemia capilar cada hora las primeras 6 h, luego c/2–4 h hasta 24 h estable sin dextrosa.'],
['Hidratación','D10 % a 100 mL/h; ajustar a la glucemia (meta 100–180 mg/dL).'],
['Medicación',['Suspender la sulfonilurea o ajustar la insulina.','Octreotida 50 mcg SC c/6–8 h si recurre con sulfonilurea.','Tiamina si alcoholismo.']],
['Estudios','Creatinina, función hepática, electrolitos; cortisol si no hay causa clara.'],
['Cuidados de enfermería','Glucemia capilar según esquema, vigilar sudoración, temblor o confusión.'],
['Avisar a guardia si','Glucemia < 70, confusión, convulsión.']])])],
consultorio:[B('amb','Prevenir el siguiente episodio',[N('Revisar el esquema:','preferir fármacos sin riesgo de hipoglucemia en ancianos y en ERC; evitar la glibenclamida.'),N('Enseñar la regla del 15','al paciente y la familia.'),N('Metas menos estrictas','(HbA1c < 8 %) si hay hipoglucemias repetidas o no las percibe.')])]},
err:['Dar el alta tras corregir una hipoglucemia por sulfonilurea.','Glucosa sin tiamina en el alcohólico.','No buscar la causa ni ajustar el tratamiento.','Usar solo glucagón en el desnutrido.']});

T.push({id:'fa',t:'Fibrilación auricular',s:'Fibrilación auricular',esp:'Cardiología',upd:'diciembre de 2026',src:['esc-fa'],nuevo:1,calc:['cha','clcr'],
sc:{guardia:[
B('dx','Evaluación',[L('Inestable:','hipotensión, shock, edema pulmonar, isquemia o síncope: cardioversión eléctrica sincronizada.'),L('Tiempo de evolución:','menos de 24–48 h o desconocido.'),L('Buscar desencadenantes:','infección, hipertiroidismo, alcohol, isquemia, embolia pulmonar, valvulopatía.'),L('Riesgo embólico:','CHA₂DS₂-VA (la ESC 2024 ya no suma el sexo femenino).')]),
B('ori','Orientaciones al prescriptor',[L('Control de frecuencia:','meta inicial FC < 110 en reposo.'),L('Cardioversión:','solo si lleva menos de 24 h, o tras 3 semanas anticoagulado, o con ecocardiograma transesofágico sin trombo. Se puede esperar hasta 48 h a ver si revierte sola.'),L('Anticoagular','con CHA₂DS₂-VA ≥ 2 (ESC, clase I); considerar con 1.')]),
B('far','Tratamiento',[
N('Control de frecuencia.',''),H('Elegir según la FEVI:'),
O('Betabloqueante','carvedilol','Carvedilol 6,25 mg VO c/12 h','Cualquier FEVI. Metoprolol 2,5–5 mg IV si está disponible.',0,'Medio comprimido de 12,5 mg.','ESC clase I'),
O('Diltiazem','diltiazem','60 mg VO c/8 h','Solo si FEVI > 40 %. En IPS no hay IV.',0,'1 comprimido de 60 mg.','ESC clase I'),
O('Digoxina','digoxina',c=>c.old||c.renal?'0,125 mg VO c/24 h':'0,25 mg VO c/24 h','Sumar si no alcanza o si hay insuficiencia cardíaca. Controlar K.',0,c=>c.old||c.renal?'Medio comprimido de 0,25 mg.':'1 comprimido de 0,25 mg.','ESC clase I'),
O('Amiodarona','amiodarona','300 mg IV en 1 h, luego 900 mg en 24 h','Si hay inestabilidad o insuficiencia cardíaca grave. Puede revertir a ritmo sinusal: valorar el riesgo embólico.',true,'2 ampollas de 150 mg en 250 mL de D5 % en 1 h; luego 6 ampollas en 500 mL de D5 % a 21 mL/h.'),
N('Anticoagulación.',''),H('Elegir una de las opciones:'),
O('Dabigatrán','dabigatran',c=>c.renal?'Contraindicado con ClCr < 30':(c.old?'110 mg VO c/12 h':'150 mg VO c/12 h'),'110 mg si ≥ 80 años o alto riesgo de sangrado.',0,'En IPS viene de 110 mg: 1 cápsula c/12 h.','ESC clase I'),
O('Apixabán','apixaban','5 mg VO c/12 h','2,5 mg si cumple 2 de: ≥ 80 años, ≤ 60 kg, creatinina ≥ 1,5. No está en IPS.',0,'','ESC clase I'),
O('Warfarina','warfarina','2,5–5 mg VO c/24 h, meta INR 2–3','De elección en estenosis mitral moderada o grave y en válvulas mecánicas. Puente con enoxaparina hasta INR de 2.',0,'2,5 mg = 1 comprimido y cuarto de 2 mg; 5 mg = 2 y medio. Ajustar por INR.')]),
B('av','Pedir a enfermería que avise si',[L('FC > 130','o < 50, PAS < 90, dolor torácico, disnea, síncope o déficit neurológico.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Hiposódica; sin restricción de vegetales verdes si usa warfarina, pero constante.'],
['Control de signos vitales','Monitor; FC y PA c/4 h.'],
['Hidratación','Vía oral; no indicar sueros de mantenimiento si hay insuficiencia cardíaca.'],
['Medicación',['Control de frecuencia elegido.','Anticoagulación según CHA₂DS₂-VA.','Tratar la causa (infección, tiroides, alcohol).']],
['Estudios','ECG, TSH, electrolitos con Mg, creatinina (calcular ClCr), hemograma, función hepática, ecocardiograma.'],
['Cuidados de enfermería','Control de FC apical y pulso, signos de sangrado si está anticoagulado.'],
['Avisar a guardia si','FC > 130 o < 50, PAS < 90, pausas en el monitor, sangrado, déficit neurológico.']])])],
consultorio:[B('amb','Seguimiento',[N('Anticoagulante directo antes que warfarina','(ESC, clase I), salvo estenosis mitral o válvula mecánica.'),N('Controlar ClCr','al menos una vez al año (c/6 meses si es < 60 o tiene ≥ 75 años).'),N('Tratar los factores:','PA, peso, apnea del sueño, alcohol, actividad física.'),N('Derivar a cardiología','para evaluar control del ritmo o ablación si sigue sintomático.')])]},
err:['Aspirina en lugar de anticoagulante para prevenir el ACV.','Diltiazem con FEVI ≤ 40 %.','Cardioversión con más de 48 h sin anticoagulación previa.','No ajustar el anticoagulante a la función renal.']});
})();
