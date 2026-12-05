/* Dosis · tanda 4: urología y ginecología */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const UR='Urología',GI='Ginecología';

T.push({id:'cistitis',t:'Cistitis aguda',s:'Cistitis',esp:UR,upd:'diciembre de 2026',src:['idsa-cist','idsa-itu'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Disuria, polaquiuria, urgencia,','dolor suprapúbico, hematuria; sin fiebre ni dolor lumbar.'),L('Mujer con síntomas típicos y sin flujo vaginal:','probabilidad > 90 %; puede tratarse sin estudios.'),H('Estudios'),L('Tira reactiva:','leucocitos y nitritos positivos apoyan.'),L('Urocultivo:','en varones, embarazadas, recurrencias, falla del tratamiento, síntomas atípicos o sonda.'),L('Prueba de embarazo','si corresponde.'),H('Diagnóstico diferencial'),L('','Vaginitis (flujo, prurito), uretritis por ITS, pielonefritis (fiebre, dolor lumbar), litiasis, cistitis intersticial, prostatitis en el varón.'),L('Bacteriuria asintomática:','no tratar, salvo embarazo o antes de cirugía urológica.')]),
B('cls','Clasificación',[tb(['Tipo','Ejemplo','Duración'],[['No complicada','Mujer no embarazada sin signos sistémicos','3–5 días según el fármaco'],['En el varón','Sin fiebre ni signos de prostatitis','7 días'],['En el embarazo','Toda bacteriuria se trata','5–7 días; urocultivo de control'],['Con fiebre o signos sistémicos','Ya es infección urinaria complicada','Ver pielonefritis']])]),
B('ori','Orientaciones al prescriptor',[L('Primera línea:','nitrofurantoína o fosfomicina.'),L('Evitar quinolonas','en la cistitis no complicada: reservarlas por resistencia y efectos adversos.'),L('TMP-SMX','solo si la resistencia local es < 20 % o hay antibiograma.')]),
B('far','Tratamiento',[
H('Elegir una de las opciones:'),
O('Nitrofurantoína','nitrofurantoina','100 mg VO c/12 h × 5 días','No si ClCr < 30 ni al término del embarazo.',0,'1 comp de 100 mg VO c/12 h con comida × 5 días'),
O('Fosfomicina','fosfomicina','3 g VO dosis única','No está en IPS.',0,'1 sobre de 3 g en agua, de noche con la vejiga vacía'),
O('Cefalexina','cefalexina','500 mg VO c/12 h × 5–7 días','Opción en el embarazo.',0,'1 cáps de 500 mg VO c/12 h'),
O('Trimetoprima + sulfametoxazol','tmpsmx','160/800 mg VO c/12 h × 3 días','Solo con resistencia < 20 % o antibiograma.',0,'1 comp VO c/12 h × 3 días'),
N('Síntomas:','paracetamol o ibuprofeno; abundante líquido.')]),
B('av','Pedir a enfermería que avise si',[L('Fiebre,','dolor lumbar, vómitos o hematuria franca.')],1)],
consultorio:[B('amb','Cistitis recurrente',[N('≥ 2 en 6 meses o ≥ 3 en 1 año:','urocultivo en cada episodio.'),N('Prevención:','líquidos abundantes, estrógeno vaginal en la posmenopausia, profilaxis poscoital o continua con nitrofurantoína 50–100 mg.'),N('Estudiar','(ecografía) si hay hematuria persistente, litiasis o es un varón.')])]},
err:['Tratar la bacteriuria asintomática.','Ciprofloxacina de primera línea.','Nitrofurantoína para la pielonefritis.','No pedir urocultivo en el varón o la embarazada.']});

