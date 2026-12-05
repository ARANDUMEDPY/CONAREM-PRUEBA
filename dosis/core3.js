/* Dosis · fármacos y fuentes de la tanda 2 */
(function(){const{IPS,F,SRC}=DZ;
Object.assign(IPS,{
nac:{n:'N-acetilcisteína IV',p:[]},
naloxona:{n:'Naloxona',p:[]},
flumazenil:{n:'Flumazenil',p:[['0,5 mg/5 mL inyectable','Hosp']]},
haloperidol:{n:'Haloperidol',p:[['5 mg/mL ampolla','Hosp'],['2 mg/mL gotas','Restr']]},
manitol:{n:'Manitol',p:[['Solución (verificar concentración)','Hosp']]},
carbon:{n:'Carbón activado',p:[]},
ceftazidima:{n:'Ceftazidima',p:[['1 g inyectable','Hosp']]},
cefepime:{n:'Cefepime',p:[]},
amikacina:{n:'Amikacina',p:[['500 mg inyectable','Hosp']]},
ondansetron:{n:'Ondansetrón',p:[['8 mg/4 mL ampolla','Hosp'],['8 mg comprimido','Restr']]},
ketorolac:{n:'Ketorolac',p:[['60 mg ampolla','Hosp']]},
tramadol:{n:'Tramadol',p:[['50 mg/mL ampolla','Hosp/Restr'],['Gotas','Restr']]},
complejob:{n:'Complejo B (B1 + B6 + B12)',p:[['Comprimido','Amb']]},
propofol:{n:'Propofol',p:[['1 % (200 mg/20 mL)','Hosp']]},
tranexamico:{n:'Ácido tranexámico',p:[]}
});
Object.assign(F,{
nac:{cl:'Antídoto del paracetamol.',d:'Esquema de 21 h: 150 mg/kg en 1 h, 50 mg/kg en 4 h, 100 mg/kg en 16 h (peso máx 100 kg).',dil:'1.ª bolsa en 200 mL D5 %, 2.ª en 500 mL, 3.ª en 1.000 mL.',r:'Sin ajuste.',h:'Es el tratamiento.',e:'Usar: protege al feto.',i:'Reacción anafilactoide (no alérgica) en la 1.ª bolsa: pausar, antihistamínico y reanudar más lento.'},
naloxona:{cl:'Antagonista opioide.',d:'0,04–0,4 mg IV, repetir c/2–3 min; en paro 2 mg. Infusión: 2/3 de la dosis que revirtió, por hora.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Precipita abstinencia en dependientes: empezar bajo. Su efecto dura menos que el de muchos opioides.'},
flumazenil:{cl:'Antagonista de benzodiacepinas.',d:'0,2 mg IV en 30 s; repetir 0,2–0,5 mg c/1 min hasta 1 mg.',r:'Sin ajuste.',h:'Reducir.',e:'Usar si es necesario.',i:'Puede causar convulsiones en usuarios crónicos de benzodiacepinas o con tricíclicos. No de rutina.'},
haloperidol:{cl:'Antipsicótico típico.',d:'Agitación: 2,5–5 mg IM o IV; repetir c/30–60 min (máx 20 mg/día).',r:'Sin ajuste.',h:'Reducir.',e:'Usar si es necesario.',i:'QT largo, distonía aguda, síndrome neuroléptico maligno. Evitar en abstinencia alcohólica sola y en cocaína.'},
manitol:{cl:'Diurético osmótico.',d:'Hipertensión endocraneana: 0,5–1 g/kg IV en 15–20 min.',dil:'Al 20 %: 1 g = 5 mL. Usar filtro; puede cristalizar.',r:'Evitar en anuria.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Hipovolemia, hiperosmolalidad: controlar osmolalidad (< 320) y diuresis.'},
carbon:{cl:'Adsorbente.',d:'50 g VO o por SNG, en la 1.ª hora tras la ingesta.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Solo con vía aérea protegida. No sirve para alcohol, hierro, litio, ácidos ni álcalis.'},
ceftazidima:{cl:'Cefalosporina de 3.ª generación antipseudomónica.',d:'2 g IV c/8 h.',r:'ClCr 31–50: c/12 h; 16–30: c/24 h.',h:'Sin ajuste.',e:'Segura.',i:'Poca actividad contra grampositivos.'},
cefepime:{cl:'Cefalosporina de 4.ª generación.',d:'Neutropenia febril: 2 g IV c/8 h.',r:'ClCr 30–60: 2 g c/12 h; 11–29: 2 g c/24 h.',h:'Sin ajuste.',e:'Segura.',i:'Neurotoxicidad si no se ajusta a la función renal.'},
amikacina:{cl:'Aminoglucósido.',d:'15–20 mg/kg IV c/24 h.',dil:'En 100 mL SF en 30–60 min.',r:'Espaciar según niveles.',h:'Sin ajuste.',e:'Evitar (ototoxicidad fetal).',i:'Nefro y ototoxicidad; sumada a vancomicina o furosemida.'},
ondansetron:{cl:'Antiemético antagonista 5-HT3.',d:'4–8 mg IV o VO c/8 h.',r:'Sin ajuste.',h:'Máx 8 mg/día en grave.',e:'Usar si es necesario.',i:'QT largo.'},
ketorolac:{cl:'AINE.',d:'30 mg IV o IM c/6–8 h, máx 5 días.',r:'Evitar si ClCr < 30.',h:'Precaución.',e:'Evitar en el 3.er trimestre.',i:'Sangrado digestivo, daño renal. Evitar en rabdomiólisis, dengue y anticoagulados.'},
tramadol:{cl:'Opioide débil.',d:'50–100 mg IV o VO c/6–8 h, máx 400 mg/día.',r:'ClCr < 30: c/12 h, máx 200 mg/día.',h:'Reducir.',e:'Evitar.',i:'Convulsiones, síndrome serotoninérgico con ISRS.'},
complejob:{cl:'Vitaminas del grupo B.',d:'1 comp/día.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Seguro.',i:'No reemplaza a la tiamina IV en dosis altas.'},
tranexamico:{cl:'Antifibrinolítico.',d:'TEC: 1 g IV en 10 min + 1 g en 8 h, dentro de las 3 h.',r:'Reducir si ClCr < 50.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Convulsiones en dosis altas. No en HDA (sin beneficio).'},
propofol:{cl:'Hipnótico IV.',d:'Sedación: 1–4 mg/kg/h.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Hipotensión; síndrome de infusión de propofol en dosis altas y prolongadas.'}
});
Object.assign(SRC,{
'btf-tec':['Carney N, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition. Neurosurgery. 2017;80(1):6–15.','https://doi.org/10.1227/NEU.0000000000001432'],
'crash3':['CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3). Lancet. 2019;394(10210):1713–1723.','https://doi.org/10.1016/S0140-6736(19)32233-0'],
'rabdo':['Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. N Engl J Med. 2009;361(1):62–72.','https://doi.org/10.1056/NEJMra0801327'],
'asco-nf':['Taplitz RA, et al. Outpatient Management of Fever and Neutropenia in Adults Treated for Malignancy: ASCO and IDSA Clinical Practice Guideline Update. J Clin Oncol. 2018;36(14):1443–1453.','https://doi.org/10.1200/JCO.2017.77.6211'],
'esmo-nf':['Klastersky J, et al. Management of febrile neutropaenia: ESMO Clinical Practice Guidelines. Ann Oncol. 2016;27(suppl 5):v111–v118.','https://doi.org/10.1093/annonc/mdw325'],
'apap':['Dart RC, et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open. 2023;6(8):e2327739.','https://doi.org/10.1001/jamanetworkopen.2023.27739'],
'aha-tox':['Lavonas EJ, et al. 2023 AHA Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149–e184.','https://doi.org/10.1161/CIR.0000000000001161'],
'asam':['The ASAM Clinical Practice Guideline on Alcohol Withdrawal Management. J Addict Med. 2020;14(3S Suppl 1):1–72.','https://doi.org/10.1097/ADM.0000000000000668'],
'esc-sinc':['Brignole M, et al. 2018 ESC Guidelines for the diagnosis and management of syncope. Eur Heart J. 2018;39(21):1883–1948.','https://doi.org/10.1093/eurheartj/ehy037'],
'farreras':['Rozman C, Cardellach F, eds. Farreras Rozman. Medicina Interna. 19.ª ed. Barcelona: Elsevier; 2020. Cap. 54: Cardiopatía isquémica.',''],
'esvs-oaa':['Björck M, et al. European Society for Vascular Surgery (ESVS) 2020 Clinical Practice Guidelines on the Management of Acute Limb Ischaemia. Eur J Vasc Endovasc Surg. 2020;59(2):173–218.','https://doi.org/10.1016/j.ejvs.2019.09.006']
});
})();
