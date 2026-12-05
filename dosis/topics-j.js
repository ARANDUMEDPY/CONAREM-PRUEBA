/* Dosis · tandas 6 y 7: neuro, psiquiatría, endocrino, reuma, infecciones y digestivo */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const PCM=O('Paracetamol','paracetamol','1 g VO o IV c/6–8 h','Máx 4 g/día.',0,'2 comp de 500 mg VO o 1 fco de 1 g IV');
const IBU=O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h con comida','Evitar en ERC, úlcera o anticoagulados.',0,'1 comp de 400 mg VO c/8 h');
const OND=O('Ondansetrón','ondansetron','4–8 mg IV o VO c/8 h si náuseas o vómitos','',0,'½–1 amp de 8 mg/4 mL IV lento');
const HID=x=>O('Hidratación','cristaloide','25–30 mL/kg/día mientras no tolere la vía oral',x||'',0,c=>'Ringer o SF '+fmt(c.w*30)+' mL/día → '+fmt(c.w*30/24)+' mL/h');

T.push({id:'cefalea',t:'Cefalea aguda y migraña',s:'Cefalea',esp:'Neurología',upd:'diciembre de 2026',src:['ahs-mig'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Signos de alarma (SNOOP)'),L('','Síntomas sistémicos (fiebre, pérdida de peso, cáncer, VIH), signos neurológicos o confusión, inicio súbito en trueno (máximo en < 1 min), edad > 50 años de comienzo, cambio de patrón, empeora con Valsalva o al acostarse, papiledema, embarazo o puerperio, anticoagulación, trauma.'),H('Migraña'),L('Clínica:','unilateral, pulsátil, moderada a intensa, empeora con la actividad, con náuseas o fotofobia y fonofobia, 4–72 h; puede haber aura.'),H('Tensional'),L('','Bilateral, opresiva, leve a moderada, sin náuseas ni empeoramiento con la actividad.'),H('Estudios'),L('Sin signos de alarma:','no hace falta imagen.'),L('Cefalea en trueno:','TC sin contraste en < 6 h (descarta HSA); si es > 6 h o negativa con alta sospecha, punción lumbar o angio-TC.'),L('Fiebre y rigidez:','ver meningitis. > 50 años con claudicación mandibular: VSG y PCR (arteritis de células gigantes).'),H('Diagnóstico diferencial'),L('','Hemorragia subaracnoidea, meningitis, trombosis venosa cerebral, disección arterial, arteritis de células gigantes, glaucoma agudo, crisis hipertensiva, intoxicación por monóxido de carbono, cefalea por abuso de analgésicos.')]),
B('cls','Clasificación',[tb(['Tipo','Rasgo clave'],[['Primaria: migraña','Pulsátil, náuseas, fotofobia'],['Primaria: tensional','Opresiva, bilateral, leve'],['Primaria: en racimos','Periocular, unilateral, con lagrimeo y rinorrea, 15–180 min'],['Secundaria','Hay una causa: buscar con los signos de alarma']],'Clasificación Internacional de Cefaleas (ICHD-3).')]),
B('ori','Orientaciones al prescriptor',[L('Tratar temprano','y con dosis plenas.'),L('Evitar opioides','en la migraña (más recurrencia y abuso).'),L('Dexametasona 10 mg IV','reduce la recurrencia a 72 h tras el alta.'),L('Racimos:','oxígeno al 100 % 12–15 L/min por 15 min.')]),
B('far','Tratamiento de la crisis',[
H('Elegir según intensidad:'),IBU,
O('Ketorolac','ketorolac','30 mg IV o IM','',0,'½ amp de 60 mg IV lento'),
O('Metoclopramida','metoclopramida','10 mg IV en 15 min','Útil sola o con AINE; trata también las náuseas.',0,'1 amp de 10 mg en 100 mL SF IV en 15 min'),
O('Sumatriptán','sumatriptan','6 mg SC o 50–100 mg VO','No en cardiopatía isquémica, ACV o HTA no controlada. No está en IPS.'),
O('Dexametasona','dexametasona','10 mg IV dosis única','Previene la recurrencia; no trata la crisis.',0,'10 mg IV lento'),
PCM]),
B('av','Pedir a enfermería que avise si',[L('Confusión,','déficit neurológico, convulsión, fiebre, vómitos persistentes o PA > 180/110.')],1)],
consultorio:[B('amb','Seguimiento',[N('Diario de cefaleas','y limitar analgésicos a < 10 días/mes (abuso).'),N('Profilaxis si:','≥ 4 días de migraña al mes o crisis incapacitantes: propranolol, amitriptilina o topiramato.'),N('Derivar a neurología','si hay signos de alarma o falla de 2 profilaxis.')])]},
err:['Opioides en la migraña.','No hacer TC en la cefalea en trueno.','No preguntar por abuso de analgésicos.','Triptán en cardiópatas.']});

