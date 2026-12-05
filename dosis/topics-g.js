/* Dosis · tanda 3: hígado y abdomen */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const CX='Cirugía general';

T.push({id:'ascitis',t:'Ascitis en la cirrosis',s:'Ascitis',esp:'Gastroenterología',upd:'diciembre de 2026',src:['aasld-asc'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Aumento del perímetro abdominal,','matidez desplazable, onda líquida; edemas, hernia umbilical. Estigmas de cirrosis: arañas vasculares, eritema palmar, ginecomastia, ictericia, circulación colateral.'),H('Estudios'),L('Paracentesis diagnóstica','en toda ascitis nueva y en todo cirrótico con ascitis que se interna o empeora (fiebre, dolor, encefalopatía, insuficiencia renal). La coagulopatía no la contraindica.'),L('En el líquido:','recuento de células con PMN, albúmina (para el GASA), proteínas totales, cultivo en frascos de hemocultivo al lado de la cama. Según sospecha: glucosa, LDH, amilasa, ADA, citología.'),L('GASA','(albúmina sérica − albúmina del líquido) ≥ 1,1 g/dL = hipertensión portal.'),L('Laboratorio:','creatinina, Na, K, hemograma, TP/INR, bilirrubina, albúmina; Na urinario si se ajustan diuréticos.'),L('Ecografía con doppler:','hígado, bazo, trombosis portal, hepatocarcinoma.'),H('Diagnóstico diferencial'),L('GASA ≥ 1,1:','cirrosis, insuficiencia cardíaca, Budd-Chiari, metástasis hepáticas masivas.'),L('GASA < 1,1:','carcinomatosis peritoneal, tuberculosis peritoneal, pancreatitis, síndrome nefrótico.')]),
B('cls','Clasificación',[tb(['Grado','Hallazgo','Tratamiento'],[['1 · leve','Solo por ecografía','Restricción de sodio'],['2 · moderada','Distensión moderada simétrica','Sodio + diuréticos'],['3 · grave','Distensión a tensión','Paracentesis evacuadora + diuréticos'],['Refractaria','No responde o no tolera diuréticos en dosis máximas','Paracentesis seriadas, TIPS, trasplante']],'Club Internacional de la Ascitis.')]),
B('ori','Orientaciones al prescriptor',[L('Sodio 2 g/día','(≈ 88 mEq). Restringir líquidos solo si Na < 125.'),L('Diuréticos en proporción 100:40','(espironolactona : furosemida). Meta: bajar ≤ 0,5 kg/día sin edemas, ≤ 1 kg/día con edemas.'),L('Paracentesis > 5 L:','reponer albúmina 6–8 g por litro extraído.'),L('Evitar:','AINE, IECA y ARA II, aminoglucósidos.')]),
B('far','Tratamiento',[
O('Espironolactona','espironolactona','100 mg VO/día; subir de a 100 mg c/3–5 días hasta 400 mg','',0,'1 comp de 100 mg VO a la mañana'),
O('Furosemida','furosemida','40 mg VO/día; subir de a 40 mg hasta 160 mg','Siempre con espironolactona (100:40).',0,'1 comp de 40 mg VO a la mañana'),
N('Grado 3 o refractaria: paracentesis evacuadora.',''),
O('Albúmina 20 %','albumina','6–8 g por litro extraído si se sacan > 5 L','Ejemplo: 8 L → 48–64 g.',0,'1 vial de 50 mL (10 g) cada 1,5 L extraídos, IV en 30–60 min al terminar')]),
B('av','Pedir a enfermería que avise si',[L('Fiebre,','dolor abdominal, confusión, diuresis < 500 mL/día, sangrado o hipotensión tras la paracentesis.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Hiposódica 2 g de sodio, 1,2–1,5 g/kg de proteínas, colación nocturna. Sin restricción de líquidos salvo Na < 125.'],
['Control de signos vitales','PA, FC, temperatura c/6 h. Peso y perímetro abdominal diarios.'],
['Hidratación','Sin sueros de mantenimiento.'],
['Medicación',['Espironolactona 100 mg + furosemida 40 mg VO a la mañana.','Profilaxis de PBE si corresponde.','Lactulosa si hubo encefalopatía.','Suspender AINE, IECA, ARA II.']],
['Estudios','Creatinina, Na, K c/48–72 h; líquido ascítico al ingreso.'],
['Cuidados de enfermería','Balance hídrico, peso diario en ayunas, control del sitio de punción.'],
['Avisar a guardia si','Fiebre, dolor abdominal, confusión, Na < 125, K > 5,5, creatinina en ascenso.']])])],
consultorio:[B('amb','Seguimiento',[N('Peso diario','y consulta si baja > 1 kg/día o aparecen calambres, confusión o mareo.'),N('Laboratorio','a la semana de cada ajuste de diuréticos.'),N('Derivar a hepatología','para evaluación de trasplante (MELD ≥ 15 o ascitis refractaria).')])]},
err:['No hacer paracentesis diagnóstica al internar.','Restringir líquidos con Na normal.','Furosemida sola.','Paracentesis grande sin albúmina.']});

