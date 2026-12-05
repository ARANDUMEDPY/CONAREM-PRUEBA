/* Dosis · temas piloto 6–10 */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;

T.push({id:'nac',t:'Neumonía adquirida en la comunidad',s:'Neumonía',esp:'Infectología',upd:'diciembre de 2026',src:['ats-nac','ats-nac19','idsa-pos'],calc:['curb'],
sc:{guardia:[
B('dx','Diagnóstico y gravedad',[L('Clínica','más infiltrado nuevo en la radiografía; la ecografía pulmonar sirve si la hace alguien entrenado.'),L('CURB-65:','confusión, urea > 42 mg/dL, FR ≥ 30, PAS < 90 o PAD ≤ 60, ≥ 65 años. 0–1: ambulatorio; 2: internar; ≥ 3: grave.'),L('Neumonía grave:','shock con vasopresores o ventilación mecánica, o 3 criterios menores (FR ≥ 30, PaO₂/FiO₂ ≤ 250, infiltrado multilobar, confusión, urea alta, leucocitos < 4.000, plaquetas < 100.000, hipotermia, hipotensión).')]),
B('ori','Orientaciones al prescriptor',[L('Duración:','si llega a la estabilidad clínica, 3–5 días en la neumonía no grave; ≥ 5 en la grave.'),L('Virus respiratorio positivo:','la guía ATS 2025 sugiere que una persona sana ambulatoria sin consolidación puede no recibir antibiótico. IDSA no la avaló: decidir según la evolución.'),L('Cubrir SARM o Pseudomonas','solo con factores de riesgo o aislamiento previo.')]),
B('far','Internado',[
N('No grave.',''),H('Elegir una de las opciones:'),
O('Ceftriaxona + azitromicina','ceftriaxona','Ceftriaxona 1–2 g IV c/24 h + azitromicina 500 mg c/24 h','Azitromicina 3 días.',0,'Ceftriaxona: 1–2 frascos de 1 g en 100 mL de SF en 30 min. Azitromicina: 1 comprimido de 500 mg (en IPS no hay IV).'),
O('Levofloxacina','levofloxacina','750 mg IV o VO c/24 h','Si hay alergia a betalactámicos.',0,'En IPS viene de 500 mg: 1 y medio comprimidos, o 1 frasco IV + medio.'),
N('Grave.',''),
O('Ceftriaxona + azitromicina','ceftriaxona','Ceftriaxona 2 g IV c/24 h + azitromicina 500 mg c/24 h','',0,'2 frascos de 1 g de ceftriaxona.'),
O('Hidrocortisona','hidrocortisona','50 mg IV c/6 h (200 mg/día), 4–7 días y luego descenso','Solo en neumonía grave, sin influenza confirmada.',0,'Medio frasco de 100 mg c/6 h.'),
N('Influenza confirmada o probable:',''),
O('Oseltamivir','oseltamivir',c=>c.renal?'30 mg VO c/24 h, 5 días':'75 mg VO c/12 h, 5 días','Ajustar si ClCr < 60.',0,c=>c.renal?'Abrir la cápsula de 75 mg no es exacto: pedir 30 mg a farmacia.':'1 cápsula de 75 mg.')]),
B('av','Pedir a enfermería que avise si',[L('FR ≥ 30,','SatO₂ < 92 %, PAS < 90, confusión o lactato elevado.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','General según tolerancia; blanda si hay disnea.'],
['Control de signos vitales','PA, FC, FR, temperatura y SatO₂ c/6 h.'],
['Hidratación','SF 1.500 mL/día si no tolera la vía oral; suspender cuando coma.'],
['Medicación',['Ceftriaxona 1 g IV c/24 h + azitromicina 500 mg VO c/24 h por 3 días.','Paracetamol 1 g VO c/8 h si fiebre o dolor.','Enoxaparina 40 mg SC c/24 h.','Pasar a vía oral (amoxicilina-sulbactam 875/125 c/12 h) al estar estable 24 h.']],
['Estudios','Hemograma, PCR, urea, creatinina, glucemia; hemocultivos y esputo si es grave; antígeno urinario y PCR viral según disponibilidad.'],
['Cuidados de enfermería','Oxígeno para SatO₂ de 92–96 %, semisentado, kinesioterapia respiratoria, deambulación precoz.'],
['Avisar a guardia si','Temperatura > 38 °C después de 72 h, SatO₂ < 92 %, FR > 30, PAS < 90, confusión.']])])],
consultorio:[B('amb','Receta ambulatoria, 5 días',[
N('Sin comorbilidades.',''),H('Elegir una de las opciones:'),
O('Amoxicilina','amoxicilina','1 g VO c/8 h','',0,'2 comprimidos de 500 mg c/8 h.'),
O('Doxiciclina','doxiciclina','100 mg VO c/12 h','',0,'1 comprimido de 100 mg.'),
N('Con comorbilidades','(EPOC, diabetes, insuficiencia cardíaca, renal o hepática, alcoholismo).'),H('Elegir una de las opciones:'),
O('Amoxicilina + inhibidor + azitromicina','amoxsulb','875/125 mg VO c/12 h + azitromicina 500 mg c/24 h, 3 días','',0,'1 comprimido de amoxicilina-sulbactam 875/125 + 1 de azitromicina 500.'),
O('Levofloxacina','levofloxacina','750 mg VO c/24 h','En monoterapia.',0,'1 y medio comprimidos de 500 mg.'),
N('Control en 48–72 h;','volver antes si empeora la disnea o la fiebre.')])]},
err:['Antibiótico 10–14 días por costumbre: 3–5 días si mejora.','Hidrocortisona en toda neumonía: solo en la grave.','Dar el alta sin control de 48–72 h.','Cubrir Pseudomonas sin factores de riesgo.']});

