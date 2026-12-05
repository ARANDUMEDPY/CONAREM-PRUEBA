/* Dosis · tanda 11: úlceras genitales, violencia sexual, endometriosis, cuerpo extraño, hipo, aftas */
(function(){const{L,N,H,O,C,B,P,fmt}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const IBU=O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h con comida','Evitar en ERC, úlcera o anticoagulados.',0,'1 comp de 400 mg VO c/8 h');
const OND=O('Ondansetrón','ondansetron','4–8 mg VO o IV antes de la medicación','',0,'1 comp de 8 mg VO');

T.push({id:'ulceras',t:'Úlceras genitales y sífilis',s:'Úlceras genitales',esp:'Infectología',upd:'diciembre de 2026',src:['cdc-its'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Por la úlcera'),L('Indolora, única, bordes indurados, fondo limpio:','sífilis primaria (chancro).'),L('Dolorosa, vesículas agrupadas:','herpes (la causa más frecuente).'),L('Dolorosa, bordes irregulares, fondo purulento, bubón que fistuliza:','chancroide.'),L('Úlcera pequeña transitoria y luego adenopatía inguinal grande ("signo del surco"):','linfogranuloma venéreo.'),L('Úlcera indolora, rojo carne, que sangra fácil, sin adenopatía:','donovanosis.'),H('Sífilis secundaria y latente'),L('Secundaria (semanas a meses):','exantema que incluye palmas y plantas, condilomas planos, alopecia en parches, adenopatías.'),L('Latente:','sin síntomas, solo serología.'),H('Estudios en toda úlcera genital'),L('','VDRL o RPR + prueba treponémica, PCR de herpes, VIH; repetir la serología de sífilis y VIH a los 3 meses si es negativa.'),H('Diagnóstico diferencial'),L('','Behçet, erupción fija por fármacos, trauma, cáncer.')]),
B('cls','Clasificación',[tb(['Sífilis','Definición','Tratamiento (penicilina benzatínica)'],[['Temprana (primaria, secundaria, latente < 1 año)','Contagio en el último año','2.400.000 UI IM única'],['Tardía (latente > 1 año o desconocida)','Sin datos de contagio reciente','2.400.000 UI IM semanal × 3'],['Neurosífilis u ocular','Síntomas neurológicos, oculares o auditivos','Penicilina G cristalina IV 10–14 días']])]),
B('ori','Orientaciones al prescriptor',[L('Tratar empíricamente','si la clínica es sugestiva, sin esperar resultados.'),L('Tratar a las parejas','de los últimos 3 meses (temprana) y notificar.'),L('Control con VDRL a los 6 y 12 meses:','debe bajar 4 veces (2 diluciones).'),L('Embarazo:','solo penicilina; si es alérgica, desensibilizar.'),L('Jarisch-Herxheimer:','fiebre y mialgias en las primeras 24 h; tratar con paracetamol.')]),
B('amb','Tratamiento',[
O('Penicilina G benzatínica','bencilpen','2.400.000 UI IM (sífilis temprana); semanal × 3 si es tardía','',0,'2 frascos de 1.200.000 UI IM, uno en cada glúteo'),
O('Doxiciclina','doxiciclina','Sífilis en alérgicos: 100 mg c/12 h × 14 días (28 si es tardía). LGV: 100 mg c/12 h × 21 días','No en el embarazo.',0,'1 comp de 100 mg VO c/12 h'),
O('Azitromicina','azitromicina','Chancroide: 1 g VO única. Donovanosis: 1 g VO semanal ≥ 3 semanas','',0,'2 comp de 500 mg VO, dosis única'),
O('Ceftriaxona','ceftriaxona','Chancroide: 250 mg IM única','Alternativa.',0,'250 mg IM'),
O('Aciclovir','aciclovir','400 mg VO c/8 h × 7–10 días (herpes)','Ver herpes simple.',0,'½ comp de 800 mg VO c/8 h'),
O('Paracetamol','paracetamol','1 g VO c/8 h','Dolor y reacción de Jarisch-Herxheimer.',0,'2 comp de 500 mg VO')])]},
err:['No pedir VIH.','Tratar la sífilis tardía con una sola dosis.','No tratar a la pareja.','Doxiciclina en la embarazada.']});

T.push({id:'violencia',t:'Atención a víctimas de violencia sexual',s:'Violencia sexual',esp:'Ginecología',upd:'diciembre de 2026',src:['cdc-its','cdc-pep','oms-ae'],nuevo:1,
sc:{guardia:[
B('dx','Evaluación',[H('Primero'),L('Lesiones que ponen en riesgo la vida','y estado emocional; espacio privado, acompañante si lo desea, consentimiento para cada paso.'),L('Hora de la agresión:','define la profilaxis (VIH < 72 h, anticoncepción hasta 120 h).'),L('Tipo de exposición:','vaginal, anal, oral; uso de preservativo; si hubo sustancias (sumisión química).'),H('Evidencia'),L('Si va a denunciar:','tomar muestras antes de higienizarse, guardar ropa en bolsa de papel; seguir el protocolo institucional y la ley local de denuncia.'),H('Laboratorio basal'),L('','β-hCG, VIH, VDRL, hepatitis B (HBsAg, anti-HBs), hepatitis C, creatinina (para la profilaxis).')]),
B('ori','Orientaciones al prescriptor',[L('Todo en una sola consulta:','profilaxis de VIH, de ITS, anticoncepción y vacunas.'),L('Dar la primera dosis de antirretrovirales ya,','sin esperar laboratorio.'),L('Antiemético antes','de la medicación (mejora la tolerancia).'),L('Derivar a apoyo psicológico y social','y coordinar seguimiento.')]),
B('far','Profilaxis',[
O('Antirretrovirales (PEP)','arv','28 días; iniciar < 72 h','Ver profilaxis post exposición.',1),
O('Levonorgestrel','levonorgestrel','1,5 mg VO única, < 120 h','Alternativa: DIU de cobre (más eficaz).',0,'1 comp de 1,5 mg VO ahora'),
O('Anticonceptivo combinado (Yuzpe)','aco','4 comp ahora y 4 a las 12 h','Si no hay levonorgestrel.',0,'4 comp ahora + 4 comp en 12 h'),
O('Ceftriaxona','ceftriaxona','500 mg IM única','Gonorrea.',0,'500 mg IM'),
O('Doxiciclina','doxiciclina','100 mg VO c/12 h × 7 días','Clamidia. Embarazo: azitromicina 1 g única.',0,'1 comp de 100 mg VO c/12 h'),
O('Metronidazol','metronidazol','2 g VO única (o 500 mg c/12 h × 7 días)','Tricomonas. Separar del alcohol.',0,'4 comp de 500 mg VO juntos'),
O('Vacuna antihepatitis B','vhb','1 mL IM si no está vacunada','Completar esquema 0, 1 y 6 meses.',0,'1 mL IM deltoides'),
O('Toxoide tetánico','toxoide','0,5 mL IM si hay heridas y no está al día','',0,'0,5 mL IM'),
OND]),
B('av','Derivar o avisar si',[L('Lesiones genitales o anales extensas,','sangrado, ideación suicida o riesgo de volver al mismo entorno.')],1)],
consultorio:[B('amb','Seguimiento',[N('A las 2 semanas:','adherencia y tolerancia de la PEP, β-hCG.'),N('A las 6 semanas, 3 y 6 meses:','VIH, VDRL, hepatitis B y C.'),N('Salud mental:','estrés postraumático y depresión; ofrecer acompañamiento sostenido.')])]},
err:['Esperar el laboratorio para iniciar la PEP.','Olvidar la anticoncepción de emergencia.','Revictimizar con preguntas repetidas.','No coordinar seguimiento.']});

T.push({id:'endometriosis',t:'Dismenorrea y endometriosis',s:'Endometriosis',esp:'Ginecología',upd:'diciembre de 2026',src:['eshre-endo'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Dismenorrea primaria:','comienza 6–12 meses después de la menarca, 1–3 días, examen normal.'),L('Sugestivo de endometriosis:','dismenorrea progresiva que no responde a AINE, dolor pélvico crónico, dispareunia profunda, disquecia o disuria cíclicas, infertilidad.'),H('Examen'),L('','Nódulos en fondo de saco, útero fijo en retroversión, masa anexial (endometrioma).'),H('Estudios'),L('Ecografía transvaginal:','endometriomas y enfermedad profunda; si es normal no descarta (ESHRE).'),L('La laparoscopía','ya no es necesaria para iniciar tratamiento empírico.'),H('Diagnóstico diferencial'),L('','Adenomiosis, miomas, EPI, quiste ovárico, síndrome de intestino irritable, cistitis intersticial, embarazo ectópico.')]),
B('cls','Clasificación',[tb(['Tipo','Rasgo'],[['Peritoneal superficial','Lesiones en peritoneo; ecografía normal'],['Endometrioma ovárico','Quiste en "vidrio esmerilado"'],['Profunda','Infiltra > 5 mm (tabique rectovaginal, vejiga, intestino)']])]),
B('ori','Orientaciones al prescriptor',[L('AINE para el dolor,','luego hormonal: anticonceptivo combinado (continuo o cíclico) o progestágeno (ESHRE).'),L('Segunda línea:','análogos de GnRH, DIU con levonorgestrel; derivar a ginecología.'),L('Deseo de embarazo o endometrioma > 3 cm:','derivar.')]),
B('amb','Tratamiento',[
O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h desde 1 día antes de la menstruación','',0,'1 comp de 400 mg VO c/8 h × 3 días'),
O('Naproxeno','naproxeno','500 mg VO y luego 250 mg c/6–8 h','',0,'1 comp de 500 mg VO, luego medio c/8 h'),
O('Anticonceptivo combinado','aco','1 comp/día, en forma continua si el dolor persiste','Contraindicado con migraña con aura, fumadora > 35 años, trombosis.',0,'1 comp VO/día sin pausa'),
O('Dienogest','dienogest','2 mg VO/día continuo','Si no tolera estrógenos. No está en IPS.',0)])]},
err:['Exigir laparoscopía antes de tratar.','Dar por normal una dismenorrea que empeora.','No preguntar por dispareunia y disquecia.','Estrógenos con contraindicación.']});

