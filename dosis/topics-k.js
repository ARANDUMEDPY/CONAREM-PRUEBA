/* Dosis · tanda 8: herramientas de guardia */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const UTI='Terapia intensiva';

T.push({id:'infusiones',t:'Vasoactivos y drogas en infusión',s:'Infusiones',esp:UTI,upd:'diciembre de 2026',src:['ssc26','aha-als','esc-ic'],nuevo:1,
sc:{guardia:[
B('ori','Cómo usar esta tabla',[L('Las velocidades se calculan','con el peso del paciente cargado arriba.'),L('Confirmar la concentración','de la ampolla de tu servicio antes de preparar.'),L('Bomba de infusión siempre,','vía exclusiva, rotular la jeringa o el frasco.')]),
B('far','Vasopresores e inotrópicos',[
O('Noradrenalina','noradrenalina','0,05–1 mcg/kg/min','Primera línea en el shock séptico y distributivo.',true,c=>'8 mg (2 amp) en 250 mL D5 % (32 mcg/mL): 0,05 → '+rate(0.05,c.w,32)+' mL/h · 0,1 → '+rate(0.1,c.w,32)+' · 0,3 → '+rate(0.3,c.w,32)+' mL/h'),
O('Adrenalina','adrenalina','0,05–0,5 mcg/kg/min (o 2–10 mcg/min en bradicardia)','',true,c=>'4 mg (4 amp) en 250 mL (16 mcg/mL): 0,05 → '+rate(0.05,c.w,16)+' mL/h · 0,1 → '+rate(0.1,c.w,16)+' mL/h'),
O('Dopamina','dopamina','5–20 mcg/kg/min','Bradicardia; no de primera línea en el shock.',true,c=>'400 mg (2 amp) en 250 mL (1.600 mcg/mL): 5 → '+rate(5,c.w,1600)+' mL/h · 10 → '+rate(10,c.w,1600)+' mL/h'),
O('Dobutamina','dobutamina','2,5–20 mcg/kg/min','Bajo gasto.',true,c=>'250 mg (1 amp) en 250 mL (1.000 mcg/mL): 2,5 → '+rate(2.5,c.w,1000)+' mL/h · 5 → '+rate(5,c.w,1000)+' mL/h'),
O('Vasopresina','vasopresina','0,03 UI/min fija','Segunda droga en el shock séptico. No está en IPS.',true,'20 UI en 100 mL SF (0,2 UI/mL) → 9 mL/h'),
O('Milrinona','milrinona','0,375–0,75 mcg/kg/min','',true,c=>'10 mg en 50 mL SF (200 mcg/mL): 0,375 → '+rate(0.375,c.w,200)+' mL/h')]),
B('vd','Vasodilatadores y antihipertensivos',[
O('Nitroglicerina','nitroglicerina','5–200 mcg/min','',0,'25 mg (1 amp) en 250 mL SF (100 mcg/mL): 5 mcg/min = 3 mL/h; 50 mcg/min = 30 mL/h'),
O('Nitroprusiato','nitroprusiato','0,3–10 mcg/kg/min','Proteger de la luz. No está en IPS.',true,c=>'50 mg en 250 mL D5 % (200 mcg/mL): 0,3 → '+rate(0.3,c.w,200)+' mL/h · 1 → '+rate(1,c.w,200)+' mL/h'),
O('Labetalol','labetalol','1–2 mg/min','',true,'5 amp de 20 mg en 80 mL SF (1 mg/mL): 60–120 mL/h')]),
B('otr','Otras infusiones',[
O('Amiodarona','amiodarona','1 mg/min × 6 h, luego 0,5 mg/min × 18 h','',true,'6 amp de 150 mg (900 mg) en 500 mL D5 % (1,8 mg/mL): 33 mL/h × 6 h → 17 mL/h'),
O('Insulina regular','insulina','0,05–0,1 UI/kg/h','',true,c=>'100 UI en 100 mL SF (1 UI/mL): 0,1 UI/kg/h = '+fmt(c.w*0.1,1)+' mL/h'),
O('Heparina no fraccionada','heparina','18 UI/kg/h según TTPa','',true,c=>'25.000 UI en 250 mL SF (100 UI/mL): '+fmt(c.w*18/100,1)+' mL/h'),
O('Midazolam','midazolam','0,02–0,1 mg/kg/h','',true,c=>'50 mg en 50 mL SF (1 mg/mL): '+fmt(c.w*0.02,1)+'–'+fmt(c.w*0.1,1)+' mL/h'),
O('Fentanilo','fentanilo','0,5–2 mcg/kg/h','',true,c=>'1.000 mcg en 100 mL SF (10 mcg/mL): '+fmt(c.w*0.5/10,1)+'–'+fmt(c.w*2/10,1)+' mL/h'),
O('Propofol 1 %','propofol','5–50 mcg/kg/min (0,3–3 mg/kg/h)','',true,c=>'Sin diluir (10 mg/mL): '+fmt(c.w*0.3/10,1)+'–'+fmt(c.w*3/10,1)+' mL/h'),
O('Dexmedetomidina','dexmedetomidina','0,2–1,4 mcg/kg/h','',true,c=>'200 mcg en 50 mL SF (4 mcg/mL): '+fmt(c.w*0.2/4,1)+'–'+fmt(c.w*1.4/4,1)+' mL/h')])]},
err:['No confirmar la concentración de la ampolla.','Vasoactivo por la misma vía que otras drogas en bolo.','Diluir amiodarona en SF (precipita: usar D5 %).']});