T.push({id:'pbe',t:'Peritonitis bacteriana espontánea',s:'PBE',esp:'Gastroenterología',upd:'diciembre de 2026',src:['aasld-asc'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Puede ser silente.','Fiebre, dolor o sensibilidad abdominal, diarrea, encefalopatía que empeora, insuficiencia renal, hipotensión.'),H('Estudios'),L('Paracentesis antes del antibiótico:','PMN ≥ 250/mm³ confirma.'),L('Cultivo:','10 mL en cada frasco de hemocultivo al lado de la cama; hemocultivos.'),L('Laboratorio:','creatinina, urea, bilirrubina (para decidir albúmina), hemograma, TP.'),H('Peritonitis secundaria (cirugía)'),L('','Sospechar si en el líquido hay ≥ 2 de: proteínas > 1 g/dL, glucosa < 50 mg/dL, LDH > LDH sérica normal, o flora polimicrobiana. Pedir TC.'),H('Diagnóstico diferencial'),L('','Bacterascitis (cultivo positivo con PMN < 250), ascitis neutrocítica con cultivo negativo (se trata igual), peritonitis secundaria, tuberculosis peritoneal.')]),
B('cls','Clasificación',[tb(['Situación','PMN','Cultivo','Conducta'],[['PBE','≥ 250','Positivo (monomicrobiano)','Tratar'],['Ascitis neutrocítica','≥ 250','Negativo','Tratar igual'],['Bacterascitis','< 250','Positivo','Repetir paracentesis; tratar si hay síntomas'],['Peritonitis secundaria','Muy altos','Polimicrobiano','TC y cirugía']])]),
B('ori','Orientaciones al prescriptor',[L('Antibiótico 5 días.',''),L('Nosocomial o con antibiótico reciente:','amplio espectro (piperacilina-tazobactam o carbapenem).'),L('Albúmina','si creatinina > 1 mg/dL, urea > 64 mg/dL (BUN > 30) o bilirrubina > 4 mg/dL: reduce la insuficiencia renal y la mortalidad.'),L('Suspender betabloqueantes','si hay hipotensión o insuficiencia renal.')]),
B('far','Tratamiento',[
H('Elegir una de las opciones:'),
O('Cefotaxima','cefotaxima','2 g IV c/8 h × 5 días','',0,'2 fco de 1 g en 100 mL SF IV c/8 h'),
O('Ceftriaxona','ceftriaxona','1–2 g IV c/24 h × 5 días','',0,'1–2 fco de 1 g IV c/24 h'),
O('Piperacilina + tazobactam','piptazo','4,5 g IV c/6 h','Nosocomial o con exposición reciente a antibióticos.',0,'1 fco de 4,5 g en 100 mL SF c/6 h'),
O('Albúmina 20 %','albumina','1,5 g/kg el día 1 y 1 g/kg el día 3','Con los criterios de arriba.',0,c=>Math.round(c.w*1.5/10)+' viales de 50 mL (10 g) el día 1 → '+Math.round(c.w/10)+' viales el día 3'),
N('Profilaxis secundaria','después del 1.er episodio, de por vida o hasta el trasplante.'),
O('Ciprofloxacina','ciprofloxacina','500 mg VO/día','Alternativa: TMP-SMX 160/800 mg/día.',0,'1 comp de 500 mg VO/día')]),
B('av','Pedir a enfermería que avise si',[L('PAS < 90,','diuresis < 500 mL/día, confusión, fiebre que persiste o dolor que aumenta.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Hiposódica 2 g; proteínas normales.'],
['Control de signos vitales','PA, FC, temperatura y conciencia c/6 h; diuresis.'],
['Hidratación','Sin sueros salvo hipovolemia; la albúmina según esquema.'],
['Medicación',['Cefotaxima 2 g IV c/8 h o ceftriaxona 1–2 g/día × 5 días.','Albúmina día 1 y día 3 si corresponde.','Lactulosa si hay encefalopatía.','Suspender diuréticos y betabloqueantes si hay insuficiencia renal o hipotensión.']],
['Estudios','Creatinina diaria; paracentesis de control a las 48 h si no mejora (PMN debe bajar ≥ 25 %).'],
['Cuidados de enfermería','Balance hídrico, control de conciencia.'],
['Avisar a guardia si','Creatinina en ascenso, oliguria, PAS < 90, confusión.']])])]},
err:['Iniciar antibiótico sin paracentesis.','No dar albúmina con criterios de riesgo renal.','Olvidar la profilaxis secundaria.','No pensar en peritonitis secundaria con flora polimicrobiana.']});