T.push({id:'ce',t:'Cuerpo extraño digestivo',s:'Cuerpo extraño',esp:'Gastroenterología',upd:'diciembre de 2026',src:['esge-ce'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Impactación de bolo:','disfagia súbita tras comer carne, sialorrea, no puede tragar la saliva (obstrucción completa).'),L('Objeto:','qué, cuándo, tamaño, forma (punzante, pila, imán).'),L('Signos de complicación:','dolor torácico o cervical, enfisema subcutáneo, fiebre, peritonitis (perforación).'),H('Estudios'),L('Radiografía cervical, de tórax y abdomen','si el objeto es radioopaco o desconocido; no en bolo alimentario sin complicaciones.'),L('TC','si se sospecha perforación o el objeto no es radioopaco (espina de pescado).'),L('No usar contraste baritado.','')]),
B('cls','Clasificación',[tb(['Situación','Endoscopía (ESGE)'],[['Pila en esófago, objeto punzante en esófago u obstrucción completa','Emergente: < 2 h (máx 6 h)'],['Otro cuerpo extraño en esófago sin obstrucción completa','Urgente: < 24 h'],['Punzante, imán, pila o objeto largo (> 6 cm) en estómago','Urgente: < 24 h'],['Romo mediano en estómago','< 72 h'],['Romo pequeño asintomático','Observar; sale solo'],['Paquetes de droga ("mulas")','No endoscopía: observar; cirugía si se rompe u obstruye']])]),
B('ori','Orientaciones al prescriptor',[L('La pila de botón en el esófago','quema la mucosa en horas: es la máxima urgencia.'),L('Los fármacos (glucagón, buscapina)','no deben retrasar la endoscopía.'),L('Tras un bolo impactado:','buscar la causa con biopsias (esofagitis eosinofílica, estenosis, cáncer).')]),
B('far','Tratamiento',[
N('Ayuno','y cabecera elevada; aspirar la saliva si hay obstrucción completa.'),
N('Endoscopía según la tabla.','Intubar si hay riesgo de aspiración.'),
O('Ondansetrón','ondansetron','4 mg IV si náuseas','',0,'½ amp de 8 mg IV lento'),
O('Omeprazol','omeprazol','40 mg IV/día si hubo lesión mucosa','',0,'1 fco de 40 mg IV')]),
B('av','Pedir a enfermería que avise si',[L('Dolor torácico,','fiebre, enfisema subcutáneo, vómitos con sangre o dolor abdominal.')],1)]},
err:['Esperar con una pila en el esófago.','Bario en sospecha de perforación.','Endoscopía en "mulas".','No estudiar la causa del bolo impactado.']});

