/* Dosis · tanda 14: ERC, anemia ferropénica, crisis suprarrenal, glucemia en internados */
(function(){const{L,N,H,O,C,B,P,fmt}=DZ;const T=DZ.TOPICS;
const tb=(h,r,n)=>({k:'tb',h,r,n:n||''});

T.push({id:'erc',t:'Enfermedad renal crónica',s:'ERC',esp:'Nefrología',upd:'diciembre de 2026',src:['kdigo-erc'],nuevo:1,calc:['clcr'],
sc:{consultorio:[
B('dx','Diagnóstico',[H('Definición (KDIGO)'),L('Filtrado < 60 mL/min/1,73 m² o daño renal','(albuminuria ≥ 30 mg/g, sedimento alterado, imagen anormal) por > 3 meses.'),H('Estudios'),L('','Creatinina con filtrado (CKD-EPI 2021), índice albúmina/creatinina en orina, orina completa, electrolitos, calcio, fósforo, PTH, hemograma, ferritina y saturación de transferrina, perfil lipídico, HbA1c, ecografía renal.'),H('Causas'),L('','Diabetes, HTA, glomerulopatías, poliquistosis, uropatía obstructiva, nefrotóxicos (AINE, litio).'),H('Derivar a nefrología'),L('','Filtrado < 30, albuminuria > 300 mg/g, caída del filtrado > 25 % o > 5 mL/año, hematuria glomerular, HTA resistente, K persistentemente alto, sospecha de causa genética.')]),
B('cls','Clasificación',[tb(['Estadio','Filtrado'],[['G1','≥ 90'],['G2','60–89'],['G3a','45–59'],['G3b','30–44'],['G4','15–29'],['G5','< 15']]),tb(['Albuminuria','mg/g'],[['A1','< 30'],['A2','30–300'],['A3','> 300']],'El riesgo depende de ambos: G3a A3 tiene más riesgo que G3b A1.')]),
B('ori','Orientaciones al prescriptor',[L('IECA o ARA2 a dosis máxima tolerada','si hay albuminuria (aceptar subida de creatinina < 30 %).'),L('iSGLT2 si el filtrado ≥ 20,','con o sin diabetes (KDIGO 2024).'),L('Estatina a todos ≥ 50 años.',''),L('PA objetivo PAS < 120 si se tolera.',''),L('Evitar AINE;','ajustar todas las dosis al filtrado.'),L('Diabetes:','agregar GLP-1 si no alcanza la meta; antagonista mineralocorticoide no esteroideo (finerenona) si persiste la albuminuria.')]),
B('amb','Tratamiento',[
O('Enalapril','enalapril','5–20 mg c/12 h (máxima tolerada)','Controlar creatinina y K a las 1–2 semanas.',0,'1 comp de 10 mg VO c/12 h'),
O('Losartán','losartan','50–100 mg/día','Si tos con IECA. No combinar con IECA.',0,'1 comp de 50 mg VO/día'),
O('Dapagliflozina','dapagliflozina','10 mg/día','Iniciar si filtrado ≥ 20–25.',0,'1 comp de 10 mg/día'),
O('Atorvastatina','atorvastatina','20 mg/día','',0,'½ comp de 40 mg a la noche'),
O('Sulfato ferroso','ferroso','1 cáps/día o días alternos','Si ferritina < 100 o saturación < 20 %.',0,'1 cáps de 200 mg en ayunas'),
O('Eritropoyetina','epo','50–100 UI/kg SC 1–3 veces/semana','Hb < 10 con hierro repleto; meta 10–11,5.',0,c=>fmt(c.w*50)+' UI SC'),
O('Sevelamer','sevelamer','800 mg con cada comida','Fósforo alto pese a dieta.',0,'1 comp de 800 mg con cada comida'),
N('Bicarbonato de sodio VO','si el bicarbonato sérico < 18 mEq/L.'),
N('Dieta:','sal < 2 g de sodio/día, proteínas 0,8 g/kg/día; restringir potasio y fósforo según laboratorio.'),
N('Vacunas:','hepatitis B, gripe, neumococo.')])]},
err:['No pedir albuminuria.','Suspender el IECA por una subida leve de creatinina.','AINE en ERC.','No ajustar dosis.','Derivar tarde a nefrología.']});

T.push({id:'anemia',t:'Anemia ferropénica',s:'Anemia ferropénica',esp:'Hematología',upd:'diciembre de 2026',src:['bsg-ida'],nuevo:1,
sc:{consultorio:[
B('dx','Diagnóstico',[H('Laboratorio'),L('Anemia (Hb < 13 en hombres, < 12 en mujeres)','microcítica e hipocrómica, ancho de distribución eritrocitaria alto.'),L('Ferritina < 30 ng/mL','confirma (< 100 si hay inflamación); saturación de transferrina < 20 %.'),H('Buscar la causa siempre'),L('Mujer premenopáusica:','menstruaciones abundantes, embarazo, dieta; estudiar si hay síntomas digestivos o > 50 años.'),L('Hombre y mujer posmenopáusica:','endoscopía alta y colonoscopía (cáncer colorrectal o gástrico en ≈ 10 %).'),L('Además:','anticuerpos de celiaquía, orina completa (hematuria), H. pylori, parasitosis (uncinarias), AINE.'),H('Diagnóstico diferencial'),L('','Talasemia menor (microcitosis con ferritina normal, glóbulos rojos altos), anemia de enfermedad crónica, anemia sideroblástica.')]),
B('cls','Clasificación',[tb(['Gravedad','Hb (g/dL)','Conducta'],[['Leve','10–12','Hierro oral'],['Moderada','8–10','Hierro oral o IV'],['Grave','< 8 o síntomas','Evaluar transfusión según clínica; hierro IV']])]),
B('ori','Orientaciones al prescriptor',[L('Hierro oral en días alternos','se absorbe igual y se tolera mejor (BSG 2021).'),L('Esperar suba de Hb ≥ 1 g/dL en 2–4 semanas;','si no, revisar adherencia, malabsorción o pérdida continua.'),L('Hierro IV si:','intolerancia, malabsorción (celiaquía, bariátrica), ERC, IC, embarazo avanzado o necesidad de reposición rápida.'),L('Continuar 3 meses después de normalizar la Hb','para llenar depósitos.'),L('Transfundir solo con Hb < 7 (< 8 en cardiópatas) o inestabilidad.','')]),
B('amb','Tratamiento',[
O('Sulfato ferroso','ferroso','1 cáps (65 mg de hierro) en días alternos, en ayunas','Con jugo de naranja; lejos de té, café y lácteos.',0,'1 cáps de 200 mg en ayunas, día por medio'),
O('Hierro sacarato IV','hierroiv','200 mg por dosis, hasta 3 veces/semana','Déficit total ≈ peso × (15 − Hb) × 2,4 + 500 mg.',1,c=>'Déficit con Hb 9: ≈ '+fmt(c.w*(15-9)*2.4+500)+' mg (en dosis de 200 mg)'),
O('Ácido fólico','folico','5 mg/día','Si hay déficit asociado.',0,'½ comp de 10 mg/día'),
N('Controles:','hemograma a las 4 semanas, ferritina a los 3 meses.')])]},
err:['No buscar la causa en hombres y posmenopáusicas.','Tratar talasemia con hierro.','Suspender el hierro al normalizar la Hb.','Transfundir con Hb 8 sin síntomas.']});

T.push({id:'suprarrenal',t:'Crisis suprarrenal',s:'Crisis suprarrenal',esp:'Endocrinología',upd:'diciembre de 2026',src:['es-ai'],nuevo:1,
sc:{guardia:[
B('dx','Diagnóstico',[H('Sospechar'),L('Shock que no responde a líquidos ni vasopresores,','con vómitos, dolor abdominal, fiebre, confusión.'),L('Contexto:','uso de corticoides suspendidos bruscamente (la causa más frecuente), Addison conocido, infección o cirugía en insuficiente suprarrenal, hemorragia suprarrenal (anticoagulados, sepsis meningocócica), apoplejía hipofisaria.'),L('Laboratorio:','hiponatremia, hiperpotasemia (primaria), hipoglucemia, eosinofilia, hipercalcemia.'),H('Estudios'),L('Extraer cortisol y ACTH','antes de la hidrocortisona, pero no esperar el resultado.'),H('Diagnóstico diferencial'),L('','Shock séptico, cardiogénico, hipovolémico; abdomen agudo.')]),
B('ori','Orientaciones al prescriptor',[L('Hidrocortisona 100 mg IV ya,','sin esperar laboratorio.'),L('La hidrocortisona en dosis ≥ 50 mg/día','ya cubre el efecto mineralocorticoide.'),L('Buscar y tratar el desencadenante.',''),L('Al alta:','educar en dosis de estrés (duplicar o triplicar en fiebre), tarjeta de alerta y ampolla de emergencia.')]),
B('far','Tratamiento',[
O('Hidrocortisona','hidrocortisona','100 mg IV en bolo, luego 200 mg/día (50 mg c/6 h o infusión)','Bajar a dosis de mantenimiento en 1–3 días.',1,'1 fco de 100 mg IV ahora; luego 50 mg IV c/6 h'),
O('Solución fisiológica 0,9 %','cristaloide','1.000 mL en la primera hora, luego según volemia','',0,'SF 1.000 mL IV en 1 h'),
O('Dextrosa','dextrosa','Si glucemia < 70','',0,'D50 % 50 mL IV o D10 %'),
N('Mantenimiento:','hidrocortisona 15–25 mg/día VO en 2–3 tomas + fludrocortisona 0,05–0,2 mg/día en la primaria.')]),
B('av','Pedir a enfermería que avise si',[L('PAS < 90','pese a la hidrocortisona, glucemia < 70, Na < 130 o K > 5,5.')],1)],
consultorio:[B('amb','Insuficiencia suprarrenal crónica',[
O('Hidrocortisona VO','hidrocortisona','15–25 mg/día en 2–3 tomas (⅔ a la mañana)','En IPS solo hay presentación IV: verificar disponibilidad oral.',0),
O('Fludrocortisona','fludrocortisona','0,05–0,2 mg/día','Solo en la primaria. No está en IPS.',0),
N('Dosis de estrés:','enfermedad con fiebre: doblar o triplicar; vómitos: hidrocortisona IM o IV y consultar.')])]},
err:['Esperar el cortisol para tratar.','Dexametasona en vez de hidrocortisona en la crisis (sin efecto mineralocorticoide).','No educar en dosis de estrés.','Suspender corticoides crónicos de golpe.']});

T.push({id:'glucosala',t:'Hiperglucemia en el paciente internado',s:'Glucemia en sala',esp:'Endocrinología',upd:'diciembre de 2026',src:['ada-hosp'],nuevo:1,
sc:{sala:[
B('dx','Evaluación',[H('Al ingreso'),L('Glucemia capilar y HbA1c','a todo diabético o con glucemia > 140 mg/dL.'),L('Revisar:','tipo de diabetes, tratamiento previo, dieta (ayuno, enteral, oral), corticoides, función renal.'),H('Metas (ADA)'),L('Glucemia 140–180 mg/dL','en la mayoría; evitar < 100. Hipoglucemia < 70 obliga a revisar el esquema.')]),
B('cls','Clasificación',[tb(['Situación','Esquema'],[['Come bien','Basal + prandial + corrección'],['Come poco o ayuno','Basal (reducida) + corrección'],['Solo hiperglucemia leve (< 200) sin insulina previa','Corrección sola, pasar a basal si 2 valores > 180'],['Crítico o CAD/EHH','Insulina IV en infusión']])]),
B('ori','Orientaciones al prescriptor',[L('No usar solo escala de corrección','("sliding scale") en un diabético con insulina previa ni de forma prolongada.'),L('Suspender metformina y orales','al ingreso en el agudo (contraste, sepsis, IRA); iSGLT2: suspender 3 días antes de cirugía.'),L('Dosis total inicial:','0,3–0,5 UI/kg/día; la mitad basal y la mitad prandial. 0,2–0,3 en ancianos, ERC o ayuno.'),L('Corticoides:','la glucemia sube por la tarde: NPH a la mañana junto al corticoide.'),L('Titular cada día','según el perfil.')]),
B('far','Tratamiento',[
O('Insulina glargina (basal)','glargina','0,15–0,25 UI/kg/día','La mitad de la dosis total.',1,c=>fmt(c.w*0.2)+' UI SC/día (0,2 UI/kg)'),
O('Insulina NPH (basal)','nph','0,15–0,25 UI/kg/día en 2 dosis (⅔ mañana, ⅓ noche)','Si no hay glargina.',1,c=>fmt(c.w*0.2*2/3)+' UI a las 8 h + '+fmt(c.w*0.2/3)+' UI a las 22 h'),
O('Insulina regular (prandial)','insulina','0,05–0,1 UI/kg 30 min antes de cada comida','Omitir si no come.',1,c=>fmt(c.w*0.05)+'–'+fmt(c.w*0.1)+' UI SC antes de cada comida'),
N('Corrección (además de la prandial):','150–200: +1–2 UI; 201–250: +2–4; 251–300: +4–6; 301–350: +6–8; > 350: +8–10 y avisar.'),
N('Hipoglucemia < 70:','si come: 15 g de azúcar VO y repetir a los 15 min; si no: dextrosa 50 % 25 mL IV.')]),
B('pl','Planilla',[P([
['Dieta','Para diabético, fraccionada, con horarios fijos.'],
['Control de signos vitales','Glucemia capilar antes de cada comida y a las 22 h (c/6 h si ayuno).'],
['Medicación',['Insulina basal según peso.','Insulina regular prandial antes de las comidas.','Corrección según escala.']],
['Cuidados de enfermería','Coordinar la insulina con la bandeja; no aplicar prandial si no come.'],
['Avisar a guardia si','Glucemia < 70 o > 350, vómitos, ayuno no previsto.']])])]},
err:['Solo escala de corrección en un diabético insulinizado.','Mantener metformina en el agudo grave.','Prandial sin que el paciente coma.','No ajustar por corticoides.']});
})();
