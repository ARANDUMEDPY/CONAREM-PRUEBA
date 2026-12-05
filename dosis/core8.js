/* Dosis · fármacos y fuentes de la tanda 8 (herramientas de guardia) */
(function(){const{IPS,F,SRC}=DZ;
Object.assign(IPS,{
fentanilo:{n:'Fentanilo',p:[['Inyectable (habitual 50 mcg/mL; verificar)','Hosp']]},
ketamina:{n:'Ketamina',p:[['50 mg/mL, vial de 10 mL','Hosp']]},
dexmedetomidina:{n:'Dexmedetomidina',p:[['100 mcg/mL','Restr']]},
etomidato:{n:'Etomidato',p:[]},
rocuronio:{n:'Rocuronio',p:[]},
succinilcolina:{n:'Succinilcolina',p:[]},
atracurio:{n:'Atracurio',p:[['10 mg/mL','Hosp']]},
cisatracurio:{n:'Cisatracurio',p:[['2 mg/mL','Restr']]},
gr:{n:'Glóbulos rojos concentrados',p:null},
plaquetas:{n:'Concentrado de plaquetas',p:null},
pfc:{n:'Plasma fresco congelado',p:null},
crio:{n:'Crioprecipitado',p:null}
});
Object.assign(F,{
fentanilo:{cl:'Opioide potente de acción corta.',d:'Analgesia: 0,5–1 mcg/kg IV; infusión 0,5–2 mcg/kg/h.',dil:'Infusión habitual: 1.000 mcg en 100 mL SF = 10 mcg/mL (verificar la concentración de la ampolla).',r:'Sin ajuste (sin metabolitos activos).',h:'Reducir.',e:'Usar si es necesario.',i:'Rigidez torácica en bolo rápido; depresión respiratoria.'},
ketamina:{cl:'Anestésico disociativo.',d:'Inducción: 1–2 mg/kg IV. Analgesia: 0,1–0,3 mg/kg IV. Sedación: 0,5–2 mg/kg/h.',r:'Sin ajuste.',h:'Reducir.',e:'Usar si es necesario.',i:'Mantiene la PA y la respiración; puede dar alucinaciones al despertar e hipersalivación.'},
dexmedetomidina:{cl:'Agonista alfa-2 sedante.',d:'0,2–1,4 mcg/kg/h, sin bolo.',dil:'200 mcg (2 mL) en 48 mL SF = 4 mcg/mL.',r:'Sin ajuste.',h:'Reducir.',e:'Usar si es necesario.',i:'Bradicardia e hipotensión.'},
etomidato:{cl:'Hipnótico.',d:'Inducción: 0,3 mg/kg IV.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Supresión suprarrenal transitoria; mioclonías.'},
rocuronio:{cl:'Bloqueante neuromuscular no despolarizante.',d:'Secuencia rápida: 1,2 mg/kg IV.',r:'Prolonga su efecto.',h:'Prolonga su efecto.',e:'Usar si es necesario.',i:'Revertible con sugammadex.'},
succinilcolina:{cl:'Bloqueante neuromuscular despolarizante.',d:'Secuencia rápida: 1,5 mg/kg IV.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Contraindicada en hiperpotasemia, rabdomiólisis, quemados o inmovilizados > 72 h, enfermedad neuromuscular, organofosforados, hipertermia maligna.'},
atracurio:{cl:'Bloqueante neuromuscular no despolarizante.',d:'0,4–0,5 mg/kg IV; inicio lento (2–3 min).',r:'Sin ajuste (eliminación de Hofmann).',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Liberación de histamina: hipotensión y broncoespasmo.'},
cisatracurio:{cl:'Bloqueante neuromuscular no despolarizante.',d:'0,15–0,2 mg/kg IV; infusión 1–3 mcg/kg/min.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Inicio lento para secuencia rápida.'},
gr:{cl:'Hemoderivado.',d:'1 unidad sube la Hb ≈ 1 g/dL. Pasar en 1–2 h (máx 4 h).',r:'Pasar más lento en IC o ERC.',h:'—',e:'—',i:'Reacciones: febril, alérgica, hemolítica, TRALI, sobrecarga (TACO).'},
plaquetas:{cl:'Hemoderivado.',d:'1 unidad de aféresis o 1 unidad por cada 10 kg; sube ≈ 30.000–50.000/µL.',r:'—',h:'—',e:'—',i:'Refractariedad; contaminación bacteriana (fiebre).'},
pfc:{cl:'Hemoderivado.',d:'10–15 mL/kg.',r:'—',h:'—',e:'—',i:'Sobrecarga de volumen; no usar para corregir INR sin sangrado.'},
crio:{cl:'Hemoderivado (fibrinógeno, factor VIII).',d:'1 unidad por cada 10 kg si fibrinógeno < 150 mg/dL con sangrado.',r:'—',h:'—',e:'—',i:'—'}
});
Object.assign(SRC,{
'padis':['Devlin JW, et al. Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU. Crit Care Med. 2018;46(9):e825–e873.','https://doi.org/10.1097/CCM.0000000000003299'],
'das-iot':['Higgs A, et al. Guidelines for the management of tracheal intubation in critically ill adults. Br J Anaesth. 2018;120(2):323–352.','https://doi.org/10.1016/j.bja.2017.10.021'],
'ers-vni':['Rochwerg B, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.','https://doi.org/10.1183/13993003.02426-2016'],
'aabb':['Carson JL, et al. Red Blood Cell Transfusion: 2023 AABB International Guidelines. JAMA. 2023;330(19):1892–1902.','https://doi.org/10.1001/jama.2023.12914']
});
})();
