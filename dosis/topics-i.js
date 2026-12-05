/* Dosis · tanda 5: ORL, ojos y piel */
(function(){const{L,N,H,O,C,B,P,fmt,rate}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const ORL='Otorrinolaringología',OF='Oftalmología',DE='Dermatología';
const PCM=O('Paracetamol','paracetamol','500 mg–1 g VO c/6–8 h si dolor o fiebre','Máx 4 g/día.',0,'1–2 comp de 500 mg VO');
const IBU=O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h con comida','Evitar en ERC, úlcera o anticoagulados.',0,'1 comp de 400 mg VO c/8 h');

T.push({id:'faringo',t:'Faringoamigdalitis aguda',s:'Faringoamigdalitis',esp:ORL,upd:'diciembre de 2026',src:['idsa-far'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('A favor de estreptococo:','fiebre, exudado amigdalino, adenopatías cervicales anteriores dolorosas, sin tos; 5–15 años, invierno y primavera.'),L('A favor de virus:','tos, rinorrea, disfonía, conjuntivitis, aftas, diarrea.'),H('Estudios'),L('Test rápido de estreptococo o cultivo','si hay ≥ 2–3 puntos de Centor/McIsaac. No tratar sin confirmación salvo puntaje muy alto y sin acceso al test.'),L('Mononucleosis:','esplenomegalia, adenopatías posteriores, cansancio; monotest y hemograma (linfocitos atípicos).'),H('Signos de alarma'),L('','Trismus, voz de "papa caliente", úvula desviada (absceso periamigdalino); babeo, estridor (epiglotitis); dolor de cuello con sepsis (Lemierre).'),H('Diagnóstico diferencial'),L('','Viral (la mayoría), mononucleosis, gonococo faríngeo, VIH agudo, absceso periamigdalino, epiglotitis.')]),
B('cls','Clasificación',[tb(['Centor (McIsaac)','Puntos'],[['Fiebre > 38 °C','+1'],['Sin tos','+1'],['Adenopatías cervicales anteriores dolorosas','+1'],['Exudado o tumefacción amigdalina','+1'],['Edad 3–14 / 15–44 / ≥ 45 años','+1 / 0 / −1']],'0–1: no estudiar ni tratar; 2–3: test rápido; ≥ 4: test (o tratar si no hay test).')]),
B('ori','Orientaciones al prescriptor',[L('Antibiótico solo','con estreptococo confirmado (o puntaje alto sin test).'),L('10 días de amoxicilina','para prevenir la fiebre reumática.'),L('Corticoide en dosis única','puede aliviar el dolor intenso.')]),
B('amb','Tratamiento',[
H('Si es estreptocócica, elegir una de las opciones:'),
O('Amoxicilina','amoxicilina','500 mg VO c/8 h o 1 g c/12 h × 10 días','',0,'1 comp de 500 mg VO c/8 h × 10 días'),
O('Penicilina G benzatínica','bencilpen','1.200.000 UI IM dosis única','Si no va a cumplir el tratamiento oral.',0,'1 fco de 1.200.000 UI IM profunda en glúteo'),
O('Azitromicina','azitromicina','500 mg VO/día × 5 días','Alergia grave a penicilina (resistencias crecientes).',0,'1 comp de 500 mg VO/día × 5 días'),
N('Síntomas.',''),IBU,PCM,
N('Gárgaras con agua tibia y sal,','líquidos, reposo.')])]},
err:['Antibiótico a toda faringitis.','Amoxicilina en la mononucleosis (exantema).','Menos de 10 días de amoxicilina.','No reconocer el absceso periamigdalino.']});