T.push({id:'hipo',t:'Hipo persistente',s:'Hipo',esp:'Neurología',upd:'diciembre de 2026',src:['hipo'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Definición'),L('Persistente:','> 48 h. Intratable: > 1 mes. Ambos requieren buscar causa.'),H('Causas'),L('Digestivas:','reflujo, distensión gástrica, pancreatitis, tumores.'),L('Neurológicas:','ACV de tronco, tumores, esclerosis múltiple, meningitis.'),L('Torácicas y diafragmáticas:','neumonía, derrame, pericarditis, IAM inferior, tumores mediastinales.'),L('Metabólicas y fármacos:','uremia, hiponatremia, hipocalcemia, corticoides, benzodiazepinas, opioides, alcohol.'),H('Estudios'),L('','Electrolitos, calcio, creatinina, glucemia, radiografía de tórax, ECG; endoscopía, TC o RM según la sospecha.')]),
B('ori','Orientaciones al prescriptor',[L('Tratar la causa.',''),L('Maniobras primero:','apnea, beber agua fría, Valsalva, tracción de la lengua.'),L('Fármacos con poca evidencia:','baclofeno y metoclopramida son los únicos con ensayos; gabapentina como alternativa.'),L('Con reflujo:','IBP de prueba.')]),
B('amb','Tratamiento',[
O('Baclofeno','baclofeno','5–10 mg VO c/8 h','Evitar en ERC avanzada. No está en IPS.',0),
O('Metoclopramida','metoclopramida','10 mg VO o IV c/8 h','Acatisia.',0,'1 comp de 10 mg VO c/8 h'),
O('Haloperidol','haloperidol','2–5 mg VO o IM','Si fallan los anteriores. QT largo.',1,'½ amp de 5 mg IM'),
O('Omeprazol','omeprazol','20–40 mg VO/día','Si hay reflujo.',0,'1 cáps de 20 mg en ayunas')])]},
err:['No buscar la causa en el hipo persistente.','Pasar por alto un IAM inferior o una lesión de tronco.','Haloperidol sin ECG.']});

