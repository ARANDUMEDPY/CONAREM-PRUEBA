/* Dosis · tanda 1: guardia crítica */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;
const enox=c=>fmt(Math.min(c.w,150))+' mg SC c/'+(c.renal?24:12)+' h';

T.push({id:'tep',t:'Tromboembolismo pulmonar',s:'TEP',esp:'Neumología',upd:'diciembre de 2026',src:['aha-tep','esc-tep'],nuevo:1,calc:['clcr'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Probabilidad clínica:','Wells o Ginebra. Si es baja y cumple los 8 criterios PERC, no hace falta estudiar más.'),L('Probabilidad baja o intermedia:','dímero D ajustado por edad (edad × 10 µg/L desde los 50 años). Negativo descarta.'),L('Probabilidad alta o dímero positivo:','angio-TC de tórax.'),L('Inestable sin poder trasladar:','ecocardiograma al lado de la cama; VD dilatado sin otra causa permite tratar.')]),
B('ori','Orientaciones al prescriptor',[L('Gravedad (ESC):','alto riesgo = hipotensión o shock; intermedio = VD dilatado o troponina alta; bajo = sin nada de eso y PESIs 0.'),L('AHA/ACC 2026:','clasifica en categorías A–E. A (subclínico) y B (sintomático de baja gravedad) pueden irse de alta temprano; C–E se internan.'),L('Anticoagular ya','si la sospecha es alta o intermedia, sin esperar la imagen, salvo riesgo de sangrado.'),L('Trombólisis sistémica','solo en el TEP de alto riesgo (ESC, clase I); no de rutina en el intermedio.')]),
B('far','Tratamiento',[
N('Anticoagulación inicial.',''),H('Elegir una de las opciones:'),
O('Enoxaparina','enoxaparina','1 mg/kg SC c/12 h',c=>c.renal?'ClCr < 30: c/24 h, o mejor heparina no fraccionada.':'Preferida sobre heparina no fraccionada (AHA/ACC 2026).',0,c=>enox(c)+'. Jeringas de 40 y 60 mg: combinar y descartar el excedente','ESC clase I'),
O('Heparina no fraccionada','heparina','Bolo 80 UI/kg, luego 18 UI/kg/h según TTPa','Si está inestable, puede necesitar trombólisis, ClCr < 30 u obesidad extrema.',true,c=>'Bolo '+fmt(c.w*80/5000,1)+' mL del vial de 5.000 UI/mL IV → 25.000 UI en 250 mL SF (100 UI/mL) a '+fmt(c.w*18/100,1)+' mL/h. TTPa a las 6 h.'),
O('Rivaroxabán','rivaroxaban','15 mg VO c/12 h × 21 días, luego 20 mg/día','Sin heparina previa. No en alto riesgo ni ClCr < 15.',0,'1 comp de 15 mg VO c/12 h con la comida × 21 días → 1 comp de 20 mg/día','ESC clase I'),
O('Apixabán','apixaban','10 mg VO c/12 h × 7 días, luego 5 mg c/12 h','Sin heparina previa.',0,'2 comp de 5 mg VO c/12 h × 7 días → 1 comp c/12 h','ESC clase I'),
O('Dabigatrán','dabigatran','Tras ≥ 5 días de heparina: 150 mg VO c/12 h','110 mg si ≥ 80 años. Contraindicado si ClCr < 30.',0,'En IPS solo hay 110 mg: 1 cáps c/12 h si ≥ 80 años o riesgo de sangrado'),
N('TEP de alto riesgo (hipotensión o shock).',''),
O('Alteplasa','alteplasa','100 mg IV en 2 h','En paro por TEP: 0,6 mg/kg (máx 50 mg) en 15 min. Suspender la heparina durante la infusión y reiniciar cuando TTPa < 2 veces lo normal.',true,'10 mL (10 mg) IV en bolo → 90 mL en 2 h (1 mg/mL). No está en IPS','ESC clase I'),
O('Noradrenalina','noradrenalina','0,05–0,5 mcg/kg/min','Para PAM ≥ 65. Volumen con cautela: máx 500 mL (el VD dilatado empeora).',true,c=>'8 mg (2 amp) en 250 mL D5 % → '+rate(0.05,c.w,32)+' mL/h')]),
B('ci','Contraindicaciones de la trombólisis',[C('',[['Absolutas','abs',['ACV hemorrágico o de causa desconocida previo','ACV isquémico en los últimos 6 meses','Tumor del sistema nervioso central','Trauma mayor, cirugía o TEC en las últimas 3 semanas','Sangrado activo o diátesis hemorrágica']],['Relativas','rel',['AIT en los últimos 6 meses','Anticoagulación oral','Embarazo o 1.ª semana posparto','Punción no compresible','RCP traumática','PAS > 180 mmHg','Hepatopatía avanzada','Endocarditis','Úlcera péptica activa']]],['No trombolizar: considerar embolectomía quirúrgica o por catéter.','Contraindicación relativa: decidir caso a caso.'])]),
B('av','Pedir a enfermería que avise si',[L('PAS < 90,','FC > 110, SatO₂ < 90 %, síncope, dolor torácico o sangrado.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','General; ayuno si puede necesitar trombólisis o procedimiento.'],
['Control de signos vitales','PA, FC, FR y SatO₂ c/2 h las primeras 24 h, luego c/4–6 h. Monitor si es de riesgo intermedio.'],
['Hidratación','Vía oral. Evitar sobrecarga de volumen.'],
['Medicación',c=>['Enoxaparina '+enox(c)+' (o la anticoagulación elegida).','Oxígeno para SatO₂ ≥ 90 %.','Paracetamol 1 g c/8 h si dolor pleurítico.','Pasar a anticoagulante oral antes del alta.']],
['Estudios','Troponina, BNP, ecocardiograma (VD), creatinina, hemograma, TP y TTPa basales; ecografía de miembros inferiores si hay síntomas.'],
['Cuidados de enfermería','Movilización precoz si está estable. Vigilar sangrado en sitios de punción.'],
['Avisar a guardia si','PAS < 90, FC > 110, SatO₂ < 90 %, síncope, sangrado.']])])],
consultorio:[B('amb','Alta y seguimiento',[N('Duración mínima 3 meses.',''),N('Factor transitorio mayor','(cirugía, trauma): suspender a los 3 meses.'),N('Sin causa o con factor persistente:','seguir indefinidamente si el riesgo de sangrado lo permite (AHA/ACC 2026). Dosis reducida a los 6 meses: apixabán 2,5 mg c/12 h o rivaroxabán 10 mg/día.'),N('Control a los 3–6 meses:','si persiste la disnea, buscar hipertensión pulmonar tromboembólica (ecocardiograma).')])]},
err:['Pedir dímero D con probabilidad clínica alta.','Esperar la angio-TC para anticoagular.','Dar volumen a chorro con VD dilatado.','Trombolizar el TEP de riesgo intermedio estable.','Suspender la anticoagulación a los 3 meses en un TEP sin causa.']});