T.push({id:'eh',t:'Encefalopatía hepática',s:'Encefalopatía hepática',esp:'Gastroenterología',upd:'diciembre de 2026',src:['easl-eh'],nuevo:1,calc:['glasgow'],
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Alteración del sueño,','bradipsiquia, desorientación, cambios de conducta, somnolencia hasta coma; asterixis (flapping), fetor hepático.'),L('Es un diagnóstico de exclusión','en un paciente con hepatopatía o shunt portosistémico.'),H('Estudios'),L('Buscar el desencadenante:','hemograma, glucemia, Na, K, creatinina, urea, gasometría, hemocultivos, orina, paracentesis (PBE), radiografía, tacto rectal o búsqueda de sangrado digestivo.'),L('Amoníaco:','un valor normal hace poco probable la encefalopatía; un valor alto no la confirma ni sirve para seguirla.'),L('TC de cráneo:','si hay focalidad, trauma, primer episodio o no mejora en 48 h.'),H('Desencadenantes'),L('','Infección (PBE), sangrado digestivo, constipación, diuréticos o deshidratación, hipopotasemia, hiponatremia, benzodiacepinas u opioides, alcohol, TIPS, falta de adherencia a la lactulosa.'),H('Diagnóstico diferencial'),L('','Hipoglucemia, Wernicke, intoxicación o abstinencia alcohólica, hematoma subdural, sepsis, hiponatremia, uremia, fármacos sedantes, estado epiléptico no convulsivo.')]),
B('cls','Clasificación',[tb(['West Haven','Clínica'],[['Mínima','Solo en pruebas psicométricas'],['Grado 1','Alteración del sueño, ansiedad, euforia, atención disminuida'],['Grado 2','Desorientación en tiempo, letargo, asterixis'],['Grado 3','Somnolencia, estupor, desorientación en espacio, conducta extraña'],['Grado 4','Coma']],'Grados 1 encubierta; 2–4 manifiesta.')]),
B('ori','Orientaciones al prescriptor',[L('Tratar el desencadenante','resuelve la mayoría.'),L('Lactulosa:','meta 2–3 deposiciones blandas por día.'),L('No restringir proteínas:','1,2–1,5 g/kg/día.'),L('Grado 3–4:','proteger la vía aérea (UTI).')]),
B('far','Tratamiento',[
O('Lactulosa','lactulosa','25 mL VO c/1–2 h hasta 2 deposiciones, luego 15–30 mL c/8–12 h','Por SNG si no traga.',0,'25 mL de jarabe VO o por SNG c/1–2 h al inicio'),
O('Enema de lactulosa','lactulosa','300 mL de lactulosa + 700 mL de agua por vía rectal c/6–8 h','Si no puede recibir por vía oral.',0,'300 mL de jarabe en 700 mL de agua, retener 30–60 min'),
O('Rifaximina','rifaximina','550 mg VO c/12 h','Agregar en la recurrencia. No está en IPS.'),
N('Tiamina 100 mg IV','si hay alcoholismo o desnutrición.')]),
B('av','Pedir a enfermería que avise si',[L('Glasgow baja,','no hay deposiciones en 12 h, vómitos, fiebre, melena o glucemia < 70.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Proteínas 1,2–1,5 g/kg, colación nocturna; por SNG si no traga. Ayuno solo si hay riesgo de aspiración.'],
['Control de signos vitales','Grado de encefalopatía y Glasgow c/4–6 h; glucemia c/6 h.'],
['Hidratación','SF o D5 % según glucemia y Na; corregir K.'],
['Medicación',['Lactulosa para 2–3 deposiciones/día.','Antibiótico si hay infección.','Suspender benzodiacepinas y opioides; evitar diuréticos mientras dure.']],
['Estudios','Na, K, creatinina, glucemia diarios; hemocultivos y paracentesis al ingreso.'],
['Cuidados de enfermería','Cabecera a 30°, barandas, registro de deposiciones, aspiración disponible.'],
['Avisar a guardia si','Glasgow ≤ 8, < 2 deposiciones/día, vómitos, melena, fiebre.']])])],
consultorio:[B('amb','Prevención secundaria',[N('Lactulosa indefinida','tras el 1.er episodio, ajustada a 2–3 deposiciones.'),N('Rifaximina','si recurre.'),N('No conducir','y evitar sedantes.')])]},
err:['Restringir proteínas.','Pedir amoníaco seriado para guiar el tratamiento.','No buscar el desencadenante.','Benzodiacepinas para la agitación.']});