T.push({id:'sedoanalgesia',t:'Sedoanalgesia en el paciente crítico',s:'Sedoanalgesia',esp:UTI,upd:'diciembre de 2026',src:['padis'],nuevo:1,
sc:{guardia:[
B('dx','Evaluación',[H('Escalas'),L('Dolor:','BPS o CPOT si no puede comunicarse; EVA 0–10 si puede.'),L('Sedación:','RASS (de −5 a +4). Meta habitual: −2 a 0 (despierto o levemente sedado).'),L('Delirium:','CAM-ICU a diario.')]),
B('cls','Clasificación',[tb(['RASS','Descripción'],[['+4','Combativo'],['+3','Muy agitado'],['+2','Agitado'],['+1','Inquieto'],['0','Alerta y tranquilo'],['−1','Somnoliento (> 10 s con la voz)'],['−2','Sedación leve (< 10 s con la voz)'],['−3','Moderada: se mueve a la voz sin contacto visual'],['−4','Profunda: responde solo al estímulo físico'],['−5','No responde']])]),
B('ori','Orientaciones al prescriptor',[L('Analgesia primero','(analgosedación): muchas veces alcanza para la agitación.'),L('Sedación liviana','salvo indicación (hipertensión endocraneana, bloqueo neuromuscular, SDRA grave).'),L('Preferir propofol o dexmedetomidina','sobre benzodiacepinas (PADIS 2018).'),L('Interrupción diaria','o titulación a la meta de RASS.')]),
B('far','Tratamiento',[
N('Analgesia.',''),
O('Fentanilo','fentanilo','Bolo 0,5–1 mcg/kg; infusión 0,5–2 mcg/kg/h','',true,c=>'Bolo '+fmt(c.w*0.5)+'–'+fmt(c.w)+' mcg; infusión 1.000 mcg en 100 mL SF a '+fmt(c.w*0.5/10,1)+'–'+fmt(c.w*2/10,1)+' mL/h'),
O('Morfina','morfina','2–4 mg IV c/1–2 h o 1–5 mg/h','Evitar en insuficiencia renal (metabolitos).',true,'1 amp de 10 mg + 9 mL SF: 2–4 mL IV'),
O('Ketamina','ketamina','0,1–0,3 mg/kg/h (analgesia)','Ahorra opioides.',0,c=>fmt(c.w*0.1,1)+'–'+fmt(c.w*0.3,1)+' mg/h'),
N('Sedación.',''),H('Elegir una de las opciones:'),
O('Propofol 1 %','propofol','0,3–3 mg/kg/h','Hipotensión; controlar triglicéridos si > 48 h.',true,c=>'Sin diluir (10 mg/mL): '+fmt(c.w*0.3/10,1)+'–'+fmt(c.w*3/10,1)+' mL/h'),
O('Dexmedetomidina','dexmedetomidina','0,2–1,4 mcg/kg/h','Sedación cooperativa; útil en el destete y el delirium.',true,c=>'200 mcg en 50 mL SF (4 mcg/mL): '+fmt(c.w*0.2/4,1)+'–'+fmt(c.w*1.4/4,1)+' mL/h'),
O('Midazolam','midazolam','0,02–0,1 mg/kg/h','Si no hay otra opción, estado epiléptico o abstinencia; se acumula.',true,c=>'50 mg en 50 mL SF (1 mg/mL): '+fmt(c.w*0.02,1)+'–'+fmt(c.w*0.1,1)+' mL/h')]),
B('av','Pedir a enfermería que avise si',[L('RASS fuera de la meta,','PAS < 90, FC < 50, dolor (BPS > 5 o CPOT > 2) o delirium positivo.')],1)]},
err:['Sedar sin analgesia.','Sedación profunda por rutina.','Benzodiacepinas como primera opción.','No evaluar delirium.']});

