/* Dosis · tanda 9: piel, orificial, quemaduras y consultorio */
(function(){const{L,N,H,O,C,B,P,fmt}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});
const PCM=O('Paracetamol','paracetamol','1 g VO c/6–8 h','Máx 4 g/día.',0,'2 comp de 500 mg VO');
const IBU=O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h con comida','Evitar en ERC, úlcera o anticoagulados.',0,'1 comp de 400 mg VO c/8 h');

T.push({id:'absceso',t:'Absceso cutáneo y forúnculo',s:'Absceso cutáneo',esp:'Dermatología',upd:'diciembre de 2026',src:['idsa-ppt'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Clínica'),L('Colección dolorosa, eritematosa y fluctuante;','puede tener pústula central. Forúnculo: folículo; carbunco: varios forúnculos confluentes.'),L('Ecografía de partes blandas','si hay duda entre celulitis y absceso (cambia la conducta: drenar).'),H('Buscar gravedad'),L('','Fiebre, taquicardia, hipotensión, celulitis extensa, dolor desproporcionado o crepitación (fascitis necrotizante), diabetes, inmunosupresión.'),H('Estudios'),L('Cultivo del pus','si es recurrente, grave o con antibiótico previo.'),H('Diagnóstico diferencial'),L('','Quiste epidérmico infectado, hidradenitis supurativa, miasis, celulitis sin colección, fascitis necrotizante.')]),
B('cls','Clasificación',[tb(['Gravedad (IDSA)','Criterio','Conducta'],[['Leve','Sin signos sistémicos','Incisión y drenaje'],['Moderada','Fiebre o celulitis alrededor','Drenaje + antibiótico VO'],['Grave','SIRS, inmunosupresión o falla del drenaje','Drenaje + antibiótico IV']])]),
B('ori','Orientaciones al prescriptor',[L('El tratamiento es el drenaje.','El antibiótico suma curación en abscesos > 2 cm, múltiples, con celulitis o signos sistémicos.'),L('Cubrir estafilococo resistente (SAMR-AC)','cuando se da antibiótico.'),L('Recurrente:','buscar hidradenitis o cuerpo extraño; descolonizar.')]),
B('far','Tratamiento',[
N('Incisión y drenaje:','anestesia local con lidocaína 1–2 %, incisión amplia sobre la fluctuación, romper tabiques, lavar con SF. Taponaje solo si es grande.'),
O('Trimetoprima-sulfametoxazol','tmpsmx','160/800 mg VO c/12 h × 5–7 días','Cubre SAMR-AC; no cubre estreptococo si hay celulitis extensa.',0,'1 comp de 160/800 mg VO c/12 h'),
O('Clindamicina','clindamicina','300–450 mg VO c/8 h × 5–7 días','Alternativa; riesgo de C. difficile.',0,'1 cáps de 300 mg VO c/8 h'),
O('Cefalexina','cefalexina','500 mg VO c/6 h','Solo si hay celulitis sin sospecha de SAMR.',0,'1 cáps de 500 mg VO c/6 h'),
O('Vancomicina','vancomicina','15–20 mg/kg IV c/8–12 h','Grave o falla del tratamiento oral.',1,c=>fmt(c.w*15)+' mg IV en 1–2 h'),
H('Dolor y fiebre:'),IBU,PCM]),
B('av','Pedir a enfermería que avise si',[L('Fiebre,','hipotensión, celulitis que avanza más allá de la marca o dolor desproporcionado.')],1)],
consultorio:[B('amb','Seguimiento',[N('Control a las 48 h:','retirar taponaje y revisar.'),N('Marcar el borde del eritema','con lapicera.'),N('Recurrente (≥ 2 por año):','higiene, no compartir toallas, mupirocina nasal y clorhexidina en baño × 5 días.')])]},
err:['Antibiótico sin drenar.','No cubrir SAMR-AC.','Pasar por alto una fascitis necrotizante.','Drenar en celulitis sin colección.']});