T.push({id:'vertigo',t:'Vértigo agudo',s:'Vértigo',esp:'Neurología',upd:'diciembre de 2026',src:['grace3','aao-vppb'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Por tiempo y desencadenante (GRACE-3)'),L('Episódico desencadenado (segundos, con el movimiento de la cabeza):','vértigo posicional paroxístico benigno: Dix-Hallpike positivo.'),L('Síndrome vestibular agudo (continuo, días):','neuritis vestibular frente a ACV de fosa posterior → HINTS.'),L('Episódico espontáneo (minutos a horas):','migraña vestibular, Ménière, AIT.'),H('HINTS (si hay nistagmo espontáneo)'),L('Periférico:','impulso cefálico anormal + nistagmo unidireccional horizontal + sin desviación oblicua (skew).'),L('Central:','impulso cefálico normal, nistagmo que cambia de dirección o vertical, o skew presente: ACV hasta demostrar lo contrario.'),L('Además:','ataxia (no puede caminar), déficit de pares, hipoacusia súbita.'),H('Estudios'),L('RM con difusión','si el HINTS sugiere central (la TC no descarta ACV de fosa posterior).'),H('Diagnóstico diferencial'),L('','ACV vertebrobasilar, hipoglucemia, arritmia o síncope, ortostatismo, fármacos, ansiedad.')]),
B('cls','Clasificación',[tb(['Tipo','Duración','Causa probable'],[['Posicional','Segundos','VPPB'],['Continuo agudo','Días','Neuritis vestibular o ACV'],['Episódico espontáneo','Minutos a horas','Migraña vestibular, Ménière, AIT']])]),
B('ori','Orientaciones al prescriptor',[L('VPPB:','la maniobra de Epley es el tratamiento; no los fármacos.'),L('Antivertiginosos:','solo por 1–3 días (retrasan la compensación).'),L('Neuritis vestibular:','corticoide si consulta temprano (evidencia moderada).')]),
B('far','Tratamiento',[
N('VPPB del conducto posterior:','maniobra de Epley.'),
O('Dimenhidrinato','dimenhidrinato','50 mg VO o IV c/8 h, máx 3 días','No está en IPS.'),
O('Metoclopramida','metoclopramida','10 mg IV c/8 h','Para las náuseas.',0,'1 amp de 10 mg en 100 mL SF en 15 min'),
OND,
O('Diazepam','diazepam','2–5 mg VO o IV','Solo si es muy intenso; dosis única.',0,'¼–½ amp de 10 mg IV lento'),
O('Prednisona','prednisona','50–60 mg/día × 5 días, luego descender','Neuritis vestibular en las primeras 72 h.',0,'1 comp de 50 mg VO/día'),
HID('Si vomita mucho.')]),
B('av','Pedir a enfermería que avise si',[L('No puede caminar,','diplopía, disartria, debilidad, cefalea intensa o hipoacusia súbita.')],1)]},
err:['TC "normal" para descartar ACV de fosa posterior.','Antivertiginosos por semanas.','No hacer Dix-Hallpike ni Epley.','No examinar la marcha.']});

T.push({id:'bell',t:'Parálisis facial periférica (Bell)',s:'Parálisis de Bell',esp:'Neurología',upd:'diciembre de 2026',src:['aao-bell'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Debilidad de toda la hemicara','(incluida la frente) instalada en < 72 h; dolor retroauricular, hiperacusia, alteración del gusto.'),L('Central (ACV):','respeta la frente; con otros déficits → guardia.'),H('Buscar otras causas'),L('','Ramsay Hunt (vesículas en el oído), otitis, tumor parotídeo, trauma, Lyme, bilateral (Guillain-Barré, sarcoidosis), recurrente o progresiva > 3 semanas.'),H('Estudios'),L('No pedir','laboratorio ni imagen de rutina (AAO-HNS).')]),
B('cls','Clasificación',[tb(['House-Brackmann','Función'],[['I','Normal'],['II','Leve'],['III','Moderada: cierra el ojo con esfuerzo'],['IV','Moderada-grave: no cierra el ojo'],['V','Grave: movimiento mínimo'],['VI','Parálisis total']])]),
B('ori','Orientaciones al prescriptor',[L('Corticoide en las primeras 72 h','en ≥ 16 años (AAO-HNS, fuerte).'),L('Antiviral:','solo agregado al corticoide, opcional.'),L('Proteger el ojo','si no cierra.')]),
B('amb','Tratamiento',[
O('Prednisona','prednisona','60 mg/día × 5 días, luego bajar 10 mg/día (10 días en total)','',0,'1 comp de 50 mg + 2 de 5 mg VO a la mañana'),
O('Aciclovir','aciclovir','400 mg VO 5 veces/día × 7–10 días','Opcional, con el corticoide; en parálisis grave.',0,'½ comp de 800 mg VO 5 veces/día'),
N('Cuidado ocular:','lágrimas artificiales de día, ungüento y oclusión a la noche.'),
N('Control a los 3 meses:','derivar si no recupera.')])]},
err:['No ver la frente (confundir con central).','Antiviral solo, sin corticoide.','No proteger el ojo.']});

