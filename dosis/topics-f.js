/* Dosis · tanda 2: guardia crítica 2 */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});

T.push({id:'tec',t:'Traumatismo craneoencefálico',s:'TEC',esp:'Neurología',upd:'diciembre de 2026',src:['btf-tec','crash3'],nuevo:1,calc:['glasgow'],
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Interrogatorio:','mecanismo, pérdida de conciencia, amnesia, cefalea, vómitos, convulsión, alcohol o drogas, anticoagulantes o antiagregantes.'),L('Examen:','Glasgow (sin sedación), pupilas, signos de focalidad, signos de fractura de base (ojos de mapache, Battle, otorragia, rinorraquia), columna cervical.'),L('Herniación:','anisocoria, descenso de ≥ 2 puntos de Glasgow, postura de descerebración, tríada de Cushing (HTA, bradicardia, respiración irregular).'),H('Estudios'),L('TC de cráneo sin contraste:','en todo TEC moderado o grave, y en el leve con criterios (regla canadiense).'),L('Regla canadiense (TEC leve, Glasgow 13–15):','TC si Glasgow < 15 a las 2 h, sospecha de fractura abierta o hundida, signos de fractura de base, ≥ 2 vómitos, ≥ 65 años, amnesia > 30 min previa, mecanismo peligroso.'),L('TC siempre en anticoagulados','con cualquier TEC.'),L('Columna cervical:','TC si no se puede descartar clínicamente (NEXUS o canadiense).'),L('Laboratorio:','hemograma, coagulación, glucemia, Na, alcoholemia, grupo y factor.'),H('Diagnóstico diferencial'),L('','Intoxicación, hipoglucemia, ACV o convulsión como causa de la caída, síncope.')]),
B('cls','Clasificación',[tb(['Gravedad','Glasgow','Conducta'],[['Leve','13–15','TC según regla; observación y alta con pautas'],['Moderado','9–12','TC, internación, neurocirugía'],['Grave','3–8','Intubar, UTI, neurocirugía']])]),
B('ori','Orientaciones al prescriptor',[L('Evitar la lesión secundaria:','PAS ≥ 100 mmHg (≥ 110 entre 15 y 49 o > 70 años), SatO₂ > 94 %, PaCO₂ 35–45, glucemia 140–180, normotermia, Na 140–145.'),L('Glasgow ≤ 8:','intubar para proteger la vía aérea.'),L('Ácido tranexámico:','en las primeras 3 h si el Glasgow es 9–15 o hay sangrado en la TC (CRASH-3).'),L('Anticoagulados:','revertir ya si hay sangrado intracraneal.')]),
B('far','Tratamiento',[
O('Ácido tranexámico','tranexamico','1 g IV en 10 min + 1 g en 8 h','Dentro de las 3 h del trauma.',0,'1 g en 100 mL SF IV en 10 min → 1 g en 500 mL SF a 63 mL/h'),
N('Signos de herniación.',''),H('Elegir una de las opciones:'),
O('NaCl 3 %','nacl','250 mL IV en 15–20 min','Preferido si hay hipotensión.',true,'250 mL de NaCl 3 % IV en 15–20 min (preparar: 55 mL de NaCl 20 % + 445 mL SF)'),
O('Manitol','manitol','0,5–1 g/kg IV en 15–20 min','No usar si hay hipotensión o hipovolemia.',true,c=>fmt(c.w*0.5*5)+'–'+fmt(c.w*5)+' mL de manitol 20 % IV en 20 min, con filtro'),
N('Medidas:','cabecera a 30°, cuello alineado, PaCO₂ 35–40 (hiperventilar a 30–35 solo como puente).'),
N('Profilaxis de convulsiones en TEC grave, 7 días.',''),
O('Levetiracetam','levetiracetam','500–1.000 mg VO o por SNG c/12 h × 7 días','Alternativa: fenitoína 20 mg/kg IV de carga.',0,'1–2 comp de 500 mg c/12 h por SNG'),
N('Anticoagulado con sangrado:','warfarina → vitamina K 10 mg IV + complejo protrombínico; heparina → protamina.'),
N('Analgesia:','paracetamol 1 g IV c/6 h; evitar AINE.')]),
B('av','Pedir a enfermería que avise si',[L('Glasgow baja ≥ 2 puntos,','anisocoria, vómitos repetidos, convulsión, cefalea que aumenta, PAS < 100 o bradicardia con HTA.')],1)],
sala:[B('pl','Planilla de internación (TEC leve o moderado)',[P([
['Dieta','Ayuno 6 h; luego según conciencia y deglución.'],
['Control de signos vitales','Glasgow y pupilas c/1 h las primeras 6 h, luego c/2–4 h. PA y FC c/2 h.'],
['Hidratación','SF 1.500–2.000 mL/día. No usar soluciones hipotónicas ni D5 % sola.'],
['Medicación',['Paracetamol 1 g IV c/6 h si dolor.','Ondansetrón 4 mg IV c/8 h si vómitos.','Levetiracetam si es grave.','Omeprazol 40 mg IV/día si está en UTI.']],
['Estudios','TC de control si empeora o a las 24 h si había lesión; Na y glucemia c/12 h; coagulación.'],
['Cuidados de enfermería','Cabecera 30°, collar cervical hasta descartar lesión, barandas, no sedar sin indicación.'],
['Avisar a guardia si','Glasgow baja ≥ 2, anisocoria, vómitos, convulsión, bradicardia con HTA, Na < 135.']])])],
consultorio:[B('amb','Alta del TEC leve',[N('Pautas de alarma por escrito','y acompañante las primeras 24 h.'),N('Volver si:','vómitos, somnolencia, cefalea que aumenta, confusión, debilidad, convulsión.'),N('Síndrome posconmocional:','cefalea, mareo, insomnio, dificultad de concentración; reposo relativo y retorno gradual.')])]},
err:['No hacer TC a un anticoagulado con TEC "leve".','Hipotonía del suero: D5 % o soluciones hipotónicas.','Hiperventilar de rutina.','Atribuir todo al alcohol sin TC.']});