T.push({id:'iot',t:'Intubación de secuencia rápida y ventilación',s:'Intubación',esp:UTI,upd:'diciembre de 2026',src:['das-iot','ers-vni'],nuevo:1,calc:['pbw'],
sc:{guardia:[
B('dx','Indicaciones',[H('Intubar si'),L('','Glasgow ≤ 8 o no protege la vía aérea, falla respiratoria hipoxémica o hipercápnica que no responde, shock refractario, agitación incontrolable que impide tratar, falla de la VNI.'),H('Predictores de vía aérea difícil (LEMON)'),L('','Mirar (trauma, barba, obesidad), Evaluar 3-3-2, Mallampati, Obstrucción, cuello No móvil.'),H('Ventilación no invasiva (VNI)'),L('Indicaciones:','EPOC con acidosis respiratoria (pH 7,25–7,35), edema agudo de pulmón cardiogénico (ERS/ATS, fuertes).'),L('Contraindicaciones:','paro, no protege la vía aérea, vómitos, hemorragia digestiva, trauma facial, shock, neumotórax no drenado.')]),
B('cls','Clasificación',[tb(['Fase','Qué hacer'],[['Preparar','Equipo, aspiración, monitor, 2 vías, plan B (supraglótico) y C (cricotiroidotomía), videolaringoscopio'],['Preoxigenar','3 min con O₂ al 100 % o VNI; cánula nasal a alto flujo durante la intubación'],['Optimizar','Volumen o vasopresor si PAS < 90 antes de inducir'],['Inducir y relajar','Hipnótico + bloqueante neuromuscular'],['Confirmar','Capnografía (onda), auscultación, radiografía'],['Poscuidados','Sedoanalgesia, parámetros del ventilador']])]),
B('ori','Orientaciones al prescriptor',[L('Oxigenación primero:','máx 3 intentos; si falla, supraglótico (DAS).'),L('Inestable:','ketamina o dosis bajas; vasopresor listo.'),L('Ventilación protectora:','volumen corriente 6–8 mL/kg de peso ideal (por la talla, no el peso real).')]),
B('far','Secuencia rápida',[
N('Inducción.',''),H('Elegir según hemodinamia:'),
O('Ketamina','ketamina','1–2 mg/kg IV','De elección si hay hipotensión o broncoespasmo.',true,c=>fmt(c.w)+'–'+fmt(c.w*2)+' mg IV ('+fmt(c.w/50,1)+'–'+fmt(c.w*2/50,1)+' mL de 50 mg/mL)'),
O('Propofol','propofol','1–1,5 mg/kg IV','Solo si está estable (hipotensión).',true,c=>fmt(c.w)+'–'+fmt(c.w*1.5)+' mg IV ('+fmt(c.w/10,1)+'–'+fmt(c.w*1.5/10,1)+' mL al 1 %)'),
O('Etomidato','etomidato','0,3 mg/kg IV','No está en IPS.',true),
O('Fentanilo','fentanilo','1–2 mcg/kg IV','Coadyuvante para atenuar la respuesta simpática.',true,c=>fmt(c.w)+'–'+fmt(c.w*2)+' mcg IV'),
N('Bloqueante neuromuscular.',''),H('Elegir una de las opciones:'),
O('Rocuronio','rocuronio','1,2 mg/kg IV','No figura en el vademécum IPS: confirmar con anestesia.',true),
O('Succinilcolina','succinilcolina','1,5 mg/kg IV','Ver contraindicaciones (hiperpotasemia). No figura en el vademécum IPS.',true),
O('Atracurio','atracurio','0,5 mg/kg IV','Inicio lento (2–3 min); disponible en IPS.',true,c=>fmt(c.w*0.5)+' mg IV ('+fmt(c.w*0.05,1)+' mL de 10 mg/mL)'),
N('Ventilador inicial:','volumen control, Vt 6–8 mL/kg de peso ideal, FR 14–18 (20–24 en acidosis metabólica), PEEP 5, FiO₂ 100 % y bajar para SatO₂ 92–96 %; presión meseta < 30 cmH₂O.'),
N('VNI inicial (BiPAP):','IPAP 10–12 cmH₂O (subir hasta 20), EPAP 4–6; gasometría a la 1–2 h.')]),
B('av','Pedir a enfermería que avise si',[L('SatO₂ < 90 %,','capnografía sin onda, PAS < 90, presión pico > 35 o desconexión.')],1)]},
err:['Más de 3 intentos sin oxigenar.','Volumen corriente por el peso real.','Inducir sin corregir la hipotensión.','No confirmar con capnografía.']});