T.push({id:'agitacion',t:'Agitación psicomotora',s:'Agitación',esp:'Psiquiatría',upd:'diciembre de 2026',src:['beta'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Buscar la causa médica primero'),L('','Hipoglucemia, hipoxemia, sepsis, TEC, ACV, intoxicación (alcohol, cocaína, anticolinérgicos), abstinencia (alcohol, benzodiacepinas), dolor, retención urinaria, delirium.'),L('Delirium:','inicio agudo, curso fluctuante, inatención y desorganización; > 65 años, demencia, fármacos.'),H('Estudios'),L('Glucemia capilar ya,','SatO₂, temperatura; según sospecha: electrolitos, creatinina, hemograma, tóxicos, TC.'),H('Diagnóstico diferencial'),L('','Psicosis, manía, crisis de ansiedad, demencia con trastorno conductual, delirium.')]),
B('cls','Clasificación',[tb(['Nivel','Conducta'],[['Leve','Inquieto, colabora: abordaje verbal, medicación oral'],['Moderado','No colabora pero sin violencia: oral o IM'],['Grave','Violencia o riesgo inmediato: IM y contención física breve']])]),
B('ori','Orientaciones al prescriptor',[L('Desescalada verbal primero','(Project BETA): espacio, tono calmo, ofrecer opciones.'),L('Preferir vía oral','si acepta; la meta es calmar, no dormir.'),L('Sujeción mecánica:','último recurso, breve, con controles c/15 min.'),L('Delirium en anciano:','dosis bajas; evitar benzodiacepinas (salvo abstinencia).')]),
B('far','Tratamiento',[
H('Elegir según causa y gravedad:'),
O('Midazolam','midazolam','5 mg IM (2,5 mg en ancianos)','Intoxicación por estimulantes o abstinencia.',true,'1 mL de amp de 5 mg/mL IM'),
O('Haloperidol','haloperidol','2,5–5 mg IM; repetir a los 30–60 min','Psicosis o delirium; QT y distonía.',0,'½–1 amp de 5 mg/mL IM'),
O('Haloperidol + midazolam','haloperidol','Haloperidol 5 mg + midazolam 5 mg IM','Agitación grave indiferenciada.',true,'1 amp de cada uno, IM en jeringas separadas'),
O('Olanzapina','olanzapina','10 mg VO','Si acepta la vía oral. En IPS no hay IM.',0,'1 comp de 10 mg VO'),
O('Quetiapina','quetiapina','25–50 mg VO','Delirium o agitación leve en ancianos.',0,'¼–½ comp de 100 mg VO')]),
B('av','Pedir a enfermería que avise si',[L('FR < 10,','SatO₂ < 92 %, rigidez, fiebre, distonía o lesiones por la sujeción.')],1)]},
err:['Sedar sin medir la glucemia.','Benzodiacepinas en el delirium del anciano.','Sujeción prolongada sin controles.','Haloperidol en la intoxicación por cocaína como primera opción.']});

T.push({id:'ansiedad',t:'Crisis de ansiedad y ataque de pánico',s:'Crisis de ansiedad',esp:'Psiquiatría',upd:'diciembre de 2026',src:['nice-ans'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Inicio brusco,','pico en 10 min: palpitaciones, disnea, opresión torácica, parestesias peribucales y en manos, temblor, mareo, miedo a morir o a perder el control.'),H('Es un diagnóstico de exclusión'),L('Descartar según el cuadro:','SCA (ECG), TEP, arritmia, hipoglucemia, hipertiroidismo, asma, intoxicación o abstinencia, feocromocitoma.'),L('Estudios:','ECG y glucemia en casi todos; troponina, dímero D o TSH según sospecha.')]),
B('cls','Clasificación',[tb(['Cuadro','Rasgo'],[['Ataque de pánico aislado','Episodio único'],['Trastorno de pánico','Ataques recurrentes + miedo a nuevos ataques'],['Ansiedad generalizada','Preocupación excesiva ≥ 6 meses']])]),
B('ori','Orientaciones al prescriptor',[L('Explicar y tranquilizar:','validar los síntomas; respiración lenta diafragmática.'),L('No respirar en bolsa','(riesgo de hipoxemia si hay otra causa).'),L('Benzodiacepina:','solo dosis puntual; no iniciar tratamiento crónico desde la guardia (NICE).')]),
B('far','Tratamiento',[
N('Medidas no farmacológicas:','ambiente tranquilo, respiración 4 s inspiración y 6 s espiración.'),
O('Alprazolam','alprazolam','0,25–0,5 mg VO dosis única','Solo si no cede.',0,'½–1 comp de 0,5 mg VO'),
O('Clonazepam','clonazepam','0,25–0,5 mg VO dosis única','Alternativa de acción más larga.',0,'5 gotas (≈ 0,5 mg) de la solución de 2,5 mg/mL')])],
consultorio:[B('amb','Seguimiento',[N('Psicoterapia (terapia cognitivo-conductual):','primera línea.'),N('ISRS','(sertralina, escitalopram) si es recurrente; efecto en 4–6 semanas.'),N('Evitar benzodiacepinas crónicas','y la cafeína; derivar a salud mental.'),N('Evaluar riesgo suicida.','')])]},
err:['Etiquetar de ansiedad sin ECG ni glucemia.','Respirar en bolsa.','Indicar benzodiacepinas crónicas desde la guardia.']});

