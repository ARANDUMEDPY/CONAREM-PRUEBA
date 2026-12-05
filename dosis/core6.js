/* Dosis · fármacos y fuentes de la tanda 5 */
(function(){const{IPS,F,SRC}=DZ;
Object.assign(IPS,{
acetazolamida:{n:'Acetazolamida',p:[['250 mg comprimido','Restr']]},
timolol:{n:'Timolol 0,5 % colirio',p:[['Colirio 0,5 %','Restr']]},
pilocarpina:{n:'Pilocarpina 2 % colirio',p:[['Colirio 2 %','Restr']]},
tobramicina:{n:'Tobramicina 0,3 % oftálmica',p:[['Colirio y ungüento 0,3 %','Restr']]},
ciproot:{n:'Ciprofloxacina gotas óticas',p:[['3 mg/mL gotas óticas','Restr']]},
oximetazolina:{n:'Oximetazolina nasal',p:[]},
valaciclovir:{n:'Valaciclovir',p:[]},
permetrina:{n:'Permetrina 5 % crema',p:[]},
ivermectina:{n:'Ivermectina',p:[['6 mg comprimido','Restr']]},
cetirizina:{n:'Cetirizina',p:[['10 mg comprimido','Restr']]},
pregabalina:{n:'Pregabalina',p:[['75 mg cápsula','Restr']]}
});
Object.assign(F,{
acetazolamida:{cl:'Inhibidor de la anhidrasa carbónica.',d:'Glaucoma agudo: 500 mg VO (o IV) y luego 250 mg c/6 h.',r:'Evitar si ClCr < 10; c/12 h si 10–50.',h:'Evitar en cirrosis (encefalopatía).',e:'Evitar en el 1.er trimestre.',i:'Parestesias, acidosis, hipopotasemia, litiasis. Contraindicada en alergia a sulfas grave.'},
timolol:{cl:'Betabloqueante tópico.',d:'1 gota c/12 h.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Absorción sistémica: broncoespasmo, bradicardia. Evitar en asma y bloqueo AV.'},
pilocarpina:{cl:'Miótico (agonista colinérgico).',d:'Glaucoma agudo: 1 gota al 2 % c/15 min × 2, una vez que baja algo la presión.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Cefalea, visión borrosa; poco efecto con presión muy alta (iris isquémico).'},
tobramicina:{cl:'Aminoglucósido oftálmico.',d:'1–2 gotas c/4–6 h × 5–7 días; ungüento a la noche.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Usar si es necesario.',i:'Toxicidad epitelial si se prolonga.'},
ciproot:{cl:'Quinolona ótica.',d:'4 gotas en el oído c/12 h × 7 días.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Segura (tópica).',i:'Segura si hay perforación timpánica (no ototóxica).'},
oximetazolina:{cl:'Vasoconstrictor nasal.',d:'2–3 disparos en la fosa que sangra; uso máx 3 días.',r:'Sin ajuste.',h:'Sin ajuste.',e:'Evitar.',i:'Rinitis de rebote; precaución en HTA grave.'},
valaciclovir:{cl:'Antiviral (profármaco del aciclovir).',d:'Zóster: 1 g VO c/8 h × 7 días.',r:'ClCr 30–49: 1 g c/12 h; 10–29: 1 g/día.',h:'Sin ajuste.',e:'Puede usarse.',i:'Nefrotoxicidad: hidratar.'},
permetrina:{cl:'Escabicida tópico.',d:'Crema al 5 % de cuello a pies, lavar a las 8–14 h; repetir a los 7 días.',r:'Sin ajuste.',h:'Sin ajuste.',e:'De elección en el embarazo.',i:'Prurito y ardor transitorios.'},
ivermectina:{cl:'Antiparasitario.',d:'Escabiosis: 200 mcg/kg VO con comida; repetir a los 7–14 días.',r:'Sin ajuste.',h:'Precaución.',e:'Evitar en el embarazo.',i:'Mareo, náuseas. No en < 15 kg.'},
cetirizina:{cl:'Antihistamínico H1 de 2.ª generación.',d:'10 mg/día; urticaria: hasta 4 veces la dosis (40 mg/día).',r:'ClCr < 30: 5 mg/día.',h:'Reducir.',e:'Puede usarse.',i:'Sedación leve.'},
pregabalina:{cl:'Gabapentinoide.',d:'Neuralgia: 75 mg c/12 h, subir hasta 150–300 mg c/12 h.',r:'ClCr 30–60: mitad; 15–30: un cuarto.',h:'Sin ajuste.',e:'Evitar.',i:'Somnolencia, mareo, edema; potencia opioides.'}
});
Object.assign(SRC,{
'idsa-far':['Shulman ST, et al. Clinical practice guideline for the diagnosis and management of group A streptococcal pharyngitis: 2012 update by the IDSA. Clin Infect Dis. 2012;55(10):e86–e102.','https://doi.org/10.1093/cid/cis629'],
'aao-oe':['Rosenfeld RM, et al. Clinical practice guideline: acute otitis externa. Otolaryngol Head Neck Surg. 2014;150(1 Suppl):S1–S24.','https://doi.org/10.1177/0194599813517083'],
'aao-sin':['Rosenfeld RM, et al. Clinical practice guideline (update): adult sinusitis. Otolaryngol Head Neck Surg. 2015;152(2 Suppl):S1–S39.','https://doi.org/10.1177/0194599815572097'],
'aao-epx':['Tunkel DE, et al. Clinical Practice Guideline: Nosebleed (Epistaxis). Otolaryngol Head Neck Surg. 2020;162(1 Suppl):S1–S38.','https://doi.org/10.1177/0194599819890327'],
'aao-conj':['Cheung AY, et al. Conjunctivitis Preferred Practice Pattern. Ophthalmology. 2024;131(4):P134–P204.','https://doi.org/10.1016/j.ophtha.2023.12.037'],
'aao-glc':['Gedde SJ, et al. Primary Angle-Closure Disease Preferred Practice Pattern. Ophthalmology. 2026;133(4):P153–P201.','https://doi.org/10.1016/j.ophtha.2025.12.030'],
'edf-hz':['Werner RN, et al. European consensus-based (S2k) Guideline on the Management of Herpes Zoster. J Eur Acad Dermatol Venereol. 2017;31(1):20–29.','https://doi.org/10.1111/jdv.13957'],
'eu-sarna':['Salavastru CM, et al. European guideline for the management of scabies. J Eur Acad Dermatol Venereol. 2017;31(8):1248–1253.','https://doi.org/10.1111/jdv.14351'],
'eaaci-urt':['Zuberbier T, et al. The international EAACI/GA²LEN/EuroGuiDerm/APAAACI guideline for urticaria. Allergy. 2022;77(3):734–766.','https://doi.org/10.1111/all.15090']
});
})();
