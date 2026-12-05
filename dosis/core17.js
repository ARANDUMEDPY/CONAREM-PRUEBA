/* Dosis · fármacos y fuentes de la tanda 17 (consultorio: hígado, VIH, hueso, peso, tabaco, ánimo, sueño, edemas) */
(function(){const{IPS,F,SRC}=DZ;
Object.assign(IPS,{
alendronato:{n:'Alendronato',p:[['70 mg comprimido','Restr']]},
calciod:{n:'Calcio carbonato + vitamina D3',p:[['500 mg de calcio elemental + 400 UI, comprimido masticable','Amb']]},
liraglutida:{n:'Liraglutida',p:[['6 mg/mL pluma precargada SC','Protoc']]},
nicotina:{n:'Nicotina (parche, chicle)',p:[]},
vareniclina:{n:'Vareniclina',p:[]},
bupropion:{n:'Bupropión',p:[]},
sertralina:{n:'Sertralina',p:[]},
escitalopram:{n:'Escitalopram',p:[]},
fluoxetina:{n:'Fluoxetina',p:[['20 mg comprimido','Restr']]},
venlafaxina:{n:'Venlafaxina',p:[['75 mg comprimido','Restr']]},
mirtazapina:{n:'Mirtazapina',p:[]},
amitriptilina:{n:'Amitriptilina',p:[['25 mg comprimido','Restr']]},
trazodona:{n:'Trazodona',p:[['50 mg comprimido','Restr']]},
zolpidem:{n:'Zolpidem',p:[['10 mg comprimido','Restr']]},
arvtx:{n:'Antirretrovirales (tratamiento de VIH)',p:null},
antivhb:{n:'Tenofovir o entecavir (hepatitis B)',p:null},
antivhc:{n:'Antivirales de acción directa (hepatitis C)',p:null}
});
Object.assign(F,{
alendronato:{cl:'Bisfosfonato oral.',d:'70 mg VO una vez por semana × 5 años; reevaluar.',dil:'En ayunas, con un vaso de agua, de pie o sentado 30 min, sin otra comida ni fármaco.',r:'No usar si ClCr < 35.',h:'Sin ajuste.',e:'Contraindicado.',i:'Esofagitis; corregir la hipocalcemia y la vitamina D antes. Raros: osteonecrosis de mandíbula, fractura atípica de fémur.'},
calciod:{cl:'Suplemento de calcio y vitamina D.',d:'1 comp c/12–24 h según el calcio de la dieta (meta: 1.000–1.200 mg/día sumando dieta).',r:'Precaución si hay litiasis o hipercalcemia.',h:'Sin ajuste.',e:'Seguro.',i:'Constipación. Separar 2–4 h de levotiroxina, hierro, quinolonas y tetraciclinas.'},
liraglutida:{cl:'Agonista del receptor de GLP-1.',d:'Obesidad: 0,6 mg SC/día y subir 0,6 mg por semana hasta 3 mg/día. Diabetes: hasta 1,8 mg/día.',r:'Sin ajuste; evitar si hay deshidratación.',h:'Sin ajuste.',e:'Contraindicada; suspender 2 meses antes de buscar embarazo.',i:'Náuseas, vómitos, colelitiasis, pancreatitis. Contraindicada con antecedente de carcinoma medular de tiroides o MEN 2.'},
nicotina:{cl:'Terapia de reemplazo nicotínico.',d:'Parche 21 mg/día si fuma > 10 cig/día (14 mg si fuma menos) × 6 semanas, luego 14 y 7 mg × 2 semanas cada uno. Chicle o pastilla 2–4 mg a demanda (máx 20/día).',r:'Sin ajuste.',h:'Sin ajuste.',e:'Mejor que fumar si la conducta no alcanza.',i:'Irritación de la piel, sueños vívidos (sacar el parche de noche). Segura en cardiopatía estable.'},
vareniclina:{cl:'Agonista parcial del receptor nicotínico.',d:'0,5 mg/día × 3 días, 0,5 mg c/12 h × 4 días, luego 1 mg c/12 h × 12 semanas. Fijar el día D en la 2.ª semana.',r:'ClCr < 30: máx 0,5 mg c/12 h.',h:'Sin ajuste.',e:'Evitar.',i:'Náuseas (tomar con comida), sueños vívidos. Sin aumento de eventos psiquiátricos graves (EAGLES).'},
bupropion:{cl:'Antidepresivo (inhibe la recaptación de dopamina y noradrenalina).',d:'Tabaquismo o depresión: 150 mg/día × 3 días, luego 150 mg c/12 h (liberación prolongada).',r:'Reducir en ERC moderada a grave.',h:'Reducir.',e:'Usar si es necesario.',i:'Contraindicado con convulsiones, bulimia o anorexia, abstinencia de alcohol o benzodiacepinas. Insomnio.'},
sertralina:{cl:'ISRS.',d:'50 mg/día; subir de a 50 mg c/2–4 semanas hasta 200 mg.',r:'Sin ajuste.',h:'Reducir.',e:'Uno de los más usados en el embarazo y la lactancia.',i:'Náuseas, diarrea, disfunción sexual, hiponatremia en ancianos, sangrado con AINE o anticoagulantes.'},
escitalopram:{cl:'ISRS.',d:'10 mg/día; máx 20 mg (10 mg en > 65 años).',r:'Precaución si ClCr < 30.',h:'Máx 10 mg.',e:'Usar si es necesario.',i:'Prolonga el QT (dosis dependiente). Hiponatremia en ancianos.'},
fluoxetina:{cl:'ISRS de vida media larga.',d:'20 mg/día por la mañana; subir hasta 40–60 mg.',r:'Sin ajuste.',h:'Reducir o espaciar.',e:'Usar si es necesario.',i:'Inhibe CYP2D6 (interacciones con tamoxifeno, betabloqueantes). Insomnio, inquietud. Se puede suspender sin descenso.'},
venlafaxina:{cl:'IRSN.',d:'75 mg/día con comida; subir hasta 150–225 mg.',r:'Reducir 25–50 % si ClCr < 30.',h:'Reducir 50 %.',e:'Usar si es necesario.',i:'Sube la PA en dosis altas. Síndrome de discontinuación marcado: bajar de a poco.'},
mirtazapina:{cl:'Antidepresivo noradrenérgico y serotoninérgico específico.',d:'15 mg a la noche; subir hasta 45 mg.',r:'Reducir si ClCr < 40.',h:'Reducir.',e:'Usar si es necesario.',i:'Sedación y aumento de peso (útil si hay insomnio o poco apetito). Rara agranulocitosis.'},
amitriptilina:{cl:'Antidepresivo tricíclico.',d:'Dolor o insomnio: 10–25 mg a la noche. Depresión: 75–150 mg/día (ya no es de primera línea).',r:'Sin ajuste.',h:'Reducir.',e:'Evitar.',i:'Anticolinérgico: evitar en ancianos, glaucoma, HPB, arritmias. Letal en sobredosis.'},
trazodona:{cl:'Antidepresivo (antagonista 5-HT2).',d:'Insomnio: 25–50 mg a la noche (uso fuera de indicación). Depresión: 150–300 mg/día.',r:'Sin ajuste.',h:'Precaución.',e:'Usar si es necesario.',i:'Hipotensión ortostática, mareo, priapismo (raro). La AASM no la recomienda para insomnio por falta de evidencia.'},
zolpidem:{cl:'Hipnótico no benzodiacepínico.',d:'5 mg a la noche (mujeres y > 65 años); 10 mg en hombres jóvenes. Usar ≤ 4 semanas.',r:'Sin ajuste.',h:'Máx 5 mg; evitar en cirrosis grave.',e:'Evitar.',i:'Conductas complejas del sueño (manejar, comer dormido): suspender. Caídas, somnolencia al día siguiente.'},
arvtx:{cl:'Antirretrovirales (programa del Ministerio).',d:'Inicial preferido: dolutegravir 50 mg + tenofovir + lamivudina o emtricitabina, 1 vez al día (o bictegravir/emtricitabina/tenofovir alafenamida).',r:'Tenofovir disoproxil: evitar o ajustar si ClCr < 60; alafenamida hasta ClCr 30.',h:'Sin ajuste en Child A–B.',e:'Dolutegravir es de elección.',i:'Separar el dolutegravir 2 h antes o 6 h después de calcio, hierro, magnesio y antiácidos. Rifampicina: dolutegravir c/12 h.'},
antivhb:{cl:'Análogos de nucleós(t)idos (programa del Ministerio, verificar).',d:'Tenofovir disoproxil 300 mg/día o entecavir 0,5 mg/día en ayunas (1 mg si hubo lamivudina o hay cirrosis descompensada). Tenofovir alafenamida 25 mg/día como alternativa.',r:'Ajustar por ClCr (TDF y entecavir).',h:'Sin ajuste.',e:'Tenofovir disoproxil es el de elección en el embarazo.',i:'No suspender sin control: riesgo de reactivación grave. TDF: función renal y hueso.'},
antivhc:{cl:'Antivirales de acción directa (programa del Ministerio, verificar).',d:'Sofosbuvir/velpatasvir 400/100 mg/día × 12 semanas, o glecaprevir/pibrentasvir 300/120 mg (3 comp) con comida × 8 semanas.',r:'Sin ajuste (ambos).',h:'Glecaprevir/pibrentasvir contraindicado en Child B–C.',e:'No hay datos suficientes: diferir.',i:'Interacciones: amiodarona (bradicardia grave con sofosbuvir), IBP (velpatasvir), rifampicina, anticonvulsivantes, estatinas. Revisar todas antes.'}
});
Object.assign(SRC,{
'easl-cirr':['European Association for the Study of the Liver. EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis. J Hepatol. 2018;69(2):406–460.','https://doi.org/10.1016/j.jhep.2018.03.024'],
'ias-vih':['Gandhi RT, et al. Antiretroviral Drugs for Treatment and Prevention of HIV in Adults: 2024 Recommendations of the International Antiviral Society-USA Panel. JAMA. 2025;333(7):609–628.','https://doi.org/10.1001/jama.2024.24543'],
'easl-vhb':['European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of hepatitis B virus infection. J Hepatol. 2025;83(2):502–583.','https://doi.org/10.1016/j.jhep.2025.03.018'],
'oms-vhb':['Wong GLH, et al. The 2024 updated WHO guidelines for the prevention and management of chronic hepatitis B: Main changes and potential implications. J Hepatol. 2025;82(5):918–925.','https://doi.org/10.1016/j.jhep.2024.12.004'],
'aasld-vhc':['Bhattacharya D, et al. Hepatitis C Guidance 2023 Update: AASLD-IDSA Recommendations for Testing, Managing, and Treating Hepatitis C Virus Infection. Clin Infect Dis. 2023 (publicado en línea).','https://doi.org/10.1093/cid/ciad319'],
'aace-op':['Camacho PM, et al. AACE/ACE Clinical Practice Guidelines for the Diagnosis and Treatment of Postmenopausal Osteoporosis—2020 Update. Endocr Pract. 2020;26(Suppl 1):1–46.','https://doi.org/10.4158/GL-2020-0524SUPPL'],
'cmaj-obes':['Pedersen SD, et al. Pharmacotherapy for obesity management in adults: 2025 clinical practice guideline update. CMAJ. 2025;197(27):E797–E809.','https://doi.org/10.1503/cmaj.250502'],
'ats-tab':['Leone FT, et al. Initiating Pharmacologic Treatment in Tobacco-Dependent Adults. An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2020;202(2):e5–e31.','https://doi.org/10.1164/rccm.202005-1982ST'],
'canmat':['Lam RW, et al. CANMAT 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder in Adults. Can J Psychiatry. 2024;69(9):641–687.','https://doi.org/10.1177/07067437241245384'],
'acp-ins':['Qaseem A, et al. Management of Chronic Insomnia Disorder in Adults: A Clinical Practice Guideline From the American College of Physicians. Ann Intern Med. 2016;165(2):125–133.','https://doi.org/10.7326/M15-2175'],
'aasm-ins':['Sateia MJ, et al. Clinical Practice Guideline for the Pharmacologic Treatment of Chronic Insomnia in Adults: An AASM Clinical Practice Guideline. J Clin Sleep Med. 2017;13(2):307–349.','https://doi.org/10.5664/jcsm.6470'],
'kdigo-gn':['KDIGO Glomerular Diseases Work Group. KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int. 2021;100(4S):S1–S276.','https://doi.org/10.1016/j.kint.2021.05.021']
});
})();