T.push({id:'pancreatitis',t:'Pancreatitis aguda',s:'Pancreatitis',esp:'Gastroenterología',upd:'diciembre de 2026',src:['acg-pa'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Dolor epigástrico','intenso, persistente, irradiado en cinturón o al dorso, con náuseas y vómitos.'),L('Examen:','distensión, defensa; signos de Cullen o Grey Turner (sangrado retroperitoneal, raros y graves).'),H('Criterios (2 de 3)'),L('','1) dolor típico; 2) lipasa o amilasa > 3 veces el valor normal; 3) imagen compatible.'),H('Estudios'),L('Lipasa','(preferida sobre amilasa).'),L('Ecografía abdominal','al ingreso en todos: litiasis biliar.'),L('TC con contraste:','solo si hay duda diagnóstica o no mejora a las 48–72 h (necrosis).'),L('Laboratorio:','hemograma, hematocrito, urea, creatinina, glucemia, calcio, triglicéridos, transaminasas, bilirrubina, gasometría, PCR a las 48 h.'),H('Causas'),L('','Litiasis biliar (la más frecuente), alcohol, triglicéridos > 1.000 mg/dL, post-CPRE, hipercalcemia, fármacos (azatioprina, ácido valproico, tiazidas), trauma, tumores.'),H('Diagnóstico diferencial'),L('','Úlcera perforada, colecistitis, colangitis, isquemia mesentérica, obstrucción intestinal, IAM inferior, disección o rotura de aneurisma aórtico, cetoacidosis.')]),
B('cls','Clasificación',[tb(['Gravedad (Atlanta revisada)','Definición'],[['Leve','Sin falla orgánica ni complicaciones'],['Moderadamente grave','Falla orgánica transitoria (< 48 h) o complicaciones locales o sistémicas'],['Grave','Falla orgánica persistente (> 48 h)']],'BISAP ≥ 3 al ingreso predice gravedad: urea > 25 mg/dL (BUN), alteración de conciencia, SIRS, edad > 60, derrame pleural.')]),
B('ori','Orientaciones al prescriptor',[L('Hidratación moderada','con Ringer lactato; la agresiva aumenta la sobrecarga sin beneficio (ACG 2024).'),L('Alimentación oral precoz','(en 24–48 h) con dieta blanda si tolera; no esperar que baje la lipasa.'),L('Sin antibiótico profiláctico,','aun en la necrotizante; solo si hay infección.'),L('CPRE en < 24 h','solo si hay colangitis. Colecistectomía en la misma internación si es biliar leve.')]),
B('far','Tratamiento',[
O('Ringer lactato','cristaloide','10 mL/kg en bolo si hay hipovolemia; luego 1,5 mL/kg/h','Reevaluar c/6–12 h (FC, diuresis, hematocrito, urea). Bajar a mantenimiento a las 24–48 h.',0,c=>fmt(c.w*10)+' mL IV en 1–2 h si hay hipovolemia → '+fmt(c.w*1.5)+' mL/h'),
N('Analgesia.',''),H('Elegir según intensidad:'),
O('Paracetamol','paracetamol','1 g IV c/6 h','',0,'1 fco de 1 g IV c/6 h'),
O('Tramadol','tramadol','50–100 mg IV c/6–8 h','',0,'1–2 mL de amp de 50 mg/mL en 100 mL SF IV c/8 h'),
O('Morfina','morfina','2–4 mg IV c/4 h a demanda','Dolor intenso.',true,'1 amp de 10 mg + 9 mL SF: 2–4 mL IV'),
O('Ondansetrón','ondansetron','4–8 mg IV c/8 h','Náuseas y vómitos.',0,'½–1 amp de 8 mg/4 mL IV c/8 h'),
N('Hipertrigliceridemia > 1.000:','insulina en infusión si hay hiperglucemia; considerar plasmaféresis en casos graves.')]),
B('av','Pedir a enfermería que avise si',[L('PAS < 90,','FC > 120, SatO₂ < 92 %, diuresis < 0,5 mL/kg/h, fiebre, ictericia o confusión.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Blanda hipograsa VO en 24–48 h si tolera; si no, enteral por sonda. Sin ayuno prolongado.'],
['Control de signos vitales','PA, FC, FR, SatO₂ c/4 h; diuresis c/6 h.'],
['Hidratación',c=>['Ringer lactato '+fmt(c.w*1.5)+' mL/h las primeras 24 h; reevaluar c/6–12 h.','Bajar a mantenimiento cuando coma.']],
['Medicación',['Paracetamol 1 g IV c/6 h + tramadol o morfina si hace falta.','Ondansetrón 4 mg c/8 h si vómitos.','Enoxaparina 40 mg SC/día.','Sin antibióticos profilácticos.']],
['Estudios','Hematocrito, urea, creatinina c/12–24 h las primeras 48 h; PCR a las 48 h; TC si no mejora a las 72 h.'],
['Cuidados de enfermería','Balance hídrico, control del dolor, glucemia capilar c/6 h.'],
['Avisar a guardia si','PAS < 90, SatO₂ < 92 %, oliguria, fiebre, ictericia, dolor que empeora.']])])]},
err:['Hidratación agresiva sin reevaluar.','Ayuno hasta que baje la lipasa.','Antibiótico profiláctico.','TC al ingreso sin duda diagnóstica.']});

