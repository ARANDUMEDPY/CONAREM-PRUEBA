/* Dosis · tanda 12: celulitis orbitaria, córnea, cuerpo extraño ORL, IRA, hipercalcemia, delirium */
(function(){const{L,N,H,O,C,B,P,fmt}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const PCM=O('Paracetamol','paracetamol','1 g VO o IV c/6–8 h','Máx 4 g/día.',0,'2 comp de 500 mg VO o 1 fco de 1 g IV');
const IBU=O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h con comida','Evitar en ERC, úlcera o anticoagulados.',0,'1 comp de 400 mg VO c/8 h');

T.push({id:'celorb',t:'Celulitis preseptal y orbitaria',s:'Celulitis periocular',esp:'Oftalmología',upd:'diciembre de 2026',src:['orbita','idsa-ppt'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Distinguir preseptal de orbitaria'),L('Preseptal:','edema y eritema palpebral, ojo blanco, sin dolor al mover el ojo, visión y motilidad normales.'),L('Orbitaria (urgencia):','dolor con los movimientos oculares, oftalmoplejía, proptosis, quemosis, baja de visión, defecto pupilar aferente, fiebre.'),H('Origen'),L('','Sinusitis etmoidal (la más frecuente), trauma o picadura, orzuelo, infección dental.'),H('Estudios'),L('TC de órbitas y senos con contraste','ante cualquier signo orbitario, si no se puede examinar o si no mejora en 24–48 h (absceso subperióstico).'),L('Laboratorio:','hemograma, PCR, hemocultivos en orbitaria.'),H('Diagnóstico diferencial'),L('','Orzuelo o chalazión (nódulo localizado), conjuntivitis, dermatitis de contacto, angioedema, picadura, trombosis del seno cavernoso (bilateral, pares craneales).')]),
B('cls','Clasificación',[tb(['Chandler','Estadio'],[['I','Celulitis preseptal'],['II','Celulitis orbitaria'],['III','Absceso subperióstico'],['IV','Absceso orbitario'],['V','Trombosis del seno cavernoso']])]),
B('ori','Orientaciones al prescriptor',[L('Preseptal leve en adulto:','antibiótico VO y control en 24–48 h.'),L('Orbitaria:','internar, antibiótico IV, oftalmología y ORL.'),L('Cubrir estafilococo, estreptococo y anaerobios','(origen sinusal); SAMR si hay factores de riesgo.'),L('Cirugía:','absceso grande, compromiso visual o falta de respuesta en 48 h.')]),
B('far','Tratamiento',[
H('Preseptal ambulatoria'),
O('Amoxicilina-sulbactam','amoxsulb','875/125 mg VO c/12 h × 7–10 días','',0,'1 comp VO c/12 h'),
O('Trimetoprima-sulfametoxazol','tmpsmx','160/800 mg VO c/12 h','Agregar si sospecha de SAMR.',0,'1 comp de 160/800 mg VO c/12 h'),
H('Orbitaria'),
O('Ceftriaxona','ceftriaxona','2 g IV c/24 h','',0,'1 fco de 1 g × 2 IV c/24 h'),
O('Vancomicina','vancomicina','15–20 mg/kg IV c/8–12 h','Cobertura de SAMR.',1,c=>fmt(c.w*15)+' mg IV en 1–2 h'),
O('Metronidazol','metronidazol','500 mg IV c/8 h','Si hay origen dental o sinusal crónico.',0,'1 fco de 500 mg IV c/8 h'),
H('Dolor y fiebre'),PCM,IBU]),
B('av','Pedir a enfermería que avise si',[L('Baja la visión,','aumenta la proptosis, dolor con los movimientos oculares, cefalea intensa o compromiso de conciencia.')],1)],
consultorio:[B('amb','Orzuelo y chalazión',[N('Orzuelo (agudo, doloroso):','compresas tibias 10 min 4 veces/día; antibiótico solo si hay celulitis.'),N('Chalazión (crónico, indoloro):','compresas tibias y masaje; si persiste > 1 mes, oftalmología (drenaje o corticoide intralesional).'),N('Recurrente:','higiene de párpados; en chalazión recurrente en adultos mayores, descartar carcinoma sebáceo.')])]},
err:['Tratar como preseptal una celulitis con dolor al mover el ojo.','No pedir TC ante signos orbitarios.','Olvidar la sinusitis como origen.','Alta sin control en 24–48 h.']});

T.push({id:'cornea',t:'Cuerpo extraño ocular y abrasión corneal',s:'Trauma ocular menor',esp:'Oftalmología',upd:'diciembre de 2026',src:['cornea'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Sensación de cuerpo extraño, dolor, lagrimeo, fotofobia','tras trauma, uñas, ramas, lentes de contacto o amolar o soldar.'),H('Examen'),L('Agudeza visual primero','(antes de cualquier gota).'),L('Anestésico tópico','(proparacaína) y fluoresceína con luz azul: la abrasión tiñe de verde.'),L('Evertir el párpado superior','(cuerpo extraño tarsal: rayas verticales).'),H('Signos de alarma: oftalmólogo ya'),L('','Herida penetrante (pupila irregular, Seidel positivo, cámara anterior aplanada), mecanismo de alta velocidad (martillar metal: pedir TC), quemadura química, infiltrado corneal o úlcera, hipema, baja visual importante.'),H('Diagnóstico diferencial'),L('','Queratitis herpética (dendrita), úlcera por lentes de contacto, conjuntivitis, glaucoma agudo, uveítis.')]),
B('ori','Orientaciones al prescriptor',[L('Quemadura química:','irrigar con SF 1–2 L de inmediato hasta pH neutro, antes de examinar.'),L('Retirar el cuerpo extraño superficial','con hisopo húmedo o aguja 25G tangencial bajo anestesia tópica; el anillo de óxido, oftalmología en 24 h.'),L('Antibiótico tópico','en abrasiones (evidencia débil); en usuarios de lentes de contacto cubrir Pseudomonas.'),L('No dar anestésico tópico para casa.',''),L('No ocluir el ojo','(no acelera la curación).')]),
B('far','Tratamiento',[
O('Proparacaína 0,5 %','proparacaina','1–2 gotas solo para el examen','Nunca indicar para el domicilio.',0,'1–2 gotas en el ojo afectado'),
O('Tobramicina oftálmica','tobramicina','1 gota c/6 h × 3–5 días (ungüento a la noche)','Cubre Pseudomonas en usuarios de lentes de contacto.',0,'1 gota c/6 h en el ojo afectado'),
IBU,PCM,
O('Toxoide tetánico','toxoide','0,5 mL IM si no está al día','',0,'0,5 mL IM')]),
B('av','Derivar a oftalmología si',[L('No mejora en 24–48 h,','empeora la visión, aparece un infiltrado blanco o hay signos de herida penetrante.')],1)]},
err:['Dar anestésico tópico para la casa.','No evertir el párpado.','Pasar por alto una herida penetrante por metal a alta velocidad.','Corticoide tópico sin evaluación oftalmológica.','No irrigar ya una quemadura química.']});

