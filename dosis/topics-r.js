/* Dosis · tanda 15: sala — profilaxis, anticoagulación práctica, NIH/NAV, C. difficile, fiebre en el internado */
(function(){const{L,N,H,O,C,B,P,fmt}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const PCM=O('Paracetamol','paracetamol','1 g VO o IV c/6–8 h','Máx 4 g/día.',0,'1 fco de 1 g IV o 2 comp de 500 mg VO');

T.push({id:'profilaxis',t:'Profilaxis en el paciente internado',s:'Profilaxis en sala',esp:'Terapia intensiva',upd:'diciembre de 2026',src:['ash-tev'],nuevo:1,calc:['clcr'],
sc:{sala:[
B('dx','Evaluación al ingreso',[H('Riesgo de trombosis (Padua)'),L('≥ 4 puntos = alto riesgo:','cáncer activo (3), TEV previo (3), movilidad reducida ≥ 3 días (3), trombofilia (3), trauma o cirugía < 1 mes (2), edad ≥ 70 (1), IC o insuficiencia respiratoria (1), IAM o ACV (1), infección aguda o enfermedad reumática (1), obesidad IMC ≥ 30 (1), tratamiento hormonal (1).'),H('Riesgo de sangrado'),L('Alto:','úlcera activa, sangrado en los últimos 3 meses, plaquetas < 50.000, insuficiencia hepática (INR > 1,5), ClCr < 30, UTI.'),H('Úlcera de estrés: indicar IBP solo si'),L('','Ventilación mecánica > 48 h, coagulopatía (plaquetas < 50.000, INR > 1,5), shock, antecedente de HDA en el último año, o ≥ 2 de: sepsis, UTI > 1 semana, corticoides en dosis alta, sangrado oculto.')]),
B('ori','Orientaciones al prescriptor',[L('Profilaxis farmacológica','en Padua ≥ 4 sin riesgo alto de sangrado (ASH 2018).'),L('Con riesgo de sangrado:','compresión neumática hasta poder anticoagular.'),L('No dar IBP "de rutina"','(más neumonía y C. difficile); suspenderlo al alta si no tiene otra indicación.'),L('Caídas y delirium:','movilizar, evitar sedantes, anteojos y audífonos, revisar sondas.'),L('Reevaluar todo cada 48–72 h.','')]),
B('far','Indicaciones',[
O('Enoxaparina','enoxaparina','40 mg SC/día','ClCr < 30: 20 mg/día. Obesidad > 120 kg: 40 mg c/12 h.',0,c=>(c.renal?'20':'40')+' mg SC/día'),
O('Heparina no fraccionada','heparina','5.000 UI SC c/8–12 h','De elección si ClCr < 15 o riesgo de procedimiento.',0,'1 mL (5.000 UI) SC c/8 h'),
O('Omeprazol','omeprazol','40 mg IV o VO/día','Solo con indicación de úlcera de estrés.',0,'1 fco de 40 mg IV/día'),
N('Medidas generales:','cabecera 30° en riesgo de aspiración, cambios de decúbito c/2 h, retirar sondas y vías que no se usan, control de glucemia.')])]},
err:['Enoxaparina 40 mg con ClCr < 30.','IBP a todos los internados.','No reevaluar la profilaxis al alta.','Profilaxis en pacientes que caminan sin riesgo.']});

T.push({id:'anticoag',t:'Anticoagulación práctica: suspensión, cambio y reversión',s:'Anticoagulación práctica',esp:'Hematología',upd:'diciembre de 2026',src:['accp-periop','aha-hic'],nuevo:1,calc:['clcr'],
sc:{sala:[
B('dx','Antes de decidir',[H('Preguntas'),L('','¿Por qué anticoagula (FA, TEV, válvula mecánica)? ¿Qué riesgo trombótico tiene? ¿Qué riesgo de sangrado tiene el procedimiento? ¿Cuál es el ClCr? ¿Cuándo fue la última dosis?'),H('Riesgo trombótico alto'),L('','Válvula mecánica mitral o aórtica antigua, ACV o AIT < 3 meses, TEV < 3 meses, CHA₂DS₂-VASc ≥ 7, trombofilia grave.')]),
B('cls','Suspensión antes de procedimientos (ACCP 2022)',[tb(['Fármaco','Bajo riesgo de sangrado','Alto riesgo de sangrado'],[['Apixabán, rivaroxabán','Última dosis 2 días antes','Última dosis 3 días antes'],['Dabigatrán ClCr ≥ 50','2 días antes','3 días antes'],['Dabigatrán ClCr < 50','3 días antes','5 días antes'],['Warfarina','5 días antes (INR < 1,5 el día previo)','5 días antes'],['Enoxaparina terapéutica','Última dosis 24 h antes (mitad de la dosis)','24 h antes'],['AAS (prevención secundaria)','Continuar','Suspender 7 días si es neurocirugía o próstata']],'Reiniciar ACOD a las 24 h (bajo riesgo) o 48–72 h (alto riesgo) si la hemostasia es buena.'),tb(['Cambio','Cómo'],[['Warfarina → ACOD','Suspender warfarina; iniciar ACOD cuando INR < 2 (rivaroxabán < 3)'],['ACOD → warfarina','Superponer 2–3 días hasta INR ≥ 2 (medir INR antes de la dosis del ACOD)'],['Heparina IV → ACOD','Iniciar ACOD al suspender la infusión'],['Enoxaparina → ACOD','Iniciar ACOD a la hora de la siguiente dosis de enoxaparina'],['ACOD → enoxaparina','Iniciar enoxaparina a la hora de la siguiente dosis del ACOD']])]),
B('ori','Orientaciones al prescriptor',[L('Puente con heparina solo con riesgo trombótico alto','(válvula mecánica, ACV reciente); en FA sin válvula no se hace (BRIDGE).'),L('Los ACOD no necesitan puente.',''),L('Procedimientos de bajo riesgo','(extracción dental simple, cataratas, piel): no suspender o suspender una dosis.'),L('Doble antiagregación por stent reciente:','no suspender sin hablar con cardiología.')]),
B('far','Reversión del sangrado grave',[
O('Vitamina K','vitk','10 mg IV lento','Warfarina. INR alto sin sangrado: 1–2,5 mg VO.',0,'1 amp de 10 mg en 50 mL SF en 20 min'),
O('Complejo protrombínico','ccp','25–50 UI/kg según INR; anti-Xa: 50 UI/kg','Warfarina con sangrado grave o apixabán/rivaroxabán.',1,c=>fmt(c.w*25)+'–'+fmt(c.w*50)+' UI IV'),
O('Protamina','protamina','1 mg por cada 100 UI de heparina de las últimas 2–3 h (máx 50 mg)','Enoxaparina < 8 h: 1 mg por mg (reversión parcial).',1,'Lento en 10 min'),
O('Ácido tranexámico','tranexamico','1 g IV en 10 min','Coadyuvante en sangrado mayor.',0,'1 g en 100 mL SF en 10 min'),
N('Dabigatrán:','idarucizumab 5 g IV (no está en IPS); si no hay, complejo protrombínico 50 UI/kg; es dializable.')])],
consultorio:[B('amb','Seguimiento del anticoagulado',[N('Warfarina:','INR objetivo 2–3 (2,5–3,5 válvula mitral mecánica); control c/4 semanas cuando está estable.'),N('ACOD:','ajustar dosis por ClCr, edad y peso; función renal c/6–12 meses (c/3 meses si ClCr < 60).'),N('Interacciones:','antibióticos, amiodarona, AINE, rifampicina, anticonvulsivantes.')])]},
err:['Puente con heparina en FA sin válvula.','Suspender el ACOD 5 días "por las dudas".','Revertir con vitamina K sola un sangrado grave por warfarina.','Suspender la doble antiagregación por stent reciente sin cardiología.']});

T.push({id:'nih',t:'Neumonía intrahospitalaria y asociada al respirador',s:'NIH / NAV',esp:'Infectología',upd:'diciembre de 2026',src:['idsa-nih'],nuevo:1,calc:['clcr'],
sc:{sala:[
B('dx','Diagnóstico',[H('Definición'),L('Intrahospitalaria:','≥ 48 h de internación. Asociada al respirador: ≥ 48 h de intubación.'),L('Clínica:','infiltrado nuevo + 2 de: fiebre, leucocitosis o leucopenia, secreciones purulentas, empeoramiento de la oxigenación.'),H('Estudios'),L('','Hemocultivos × 2, cultivo de esputo o aspirado traqueal semicuantitativo antes del antibiótico, radiografía, procalcitonina para guiar la suspensión.'),H('Diagnóstico diferencial'),L('','Atelectasia, edema pulmonar, TEP, SDRA, hemorragia, neumonitis química por aspiración.')]),
B('cls','Clasificación',[tb(['Riesgo de multirresistentes','Cobertura empírica'],[['Sin factores','Un antipseudomónico (piperacilina-tazobactam, cefepime o meropenem)'],['Antibiótico IV en los últimos 90 días, shock séptico, SDRA, diálisis, colonización conocida o > 20 % de resistencia local','Dos antipseudomónicos de clases distintas + cobertura de SAMR']],'Cubrir SAMR (vancomicina) si > 10–20 % de prevalencia local o antibiótico IV en 90 días.')]),
B('ori','Orientaciones al prescriptor',[L('Usar la flora del propio hospital','(antibiograma local).'),L('Desescalar a las 48–72 h','con cultivos; duración 7 días (IDSA/ATS 2016).'),L('Gramnegativo resistente a carbapenémicos:','infectología.'),L('Prevención:','cabecera 30–45°, higiene oral, interrupción diaria de la sedación.')]),
B('far','Tratamiento empírico',[
O('Piperacilina-tazobactam','piptazo','4,5 g IV c/6 h (infusión extendida 4 h si es posible)','',0,'1 fco de 4,5 g en 100 mL SF en 4 h c/6 h'),
O('Cefepime','cefepime','2 g IV c/8 h','No está en IPS.',0),
O('Meropenem','meropenem','1 g IV c/8 h','Si hay BLEE o riesgo.',0,'1 fco de 1 g en 100 mL SF c/8 h'),
O('Vancomicina','vancomicina','Carga 25 mg/kg, luego 15 mg/kg c/8–12 h','Cobertura de SAMR; ajustar por nivel.',1,c=>'Carga '+fmt(Math.min(c.w*25,3000))+' mg IV en 2 h'),
O('Amikacina','amikacina','15–20 mg/kg IV c/24 h','Segundo antipseudomónico.',1,c=>fmt(c.w*15)+' mg IV c/24 h'),
O('Colistina','colistina','Carga 9 MUI, luego 4,5 MUI c/12 h','Solo con multirresistentes y por infectología.',1),
PCM])]},
err:['No tomar cultivos antes del antibiótico.','No desescalar.','Tratar 14 días de rutina.','Ignorar el antibiograma local.']});

T.push({id:'cdif',t:'Infección por Clostridioides difficile',s:'C. difficile',esp:'Infectología',upd:'diciembre de 2026',src:['idsa-cdi'],nuevo:1,
sc:{sala:[
B('dx','Diagnóstico',[H('Sospecha'),L('≥ 3 deposiciones líquidas en 24 h','en paciente con antibiótico reciente (3 meses), internado o con IBP.'),L('No testear:','heces formadas, laxantes en las últimas 48 h, ni "control de curación".'),H('Estudios'),L('','Toxina en heces (con GDH o PCR), hemograma, creatinina, albúmina, lactato; TC si hay dolor o distensión.'),H('Diagnóstico diferencial'),L('','Diarrea por antibióticos sin C. difficile, laxantes, nutrición enteral, colitis isquémica, EII.')]),
B('cls','Clasificación',[tb(['Gravedad','Criterio','Tratamiento'],[['No grave','Leucocitos ≤ 15.000 y creatinina < 1,5','Vancomicina VO 125 mg c/6 h × 10 días'],['Grave','Leucocitos > 15.000 o creatinina ≥ 1,5','Vancomicina VO 125 mg c/6 h × 10 días'],['Fulminante','Hipotensión, shock, íleo o megacolon','Vancomicina VO 500 mg c/6 h + metronidazol IV; cirugía']])]),
B('ori','Orientaciones al prescriptor',[L('Suspender el antibiótico desencadenante','si es posible, y los IBP.'),L('Metronidazol solo','si no hay vancomicina ni fidaxomicina, en el no grave.'),L('Aislamiento de contacto;','lavado de manos con agua y jabón (el alcohol no mata esporas).'),L('Evitar loperamida','y opioides.'),L('Recurrencia:','vancomicina en pauta descendente; infectología.')]),
B('far','Tratamiento',[
O('Vancomicina oral','vancovo','125 mg VO c/6 h × 10 días (fulminante 500 mg c/6 h)','Se prepara del vial IV.',0,'2,5 mL del vial reconstituido (50 mg/mL) VO c/6 h'),
O('Metronidazol','metronidazol','500 mg VO o IV c/8 h','Alternativa en no grave; IV agregado en fulminante.',0,'1 comp de 500 mg VO c/8 h'),
O('Ringer lactato','cristaloide','Según deshidratación','',0,'Ringer 500 mL y reevaluar')]),
B('av','Pedir a enfermería que avise si',[L('Dolor o distensión abdominal,','hipotensión, menos deposiciones con más distensión (íleo).')],1)]},
err:['Metronidazol de primera línea en el grave.','Vancomicina IV para C. difficile.','Testear heces formadas o pedir control de curación.','Loperamida.','Seguir con el IBP.']});

T.push({id:'fiebreint',t:'Fiebre en el paciente internado y flebitis por catéter',s:'Fiebre en el internado',esp:'Infectología',upd:'diciembre de 2026',src:['sccm-fiebre','idsa-cvc'],nuevo:1,
sc:{sala:[
B('dx','Abordaje',[H('Fiebre: ≥ 38,3 °C'),L('Revisar "las 6 de la sala":','neumonía (intrahospitalaria o aspirativa), infección urinaria por sonda, catéter (flebitis o bacteriemia), herida quirúrgica, C. difficile, escaras.'),L('No infecciosas:','fármacos (betalactámicos, anticonvulsivantes), TEV, transfusión, pancreatitis, gota, abstinencia, hematoma, tumores.'),H('Estudios'),L('','Hemocultivos × 2 (uno por el catéter si tiene), orina con urocultivo si tiene sonda, radiografía si hay síntomas respiratorios, inspección de vías, heridas y piel, C. difficile si hay diarrea.'),H('Catéter'),L('Flebitis:','dolor, eritema, cordón palpable en la vía periférica.'),L('Bacteriemia por catéter:','hemocultivo del catéter positivo ≥ 2 h antes que el periférico, o punta de catéter con el mismo germen.')]),
B('ori','Orientaciones al prescriptor',[L('No tratar la fiebre sola con antibióticos:','buscar el foco.'),L('Retirar el catéter','si hay flebitis, bacteriemia por S. aureus, Pseudomonas, Candida, sepsis o tunelitis.'),L('Bacteriemia por S. aureus:','ecocardiograma, hemocultivos de control a las 48–72 h, mínimo 14 días de tratamiento IV.'),L('Bacteriuria asintomática con sonda:','no tratar; cambiar o retirar la sonda.')]),
B('far','Tratamiento',[
N('Flebitis sin bacteriemia:','retirar la vía, compresas tibias, AINE tópico o VO; sin antibiótico.'),
O('Vancomicina','vancomicina','15–20 mg/kg IV c/8–12 h','Sospecha de bacteriemia por catéter (cocos grampositivos).',1,c=>fmt(c.w*15)+' mg IV en 1–2 h'),
O('Cefazolina','cefazolina','2 g IV c/8 h','S. aureus sensible a meticilina.',0,'2 fco de 1 g IV c/8 h'),
O('Piperacilina-tazobactam','piptazo','4,5 g IV c/6 h','Agregar si neutropenia, sepsis o femoral.',0,'1 fco de 4,5 g IV c/6 h'),
PCM,
N('Medios físicos','si temperatura > 39 °C o mal tolerada.')])]},
err:['Antibiótico sin hemocultivos.','Tratar bacteriuria asintomática.','Dejar un catéter con bacteriemia por S. aureus.','No pensar en fiebre por fármacos o TEV.']});
})();