T.push({id:'colecistitis',t:'Colecistitis aguda',s:'Colecistitis',esp:CX,upd:'diciembre de 2026',src:['tg18'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Dolor en hipocondrio derecho','o epigastrio > 6 h, con náuseas, vómitos y fiebre; a menudo cólicos biliares previos.'),L('Murphy positivo:','detención de la inspiración al palpar el hipocondrio derecho.'),H('Criterios (Tokio 2018)'),L('A. Locales:','Murphy, dolor o masa en hipocondrio derecho.'),L('B. Sistémicos:','fiebre, PCR alta, leucocitosis.'),L('C. Imagen:','hallazgos de colecistitis.'),L('','Sospecha: A + B. Definitiva: A + B + C.'),H('Estudios'),L('Ecografía:','engrosamiento de la pared > 4 mm, distensión, líquido perivesicular, litiasis enclavada, Murphy ecográfico.'),L('Laboratorio:','hemograma, PCR, bilirrubina, transaminasas, FA, GGT, lipasa, creatinina, coagulación.'),H('Diagnóstico diferencial'),L('','Colangitis (fiebre + ictericia + dolor), pancreatitis, úlcera péptica, hepatitis, pielonefritis derecha, neumonía basal, IAM inferior, apendicitis subhepática.')]),
B('cls','Clasificación',[tb(['Grado (Tokio 2018)','Criterios','Conducta'],[['I · leve','Sin criterios de II ni III','Colecistectomía laparoscópica temprana'],['II · moderada','Leucocitos > 18.000, masa palpable, > 72 h de evolución o inflamación local marcada','Colecistectomía temprana en centro con experiencia; drenaje si no es posible'],['III · grave','Disfunción de órgano: cardiovascular, neurológica, respiratoria, renal, hepática o hematológica','Soporte, antibiótico y drenaje percutáneo si no puede operarse']])]),
B('ori','Orientaciones al prescriptor',[L('Colecistectomía laparoscópica temprana','(idealmente en < 72 h) es el tratamiento.'),L('Antibiótico','desde el diagnóstico; suspender a las 24 h de la cirugía en grado I–II sin complicaciones.'),L('Colangitis asociada:','CPRE.')]),
B('far','Tratamiento',[
H('Elegir según gravedad:'),
O('Ceftriaxona + metronidazol','ceftriaxona','Ceftriaxona 2 g IV c/24 h + metronidazol 500 mg IV c/8 h','Grado I–II.',0,'2 fco de 1 g de ceftriaxona IV c/24 h + metronidazol 1 fco de 500 mg IV c/8 h'),
O('Amoxicilina + sulbactam','amoxsulb','1,5 g IV c/6–8 h','Grado I.',0,'1 fco de 1 g + 500 mg IV c/6 h'),
O('Piperacilina + tazobactam','piptazo','4,5 g IV c/6 h','Grado III o nosocomial.',0,'1 fco de 4,5 g en 100 mL SF c/6 h'),
N('Analgesia.',''),
O('Ketorolac','ketorolac','30 mg IV c/8 h','Evitar en ERC, sangrado o > 65 años.',0,'½ amp de 60 mg IV c/8 h'),
O('Hioscina','hioscina','20 mg IV c/8 h','Para el componente cólico.',0,'1 amp de 20 mg IV c/8 h')]),
B('av','Pedir a enfermería que avise si',[L('Fiebre > 38,5 °C,','ictericia, confusión, PAS < 90 o dolor que se generaliza.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Ayuno hasta la cirugía.'],
['Control de signos vitales','PA, FC, temperatura c/6 h.'],
['Hidratación','SF o Ringer 2.000 mL/día con KCl 20 mEq/L.'],
['Medicación',['Antibiótico según gravedad.','Paracetamol 1 g IV c/6 h ± ketorolac.','Ondansetrón 4 mg c/8 h si vómitos.','Enoxaparina 40 mg SC/día (suspender 12 h antes de la cirugía).']],
['Estudios','Hemograma, PCR, hepatograma, lipasa c/24–48 h.'],
['Cuidados de enfermería','Prequirúrgico: ayuno, consentimiento, grupo y factor.'],
['Avisar a guardia si','Fiebre, ictericia, confusión, PAS < 90, abdomen en tabla.']])])]},
err:['Postergar la colecistectomía 6 semanas en el grado I.','Antibiótico prolongado tras la cirugía sin complicaciones.','No buscar colangitis.']});