T.push({id:'tormenta',t:'Crisis tirotóxica',s:'Crisis tirotóxica',esp:'Endocrinología',upd:'diciembre de 2026',src:['ata-hiper'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Tirotoxicosis','(bocio, oftalmopatía, pérdida de peso) + descompensación: fiebre alta, taquicardia o FA rápida, insuficiencia cardíaca, agitación, delirium, convulsiones, coma, vómitos, diarrea, ictericia.'),L('Desencadenantes:','infección, cirugía, abandono de antitiroideos, yodo (amiodarona, contraste), parto, trauma.'),H('Estudios'),L('TSH suprimida,','T4 libre y T3 altas (no esperar para tratar); hemograma, glucemia, electrolitos, hepatograma, ECG, cultivos.'),L('Puntaje de Burch-Wartofsky:','≥ 45 muy sugestivo; 25–44 inminente.'),H('Diagnóstico diferencial'),L('','Sepsis, intoxicación por simpaticomiméticos, abstinencia alcohólica, síndrome serotoninérgico, feocromocitoma, golpe de calor.')]),
B('cls','Clasificación',[tb(['Burch-Wartofsky','Interpretación'],[['< 25','Poco probable'],['25–44','Crisis inminente'],['≥ 45','Crisis tirotóxica']],'Suma temperatura, sistema nervioso, digestivo-hepático, FC, insuficiencia cardíaca, FA y desencadenante.')]),
B('ori','Orientaciones al prescriptor',[L('Orden:','betabloqueante → antitiroideo → yodo al menos 1 h después del antitiroideo → corticoide.'),L('UTI','en la mayoría.'),L('Antipirético:','paracetamol; evitar aspirina (libera T4).')]),
B('far','Tratamiento',[
O('Propranolol','propranolol','60–80 mg VO c/4 h','Esmolol si hay IC. No está en IPS: carvedilol o atenolol como alternativa.'),
O('Propiltiouracilo','ptu','Carga 500–1.000 mg, luego 200–250 mg c/4 h VO o SNG','Bloquea también la conversión de T4 a T3.',0,'10–20 comp de 50 mg de carga; luego 4–5 comp c/4 h'),
N('Yodo (solución de Lugol 8 gotas c/6 h)','al menos 1 h después del antitiroideo.'),
O('Hidrocortisona','hidrocortisona','100 mg IV c/8 h','',0,'1 fco de 100 mg IV c/8 h'),
O('Paracetamol','paracetamol','1 g IV c/6 h','Más enfriamiento físico.',0,'1 fco de 1 g IV c/6 h'),
HID('Las pérdidas insensibles son altas por la fiebre.')]),
B('av','Pedir a enfermería que avise si',[L('FC > 140,','temperatura > 39 °C, PAS < 90, confusión o disnea.')],1)],
sala:[B('pl','Planilla (UTI o intermedia)',[P([
['Dieta','Hipercalórica fraccionada si tolera.'],
['Control de signos vitales','Monitor; PA, FC, temperatura c/2 h.'],
['Hidratación','SF o D5 % 2.000–3.000 mL/día según balance.'],
['Medicación',['Betabloqueante para FC < 100.','Propiltiouracilo 200 mg c/4 h.','Lugol 8 gotas c/6 h (1 h después del PTU).','Hidrocortisona 100 mg IV c/8 h.','Paracetamol y medios físicos.','Enoxaparina 40 mg SC/día.']],
['Estudios','T4 libre y T3 c/48–72 h, hemograma, hepatograma, glucemia, electrolitos.'],
['Cuidados de enfermería','Ambiente fresco, balance hídrico, control neurológico.'],
['Avisar a guardia si','FC > 140, temperatura > 39 °C, confusión, fiebre con dolor de garganta (agranulocitosis).']])])]},
err:['Yodo antes del antitiroideo.','Aspirina como antipirético.','No buscar el desencadenante.']});