T.push({id:'rabdo',t:'Rabdomiólisis',s:'Rabdomiólisis',esp:'Nefrología',upd:'diciembre de 2026',src:['rabdo'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Tríada clásica','(< 10 %): mialgias, debilidad, orina oscura (color té o coca). Puede haber dolor e hinchazón muscular.'),L('Causas:','trauma y aplastamiento, inmovilización prolongada (caída en ancianos, coma), ejercicio extremo, convulsiones, golpe de calor, alcohol, cocaína, estatinas, infecciones (influenza, leptospirosis, dengue), mordedura de cascabel, hipopotasemia o hipofosfatemia.'),H('Estudios'),L('CK > 5 veces el valor normal','(habitualmente > 1.000 U/L). Riesgo renal alto si CK > 5.000.'),L('Orina:','tira reactiva positiva para sangre sin glóbulos rojos en el sedimento (mioglobina).'),L('Laboratorio:','creatinina, urea, K (hiperpotasemia temprana), Ca (bajo al inicio, alto en la recuperación), fósforo, ácido úrico, gasometría, transaminasas, coagulación (CID).'),L('ECG:','hiperpotasemia.'),H('Diagnóstico diferencial'),L('','Hematuria, hemólisis (orina oscura con hemoglobina), miositis inflamatoria, síndrome neuroléptico maligno, hipertermia maligna.')]),
B('cls','Clasificación',[tb(['Riesgo','Datos'],[['Bajo','CK < 5.000, función renal normal'],['Alto de lesión renal','CK > 5.000, creatinina en ascenso, acidosis, hipovolemia'],['Síndrome compartimental','Dolor desproporcionado, tensión del compartimento, parestesias: cirugía']],'El puntaje McMahon ≥ 6 predice necesidad de diálisis o muerte.')]),
B('ori','Orientaciones al prescriptor',[L('Hidratación precoz y abundante','para diuresis de 200–300 mL/h (≈ 3 mL/kg/h).'),L('Bicarbonato y manitol:','sin beneficio demostrado; no de rutina.'),L('Tratar la hiperpotasemia','y no corregir la hipocalcemia salvo tetania o arritmia.'),L('Suspender','estatinas y otros fármacos causantes.')]),
B('far','Tratamiento',[
O('Cristaloide','cristaloide','SF o Ringer 1–2 L en la 1.ª hora, luego para diuresis 200–300 mL/h','Ajustar en IC o ERC. Mantener hasta CK < 5.000 y orina clara.',0,c=>'SF 1.000 mL IV en 1 h → '+fmt(c.w*3)+' mL/h según diuresis'),
N('Hiperpotasemia:','ver ese tema.'),
N('Dolor.',''),
O('Paracetamol','paracetamol','1 g IV c/6 h','Evitar AINE.',0,'1 fco de 1 g IV c/6 h'),
N('Diálisis:','hiperpotasemia refractaria, acidosis grave, sobrecarga o anuria.')]),
B('av','Pedir a enfermería que avise si',[L('Diuresis < 200 mL/h','pese a la hidratación, orina que sigue oscura, disnea o edemas, dolor desproporcionado en un miembro.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','General, sin restricción de líquidos orales.'],
['Control de signos vitales','PA, FC, SatO₂ c/4 h. Diuresis horaria (sonda si es necesario).'],
['Hidratación',c=>['SF o Ringer para diuresis de 200–300 mL/h ('+fmt(c.w*3)+' mL/h de base).','Bajar al normalizar la CK y aclarar la orina.']],
['Medicación',['Suspender estatinas, AINE y nefrotóxicos.','Paracetamol 1 g c/6 h si dolor.','Enoxaparina 40 mg SC/día si está en cama.']],
['Estudios','CK, creatinina, K, Ca, fósforo c/12–24 h; gasometría; orina.'],
['Cuidados de enfermería','Balance hídrico estricto, auscultación pulmonar c/8 h, control de compartimentos.'],
['Avisar a guardia si','Diuresis < 200 mL/h, K > 5,5, crepitantes, dolor desproporcionado.']])])]},
err:['Bicarbonato de rutina.','Hidratar poco o tarde.','Corregir la hipocalcemia inicial sin síntomas.','No buscar síndrome compartimental.']});

