/* Dosis · Medidas de soporte: dolor, fiebre, náuseas e hidratación, donde corresponde */
(function(){const{N,O,fmt}=DZ;
const PCM=(x)=>O('Paracetamol','paracetamol','1 g IV o VO c/6–8 h si dolor o fiebre','Máx 4 g/día (2–3 g en hepatopatía o alcoholismo).'+(x?' '+x:''),0,'1 fco de 1 g IV en 15 min, o 2 comp de 500 mg VO');
const PCMH=O('Paracetamol','paracetamol','500 mg–1 g VO o IV c/8 h si dolor o fiebre','Cirrosis: máx 2 g/día. Evitar AINE (sangrado e insuficiencia renal).',0,'1 comp de 500 mg o 1 fco de 1 g IV c/8 h');
const DIP=O('Dipirona','dipirona','1 g IV c/8 h si dolor o fiebre','Alternativa. Pasar lento (hipotensión); riesgo raro de agranulocitosis.',0,'2 mL de amp de 500 mg/mL en 100 mL SF IV en 20 min');
const KET=O('Ketorolac','ketorolac','30 mg IV c/8 h, máx 5 días','Evitar si ClCr < 30, sangrado, úlcera o > 65 años.',0,'½ amp de 60 mg IV lento c/8 h');
const IBU=O('Ibuprofeno','ibuprofeno','400–600 mg VO c/8 h con comida','Evitar en ERC, úlcera o anticoagulados.',0,'1 comp de 400 mg VO c/8 h');
const OND=(x)=>O('Ondansetrón','ondansetron','4–8 mg IV o VO c/8 h si náuseas o vómitos',x||'',0,'½–1 amp de 8 mg/4 mL IV lento c/8 h');
const HIO=O('Hioscina','hioscina','20 mg IV c/8 h si dolor cólico','',0,'1 amp de 20 mg IV lento c/8 h');
const HID=(x)=>O('Hidratación de mantenimiento','cristaloide','25–30 mL/kg/día mientras no tolere la vía oral',(x||'')+' Agregar KCl 20 mEq/L si K normal y orina bien.',0,c=>'Ringer lactato o SF '+fmt(c.w*30)+' mL/día → '+fmt(c.w*30/24)+' mL/h');
const S={
iamcest:[OND('Las náuseas son frecuentes, sobre todo con morfina.')],
nac:[PCM('También para el dolor pleurítico.'),DIP],
cad:[OND('Los vómitos suelen ceder al corregir la acidosis.')],
sepsis:[PCM('No retrasa ni reemplaza al antibiótico.')],
dengue:[OND('Los vómitos persistentes son un signo de alarma: reevaluar el grupo.')],
acv:[PCM('Tratar si temperatura > 37,5 °C: la fiebre empeora el pronóstico.'),OND()],
hda:[OND()],
pielo:[PCM(),DIP,OND()],
celulitis:[PCM(),KET],
tep:[PCM('Para el dolor pleurítico; evitar AINE si está anticoagulado.')],
diseccion:[OND('La morfina da náuseas; el vómito sube la PA.')],
meningitis:[PCM('Fiebre y cefalea.'),OND('Los vómitos son frecuentes por hipertensión endocraneana.')],
tec:[OND('Evitar el vómito: sube la presión intracraneal.')],
neutro:[PCM('Sin AINE ni dipirona (agranulocitosis, sangrado).'),HID()],
alcohol:[OND(),HID('Con tiamina antes de cualquier suero glucosado.')],
pbe:[PCMH],
colecistitis:[PCM(),OND()],
apendicitis:[HID('Ayuno prequirúrgico.'),OND()],
diverticulitis:[HID('Si está internado y no tolera la vía oral.'),OND(),HIO],
epi:[IBU,PCM(),OND()],
dtorax:[OND('Sobre todo si recibe morfina; el vómito aumenta el consumo de oxígeno.')],
disnea:[PCM('Si hay fiebre: baja la demanda de oxígeno.'),OND()],
fiebresf:[OND(),HID('Ajustar a lo que tolere por boca; en dengue seguir el esquema por grupo.')],
hepaguda:[OND('Evitar metoclopramida y fenotiazinas si hay encefalopatía.')],
mgfos:[OND()],
acidobase:[OND('Los vómitos empeoran la alcalosis metabólica.')],
cirrosisamb:[PCMH],
vhb:[PCMH],
vhc:[PCMH],
osteoporosis:[PCM('Dolor por fractura vertebral: sumar tramadol si no alcanza; evitar AINE prolongados.')],
edemas:[PCM('Evitar AINE: empeoran el edema y la función renal.')],
obesidad:[OND('Náuseas al subir la dosis del GLP-1: comer porciones chicas y no subir la dosis hasta que cedan.')],
tabaco:[N('Náuseas con vareniclina:','tomarla con comida y un vaso de agua; si persisten, bajar a 0,5 mg c/12 h.')]
};
for(const t of DZ.TOPICS){const s=S[t.id];if(!s)continue;const sc=t.sc.guardia||t.sc.consultorio;const i=sc.findIndex(b=>b.id==='far'||b.id==='amb');
sc.splice(i+1,0,{id:'sop',t:'Soporte: dolor, fiebre, náuseas e hidratación',it:s})}
})();