T.push({id:'cad',t:'Cetoacidosis diabética',s:'Cetoacidosis',esp:'Endocrinología',upd:'diciembre de 2026',src:['ada-hc'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Los tres criterios:','glucemia ≥ 200 mg/dL (o diabetes conocida), cetonemia ≥ 3 mmol/L (o cetonuria 2+), y pH < 7,3 o bicarbonato < 18.'),L('Gravedad:','leve pH 7,25–7,30; moderada 7,00–7,24; grave < 7,00.'),L('Estado hiperosmolar:','glucemia ≥ 600, osmolalidad > 300, sin cetoacidosis importante.')]),
B('ori','Orientaciones al prescriptor',[L('Potasio antes que insulina:','si K < 3,5, no iniciar insulina hasta reponerlo.'),L('Resolución:','pH ≥ 7,3, bicarbonato ≥ 18 y cetonemia < 0,6 mmol/L.'),L('Pasar a insulina subcutánea:','dar la basal 1–2 h antes de suspender la infusión.')]),
B('far','Tratamiento',[
N('Hidratación.',''),
O('Cristaloide','cristaloide','15–20 mL/kg en la 1.ª hora','15–20 mL/kg; luego 250–500 mL/h según volemia. Cuando la glucemia baje de 250, agregar dextrosa 5–10 %.',0,'Ringer lactato o SF, frascos de 500 o 1.000 mL.'),
N('Potasio, según el valor.',''),
O('Cloruro de potasio','kcl','K < 3,5: 10–20 mEq/h sin insulina','K 3,5–5,0: 20–30 mEq por litro de suero, meta K 4–5. K > 5,0: no reponer; controlar c/2 h.',true,'Por vía periférica, máx 40 mEq/L. Nunca en bolo. Confirmar la concentración de la ampolla de tu servicio.'),
N('Insulina.',''),
O('Insulina regular IV','insulina',c=>'0,1 UI/kg/h = '+fmt(c.w*0.1,1)+' UI/h','Bajar a 0,05 UI/kg/h cuando la glucemia sea < 250. En la leve, se puede usar análogo rápido SC.',true,c=>'100 UI en 100 mL de SF (1 UI/mL): '+fmt(c.w*0.1,1)+' mL/h. Purgar la tubuladura con 20 mL.'),
N('Bicarbonato,','solo si pH < 7,0.'),
O('Bicarbonato de sodio','bicarbonato','100 mEq IV en 2 h','Con 20 mEq de KCl. Repetir según pH c/2 h.',0,'Si la ampolla es al 8,4 % (1 mEq/mL): 100 mL en 400 mL de agua destilada.')]),
B('mon','Monitoreo',[L('Glucemia capilar','cada hora.'),L('Electrolitos, pH venoso y cetonemia','c/2–4 h.')]),
B('av','Pedir a enfermería que avise si',[L('K < 3,5,','glucemia < 100, deterioro de la conciencia o cefalea intensa durante el tratamiento.')],1)],
sala:[B('pl','Planilla de las primeras 24 h',[P([
['Dieta','Ayuno mientras dure la infusión de insulina; reiniciar la vía oral al resolver la cetoacidosis.'],
['Control de signos vitales','PA, FC, FR y conciencia cada hora las primeras 4 h, luego c/2 h. Diuresis horaria.'],
['Hidratación',c=>['Primera hora: '+fmt(c.w*15)+'–'+fmt(c.w*20)+' mL de Ringer lactato o SF.','Luego 250–500 mL/h según volemia y sodio corregido.','Glucemia < 250: D5 % a 150–250 mL/h junto con la solución salina.']],
['Medicación',c=>['Insulina regular en infusión '+fmt(c.w*0.1,1)+' UI/h (0,1 UI/kg/h); bajar a la mitad con glucemia < 250.','KCl 20–30 mEq por litro si K entre 3,5 y 5.','Al resolver: insulina basal SC 0,2–0,3 UI/kg 1–2 h antes de cortar la infusión.','Enoxaparina 40 mg SC c/24 h.']],
['Estudios','Glucemia capilar cada hora; electrolitos, gasometría venosa y cetonemia c/2–4 h; creatinina, fósforo, hemograma; buscar desencadenante (orina, radiografía, ECG).'],
['Cuidados de enfermería','Dos vías periféricas, balance estricto, sonda vesical si no hay diuresis o hay deterioro de la conciencia.'],
['Avisar a guardia si','Glucemia < 100 o que baja más de 100 mg/dL por hora, K < 3,5 o > 5,5, cefalea o deterioro de la conciencia.']])])],
consultorio:[B('amb','Al alta',[N('Insulina basal-bolo','en la diabetes tipo 1; revisar las dosis y la técnica.'),N('Reglas para días de enfermedad:','no suspender la basal, medir glucemia y cetonas c/4 h.'),N('Suspender iSGLT2','si fue el desencadenante; educación diabetológica.')])]},
err:['Iniciar insulina con K < 3,5.','Cortar la infusión sin haber dado la basal subcutánea.','Bicarbonato con pH > 7,0.','No agregar dextrosa cuando la glucemia baja de 250 y suspender la insulina antes de corregir la acidosis.']});

