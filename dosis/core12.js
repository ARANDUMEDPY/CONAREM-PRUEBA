/* Dosis · fármacos y fuentes de la tanda 12 (ojo, ORL, riñón, calcio, delirium) */
(function(){const{IPS,F,SRC}=DZ;
Object.assign(IPS,{
proparacaina:{n:'Proparacaína 0,5 % colirio',p:[['Solución oftálmica 0,5 %, frasco 10 mL','Amb']]},
zoledronico:{n:'Ácido zoledrónico',p:[['4 mg inyectable (por protocolo)','Restr']]},
calcitonina:{n:'Calcitonina',p:[]},
denosumab:{n:'Denosumab',p:[['60 mg jeringa (paciente limitado)','Restr']]}
});
Object.assign(F,{
proparacaina:{cl:'Anestésico local oftálmico.',d:'1–2 gotas para examinar o extraer un cuerpo extraño.',r:'—',h:'—',e:'Segura.',i:'Solo para uso en el consultorio: nunca indicar para casa (retrasa la cicatrización y causa úlceras).'},
zoledronico:{cl:'Bisfosfonato IV.',d:'Hipercalcemia: 4 mg IV en ≥ 15 min.',dil:'En 100 mL SF o D5 %.',r:'ClCr < 30: evitar (preferir denosumab). ClCr 30–60: reducir según ficha.',h:'Sin ajuste.',e:'Evitar.',i:'Síndrome pseudogripal, hipocalcemia, osteonecrosis mandibular, toxicidad renal.'},
calcitonina:{cl:'Hormona hipocalcemiante.',d:'4 UI/kg SC o IM c/12 h × 48 h.',r:'Sin ajuste.',h:'Sin ajuste.',e:'—',i:'Efecto rápido (4–6 h) pero pierde eficacia a las 48 h (taquifilaxia).'},
denosumab:{cl:'Anticuerpo anti-RANKL.',d:'Hipercalcemia maligna: 120 mg SC; repetir a la semana según respuesta.',r:'Sin ajuste (útil en ERC).',h:'Sin ajuste.',e:'Contraindicado.',i:'Hipocalcemia (más en ERC): controlar calcio y dar vitamina D.'}
});
Object.assign(SRC,{
'orbita':['Yadalla D, et al. Bacterial orbital cellulitis: a review. Indian J Ophthalmol. 2023;71(7):2687–2693.','https://doi.org/10.4103/IJO.IJO_3283_22'],
'cornea':['Algarni AM, et al. Antibiotic prophylaxis for corneal abrasion. Cochrane Database Syst Rev. 2022;5:CD014617.','https://doi.org/10.1002/14651858.CD014617.pub2'],
'ce-orl':['Lane Wilson J. Foreign Bodies in the Ear, Nose, and Throat. Am Fam Physician. 2025;112(1):27–33.','https://pubmed.ncbi.nlm.nih.gov/40736491/'],
'kdigo-ira':['Khwaja A. KDIGO clinical practice guidelines for acute kidney injury. Nephron Clin Pract. 2012;120(4):c179–c184.','https://doi.org/10.1159/000339789'],
'es-hcm':['El-Hajj Fuleihan G, et al. Treatment of Hypercalcemia of Malignancy in Adults: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2023;108(3):507–528.','https://doi.org/10.1210/clinem/dgac621'],
'nice-del':['National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management in hospital and long-term care (CG103). Actualizada 2023.','https://www.nice.org.uk/guidance/cg103']
});
})();