T.push({id:'afta',t:'Aftas orales',s:'Aftas',esp:'Otorrinolaringología',upd:'diciembre de 2026',src:['afta'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Úlcera redonda, dolorosa, fondo amarillo-grisáceo y halo rojo;','curan en 7–14 días sin cicatriz.'),H('Buscar causa sistémica si:'),L('','Aftas grandes, muy frecuentes, que no curan, o con úlceras genitales, uveítis, diarrea, pérdida de peso o fiebre.'),L('Estudios:','hemograma, ferritina, B12, folato; anticuerpos de celiaquía, VIH según el caso.'),H('Derivar para biopsia'),L('','Úlcera que no cura en 3 semanas, indurada o en fumador (cáncer oral).'),H('Diagnóstico diferencial'),L('','Herpes (vesículas en encía y paladar duro), Behçet, enfermedad de Crohn, celiaquía, neutropenia, fármacos (AINE, metotrexato), sífilis, cáncer.')]),
B('cls','Clasificación',[tb(['Tipo','Tamaño','Curación'],[['Menor (80 %)','< 1 cm','7–14 días'],['Mayor','> 1 cm, profunda','Semanas, con cicatriz'],['Herpetiforme','Múltiples de 1–3 mm','7–14 días']])]),
B('ori','Orientaciones al prescriptor',[L('Corticoide tópico','es la base del tratamiento.'),L('Evitar irritantes:','alimentos ácidos o picantes, cepillos duros, pastas con lauril sulfato.'),L('Corregir déficits','de hierro, B12 o folato.')]),
B('amb','Tratamiento',[
O('Triamcinolona en orabase','triamob','Aplicar c/8–12 h','No está en IPS.',0),
O('Clorhexidina enjuague','clorhexoral','Buches de 15 mL c/12 h','',0,'15 mL en buches 30 s c/12 h'),
O('Lidocaína tópica','lidocainatop','Antes de comer','Alivio del dolor.',0,'Gel 2 % antes de las comidas'),
O('Paracetamol','paracetamol','1 g VO c/8 h','',0,'2 comp de 500 mg VO')])]},
err:['No biopsiar una úlcera que no cura.','No preguntar por úlceras genitales u oculares (Behçet).','Antibiótico en aftas.']});
})();