T.push({id:'neutro',t:'Neutropenia febril',s:'Neutropenia febril',esp:'Infectología',upd:'diciembre de 2026',src:['asco-nf','esmo-nf'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Definición'),L('Fiebre:','≥ 38,3 °C una vez o ≥ 38 °C sostenida 1 h.'),L('Neutropenia:','neutrófilos < 500/µL o < 1.000 con caída esperada a < 500 en 48 h.'),H('Clínica'),L('Pocos signos','por falta de neutrófilos: buscar foco con cuidado en catéter, piel, boca (mucositis), región perianal (sin tacto rectal), pulmón, senos paranasales.'),H('Estudios'),L('Hemocultivos:','2 pares (uno de cada lumen del catéter y uno periférico).'),L('Laboratorio:','hemograma con fórmula, creatinina, electrolitos, transaminasas, bilirrubina, lactato.'),L('Según foco:','orina y urocultivo, radiografía de tórax (TC si hay síntomas respiratorios), cultivo de lesiones, PCR viral respiratoria, toxina de C. difficile si hay diarrea.'),H('Diagnóstico diferencial'),L('','Fiebre por fármacos o transfusión, tumoral, TEV, mucositis sin infección.')]),
B('cls','Clasificación',[tb(['Riesgo (MASCC)','Puntaje','Manejo'],[['Bajo','≥ 21','Ambulatorio VO tras ≥ 4 h de observación, si hay acceso y apoyo'],['Alto','< 21','Internación y antibiótico IV']],'Alto riesgo también si: neutropenia esperada > 7 días, inestabilidad, mucositis grave, neumonía, insuficiencia hepática o renal, leucemia aguda.')]),
B('ori','Orientaciones al prescriptor',[L('Antibiótico en < 1 h','desde el triaje (ASCO/IDSA).'),L('Betalactámico antipseudomónico','en monoterapia.'),L('Agregar vancomicina solo si:','inestabilidad, infección de catéter o piel, neumonía, colonización por SARM o mucositis grave con profilaxis con quinolona.'),L('Sin fiebre a las 48–72 h con cultivos negativos:','evaluar desescalar.')]),
B('far','Tratamiento',[
N('Alto riesgo, IV.',''),H('Elegir una de las opciones:'),
O('Piperacilina + tazobactam','piptazo',c=>c.renal?'2,25 g IV c/6 h':'4,5 g IV c/6 h','',0,c=>(c.renal?'2,25 g':'1 fco de 4,5 g')+' en 100 mL SF IV c/6 h; desde la 2.ª en 4 h'),
O('Cefepime','cefepime','2 g IV c/8 h','No está en IPS.'),
O('Ceftazidima','ceftazidima','2 g IV c/8 h','Disponible en IPS; débil contra grampositivos.',0,c=>'2 fco de 1 g en 100 mL SF IV c/'+(c.renal?24:8)+' h'),
O('Meropenem','meropenem',c=>c.renal?'500 mg IV c/12 h':'1 g IV c/8 h','Shock, BLEE previo o infección abdominal.',true,c=>c.renal?'½ fco de 1 g en 100 mL SF IV c/12 h':'1 fco de 1 g en 100 mL SF IV c/8 h'),
O('Vancomicina','vancomicina','25 mg/kg de carga','Solo con las indicaciones de arriba.',0,c=>fmt(Math.round(c.w*25/250)*250)+' mg IV de carga en ≥ '+Math.max(60,Math.round(c.w*25/1000*60))+' min'),
N('Bajo riesgo, VO.',''),
O('Ciprofloxacina + amoxicilina-clavulánico','ciprofloxacina','Ciprofloxacina 750 mg c/12 h + amoxicilina-clavulánico 875/125 mg c/12 h','Alergia a penicilina: clindamicina. En IPS: amoxicilina-sulbactam.',0,'Cipro 1½ comp de 500 mg + amox-sulbactam 1 comp de 875/125 mg, VO c/12 h')]),
B('av','Pedir a enfermería que avise si',[L('PAS < 90,','FC > 120, FR > 24, SatO₂ < 92 %, confusión o diuresis baja.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','General cocida (dieta de neutropénico según protocolo local).'],
['Control de signos vitales','PA, FC, FR, temperatura y SatO₂ c/4 h.'],
['Hidratación','SF 1.500 mL/día si no toma bien por boca.'],
['Medicación',['Betalactámico antipseudomónico IV.','Paracetamol 1 g c/6 h si fiebre (no AINE).','Enjuagues para la mucositis.','Filgrastim solo si hay indicación del oncólogo.']],
['Estudios','Hemograma diario, creatinina c/48 h; repetir hemocultivos si persiste la fiebre a las 72 h.'],
['Cuidados de enfermería','Aislamiento protector, lavado de manos, sin tacto rectal ni supositorios, cuidado del catéter.'],
['Avisar a guardia si','PAS < 90, SatO₂ < 92 %, confusión, diarrea, dolor en el catéter.']])])]},
err:['Demorar el antibiótico esperando el hemograma.','Vancomicina de rutina.','Tacto rectal o supositorios.','Ceftriaxona: no cubre Pseudomonas.']});

