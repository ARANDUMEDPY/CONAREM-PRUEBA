/* Dosis · temas nuevos de las guardias paraguayas (1) */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;

T.push({id:'dengue',t:'Dengue en adultos',s:'Dengue',esp:'Infectología',upd:'diciembre de 2026',src:['msp-dengue','ops-dengue'],nuevo:1,
sc:{guardia:[
B('dx','Clasificación y grupo',[L('Signos de alarma:','dolor abdominal intenso y continuo, vómitos persistentes, acumulación de líquidos (ascitis, derrame), sangrado de mucosas, letargo o irritabilidad, hepatomegalia > 2 cm, lipotimia, hematocrito en aumento con plaquetas en descenso.'),L('Grupo A:','sin signos de alarma, tolera la vía oral, orina bien, sin condición asociada: ambulatorio.'),L('Grupo B1:','sin signos de alarma pero con condición asociada (embarazo, ≥ 65 años, obesidad, diabetes, HTA, cardiopatía, ERC, inmunosupresión) o riesgo social: internar u observar.'),L('Grupo B2:','con signos de alarma: internar e hidratar IV.'),L('Grupo C:','dengue grave: shock, dificultad respiratoria por extravasación, sangrado grave o daño grave de órgano.')]),
B('ori','Orientaciones al prescriptor',[L('Fase crítica:','del día 3 al 7, al bajar la fiebre. Ahí se extravasa el plasma: es cuando más hay que controlar.'),L('Hematocrito basal','y luego seriado: guía la hidratación.'),L('No usar:','AINE, aspirina, corticoides ni inyecciones IM. No transfundir plaquetas por el número solo.'),L('Notificación obligatoria','a vigilancia epidemiológica.')]),
B('far','Hidratación y tratamiento',[
N('Grupo B2, con signos de alarma.',''),
O('Cristaloide','cristaloide','10 mL/kg en 1 h','10 mL/kg. Si mejora: 5–7 mL/kg/h por 2–4 h, luego 3–5 mL/kg/h por 2–4 h, luego 2–4 mL/kg/h. Si no mejora, repetir 10 mL/kg en 1 h hasta 3 veces y controlar el hematocrito.',0,c=>'Ringer lactato o SF: '+fmt(c.w*10)+' mL/h la primera hora; luego '+fmt(c.w*5)+'–'+fmt(c.w*7)+' mL/h.'),
N('Grupo C, shock.',''),
O('Cristaloide en bolo','cristaloide','20 mL/kg en 15–30 min','20 mL/kg. Si mejora: 10 mL/kg/h por 1–2 h y descender como en B2. Si no mejora: hematocrito; si sube, segundo bolo de 20 mL/kg; si baja, pensar en sangrado y transfundir.',true,c=>fmt(c.w*20)+' mL a chorro, por 2 vías.'),
O('Noradrenalina','noradrenalina',c=>'0,05 mcg/kg/min = '+rate(0.05,c.w,32)+' mL/h','Si el shock persiste tras 2–3 bolos con hematocrito estable o en descenso sin sangrado.',true,'2 ampollas de 4 mg en 250 mL (32 mcg/mL).'),
N('Fiebre y dolor.',''),
O('Paracetamol','paracetamol','500 mg–1 g VO c/6 h','Máximo 4 g/día (3 g si hepatopatía).',0,'1–2 comprimidos de 500 mg.')]),
B('av','Pedir a enfermería que avise si',[L('Aparece un signo de alarma,','PAS < 90 o presión diferencial ≤ 20 mmHg, llenado capilar > 2 s, diuresis < 0,5 mL/kg/h, hematocrito que sube o sangrado.')],1)],
sala:[B('pl','Planilla del grupo B2',[P([
['Dieta','General blanda según tolerancia; líquidos orales si no vomita.'],
['Control de signos vitales','PA, FC, FR, temperatura, llenado capilar y diuresis cada hora hasta 48 h después de la defervescencia; luego c/4 h.'],
['Hidratación',c=>['Ringer lactato '+fmt(c.w*10)+' mL en 1 h y luego descenso escalonado: '+fmt(c.w*5)+'–'+fmt(c.w*7)+', '+fmt(c.w*3)+'–'+fmt(c.w*5)+' y '+fmt(c.w*2)+'–'+fmt(c.w*4)+' mL/h según respuesta.','Suspender la hidratación IV a las 24–48 h de estabilidad.']],
['Medicación',['Paracetamol 1 g VO c/6 h si fiebre o dolor.','Sin AINE, aspirina, corticoides ni inyecciones IM.','Suspender antiagregantes y anticoagulantes si es posible.']],
['Estudios','Hematocrito y plaquetas c/12–24 h (c/4–6 h en la fase crítica), transaminasas, albúmina, creatinina; ecografía si hay dolor abdominal (líquido libre, engrosamiento vesicular).'],
['Cuidados de enfermería','Balance hídrico estricto, diuresis horaria, reposo, mosquitero.'],
['Avisar a guardia si','Signo de alarma nuevo, diuresis < 0,5 mL/kg/h, presión diferencial ≤ 20 mmHg, sangrado, dificultad respiratoria.']])])],
consultorio:[B('amb','Grupo A: manejo ambulatorio',[
N('Líquidos abundantes:','al menos 5 vasos de 250 mL al día: agua, suero oral, jugos, sopas.'),
O('Paracetamol','paracetamol','500 mg–1 g VO c/6 h','Máximo 4 g/día.',0,'1–2 comprimidos de 500 mg.'),
N('Volver de inmediato','ante cualquier signo de alarma, sobre todo al bajar la fiebre.'),
N('Control diario','con hemograma desde el día 3 hasta 48 h sin fiebre.')])]},
err:['Dar el alta con la fiebre que baja: es la fase crítica.','Transfundir plaquetas por el número sin sangrado.','Seguir hidratando IV en la fase de reabsorción: edema pulmonar.','Dipirona o AINE para la fiebre.']});