T.push({id:'colico',t:'Cólico renal',s:'Cólico renal',esp:UR,upd:'diciembre de 2026',src:['eau-lit'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Dolor lumbar','intenso, cólico, irradiado a flanco, ingle o genitales; inquietud (no encuentra posición), náuseas, vómitos, hematuria.'),H('Estudios'),L('Orina:','hematuria (ausente en 10–15 %); leucocituria y nitritos sugieren infección.'),L('Laboratorio:','creatinina, hemograma, PCR si hay fiebre; prueba de embarazo.'),L('Imagen:','TC sin contraste de baja dosis (elección en adultos); ecografía en embarazo, jóvenes o como primer paso.'),H('Signos de alarma'),L('','Fiebre con obstrucción (pionefrosis: urgencia), riñón único o trasplantado, anuria, insuficiencia renal, dolor refractario.'),H('Diagnóstico diferencial'),L('','Aneurisma de aorta abdominal (> 60 años con "cólico renal" izquierdo: ecografía), pielonefritis, apendicitis, diverticulitis, embarazo ectópico, torsión de ovario o testículo, isquemia mesentérica, herpes zóster.')]),
B('cls','Clasificación',[tb(['Situación','Conducta'],[['Cálculo ≤ 5 mm','Expulsión espontánea probable (≈ 70–90 %)'],['Cálculo distal 5–10 mm','Tratamiento médico expulsivo con tamsulosina'],['> 10 mm o sin progreso en 4–6 semanas','Urología: litotricia o ureteroscopía'],['Obstrucción con infección','Drenaje urgente (catéter doble J o nefrostomía) + antibiótico']])]),
B('ori','Orientaciones al prescriptor',[L('AINE primero:','más eficaces que los opioides y reducen el nuevo cólico (EAU).'),L('No forzar líquidos IV','para "empujar" el cálculo.'),L('Infección + obstrucción','es una urgencia urológica.')]),
B('far','Tratamiento',[
O('Diclofenac','diclofenac','75 mg IM o IV','Evitar si ClCr < 30, embarazo o sangrado.',0,'1 amp de 75 mg IM profunda (o en 100 mL SF IV en 30 min)'),
O('Ketorolac','ketorolac','30 mg IV','Alternativa IV.',0,'½ amp de 60 mg IV lento'),
O('Paracetamol','paracetamol','1 g IV','Si no se pueden usar AINE.',0,'1 fco de 1 g IV en 15 min'),
O('Morfina','morfina','2–4 mg IV c/10–15 min','Si no cede con lo anterior.',true,'1 amp de 10 mg + 9 mL SF: 2–4 mL IV'),
O('Ondansetrón','ondansetron','4–8 mg IV','Náuseas y vómitos.',0,'½–1 amp de 8 mg/4 mL IV'),
N('Al alta, cálculo distal 5–10 mm:',''),
O('Tamsulosina','tamsulosina','0,4 mg VO/día hasta 4 semanas','',0,'1 comp de 0,4 mg VO a la noche')]),
B('av','Pedir a enfermería que avise si',[L('Fiebre,','dolor que no cede, anuria o PAS < 90.')],1)],
consultorio:[B('amb','Alta y prevención',[N('Ibuprofeno 400 mg c/8 h o diclofenac 50 mg c/8 h','a demanda; colar la orina para recuperar el cálculo.'),N('Volver si:','fiebre, vómitos, dolor que no cede.'),N('Prevención:','≥ 2,5 L de diuresis/día, menos sal y proteína animal, calcio normal en la dieta.'),N('Estudio metabólico','si es recurrente, joven o con antecedentes familiares.')])]},
err:['Opioide antes que AINE.','Hidratación IV forzada.','No pensar en aneurisma de aorta en > 60 años.','Dar el alta con fiebre y obstrucción.']});