T.push({id:'orificial',t:'Hemorroides, fisura y absceso perianal',s:'Patología orificial',esp:'Cirugía general',upd:'diciembre de 2026',src:['ascrs-hem','ascrs-fis'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Por el síntoma'),L('Sangrado rojo indoloro al defecar, prolapso:','hemorroides internas.'),L('Dolor agudo con bulto violáceo:','hemorroide externa trombosada.'),L('Dolor intenso al defecar que dura horas, con hilo de sangre:','fisura anal (línea media posterior en el 90 %).'),L('Dolor continuo, fiebre, tumefacción perianal:','absceso anorrectal.'),H('Examen'),L('Inspección separando los glúteos;','tacto rectal y anoscopía si el dolor lo permite (no en fisura aguda).'),H('Signos de alarma: colonoscopía'),L('','≥ 45 años sin estudio previo, anemia, cambio del ritmo evacuatorio, pérdida de peso, antecedentes familiares de cáncer colorrectal, sangre mezclada con las heces.'),H('Diagnóstico diferencial'),L('','Cáncer anal o rectal, enfermedad inflamatoria intestinal (fisura lateral o múltiple, fístulas), ITS, prolapso rectal, condilomas.')]),
B('cls','Clasificación',[tb(['Grado hemorroidal (Goligher)','Prolapso','Conducta'],[['I','No prolapsa','Medidas y fibra'],['II','Prolapsa y reduce solo','Medidas; ligadura con banda'],['III','Reduce con la mano','Ligadura o cirugía'],['IV','Irreductible','Cirugía']]),tb(['Fisura','Rasgo'],[['Aguda','< 6 semanas, bordes limpios'],['Crónica','> 6 semanas, papila hipertrófica, colgajo centinela, fibras del esfínter visibles']])]),
B('ori','Orientaciones al prescriptor',[L('Fibra y agua para todos:','es la base de las tres entidades (ASCRS).'),L('Hemorroide trombosada < 72 h:','la escisión alivia antes; después, tratamiento médico.'),L('Fisura:','primero tratamiento tópico 6–8 semanas; si falla, toxina botulínica o esfinterotomía.'),L('Absceso:','drenaje quirúrgico urgente; el antibiótico solo no alcanza.')]),
B('amb','Tratamiento',[
H('Medidas para todas'),
O('Psyllium','psyllium','1 sobre 1–3 veces/día con 2 vasos de agua','Aumentar de a poco.',0,'1 sobre en un vaso de agua, 2 veces/día'),
N('Baños de asiento','con agua tibia 10–15 min, 2–3 veces/día y después de defecar.'),
N('No pujar','ni quedarse sentado en el inodoro (celular).'),
H('Hemorroides'),
O('Antihemorroidal con corticoide','antihem','Aplicar c/12 h','Máx 7 días.',0,'Aplicar en la zona c/12 h × 7 días'),
H('Fisura'),
O('Diltiazem tópico 2 %','diltiazemtop','Aplicar en el margen anal c/12 h × 6–8 semanas','Magistral. Alternativa: nitroglicerina 0,2–0,4 % (más cefalea).',0),
O('Lidocaína tópica','lidocainatop','Antes de defecar','Alivio del dolor.',0,'Gel 2 % antes de evacuar'),
H('Dolor'),IBU,PCM,
H('Absceso perianal'),
N('Derivar a cirugía para drenaje.','Antibiótico (amoxicilina-sulbactam o ciprofloxacina + metronidazol) solo si hay celulitis, diabetes, inmunosupresión o sepsis.')]),
B('av','Derivar a guardia si',[L('Fiebre','con dolor perianal, retención urinaria, sangrado abundante o hemorroide estrangulada.')],1)]},
err:['Atribuir todo sangrado a hemorroides sin colonoscopía cuando corresponde.','Tratar un absceso solo con antibiótico.','Tacto rectal en una fisura aguda dolorosa.','Corticoide tópico por semanas.']});