T.push({id:'tvp',t:'Trombosis venosa profunda',s:'TVP',esp:'Cardiología',upd:'diciembre de 2026',src:['ash-tev','aha-tep'],nuevo:1,calc:['clcr'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Wells para TVP:','probabilidad baja → dímero D; negativo descarta.'),L('Probabilidad alta o dímero positivo:','ecografía compresiva (proximal o de todo el miembro).'),L('Buscar TEP','si hay disnea, dolor torácico o taquicardia.')]),
B('ori','Orientaciones al prescriptor',[L('La mayoría se trata en casa','con anticoagulante oral (ASH 2020).'),L('Internar si:','TVP iliofemoral extensa, flegmasia, sangrado alto, dolor que no cede o no puede cumplir el tratamiento.'),L('TVP distal aislada sin síntomas graves:','se puede vigilar con ecografía a la semana en lugar de anticoagular.')]),
B('far','Tratamiento',[
H('Elegir una de las opciones:'),
O('Rivaroxabán','rivaroxaban','15 mg VO c/12 h × 21 días, luego 20 mg/día','',0,'1 comp de 15 mg VO c/12 h con la comida × 21 días → 1 comp de 20 mg/día'),
O('Apixabán','apixaban','10 mg VO c/12 h × 7 días, luego 5 mg c/12 h','',0,'2 comp de 5 mg VO c/12 h × 7 días → 1 comp c/12 h'),
O('Enoxaparina + warfarina','enoxaparina','Enoxaparina 1 mg/kg SC c/12 h + warfarina desde el día 1','Suspender la enoxaparina con ≥ 5 días y 2 INR ≥ 2. Opción disponible en IPS.',0,c=>'Enoxaparina '+enox(c)+' + warfarina 2,5–5 mg VO a la tarde; INR día 3 y 5'),
O('Dabigatrán','dabigatran','Tras ≥ 5 días de heparina: 150 mg VO c/12 h','En IPS solo hay 110 mg.',0,'1 cáps de 110 mg VO c/12 h si ≥ 80 años o riesgo de sangrado'),
N('Dolor:','paracetamol 1 g c/8 h; elevar el miembro.'),N('Medias de compresión:','solo para síntomas; no previenen el síndrome postrombótico de rutina.')]),
B('av','Pedir a enfermería que avise si',[L('Disnea,','dolor torácico, sangrado, miembro frío o violáceo.')],1)],
consultorio:[B('amb','Seguimiento',[N('3 meses de tratamiento','si hubo factor transitorio.'),N('Sin causa:','evaluar tratamiento indefinido.'),N('Buscar cáncer','solo con la historia, el examen y los estudios según la edad; no de rutina con TC.'),N('Control al mes','con hemograma y creatinina.')])]},
err:['Internar toda TVP.','Doppler sin probabilidad clínica ni dímero D.','Suspender la enoxaparina antes de tener 2 INR ≥ 2.','Dar dabigatrán sin los 5 días previos de heparina.']});