T.push({id:'otitis',t:'Otitis externa y media aguda',s:'Otitis',esp:ORL,upd:'diciembre de 2026',src:['aao-oe'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Otitis externa'),L('Clínica:','otalgia, prurito, otorrea; dolor al traccionar el pabellón o presionar el trago; conducto edematoso y eritematoso.'),L('Maligna (necrotizante):','diabético o inmunosuprimido, dolor intenso nocturno, tejido de granulación, parálisis facial: internar.'),H('Otitis media aguda'),L('Clínica:','otalgia de inicio brusco, hipoacusia, fiebre; tímpano abombado, eritematoso, con nivel o perforado con otorrea.'),L('Otoscopía','define el diagnóstico (tímpano abombado).'),H('Diagnóstico diferencial'),L('','Furúnculo del conducto, cuerpo extraño, tapón de cerumen, herpes zóster ótico (Ramsay Hunt), otalgia referida (dental, ATM, faringe), mastoiditis.')]),
B('cls','Clasificación',[tb(['Tipo','Rasgos','Tratamiento'],[['Otitis externa difusa','Conducto inflamado, tímpano normal','Gotas óticas'],['Otitis externa maligna','Diabetes o inmunosupresión, granulación, pares craneales','Internación, antibiótico IV antipseudomónico'],['Otitis media aguda','Tímpano abombado','Amoxicilina'],['Otitis media con perforación','Otorrea purulenta','Amoxicilina + gotas de quinolona']])]),
B('ori','Orientaciones al prescriptor',[L('Otitis externa:','gotas tópicas, no antibiótico oral (salvo extensión o inmunosupresión).'),L('Con perforación o duda:','usar solo gotas no ototóxicas (quinolonas); evitar aminoglucósidos.'),L('Mantener el oído seco','durante el tratamiento.')]),
B('amb','Tratamiento',[
N('Otitis externa.',''),
O('Ciprofloxacina gotas óticas','ciproot','4 gotas en el oído c/12 h × 7 días','Limpiar el conducto antes; mecha si está muy edematoso.',0,'4 gotas en el oído afectado c/12 h, acostado de lado 5 min'),
N('Otitis media aguda.',''),H('Elegir una de las opciones:'),
O('Amoxicilina','amoxicilina','500 mg–1 g VO c/8 h × 5–7 días','',0,'1–2 comp de 500 mg VO c/8 h'),
O('Amoxicilina + inhibidor','amoxsulb','875/125 mg VO c/12 h × 5–7 días','Si recibió amoxicilina en el último mes o falla a las 48–72 h.',0,'1 comp de 875/125 mg VO c/12 h'),
O('Azitromicina','azitromicina','500 mg el 1.er día, luego 250 mg/día × 4','Alergia a penicilina.',0,'1 comp de 500 mg el día 1, ½ comp días 2–5'),
N('Dolor.',''),IBU,PCM])]},
err:['Antibiótico oral en la otitis externa no complicada.','Gotas con aminoglucósido con tímpano perforado.','No pensar en otitis maligna en el diabético.']});

T.push({id:'sinusitis',t:'Rinosinusitis aguda',s:'Rinosinusitis',esp:ORL,upd:'diciembre de 2026',src:['aao-sin'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Secreción nasal purulenta','+ obstrucción nasal o dolor/presión facial, < 4 semanas.'),L('Bacteriana probable si:','síntomas ≥ 10 días sin mejoría, o empeoramiento tras mejorar inicialmente ("doble empeoramiento"), o inicio grave (fiebre ≥ 39 °C + secreción purulenta ≥ 3–4 días).'),H('Estudios'),L('Diagnóstico clínico:','no pedir radiografía ni TC de rutina.'),L('TC con contraste urgente','si hay signos de complicación.'),H('Signos de alarma'),L('','Edema o eritema periorbitario, diplopía, proptosis, alteración visual, cefalea intensa, rigidez de nuca, confusión: complicación orbitaria o intracraneal.'),H('Diagnóstico diferencial'),L('','Resfrío común (viral, < 10 días), rinitis alérgica, cefalea tensional o migraña, dolor dental.')]),
B('cls','Clasificación',[tb(['Tipo','Duración'],[['Aguda','< 4 semanas'],['Subaguda','4–12 semanas'],['Crónica','> 12 semanas'],['Recurrente','≥ 4 episodios al año']])]),
B('ori','Orientaciones al prescriptor',[L('La mayoría es viral:','tratamiento sintomático.'),L('Bacteriana sin complicaciones:','se puede observar 7 días con seguimiento (AAO-HNS 2015) o tratar.'),L('Lavados con solución salina','y corticoide nasal alivian.')]),
B('amb','Tratamiento',[
N('Sintomático:','lavados nasales con SF varias veces al día, analgésico.'),IBU,PCM,
N('Bacteriana, si se decide tratar.',''),H('Elegir una de las opciones:'),
O('Amoxicilina','amoxicilina','500 mg–1 g VO c/8 h × 5–10 días','',0,'1–2 comp de 500 mg VO c/8 h'),
O('Amoxicilina + inhibidor','amoxsulb','875/125 mg VO c/12 h × 5–7 días','Si hay riesgo de resistencia o falla.',0,'1 comp de 875/125 mg VO c/12 h'),
O('Doxiciclina','doxiciclina','100 mg VO c/12 h × 5–7 días','Alergia a penicilina.',0,'1 comp de 100 mg VO c/12 h')])]},
err:['Antibiótico a todo resfrío con secreción verde.','Radiografía de senos de rutina.','No reconocer la celulitis orbitaria.']});