T.push({id:'uretritis',t:'Uretritis y cervicitis',s:'Uretritis',esp:UR,upd:'diciembre de 2026',src:['cdc-its'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Uretritis:','secreción uretral (purulenta en gonococo, mucoide en clamidia), disuria, prurito; puede ser asintomática.'),L('Cervicitis:','flujo mucopurulento, sangrado poscoital o intermenstrual, cuello friable.'),H('Estudios'),L('Gram de la secreción:','diplococos gramnegativos intracelulares = gonococo.'),L('PCR (amplificación de ácidos nucleicos)','para gonococo y clamidia en orina de primer chorro o hisopado.'),L('Ofrecer serologías:','VIH, sífilis, hepatitis B y C.'),H('Diagnóstico diferencial'),L('','Cistitis, prostatitis, epididimitis, tricomoniasis, Mycoplasma genitalium, uretritis traumática o química.')]),
B('cls','Clasificación',[tb(['Agente','Rasgos'],[['Gonocócica','Secreción purulenta abundante, inicio 2–7 días'],['No gonocócica','Clamidia (la más frecuente), Mycoplasma genitalium, Trichomonas; secreción escasa o mucoide']])]),
B('ori','Orientaciones al prescriptor',[L('Tratar empíricamente','sin esperar resultados.'),L('Parejas sexuales de los últimos 60 días:','evaluar y tratar.'),L('Abstinencia','7 días después del tratamiento y hasta que la pareja esté tratada.'),L('Prueba de curación','solo en gonococo faríngeo o persistencia; retestear a los 3 meses.')]),
B('far','Tratamiento',[
O('Ceftriaxona','ceftriaxona','500 mg IM dosis única','1 g si pesa ≥ 150 kg.',0,'½ fco de 1 g reconstituido con lidocaína 1 %, IM en glúteo'),
O('Doxiciclina','doxiciclina','100 mg VO c/12 h × 7 días','Si no se descartó clamidia. Embarazo: azitromicina 1 g VO dosis única.',0,'1 comp de 100 mg VO c/12 h × 7 días')])]},
err:['Tratar solo el gonococo sin cubrir clamidia.','No tratar a la pareja.','Olvidar las serologías de VIH y sífilis.']});

