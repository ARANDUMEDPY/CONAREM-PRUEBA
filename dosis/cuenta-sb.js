/* Dosis · conexión con el servidor propio (Supabase, proyecto "dosis"). v50.
   Si el servidor no responde (sin internet, o dentro de la vista previa de Claude), la app sigue en modo demo local. */
(function(){
const URL='https://zebsstprlypffolijguf.supabase.co';
const KEY='sb_publishable_rPXbA5f_TgaCuv-isdkg8g_y3hXDdKa';
const LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.js';
const SB={ok:false,ready:false,user:null,status:null,plans:null,err:null,listeners:[]};
const emit=()=>SB.listeners.forEach(f=>{try{f()}catch(e){}});
SB.on=f=>SB.listeners.push(f);
let cli=null;

/* Identificador estable de este dispositivo */
const devId=(()=>{try{let d=localStorage.getItem('dosis-dev');if(!d){d=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));localStorage.setItem('dosis-dev',d)}return d}catch(e){return 'sin-almacenamiento-'+Date.now()}})();
const devLabel=()=>{const u=navigator.userAgent;return /iPhone|iPad/.test(u)?'iPhone o iPad':/Android/.test(u)?'Android':/Mac/.test(u)?'Mac':/Windows/.test(u)?'Windows':'Otro'};
SB.devId=devId;

const rpc=async(fn,args)=>{const{data,error}=await cli.rpc(fn,args||{});if(error)throw error;return data};
SB.refresh=async()=>{if(!SB.ok)return null;try{SB.status=SB.user?await rpc('my_status'):null}catch(e){SB.err=e.message}emit();return SB.status};

const startDevice=async()=>{if(!SB.user)return;try{await rpc('register_device',{p_device:devId,p_label:devLabel()})}catch(e){}};
let beat=null;
const heartbeat=async()=>{if(!SB.user)return;try{const alive=await rpc('touch_device',{p_device:devId});if(alive===false){SB.kicked=true;await cli.auth.signOut();SB.user=null;SB.status=null;emit()}}catch(e){}};

const init=async()=>{
 try{
  cli=window.supabase.createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'dosis-auth'}});
  const{data:pl,error:pe}=await cli.from('plans').select('code,nombre,tipo,meses,precio_gs,orden').order('orden');
  if(pe)throw pe;SB.plans=pl;SB.ok=true;
  const{data:{session}}=await cli.auth.getSession();SB.user=session?session.user:null;
  if(SB.user){await startDevice();await SB.refresh()}
  cli.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY')SB.recovery=true;const had=!!SB.user;SB.user=s?s.user:null;setTimeout(async()=>{if(SB.user&&!had)await startDevice();await SB.refresh()},0)});
  clearInterval(beat);beat=setInterval(heartbeat,5*60*1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)heartbeat()});
 }catch(e){SB.ok=false;SB.err=String(e&&e.message||e)}
 SB.ready=true;emit();
};

/* Acciones de la cuenta */
SB.signUp=async(email,pass,nombre)=>{const{data,error}=await cli.auth.signUp({email,password:pass,options:{data:{nombre},emailRedirectTo:location.origin+location.pathname}});if(error)throw error;return data};
SB.signIn=async(email,pass)=>{const{error}=await cli.auth.signInWithPassword({email,password:pass});if(error)throw error;SB.kicked=false};
SB.reset=async email=>{const{error}=await cli.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error)throw error};
SB.newPass=async pass=>{const{error}=await cli.auth.updateUser({password:pass});if(error)throw error};
SB.signOut=async()=>{try{await cli.from('devices').delete().eq('device_id',devId)}catch(e){}await cli.auth.signOut();SB.user=null;SB.status=null;emit()};
SB.openTopic=async id=>{const r=await rpc('open_topic',{p_topic:id});await SB.refresh();return r};
SB.redeem=async code=>{const r=await rpc('redeem_code',{p_code:code});await SB.refresh();return r};
SB.devices=async()=>{const{data,error}=await cli.from('devices').select('device_id,label,last_seen').order('last_seen',{ascending:false});if(error)throw error;return data};
SB.removeDevice=async id=>{const{error}=await cli.from('devices').delete().eq('device_id',id);if(error)throw error};
SB.adminCodes=async(plan,n,note)=>rpc('admin_create_codes',{p_plan:plan,p_n:n,p_note:note||null});
SB.adminGrant=async(email,plan,source)=>rpc('admin_grant',{p_email:email,p_plan:plan,p_source:source||'transferencia'});

/* Traduce los errores de Supabase */
SB.msg=e=>{const m=String(e&&e.message||e||'');
 if(/Invalid login credentials/i.test(m))return 'Correo o contraseña incorrectos.';
 if(/Email not confirmed/i.test(m))return 'Falta confirmar tu correo: revisá tu bandeja de entrada (y la de spam).';
 if(/User already registered/i.test(m))return 'Ya hay una cuenta con ese correo. Probá entrar o recuperar la contraseña.';
 if(/Password should be at least/i.test(m))return 'La contraseña debe tener al menos 6 caracteres.';
 if(/rate limit|too many/i.test(m))return 'Demasiados intentos. Esperá unos minutos y probá de nuevo.';
 if(/Failed to fetch|NetworkError|network/i.test(m))return 'Sin conexión con el servidor. Revisá tu internet.';
 if(/Solo administradores/.test(m))return 'Solo administradores.';
 return m||'Ocurrió un error. Probá de nuevo.'};

DZ.SB=SB;
/* Carga la librería sin bloquear el primer dibujo */
if(typeof fetch==='function'){const s=document.createElement('script');s.src=LIB;s.async=true;s.onload=()=>{window.supabase?init():(SB.ready=true,emit())};s.onerror=()=>{SB.ready=true;SB.err='No se pudo cargar la librería';emit()};document.head.appendChild(s)}else{SB.ready=true}
})();