T.push({id:'quemadura',t:'Quemaduras',s:'Quemaduras',esp:'Cirugía general',upd:'diciembre de 2026',src:['isbi'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Evaluación inicial (ABCDE)'),L('Vía aérea primero:','quemadura facial, vibrisas chamuscadas, hollín en boca, esputo carbonáceo, estridor o disfonía → lesión inhalatoria: intubar temprano.'),L('Monóxido de carbono:','incendio en lugar cerrado, cefalea, confusión: carboxihemoglobina; la saturometría no sirve.'),H('Superficie corporal quemada (SCQ)'),L('Regla de los 9:','cabeza 9 %, cada miembro superior 9 %, tórax anterior 18 %, dorso 18 %, cada miembro inferior 18 %, periné 1 %.'),L('Quemaduras chicas:','la palma del paciente con dedos ≈ 1 %.'),L('No contar el eritema','(primer grado) en la SCQ.'),H('Estudios en quemado mayor'),L('','Hemograma, electrolitos, creatinina, CPK (eléctrica), gasometría con lactato y carboxihemoglobina, ECG (eléctrica).')]),
B('cls','Clasificación',[tb(['Profundidad','Aspecto','Curación'],[['Superficial (1.er grado)','Eritema, sin ampollas, dolor','3–7 días'],['Espesor parcial superficial','Ampollas, rosada, húmeda, muy dolorosa, blanquea','< 3 semanas'],['Espesor parcial profunda','Blanca o moteada, menos dolor, no blanquea','> 3 semanas, suele requerir injerto'],['Espesor total (3.er grado)','Blanca, acartonada o negra, indolora','Injerto']]),tb(['Criterios de derivación a unidad de quemados'],[['SCQ > 10 % (espesor parcial o total)'],['Cara, manos, pies, genitales, periné o grandes articulaciones'],['Espesor total de cualquier tamaño'],['Eléctrica, química o inhalatoria'],['Circunferencial en tórax o miembros']])]),
B('ori','Orientaciones al prescriptor',[L('Enfriar con agua corriente','(no helada) 20 min dentro de las primeras 3 h.'),L('Reanimación con Ringer si SCQ > 20 %:','2–4 mL × kg × %SCQ en 24 h (mitad en las primeras 8 h desde la quemadura); titular por diuresis 0,5 mL/kg/h. Evitar la sobrehidratación.'),L('Profilaxis antitetánica.',''),L('Sin antibiótico sistémico profiláctico.',''),L('Escarotomía','si es circunferencial con compromiso ventilatorio o vascular.')]),
B('far','Tratamiento',[
O('Ringer lactato (Parkland modificada)','cristaloide','2–4 mL/kg/%SCQ en 24 h','Mitad en 8 h. Ajustar por diuresis 0,5 mL/kg/h.',1,c=>'Ej. SCQ 20 %: '+fmt(c.w*2*20)+'–'+fmt(c.w*4*20)+' mL/24 h; primeras 8 h: '+fmt(c.w*20)+'–'+fmt(c.w*40)+' mL'),
O('Morfina','morfina','2–4 mg IV c/5–10 min hasta controlar el dolor','Vigilar la respiración.',1,'1 amp de 10 mg en 9 mL SF: 2–4 mL IV'),
O('Ketamina','ketamina','0,1–0,3 mg/kg IV para curaciones','Analgesia sin depresión respiratoria.',1,c=>fmt(c.w*0.2,1)+' mg IV lento'),
O('Toxoide tetánico','toxoide','0,5 mL IM si > 5 años de la última dosis','',0,'0,5 mL IM'),
O('Sulfadiazina de plata','sulfadiazina','Capa de 2–3 mm c/12–24 h','No en la cara. Espesor parcial profundo o total.',0,'Curación con capa fina y gasa'),
O('Omeprazol','omeprazol','40 mg IV/día en quemado mayor','Prevención de úlcera de estrés.',0,'1 fco de 40 mg IV/día'),
PCM]),
B('av','Pedir a enfermería que avise si',[L('Diuresis < 0,5 mL/kg/h','o > 1 mL/kg/h, disfonía o estridor, saturación en caída, confusión, miembro frío o pálido.')],1)],
consultorio:[B('amb','Quemadura menor ambulatoria',[N('Limpieza con agua y jabón neutro.',''),N('Ampollas:','dejar las chicas; drenar las grandes o las que se rompen.'),N('Curación:','gasa vaselinada o apósito y control a las 48 h.'),N('Dolor:','ibuprofeno o paracetamol.'),N('Derivar','si no epiteliza en 2 semanas.')])]},
err:['Hielo sobre la quemadura.','Contar el eritema en la SCQ.','Sobrehidratar (síndrome compartimental).','Retrasar la intubación en lesión inhalatoria.','No pensar en monóxido de carbono.']});

