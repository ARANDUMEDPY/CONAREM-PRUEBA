// Notificaciones de AranduMed (Web Push).
// mode "cron": recordatorio diario (lo llama pg_cron cada hora con la clave x-cron-key).
// mode "pub":  devuelve la clave pública VAPID (la crea la primera vez).
// mode "test": manda una notificación de prueba a quien la pide.
// mode "duel": avisa a los demás jugadores de un duelo que alguien terminó.
// mode "broadcast": aviso manual del administrador a un grupo.
// mode "paynew": el comprador subió un comprobante; avisa a los administradores.
// mode "paydone": el administrador decidió un pago; avisa al comprador.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const sb = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));

let SEC: Record<string, string> | null = null;
async function secrets() {
  if (SEC && SEC.vapid_pub && SEC.vapid_priv) return SEC;
  let { data } = await sb.from("app_secrets").select("k,v");
  let m = Object.fromEntries((data || []).map((r: { k: string; v: string }) => [r.k, r.v]));
  if (!m.vapid_pub || !m.vapid_priv) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
    const pub = new Uint8Array(65);
    pub[0] = 4; pub.set(unb64u(jwk.x!), 1); pub.set(unb64u(jwk.y!), 33);
    // "do nothing": si dos llamadas las crean a la vez, queda la primera.
    await sb.from("app_secrets").upsert([{ k: "vapid_pub", v: b64u(pub) }, { k: "vapid_priv", v: jwk.d! }], { onConflict: "k", ignoreDuplicates: true });
    ({ data } = await sb.from("app_secrets").select("k,v"));
    m = Object.fromEntries((data || []).map((r: { k: string; v: string }) => [r.k, r.v]));
  }
  webpush.setVapidDetails(m.vapid_subject || "https://arandumed.com.py", m.vapid_pub, m.vapid_priv);
  SEC = m;
  return m;
}

type Sub = { endpoint: string; p256dh: string; auth: string; user_id: string; fails: number };
async function send(s: Sub, payload: Record<string, unknown>) {
  try {
    await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), { TTL: 6 * 3600, urgency: "normal" });
    return true;
  } catch (e) {
    const code = (e as { statusCode?: number }).statusCode || 0;
    if (code === 404 || code === 410 || s.fails >= 5) await sb.from("push_subs").delete().eq("endpoint", s.endpoint);
    else await sb.from("push_subs").update({ fails: s.fails + 1 }).eq("endpoint", s.endpoint);
    console.log("push fail", code, String((e as Error).message || e).slice(0, 120));
    return false;
  }
}