T.push({id:'epistaxis',t:'Epistaxis',s:'Epistaxis',esp:ORL,upd:'diciembre de 2026',src:['aao-epx'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Anterior (90 %):','plexo de Kiesselbach, visible en el tabique anterior; suele ceder con compresión.'),L('Posterior:','sangrado abundante hacia la faringe, bilateral, ancianos, HTA, aterosclerosis; difícil de ver.'),L('Antecedentes:','anticoagulantes, antiagregantes, coagulopatía, trauma, telangiectasias, uso de cocaína, tumores (obstrucción nasal unilateral persistente).'),H('Estudios'),L('Rinoscopía anterior','tras retirar coágulos (sonarse) y aplicar vasoconstrictor.'),L('Laboratorio solo si:','sangrado grave o recurrente: hemograma, grupo y factor, TP/INR si anticoagulado, TTPa.'),H('Diagnóstico diferencial'),L('','Hemoptisis, hematemesis, sangrado tumoral nasofaríngeo (joven varón: angiofibroma).')]),
B('cls','Clasificación',[tb(['Tipo','Origen','Manejo'],[['Anterior','Kiesselbach','Compresión, vasoconstrictor, cauterización, taponamiento anterior'],['Posterior','Arteria esfenopalatina','Taponamiento posterior o sonda con balón, ORL, internación']])]),
B('ori','Orientaciones al prescriptor',[L('Compresión firme 10–15 min:','presionar las alas nasales, sentado e inclinado hacia adelante (no hacia atrás).'),L('HTA:','tratar el dolor y la ansiedad; no bajar la PA agresivamente.'),L('Anticoagulados:','no suspender de rutina si se controla con medidas locales.'),L('No usar','tampones con algodón seco; usar material reabsorbible o lubricado.')]),
B('far','Tratamiento',[
N('Compresión digital 15 min',''),
O('Oximetazolina','oximetazolina','2–3 disparos en la fosa que sangra','O algodón embebido en vasoconstrictor. No está en IPS.',0,'Algodón embebido colocado 10 min y comprimir'),
N('Si se ve el punto:','cauterización química con nitrato de plata (un solo lado del tabique).'),
N('Si persiste:','taponamiento anterior (gasa vaselinada o material comercial) 48–72 h; antibiótico no es necesario de rutina.'),
O('Ácido tranexámico tópico','tranexamico','500 mg en algodón intranasal','Alternativa útil, sobre todo en anticoagulados. No está en IPS.'),
N('Posterior:','sonda Foley con balón (10–15 mL de agua) traccionada + taponamiento anterior; internar y avisar a ORL.'),PCM])]},
err:['Inclinar la cabeza hacia atrás.','Bajar la PA rápido.','Suspender el anticoagulante sin necesidad.','Cauterizar ambos lados del tabique.']});

