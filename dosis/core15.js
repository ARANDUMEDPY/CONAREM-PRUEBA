/* Dosis · fármacos y fuentes de la tanda 15 (sala) */
(function(){const{IPS,F,SRC}=DZ;
Object.assign(IPS,{
vancovo:{n:'Vancomicina oral',p:[['Usar el vial de 500 mg por vía oral (preparación)','Hosp']]},
protamina:{n:'Protamina',p:[['1.000 UI/mL inyectable','Hosp']]},
colistina:{n:'Colistina',p:[['100 mg inyectable (protocolo)','Restr']]}
});
Object.assign(F,{
vancovo:{cl:'Glucopéptido por vía oral (no se absorbe).',d:'C. difficile: 125 mg VO c/6 h × 10 días; fulminante 500 mg c/6 h.',dil:'Reconstituir el vial de 500 mg en 10 mL de agua: 1 mL = 50 mg; tomar 2,5 mL (125 mg) mezclado con jugo.',r:'Sin ajuste (no se absorbe).',h:'Sin ajuste.',e:'Segura.',i:'Solo sirve para C. difficile por vía oral; IV no llega al colon.'},
protamina:{cl:'Antagonista de la heparina.',d:'1 mg por cada 100 UI de heparina de las últimas 2–3 h (máx 50 mg). Enoxaparina < 8 h: 1 mg por cada mg.',dil:'Lento, en 10 min.',r:'—',h:'—',e:'—',i:'Hipotensión, anafilaxia (alérgicos al pescado, diabéticos con NPH). Revierte parcialmente la enoxaparina.'},
colistina:{cl:'Polimixina.',d:'Carga 9 MUI (≈ 300 mg de colistina base) IV, luego 4,5 MUI c/12 h, según protocolo e infectología.',r:'Ajustar al filtrado.',h:'Sin ajuste.',e:'Evitar.',i:'Nefrotoxicidad y neurotoxicidad. Uso restringido a gramnegativos multirresistentes.'}
});
Object.assign(SRC,{
'ash-tev':['Schünemann HJ, et al. ASH 2018 guidelines for management of venous thromboembolism: prophylaxis for hospitalized and nonhospitalized medical patients. Blood Adv. 2018;2(22):3198–3225.','https://doi.org/10.1182/bloodadvances.2018022954'],
'accp-periop':['Douketis JD, et al. Perioperative Management of Antithrombotic Therapy: An American College of Chest Physicians Clinical Practice Guideline. Chest. 2022;162(5):e207–e243.','https://doi.org/10.1016/j.chest.2022.08.004'],
'idsa-nih':['Kalil AC, et al. Management of Adults With Hospital-acquired and Ventilator-associated Pneumonia: 2016 IDSA/ATS Guidelines. Clin Infect Dis. 2016;63(5):e61–e111.','https://doi.org/10.1093/cid/ciw353'],
'idsa-cdi':['Johnson S, et al. Clinical Practice Guideline by IDSA and SHEA: 2021 Focused Update on Management of Clostridioides difficile Infection in Adults. Clin Infect Dis. 2021;73(5):e1029–e1044.','https://doi.org/10.1093/cid/ciab549'],
'sccm-fiebre':['O\'Grady NP, et al. Guidelines for Evaluation of New Fever in Adult Patients in the ICU (SCCM/IDSA). Crit Care Med. 2023;51(11):1570–1586.','https://doi.org/10.1097/CCM.0000000000005953'],
'idsa-cvc':['Mermel LA, et al. Clinical Practice Guidelines for the Diagnosis and Management of Intravascular Catheter-Related Infection: 2009 Update by IDSA. Clin Infect Dis. 2009;49(1):1–45.','https://doi.org/10.1086/599376']
});
})();