T.push({id:'ofidico',t:'Accidente ofídico',s:'Accidente ofídico',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['nqn-ofid','spmi-ofid'],nuevo:1,
sc:{guardia:[
B('dx','Identificación y gravedad',[L('Bothrops (yarará), el más frecuente:','dolor, edema y equimosis local, sangrado (gingivorragia, hematuria), coagulación alterada.'),L('Crotalus (cascabel, mbói chiní):','poco edema; ptosis palpebral (facies miasténica), visión borrosa, mialgias, orina oscura, insuficiencia renal.'),L('Micrurus (coral):','sin lesión local; ptosis, disfagia, debilidad que progresa a parálisis respiratoria. Siempre grave.'),L('Gravedad en Bothrops:','leve (edema de 1–2 segmentos, sin sangrado sistémico), moderado (edema de 2–3 segmentos, sangrado leve), grave (edema de más de 3 segmentos, sangrado importante, shock o insuficiencia renal).')]),
B('ori','Orientaciones al prescriptor',[L('No hacer:','torniquete, incisión, succión, hielo, ni aplicar sustancias en la herida.'),L('Tiempo de coagulación (sangre en tubo seco, 20 min):','si no coagula, hay envenenamiento botrópico o crotálico.'),L('El antiveneno no se ajusta','por peso ni edad: depende de la gravedad.'),L('Consultar al Centro Nacional de Toxicología','ante dudas de especie o dosis.')]),
B('far','Tratamiento',[
N('Medidas generales:','reposo, miembro en posición neutra, retirar anillos, 2 vías, analgesia.'),
N('Antiveneno según la serpiente.',''),
O('Suero antibotrópico','antibotropico','Leve 2–4, moderado 4–8, grave más de 8 frascos','Repetir la mitad de la dosis si a las 12 h la coagulación sigue alterada o progresa el sangrado.',true,'Diluir en 200 mL de SF o D5 %. 10 gotas/min los primeros 10 min; si no hay reacción, completar en 30 min. Adrenalina cargada al lado.'),
O('Suero anticrotálico','anticrotalico','Según el producto disponible; habitual 5–10 frascos en el moderado y 10–20 en el grave','Confirmar dosis con toxicología. No figura en el vademécum IPS.',true,'Igual dilución y goteo inicial que el antibotrópico.'),
O('Suero antielapídico','antielapidico','10 frascos','En toda mordedura con síntomas. Preparar la vía aérea.',true,'Igual dilución y goteo inicial.'),
N('Analgesia.',''),
O('Paracetamol','paracetamol','1 g IV o VO c/6–8 h','Evitar AINE e inyecciones IM.',0,'1 frasco de 1 g IV, o 2 comprimidos de 500 mg.'),
N('Profilaxis antitetánica','según el esquema de vacunación.'),
N('Antibiótico','solo si hay infección o necrosis; no de rutina.'),
N('Reacción al antiveneno:','detener la infusión, adrenalina IM 0,5 mg, y reanudar más lento al resolver.')]),
B('av','Pedir a enfermería que avise si',[L('Sangrado,','ptosis, dificultad para tragar o respirar, orina oscura, diuresis < 0,5 mL/kg/h, edema que progresa o reacción al suero.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Ayuno hasta terminar el antiveneno; luego general.'],
['Control de signos vitales','PA, FC, FR y SatO₂ c/15 min durante la infusión y la primera hora; luego c/2–4 h. Diuresis horaria.'],
['Hidratación','SF 30 mL/kg/día; más si hay rabdomiólisis (crotálico) para diuresis de 1–2 mL/kg/h.'],
['Medicación',['Antiveneno según la tabla.','Paracetamol 1 g c/6–8 h; tramadol si el dolor es intenso.','Toxoide tetánico si corresponde.']],
['Estudios','Tiempo de coagulación al ingreso, a las 12 y 24 h; hemograma, TP, TTPa, fibrinógeno, creatinina, CK, orina.'],
['Cuidados de enfermería','Medir el perímetro del miembro c/4 h en 3 puntos marcados; miembro en posición neutra; curación de la herida; vigilar síndrome compartimental.'],
['Avisar a guardia si','Sangrado, ptosis o debilidad, diuresis baja u orina oscura, perímetro que aumenta, dolor desproporcionado (compartimental).']])])]},
err:['Torniquete o incisión.','Ajustar el antiveneno al peso: la dosis es la misma en niños y adultos.','Antibiótico profiláctico de rutina.','Dar el alta sin repetir la coagulación a las 12–24 h.']});