T.push({id:'ceorl',t:'Cuerpo extraño en oído y nariz',s:'Cuerpo extraño ORL',esp:'Otorrinolaringología',upd:'diciembre de 2026',src:['ce-orl'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Oído:','otalgia, hipoacusia, sensación de ocupación, otorrea o sangrado; a veces asintomático.'),L('Nariz:','rinorrea unilateral fétida, epistaxis, obstrucción unilateral (en niños, pensar en cuerpo extraño).'),H('Examen'),L('Otoscopía o rinoscopía:','tipo de objeto, impactación, lesión del conducto o del tímpano.'),H('Alarma: derivar a ORL'),L('','Pila de botón, objeto penetrante, imanes en ambas narinas, perforación timpánica, paciente no colaborador, fallo de 1–2 intentos.')]),
B('cls','Clasificación',[tb(['Objeto','Técnica'],[['Insecto vivo en oído','Matarlo primero con aceite mineral o lidocaína; luego irrigar o extraer'],['Objeto blando o irregular','Pinza de cocodrilo bajo visión directa'],['Esférico liso','Gancho o sonda detrás del objeto (no pinza: lo empuja)'],['Pequeño, no orgánico, tímpano sano','Irrigación con agua tibia'],['Orgánico (semillas)','No irrigar: se hinchan'],['Nariz','Presión positiva: tapar la narina libre y soplar ("beso de la madre") o sonarse fuerte']])]),
B('ori','Orientaciones al prescriptor',[L('Un buen intento con buena luz y técnica;','los intentos repetidos lesionan y hacen el retiro más difícil.'),L('Pila de botón en la nariz:','emergencia (necrosis septal en horas). No irrigar.'),L('Tras retirar:','revisar el conducto y el otro oído o narina.'),L('Lesión del conducto:','gotas de ciprofloxacina ótica 5–7 días.')]),
B('amb','Tratamiento',[
O('Ciprofloxacina ótica','ciproot','4 gotas c/12 h × 5–7 días','Si hubo lesión del conducto u otitis externa.',0,'4 gotas en el oído c/12 h'),
O('Oximetazolina','oximetazolina','2 gotas por narina antes del retiro nasal','Vasoconstricción; mejora la visión. No está en IPS.',0),
IBU,PCM])]},
err:['Irrigar semillas o con perforación.','Pinza sobre un objeto esférico.','Intentos repetidos en un niño que no colabora.','Esperar con una pila de botón.']});

