/* Dosis · ECG esquemático (dibujos propios, no son trazados reales) */
(function(){
const M=5; // 1 mm = 5 px
// complejo: st y t en mm (positivo hacia arriba), q en mm de profundidad
function cx(x,y,o){o=Object.assign({st:0,t:2.5,q:0,r:5.5},o);const j=y-o.st*M,tp=y-Math.max(o.st,0)*M-o.t*M;
const q=o.q?o.q*M:2,sY=o.st>0?j:y+4;
return 'M'+x+','+y+' h6 q3,-5 6,0 h4 l2,'+q+' L'+(x+21)+','+(y-o.r*M)+' L'+(x+24)+','+sY+' L'+(x+26)+','+j+
' C'+(x+30)+','+(o.st>0?j-2:j)+' '+(x+33)+','+tp+' '+(x+37)+','+tp+' C'+(x+41)+','+tp+' '+(x+44)+','+y+' '+(x+49)+','+y+' H'+(x+64)}
function grid(w,h){let g='';for(let x=0;x<=w;x+=M)g+='<path class="g'+(x%25?'':' gb')+'" d="M'+x+',0V'+h+'"/>';for(let y=0;y<=h;y+=M)g+='<path class="g'+(y%25?'':' gb')+'" d="M0,'+y+'H'+w+'"/>';return g}
const LEADS=[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6']];
const TER={
sep:{n:'Septal',a:'Descendente anterior (ramas septales)',up:['V1','V2'],dn:[],x:'Si se extiende a V3–V4 es anteroseptal.'},
antsep:{n:'Anteroseptal',a:'Descendente anterior',up:['V1','V2','V3','V4'],dn:['II','III','aVF'],x:'El espejo inferior sugiere oclusión proximal de la descendente anterior.'},
ant:{n:'Anterior extenso',a:'Descendente anterior proximal',up:['V1','V2','V3','V4','V5','V6','I','aVL'],dn:['II','III','aVF'],x:'Peor pronóstico: más insuficiencia cardíaca, arritmias y bloqueos de rama.'},
lat:{n:'Lateral',a:'Circunfleja o diagonal',up:['I','aVL','V5','V6'],dn:['III','aVF'],x:'El lateral alto (I y aVL) puede ser sutil: mirar el espejo en III y aVF.'},
inf:{n:'Inferior',a:'Coronaria derecha (80 %) o circunfleja',up:['II','III','aVF'],dn:['I','aVL'],x:'ST en III > II sugiere coronaria derecha: hacer V3R–V4R. Suele dar bradicardia, hipotensión vagal y BAV transitorio.'},
post:{n:'Posterior (lateral)',a:'Circunfleja o coronaria derecha',up:['V7','V8','V9'],dn:['V1','V2','V3'],tall:['V1','V2','V3'],x:'En V1–V2: R > S, ST descendido y T positiva (es la imagen en espejo). Confirmar con V7–V9 (elevación ≥ 0,5 mm).'},
vd:{n:'Ventrículo derecho',a:'Coronaria derecha proximal',up:['II','III','aVF','V1','V4R'],dn:['I','aVL'],x:'V4R ≥ 1 mm con IAM inferior. Hipotensión con pulmones limpios e ingurgitación yugular: evitar nitratos y diuréticos, dar volumen.'}};
function cell(l,kind,x,y,tall){return '<g class="'+kind+'"><text x="'+(x+3)+'" y="'+(y+11)+'">'+l+'</text><path class="tr" d="'+cx(x+8,y+40,kind==='hi'?{st:2.5,t:1.5}:{st:-2,t:1,r:tall?8:5.5})+'"/></g>'}
function lead12(k){const t=TER[k];const rows=[];const put=(arr,kind)=>{for(let i=0;i<arr.length;i+=4)rows.push(arr.slice(i,i+4).map(l=>[l,kind]))};put(t.up,'hi');put(t.dn,'rc');
const H=rows.length*60+4;let s='<svg viewBox="0 0 320 '+H+'" role="img" aria-label="Derivaciones afectadas, territorio '+t.n+'"><g>'+grid(320,H)+'</g>';
rows.forEach((r,ri)=>r.forEach(([l,kind],c)=>{s+=cell(l,kind,c*80,ri*60,(t.tall||[]).includes(l)&&kind==='rc')}));return s+'</svg>'}
function measure(){const W=320,H=150,y=100;return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Cómo medir la elevación del ST: desde la línea del PR hasta el punto J"><g>'+grid(W,H)+'</g>'+
'<path class="base" d="M10,'+y+'H310"/><g transform="translate(60,0) scale(2.2,1)"><path class="tr hi2" d="'+cx(0,y,{st:3,t:1.5,r:9})+'"/></g>'+
'<circle class="jp" cx="'+(60+26*2.2)+'" cy="'+(y-15)+'" r="4"/><path class="ar" d="M'+(60+26*2.2+14)+','+y+'V'+(y-15)+'M'+(60+26*2.2+10)+','+(y-11)+'l4,-4 4,4M'+(60+26*2.2+10)+','+(y-4)+'l4,4 4,-4"/>'+
'<text x="'+(60+26*2.2+22)+'" y="'+(y-4)+'">3 mm</text><text x="'+(60+26*2.2-16)+'" y="'+(y-24)+'">J</text><text x="12" y="'+(y+16)+'">línea del PR</text></svg>'}
function evol(){const st=[['Hiperaguda','T alta y ancha',{st:0.5,t:5}],['Lesión','ST elevado',{st:3,t:1.5}],['Necrosis','Q y T negativa',{q:4,r:2,st:1.5,t:-2}],['Crónica','Q persistente',{q:4,r:2,st:0,t:-1.5}]];
return '<svg viewBox="0 0 320 130" role="img" aria-label="Evolución del infarto en el ECG"><g>'+grid(320,130)+'</g>'+st.map(([n,d,o],i)=>'<path class="tr" d="'+cx(i*80+8,75,o)+'"/><text class="b" x="'+(i*80+4)+'" y="112">'+n+'</text><text x="'+(i*80+4)+'" y="124">'+d+'</text>').join('')+'</svg>'}
DZ.ECG={TER,lead12,measure,evol};
})();