T.push({id:'paracetamol',t:'Intoxicación por paracetamol',s:'Paracetamol',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['apap'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Primeras 24 h:','asintomático o náuseas, vómitos, malestar. No tranquiliza.'),L('24–72 h:','dolor en hipocondrio derecho, transaminasas en ascenso.'),L('72–96 h:','insuficiencia hepática: ictericia, encefalopatía, coagulopatía, insuficiencia renal.'),L('Dosis potencialmente tóxica:','≥ 150 mg/kg o ≥ 7,5–10 g en 24 h (menos con alcoholismo, desnutrición o inductores).'),H('Estudios'),L('Paracetamolemia a las 4 h','de la ingesta (o al llegar si ya pasaron) y graficar en el nomograma.'),L('Laboratorio:','transaminasas, TP/INR, bilirrubina, creatinina, glucemia, gasometría y lactato, fósforo.'),L('Coingestas:','salicilatos, alcohol, otros tóxicos; ECG.'),H('Diagnóstico diferencial'),L('','Hepatitis viral o isquémica, hepatotoxicidad por otros fármacos, síndrome de Reye.')]),
B('cls','Clasificación',[tb(['Situación','Conducta'],[['Ingesta aguda conocida, 4–24 h','Nomograma: sobre la línea de 150 mcg/mL a las 4 h → NAC'],['Hora desconocida o ingesta repetida','NAC si hay paracetamol detectable o transaminasas altas'],['> 24 h con daño hepático','NAC y consultar con hepatología o trasplante'],['Ingesta de alto riesgo (línea de 300)','NAC con dosis mayor; consultar toxicología']],'Consenso de Estados Unidos y Canadá 2023.')]),
B('ori','Orientaciones al prescriptor',[L('Iniciar NAC sin esperar el nivel','si pasaron > 8 h o la dosis fue claramente tóxica.'),L('Carbón activado 50 g','si llega en < 4 h y la vía aérea está protegida.'),L('Suspender la NAC','cuando el paracetamol sea indetectable, las transaminasas normales o bajando y el INR < 2.'),L('Consultar al Centro Nacional de Toxicología.','')]),
B('far','Tratamiento',[
O('N-acetilcisteína IV','nac','150 mg/kg en 1 h → 50 mg/kg en 4 h → 100 mg/kg en 16 h','Peso máximo para el cálculo: 100 kg. No está en el vademécum IPS: confirmar con farmacia.',0,c=>{const w=Math.min(c.w,100);return fmt(w*150)+' mg en 200 mL D5 % en 1 h → '+fmt(w*50)+' mg en 500 mL en 4 h → '+fmt(w*100)+' mg en 1.000 mL en 16 h'}),
O('Carbón activado','carbon','50 g VO o SNG','Solo < 4 h y con vía aérea protegida.',0,'50 g en 250 mL de agua, VO o por SNG'),
O('Ondansetrón','ondansetron','4–8 mg IV c/8 h','Para los vómitos.',0,'½–1 amp de 8 mg/4 mL IV c/8 h')]),
B('av','Pedir a enfermería que avise si',[L('Reacción a la NAC','(rash, broncoespasmo, hipotensión), confusión, sangrado, glucemia < 70.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Según tolerancia.'],
['Control de signos vitales','PA, FC, conciencia c/4 h; glucemia capilar c/6 h.'],
['Hidratación','D5 % de los esquemas de NAC; más SF si hay vómitos.'],
['Medicación',['NAC IV en 3 bolsas.','Ondansetrón si vómitos.','Evaluación psiquiátrica si fue intencional, antes del alta.']],
['Estudios','Transaminasas, INR, creatinina, glucemia al final de la NAC; paracetamolemia.'],
['Cuidados de enfermería','Vigilar reacción en la 1.ª bolsa; supervisión si hubo intención suicida.'],
['Avisar a guardia si','Reacción a la NAC, confusión, sangrado, glucemia < 70, oliguria.']])])]},
err:['Esperar síntomas para tratar: las primeras 24 h son silenciosas.','Medir la paracetamolemia antes de las 4 h.','Suspender la NAC al terminar las 21 h sin controlar transaminasas.','Olvidar la evaluación de salud mental.']});