T.push({id:'herpes',t:'Herpes simple oral y genital',s:'Herpes simple',esp:'Dermatología',upd:'diciembre de 2026',src:['cdc-its'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Vesículas agrupadas sobre base eritematosa','que se ulceran y forman costra; ardor previo (pródromo).'),L('Primoinfección genital:','úlceras múltiples dolorosas, adenopatías inguinales, fiebre, disuria.'),L('Recurrencia:','más leve, menos de 7 días.'),H('Estudios'),L('PCR del raspado de la úlcera','(o cultivo) para confirmar el herpes genital.'),L('En herpes genital:','serologías de sífilis y VIH.'),H('Diagnóstico diferencial'),L('','Sífilis (úlcera indolora), chancroide, aftas, Behçet, erupción fija por fármacos, zóster.')]),
B('cls','Clasificación',[tb(['Cuadro','Tratamiento'],[['Primer episodio genital','7–10 días'],['Recurrencia','1–5 días, empezar en el pródromo'],['Recurrencias ≥ 6 por año','Supresivo continuo']])]),
B('ori','Orientaciones al prescriptor',[L('Empezar en las primeras 72 h','o mientras aparezcan lesiones nuevas.'),L('Herpes labial leve:','puede no requerir tratamiento.'),L('Avisar a la pareja;','preservativo y abstinencia con lesiones.'),L('Embarazo al término con lesiones:','cesárea.')]),
B('amb','Tratamiento',[
O('Aciclovir','aciclovir','Primer episodio: 400 mg VO c/8 h × 7–10 días. Recurrencia: 800 mg c/8 h × 2 días','Supresivo: 400 mg c/12 h.',0,'½ comp de 800 mg VO c/8 h'),
O('Valaciclovir','valaciclovir','Primer episodio: 1 g VO c/12 h × 7–10 días. Recurrencia: 500 mg c/12 h × 3 días','Supresivo: 500 mg–1 g/día. No está en IPS.',0),
O('Lidocaína tópica','lidocainatop','Sobre las lesiones antes de orinar','Alivio del dolor.',0,'Gel 2 % c/6–8 h'),
IBU,PCM]),
B('av','Derivar a guardia si',[L('Retención urinaria,','cefalea con rigidez de nuca, lesión ocular (dendrítica), herpes diseminado o inmunosupresión grave.')],1)]},
err:['Esperar al cultivo para tratar.','No pedir VIH y sífilis.','Corticoide tópico sobre el herpes.','No tratar la queratitis herpética como urgencia.']});