T.push({id:'ira',t:'Insuficiencia renal aguda',s:'IRA',esp:'Nefrología',upd:'diciembre de 2026',src:['kdigo-ira'],nuevo:1,calc:['clcr'],
sc:{guardia:[
B('dx','Diagnóstico',[H('Definición (KDIGO)'),L('Creatinina sube ≥ 0,3 mg/dL en 48 h,','o ≥ 1,5 veces la basal en 7 días, o diuresis < 0,5 mL/kg/h por 6 h.'),H('Clasificar la causa'),L('Prerrenal:','hipovolemia, IC, cirrosis, sepsis, AINE, IECA/ARA2 con depleción. Urea/creatinina > 40 (urea en mg/dL), sodio urinario < 20, FENa < 1 % (FEUrea < 35 % con diuréticos).'),L('Renal:','necrosis tubular aguda (cilindros granulosos "barrosos"), nefritis intersticial (fármacos, eosinofiluria, fiebre, rash), glomerulonefritis (hematuria, cilindros hemáticos, proteinuria, HTA), rabdomiólisis, contraste.'),L('Posrenal:','HPB, tumores pélvicos, litiasis bilateral, sonda tapada: ecografía con hidronefrosis.'),H('Estudios'),L('','Creatinina, urea, electrolitos, gasometría, CPK, orina completa con sedimento, sodio y creatinina urinarios, ecografía renal y vesical, residuo posmiccional.'),H('Revisar fármacos'),L('','AINE, IECA/ARA2, diuréticos, aminoglucósidos, vancomicina, contraste, metformina (acidosis), litio.')]),
B('cls','Clasificación',[tb(['Estadio KDIGO','Creatinina','Diuresis'],[['1','1,5–1,9 × basal o ↑ ≥ 0,3 mg/dL','< 0,5 mL/kg/h por 6–12 h'],['2','2,0–2,9 × basal','< 0,5 mL/kg/h por ≥ 12 h'],['3','≥ 3 × basal, ≥ 4 mg/dL o diálisis','< 0,3 mL/kg/h por ≥ 24 h o anuria ≥ 12 h']])]),
B('ori','Orientaciones al prescriptor',[L('Suspender nefrotóxicos','y ajustar todas las dosis al filtrado.'),L('Prerrenal por hipovolemia:','cristaloides balanceados en bolos de 250–500 mL y reevaluar; evitar la sobrecarga.'),L('Posrenal:','sonda vesical o urología.'),L('Diuréticos solo para la sobrecarga,','no para "proteger" el riñón.'),L('Diálisis urgente (AEIOU):','acidosis grave refractaria, hiperpotasemia refractaria, intoxicación dializable, sobrecarga con edema pulmonar refractario, uremia (pericarditis, encefalopatía, sangrado).')]),
B('far','Tratamiento',[
O('Ringer lactato','cristaloide','250–500 mL en 15–30 min y reevaluar','Solo si hay hipovolemia.',0,'500 mL IV en 30 min'),
O('Furosemida','furosemida','40–80 mg IV si hay sobrecarga','Doblar si no responde en 2 h.',0,'2–4 amp de 20 mg IV'),
N('Hiperpotasemia:','ver tema; acidosis: bicarbonato si pH < 7,2 y no hay sobrecarga.'),
N('Ajustar dosis','con la calculadora de clearance (la creatinina no es estable: usar con cautela).')]),
B('av','Pedir a enfermería que avise si',[L('Diuresis < 0,5 mL/kg/h','por 6 h, K > 5,5, disnea o saturación en caída, confusión.')],1)],
sala:[B('pl','Planilla',[P([
['Dieta','Hiposódica; proteínas 0,8–1 g/kg; restringir potasio si K alto.'],
['Control de signos vitales','PA, FC, saturación c/6 h; peso diario.'],
['Hidratación','Según volemia: reponer si hay déficit; restringir si hay sobrecarga.'],
['Medicación',['Suspender AINE, IECA/ARA2, metformina y nefrotóxicos.','Ajustar antibióticos al filtrado.','Furosemida solo si sobrecarga.']],
['Estudios','Creatinina, urea, electrolitos y gasometría diarios; orina completa; ecografía renal.'],
['Cuidados de enfermería','Balance hídrico estricto, diuresis horaria si oligúrico.'],
['Avisar a guardia si','Diuresis < 0,5 mL/kg/h por 6 h, K > 5,5, disnea, confusión.']])])]},
err:['No hacer ecografía (posrenal).','Seguir con AINE o IECA.','Diurético para "sacar" la oliguria sin sobrecarga.','No ajustar dosis.','Hidratar sin reevaluar.']});