T.push({id:'organof',t:'Intoxicación por organofosforados y carbamatos',s:'Organofosforados',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['op-lancet'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[L('Síndrome colinérgico muscarínico:','miosis, bradicardia, broncorrea, broncoespasmo, sialorrea, sudoración, vómitos, diarrea, incontinencia.'),L('Nicotínico:','fasciculaciones, debilidad, parálisis; puede haber taquicardia e hipertensión.'),L('Sistema nervioso:','confusión, convulsiones, coma.'),L('Confirmación:','colinesterasa eritrocitaria o plasmática baja; no esperar el resultado para tratar.')]),
B('ori','Orientaciones al prescriptor',[L('Descontaminar:','retirar la ropa y lavar la piel con agua y jabón; el personal con guantes.'),L('No inducir el vómito.','El carbón activado no mostró beneficio claro; solo con vía aérea protegida y en la primera hora.'),L('Atropina hasta la atropinización,','no según las pupilas: la meta es el tórax seco.'),L('Evitar succinilcolina','para intubar: parálisis prolongada.')]),
B('far','Tratamiento',[
N('Atropina.',''),
O('Atropina','atropina','1,8–3 mg IV en bolo; duplicar c/5 min hasta atropinizar','Meta: tórax sin crepitantes ni sibilancias, FC > 80, PAS > 80, pupilas no puntiformes, axilas secas. Luego infusión con 10–20 % de la dosis total usada, por hora.',true,'Ampollas de 1 mg/mL: 2–3 mL, luego 4–6, luego 8–12 mL. Pedir muchas ampollas a farmacia desde el inicio.'),
N('Oxima, si está disponible.',''),
O('Pralidoxima','pralidoxima',c=>fmt(c.w*30)+' mg IV en 30 min, luego '+fmt(c.w*8)+' mg/h','30 mg/kg y 8 mg/kg/h. Beneficio discutido; no reemplaza a la atropina. No está en IPS.'),
N('Convulsiones o agitación.',''),
O('Diazepam','diazepam','10 mg IV lento','Repetir si es necesario.',0,'1 ampolla de 10 mg/2 mL sin diluir, en 2 min.')]),
B('av','Pedir a enfermería que avise si',[L('Reaparecen','secreciones, bradicardia o crepitantes; debilidad del cuello o para respirar; signos de exceso de atropina (delirio, fiebre, íleo, FC > 120).')],1)],
sala:[B('pl','Planilla de internación (cuidados intermedios o UTI)',[P([
['Dieta','Ayuno las primeras 24 h; luego según conciencia y deglución.'],
['Control de signos vitales','FC, PA, FR, SatO₂, pupilas, secreciones y temperatura c/15 min durante la titulación; luego cada hora.'],
['Hidratación','SF 30 mL/kg/día; corregir la hipovolemia por vómitos y diarrea.'],
['Medicación',['Infusión de atropina titulada a la meta (tórax seco, FC > 80).','Pralidoxima si está disponible.','Diazepam si convulsiona.']],
['Estudios','Colinesterasa, gasometría, electrolitos, glucemia, amilasa, CK, ECG (QT); radiografía de tórax.'],
['Cuidados de enfermería','Aspiración de secreciones, evaluar fuerza del cuello y respiración c/4 h (síndrome intermedio a las 24–96 h), sonda vesical.'],
['Avisar a guardia si','Debilidad para flexionar el cuello, FR que baja o disnea, secreciones, FC < 80 o > 120, delirio o fiebre.']])])]},
err:['Atropina en dosis bajas y fijas: hay que duplicar hasta la meta.','Usar las pupilas como meta de la atropinización.','Lavado gástrico tardío o inducir el vómito.','No vigilar el síndrome intermedio después de las 24 h.']});