T.push({id:'apendicitis',t:'Apendicitis aguda',s:'Apendicitis',esp:CX,upd:'diciembre de 2026',src:['wses-ap'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Secuencia típica:','dolor periumbilical que migra a la fosa ilíaca derecha, anorexia, náuseas o vómitos, fiebre baja.'),L('Examen:','dolor en McBurney, defensa, Blumberg (rebote), Rovsing, psoas, obturador.'),L('Atípica en:','ancianos, embarazadas (dolor más alto), apéndice retrocecal o pélvico, inmunosuprimidos.'),H('Estudios'),L('Puntajes:','Alvarado o AIR para estimar la probabilidad.'),L('Laboratorio:','hemograma (leucocitosis con desviación), PCR, orina, prueba de embarazo en mujeres en edad fértil.'),L('Ecografía','primero; TC en adultos con duda (WSES 2020).'),H('Diagnóstico diferencial'),L('','Adenitis mesentérica, gastroenteritis, ileítis (Crohn), diverticulitis derecha, cólico renal, pielonefritis, embarazo ectópico, quiste de ovario roto o torsión, EPI.')]),
B('cls','Clasificación',[tb(['Tipo','Hallazgos','Conducta'],[['No complicada','Sin perforación, absceso ni flemón','Apendicectomía laparoscópica; antibióticos solos en casos seleccionados'],['Complicada con flemón o absceso','Masa o colección','Absceso > 3–4 cm: drenaje percutáneo y antibiótico'],['Perforada con peritonitis','Peritonitis difusa','Cirugía urgente']]),tb(['Alvarado','Puntos'],[['Migración del dolor, anorexia, náuseas o vómitos, rebote, fiebre ≥ 37,3 °C, desviación a la izquierda','1 c/u'],['Dolor en fosa ilíaca derecha, leucocitosis > 10.000','2 c/u']],'≤ 4: poco probable; 5–6: imagen; ≥ 7: probable.')]),
B('ori','Orientaciones al prescriptor',[L('Analgesia','no enmascara el diagnóstico: darla.'),L('Antibiótico profiláctico','antes de la cirugía en todos.'),L('Complicada:','antibiótico 3–5 días después de la cirugía (no más si hubo buen control del foco).')]),
B('far','Tratamiento',[
H('Elegir una de las opciones:'),
O('Ceftriaxona + metronidazol','ceftriaxona','Ceftriaxona 2 g IV + metronidazol 500 mg IV','No complicada: dosis única preoperatoria. Complicada: ceftriaxona c/24 h + metronidazol c/8 h × 3–5 días.',0,'2 fco de 1 g IV + 1 fco de metronidazol 500 mg IV'),
O('Amoxicilina + sulbactam','amoxsulb','1,5 g IV c/6–8 h','',0,'1 fco de 1 g + 500 mg IV c/6 h'),
O('Cefazolina + metronidazol','cefazolina','2 g IV + 500 mg IV antes de la incisión','Profilaxis en la no complicada.',0,'2 fco de 1 g IV + metronidazol 500 mg'),
N('Analgesia.',''),
O('Paracetamol + tramadol','tramadol','Paracetamol 1 g IV c/6 h + tramadol 50–100 mg c/8 h','',0,'1 fco de paracetamol 1 g + 1–2 mL de tramadol 50 mg/mL IV')]),
B('av','Pedir a enfermería que avise si',[L('Dolor que se generaliza,','fiebre > 38,5 °C, PAS < 90 o vómitos que no ceden.')],1)],
sala:[B('pl','Planilla posoperatoria',[P([
['Dieta','Líquidos a las 6 h y blanda al tolerar (no complicada).'],
['Control de signos vitales','PA, FC, temperatura c/6 h.'],
['Hidratación','Ringer 1.500–2.000 mL/día hasta que tolere.'],
['Medicación',['Paracetamol 1 g IV c/6 h; ketorolac o tramadol si hace falta.','Antibiótico 3–5 días solo si fue complicada.','Enoxaparina 40 mg SC/día si tiene riesgo.']],
['Estudios','Hemograma y PCR a las 48 h si fue complicada.'],
['Cuidados de enfermería','Deambulación precoz, control de la herida.'],
['Avisar a guardia si','Fiebre > 38,5 °C, dolor que aumenta, distensión, secreción de la herida.']])])]},
err:['No dar analgesia "para no enmascarar".','No pedir prueba de embarazo.','Antibiótico prolongado en la no complicada.']});