T.push({id:'scasest',t:'Síndrome coronario agudo sin elevación del ST',s:'SCA sin ST',esp:'Cardiología',upd:'diciembre de 2026',src:['esc-sca'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[L('ECG en 10 min:','si hay elevación del ST, ir a IAM con ST.'),L('Troponina ultrasensible','al ingreso y a la 1 h (o 2 h) según el algoritmo del laboratorio.'),L('IAM sin ST:','troponina alta con curva. Angina inestable: troponina normal con clínica isquémica.')]),
B('ori','Orientaciones al prescriptor',[L('Muy alto riesgo','(inestable, dolor refractario, arritmia grave, insuficiencia cardíaca, shock): coronariografía en < 2 h, como un IAM con ST.'),L('Alto riesgo','(IAM sin ST confirmado, cambios dinámicos del ST, GRACE > 140): coronariografía en < 24 h.'),L('Pretratamiento con P2Y12:','no de rutina si la coronariografía será en < 24 h (ESC 2023); sí si se demora.')]),
B('far','Tratamiento',[
O('Ácido acetilsalicílico','aas','150–300 mg VO, luego 75–100 mg/día','',0,'3 comp de 100 mg VO masticados; luego 1 comp/día','ESC clase I'),
N('Inhibidor P2Y12.',''),H('Elegir una de las opciones:'),
O('Ticagrelor','ticagrelor','180 mg VO, luego 90 mg c/12 h','',0,'2 comp de 90 mg VO; luego 1 comp c/12 h'),
O('Clopidogrel','clopidogrel','300–600 mg VO, luego 75 mg/día','',0,'4–8 comp de 75 mg VO; luego 1 comp/día'),
N('Anticoagulación hasta la coronariografía.',''),H('Elegir una de las opciones:'),
O('Enoxaparina','enoxaparina','1 mg/kg SC c/12 h','c/24 h si ClCr < 30.',true,enox),
O('Fondaparinux','fondaparinux','2,5 mg SC c/24 h','Menor sangrado si la coronariografía se demora. No está en IPS.',0,'1 jeringa de 2,5 mg SC c/24 h'),
O('Heparina no fraccionada','heparina','Bolo 60–70 UI/kg (máx 5.000), luego 12–15 UI/kg/h','Si va a cateterismo pronto o ClCr < 30.',true,c=>'Bolo '+fmt(Math.min(c.w*70,5000)/5000,1)+' mL del vial de 5.000 UI/mL → 25.000 UI en 250 mL SF a '+fmt(Math.min(c.w*12,1000)/100,1)+' mL/h'),
O('Atorvastatina','atorvastatina','80 mg VO/día','',0,'2 comp de 40 mg VO a la noche','ESC clase I'),
O('Nitroglicerina','nitroglicerina','5–200 mcg/min IV','Si persiste el dolor o hay HTA o congestión. No con PAS < 90 ni sildenafil.',0,'1 amp de 25 mg en 250 mL SF → 3 mL/h; subir 3 mL/h c/5 min'),
O('Betabloqueante','carvedilol','Carvedilol 6,25 mg VO c/12 h','Si persiste la isquemia, sin IC ni bradicardia.',0,'½ comp de 12,5 mg VO c/12 h')]),
B('av','Pedir a enfermería que avise si',[L('Dolor torácico,','cambios en el ECG, PAS < 90, FC < 50 o > 120, arritmia o disnea.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Hiposódica; ayuno 6 h antes de la coronariografía.'],
['Control de signos vitales','Monitor continuo hasta la coronariografía; PA y FC c/4 h.'],
['Hidratación','SF para mantener vía; prehidratación si hay ERC antes del contraste.'],
['Medicación',c=>['AAS 100 mg VO/día.','Ticagrelor 90 mg c/12 h o clopidogrel 75 mg/día.','Enoxaparina '+enox(c)+' hasta la coronariografía.','Atorvastatina 80 mg a la noche.','Omeprazol 20 mg en ayunas.','Nitroglicerina sublingual o IV si dolor.']],
['Estudios','Troponina seriada, ECG diario y con dolor, ecocardiograma, lipidograma, HbA1c, creatinina, hemograma.'],
['Cuidados de enfermería','Reposo relativo, ECG de 12 derivaciones ante cualquier dolor torácico.'],
['Avisar a guardia si','Dolor torácico, PAS < 90, arritmia, disnea, sangrado.']])])],
consultorio:[B('amb','Alta y seguimiento',[N('Doble antiagregación 12 meses',''),N('Estatina en dosis alta:','meta LDL < 55 mg/dL.'),N('Rehabilitación cardíaca,','dejar de fumar, control de PA y diabetes.')])]},
err:['Esperar la 2.ª troponina con dolor que no cede o inestabilidad.','Clopidogrel y ticagrelor juntos.','Pretratar a todos con P2Y12 si la coronariografía es en < 24 h.','Fibrinolíticos en el SCA sin ST: no están indicados.']});