T.push({id:'acv',t:'ACV isquémico agudo',s:'ACV isquémico',esp:'Neurología',upd:'diciembre de 2026',src:['aha-acv'],nuevo:1,calc:['glasgow'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Hora en que se lo vio bien por última vez:','define la ventana.'),L('Glucemia capilar ya:','la hipoglucemia imita un ACV.'),L('TC de cráneo sin contraste','en menos de 20 min desde la llegada; NIHSS.'),L('Angio-TC','si es candidato a trombectomía (oclusión de gran vaso).')]),
B('ori','Orientaciones al prescriptor',[L('Trombólisis IV','dentro de las 4,5 h si no hay contraindicaciones (AHA, clase 1).'),L('Trombectomía','en oclusión de gran vaso hasta 24 h en pacientes seleccionados: activar la derivación sin esperar la respuesta a la trombólisis.'),L('Presión arterial:','< 185/110 antes de trombolizar y < 180/105 en las 24 h siguientes. Sin trombólisis, tratar solo si es > 220/120.')]),
B('far','Tratamiento',[
N('Trombólisis IV, hasta 4,5 h.',''),H('Elegir una de las opciones:'),
O('Tenecteplasa','tenecteplasa',c=>fmt(Math.min(c.w*0.25,25),1)+' mg IV en bolo único','0,25 mg/kg, máximo 25 mg.',true,c=>'Frasco de 50 mg en 10 mL (5 mg/mL): '+fmt(Math.min(c.w*0.25,25)/5,1)+' mL. No está en IPS.','AHA clase 1'),
O('Alteplasa','alteplasa',c=>{const d=Math.min(c.w*0.9,90);return fmt(d,1)+' mg: '+fmt(d*0.1,1)+' mg en bolo y '+fmt(d*0.9,1)+' mg en 60 min'},'0,9 mg/kg, máximo 90 mg.',true,'Reconstituida a 1 mg/mL: mismos números en mL. No está en IPS.','AHA clase 1'),
N('Presión arterial antes y después de la trombólisis.',''),
O('Labetalol','labetalol','10–20 mg IV en 1–2 min','Repetir una vez si sigue por encima de la meta.',true,'Ampolla de 20 mg/4 mL: 2–4 mL.'),
N('Sin trombólisis: antiagregación.',''),H('Elegir según la gravedad:'),
O('Aspirina','aas','160–300 mg VO en 24–48 h','Si recibió trombólisis, esperar 24 h y una TC sin sangrado. Si no traga, por sonda.',0,'2–3 comprimidos de 100 mg.'),
O('Aspirina + clopidogrel','clopidogrel','Clopidogrel 300 mg + aspirina 160–300 mg; luego 75 + 100 mg, 21 días','ACV menor (NIHSS ≤ 3) o AIT de alto riesgo, sin trombólisis.',0,'Carga: 4 comprimidos de clopidogrel 75 mg.','AHA clase 1'),
O('Atorvastatina','atorvastatina','40–80 mg VO c/24 h','',0,'1–2 comprimidos de 40 mg.')]),
B('ci','Contraindicaciones de la trombólisis',[C('',[['Absolutas','abs',['Hemorragia en la TC','Hipodensidad extensa ya establecida','TEC grave o ACV en los últimos 3 meses','Cirugía intracraneal o medular en los últimos 3 meses','Hemorragia intracraneal previa','Sangrado digestivo en los últimos 21 días','Plaquetas < 100.000, INR > 1,7 o TTPa prolongado','Anticoagulante directo en las últimas 48 h (sin niveles normales)','Endocarditis o disección aórtica','PA que no baja de 185/110']],['Relativas','rel',['Cirugía mayor o trauma en los últimos 14 días','Embarazo','Convulsión al inicio con déficit posictal','Glucemia < 50 o > 400 (corregir y reevaluar)','Infarto de miocardio reciente']]],['No trombolizar. Evaluar la trombectomía si hay oclusión de gran vaso.','Contraindicación relativa: decidir con neurología.'])]),
B('av','Pedir a enfermería que avise si',[L('Empeora el déficit','(≥ 2 puntos de NIHSS), cefalea intensa, vómitos, sangrado, PA > 180/105 tras la trombólisis o angioedema.')],1)],
sala:[B('pl','Planilla de internación (unidad de ACV)',[P([
['Dieta','Nada por boca hasta pasar el test de deglución; luego según el resultado. Sonda nasogástrica si no puede tragar a las 24–48 h.'],
['Control de signos vitales','Tras trombólisis: PA y examen neurológico c/15 min por 2 h, c/30 min por 6 h y cada hora hasta las 24 h. Glucemia capilar c/6 h.'],
['Hidratación','SF 1.500 mL/día. Evitar soluciones hipotónicas y dextrosa sola.'],
['Medicación',['Aspirina 100 mg/día (a las 24 h si se trombolizó).','Atorvastatina 40–80 mg/día.','Insulina correctiva para glucemia de 140–180.','Paracetamol si temperatura > 37,5 °C.','Profilaxis tromboembólica con compresión neumática; enoxaparina si no puede caminar, pasadas 24 h de la trombólisis.']],
['Estudios','TC a las 24 h si se trombolizó, ECG y monitor 24–72 h (buscar fibrilación auricular), ecocardiograma, doppler de vasos de cuello, lipidograma, HbA1c.'],
['Cuidados de enfermería','Cabecera a 0–30° según tolerancia, test de deglución antes de dar nada por boca, cambios de posición c/2 h, movilización precoz pasadas las 24 h.'],
['Avisar a guardia si','Empeora el NIHSS o la conciencia, PA > 180/105 tras trombólisis o > 220/120 sin ella, glucemia < 70 o > 180, fiebre, sangrado.']])])],
consultorio:[B('amb','Prevención secundaria',[N('Antiagregante','de por vida (o anticoagulación si hay fibrilación auricular).'),N('Estatina','con meta de LDL < 70 mg/dL.'),N('PA < 130/80,','cese del tabaco, actividad física y control de la diabetes.'),N('Rehabilitación','motora, del lenguaje y de la deglución.')])]},
err:['No medir la glucemia antes de la TC.','Bajar la PA de rutina en el ACV no trombolizado.','Dar de comer o medicación oral sin test de deglución.','Esperar la respuesta a la trombólisis para derivar a trombectomía.']});