T.push({id:'transfusion',t:'Transfusión de hemoderivados',s:'Transfusión',esp:'Hematología',upd:'diciembre de 2026',src:['aabb'],nuevo:1,
sc:{guardia:[
B('dx','Umbrales',[H('Glóbulos rojos (AABB 2023)'),L('Hb < 7 g/dL','en adultos internados estables (fuerte, certeza moderada).'),L('Hb < 8 g/dL','con enfermedad cardiovascular previa o cirugía ortopédica; < 7,5 en cirugía cardíaca.'),L('Sangrado activo o inestabilidad:','transfundir según clínica, no por número.'),H('Plaquetas'),L('< 10.000/µL','profilaxis sin sangrado; < 50.000 con sangrado o antes de cirugía; < 100.000 en neurocirugía o hemorragia intracraneal.'),H('Plasma y crioprecipitado'),L('Plasma:','sangrado con INR > 1,5–2 o transfusión masiva; no para corregir INR sin sangrado.'),L('Crioprecipitado:','fibrinógeno < 150 mg/dL con sangrado.')]),
B('cls','Clasificación',[tb(['Reacción','Clínica','Conducta'],[['Febril no hemolítica','Fiebre, escalofríos','Suspender, descartar hemólisis, paracetamol'],['Alérgica leve','Urticaria','Pausar, antihistamínico'],['Anafilaxia','Hipotensión, broncoespasmo','Suspender, adrenalina IM'],['Hemolítica aguda','Fiebre, dolor lumbar, hipotensión, orina oscura','Suspender, hidratar, avisar al banco'],['TACO (sobrecarga)','Disnea, HTA, crepitantes','Suspender, furosemida'],['TRALI','Disnea e hipoxemia < 6 h, sin sobrecarga','Suspender, soporte respiratorio']])]),
B('ori','Orientaciones al prescriptor',[L('Una unidad por vez','y reevaluar (estable).'),L('Verificar identidad','en la cabecera.'),L('Controles:','signos vitales antes, a los 15 min y al terminar.')]),
B('far','Dosis',[
O('Glóbulos rojos','gr','1 unidad en 1–2 h (máx 4 h)','Sube la Hb ≈ 1 g/dL.',true,'1 unidad IV en 2 h; furosemida 20 mg entre unidades si hay IC'),
O('Plaquetas','plaquetas','1 aféresis o 1 U/10 kg','',true,c=>Math.round(c.w/10)+' unidades (o 1 aféresis) IV en 30 min'),
O('Plasma fresco congelado','pfc','10–15 mL/kg','',true,c=>fmt(c.w*10)+'–'+fmt(c.w*15)+' mL IV'),
O('Crioprecipitado','crio','1 U/10 kg','',true,c=>Math.round(c.w/10)+' unidades IV')]),
B('av','Pedir a enfermería que avise si',[L('Fiebre,','escalofríos, disnea, urticaria, dolor lumbar, hipotensión u orina oscura durante la transfusión.')],1)]},
err:['Transfundir con Hb 8–9 sin indicación.','Plasma para corregir INR sin sangrado.','2 unidades de entrada en el estable.','No controlar a los 15 min.']});