T.push({id:'diverticulitis',t:'Diverticulitis aguda',s:'Diverticulitis',esp:CX,upd:'diciembre de 2026',src:['aga-div'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Dolor en fosa ilíaca izquierda','(> 48 h), fiebre, cambios del ritmo evacuatorio; puede haber masa palpable.'),L('Signos de complicación:','peritonitis, fecaluria o neumaturia (fístula), obstrucción.'),H('Estudios'),L('TC de abdomen con contraste:','confirma y clasifica (engrosamiento, absceso, aire libre).'),L('Laboratorio:','hemograma, PCR (> 150 mg/L sugiere complicada), creatinina, orina.'),L('Colonoscopía','6–8 semanas después si no tiene una reciente, para descartar cáncer.'),H('Diagnóstico diferencial'),L('','Cáncer de colon perforado, colitis isquémica o infecciosa, enfermedad inflamatoria intestinal, apendicitis (si es derecha), cólico renal, patología anexial.')]),
B('cls','Clasificación',[tb(['Hinchey modificada','Hallazgo','Conducta'],[['0','Diverticulitis leve','Ambulatorio; antibiótico selectivo'],['Ia','Flemón pericólico','Antibiótico'],['Ib','Absceso < 4 cm','Antibiótico IV'],['II','Absceso > 4 cm o pélvico','Drenaje percutáneo + antibiótico'],['III','Peritonitis purulenta','Cirugía'],['IV','Peritonitis fecaloidea','Cirugía urgente']])]),
B('ori','Orientaciones al prescriptor',[L('No complicada en inmunocompetente sin factores de riesgo:','los antibióticos se pueden omitir (AGA 2021); manejo ambulatorio con dieta líquida y analgesia.'),L('Antibiótico si:','inmunosupresión, comorbilidad importante, signos sistémicos, PCR alta o no mejora.'),L('Duración:','4–7 días.')]),
B('far','Tratamiento',[
N('Ambulatorio.',''),H('Elegir una de las opciones:'),
O('Amoxicilina + inhibidor','amoxsulb','875/125 mg VO c/12 h × 4–7 días','En IPS: amoxicilina-sulbactam.',0,'1 comp de 875/125 mg VO c/12 h'),
O('Ciprofloxacina + metronidazol','ciprofloxacina','500 mg c/12 h + 500 mg c/8 h VO × 4–7 días','Alergia a penicilina.',0,'1 comp de cipro 500 mg c/12 h + 1 comp de metronidazol 500 mg c/8 h'),
N('Internado (complicada).',''),
O('Ceftriaxona + metronidazol','ceftriaxona','2 g IV c/24 h + 500 mg IV c/8 h','',0,'2 fco de 1 g IV c/24 h + metronidazol 500 mg IV c/8 h'),
O('Piperacilina + tazobactam','piptazo','4,5 g IV c/6 h','Grave o inmunosuprimido.',0,'1 fco de 4,5 g c/6 h'),
O('Paracetamol','paracetamol','1 g VO o IV c/6 h','Evitar AINE y opioides de rutina (perforación).',0,'2 comp de 500 mg o 1 fco IV c/6 h')]),
B('av','Pedir a enfermería que avise si',[L('Dolor que se generaliza,','fiebre > 38,5 °C, distensión, vómitos o PAS < 90.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Líquidos claros y progresar según tolerancia.'],
['Control de signos vitales','PA, FC, temperatura c/6 h.'],
['Hidratación','Ringer o SF 1.500–2.000 mL/día mientras no tolere.'],
['Medicación',['Antibiótico IV y pasar a VO al mejorar.','Paracetamol 1 g c/6 h.','Enoxaparina 40 mg SC/día.']],
['Estudios','Hemograma y PCR c/48 h; TC si no mejora a las 72 h.'],
['Cuidados de enfermería','Control del dolor abdominal y del tránsito.'],
['Avisar a guardia si','Abdomen en tabla, fiebre, distensión, PAS < 90.']])])],
consultorio:[B('amb','Seguimiento',[N('Colonoscopía a las 6–8 semanas','si no tiene una reciente.'),N('Fibra en la dieta y actividad física;','no hace falta evitar semillas ni nueces.'),N('Cirugía electiva:','decidir caso a caso, no por número de episodios.')])]},
err:['Antibiótico a toda diverticulitis no complicada.','No hacer colonoscopía después.','Prohibir semillas.']});