T.push({id:'bzd',t:'Intoxicación por benzodiacepinas',s:'Benzodiacepinas',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['aha-tox'],nuevo:1,calc:['glasgow'],
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Sedación','con signos vitales casi normales: somnolencia, disartria, ataxia, nistagmo.'),L('Depresión respiratoria grave:','rara con benzodiacepinas solas; pensar en coingesta (alcohol, opioides, otros sedantes).'),H('Estudios'),L('Glucemia capilar,','gasometría si hay hipoventilación, ECG (QRS y QT: tricíclicos), paracetamol y salicilatos, alcoholemia, tóxicos en orina (pueden dar falso negativo con clonazepam o lorazepam).'),H('Diagnóstico diferencial'),L('','Otros sedantes, opioides, alcohol, antipsicóticos, hipoglucemia, TEC, ACV, encefalitis, estado poscrítico.')]),
B('cls','Clasificación',[tb(['Gravedad','Hallazgos'],[['Leve','Somnolencia, responde a la voz'],['Moderada','Responde al dolor, protege la vía aérea'],['Grave','Glasgow ≤ 8, hipoventilación o coingesta peligrosa']])]),
B('ori','Orientaciones al prescriptor',[L('Soporte:','vía aérea, oxígeno, monitoreo; la mayoría solo necesita observación.'),L('Flumazenil no de rutina:','puede desencadenar convulsiones en usuarios crónicos o con coingesta de tricíclicos (AHA 2023). Reservar para sedación iatrogénica en no usuarios.'),L('Evaluación psiquiátrica','si fue intencional.')]),
B('far','Tratamiento',[
N('Soporte y observación','hasta que esté despierto y sin riesgo.'),
O('Flumazenil','flumazenil','0,2 mg IV en 30 s; repetir 0,2–0,5 mg c/1 min hasta 1 mg','Solo en sedación iatrogénica de un paciente sin uso crónico ni coingestas.',true,'2 mL de amp de 0,5 mg/5 mL IV en 30 s; repetir hasta 10 mL'),
O('Carbón activado','carbon','50 g VO o SNG','Solo si hay coingesta peligrosa, < 1 h y vía aérea protegida.',0,'50 g en 250 mL de agua')]),
B('av','Pedir a enfermería que avise si',[L('Glasgow baja,','FR < 10, SatO₂ < 92 % o convulsión.')],1)],
sala:[B('pl','Planilla de observación',[P([
['Dieta','Ayuno hasta que esté despierto y trague bien.'],
['Control de signos vitales','Glasgow, FR y SatO₂ c/1 h hasta despertar.'],
['Hidratación','SF 1.000–1.500 mL/día mientras no tome por boca.'],
['Medicación',['Sin sedantes.','Tiamina si hay alcoholismo.']],
['Estudios','Glucemia, ECG, paracetamolemia.'],
['Cuidados de enfermería','Decúbito lateral, barandas, supervisión si hubo intención suicida.'],
['Avisar a guardia si','FR < 10, SatO₂ < 92 %, convulsión, Glasgow que baja.']])])]},
err:['Flumazenil de rutina.','No buscar coingesta de paracetamol.','Dar el alta sin evaluación de salud mental.']});

T.push({id:'opioides',t:'Intoxicación por opioides',s:'Opioides',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['aha-tox'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Tríada:','depresión de la conciencia, bradipnea (FR < 12) y miosis.'),L('Otros:','hipotensión, bradicardia, hipotermia, edema pulmonar no cardiogénico, rabdomiólisis.'),L('Fármacos:','morfina, tramadol (convulsiones, serotoninérgico), metadona (QT largo, larga duración), fentanilo, codeína.'),H('Estudios'),L('Glucemia capilar, gasometría, ECG (QT con metadona), CK, paracetamol si hay combinados (tramadol + paracetamol).'),H('Diagnóstico diferencial'),L('','Benzodiacepinas, clonidina, organofosforados (miosis con secreciones), hemorragia pontina, hipoglucemia.')]),
B('cls','Clasificación',[tb(['Situación','Conducta'],[['Respira (FR ≥ 12)','Observar, oxígeno'],['Hipoventila con pulso','Ventilar con bolsa + naloxona'],['Paro','RCP estándar; naloxona no reemplaza la RCP']])]),
B('ori','Orientaciones al prescriptor',[L('Meta de la naloxona:','que respire bien, no que despierte del todo (evita abstinencia y agitación).'),L('La naloxona dura 30–90 min:','observar al menos 4–6 h; más con metadona o liberación prolongada (infusión).'),L('Ventilar primero','con bolsa y máscara si hay hipoxemia.')]),
B('far','Tratamiento',[
O('Naloxona','naloxona','0,04–0,4 mg IV, repetir c/2–3 min; en paro 2 mg','Dosis bajas en dependientes. Infusión: 2/3 de la dosis que revirtió, por hora. No está en IPS: confirmar con farmacia.',0,'Ampolla de 0,4 mg/mL: 0,1–1 mL IV, repetir c/2–3 min; también IM o intranasal')]),
B('av','Pedir a enfermería que avise si',[L('FR < 12,','SatO₂ < 92 %, Glasgow que baja tras la naloxona, convulsión o agitación.')],1)],
sala:[B('pl','Planilla de observación',[P([
['Dieta','Ayuno hasta que esté despierto.'],
['Control de signos vitales','FR, SatO₂, Glasgow c/1 h hasta 4–6 h después de la última naloxona.'],
['Hidratación','SF 1.000–1.500 mL/día.'],
['Medicación',['Naloxona en infusión si recurre la depresión respiratoria.']],
['Estudios','CK, creatinina, ECG.'],
['Cuidados de enfermería','Oxímetro continuo, bolsa-máscara en la cabecera.'],
['Avisar a guardia si','FR < 12, SatO₂ < 92 %, somnolencia que reaparece.']])])]},
err:['Naloxona 2 mg de entrada a un dependiente que respira.','Alta antes de 4–6 h.','Olvidar que el tramadol convulsiona.']});