T.push({id:'mixedema',t:'Coma mixedematoso',s:'Coma mixedematoso',esp:'Endocrinología',upd:'diciembre de 2026',src:['ata-hipo'],nuevo:1,calc:['glasgow'],
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Hipotiroidismo grave descompensado:','alteración de la conciencia, hipotermia, bradicardia, hipotensión, hipoventilación, hiponatremia, hipoglucemia; piel seca, edema sin fóvea, macroglosia.'),L('Desencadenantes:','infección, frío, sedantes u opioides, cirugía, ACV, abandono de la levotiroxina.'),H('Estudios'),L('TSH alta','(baja si es central) y T4 libre muy baja; cortisol antes del tratamiento; gasometría, Na, glucemia, CK, ECG.')]),
B('cls','Clasificación',[tb(['Hallazgo','Gravedad'],[['Hipotermia < 35 °C','Mal pronóstico'],['Hipercapnia','Necesita ventilación'],['Hiponatremia < 120','Grave']])]),
B('ori','Orientaciones al prescriptor',[L('UTI.',''),L('Hidrocortisona antes de la levotiroxina','(posible insuficiencia suprarrenal).'),L('Recalentar pasivo;','evitar sedantes.')]),
B('far','Tratamiento',[
O('Hidrocortisona','hidrocortisona','100 mg IV c/8 h','Hasta descartar insuficiencia suprarrenal.',0,'1 fco de 100 mg IV c/8 h'),
O('Levotiroxina','levotiroxina','200–400 mcg de carga, luego 50–100 mcg/día','Dosis menores en ancianos o cardiópatas. En IPS solo hay VO: por SNG.',true,'4 comp de 100 mcg por SNG de carga; luego 1 comp/día'),
O('Dextrosa','dextrosa','D10 % si hay hipoglucemia','',0,'D10 % 500 mL IV a 40–80 mL/h según glucemia'),
N('Hiponatremia grave:','ver trastornos del sodio; evitar soluciones hipotónicas.')]),
B('av','Pedir a enfermería que avise si',[L('Temperatura < 35 °C,','FC < 50, PAS < 90, SatO₂ < 90 % o glucemia < 70.')],1)]},
err:['Levotiroxina sin cubrir con hidrocortisona.','Recalentamiento activo agresivo.','Sedantes.']});

T.push({id:'gota',t:'Crisis aguda de gota',s:'Gota',esp:'Reumatología',upd:'diciembre de 2026',src:['acr-gota'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Monoartritis aguda','muy dolorosa, roja y caliente, de inicio nocturno; primera metatarsofalángica (podagra), tobillo, rodilla.'),L('Desencadenantes:','alcohol, carnes, deshidratación, diuréticos, cirugía, inicio de alopurinol.'),H('Estudios'),L('Artrocentesis:','cristales de urato con birrefringencia negativa; obligatoria si hay duda con artritis séptica (fiebre, prótesis).'),L('Uricemia:','puede ser normal durante la crisis.'),L('Ecografía:','signo del doble contorno.'),H('Diagnóstico diferencial'),L('','Artritis séptica (siempre pensarla), pseudogota (pirofosfato), celulitis, trauma.')]),
B('cls','Clasificación',[tb(['Etapa','Rasgo'],[['Crisis aguda','Monoartritis'],['Período intercrítico','Sin síntomas'],['Gota tofácea crónica','Tofos, poliartritis']])]),
B('ori','Orientaciones al prescriptor',[L('Tratar en las primeras 24 h.',''),L('No suspender el alopurinol','si ya lo tomaba.'),L('Iniciar hipouricemiante','con ≥ 2 crisis al año, tofos o daño radiológico; con profilaxis antiinflamatoria 3–6 meses.')]),
B('amb','Tratamiento',[
H('Elegir según comorbilidades:'),
O('Prednisona','prednisona','30–40 mg/día × 5 días','Si hay ERC, úlcera o anticoagulación.',0,'6–8 comp de 5 mg VO/día × 5 días'),
O('Naproxeno','naproxeno','500 mg VO c/12 h × 5–7 días','No está en IPS: ibuprofeno 600 mg c/8 h.'),
IBU,
O('Colchicina','colchicina','1,2 mg y 0,6 mg 1 h después','En < 36 h. No está en IPS.'),
N('Hielo local','y reposo de la articulación.'),
N('Prevención:','alopurinol desde 100 mg/día con meta de uricemia < 6 mg/dL (fuera de la crisis o junto con antiinflamatorio).')])]},
err:['No puncionar ante la duda de artritis séptica.','Suspender el alopurinol en la crisis.','AINE en la ERC.']});

