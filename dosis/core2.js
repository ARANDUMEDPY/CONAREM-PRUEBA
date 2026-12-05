/* Dosis · fármacos y fuentes de la tanda 1 */
(function(){const{IPS,F,SRC}=DZ;
Object.assign(IPS,{
ampicilina:{n:'Ampicilina',p:[['1 g inyectable','Hosp']]},
adenosina:{n:'Adenosina',p:[['6 mg/2 mL ampolla','Restr']]},
dexametasona:{n:'Dexametasona',p:[['Inyectable (verificar concentración)','Amb'],['8 mg comprimido','Restr']]},
aciclovir:{n:'Aciclovir',p:[['250 mg inyectable','Protoc'],['800 mg comprimido','Restr']]},
dopamina:{n:'Dopamina',p:[['200 mg/5 mL (40 mg/mL) ampolla','Hosp']]},
rivaroxaban:{n:'Rivaroxabán',p:[]},
esmolol:{n:'Esmolol',p:[]},
verapamilo:{n:'Verapamilo',p:[]},
procainamida:{n:'Procainamida',p:[]},
nacl:{n:'Cloruro de sodio hipertónico',p:[['Ampolla (licitación 16/23; confirmar concentración)','Sueros']]},
desmopresina:{n:'Desmopresina',p:[['10 mcg/dosis aerosol nasal; 120 mcg sublingual (no IV)','Restr']]},
fondaparinux:{n:'Fondaparinux',p:[]}
});
Object.assign(F,{
ampicilina:{cl:'Aminopenicilina.',d:'Meningitis (Listeria): 2 g IV c/4 h.',dil:'En 100 mL SF en 30 min.',r:'ClCr 10–50: c/6–8 h; < 10: c/12 h.',h:'Sin ajuste.',e:'Segura.',i:'Exantema con alopurinol o mononucleosis.'},
adenosina:{cl:'Antiarrítmico de acción ultracorta (bloquea el nodo AV).',d:'6 mg IV en bolo rápido; si no revierte, 12 mg.',dil:'Sin diluir, por vía proximal (antecubital), seguido de 20 mL de SF a chorro y elevando el brazo.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Puede usarse.',i:'Avisar al paciente: sensación de muerte inminente por segundos. Reducir a 3 mg con dipiridamol, carbamazepina o vía central. Evitar en asma grave y en FA preexcitada.'},
dexametasona:{cl:'Corticoide.',d:'Meningitis: 10 mg IV c/6 h × 4 días, con o antes de la 1.ª dosis de antibiótico.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Hiperglucemia. Reduce la penetración de la vancomicina en el LCR.'},
aciclovir:{cl:'Antiviral.',d:'Encefalitis herpética: 10 mg/kg IV c/8 h × 14–21 días.',dil:'En 100–250 mL SF en 1 h (máx 7 mg/mL).',r:'ClCr 25–50: c/12 h; 10–25: c/24 h. Hidratar bien.',h:'Sin ajuste.',e:'Puede usarse.',i:'Nefrotoxicidad por cristales: hidratar.'},
dopamina:{cl:'Catecolamina (dosis dependiente).',d:'Bradicardia: 5–20 mcg/kg/min.',dil:'400 mg (2 amp de 200 mg) en 250 mL D5 % o SF = 1.600 mcg/mL.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Taquiarritmias; necrosis si se extravasa.'},
rivaroxaban:{cl:'Anticoagulante oral, anti-Xa.',d:'TEV: 15 mg c/12 h × 21 días, luego 20 mg/día. Con la comida.',r:'Evitar si ClCr < 15; precaución 15–29.',h:'Evitar en Child B–C.',e:'Contraindicado.',i:'Inhibidores e inductores fuertes de CYP3A4 y P-gp.'},
esmolol:{cl:'Betabloqueante IV de acción ultracorta.',d:'500 mcg/kg en 1 min, luego 50–300 mcg/kg/min.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Hipotensión, bradicardia.'},
verapamilo:{cl:'Calcioantagonista no dihidropiridínico.',d:'5–10 mg IV en 2 min.',r:'Sin ajuste.',h:'Reducir.',e:'Evitar.',i:'Contraindicado en FEVI baja, FA preexcitada y taquicardia de QRS ancho.'},
procainamida:{cl:'Antiarrítmico clase Ia.',d:'20–50 mg/min IV hasta máx 17 mg/kg; luego 1–4 mg/min.',r:'Reducir.',h:'Reducir.',e:'Usar si es necesario.',i:'Evitar con QT largo o insuficiencia cardíaca.'},
nacl:{cl:'Solución salina hipertónica.',d:'Hiponatremia grave: NaCl 3 % 150 mL en 20 min, hasta 3 veces.',dil:'NaCl 3 % a partir de ampollas al 20 %: 55 mL de NaCl 20 % + 445 mL de SF = 500 mL al 3 %.',r:'Riesgo de sobrecarga.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'No subir el Na más de 10 mEq/L en 24 h (8 si hay alto riesgo de desmielinización).'},
desmopresina:{cl:'Análogo de la vasopresina.',d:'Rescate por sobrecorrección de Na: 2 mcg IV o SC (no hay IV en IPS).',r:'Sin ajuste.',h:'Sin ajuste.',e:'Puede usarse.',i:'Hiponatremia.'},
fondaparinux:{cl:'Anticoagulante anti-Xa SC.',d:'SCA sin ST: 2,5 mg SC c/24 h.',r:'Evitar si ClCr < 20.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Durante el cateterismo agregar heparina no fraccionada.'}
});
Object.assign(SRC,{
'aha-tep':['Creager MA, et al. 2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults. J Am Coll Cardiol. 2026;87(13):1626–1710.','https://doi.org/10.1016/j.jacc.2025.11.005'],
'esc-tep':['Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J. 2020;41(4):543–603.','https://doi.org/10.1093/eurheartj/ehz405'],
'ash-tev':['Ortel TL, et al. American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of DVT and PE. Blood Adv. 2020;4(19):4693–4738.','https://doi.org/10.1182/bloodadvances.2020001830'],
'aha-als':['Wigginton JG, et al. Part 9: Adult Advanced Life Support: 2025 AHA Guidelines for CPR and ECC. Circulation. 2025;152(16 Suppl 2):S538–S577.','https://doi.org/10.1161/CIR.0000000000001376'],
'esc-tsv':['Brugada J, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655–720.','https://doi.org/10.1093/eurheartj/ehz467'],
'esc-mp':['Glikson M, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427–3520.','https://doi.org/10.1093/eurheartj/ehab364'],
'esc-aorta':['Mazzolai L, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36):3538–3700.','https://doi.org/10.1093/eurheartj/ehae179'],
'escmid-men':['van de Beek D, et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect. 2016;22(Suppl 3):S37–S62.','https://doi.org/10.1016/j.cmi.2016.01.007'],
'eu-hiponat':['Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol. 2014;170(3):G1–G47.','https://doi.org/10.1530/EJE-13-1020'],
'jama-hiponat':['Adrogué HJ, Tucker BM, Madias NE. Diagnosis and Management of Hyponatremia: A Review. JAMA. 2022;328(3):280–291.','https://doi.org/10.1001/jama.2022.11176']
});
})();