T.push({id:'alcohol',t:'Alcohol: intoxicación y abstinencia',s:'Alcohol',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['asam'],nuevo:1,calc:['glasgow'],
sc:{guardia:[
B('dx','Diagnóstico',[H('Intoxicación'),L('Clínica:','aliento etílico, disartria, ataxia, nistagmo, desinhibición, somnolencia; vómitos con riesgo de aspiración.'),L('Descartar siempre:','hipoglucemia, TEC (TC si hay trauma, focalidad o no mejora en 4–6 h), coingestas, infección, encefalopatía de Wernicke.'),H('Abstinencia'),L('Inicio 6–24 h','tras la última ingesta: temblor, sudoración, ansiedad, taquicardia, HTA, náuseas, insomnio.'),L('Convulsiones:','12–48 h. Alucinosis: 12–48 h con sensorio claro.'),L('Delirium tremens:','48–96 h; confusión, alucinaciones, fiebre, inestabilidad autonómica. Mortalidad alta sin tratamiento.'),L('Escala CIWA-Ar:','< 10 leve; 10–18 moderada; ≥ 19 grave.'),H('Estudios'),L('Glucemia, electrolitos (Na, K, Mg, fósforo), transaminasas, GGT, lipasa, hemograma (VCM), coagulación, alcoholemia, ECG.'),H('Diagnóstico diferencial'),L('','Hipoglucemia, TEC, intoxicación por metanol (alteraciones visuales, acidosis con anión gap alto), cetoacidosis alcohólica, encefalopatía hepática, sepsis, abstinencia de benzodiacepinas, tirotoxicosis.')]),
B('cls','Clasificación',[tb(['Abstinencia','CIWA-Ar','Manejo'],[['Leve','< 10','Ambulatorio posible, sin medicación o dosis bajas'],['Moderada','10–18','Benzodiacepinas; internar si hay riesgo'],['Grave','≥ 19, convulsiones o delirium','Internación, benzodiacepinas en dosis altas, evaluar UTI']],'ASAM 2020.')]),
B('ori','Orientaciones al prescriptor',[L('Tiamina antes de la glucosa','en todo alcohólico.'),L('Benzodiacepinas:','tratamiento de elección de la abstinencia (ASAM). Diazepam por su vida media larga; lorazepam si hay hepatopatía grave o anciano.'),L('Haloperidol solo','como complemento de la agitación con alucinaciones, nunca solo (baja el umbral convulsivo).'),L('Intoxicación aguda:','soporte; no hay antídoto.')]),
B('far','Tratamiento',[
O('Tiamina','tiamina','100–500 mg IV c/8 h','500 mg c/8 h × 3 días si se sospecha Wernicke. No está en IPS: complejo B no alcanza.',0,'100 mg IV lento antes de la glucosa'),
N('Abstinencia moderada o grave.',''),
O('Diazepam','diazepam','10–20 mg IV o VO c/1–2 h según CIWA-Ar (≥ 10)','Delirium: 10 mg IV c/5–10 min hasta sedación leve.',true,'1–2 amp de 10 mg/2 mL IV lento, sin diluir; o comp de 10 mg VO'),
O('Haloperidol','haloperidol','2,5–5 mg IV o IM','Solo agregado a benzodiacepinas si hay alucinaciones o agitación grave.',0,'½–1 amp de 5 mg/mL IM o IV'),
N('Intoxicación con hipoglucemia:','tiamina y luego dextrosa 50 % 50 mL.'),
N('Reponer K, Mg y fósforo.','')]),
B('av','Pedir a enfermería que avise si',[L('CIWA-Ar ≥ 10,','convulsión, alucinaciones, fiebre, FC > 120, Glasgow que baja o vómitos con somnolencia.')],1)],
sala:[B('pl','Planilla de internación (abstinencia)',[P([
['Dieta','General hipercalórica cuando tolere.'],
['Control de signos vitales','CIWA-Ar c/1–2 h hasta < 10 en 24 h, luego c/4 h. PA, FC, temperatura.'],
['Hidratación','SF 1.500–2.000 mL/día con KCl y MgSO₄ según laboratorio; D5 % tras la tiamina.'],
['Medicación',['Tiamina 100 mg IV c/8 h × 3–5 días, luego VO.','Diazepam según CIWA-Ar.','Ácido fólico 1 mg VO/día.','Enoxaparina 40 mg SC/día si está en cama.']],
['Estudios','Electrolitos con Mg y P diarios, transaminasas, INR, glucemia.'],
['Cuidados de enfermería','Ambiente tranquilo e iluminado, barandas, sujeción solo si es imprescindible.'],
['Avisar a guardia si','CIWA-Ar ≥ 19, convulsión, fiebre, delirium, sedación excesiva (FR < 10).']])])],
consultorio:[B('amb','Después de la abstinencia',[N('Intervención breve','y derivación a tratamiento de la dependencia.'),N('Fármacos para mantener la abstinencia:','naltrexona o acamprosato (según disponibilidad).'),N('Vacuna hepatitis B,','control hepático y nutricional.')])]},
err:['Glucosa sin tiamina.','Haloperidol solo en la abstinencia.','Atribuir la confusión al alcohol sin TC ni glucemia.','No reponer magnesio.']});

