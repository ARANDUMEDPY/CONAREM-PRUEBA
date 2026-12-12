-- ============================================================
-- Banco CONAREM — estructura de la base de datos (Supabase)
-- Pegar TODO este archivo en Supabase → SQL Editor → Run.
-- Se puede volver a ejecutar sin romper nada.
-- ============================================================

create extension if not exists pgcrypto with schema extensions;

-- 1) Perfiles de usuario (uno por cuenta)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  access_until timestamptz,          -- hasta cuándo tiene acceso
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

-- Crear el perfil automáticamente cuando alguien se registra
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2) Preguntas (solo las ven usuarios con acceso activo)
create table if not exists public.questions (
  id text primary key,
  area text not null,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 3) Códigos de activación (uso único)
create table if not exists public.access_codes (
  code text primary key,
  days integer not null default 180,
  note text,
  created_at timestamptz not null default now(),
  used_by uuid references auth.users on delete set null,
  used_at timestamptz
);

-- 4) Progreso de cada usuario
create table if not exists public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------- Funciones auxiliares ----------
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

create or replace function public.has_access()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin or (access_until is not null and access_until > now())
                   from public.profiles where id = auth.uid()), false);
$$;

-- Canjear un código: suma los días al acceso del usuario
create or replace function public.redeem_code(p_code text)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare c public.access_codes; new_until timestamptz;
begin
  if auth.uid() is null then raise exception 'Tenés que iniciar sesión'; end if;
  select * into c from public.access_codes where code = upper(trim(p_code)) for update;
  if not found then raise exception 'Código inválido'; end if;
  if c.used_by is not null then raise exception 'Ese código ya fue usado'; end if;
  update public.access_codes set used_by = auth.uid(), used_at = now() where code = c.code;
  update public.profiles
     set access_until = greatest(coalesce(access_until, now()), now()) + make_interval(days => c.days)
   where id = auth.uid()
   returning access_until into new_until;
  return new_until;
end $$;

-- Crear códigos (solo administradores)
create or replace function public.admin_create_codes(p_n integer, p_days integer, p_note text default null)
returns setof text language plpgsql security definer set search_path = public as $$
declare i integer; k text;
begin
  if not public.is_admin() then raise exception 'Solo administradores'; end if;
  for i in 1..least(greatest(p_n,1),200) loop
    loop
      k := upper(substr(translate(encode(extensions.gen_random_bytes(12),'base64'),'+/=0O1IL','XYZ'),1,8));
      exit when length(k) = 8 and not exists (select 1 from public.access_codes where code = k);
    end loop;
    insert into public.access_codes(code, days, note) values (k, p_days, p_note);
    return next k;
  end loop;
end $$;

-- Dar o extender acceso manualmente a un correo (solo administradores)
create or replace function public.admin_set_access(p_email text, p_until timestamptz)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Solo administradores'; end if;
  update public.profiles set access_until = p_until where lower(email) = lower(trim(p_email));
  if not found then raise exception 'No existe un usuario con ese correo'; end if;
end $$;

-- ---------- Seguridad por filas (RLS) ----------
alter table public.profiles     enable row level security;
alter table public.questions    enable row level security;
alter table public.access_codes enable row level security;
alter table public.progress     enable row level security;

drop policy if exists "perfil propio o admin" on public.profiles;
create policy "perfil propio o admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "leer preguntas con acceso" on public.questions;
create policy "leer preguntas con acceso" on public.questions
  for select using (public.has_access());
drop policy if exists "admin escribe preguntas" on public.questions;
create policy "admin escribe preguntas" on public.questions
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin ve codigos" on public.access_codes;
create policy "admin ve codigos" on public.access_codes
  for select using (public.is_admin());
drop policy if exists "admin borra codigos" on public.access_codes;
create policy "admin borra codigos" on public.access_codes
  for delete using (public.is_admin());

drop policy if exists "progreso propio" on public.progress;
create policy "progreso propio" on public.progress
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

revoke execute on function public.redeem_code(text) from public, anon;
revoke execute on function public.admin_create_codes(integer, integer, text) from public, anon;
revoke execute on function public.admin_set_access(text, timestamptz) from public, anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.redeem_code(text) to authenticated;
grant execute on function public.admin_create_codes(integer, integer, text) to authenticated;
grant execute on function public.admin_set_access(text, timestamptz) to authenticated;
grant execute on function public.has_access() to authenticated;
grant execute on function public.is_admin() to authenticated;

-- ============================================================
-- DESPUÉS de registrarte en la web con tu correo, ejecutá esta
-- línea (cambiando el correo) para convertirte en administrador:
--
-- update public.profiles set is_admin = true where email = 'tu-correo@ejemplo.com';
-- ============================================================

-- ---------- Respuestas a los reportes de preguntas (2026-11-28) ----------
alter table public.question_reports
  add column if not exists reply text check (reply is null or char_length(reply) <= 3000),
  add column if not exists verdict text check (verdict is null or verdict in ('corregida','correcta','otro')),
  add column if not exists replied_at timestamptz,
  add column if not exists replied_by uuid,
  add column if not exists reply_seen_at timestamptz;