T.push({id:'lumbalgia',t:'Lumbalgia aguda',s:'Lumbalgia',esp:'Reumatología',upd:'diciembre de 2026',src:['acp-lumb'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Banderas rojas'),L('','Cáncer previo, pérdida de peso, fiebre, inmunosupresión, drogas IV, trauma importante, > 50 años de comienzo, dolor nocturno o en reposo, déficit neurológico progresivo, retención urinaria o anestesia en silla de montar (cauda equina).'),H('Clínica'),L('Inespecífica (90 %):','dolor mecánico sin irradiación debajo de la rodilla.'),L('Radicular:','dolor que baja por la pierna; Lasègue positivo.'),H('Estudios'),L('Sin banderas rojas:','no pedir imágenes en las primeras 6 semanas (ACP).'),L('Cauda equina:','RM urgente.'),H('Diagnóstico diferencial'),L('','Aneurisma aórtico, pielonefritis, cólico renal, espondilodiscitis, metástasis, fractura osteoporótica, herpes zóster.')]),
B('cls','Clasificación',[tb(['Tipo','Duración'],[['Aguda','< 4 semanas'],['Subaguda','4–12 semanas'],['Crónica','> 12 semanas']])]),
B('ori','Orientaciones al prescriptor',[L('Mantenerse activo:','no reposo en cama.'),L('Primero medidas no farmacológicas:','calor local, masaje, acupuntura (ACP).'),L('Si hace falta fármaco:','AINE o relajante muscular por poco tiempo. Evitar opioides.')]),
B('amb','Tratamiento',[
N('Calor local','y actividad según tolerancia.'),IBU,
O('Diclofenac','diclofenac','50 mg VO c/8 h × 5–7 días','',0,'1 comp de 50 mg VO c/8 h'),
O('Ciclobenzaprina','ciclobenzaprina','5–10 mg VO a la noche, máx 2 semanas','Seda.',0,'½–1 comp de 10 mg a la noche'),
PCM]),
B('av','Volver de inmediato si',[L('Debilidad en las piernas,','retención urinaria, incontinencia, anestesia en la zona genital, fiebre.')],1)]},
err:['Radiografía o RM sin banderas rojas.','Reposo en cama.','Opioides de primera línea.']});

T.push({id:'mordedura',t:'Mordeduras y profilaxis antirrábica',s:'Mordeduras',esp:'Infectología',upd:'diciembre de 2026',src:['idsa-ppt','oms-rabia'],nuevo:1,
sc:{guardia:[
B('dx','Evaluación',[H('Herida'),L('Ubicación,','profundidad, tendones, articulación, hueso; mano, cara y genitales son de alto riesgo.'),L('Animal:','especie, vacunado o no, conducta, si se puede observar 10 días (perro o gato).'),H('Estudios'),L('Radiografía','si hay sospecha de fractura o cuerpo extraño (diente). Cultivo solo si está infectada.')]),
B('cls','Clasificación',[tb(['Categoría (OMS)','Exposición','Conducta'],[['I','Tocar o alimentar al animal, lamido en piel sana','Nada'],['II','Mordisco en piel descubierta, rasguño sin sangrado','Vacuna'],['III','Mordedura o rasguño transdérmico, lamido en mucosa o piel lesionada, contacto con murciélago','Vacuna + inmunoglobulina']])]),
B('ori','Orientaciones al prescriptor',[L('Lavar con agua y jabón 15 min','lo antes posible: es la medida más eficaz.'),L('Antibiótico preventivo 3–5 días','si: mano, cara o genitales, herida profunda o por punción, edema, inmunosupresión, o mordedura de gato (IDSA).'),L('No suturar','las heridas de mano o las de > 12 h; la cara sí, tras lavado.'),L('Profilaxis antitetánica','según esquema. La rabia se coordina con el programa de rabia del Ministerio.')]),
B('far','Tratamiento',[
O('Amoxicilina + inhibidor','amoxsulb','875/125 mg VO c/12 h × 3–5 días (profilaxis) o 7–10 días (infectada)','Cubre Pasteurella, estafilococo y anaerobios. Alergia: doxiciclina + metronidazol.',0,'1 comp de 875/125 mg VO c/12 h'),
O('Vacuna antirrábica','antirrabica','Días 0, 3, 7 y 14','Categoría II y III. Si el perro o gato sigue sano a los 10 días, se puede suspender.'),
O('Inmunoglobulina antirrábica','igrabia','20 UI/kg infiltrada en la herida, el día 0','Categoría III.',0,c=>fmt(c.w*20)+' UI, la mayor parte infiltrada alrededor de la herida'),
N('Toxoide tetánico','si corresponde.'),IBU])]},
err:['Suturar mordeduras de mano.','No lavar a fondo.','No indicar profilaxis antirrábica en categoría III.','Olvidar el tétanos.']});