T.push({id:'epididimitis',t:'Orquiepididimitis',s:'Orquiepididimitis',esp:UR,upd:'diciembre de 2026',src:['cdc-its'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Dolor testicular unilateral','de instalación gradual (días), edema del epidídimo, fiebre, síntomas urinarios o uretrales.'),L('Prehn:','alivio al elevar el testículo (no es confiable para descartar torsión).'),L('Reflejo cremastérico','presente (en la torsión suele faltar).'),H('Estudios'),L('Eco-doppler testicular urgente','si hay cualquier duda de torsión: flujo aumentado en la epididimitis, ausente en la torsión.'),L('Orina, urocultivo y PCR','para gonococo y clamidia.'),H('Diagnóstico diferencial'),L('Torsión testicular:','dolor brusco, testículo alto y horizontal, sin reflejo cremastérico, adolescente: cirugía en < 6 h.'),L('','Torsión de hidátide, hernia inguinal incarcerada, tumor testicular, orquitis urliana, gangrena de Fournier.')]),
B('cls','Clasificación',[tb(['Grupo','Agente probable','Tratamiento'],[['< 35 años o riesgo de ITS','Gonococo, clamidia','Ceftriaxona + doxiciclina'],['Sexo anal insertivo','ITS + enterobacterias','Ceftriaxona + levofloxacina'],['> 35 años sin riesgo de ITS, uropatía o instrumentación','Enterobacterias','Levofloxacina']])]),
B('ori','Orientaciones al prescriptor',[L('Descartar torsión primero.',''),L('Medidas:','reposo, suspensorio, hielo, AINE.'),L('Internar si:','absceso, sepsis o no mejora en 72 h.')]),
B('far','Tratamiento',[
H('Elegir según el grupo:'),
O('Ceftriaxona + doxiciclina','ceftriaxona','Ceftriaxona 500 mg IM dosis única + doxiciclina 100 mg c/12 h × 10 días','',0,'½ fco de 1 g IM + 1 comp de doxiciclina 100 mg c/12 h'),
O('Levofloxacina','levofloxacina','500 mg VO c/24 h × 10 días','Enterobacterias (solo o sumada a ceftriaxona en sexo anal insertivo).',0,'1 comp de 500 mg VO/día × 10 días'),
O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h','',0,'1 comp de 400 mg VO c/8 h con comida')]),
B('av','Pedir a enfermería que avise si',[L('Fiebre alta,','dolor que aumenta, fluctuación o necrosis escrotal.')],1)]},
err:['No hacer eco-doppler ante la duda de torsión.','No cubrir ITS en < 35 años.','No tratar a la pareja.']});

T.push({id:'epi',t:'Enfermedad inflamatoria pélvica',s:'EPI',esp:GI,upd:'diciembre de 2026',src:['cdc-its'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Criterios mínimos (CDC)'),L('','Mujer sexualmente activa con dolor pelviano o abdominal bajo, sin otra causa, y al menos uno de: dolor a la movilización cervical, dolor uterino o dolor anexial.'),H('Apoyan el diagnóstico'),L('','Fiebre > 38,3 °C, flujo mucopurulento, leucocitos en el flujo, PCR o VSG elevadas, gonococo o clamidia positivos.'),H('Estudios'),L('Prueba de embarazo','(siempre), PCR para gonococo y clamidia, hemograma, PCR, orina, serologías (VIH, sífilis).'),L('Ecografía transvaginal:','absceso tuboovárico, colecciones.'),H('Diagnóstico diferencial'),L('','Embarazo ectópico, apendicitis, torsión o rotura de quiste ovárico, endometriosis, infección urinaria, diverticulitis.')]),
B('cls','Clasificación',[tb(['Situación','Manejo'],[['Leve o moderada','Ambulatorio'],['Internar si','Embarazo, absceso tuboovárico, no se puede descartar cirugía (apendicitis), fiebre alta o vómitos, no tolera VO, falla a las 72 h']])]),
B('ori','Orientaciones al prescriptor',[L('Umbral bajo para tratar:','el retraso aumenta infertilidad y dolor crónico.'),L('El DIU no hace falta retirarlo','si mejora en 48–72 h.'),L('Tratar a las parejas','de los últimos 60 días.')]),
B('far','Tratamiento',[
N('Ambulatorio, 14 días.',''),
O('Ceftriaxona','ceftriaxona','500 mg IM dosis única','1 g si ≥ 150 kg.',0,'½ fco de 1 g IM'),
O('Doxiciclina','doxiciclina','100 mg VO c/12 h × 14 días','',0,'1 comp de 100 mg c/12 h'),
O('Metronidazol','metronidazol','500 mg VO c/12 h × 14 días','',0,'1 comp de 500 mg c/12 h'),
N('Internada:','ceftriaxona 1 g IV c/24 h + doxiciclina 100 mg c/12 h + metronidazol 500 mg c/12 h; pasar a VO 24–48 h después de mejorar.')]),
B('av','Pedir a enfermería que avise si',[L('Fiebre,','dolor que aumenta, vómitos, PAS < 90.')],1)],
consultorio:[B('amb','Control',[N('Revisar a las 72 h:','debe haber mejoría clínica.'),N('Retestear gonococo y clamidia','a los 3 meses.')])]},
err:['No pedir prueba de embarazo.','Retirar el DIU de rutina.','Tratar menos de 14 días.','No tratar a la pareja.']});