T.push({id:'cocaina',t:'Intoxicación por cocaína y estimulantes',s:'Cocaína',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['aha-tox'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Simpaticomimético:','agitación, taquicardia, HTA, midriasis, sudoración, hipertermia, convulsiones.'),L('Complicaciones:','dolor torácico (vasoespasmo, IAM, disección), arritmias, ACV, rabdomiólisis, isquemia intestinal, neumotórax (crack inhalado).'),H('Estudios'),L('ECG y troponina','en todo dolor torácico. Temperatura central.'),L('Laboratorio:','CK, creatinina, K, glucemia, gasometría, lactato.'),L('TC de cráneo','si hay cefalea intensa o déficit; angio-TC si se sospecha disección.'),H('Diagnóstico diferencial'),L('','Anfetaminas, síndrome serotoninérgico, síndrome neuroléptico maligno, abstinencia alcohólica, tirotoxicosis, feocromocitoma, sepsis, golpe de calor.')]),
B('cls','Clasificación',[tb(['Gravedad','Hallazgos'],[['Leve','Ansiedad, taquicardia, HTA leve'],['Moderada','Agitación, HTA, dolor torácico sin isquemia'],['Grave','Hipertermia > 40 °C, convulsiones, IAM, arritmia, ACV, rabdomiólisis']])]),
B('ori','Orientaciones al prescriptor',[L('Benzodiacepinas primero:','controlan agitación, HTA y taquicardia.'),L('Hipertermia:','enfriamiento activo inmediato; es la principal causa de muerte.'),L('HTA o dolor que persiste:','nitroglicerina o calcioantagonista. Evitar betabloqueantes como primera opción.'),L('Antipsicóticos:','evitar como primera opción (bajan el umbral convulsivo, hipertermia).')]),
B('far','Tratamiento',[
O('Diazepam','diazepam','5–10 mg IV c/5–10 min hasta calmar','',true,'½–1 amp de 10 mg/2 mL IV lento'),
O('Midazolam','midazolam','5–10 mg IM','Si no hay vía.',true,'1–2 mL de amp de 5 mg/mL IM'),
N('Dolor torácico.',''),
O('Ácido acetilsalicílico','aas','300 mg VO','',0,'3 comp de 100 mg masticados'),
O('Nitroglicerina','nitroglicerina','5–200 mcg/min IV','HTA o dolor que persiste tras benzodiacepinas.',0,'1 amp de 25 mg en 250 mL SF → 3 mL/h; subir c/5 min'),
N('Hipertermia:','desvestir, rociar agua tibia con ventilador, hielo en axilas e ingles; SF frío.')]),
B('av','Pedir a enfermería que avise si',[L('Temperatura > 38,5 °C,','convulsión, dolor torácico, PAS > 180, FC > 130 o agitación que no cede.')],1)]},
err:['Betabloqueante como primer fármaco.','Sujetar sin sedar (empeora hipertermia y rabdomiólisis).','No medir la temperatura.','Haloperidol como primera opción.']});