drop policy if exists "ver mis reportes" on public.question_reports;
create policy "ver mis reportes" on public.question_reports for select using (user_id = (select auth.uid()));
create or replace function public.mark_reports_seen(p_ids bigint[])
returns integer language plpgsql security definer set search_path = public as $$
declare n int;
begin
  update public.question_reports set reply_seen_at = now()
   where id = any(p_ids) and user_id = auth.uid() and reply is not null and reply_seen_at is null;
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.mark_reports_seen(bigint[]) from public, anon;
grant execute on function public.mark_reports_seen(bigint[]) to authenticated;

-- ---------- Venta del banco de Subespecialidad MI (2026-11-28) ----------
create or replace function public.admin_sell_smi(p_email text, p_plan text, p_until timestamptz, p_amount integer, p_method text, p_note text default null)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare em text;
begin
  if not public.is_admin() then raise exception 'Solo administradores'; end if;
  update public.profiles set smi_until = p_until where lower(email) = lower(trim(p_email)) returning email into em;
  if em is null then raise exception 'No existe una cuenta con ese correo. Pedile que se registre primero.'; end if;
  insert into public.sales(email, plan, amount, method, until, note) values (em, p_plan, coalesce(p_amount,0), p_method, p_until, p_note);
  return p_until;
end $$;
revoke all on function public.admin_sell_smi(text,text,timestamptz,integer,text,text) from public, anon;
grant execute on function public.admin_sell_smi(text,text,timestamptz,integer,text,text) to authenticated;

-- ---------- Códigos de acceso por banco (2026-11-29) ----------
-- access_codes.bank in ('CONAREM','FCM','SMI','SCG','CARRERA'); redeem_code_v2(p_code) -> {bank, until};
-- redeem_code(p_code) queda como envoltorio; admin_create_codes(p_n,p_days,p_note,p_bank). Ver migración access_codes_por_banco.

-- ---------- Prueba gratis de 50 preguntas (2026-12-01) ----------
-- trial_set(qid): 50 preguntas fijas (10 por especialidad, 2025-2026). profiles.trial_active marca la prueba.
-- trg_trial_guard: cualquier cambio de access_until fuera de start_trial/admin_activate_trial apaga trial_active.
-- trial_limited() = trial_active; políticas de questions: en prueba solo se leen las del trial_set; FCM solo con has_fcm().
-- start_trial / admin_activate_trial: acceso hasta el examen (07/03/2027) con trial_active = true. Ver migración prueba_50_preguntas.

-- ---------- En línea ahora (2026-12-02) ----------
-- admin_online(): solo admins. «En línea» = devices.last_seen en los últimos 150 s (device_ping late cada 60 s con la app en pantalla).
-- Devuelve {ahora, online:[{email,last,equipos}], ultima_hora, hoy}. Ver migración admin_online.
-- presence(user_id pk, last_seen, donde, label) + presence_ping(p_donde, p_label): latido del simulacro y los mazos (flashcards).
-- admin_online() une devices (app) y presence. Ver migración presence_all_pages.

-- 2026-12-02 · Confirmar el correo desde el panel (admin)
-- admin_unconfirmed(): cuentas con email_confirmed_at nulo. admin_confirm_email(p_id): lo marca confirmado.
-- Ambas SECURITY DEFINER, solo is_admin(); ejecutables por authenticated.

-- 2026-12-02 · trg_trial_guard ahora es BEFORE UPDATE OF access_until y apaga la prueba siempre que se asigne
-- access_until (aunque la fecha sea la misma), salvo am.trial_op='1'. Antes, vender el Completo (misma fecha que la
-- prueba, hasta el examen) dejaba trial_active=true y la alumna seguía viendo solo 50 preguntas.

-- 2026-12-03 · admin_auth_info(p_email): último inicio de sesión, último pedido de recuperar contraseña y confirmación del correo (solo admin).

-- 2026-12-03 · redeem_code_v2: un código CONAREM canjeado en prueba gratis suma los días desde hoy (antes, desde el final de la
-- prueba = examen). admin.html: accBase(p) ignora el acceso de prueba al calcular ventas y regalos.

-- 2026-12-03 · admin_bank_stats(): progreso por alumno en progress_smi / progress_scg / progress_fcm (el panel solo leía progress).

-- 2026-12-03 · page_events_ev_check ahora acepta 'pdf' y 'clase' (antes las vistas de clases y descargas de PDF se descartaban).

-- ===== 2026-12-07: Banco Subespecialidad Pediatría (SPD) =====
-- profiles.spd_until; has_spd(); policy "leer preguntas SPD" (area='SPD' and has_spd());
-- "leer preguntas con acceso" excluye también 'SPD'; tabla progress_spd (RLS propio);
-- admin_sell_spd (solo authenticated + is_admin); access_codes_bank_chk incluye 'SPD';
-- redeem_code_v2 con rama SPD; admin_bank_stats suma progress_spd.
-- Precio aprobado: Gs 450.000. Mientras nadie tenga spd_until, solo el admin lo ve.

-- 2026-12-12 · admin_unblock(p_email) devuelve jsonb {restaurado_hasta, era}
-- Quita el bloqueo de 12 h y también el corte por 3.er tipo de equipo (revoked_reason='dispositivos'):
-- borra devices/device_seen/device_switches, device_kicks=0 y devuelve access_until hasta la última venta CONAREM vigente.