T.push({id:'paro',t:'Paro cardiorrespiratorio (soporte vital avanzado)',s:'Paro cardíaco',esp:UTI,upd:'diciembre de 2026',src:['aha-als'],nuevo:1,
sc:{guardia:[
B('dx','Reconocer',[L('No responde y no respira','(o solo jadea): iniciar RCP y pedir desfibrilador. No perder > 10 s buscando pulso.'),H('Ritmos'),L('Desfibrilables:','fibrilación ventricular, taquicardia ventricular sin pulso.'),L('No desfibrilables:','asistolia, actividad eléctrica sin pulso.'),H('Causas reversibles (5 H y 5 T)'),L('','Hipoxia, hipovolemia, hidrogeniones (acidosis), hipo/hiperpotasemia, hipotermia; neumotórax a tensión, taponamiento, tóxicos, trombosis pulmonar, trombosis coronaria.')]),
B('cls','Clasificación',[tb(['Ritmo','Secuencia'],[['FV / TV sin pulso','Descarga → RCP 2 min → descarga → adrenalina → RCP → descarga → amiodarona'],['Asistolia / AESP','RCP + adrenalina lo antes posible, c/3–5 min; buscar causas']])]),
B('ori','Orientaciones al prescriptor',[L('RCP de calidad:','100–120 compresiones/min, 5–6 cm, reexpansión completa, mínimas interrupciones; cambiar quien comprime c/2 min.'),L('Ventilación:','30:2 sin vía aérea avanzada; con tubo, 1 ventilación c/6 s.'),L('Capnografía:','ETCO₂ < 10 mmHg tras 20 min sugiere mal pronóstico; un aumento brusco, recuperación de la circulación.')]),
B('far','Fármacos',[
O('Adrenalina','adrenalina','1 mg IV o IO c/3–5 min','No desfibrilables: lo antes posible. Desfibrilables: tras la 2.ª descarga.',true,'1 amp de 1 mg/mL IV en bolo + 20 mL SF, elevar el brazo','AHA 2025'),
O('Amiodarona','amiodarona','300 mg IV en bolo; 2.ª dosis 150 mg','FV o TV sin pulso refractaria (tras la 3.ª descarga).',true,'2 amp de 150 mg en bolo; luego 1 amp'),
N('Desfibrilación:','bifásico 120–200 J (o la máxima del equipo).'),
N('Causas específicas:','hiperpotasemia → gluconato de calcio 30 mL + bicarbonato; TEP → alteplasa 50 mg; tóxicos → antídoto.')]),
B('post','Después de recuperar la circulación',[L('PAM ≥ 65,','SatO₂ 92–98 %, PaCO₂ 35–45, glucemia 140–180.'),L('ECG de 12 derivaciones:','coronariografía urgente si hay elevación del ST.'),L('Control de temperatura:','evitar la fiebre al menos 72 h.'),L('No pronosticar','antes de las 72 h.')])]},
err:['Interrumpir las compresiones más de 10 s.','Retrasar la adrenalina en la asistolia.','Hiperventilar.','Olvidar las causas reversibles.']});
})();