T.push({id:'hipercalcemia',t:'Hipercalcemia',s:'Hipercalcemia',esp:'Endocrinología',upd:'diciembre de 2026',src:['es-hcm'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('"Huesos, piedras, quejidos abdominales y tonos psíquicos":','dolor óseo, litiasis, constipación, náuseas, poliuria, deshidratación, confusión, debilidad.'),L('ECG:','QT corto, bradiarritmias.'),H('Corregir por albúmina'),L('Ca corregido','= Ca + 0,8 × (4 − albúmina); o medir calcio iónico.'),H('Causas'),L('PTH alta o normal:','hiperparatiroidismo primario (ambulatorio, leve), litio.'),L('PTH suprimida:','cáncer (PTHrP, metástasis óseas, mieloma; suele ser grave), granulomatosis (vitamina D), intoxicación por vitamina D, inmovilización, hipertiroidismo, tiazidas.'),H('Estudios'),L('','PTH, PTHrP, 25-OH vitamina D, fósforo, creatinina, electroforesis de proteínas, radiografía de tórax; buscar el cáncer.')]),
B('cls','Clasificación',[tb(['Gravedad','Ca total corregido (mg/dL)','Conducta'],[['Leve','< 12','Tratar la causa; hidratación oral'],['Moderada','12–14','Tratar si hay síntomas'],['Grave','> 14 o con síntomas','Hidratación IV + calcitonina + bisfosfonato o denosumab']])]),
B('ori','Orientaciones al prescriptor',[L('Primero hidratar con SF:','es lo que más rápido baja el calcio.'),L('Calcitonina','para las primeras 48 h + zoledrónico o denosumab (efecto en 2–4 días) en la grave (Endocrine Society 2023).'),L('Denosumab preferido','en ERC o hipercalcemia refractaria.'),L('Furosemida solo si hay sobrecarga,','no de rutina.'),L('Suspender:','tiazidas, calcio, vitamina D, litio.'),L('Corticoides','si es por granulomatosis o linfoma (exceso de vitamina D).')]),
B('far','Tratamiento',[
O('Solución fisiológica 0,9 %','cristaloide','200–300 mL/h; diuresis objetivo 100–150 mL/h','Ajustar en IC o ERC.',0,'SF 1.000 mL c/4 h'),
O('Calcitonina','calcitonina','4 UI/kg SC o IM c/12 h × 48 h','No está en IPS.',0),
O('Ácido zoledrónico','zoledronico','4 mg IV en 15 min','Evitar si ClCr < 30.',1,'4 mg en 100 mL SF en 15–30 min'),
O('Denosumab','denosumab','120 mg SC','Preferido en ERC; vigilar hipocalcemia.',1),
O('Hidrocortisona','hidrocortisona','200–300 mg IV/día o prednisona 40–60 mg/día','Granulomatosis, linfoma, mieloma.',0,'1 fco de 100 mg IV c/8 h'),
O('Furosemida','furosemida','20–40 mg IV solo con sobrecarga','Tras rehidratar.',0,'1–2 amp de 20 mg IV')]),
B('av','Pedir a enfermería que avise si',[L('Confusión,','diuresis < 100 mL/h, disnea o edemas, arritmia.')],1)]},
err:['Furosemida antes de hidratar.','No corregir el calcio por albúmina.','Bisfosfonato en ERC avanzada.','No buscar el cáncer con PTH suprimida.']});