T.push({id:'hiperk',t:'Hiperpotasemia',s:'Hiperpotasemia',esp:'Nefrología',upd:'diciembre de 2026',src:['ukka','erc'],
sc:{guardia:[
B('dx','Gravedad',[L('Leve','5,5–5,9; moderada 6,0–6,4; grave 6,≥ 5 mEq/L.'),L('ECG ya:','ondas T picudas, QRS ancho, bradicardia o ritmo sinusoidal son una emergencia.'),L('Descartar pseudohiperpotasemia:','hemólisis, leucocitosis o trombocitosis extremas.')]),
B('far','Tratamiento',[
N('Proteger el corazón,','si hay cambios en el ECG.'),H('Elegir una de las opciones:'),
O('Gluconato de calcio 10 %','gluconato','30 mL IV en 10 min','Repetir si persisten los cambios del ECG.',0,'3 ampollas de 10 mL, sin diluir o en 100 mL de SF.'),
O('Cloruro de calcio 10 %','clcalcio','10 mL IV en 5 min','Preferido en paro o preparo; por vía central si es posible.',0,'1 ampolla de 10 mL.'),
N('Meter el potasio en la célula.',''),
O('Insulina regular + glucosa','insulina','10 UI + 25 g de glucosa IV en 15 min','Si la glucemia previa es < 126 mg/dL, seguir con D10 % a 50 mL/h por 5 h.',true,'10 UI = 0,1 mL de insulina de 100 UI/mL, con jeringa de insulina. Glucosa: 50 mL de D50 % o 250 mL de D10 %.'),
O('Salbutamol','salbutamol','10–20 mg nebulizado','Adyuvante; no usar solo.',0,'2–4 mL de la solución de 5 mg/mL.'),
N('Sacar el potasio del cuerpo.',''),
O('Ciclosilicato de sodio y zirconio','zirconio','10 g VO c/8 h, hasta 72 h','No está en IPS.'),
O('Poliestireno sulfonato cálcico','poliestireno','15 g VO c/6–8 h','Lento; ya no se recomienda de rutina en la fase aguda. Evitar si hay íleo.',0,'3 sobres de 5 g en agua.'),
O('Furosemida','furosemida','40–80 mg IV','Solo si hay sobrecarga de volumen y conserva diuresis.',0,'2–4 ampollas de 20 mg.'),
N('Hemodiálisis','si es refractaria o hay insuficiencia renal grave.'),
N('Bicarbonato:','no de rutina; considerar solo en paro por hiperpotasemia.')]),
B('mon','Monitoreo',[L('Potasio','a la 1, 2, 4, 6 y 24 h.'),L('Glucemia','a los 0, 30, 60, 90, 120 min y luego cada hora hasta las 6 h.'),L('Suspender','los fármacos que suben el potasio y buscar la causa.')]),
B('av','Pedir a enfermería que avise si',[L('Cambios en el ECG,','K ≥ 6,5, glucemia < 70 o debilidad muscular.')],1)],
sala:[B('pl','Planilla de internación',[P([
['Dieta','Hiposódica y pobre en potasio (evitar banana, naranja, tomate, papa, jugos).'],
['Control de signos vitales','Monitor ECG continuo mientras K sea ≥ 6; PA y FC c/2 h.'],
['Hidratación','Según la causa: SF si hay hipovolemia; sin sueros con potasio.'],
['Medicación',['Suspender IECA, ARA II, espironolactona, AINE, TMP-SMX, betabloqueantes no selectivos y suplementos de K.','Quelante si no hay diálisis disponible.','Furosemida si hay sobrecarga y diuresis.']],
['Estudios','K a la 1, 2, 4, 6 y 24 h; glucemia capilar según el esquema; creatinina, gasometría, CK, orina.'],
['Cuidados de enfermería','Monitor, balance hídrico, glucemia capilar tras la insulina.'],
['Avisar a guardia si','K ≥ 6,5, cambios en el ECG, glucemia < 70, diuresis < 0,5 mL/kg/h.']])])],
consultorio:[B('amb','Hiperpotasemia crónica leve',[N('Revisar fármacos y dieta','antes de suspender el IECA o ARA II: muchas veces se puede seguir con un quelante.'),N('Control de K','a la semana de cada cambio.')])]},
err:['Gluconato de calcio 10 mL: la dosis es 30 mL.','Insulina sin glucosa, o sin controlar la glucemia hasta 6 h.','Bicarbonato de rutina.','Repetir el K sin ECG: el ECG decide la urgencia.']});

