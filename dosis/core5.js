/* Dosis · fármacos y fuentes de la tanda 4 */
(function(){const{IPS,F,SRC}=DZ;
Object.assign(IPS,{
fosfomicina:{n:'Fosfomicina trometamol',p:[]},
fluconazol:{n:'Fluconazol',p:[['100 mg comprimido','Amb'],['200 mg inyectable','Hosp']]},
clotrimazol:{n:'Clotrimazol vaginal',p:[]},
miconazol:{n:'Miconazol 2 % crema',p:[['Crema 2 %','Amb']]},
tamsulosina:{n:'Tamsulosina',p:[['0,4 mg comprimido','Restr']]},
diclofenac:{n:'Diclofenac',p:[['75 mg inyectable','Amb'],['50 mg comprimido','Amb']]},
ibuprofeno:{n:'Ibuprofeno',p:[['400 mg comprimido','Amb']]},
levonorgestrel:{n:'Levonorgestrel 1,5 mg',p:[]},
aco:{n:'Etinilestradiol + levonorgestrel 30/150 mcg',p:[['Comprimido','Restr']]},
bencilpen:{n:'Penicilina G benzatínica',p:[['1.200.000 UI inyectable','Amb']]}
});
Object.assign(F,{
fosfomicina:{cl:'Antibiótico urinario.',d:'Cistitis: 3 g VO dosis única.',r:'Evitar si ClCr < 10.',h:'Sin ajuste.',e:'Segura.',i:'No sirve para pielonefritis.'},
fluconazol:{cl:'Antifúngico azólico.',d:'Candidiasis vaginal: 150 mg VO dosis única (recurrente: c/72 h × 3).',r:'ClCr < 50: mitad de dosis en tratamientos prolongados.',h:'Precaución.',e:'Evitar en el embarazo (usar tópico).',i:'QT largo; aumenta warfarina, sulfonilureas y estatinas.'},
clotrimazol:{cl:'Antifúngico tópico.',d:'Óvulo de 500 mg dosis única o crema al 1 % × 7 días.',r:'Sin ajuste.',h:'Sin ajuste.',e:'De elección en el embarazo.',i:'Debilita el preservativo de látex.'},
miconazol:{cl:'Antifúngico tópico.',d:'Crema al 2 % intravaginal c/24 h × 7 días.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Segura en el embarazo.',i:'Debilita el látex; aumenta el efecto de la warfarina.'},
tamsulosina:{cl:'Alfabloqueante.',d:'Cálculo distal 5–10 mm: 0,4 mg/día hasta 4 semanas.',r:'Sin ajuste.',h:'Evitar en grave.',e:'No aplica.',i:'Hipotensión ortostática; síndrome del iris flácido en cirugía de cataratas.'},
diclofenac:{cl:'AINE.',d:'Cólico renal: 75 mg IM o IV; VO 50 mg c/8 h.',r:'Evitar si ClCr < 30 o insuficiencia renal aguda.',h:'Precaución.',e:'Evitar en el 3.er trimestre.',i:'Sangrado digestivo, riesgo cardiovascular, nefrotoxicidad.'},
ibuprofeno:{cl:'AINE.',d:'400–600 mg VO c/8 h con comida.',r:'Evitar si ClCr < 30.',h:'Precaución.',e:'Evitar en el 3.er trimestre.',i:'Sangrado digestivo; reduce el efecto antiagregante de la aspirina.'},
levonorgestrel:{cl:'Progestágeno (anticoncepción de emergencia).',d:'1,5 mg VO dosis única, idealmente en < 72 h (hasta 120 h, con menor eficacia).',r:'Sin ajuste.',h:'Sin ajuste.',e:'No es abortivo; no daña un embarazo ya implantado.',i:'Menos eficaz con inductores enzimáticos (carbamazepina, rifampicina, efavirenz): duplicar dosis. Peso > 70 kg: menor eficacia.'},
aco:{cl:'Anticonceptivo oral combinado.',d:'Anticoncepción de emergencia (Yuzpe): 4 comp ahora + 4 comp a las 12 h. Sangrado agudo: 1 comp c/8 h × 7 días.',r:'Sin ajuste.',h:'Contraindicado en hepatopatía grave.',e:'Suspender si se confirma embarazo.',i:'Riesgo trombótico; contraindicado con migraña con aura, TEV, tabaquismo > 35 años, HTA no controlada.'},
bencilpen:{cl:'Penicilina de depósito.',d:'Sífilis temprana: 2.400.000 UI IM dosis única.',r:'Sin ajuste.',h:'Sin ajuste.',e:'De elección en el embarazo.',i:'Reacción de Jarisch-Herxheimer.'}
});
Object.assign(SRC,{
'idsa-cist':['Gupta K, et al. International Clinical Practice Guidelines for the Treatment of Acute Uncomplicated Cystitis and Pyelonephritis in Women (IDSA/ESCMID). Clin Infect Dis. 2011;52(5):e103–e120.','https://doi.org/10.1093/cid/ciq257'],
'eau-lit':['European Association of Urology. EAU Guidelines on Urolithiasis. Edición 2025.','https://uroweb.org/guidelines/urolithiasis'],
'cdc-its':['Workowski KA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1–187.','https://doi.org/10.15585/mmwr.rr7004a1'],
'acog-sua':['ACOG Committee Opinion No. 557: Management of acute abnormal uterine bleeding in nonpregnant reproductive-aged women. Obstet Gynecol. 2013;121(4):891–896.','https://doi.org/10.1097/01.AOG.0000428646.67925.9a'],
'figo-sua':['Munro MG, et al. The two FIGO systems for normal and abnormal uterine bleeding symptoms and classification of causes. Int J Gynaecol Obstet. 2018;143(3):393–408.','https://doi.org/10.1002/ijgo.12666'],
'oms-ae':['Organización Mundial de la Salud. Anticoncepción de emergencia. Nota descriptiva.','https://www.who.int/es/news-room/fact-sheets/detail/emergency-contraception']
});
})();