T.push({id:'conjuntivitis',t:'Conjuntivitis aguda',s:'Conjuntivitis',esp:OF,upd:'diciembre de 2026',src:['aao-conj'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Viral (la más frecuente):','ojo rojo, secreción acuosa, sensación de arenilla, adenopatía preauricular, a menudo bilateral en días; contagiosa.'),L('Bacteriana:','secreción purulenta, párpados pegados al despertar.'),L('Alérgica:','prurito intenso, bilateral, lagrimeo, rinitis asociada.'),H('Signos de alarma: derivar'),L('','Dolor ocular intenso, disminución de la visión, fotofobia marcada, pupila no reactiva, opacidad corneal, uso de lentes de contacto, trauma, secreción hiperaguda (gonococo), herpes.'),H('Diagnóstico diferencial'),L('','Queratitis, uveítis, glaucoma agudo, epiescleritis, hemorragia subconjuntival, cuerpo extraño.')]),
B('cls','Clasificación',[tb(['Causa','Secreción','Tratamiento'],[['Viral','Acuosa','Sintomático: compresas frías, lágrimas artificiales'],['Bacteriana','Purulenta','Antibiótico tópico 5–7 días'],['Alérgica','Mucosa, prurito','Antihistamínico tópico u oral'],['Gonocócica','Purulenta abundante, rápida','Ceftriaxona IM + oftalmología urgente']])]),
B('ori','Orientaciones al prescriptor',[L('No usar corticoide tópico','sin examen con lámpara de hendidura (herpes, úlcera).'),L('Usuario de lentes de contacto:','cubrir Pseudomonas y derivar si hay dolor.'),L('Higiene de manos','y no compartir toallas.')]),
B('amb','Tratamiento',[
O('Tobramicina colirio','tobramicina','1–2 gotas c/4–6 h × 5–7 días','Bacteriana.',0,'1–2 gotas en el ojo afectado c/6 h'),
O('Cetirizina','cetirizina','10 mg VO/día','Alérgica.',0,'1 comp de 10 mg VO/día'),
N('Viral:','compresas frías, lágrimas artificiales, aislamiento 7–10 días.')])]},
err:['Antibiótico en la conjuntivitis viral.','Corticoide tópico sin examen oftalmológico.','No derivar el ojo rojo doloroso con baja visión.']});

T.push({id:'glaucoma',t:'Glaucoma agudo de ángulo cerrado',s:'Glaucoma agudo',esp:OF,upd:'diciembre de 2026',src:['aao-glc'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Dolor ocular intenso','unilateral, cefalea, visión borrosa, halos alrededor de las luces, náuseas y vómitos (puede simular un cuadro abdominal).'),L('Examen:','ojo rojo con inyección ciliar, córnea edematosa (opaca), pupila en midriasis media arreactiva, ojo duro a la palpación.'),L('Desencadenantes:','oscuridad, fármacos midriáticos, anticolinérgicos, antihistamínicos, topiramato, simpaticomiméticos.'),H('Estudios'),L('Presión intraocular:','habitualmente > 40 mmHg.'),L('Gonioscopía','(oftalmólogo): ángulo cerrado.'),H('Diagnóstico diferencial'),L('','Conjuntivitis, uveítis anterior, queratitis, migraña, cefalea en racimos, ACV, cuadro abdominal (por los vómitos).')]),
B('cls','Clasificación',[tb(['Espectro (AAO)','Definición'],[['Sospecha de cierre angular','Contacto iridotrabecular sin aumento de presión'],['Cierre angular primario','Contacto + presión alta o sinequias, sin daño del nervio'],['Glaucoma por cierre angular','Además, daño del nervio óptico'],['Crisis aguda','Cierre súbito con presión muy alta y síntomas']])]),
B('ori','Orientaciones al prescriptor',[L('Urgencia:','riesgo de ceguera en horas; oftalmólogo ya.'),L('Bajar la presión','con todo lo disponible y luego iridotomía láser (en ambos ojos).'),L('Evitar','midriáticos y anticolinérgicos.')]),
B('far','Tratamiento',[
O('Timolol 0,5 %','timolol','1 gota, repetir en 1 h','Evitar en asma o bloqueo AV.',0,'1 gota en el ojo afectado'),
O('Acetazolamida','acetazolamida','500 mg VO, luego 250 mg c/6 h','Si vomita: IV si se consigue.',0,'2 comp de 250 mg VO; luego 1 comp c/6 h'),
O('Pilocarpina 2 %','pilocarpina','1 gota c/15 min × 2','Después de que empiece a bajar la presión (el iris isquémico no responde).',0,'1 gota en el ojo afectado c/15 min × 2'),
O('Manitol','manitol','1–2 g/kg IV en 45 min','Si la presión no baja.',true,c=>fmt(c.w*5)+'–'+fmt(c.w*10)+' mL de manitol 20 % IV en 45 min'),
O('Ondansetrón','ondansetron','4–8 mg IV','Náuseas y vómitos.',0,'½–1 amp IV'),
O('Morfina','morfina','2–4 mg IV','Dolor intenso.',true,'1 amp de 10 mg + 9 mL SF: 2–4 mL IV'),
N('Posición supina,','sin oscuridad.')])]},
err:['Confundirlo con conjuntivitis o un cuadro abdominal.','Dar midriáticos o anticolinérgicos.','Pilocarpina sola con presión muy alta.','No derivar de inmediato.']});