T.push({id:'pep',t:'Profilaxis posexposición al VIH',s:'Profilaxis VIH',esp:'Infectología',upd:'diciembre de 2026',src:['cdc-pep','cdc-its'],nuevo:1,
sc:{guardia:[
B('dx','Evaluación',[H('Indicación'),L('Exposición de riesgo','(sexual, pinchazo, mucosa o piel no intacta) a fluido potencialmente infectante, de una fuente con VIH sin supresión viral o de estado desconocido, en las últimas 72 h.'),H('Estudios'),L('Test rápido de VIH','antes de iniciar (no demorar la 1.ª dosis por el resultado), hepatitis B y C, sífilis, creatinina, prueba de embarazo.'),L('Fuente:','testear si está disponible y consiente.')]),
B('cls','Clasificación',[tb(['Exposición','Conducta'],[['Riesgo sustancial, < 72 h','PEP 28 días'],['> 72 h','No iniciar; testear y seguimiento'],['Fuente con VIH indetectable sostenido','Riesgo despreciable; decidir caso a caso']])]),
B('ori','Orientaciones al prescriptor',[L('Primera dosis lo antes posible,','idealmente < 24 h (CDC 2025).'),L('28 días de tratamiento.',''),L('Coordinar con PRONASIDA','(los antirretrovirales no están en el vademécum IPS).'),L('Ofrecer PrEP','si la exposición se repite.')]),
B('far','Tratamiento',[
O('Antirretrovirales','arv','Bictegravir/emtricitabina/tenofovir alafenamida 1 comp/día × 28 días','Alternativa: dolutegravir 50 mg + tenofovir + emtricitabina o lamivudina.'),
N('Violencia sexual:','sumar ceftriaxona 500 mg IM + doxiciclina 100 mg c/12 h × 7 días + metronidazol 500 mg c/12 h × 7 días, anticoncepción de emergencia y vacuna de hepatitis B.')])],
consultorio:[B('amb','Seguimiento',[N('Contacto a las 24 h,','control a las 4–6 semanas y a las 12 semanas con VIH, sífilis y hepatitis.'),N('Preservativo','hasta el último control.')])]},
err:['Esperar el resultado del test para dar la 1.ª dosis.','Indicar PEP pasadas 72 h.','Olvidar ITS y anticoncepción en la violencia sexual.']});

T.push({id:'gripe',t:'Influenza (gripe)',s:'Influenza',esp:'Infectología',upd:'diciembre de 2026',src:['idsa-flu'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Inicio brusco','de fiebre, mialgias, cefalea, tos seca, odinofagia; en temporada (otoño-invierno).'),L('Riesgo de complicaciones:','≥ 65 años, embarazo hasta 2 semanas posparto, enfermedades crónicas, inmunosupresión, obesidad mórbida, residentes de instituciones.'),H('Estudios'),L('PCR o test rápido','si cambia la conducta (internado, alto riesgo); no esperar el resultado para tratar.'),H('Signos de alarma'),L('','Disnea, SatO₂ < 92 %, dolor torácico, confusión, deshidratación, mejora y vuelve a empeorar (neumonía bacteriana).')]),
B('cls','Clasificación',[tb(['Situación','Antiviral'],[['Internado o grave','Sí, siempre'],['Alto riesgo de complicaciones','Sí, aun pasadas 48 h'],['Sano, < 48 h de síntomas','Considerar'],['Sano, > 48 h y mejorando','No']])]),
B('ori','Orientaciones al prescriptor',[L('Oseltamivir lo antes posible','en internados y grupos de riesgo, sin esperar la confirmación (IDSA).'),L('Vacuna antigripal anual','a los grupos de riesgo.')]),
B('amb','Tratamiento',[
O('Oseltamivir','oseltamivir',c=>c.renal?'30 mg VO c/24 h × 5 días':'75 mg VO c/12 h × 5 días','Ajustar si ClCr < 60.',0,c=>c.renal?'Pedir cápsulas de 30 mg':'1 cáps de 75 mg VO c/12 h'),
PCM,IBU,N('Hidratación oral y reposo.','')])]},
err:['No dar oseltamivir en internados por pasar 48 h.','Antibiótico de rutina.','Aspirina en < 18 años.']});