T.push({id:'taqui',t:'Taquiarritmias con pulso',s:'Taquiarritmias',esp:'Cardiología',upd:'diciembre de 2026',src:['aha-als','esc-tsv'],nuevo:1,
sc:{guardia:[
B('dx','Evaluación',[L('¿Inestable?','hipotensión, alteración de la conciencia, shock, dolor isquémico o insuficiencia cardíaca aguda → cardioversión sincronizada.'),L('ECG de 12 derivaciones:','QRS estrecho (< 0,12 s) o ancho; regular o irregular.'),L('Estrecho irregular:','fibrilación auricular (ver ese tema). Ancho regular: tratar como TV hasta demostrar lo contrario.')]),
B('ori','Orientaciones al prescriptor',[L('Cardioversión sincronizada:','sedar si es posible. Energía según el equipo; si no se conoce, la máxima (AHA 2025).'),L('Adenosina:','solo en taquicardia regular y QRS monomorfo.'),L('Nunca verapamilo ni diltiazem','en QRS ancho ni en FA preexcitada (WPW).')]),
B('far','Tratamiento',[
N('Inestable:','cardioversión sincronizada ya.'),
O('Midazolam','midazolam','1–2 mg IV para sedar la cardioversión','Con monitoreo y material de vía aérea.',true,'½ mL de amp de 5 mg/mL diluida en SF, IV lento'),
N('QRS estrecho regular, estable.',''),
N('Maniobra de Valsalva modificada:','soplar 15 s y luego acostar con piernas elevadas.'),
O('Adenosina','adenosina','6 mg IV en bolo rápido; si no revierte, 12 mg','',0,'1 amp de 6 mg/2 mL IV rápido en vena antecubital + 20 mL SF a chorro; repetir con 2 amp','ESC clase I'),
O('Betabloqueante o calcioantagonista','verapamilo','Verapamilo 5–10 mg IV o diltiazem 0,25 mg/kg IV','Si falla la adenosina y FEVI conservada. No hay IV en IPS: usar amiodarona o cardioversión.'),
N('QRS ancho regular, estable.',''),H('Elegir una de las opciones:'),
O('Amiodarona','amiodarona','150 mg IV en 10 min, luego 1 mg/min × 6 h','Repetir 150 mg si recurre.',true,'1 amp de 150 mg en 100 mL D5 % IV en 10 min → 6 amp en 500 mL D5 % a 33 mL/h (1 mg/min)'),
O('Procainamida','procainamida','20–50 mg/min IV hasta máx 17 mg/kg','Evitar con QT largo o IC. No está en IPS.',true)]),
B('av','Pedir a enfermería que avise si',[L('PAS < 90,','dolor torácico, disnea, confusión o cambio del ritmo en el monitor.')],1)],
consultorio:[B('amb','Después de una taquicardia supraventricular',[N('Enseñar la maniobra de Valsalva.',''),N('Derivar a cardiología:','la ablación es curativa en la mayoría.'),N('Preexcitación (WPW) en el ECG basal:','derivación preferente.')])]},
err:['Adenosina lenta o por vía distal sin bolo de SF.','Verapamilo en taquicardia de QRS ancho.','Cardioversión no sincronizada en paciente con pulso.','No avisar al paciente de la sensación desagradable de la adenosina.']});