T.push({id:'vaginitis',t:'Vulvovaginitis',s:'Vulvovaginitis',esp:GI,upd:'diciembre de 2026',src:['cdc-its'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica y examen del flujo'),L('Vaginosis bacteriana:','flujo gris, homogéneo, olor a pescado; sin inflamación.'),L('Candidiasis:','prurito, ardor, flujo blanco grumoso, eritema y edema vulvar.'),L('Tricomoniasis:','flujo amarillo verdoso espumoso, prurito, cuello en frambuesa.'),H('Estudios'),L('pH vaginal:','> 4,5 en vaginosis y tricomoniasis; normal (≤ 4,5) en candidiasis.'),L('Prueba de aminas (KOH):','olor a pescado en vaginosis.'),L('Microscopía:','células guía (vaginosis), hifas (candida), tricomonas móviles; o PCR.'),L('Criterios de Amsel','(vaginosis, 3 de 4): flujo homogéneo, pH > 4,5, aminas positivas, células guía > 20 %.'),H('Diagnóstico diferencial'),L('','Cervicitis por ITS, vaginitis atrófica, dermatitis de contacto, liquen escleroso, cuerpo extraño.')]),
B('cls','Clasificación',[tb(['Causa','pH','Tratamiento'],[['Vaginosis bacteriana','> 4,5','Metronidazol'],['Candidiasis','≤ 4,5','Fluconazol o azol tópico'],['Tricomoniasis','> 4,5','Metronidazol (tratar a la pareja)']])]),
B('ori','Orientaciones al prescriptor',[L('Vaginosis y candidiasis','no son ITS: no tratar a la pareja.'),L('Tricomoniasis:','sí es ITS; tratar a la pareja y ofrecer serologías.'),L('Embarazo:','candidiasis solo tópica; metronidazol oral es seguro.')]),
B('far','Tratamiento',[
O('Metronidazol','metronidazol','500 mg VO c/12 h × 7 días','Vaginosis y tricomoniasis (en el varón con tricomonas: 2 g dosis única). Evitar alcohol hasta 24 h después.',0,'1 comp de 500 mg c/12 h × 7 días'),
O('Fluconazol','fluconazol','150 mg VO dosis única','Candidiasis; recurrente o grave: 150 mg c/72 h × 3 dosis.',0,'1½ comp de 100 mg VO, dosis única'),
O('Miconazol crema 2 %','miconazol','1 aplicador intravaginal a la noche × 7 días','Candidiasis en el embarazo.',0,'1 aplicador de crema al 2 % a la noche × 7 días')])]},
err:['Tratar a la pareja en la vaginosis o la candidiasis.','Fluconazol oral en el embarazo.','No hacer pH ni examen del flujo.']});

T.push({id:'sua',t:'Sangrado uterino anormal agudo',s:'Sangrado uterino',esp:GI,upd:'diciembre de 2026',src:['acog-sua','figo-sua'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Cantidad y duración:','toallas por hora, coágulos, días; signos de anemia o inestabilidad.'),L('Antecedentes:','anticoagulantes, coagulopatía (sangrado desde la menarca, gingival, epistaxis), anticonceptivos, edad.'),H('Estudios'),L('Prueba de embarazo siempre.',''),L('Hemograma, grupo y factor, TP, TTPa, fibrinógeno;','TSH; estudio de von Willebrand si sangra desde la menarca.'),L('Ecografía transvaginal:','miomas, pólipos, endometrio.'),L('Biopsia de endometrio:','≥ 45 años, o menor con factores de riesgo (obesidad, anovulación crónica, tamoxifeno, falta de respuesta). Todo sangrado posmenopáusico se estudia.'),H('Diagnóstico diferencial'),L('','Complicaciones del embarazo (aborto, ectópico, mola), sangrado cervical o vaginal (lesiones, trauma), sangrado urinario o rectal.')]),
B('cls','Clasificación',[tb(['PALM (estructural)','COEIN (no estructural)'],[['Pólipo','Coagulopatía'],['Adenomiosis','Ovulatoria (disfunción)'],['Leiomioma','Endometrial'],['Malignidad e hiperplasia','Iatrogénica · No clasificada']],'FIGO 2018.')]),
B('ori','Orientaciones al prescriptor',[L('Inestable:','2 vías, reposición, transfusión, ginecología urgente (legrado o taponamiento).'),L('Estable:','tratamiento hormonal y antifibrinolítico.'),L('Contraindicaciones de estrógenos:','TEV, migraña con aura, cáncer de mama, hepatopatía, > 35 años fumadora.')]),
B('far','Tratamiento',[
H('Elegir según contraindicaciones:'),
O('Anticonceptivo combinado','aco','1 comp c/8 h × 7 días, luego 1/día × 3 semanas','Etinilestradiol 30 mcg + levonorgestrel 150 mcg.',0,'1 comp de 30/150 mcg VO c/8 h × 7 días'),
O('Ácido tranexámico','tranexamico','1,3 g VO c/8 h × 5 días o 10 mg/kg IV','Sin estrógenos; contraindicado con TEV activa. No está en IPS.'),
O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h','Reduce el sangrado un 30–40 % (no en coagulopatía).',0,'1 comp de 400 mg c/8 h con comida'),
N('Anemia ferropénica:','hierro oral o IV.')]),
B('av','Pedir a enfermería que avise si',[L('Empapa > 1 toalla por hora,','FC > 110, PAS < 90, mareo o síncope.')],1)],
consultorio:[B('amb','Seguimiento',[N('Ecografía y laboratorio','si no se hicieron en la guardia.'),N('Tratamiento de mantenimiento:','anticonceptivo combinado, DIU de levonorgestrel o progestágeno según la causa.'),N('Biopsia de endometrio','con los criterios de edad o riesgo.')])]},
err:['No pedir prueba de embarazo.','Estrógenos con antecedente de TEV.','No biopsiar el sangrado posmenopáusico.']});