function pyNow() {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Asuncion", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, hour: +p.hour };
}
const addDays = (d: string, n: number) => { const t = new Date(d + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const daysTo = (from: string, to: string) => Math.max(0, Math.round((Date.parse(to + "T12:00:00Z") - Date.parse(from + "T12:00:00Z")) / 86400000));

const TABLES: [string, string, string][] = [["progress", "CONAREM", "2027-03-06"], ["progress_fcm", "Examen UNA", "2027-02-03"], ["progress_smi", "Sub MI", "2027-03-06"], ["progress_scg", "Sub Cirugía", "2027-03-06"], ["progress_spd", "Sub Pediatría", "2027-03-06"]];

async function daily() {
  const { day, hour } = pyNow();
  const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,user_id,fails,last_sent").eq("hour", hour).or(`last_sent.is.null,last_sent.lt.${day}`).limit(2000);
  if (!subs || !subs.length) return { hour, sent: 0 };
  const users = [...new Set(subs.map((s) => s.user_id))];
  // El progreso más reciente de cada persona (puede estudiar CONAREM, UNA o una sub)
  const best: Record<string, { data: Record<string, unknown>; upd: string; exam: string; name: string }> = {};
  for (const [t, name, exam] of TABLES) {
    for (let i = 0; i < users.length; i += 200) {
      const { data } = await sb.from(t).select("user_id,data,updated_at").in("user_id", users.slice(i, i + 200));
      for (const r of data || []) if (!best[r.user_id] || r.updated_at > best[r.user_id].upd) best[r.user_id] = { data: r.data || {}, upd: r.updated_at, exam, name };
    }
  }
  let sent = 0;
  for (const u of users) {
    const b = best[u];
    const ans = (b?.data?.ans || {}) as Record<string, { d?: string }>;
    const srs = (b?.data?.srs || {}) as Record<string, { due?: string; last?: string }>;
    const days = new Set<string>();
    for (const k in ans) if (ans[k]?.d) days.add(ans[k].d!);
    for (const k in srs) if (srs[k]?.last) days.add(srs[k].last!);
    const mine = subs.filter((s) => s.user_id === u);
    await sb.from("push_subs").update({ last_sent: day }).in("endpoint", mine.map((s) => s.endpoint));
    if (days.has(day)) continue; // ya estudió hoy: no molestamos
    let streak = 0, k = addDays(day, -1);
    while (days.has(k)) { streak++; k = addDays(k, -1); }
    let due = 0;
    for (const id in srs) { const o = srs[id]; if (o?.due && o.due <= day && o.last !== day) due++; }
    const exam = b?.exam || "2027-03-06", name = b?.name || "CONAREM", left = daysTo(day, exam);
    let title = "AranduMed", body: string;
    if (streak >= 2) { title = `🔥 ${streak} días seguidos`; body = `No cortes la racha: hacé tu sesión de hoy${due ? ` (tenés ${due} repasos)` : ""}.`; }
    else if (due > 0) { title = "📚 Tus repasos de hoy"; body = `Tenés ${due} preguntas para repasar. Faltan ${left} días para el examen ${name}.`; }
    else if (days.size) { title = `🎯 Faltan ${left} días`; body = `10 preguntas hoy y estás más cerca de tu plaza en el examen ${name}.`; }
    else { title = "👋 ¡Empecemos!"; body = `Respondé tus primeras 10 preguntas. Faltan ${left} días para el examen ${name}.`; }
    for (const s of mine) if (await send(s as Sub, { title, body, url: "./?v=hoy", tag: "diario" })) sent++;
  }
  return { hour, sent };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let body: Record<string, string> = {};
  try { body = await req.json(); } catch (_) { /* vacío */ }
  const sec = await secrets();
  if (body.mode === "cron") {
    if (!sec.cron_key || req.headers.get("x-cron-key") !== sec.cron_key) return json({ error: "no autorizado" }, 401);
    return json(await daily());
  }
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: ud } = await sb.auth.getUser(token);
  const uid = ud?.user?.id;
  if (!uid) return json({ error: "Iniciá sesión" }, 401);
  if (body.mode === "pub") return json({ pub: sec.vapid_pub });
  if (body.mode === "test") {
    const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,user_id,fails").eq("user_id", uid);
    let n = 0;
    for (const s of subs || []) if (await send(s as Sub, { title: "🔔 ¡Listo!", body: "Así te van a llegar tus recordatorios de AranduMed.", url: "./?v=hoy", tag: "prueba" })) n++;
    return json({ sent: n });
  }
  if (body.mode === "duel" && body.code) {
    const code = String(body.code).toUpperCase().slice(0, 10);
    const { data: pl } = await sb.from("duel_players").select("user_id,alias,score,finished_at").eq("code", code);
    const me = (pl || []).find((p) => p.user_id === uid);
    if (!me || !me.finished_at) return json({ sent: 0 });
    const others = (pl || []).filter((p) => p.user_id !== uid).map((p) => p.user_id);
    if (!others.length) return json({ sent: 0 });
    const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,user_id,fails").in("user_id", others);
    let n = 0;
    for (const s of subs || []) {
      const rival = (pl || []).find((p) => p.user_id === s.user_id);
      const body2 = rival?.finished_at ? `Sacó ${me.score}/10. Mirá cómo quedó la tabla del duelo ${code}.` : `Sacó ${me.score}/10. ¿Te animás a superarlo? Código ${code}.`;
      if (await send(s as Sub, { title: `⚔️ ${me.alias} terminó el duelo`, body: body2, url: `./?duelo=${code}`, tag: "duelo-" + code })) n++;
    }
    return json({ sent: n });
  }
  if (body.mode === "broadcast") {
    // Solo administradores: aviso manual a un grupo de personas
    const { data: me } = await sb.from("profiles").select("is_admin").eq("id", uid).maybeSingle();
    if (!me?.is_admin) return json({ error: "Solo administradores" }, 403);
    const title = String(body.title || "").slice(0, 60).trim(), text = String(body.body || "").slice(0, 180).trim();
    if (!title || !text) return json({ error: "Falta el título o el mensaje" }, 400);
    const url = /^\.\/(\?[a-z=&0-9]*)?$/i.test(String(body.url || "")) ? String(body.url) : "./";
    const seg = ["activo", "prueba", "sin"].includes(String(body.seg)) ? String(body.seg) : "todos";
    const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,user_id,fails").limit(5000);
    let list = subs || [];
    if (seg !== "todos" && list.length) {
      const ids = [...new Set(list.map((s) => s.user_id))];
      const segOf: Record<string, string> = {};
      for (let i = 0; i < ids.length; i += 200) {
        const { data: ps } = await sb.from("profiles").select("id,trial_active,access_until,fcm_until,smi_until,scg_until,spd_until,carrera_until").in("id", ids.slice(i, i + 200));
        const now = Date.now();
        for (const p of ps || []) {
          const act = [p.access_until, p.fcm_until, p.smi_until, p.scg_until, p.spd_until, p.carrera_until].some((d) => d && Date.parse(d) > now);
          segOf[p.id] = p.trial_active ? "prueba" : act ? "activo" : "sin";
        }
      }
      list = list.filter((s) => (segOf[s.user_id] || "sin") === seg);
    }
    if (body.dry) return json({ n: new Set(list.map((s) => s.user_id)).size, devices: list.length });
    let n = 0;
    for (const s of list) if (await send(s as Sub, { title, body: text, url, tag: "aviso-" + Date.now() })) n++;
    return json({ sent: n, devices: list.length });
  }
  if (body.mode === "paynew") {
    // El comprador avisa que subió un comprobante: avisamos a los administradores (una sola vez por pedido)
    const since = new Date(Date.now() - 15 * 60000).toISOString();
    const { data: rq } = await sb.from("payment_requests").select("id,email,plan_label,amount").eq("user_id", uid).eq("status", "pendiente").eq("notified", false).gte("created_at", since).order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (!rq) return json({ sent: 0 });
    await sb.from("payment_requests").update({ notified: true }).eq("id", rq.id);
    const { data: adm } = await sb.from("profiles").select("id").eq("is_admin", true);
    const ids = (adm || []).map((a) => a.id);
    if (!ids.length) return json({ sent: 0 });
    const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,user_id,fails").in("user_id", ids);
    const gs = "Gs. " + Number(rq.amount || 0).toLocaleString("es-PY");
    let n = 0;
    for (const s of subs || []) if (await send(s as Sub, { title: "💳 Nuevo pago para revisar", body: `${rq.email} · ${rq.plan_label} · ${gs}`, url: "./admin.html?t=pagos", tag: "pago-" + rq.id })) n++;
    return json({ sent: n });
  }
  if (body.mode === "paydone") {
    // Solo administradores: avisa al comprador que su pago se aprobó o se rechazó
    const { data: me } = await sb.from("profiles").select("is_admin").eq("id", uid).maybeSingle();
    if (!me?.is_admin) return json({ error: "Solo administradores" }, 403);
    const { data: rq } = await sb.from("payment_requests").select("id,user_id,plan_label,status,reason").eq("id", Number(body.id) || 0).maybeSingle();
    if (!rq || rq.status === "pendiente") return json({ sent: 0 });
    const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,user_id,fails").eq("user_id", rq.user_id);
    const ok = rq.status === "aprobado";
    const title = ok ? "✅ ¡Tu plan está activo!" : "⚠️ Revisamos tu pago";
    const text = ok ? `${rq.plan_label}: ya podés usarlo. Entrá y seguí donde quedaste.` : `No pudimos aprobarlo${rq.reason ? ": " + String(rq.reason).slice(0, 120) : ""}. Tocá para ver qué hacer.`;
    let n = 0;
    for (const s of subs || []) if (await send(s as Sub, { title, body: text, url: "./?v=hoy", tag: "pago-" + rq.id })) n++;
    return json({ sent: n });
  }
  return json({ error: "modo desconocido" }, 400);
});