T.push({id:'bradi',t:'Bradiarritmias',s:'Bradiarritmias',esp:'Cardiología',upd:'diciembre de 2026',src:['aha-als','esc-mp'],nuevo:1,
sc:{guardia:[
B('dx','Evaluación',[L('Bradicardia relevante:','FC < 50 con síntomas: hipotensión, alteración de la conciencia, shock, dolor isquémico o insuficiencia cardíaca.'),L('ECG:','bradicardia sinusal, BAV de 1.er grado, Mobitz I, Mobitz II, BAV completo.'),L('Causas reversibles:','hiperpotasemia, betabloqueantes, calcioantagonistas, digoxina, IAM inferior, hipotiroidismo, hipotermia, hipertensión endocraneana.')]),
B('ori','Orientaciones al prescriptor',[L('Mobitz II y BAV completo:','alto riesgo de asistolia; preparar marcapasos transcutáneo y derivar para marcapasos transvenoso.'),L('Atropina poco útil','en bloqueo infrahisiano (QRS ancho) y en trasplante cardíaco.'),L('Intoxicación:','betabloqueantes → glucagón; calcioantagonistas → calcio; digoxina → anticuerpos.')]),
B('far','Tratamiento',[
O('Atropina','atropina','1 mg IV c/3–5 min, máx 3 mg','',0,'1 amp de 1 mg/mL IV en bolo; repetir hasta 3 amp'),
N('Si no responde.',''),H('Elegir una de las opciones (puente al marcapasos):'),
O('Adrenalina','adrenalina','2–10 mcg/min IV','',true,'4 mg (4 amp) en 250 mL SF (16 mcg/mL) → 7,5–37,5 mL/h'),
O('Dopamina','dopamina','5–20 mcg/kg/min IV','',true,c=>'400 mg (2 amp) en 250 mL D5 % (1.600 mcg/mL) → '+rate(5,c.w,1600)+' mL/h; titular hasta '+rate(20,c.w,1600)+' mL/h'),
N('Marcapasos transcutáneo:','sedoanalgesia, frecuencia 60–70, subir la corriente hasta captura eléctrica y mecánica (pulso).'),
N('Hiperpotasemia:','gluconato de calcio 30 mL IV en 10 min (ver tema).')]),
B('av','Pedir a enfermería que avise si',[L('FC < 40,','pausas, PAS < 90, síncope, confusión o pérdida de captura del marcapasos.')],1)],
sala:[B('pl','Planilla (unidad coronaria o intermedia)',[P([
['Dieta','Ayuno si va a implante de marcapasos; si no, general.'],
['Control de signos vitales','Monitor continuo; PA y FC c/1–2 h.'],
['Hidratación','SF para mantener vía.'],
['Medicación',['Suspender betabloqueantes, calcioantagonistas, digoxina y amiodarona.','Infusión de adrenalina o dopamina si es necesario, titulada a FC 60 y PAS ≥ 90.']],
['Estudios','Electrolitos (K, Mg), troponina, TSH, digoxinemia si corresponde, ecocardiograma.'],
['Cuidados de enfermería','Parches de marcapasos colocados; atropina en la cabecera.'],
['Avisar a guardia si','FC < 40, pausas > 3 s, síncope, PAS < 90.']])])]},
err:['Atropina en dosis < 0,5 mg (bradicardia paradójica) o esperar respuesta en BAV completo con QRS ancho.','No buscar hiperpotasemia ni fármacos.','Dar de alta un Mobitz II asintomático sin derivar.']});