T.push({id:'sincope',t:'Síncope',s:'Síncope',esp:'Cardiología',upd:'diciembre de 2026',src:['esc-sinc'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Síncope:','pérdida de conciencia transitoria, de inicio rápido, corta, con recuperación espontánea y completa, por hipoperfusión cerebral.'),L('Reflejo (vasovagal):','desencadenante (dolor, estar de pie mucho tiempo, calor, miedo), pródromos (calor, náuseas, sudoración, visión borrosa).'),L('Ortostático:','al ponerse de pie; fármacos, deshidratación, disautonomía.'),L('Cardíaco (peligroso):','durante el esfuerzo o acostado, sin pródromos, palpitaciones previas, cardiopatía conocida, muerte súbita familiar.'),H('Estudios'),L('ECG en todos:','bloqueos, QT largo o corto, preexcitación, Brugada, signos de miocardiopatía, isquemia.'),L('PA acostado y de pie:','caída ≥ 20 de PAS o ≥ 10 de PAD, o PAS < 90.'),L('Según sospecha:','hemograma, glucemia, troponina, ecocardiograma, monitor, Holter.'),H('Diagnóstico diferencial'),L('','Convulsión (mordedura lateral de lengua, confusión posterior prolongada), hipoglucemia, TEC, intoxicación, caída sin pérdida de conciencia, crisis psicógena, AIT (rara vez causa pérdida de conciencia).')]),
B('cls','Clasificación',[tb(['Riesgo (ESC)','Hallazgos','Conducta'],[['Bajo','Típicamente reflejo u ortostático, sin cardiopatía, ECG normal','Alta con educación'],['Alto','Dolor torácico, disnea, cardiopatía estructural, síncope de esfuerzo o acostado, palpitaciones, ECG anormal, PAS < 90, sangrado digestivo','Internar o unidad de observación con monitor']])]),
B('ori','Orientaciones al prescriptor',[L('La historia y el ECG','resuelven la mayoría.'),L('No pedir de rutina:','TC de cráneo, EEG ni doppler de vasos de cuello sin signos neurológicos.'),L('Buscar sangrado','(tacto rectal, hemograma) en el ortostático.')]),
B('far','Tratamiento',[
N('Reflejo:','explicar, maniobras de contrapresión (cruzar piernas, apretar puños), evitar desencadenantes, hidratación y sal.'),
N('Ortostático:','revisar fármacos (diuréticos, alfabloqueantes, antihipertensivos), hidratación.'),
O('Cristaloide','cristaloide','SF 500–1.000 mL IV','Si hay hipovolemia.',0,'SF 500 mL IV en 30 min, repetir según respuesta'),
N('Cardíaco:','monitor y tratar la causa (bradiarritmia o taquiarritmia, ver esos temas).')]),
B('av','Pedir a enfermería que avise si',[L('Nuevo episodio,','arritmia en el monitor, dolor torácico, PAS < 90.')],1)],
consultorio:[B('amb','Seguimiento',[N('Reflejo recurrente:','educación y contrapresión; fármacos solo en casos seleccionados.'),N('Conducción de vehículos:','restringir según causa y normativa.'),N('Derivar a cardiología','si hay sospecha cardíaca: ecocardiograma, Holter, prueba de esfuerzo.')])]},
err:['TC de cráneo de rutina.','Dar el alta un síncope de esfuerzo.','No hacer ECG.','Confundir convulsión con síncope convulsivo (las mioclonías breves son frecuentes en el síncope).']});

T.push({id:'oaa',t:'Oclusión arterial aguda de miembros',s:'Oclusión arterial',esp:'Cardiología',upd:'diciembre de 2026',src:['esvs-oaa','esc-aorta'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Las 6 P:','dolor (pain), palidez, ausencia de pulso, parestesias, parálisis, frialdad (poikilothermia). Parestesias y debilidad indican amenaza para el miembro.'),L('Embolia:','inicio brusco, FA, pulsos contralaterales normales.'),L('Trombosis:','claudicación previa, arteriopatía conocida, inicio más gradual.'),H('Estudios'),L('Doppler manual:','señal arterial y venosa en el pie.'),L('Angio-TC','o eco-doppler; no demorar la cirugía en categoría IIb.'),L('Laboratorio:','hemograma, coagulación, creatinina, CK, K, lactato, grupo y factor.'),L('ECG','(FA) y ecocardiograma (fuente embólica).'),H('Diagnóstico diferencial'),L('','TVP masiva (flegmasia), disección aórtica, compresión nerviosa, vasoespasmo, bajo gasto cardíaco.')]),
B('cls','Clasificación',[tb(['Rutherford','Sensibilidad','Fuerza','Doppler arterial / venoso','Conducta'],[['I · viable','Normal','Normal','Audible / audible','Estudio urgente'],['IIa · amenaza marginal','Mínima (dedos)','Normal','Inaudible / audible','Revascularización urgente'],['IIb · amenaza inmediata','Más allá de los dedos, dolor en reposo','Leve a moderada','Inaudible / audible','Revascularización inmediata'],['III · irreversible','Anestesia','Parálisis','Inaudible / inaudible','Amputación primaria']])]),
B('ori','Orientaciones al prescriptor',[L('Heparina ya','al sospecharla, salvo contraindicación (ESVS).'),L('Llamar a cirugía vascular','de inmediato: el tiempo es músculo (6 h).'),L('Tras revascularizar:','vigilar síndrome compartimental, hiperpotasemia y rabdomiólisis.')]),
B('far','Tratamiento',[
O('Heparina no fraccionada','heparina','Bolo 5.000 UI (o 80 UI/kg), luego 18 UI/kg/h','TTPa 1,5–2,5 veces.',true,c=>'1 mL del vial de 5.000 UI/mL IV → 25.000 UI en 250 mL SF a '+fmt(c.w*18/100,1)+' mL/h'),
O('Morfina','morfina','2–4 mg IV c/10–15 min','Analgesia.',true,'1 amp de 10 mg + 9 mL SF: 2–4 mL IV'),
N('Miembro en declive','(no elevar), protegido del frío y la presión; no aplicar calor.')]),
B('av','Pedir a enfermería que avise si',[L('Empeora el dolor,','aparece parálisis o anestesia, orina oscura, K > 5,5, dolor en la pantorrilla tras la revascularización.')],1)]},
err:['Elevar el miembro.','Demorar la heparina esperando la imagen.','Esperar la angio-TC en categoría IIb.','No vigilar el síndrome compartimental después.']});
})();