T.push({id:'sepsis',t:'Sepsis y shock séptico',s:'Sepsis',esp:'Infectología',upd:'diciembre de 2026',src:['ssc26'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Tamizaje:','usar NEWS2, MEWS o SIRS; no qSOFA solo.'),L('Sepsis:','infección con disfunción de órgano (aumento ≥ 2 puntos de SOFA).'),L('Shock séptico:','vasopresor para PAM ≥ 65 y lactato > 2 mmol/L pese a la reanimación.')]),
B('ori','Orientaciones al prescriptor',[L('Shock o sepsis probable:','antibiótico de inmediato, idealmente en la primera hora.'),L('Sepsis posible sin shock:','evaluación rápida y antibiótico dentro de las 3 h si persiste la sospecha.'),L('Hemocultivos','antes del antibiótico, si no lo retrasan.'),L('Meta de PAM:','65 mmHg; 60–65 en personas ≥ 65 años.'),L('Guiar la reanimación','con el llenado capilar, además del lactato.')]),
B('far','Tratamiento',[
N('Líquidos, si hay hipoperfusión.',''),
O('Ringer lactato','cristaloide','≥ 30 mL/kg en 3 h','Preferir cristaloide balanceado sobre SF. Peso ideal si IMC > 30.',0,c=>Math.ceil(c.w*30/500)+' frascos de 500 mL.'),
N('Vasopresor, si PAM < 65 tras los líquidos.',''),
O('Noradrenalina','noradrenalina',c=>'0,05–0,1 mcg/kg/min = '+rate(0.05,c.w,32)+'–'+rate(0.1,c.w,32)+' mL/h','Se puede iniciar por vía periférica proximal mientras se coloca la central.',true,'2 ampollas de 4 mg en 250 mL de D5 % o SF (32 mcg/mL).'),
O('Vasopresina','vasopresina','0,03 UI/min','Agregar si se necesitan dosis altas de noradrenalina (0,25–0,5 mcg/kg/min). No está en IPS.',true,'20 UI en 100 mL (0,2 UI/mL): 9 mL/h.'),
N('Corticoide en shock que requiere vasopresor.',''),
O('Hidrocortisona','hidrocortisona','50 mg IV c/6 h','Si noradrenalina ≥ 0,25 mcg/kg/min por al menos 4 h.',0,'Medio frasco de 100 mg c/6 h.'),
N('Antibiótico empírico según foco (comunitario).',''),
O('Pulmonar','ceftriaxona','Ceftriaxona 2 g IV c/24 h + azitromicina 500 mg c/24 h','',0,'2 frascos de 1 g.'),
O('Abdominal','piptazo',c=>c.renal?'Piperacilina + tazobactam 2,25 g IV c/6 h en infusión prolongada':'Piperacilina + tazobactam 4,5 g IV c/6 h en infusión prolongada','O ceftriaxona 2 g + metronidazol 500 mg c/8 h. Control del foco.',0,'Frasco de 4,5 g en 100 mL de SF: primera dosis en 30 min, luego en 4 h.'),
O('Urinario','ceftriaxona','Ceftriaxona 2 g IV c/24 h','',0,'2 frascos de 1 g.'),
O('Riesgo de SARM','vancomicina','Vancomicina 25 mg/kg IV de carga','25 mg/kg; luego según niveles y función renal.',0,c=>fmt(Math.round(c.w*25/250)*250/500,1)+' frascos de 500 mg, cada uno en 100 mL; pasar en al menos '+Math.max(60,Math.round(c.w*25/1000*60))+' min.'),
N('Betalactámicos en infusión prolongada','tras la dosis de carga.'),
N('Desescalar','con cultivos y antibiograma.')]),
B('av','Pedir a enfermería que avise si',[L('PAM < 65,','lactato que sube, diuresis < 0,5 mL/kg/h, confusión o SatO₂ < 92 %.')],1)],
sala:[B('pl','Planilla de las primeras 24 h',[P([
['Dieta','Ayuno si está en shock o con riesgo de intubación; nutrición enteral precoz en 48 h si no puede comer.'],
['Control de signos vitales','PA (PAM), FC, FR, SatO₂, temperatura y llenado capilar cada hora hasta la estabilidad; luego c/4 h.'],
['Hidratación',c=>['Reanimación: '+fmt(c.w*30)+' mL de Ringer lactato en 3 h si hay hipoperfusión.','Luego solo si responde a volumen; evitar el balance positivo.']],
['Medicación',['Antibiótico según foco, primera dosis ya.','Noradrenalina para PAM de 65 (60–65 si tiene ≥ 65 años).','Hidrocortisona 50 mg IV c/6 h si la noradrenalina es alta.','Enoxaparina 40 mg SC c/24 h; omeprazol 40 mg IV si hay riesgo de sangrado digestivo.']],
['Estudios','Hemocultivos (2 pares), cultivos del foco, lactato a las 2–4 h, hemograma, creatinina, bilirrubina, coagulación, gasometría; imagen del foco.'],
['Cuidados de enfermería','Dos vías gruesas o vía central, sonda vesical con diuresis horaria, cabecera a 30°, control de la vía de la noradrenalina.'],
['Avisar a guardia si','PAM < 65, lactato que no baja, diuresis < 0,5 mL/kg/h por 2 h, confusión, SatO₂ < 92 %.']])])]},
err:['Esperar resultados para dar el antibiótico en el shock.','Seguir dando volumen sin evaluar la respuesta.','No desescalar a las 48–72 h con los cultivos.','Pasar la vancomicina rápido (síndrome del hombre rojo).']});