T.push({id:'ae',t:'Anticoncepción de emergencia',s:'Anticoncepción de emergencia',esp:GI,upd:'diciembre de 2026',src:['oms-ae','cdc-its'],nuevo:1,
sc:{consultorio:[
B('dx','Evaluación',[H('Interrogatorio'),L('Horas desde la relación','sin protección o con falla del método (rotura de preservativo, olvido de pastillas).'),L('Fecha de la última menstruación','y otras relaciones sin protección en el ciclo.'),L('Fármacos inductores','(carbamazepina, rifampicina, efavirenz, fenitoína) y peso.'),L('Violencia sexual:','activar el protocolo, profilaxis de ITS y de VIH, apoyo.'),H('Estudios'),L('Prueba de embarazo','solo si hay atraso o sospecha de embarazo previo; no es necesaria para indicar.')]),
B('cls','Clasificación',[tb(['Método','Hasta','Eficacia'],[['DIU de cobre','5 días','La más alta (> 99 %); queda como anticoncepción'],['Levonorgestrel 1,5 mg','72 h (hasta 120 h)','Disminuye con el tiempo y con peso > 70 kg'],['Ulipristal 30 mg','120 h','Mayor que el levonorgestrel'],['Yuzpe (anticonceptivo combinado)','72 h','Menor; más náuseas']])]),
B('ori','Orientaciones al prescriptor',[L('Lo antes posible:','la eficacia cae con las horas.'),L('No es abortivo','y no daña un embarazo ya implantado (OMS).'),L('Sin contraindicaciones médicas','para el levonorgestrel.'),L('Iniciar un método regular','enseguida (con levonorgestrel) y usar preservativo 7 días.')]),
B('far','Tratamiento',[
H('Elegir una de las opciones:'),
O('Levonorgestrel','levonorgestrel','1,5 mg VO dosis única','Con inductores enzimáticos: 3 mg. No figura en el vademécum IPS.',0,'1 comp de 1,5 mg VO lo antes posible'),
O('Método de Yuzpe','aco','4 comp ahora + 4 comp a las 12 h','Con anticonceptivo combinado de 30 mcg de etinilestradiol + 150 mcg de levonorgestrel (disponible en IPS).',0,'4 comp de 30/150 mcg VO + 4 comp a las 12 h; ondansetrón previo si tiene náuseas'),
N('Si vomita en < 3 h:','repetir la dosis.')])]},
err:['Exigir prueba de embarazo para indicarla.','Decir que es abortiva.','No ofrecer el DIU de cobre.','No ajustar la dosis con inductores enzimáticos.']});
})();