T.push({id:'status',t:'Convulsiones y estado epiléptico',s:'Estado epiléptico',esp:'Neurología',upd:'diciembre de 2026',src:['aes-se','esett'],nuevo:1,calc:['glasgow'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Estado epiléptico:','crisis que dura ≥ 5 min, o crisis repetidas sin recuperar la conciencia entre ellas.'),L('Glucemia capilar ya,','electrolitos (Na, Ca, Mg), tóxicos, niveles de antiepilépticos si los toma.'),L('TC de cráneo','tras estabilizar, si es la primera crisis, hay foco o trauma.')]),
B('ori','Orientaciones al prescriptor',[L('Tiempo:','0–5 min estabilizar; 5–20 min benzodiacepina; 20–40 min segunda línea; más de 40 min, refractario.'),L('Las tres de segunda línea','(levetiracetam, fosfenitoína, valproato) son igual de eficaces: usar la que haya.'),L('Tiamina antes de la glucosa','si hay alcoholismo o desnutrición.')]),
B('far','Tratamiento',[
N('Primera línea, a los 5 min.',''),H('Elegir una de las opciones:'),
O('Diazepam','diazepam',c=>fmt(Math.min(c.w*0.2,10),1)+' mg IV','0,15–0,2 mg/kg, máximo 10 mg por dosis. Repetir una vez a los 5 min.',true,c=>fmt(Math.min(c.w*0.2,10)/5,1)+' mL de la ampolla de 10 mg/2 mL, sin diluir, en 2 min.'),
O('Midazolam','midazolam',c=>c.w>40?'10 mg IM':'5 mg IM','Si no hay vía. 10 mg si pesa más de 40 kg.',true,c=>(c.w>40?'2':'1')+' mL de la ampolla de 5 mg/mL, en el deltoides o el muslo.'),
O('Lorazepam','lorazepam','4 mg IV','Si está disponible. No está en IPS.',true),
N('Segunda línea, si sigue a los 20 min.',''),H('Elegir una de las opciones:'),
O('Fenitoína','fenitoina',c=>fmt(Math.min(c.w*20,1500))+' mg IV','20 mg/kg, máximo 1.500 mg, a no más de 50 mg/min (25 en ancianos o cardiópatas), con monitor.',true,c=>'Solo en SF: '+fmt(Math.min(c.w*20,1500))+' mg en 100–250 mL, en al menos '+Math.ceil(Math.min(c.w*20,1500)/50)+' min. Verificar la concentración de la ampolla.'),
O('Levetiracetam','levetiracetam',c=>fmt(Math.min(c.w*60,4500))+' mg IV en 10 min','60 mg/kg, máximo 4.500 mg. En IPS solo hay comprimidos.',0,'En 100 mL de SF.'),
O('Ácido valproico','valproato',c=>fmt(Math.min(c.w*40,3000))+' mg IV en 10 min','40 mg/kg, máximo 3.000 mg. Evitar en hepatopatía y en mujeres en edad fértil. En IPS solo hay oral.'),
N('Refractario, a los 40 min:','intubación, midazolam en infusión (0,2 mg/kg y 0,05–2 mg/kg/h) o propofol, en UTI.'),
N('Hipoglucemia:','tiamina 100 mg IV y D50 % 50 mL.')]),
B('av','Pedir a enfermería que avise si',[L('Nueva crisis,','no recupera la conciencia en 30 min, SatO₂ < 92 %, hipotensión o bradicardia durante la fenitoína.')],1)],
sala:[B('pl','Planilla tras controlar la crisis',[P([
['Dieta','Nada por boca hasta recuperar la conciencia y la deglución.'],
['Control de signos vitales','PA, FC, SatO₂ y Glasgow cada hora las primeras 12 h; glucemia capilar c/6 h.'],
['Hidratación','SF 1.500 mL/día (la fenitoína precipita en dextrosa).'],
['Medicación',['Fenitoína 100 mg IV o VO c/8 h, 12 h después de la carga; o levetiracetam 500–1.500 mg VO c/12 h.','Diazepam 10 mg IV si repite la crisis.','Tratar la causa (alcohol, hiponatremia, infección, abandono del tratamiento).']],
['Estudios','Electrolitos con Ca y Mg, glucemia, creatinina, CK, tóxicos, niveles de fenitoína a las 24 h; TC; punción lumbar si hay fiebre o inmunosupresión; EEG si no recupera.'],
['Cuidados de enfermería','Decúbito lateral, barandas, aspiración disponible, no poner objetos en la boca, registrar la duración de cada crisis.'],
['Avisar a guardia si','Nueva crisis, Glasgow que baja, SatO₂ < 92 %, fiebre.']])])],
consultorio:[B('amb','Después de una primera crisis',[N('Derivar a neurología','con EEG y RM.'),N('No conducir','hasta la evaluación (según la normativa).'),N('Si ya es epiléptico:','revisar adherencia, niveles y desencadenantes (sueño, alcohol).')])]},
err:['Esperar más de 5 min para la benzodiacepina.','Repetir benzodiacepinas más de 2 veces en vez de pasar a la segunda línea.','Fenitoína en dextrosa o a más de 50 mg/min.','No medir la glucemia.']});