T.push({id:'constipacion',t:'Constipación',s:'Constipación',esp:'Gastroenterología',upd:'diciembre de 2026',src:['aga-cons'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica (Roma IV)'),L('≥ 2 de:','pujo, heces duras, sensación de evacuación incompleta u obstrucción, maniobras manuales, < 3 evacuaciones por semana; por ≥ 3 meses.'),H('Buscar causa secundaria'),L('Fármacos:','opioides, anticolinérgicos, hierro, calcio, bloqueantes cálcicos, antidepresivos tricíclicos.'),L('Metabólicas:','hipotiroidismo, hipercalcemia, hipopotasemia, diabetes.'),L('Neurológicas:','Parkinson, lesión medular.'),H('Signos de alarma: colonoscopía'),L('','≥ 45 años sin estudio previo, sangrado, anemia, pérdida de peso, inicio reciente en mayores, antecedentes familiares de cáncer colorrectal.'),H('Estudios'),L('Básicos:','hemograma, TSH, calcio, glucemia. Tacto rectal (impactación, disinergia).')]),
B('cls','Clasificación',[tb(['Tipo','Pista'],[['Tránsito normal','La más frecuente; responde a fibra'],['Tránsito lento','Pocas evacuaciones, falta de deseo'],['Defecatoria (disinergia)','Pujo, maniobras manuales; biofeedback'],['Secundaria','Fármaco o enfermedad']])]),
B('ori','Orientaciones al prescriptor',[L('Escalonar:','fibra, luego osmótico (polietilenglicol), luego estimulante (AGA-ACG 2023).'),L('Con opioides:','laxante desde el inicio.'),L('Impactación:','desimpactar antes de dar laxantes orales.')]),
B('amb','Tratamiento',[
N('Medidas:','25–30 g/día de fibra, 1,5–2 L de agua, actividad física, ir al baño tras el desayuno con los pies elevados.'),
O('Psyllium','psyllium','1 sobre 1–3 veces/día','Primer escalón.',0,'1 sobre en un vaso de agua, 2 veces/día'),
O('Polietilenglicol 3350','peg','17 g/día','De elección entre los osmóticos. No está en IPS.',0,'1 medida en 1 vaso de agua por día'),
O('Lactulosa','lactulosa','15–30 mL/día','Alternativa; más distensión.',0,'15 mL VO c/12–24 h'),
O('Bisacodilo','bisacodilo','5–10 mg VO a la noche','Rescate o con opioides.',0,'1–2 comp de 5 mg VO a la noche')]),
B('av','Derivar a guardia si',[L('Dolor abdominal','con distensión, vómitos y sin eliminar gases (obstrucción).')],1)]},
err:['No pedir colonoscopía con alarma.','Opioide sin laxante.','Laxante oral en impactación fecal.','No revisar la medicación.']});

T.push({id:'rinitis',t:'Rinitis alérgica',s:'Rinitis alérgica',esp:'Otorrinolaringología',upd:'diciembre de 2026',src:['aria'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Clínica'),L('Estornudos, rinorrea acuosa, prurito nasal y obstrucción;','a menudo con prurito ocular y lagrimeo.'),L('Mucosa pálida y edematosa;','pliegue nasal transverso, ojeras alérgicas.'),L('Preguntar por asma:','la mitad la tiene o la desarrolla.'),H('Estudios'),L('Prick test o IgE específica','si no responde al tratamiento o se plantea inmunoterapia.'),H('Diagnóstico diferencial'),L('','Rinitis viral, rinitis medicamentosa (descongestivos), vasomotora, sinusitis, pólipos (anosmia), desviación septal, cuerpo extraño (unilateral).')]),
B('cls','Clasificación',[tb(['ARIA','Criterio'],[['Intermitente','< 4 días/semana o < 4 semanas'],['Persistente','≥ 4 días/semana y ≥ 4 semanas'],['Leve','Sin afectar sueño, trabajo ni actividades'],['Moderada-grave','Afecta sueño, trabajo, estudio o actividades']])]),
B('ori','Orientaciones al prescriptor',[L('Corticoide intranasal:','el más eficaz, sobre todo con obstrucción (ARIA 2025).'),L('Antihistamínico oral de 2.ª generación:','en leve o intermitente.'),L('Evitar descongestivos nasales','> 5 días (rinitis medicamentosa) y antihistamínicos de 1.ª generación (sedación).'),L('Lavados con solución salina.','')]),
B('amb','Tratamiento',[
O('Fluticasona nasal','fluticasonan','2 disparos por narina/día','Efecto pleno en 1–2 semanas.',0,'2 disparos en cada narina por la mañana'),
O('Cetirizina','cetirizina','10 mg VO/día','',0,'1 comp de 10 mg VO por la noche'),
N('Lavado nasal','con solución fisiológica 1–2 veces/día.'),
N('Medidas:','control de ácaros (fundas, lavado a 60 °C), mascotas fuera del dormitorio.'),
N('Derivar a alergia','si no controla con tratamiento combinado (inmunoterapia).')])]},
err:['Descongestivo nasal por semanas.','Antihistamínico de 1.ª generación.','No preguntar por asma.','Usar el spray de forma intermitente.']});