T.push({id:'obstruccion',t:'Obstrucción intestinal',s:'Obstrucción intestinal',esp:CX,upd:'diciembre de 2026',src:['wses-obs'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Tétrada:','dolor cólico, vómitos (precoces en el delgado, fecaloides en el colon), distensión, falta de eliminación de gases y heces.'),L('Examen:','cicatrices (bridas), hernias (inguinales, crurales, umbilicales: siempre revisar), ruidos de lucha o silencio, tacto rectal.'),L('Signos de estrangulación:','dolor continuo, fiebre, taquicardia, peritonismo, leucocitosis, lactato alto.'),H('Estudios'),L('Radiografía de abdomen:','niveles hidroaéreos, asas dilatadas (> 3 cm delgado, > 6 cm colon, > 9 cm ciego).'),L('TC con contraste:','confirma, ubica el nivel y la causa, y muestra signos de isquemia.'),L('Laboratorio:','hemograma, electrolitos, urea, creatinina, gasometría, lactato.'),H('Causas'),L('Delgado:','bridas (la más frecuente), hernias, tumores, enfermedad de Crohn, íleo biliar.'),L('Colon:','cáncer, vólvulo de sigmoides, diverticulitis.'),H('Diagnóstico diferencial'),L('','Íleo paralítico (posoperatorio, hipopotasemia, fármacos), pseudoobstrucción colónica (Ogilvie), isquemia mesentérica, gastroenteritis.')]),
B('cls','Clasificación',[tb(['Tipo','Rasgos'],[['Delgado, por bridas, sin estrangulación','Manejo conservador hasta 72 h'],['Con estrangulación o isquemia','Cirugía urgente'],['Colónica','Buscar cáncer o vólvulo; ciego > 12 cm: riesgo de perforación'],['Íleo paralítico','Sin causa mecánica; corregir electrolitos y fármacos']])]),
B('ori','Orientaciones al prescriptor',[L('Bridas sin estrangulación:','ayuno, SNG, hidratación y contraste hidrosoluble (gastrografín); si no resuelve en 72 h, cirugía (Bologna 2017).'),L('Contraste en el colon a las 24 h','predice resolución.'),L('Cirugía inmediata:','estrangulación, peritonitis, hernia incarcerada.'),L('Evitar:','metoclopramida y antiespasmódicos en la mecánica.')]),
B('far','Tratamiento',[
O('Cristaloide','cristaloide','Ringer o SF según déficit: 1–2 L en las primeras horas','Reponer el K perdido por la SNG.',0,'Ringer 1.000 mL IV en 1–2 h, luego 125–150 mL/h + KCl según K'),
N('SNG','a drenaje libre; medir el débito.'),
N('Contraste hidrosoluble (gastrografín):','100 mL por SNG; radiografía a las 8–24 h.'),
O('Ondansetrón','ondansetron','4–8 mg IV c/8 h','',0,'½–1 amp IV c/8 h'),
O('Analgesia','morfina','Morfina 2–4 mg IV c/4 h a demanda o paracetamol 1 g c/6 h','',true,'1 amp de 10 mg + 9 mL SF: 2–4 mL IV')]),
B('av','Pedir a enfermería que avise si',[L('Dolor continuo,','fiebre, FC > 110, peritonismo, débito de SNG fecaloide o diuresis < 0,5 mL/kg/h.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Ayuno.'],
['Control de signos vitales','PA, FC, temperatura c/4 h; diuresis.'],
['Hidratación','Ringer o SF 2.000–3.000 mL/día + débito de SNG, con KCl según K.'],
['Medicación',['Ondansetrón 4 mg IV c/8 h.','Paracetamol 1 g IV c/6 h; morfina a demanda.','Omeprazol 40 mg IV/día.','Enoxaparina 40 mg SC/día.']],
['Estudios','Electrolitos diarios, lactato si empeora; radiografía tras el contraste.'],
['Cuidados de enfermería','SNG a drenaje libre, medir débito c/6 h, perímetro abdominal, registrar gases y deposiciones.'],
['Avisar a guardia si','Dolor continuo, fiebre, peritonismo, débito > 1.500 mL/día, K < 3,5.']])])]},
err:['No revisar hernias.','Metoclopramida en la obstrucción mecánica.','Esperar más de 72 h sin resolución.','No reponer el débito de la SNG.']});
})();