T.push({id:'diarrea',t:'Diarrea aguda',s:'Diarrea aguda',esp:'Gastroenterología',upd:'diciembre de 2026',src:['idsa-diar'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('≥ 3 deposiciones líquidas en 24 h,','< 14 días.'),L('Disentería:','sangre o moco con fiebre (Shigella, Campylobacter, Salmonella, E. coli enterohemorrágica).'),L('Deshidratación:','sed, mucosas secas, taquicardia, hipotensión, oliguria, pliegue.'),H('Estudios'),L('Coprocultivo o panel molecular solo si:','disentería, fiebre alta, deshidratación grave, inmunosupresión, > 7 días, brote.'),L('C. difficile','si tomó antibióticos o estuvo internado.'),L('Laboratorio en grave:','electrolitos, creatinina, hemograma.'),H('Diagnóstico diferencial'),L('','Colitis isquémica, enfermedad inflamatoria intestinal, apendicitis, fármacos (metformina, laxantes), hipertiroidismo.')]),
B('cls','Clasificación',[tb(['Deshidratación','Signos','Rehidratación'],[['Sin','Normal','SRO tras cada deposición'],['Leve-moderada','Sed, mucosas secas, taquicardia','SRO 50–100 mL/kg en 4 h'],['Grave','Hipotensión, oliguria, letargo','Ringer IV 20–30 mL/kg en 1 h y reevaluar']])]),
B('ori','Orientaciones al prescriptor',[L('La rehidratación es el tratamiento.',''),L('Antibiótico solo si:','disentería con fiebre, viajero con cuadro moderado-grave, inmunosupresión o sepsis (IDSA).'),L('No antibiótico ni loperamida','si se sospecha E. coli enterohemorrágica (síndrome urémico hemolítico).')]),
B('far','Tratamiento',[
O('Sales de rehidratación oral','sro','200–400 mL tras cada deposición','',0,'1 sobre en 1 L de agua segura; tomar de a sorbos'),
O('Ringer lactato','cristaloide','Grave: 20–30 mL/kg en 1 h, luego según déficit','',0,c=>fmt(c.w*20)+'–'+fmt(c.w*30)+' mL IV en 1 h'),
O('Azitromicina','azitromicina','1 g VO dosis única o 500 mg/día × 3 días','Disentería con fiebre.',0,'2 comp de 500 mg VO, dosis única'),
O('Ciprofloxacina','ciprofloxacina','500 mg VO c/12 h × 3 días','Alternativa (resistencias crecientes en Campylobacter).',0,'1 comp de 500 mg VO c/12 h'),
O('Loperamida','loperamida','4 mg y luego 2 mg tras cada deposición','Solo sin fiebre ni sangre. No está en IPS.'),
OND])]},
err:['Antibiótico a toda diarrea.','Loperamida con disentería.','No reponer potasio en la diarrea grave.']});

T.push({id:'dispepsia',t:'Dispepsia y reflujo gastroesofágico',s:'Dispepsia y ERGE',esp:'Gastroenterología',upd:'diciembre de 2026',src:['acg-erge','acg-hp'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('ERGE:','pirosis y regurgitación, peor al acostarse o tras comidas copiosas.'),L('Dispepsia:','dolor o ardor epigástrico, saciedad precoz, plenitud.'),H('Signos de alarma: endoscopía'),L('','≥ 60 años con síntomas nuevos, disfagia, odinofagia, pérdida de peso, anemia, sangrado, vómitos persistentes, masa, antecedentes familiares de cáncer gástrico.'),H('Estudios'),L('Test de H. pylori','(antígeno en heces o test de urea en aire espirado) en dispepsia < 60 años sin alarma: test y tratar.'),L('Suspender el IBP 2 semanas','antes del test (falsos negativos).'),H('Diagnóstico diferencial'),L('','Cardiopatía isquémica (dolor epigástrico con esfuerzo), colelitiasis, pancreatitis, gastroparesia, fármacos (AINE).')]),
B('cls','Clasificación',[tb(['Cuadro','Conducta'],[['ERGE típica sin alarma','IBP 8 semanas, luego dosis mínima'],['Dispepsia < 60 sin alarma','Test y tratar H. pylori; si es negativo, IBP'],['Con signos de alarma','Endoscopía']])]),
B('ori','Orientaciones al prescriptor',[L('IBP 30–60 min antes del desayuno.',''),L('Bajar a la dosis mínima eficaz','o suspender si no hay indicación crónica (ACG).'),L('H. pylori:','cuádruple con bismuto 14 días es la de elección; confirmar la erradicación.')]),
B('amb','Tratamiento',[
O('Omeprazol','omeprazol','20 mg VO/día (40 mg si no responde) × 8 semanas','',0,'1 cáps de 20 mg en ayunas'),
N('H. pylori:','omeprazol 20 mg c/12 h + subcitrato de bismuto + tetraciclina 500 mg c/6 h + metronidazol 500 mg c/8 h × 14 días (ACG 2024). Test de curación a las 4 semanas.'),
N('Medidas:','bajar de peso, elevar la cabecera, no cenar tarde, evitar alcohol y tabaco.')])]},
err:['No hacer endoscopía con signos de alarma.','IBP indefinido sin reevaluar.','Testear H. pylori tomando IBP.','Claritromicina empírica sin conocer la resistencia.']});
})();