T.push({id:'diseccion',t:'Disección aórtica aguda',s:'Disección aórtica',esp:'Cardiología',upd:'diciembre de 2026',src:['esc-aorta'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[L('Sospechar con:','dolor brusco, intenso, desgarrante, que migra al dorso; asimetría de pulsos o PA (> 20 mmHg); déficit neurológico; soplo de insuficiencia aórtica; síncope.'),L('Angio-TC de aorta','es el estudio de elección. Inestable: ecocardiograma transtorácico o transesofágico.'),L('Stanford A','(compromete la aorta ascendente): cirugía urgente. Stanford B: tratamiento médico si no hay complicaciones.')]),
B('ori','Orientaciones al prescriptor',[L('Metas en 20 min:','FC ≤ 60 y PAS 100–120 mmHg (ESC 2024).'),L('Betabloqueante primero,','luego vasodilatador si la PA sigue alta. El vasodilatador solo causa taquicardia refleja.'),L('No dar','antiagregantes ni anticoagulantes; no trombolizar un supuesto IAM sin descartar disección.')]),
B('far','Tratamiento',[
N('Analgesia.',''),
O('Morfina','morfina','2–4 mg IV, repetir c/5–15 min','El dolor sube la PA y la FC.',true,'1 amp de 10 mg + 9 mL SF (1 mg/mL): 2–4 mL IV lento'),
N('Control de FC.',''),H('Elegir una de las opciones:'),
O('Labetalol','labetalol','20 mg IV en 2 min, luego 20–80 mg c/10 min o 1–2 mg/min','Máx 300 mg.',true,'1 amp de 20 mg/4 mL IV en 2 min. Infusión: 5 amp en 80 mL SF (1 mg/mL) a 60–120 mL/h','ESC clase I'),
O('Esmolol','esmolol','500 mcg/kg en 1 min, luego 50–300 mcg/kg/min','Si hay asma o EPOC, preferir esmolol o diltiazem. No está en IPS.',true),
N('Si la PAS sigue > 120 con FC controlada.',''),
O('Nitroprusiato','nitroprusiato','0,3–10 mcg/kg/min IV','Nunca antes del betabloqueante. No está en IPS.',true,c=>'50 mg en 250 mL D5 % (200 mcg/mL) → '+rate(0.3,c.w,200)+' mL/h. Proteger de la luz'),
O('Nitroglicerina','nitroglicerina','5–200 mcg/min IV','Alternativa disponible.',0,'1 amp de 25 mg en 250 mL SF → 3 mL/h; subir 3 mL/h c/5 min')]),
B('av','Pedir a enfermería que avise si',[L('PAS > 120 o < 90,','FC > 60, dolor que cambia, déficit neurológico, diuresis < 0,5 mL/kg/h, dolor abdominal o miembro frío.')],1)],
sala:[B('pl','Planilla (UTI, tipo B no complicada)',[P([
['Dieta','Ayuno las primeras 24 h.'],
['Control de signos vitales','PA invasiva o c/15 min en ambos brazos, FC, diuresis horaria, pulsos periféricos c/2 h.'],
['Hidratación','SF para mantener vía.'],
['Medicación',['Labetalol en infusión para FC ≤ 60 y PAS 100–120.','Morfina para el dolor.','Pasar a betabloqueante oral a las 24–48 h (carvedilol, atenolol) + IECA o amlodipina.']],
['Estudios','Hemograma, creatinina, lactato, troponina, grupo y factor; angio-TC de control a las 48–72 h o ante cambios.'],
['Cuidados de enfermería','Reposo absoluto, control neurológico c/2 h, laxante para evitar el pujo.'],
['Avisar a guardia si','Dolor nuevo, PAS > 120 o < 90, déficit de pulso, oliguria, dolor abdominal, déficit neurológico.']])])],
consultorio:[B('amb','Seguimiento',[N('PA < 130/80','con betabloqueante de base.'),N('Angio-TC o RM','al mes, 6 meses y luego anual.'),N('Evitar esfuerzos isométricos intensos','y fluoroquinolonas.')])]},
err:['Vasodilatador antes del betabloqueante.','Antiagregar o trombolizar por sospecha de IAM sin descartar disección.','Medir la PA en un solo brazo.','Demorar la derivación del tipo A esperando estabilizar.']});