T.push({id:'anafilaxia',t:'Anafilaxia',s:'Anafilaxia',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['aaaai','wao'],
sc:{guardia:[
B('dx','Diagnóstico',[L('Inicio agudo','con piel o mucosas afectadas más compromiso respiratorio, hipotensión o síntomas digestivos graves.'),L('O tras un alérgeno conocido:','hipotensión, broncoespasmo o compromiso laríngeo, aun sin lesiones de piel.')]),
B('ori','Orientaciones al prescriptor',[L('La adrenalina IM es el tratamiento.','No demorarla por dar antihistamínicos o corticoides.'),L('Posición:','acostado con las piernas elevadas; sentado si tiene dificultad respiratoria.'),L('Triptasa:','medirla entre 30 min y 2 h del inicio.')]),
B('far','Tratamiento',[
O('Adrenalina IM','adrenalina',c=>fmt(Math.min(c.w*0.01,0.5),2)+' mg IM','0,01 mg/kg, máximo 0,5 mg, en la cara lateral del muslo. Repetir c/5–15 min si no mejora.',true,c=>fmt(Math.min(c.w*0.01,0.5),2)+' mL de la ampolla de 1 mg/mL, sin diluir, con jeringa de 1 mL.'),
O('Cristaloide','cristaloide','1–2 L IV rápido','Si hay hipotensión.',0,'2–4 frascos de 500 mL a chorro.'),
O('Salbutamol','salbutamol','2,5–5 mg nebulizado','Si el broncoespasmo persiste tras la adrenalina.',0,'0,5–1 mL de la solución de 5 mg/mL.'),
N('Refractaria (no responde a 2 dosis IM):',''),
O('Adrenalina IV en infusión','adrenalina',c=>'0,05–0,1 mcg/kg/min = '+rate(0.05,c.w,16)+'–'+rate(0.1,c.w,16)+' mL/h','Con monitoreo continuo.',true,'4 ampollas de 1 mg en 250 mL (16 mcg/mL).'),
O('Glucagón','glucagon','1–5 mg IV en 5 min','Si toma betabloqueantes; luego 5–15 mcg/min. Por vía IV, no IM. No está en IPS.'),
N('Adyuvantes, no de rutina.',''),
O('Clorfeniramina','clorfeniramina','10 mg IV','Solo para el prurito y la urticaria.',0,'1 ampolla de 10 mg/mL, lento.'),
O('Corticoide','hidrocortisona','Hidrocortisona 200 mg IV','No previene la reacción bifásica; considerar si hay asma.',0,'2 frascos de 100 mg.')]),
B('alta','Observación y alta',[N('Observar al menos 4–6 h','tras la resolución; más o internar si fue grave o necesitó más de una dosis de adrenalina.'),N('Plan escrito','y autoinyector de adrenalina si está disponible.'),N('Derivar a alergia.','')]),
B('av','Pedir a enfermería que avise si',[L('Reaparecen','síntomas, estridor, hipotensión o SatO₂ < 92 %.')],1)],
consultorio:[B('amb','Después de la anafilaxia',[N('Identificar el desencadenante','y dar por escrito qué evitar.'),N('Autoinyector de adrenalina','y enseñar cuándo usarlo; si no hay, explicar la ampolla y jeringa.'),N('Derivar a alergia','para estudio e inmunoterapia si fue por himenópteros.')])]},
err:['Adrenalina subcutánea o IV en bolo: va IM en el muslo.','Dar primero antihistamínico o corticoide y demorar la adrenalina.','Glucagón IM: va IV.','Dar el alta enseguida tras una reacción grave.']});
})();