T.push({id:'hpb',t:'Hiperplasia prostática y retención urinaria',s:'HPB y retención',esp:'Urología',upd:'diciembre de 2026',src:['aua-hpb'],nuevo:1,
sc:{guardia:[
B('dx','Retención urinaria aguda',[H('Clínica'),L('Imposibilidad de orinar,','dolor suprapúbico, globo vesical palpable.'),L('Ecografía:','residuo > 300 mL confirma.'),H('Causas'),L('','HPB, fármacos (anticolinérgicos, antihistamínicos, opioides, descongestivos), constipación, ITU o prostatitis, coágulos, lesión medular (buscar déficit neurológico).'),H('Estudios'),L('','Creatinina, electrolitos, orina completa.')]),
B('far','Tratamiento',[
N('Sondaje vesical inmediato','(Foley 16–18 Fr); si no pasa, no forzar: cistostomía por urología.'),
N('Hematuria ex vacuo e hipotensión','son posibles: vaciar por completo está permitido (no es necesario pinzar).'),
O('Tamsulosina','tamsulosina','0,4 mg VO/día','Iniciar con la sonda; retirar la sonda en 2–3 días (prueba sin sonda).',0,'1 cáps de 0,4 mg VO después de cenar'),
N('Suspender fármacos causantes','y tratar la constipación.')]),
B('av','Pedir a enfermería que avise si',[L('Diuresis > 200 mL/h','sostenida (poliuria posobstructiva), hematuria con coágulos o fiebre.')],1)],
consultorio:[
B('dx','Diagnóstico',[H('Síntomas del tracto urinario inferior'),L('De vaciado:','chorro débil, intermitencia, esfuerzo, goteo.'),L('De llenado:','urgencia, polaquiuria, nocturia.'),L('Cuantificar con el IPSS','(0–7 leve, 8–19 moderado, 20–35 grave).'),H('Estudios'),L('','Tacto rectal, orina completa, creatinina. PSA si la expectativa de vida es > 10 años y se decide en conjunto. Residuo posmiccional por ecografía.'),H('Diagnóstico diferencial'),L('','Cáncer de próstata, ITU o prostatitis, estrechez uretral, vejiga neurogénica, diabetes, poliuria nocturna (IC, diuréticos).')]),
B('cls','Clasificación',[tb(['IPSS','Conducta'],[['Leve (0–7)','Medidas y control'],['Moderado (8–19)','Alfabloqueante'],['Grave (20–35) o próstata > 30–40 mL','Alfabloqueante + inhibidor 5-alfa-reductasa'],['Complicada','Urología: retención, litiasis, hematuria, IRA, ITU recurrente']])]),
B('ori','Orientaciones al prescriptor',[L('Alfabloqueante de primera línea','(AUA 2023); efecto en días.'),L('Finasterida','solo con próstata agrandada; reduce progresión y cirugía, efecto a los 6 meses.'),L('PSA con finasterida:','multiplicar por 2.')]),
B('amb','Tratamiento',[
O('Tamsulosina','tamsulosina','0,4 mg VO/día','Hipotensión ortostática; avisar antes de cirugía de cataratas (iris flácido).',0,'1 cáps de 0,4 mg VO después de cenar'),
O('Finasterida','finasteride','5 mg VO/día','Próstata > 30–40 mL. No está en IPS.',0),
N('Medidas:','menos líquido de noche, menos cafeína y alcohol, doble micción, revisar diuréticos y anticolinérgicos.')])]},
err:['Forzar la sonda.','No buscar el fármaco que causó la retención.','Sacar la sonda sin alfabloqueante.','Olvidar ajustar el PSA con finasterida.']});
})();