T.push({id:'meningitis',t:'Meningitis bacteriana aguda',s:'Meningitis',esp:'Infectología',upd:'diciembre de 2026',src:['escmid-men'],nuevo:1,calc:['glasgow'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Clínica:','fiebre, cefalea, rigidez de nuca, alteración de la conciencia; petequias sugieren meningococo.'),L('Hemocultivos y punción lumbar inmediata.'),L('TC antes de la punción solo si:','déficit focal, convulsión nueva, Glasgow < 10 o inmunosupresión grave. En ese caso, dar antibiótico y dexametasona antes de la TC.'),L('LCR bacteriano:','turbio, > 1.000 células con predominio de neutrófilos, glucosa < 40 % de la sérica, proteínas altas.')]),
B('ori','Orientaciones al prescriptor',[L('Antibiótico en < 1 h','desde la llegada (ESCMID).'),L('Dexametasona','con o justo antes de la 1.ª dosis de antibiótico (ESCMID, fuerte).'),L('Listeria:','sumar ampicilina si ≥ 50 años, embarazo, alcoholismo o inmunosupresión.'),L('Aislamiento respiratorio','las primeras 24 h y notificación obligatoria.')]),
B('far','Tratamiento empírico',[
O('Dexametasona','dexametasona','10 mg IV c/6 h × 4 días','Suspender si no es neumococo ni H. influenzae.',0,'10 mg IV c/6 h. Verificar la concentración de la ampolla de tu servicio','ESCMID fuerte'),
O('Ceftriaxona','ceftriaxona','2 g IV c/12 h','',0,'2 fco de 1 g en 100 mL SF IV en 30 min c/12 h'),
O('Vancomicina','vancomicina','Carga 25 mg/kg, luego 15–20 mg/kg c/8–12 h','Por neumococo resistente; suspender según antibiograma.',0,c=>fmt(Math.round(c.w*25/250)*250)+' mg IV de carga (cada fco de 500 mg en 100 mL SF, en ≥ '+Math.max(60,Math.round(c.w*25/1000*60))+' min)'),
O('Ampicilina','ampicilina','2 g IV c/4 h','Si hay riesgo de Listeria.',0,'2 fco de 1 g en 100 mL SF IV c/4 h'),
O('Aciclovir','aciclovir','10 mg/kg IV c/8 h','Si hay sospecha de encefalitis (conducta extraña, convulsiones, foco temporal).',0,c=>fmt(Math.round(c.w*10/50)*50)+' mg en 250 mL SF IV en 1 h c/'+(c.renal?12:8)+' h'),
N('Profilaxis de contactos cercanos de meningococo:',''),
O('Ciprofloxacina','ciprofloxacina','500 mg VO dosis única','Alternativa: ceftriaxona 250 mg IM dosis única (embarazo).',0,'1 comp de 500 mg VO, dosis única')]),
B('av','Pedir a enfermería que avise si',[L('Glasgow que baja,','convulsión, petequias que se extienden, PAS < 90 o anisocoria.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Ayuno hasta que esté despierto y trague bien.'],
['Control de signos vitales','PA, FC, FR, temperatura y Glasgow c/2 h las primeras 24 h; pupilas c/4 h.'],
['Hidratación','SF 1.500–2.000 mL/día. Evitar soluciones hipotónicas.'],
['Medicación',['Dexametasona 10 mg IV c/6 h × 4 días.','Ceftriaxona 2 g IV c/12 h + vancomicina (ajustar según cultivo).','Ampicilina 2 g c/4 h si hay riesgo de Listeria.','Paracetamol 1 g c/6 h si fiebre.','Omeprazol 40 mg IV/día mientras use corticoide.']],
['Estudios','Cultivo y Gram del LCR, hemocultivos, PCR multiplex si hay; glucemia, Na, creatinina c/24 h.'],
['Cuidados de enfermería','Aislamiento de gotas 24 h, cabecera 30°, barandas, control neurológico.'],
['Avisar a guardia si','Glasgow que baja, convulsión, anisocoria, Na < 130, fiebre a las 72 h.']])])],
consultorio:[B('amb','Después del alta',[N('Audiometría','al mes, sobre todo en neumococo.'),N('Vacuna antineumocócica','si fue por neumococo.')])]},
err:['Demorar el antibiótico por esperar la TC o la punción.','Olvidar la dexametasona o darla horas después del antibiótico.','No cubrir Listeria en ≥ 50 años.','No indicar profilaxis a los contactos de meningococo.']});