T.push({id:'zoster',t:'Herpes zóster',s:'Herpes zóster',esp:DE,upd:'diciembre de 2026',src:['edf-hz'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Pródromo:','dolor, ardor o prurito en un dermatoma 1–5 días antes.'),L('Erupción:','vesículas agrupadas sobre base eritematosa en un dermatoma unilateral que no cruza la línea media; costras en 7–10 días.'),L('Zóster oftálmico:','vesículas en la punta de la nariz (Hutchinson) → riesgo ocular: oftalmología.'),L('Ramsay Hunt:','vesículas en el oído + parálisis facial.'),H('Estudios'),L('Diagnóstico clínico;','PCR del líquido vesicular si hay duda. Considerar VIH si es joven o recurrente.'),H('Diagnóstico diferencial'),L('','Herpes simple zosteriforme, impétigo, dermatitis de contacto, picaduras; en el pródromo: IAM, cólico renal, colecistitis.')]),
B('cls','Clasificación',[tb(['Forma','Conducta'],[['Localizado en inmunocompetente','Antiviral VO si < 72 h o lesiones nuevas'],['Oftálmico o ótico','Antiviral VO siempre + especialista'],['Diseminado o inmunosuprimido','Aciclovir IV, internación'],['Neuralgia posherpética','Dolor > 90 días tras la erupción']])]),
B('ori','Orientaciones al prescriptor',[L('Antiviral en las primeras 72 h','(o después si aparecen lesiones nuevas, es oftálmico o el paciente es mayor de 50 años o inmunosuprimido).'),L('Corticoide:','no previene la neuralgia; no de rutina.'),L('Aislar de embarazadas,','prematuros e inmunosuprimidos sin varicela previa hasta las costras.')]),
B('amb','Tratamiento',[
H('Elegir una de las opciones:'),
O('Aciclovir','aciclovir','800 mg VO 5 veces/día × 7 días','En IPS: comp de 800 mg.',0,c=>'1 comp de 800 mg VO c/4 h (5 tomas, no de noche) × 7 días'+(c.renal?'; ClCr < 30: c/12 h':'')),
O('Valaciclovir','valaciclovir','1 g VO c/8 h × 7 días','Más cómodo. No está en IPS.',0,'1 comp de 1 g VO c/8 h'),
N('Dolor.',''),PCM,IBU,
O('Pregabalina','pregabalina','75 mg VO c/12 h, subir según respuesta','Dolor neuropático intenso o neuralgia.',0,'1 cáps de 75 mg c/12 h'),
N('Inmunosuprimido o diseminado:','aciclovir 10 mg/kg IV c/8 h.')])]},
err:['No dar antiviral por haber pasado 72 h con lesiones nuevas.','No derivar el zóster oftálmico.','Corticoide de rutina.']});