T.push({id:'delirium',t:'Delirium (síndrome confusional agudo)',s:'Delirium',esp:'Psiquiatría',upd:'diciembre de 2026',src:['nice-del','padis'],nuevo:1,
sc:{sala:[
B('dx','Diagnóstico',[H('Clínica'),L('Inicio agudo y curso fluctuante,','inatención (no puede decir los meses al revés), pensamiento desorganizado o alteración de la conciencia.'),L('Formas:','hiperactiva (agitación), hipoactiva (somnolencia; la más frecuente y la que se pasa por alto), mixta.'),L('Herramienta:','4AT o CAM.'),H('Buscar la causa (siempre)'),L('Infecciones:','urinaria, neumonía, sepsis.'),L('Fármacos:','benzodiazepinas, opioides, anticolinérgicos, antihistamínicos, corticoides; abstinencia de alcohol o benzodiazepinas.'),L('Metabólicas:','hipoglucemia, hiponatremia, hipercalcemia, uremia, hipoxemia, hipercapnia.'),L('Otras:','retención urinaria, fecaloma, dolor, deshidratación, ACV, IAM, privación de sueño.'),H('Estudios'),L('','Glucemia, electrolitos con calcio, creatinina, hemograma, orina, saturación o gasometría, ECG; TC si hay foco neurológico, caída o anticoagulación.'),H('Diagnóstico diferencial'),L('','Demencia (inicio lento, sin fluctuación), depresión, psicosis, estado no convulsivo, afasia.')]),
B('ori','Orientaciones al prescriptor',[L('Tratar la causa','y retirar fármacos deliriógenos.'),L('Medidas no farmacológicas primero:','son las únicas que previenen (NICE).'),L('Antipsicótico solo si hay angustia o riesgo','para el paciente o terceros, a dosis baja y por poco tiempo.'),L('Evitar benzodiazepinas','salvo abstinencia alcohólica o de benzodiazepinas.'),L('Parkinson o demencia con cuerpos de Lewy:','evitar haloperidol; quetiapina en dosis baja.')]),
B('far','Tratamiento',[
N('Medidas:','reorientar (reloj, calendario), familiar presente, anteojos y audífonos, luz de día y oscuridad de noche, movilizar, hidratar, evitar sujeciones y sondas innecesarias.'),
O('Haloperidol','haloperidol','0,5–1 mg VO o IM; repetir c/1–2 h (máx 5 mg/día en ancianos)','ECG: QT. No en Parkinson.',1,'0,5–1 mg (¼ amp de 5 mg) IM'),
O('Quetiapina','quetiapina','12,5–25 mg VO c/12 h','Preferida en Parkinson o Lewy.',0,'¼ comp de 100 mg VO a la noche'),
O('Diazepam','diazepam','10 mg VO o IV c/6–8 h según escala','Solo en abstinencia alcohólica.',1,'1 comp de 10 mg VO'),
O('Tiamina','tiamina','200–500 mg IV c/8 h','Si hay alcoholismo o desnutrición, antes de la glucosa.',0)])]},
err:['No buscar la causa.','Benzodiazepinas para sedar a un anciano.','Pasar por alto el delirium hipoactivo.','Sujeción mecánica como primera medida.','Haloperidol en Parkinson.']});
})();