T.push({id:'sodio',t:'Hiponatremia e hipernatremia',s:'Trastornos del sodio',esp:'Nefrología',upd:'diciembre de 2026',src:['eu-hiponat','jama-hiponat'],nuevo:1,calc:['sodio'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Hiponatremia:','Na < 135; grave < 125. Confirmar osmolalidad plasmática baja (descartar hiperglucemia).'),L('Gravedad de los síntomas:','graves = vómitos, convulsiones, somnolencia, coma, dificultad respiratoria; moderados = náuseas, confusión, cefalea.'),L('Causa:','osmolalidad y Na urinarios + volemia (hipovolémica, euvolémica tipo SIADH, hipervolémica).'),L('Hipernatremia:','Na > 145; casi siempre falta de acceso al agua (ancianos, alteración de la conciencia).')]),
B('ori','Orientaciones al prescriptor',[L('Síntomas graves:','NaCl 3 % en bolo sin importar si es aguda o crónica; meta subir 5 mEq/L.'),L('Límite de corrección:','≤ 10 mEq/L en 24 h; ≤ 8 si hay alto riesgo de desmielinización (alcoholismo, desnutrición, hipopotasemia, Na < 105, hepatopatía).'),L('Hipernatremia crónica:','bajar ≤ 10–12 mEq/L en 24 h.'),L('Controlar Na','c/2–4 h mientras se corrige.')]),
B('far','Hiponatremia',[
N('Síntomas graves.',''),
O('NaCl 3 %','nacl','150 mL IV en 20 min, repetir hasta 3 veces','Medir Na entre bolos; parar al subir 5 mEq/L.',true,'150 mL de NaCl 3 % IV en 20 min. Preparar 3 %: 55 mL de NaCl 20 % + 445 mL SF (confirmar la concentración de la ampolla)'),
N('Síntomas moderados:','NaCl 3 % 150 mL una vez y buscar la causa.'),
N('Leve o sin síntomas, según volemia.',''),
O('Hipovolémica','cristaloide','SF 0,5–1 mL/kg/h','Vigilar el aumento rápido del Na cuando se corrige la volemia.',0,c=>'SF '+fmt(c.w*0.5)+'–'+fmt(c.w)+' mL/h'),
O('Euvolémica (SIADH)','cristaloide','Restricción de líquidos < 800–1.000 mL/día','Sin SF: puede empeorar.'),
O('Hipervolémica','furosemida','Restricción de líquidos + furosemida','Tratar la insuficiencia cardíaca, la cirrosis o la ERC.',0,'1–2 amp de 20 mg IV'),
N('Sobrecorrección:','D5 % 3 mL/kg/h + desmopresina 2 mcg IV para volver a bajar el Na.')]),
B('hiper','Hipernatremia',[
O('Dextrosa 5 % o agua libre','dextrosa','Reponer el déficit de agua libre en 48–72 h + pérdidas','Por vía oral o sonda si es posible. Usar la calculadora.',0,'D5 % IV o agua por SNG; volumen según la calculadora'),
N('Hipovolemia con inestabilidad:','primero SF hasta estabilizar.')]),
B('av','Pedir a enfermería que avise si',[L('Convulsión,','Glasgow que baja, diuresis > 100 mL/h (riesgo de sobrecorrección) o Na que sube > 6 mEq/L en 6 h.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Restricción hídrica según la causa; general.'],
['Control de signos vitales','PA, FC, Glasgow c/4 h. Diuresis horaria las primeras 24 h.'],
['Hidratación','Según el tipo: SF en la hipovolémica; nada en el SIADH; D5 % o agua en la hipernatremia.'],
['Medicación',['Suspender diuréticos tiazídicos, ISRS, carbamazepina si son la causa.','NaCl 3 % solo con síntomas.']],
['Estudios','Na c/2–4 h el 1.er día, luego c/12 h. Osmolalidad plasmática y urinaria, Na y K urinarios, glucemia, TSH, cortisol.'],
['Cuidados de enfermería','Balance hídrico estricto, peso diario.'],
['Avisar a guardia si','Na sube > 8 mEq/L en 24 h, diuresis > 100 mL/h, convulsión o confusión.']])])]},
err:['Corregir más de 10 mEq/L en 24 h.','SF en el SIADH.','No buscar hiperglucemia ni la causa.','Esperar para dar NaCl 3 % con síntomas graves.']});

/* calculadora de sodio */
DZ.SODIO=true;
})();