T.push({id:'escabiosis',t:'Escabiosis',s:'Escabiosis',esp:DE,upd:'diciembre de 2026',src:['eu-sarna'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Prurito intenso','de predominio nocturno, con convivientes que también pican.'),L('Lesiones:','surcos acarinos, pápulas y vesículas en espacios interdigitales, muñecas, axilas, cintura, areolas, genitales y glúteos; respeta la cara en adultos.'),L('Costrosa (noruega):','inmunosuprimidos o institucionalizados; costras gruesas, muy contagiosa.'),H('Estudios'),L('Clínico;','dermatoscopía o raspado (ácaro, huevos) si hay duda.'),H('Diagnóstico diferencial'),L('','Dermatitis atópica o de contacto, prurigo, picaduras, urticaria papular, dermatitis herpetiforme, pediculosis.')]),
B('cls','Clasificación',[tb(['Forma','Tratamiento'],[['Clásica','Permetrina o ivermectina, repetir a los 7 días'],['Costrosa','Ivermectina en varias dosis + permetrina + queratolíticos; aislamiento'],['Nodular','Persiste semanas: corticoide tópico']])]),
B('ori','Orientaciones al prescriptor',[L('Tratar a todos los convivientes','y contactos estrechos al mismo tiempo, tengan o no síntomas.'),L('Ropa y sábanas:','lavar a ≥ 60 °C o guardar en bolsa cerrada 72 h.'),L('El prurito puede durar 2–4 semanas','después del tratamiento eficaz: no es falla.')]),
B('amb','Tratamiento',[
H('Elegir una de las opciones:'),
O('Ivermectina','ivermectina','200 mcg/kg VO con comida, repetir a los 7–14 días','No en embarazo ni < 15 kg.',0,c=>Math.round(c.w*0.2/6*2)/2+' comp de 6 mg VO con comida; repetir a los 7 días'),
O('Permetrina 5 %','permetrina','Crema de cuello a pies, lavar a las 8–14 h; repetir a los 7 días','De elección en el embarazo. No está en IPS.',0,'Aplicar de noche en todo el cuerpo (uñas, pliegues, genitales) y bañarse a la mañana'),
O('Cetirizina','cetirizina','10 mg VO/día','Para el prurito.',0,'1 comp de 10 mg VO a la noche')])]},
err:['No tratar a los convivientes.','No repetir la dosis a los 7 días.','Interpretar el prurito residual como falla.']});

T.push({id:'urticaria',t:'Urticaria aguda y angioedema',s:'Urticaria',esp:'Toxicología y alergia',upd:'diciembre de 2026',src:['eaaci-urt'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Habones:','pruriginosos, evanescentes (< 24 h cada uno), sin lesión residual.'),L('Angioedema:','edema profundo de labios, párpados, lengua o genitales; más doloroso que pruriginoso, dura hasta 72 h.'),L('Descartar anafilaxia:','disnea, estridor, hipotensión, síntomas digestivos → adrenalina IM.'),L('Angioedema sin habones:','pensar en IECA o hereditario (no responde a antihistamínicos ni corticoides).'),H('Estudios'),L('Aguda:','no hace falta laboratorio de rutina; buscar el desencadenante con la historia.'),H('Causas'),L('','Infecciones virales (la más frecuente), fármacos (AINE, antibióticos), alimentos, picaduras; la mitad sin causa clara.'),H('Diagnóstico diferencial'),L('','Vasculitis urticariana (lesiones > 24 h con púrpura residual), eritema multiforme, mastocitosis, exantemas virales.')]),
B('cls','Clasificación',[tb(['Tipo','Duración / rasgo','Tratamiento'],[['Aguda','< 6 semanas','Antihistamínico H1 de 2.ª generación'],['Crónica','> 6 semanas','Antihistamínico hasta 4 veces la dosis; luego omalizumab'],['Angioedema por IECA','Sin habones','Suspender el IECA; vía aérea'],['Angioedema hereditario','Sin habones, familiar','Concentrado de C1 inhibidor, icatibant']])]),
B('ori','Orientaciones al prescriptor',[L('Antihistamínico H1 de 2.ª generación','es la base; se puede subir hasta 4 veces la dosis (EAACI).'),L('Corticoide:','solo curso corto (≤ 3–5 días) en casos graves.'),L('Evitar AINE','si fueron el desencadenante.')]),
B('far','Tratamiento',[
O('Cetirizina','cetirizina','10 mg VO/día; hasta 20 mg c/12 h','',0,'1 comp de 10 mg VO/día; si no cede, 2 comp c/12 h'),
O('Clorfeniramina','clorfeniramina','10 mg IV o IM','Si no puede tomar VO o es intensa; seda.',0,'1 amp de 10 mg IV lento o IM'),
O('Prednisona','prednisona','40–50 mg VO/día × 3–5 días','Solo si es grave o hay angioedema.',0,'1 comp de 50 mg VO/día × 3 días'),
N('Anafilaxia:','adrenalina IM 0,5 mg (ver ese tema).'),
N('Angioedema por IECA:','suspender el IECA para siempre; vigilar la vía aérea.')])]},
err:['Corticoide prolongado.','Antihistamínico de 1.ª generación como base.','No reconocer la anafilaxia.','Esperar respuesta a antihistamínicos en el angioedema por IECA.']});
})();