T.push({id:'hda',t:'Hemorragia digestiva alta',s:'Hemorragia digestiva',esp:'Gastroenterología',upd:'diciembre de 2026',src:['esge-hda','acg-hda','baveno'],nuevo:1,
sc:{guardia:[
B('dx','Evaluación inicial',[L('Hematemesis, melena','o sangre en la sonda; hematoquecia con inestabilidad puede venir de arriba.'),L('Inestabilidad:','FC > 100, PAS < 100, ortostatismo, síncope.'),L('Glasgow-Blatchford de 0–1:','se puede manejar ambulatorio con endoscopía programada.'),L('Pensar en várices:','cirrosis conocida, ascitis, ictericia, alcoholismo.')]),
B('ori','Orientaciones al prescriptor',[L('Transfusión restrictiva:','umbral de Hb 7 g/dL (meta 7–9); 8 g/dL (meta ≥ 10) si hay enfermedad cardiovascular (ESGE, fuerte).'),L('Endoscopía','en las primeras 24 h tras reanimar (en 12 h si se sospechan várices).'),L('No usar ácido tranexámico.'),L('Anticoagulados:','suspender; warfarina con sangrado grave: vitamina K y complejo protrombínico.')]),
B('far','Tratamiento',[
N('Reanimación.',''),
O('Cristaloide','cristaloide','500 mL en 15–30 min, repetir según respuesta','Evitar la sobrecarga, sobre todo en várices.',0,'Frascos de 500 mL por 2 vías de 18 G.'),
N('Inhibidor de la bomba antes de la endoscopía.',''),
O('Omeprazol','omeprazol','80 mg IV en bolo, luego 40 mg IV c/12 h','Tras hemostasia endoscópica: dosis alta por 72 h y luego oral c/12 h hasta completar 14 días.',0,'2 frascos de 40 mg en 100 mL de SF; luego 1 frasco c/12 h.'),
N('Sospecha de várices: agregar.',''),H('Elegir el vasoactivo disponible:'),
O('Octreotida','octreotida','50 mcg IV en bolo, luego 50 mcg/h por 2–5 días','Iniciar apenas se sospeche, antes de la endoscopía.',0,'Bolo: media ampolla de 0,1 mg. Infusión: 5 ampollas (500 mcg) en 250 mL de SF a 25 mL/h.'),
O('Terlipresina','terlipresina','2 mg IV c/4 h; 1 mg c/4 h al controlar el sangrado','Contraindicada en cardiopatía isquémica.',true,'2 frascos de 1 mg en bolo.'),
O('Ceftriaxona','ceftriaxona','1 g IV c/24 h, hasta 7 días','Profilaxis antibiótica en todo cirrótico con sangrado digestivo.',0,'1 frasco de 1 g.'),
N('Eritromicina 250 mg IV','30–120 min antes de la endoscopía, si hay sangre abundante y está disponible.')]),
B('av','Pedir a enfermería que avise si',[L('Nuevo sangrado,','FC > 100, PAS < 100, caída de Hb ≥ 2 g/dL, confusión o dolor abdominal.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Nada por boca hasta la endoscopía; dieta líquida a las 24 h si hay bajo riesgo de resangrado.'],
['Control de signos vitales','PA y FC cada hora las primeras 12 h, luego c/4 h. Observar deposiciones y vómitos.'],
['Hidratación','SF 1.500–2.000 mL/día mientras esté en ayunas.'],
['Medicación',['Omeprazol 40 mg IV c/12 h (dosis alta 72 h si hubo terapia endoscópica).','Si várices: octreotida o terlipresina 2–5 días + ceftriaxona 1 g/día.','Suspender AINE, antiagregantes (evaluar) y anticoagulantes.','Sin profilaxis farmacológica de TVP mientras sangre: compresión neumática.']],
['Estudios','Hb c/6–12 h las primeras 24 h, grupo y factor, pruebas cruzadas, TP, creatinina, urea; serología de Helicobacter pylori.'],
['Cuidados de enfermería','Dos vías gruesas, sonda vesical si está inestable, registro de deposiciones, cabecera elevada si hay hematemesis.'],
['Avisar a guardia si','Hematemesis o melena nueva, FC > 100, PAS < 100, Hb < 7 (< 8 si es cardiópata).']])])],
consultorio:[B('amb','Después del sangrado por úlcera',[N('Omeprazol 20–40 mg c/12 h','hasta completar 14 días, luego c/24 h 6–8 semanas.'),N('Erradicar Helicobacter pylori','si es positivo y confirmar la erradicación.'),N('Evitar AINE.','Reiniciar la aspirina en prevención secundaria en cuanto se controle el sangrado.')])]},
err:['Transfundir con Hb de 8–9 sin cardiopatía.','Ácido tranexámico.','No dar antibiótico al cirrótico que sangra.','Suspender la aspirina de prevención secundaria por semanas.']});
})();
