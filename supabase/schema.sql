-- EngliStudy — Supabase İlerleme Senkronizasyonu ve Yönetici Paneli Şeması
-- Bu dosyayı Supabase Dashboard -> SQL Editor içinde yapıştırıp çalıştırabilirsiniz.
-- Güvenli ve tekrar çalıştırılabilir (idempotent) olarak hazırlanmıştır.

-- 1. Kullanıcı ilerleme tablosu
create table if not exists public.englistudy_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  seen_ids jsonb not null default '[]'::jsonb,
  mistake_ids jsonb not null default '[]'::jsonb,
  history jsonb not null default '[]'::jsonb,
  mastery jsonb not null default '{}'::jsonb,
  preferences jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

comment on table public.englistudy_progress is
  'EngliStudy kullanıcı bazlı çözülen sorular, hata havuzu ve test geçmişi.';

-- 2. updated_at sütununu her güncellemede otomatik yenileyen trigger
create or replace function public.handle_englistudy_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_englistudy_progress_updated_at on public.englistudy_progress;

create trigger trg_englistudy_progress_updated_at
  before update on public.englistudy_progress
  for each row
  execute function public.handle_englistudy_updated_at();

-- 3. Yönetici yetkilendirme tablosu
create table if not exists public.englistudy_admins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users (id) on delete cascade,
  email text unique not null,
  role text not null default 'admin' check (role in ('super_admin', 'admin')),
  created_at timestamptz not null default now(),
  constraint englistudy_admins_email_lower check (email = lower(trim(email)))
);

comment on table public.englistudy_admins is
  'EngliStudy yönetici ve süper yönetici yetkilendirme tablosu.';

-- Süper admin e-posta ön-yetkilendirmesi (şifre EngliStudy Kayıt Ol ekranından belirlenir)
insert into public.englistudy_admins (email, role)
values ('mthnkenc@gmail.com', 'super_admin')
on conflict (email) do update set role = 'super_admin';

-- 4. Security-definer admin kontrol yardımcıları
create or replace function public.is_englistudy_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select (
    auth.uid() is not null
    and exists (
      select 1
      from public.englistudy_admins a
      where a.user_id = auth.uid()
         or (
           a.user_id is null
           and lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
         )
    )
  );
$$;

revoke all on function public.is_englistudy_admin() from anon, public;
grant execute on function public.is_englistudy_admin() to authenticated;

create or replace function public.is_englistudy_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select (
    auth.uid() is not null
    and exists (
      select 1
      from public.englistudy_admins a
      where a.role = 'super_admin'
        and (
          a.user_id = auth.uid()
          or (
            a.user_id is null
            and lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
          )
        )
    )
  );
$$;

revoke all on function public.is_englistudy_super_admin() from anon, public;
grant execute on function public.is_englistudy_super_admin() to authenticated;

-- 5. RLS — englistudy_admins
alter table public.englistudy_admins enable row level security;

drop policy if exists "englistudy_admins_select_admin" on public.englistudy_admins;
create policy "englistudy_admins_select_admin"
  on public.englistudy_admins
  for select
  to authenticated
  using (public.is_englistudy_admin());

drop policy if exists "englistudy_admins_insert_admin" on public.englistudy_admins;
create policy "englistudy_admins_insert_admin"
  on public.englistudy_admins
  for insert
  to authenticated
  with check (public.is_englistudy_admin());

drop policy if exists "englistudy_admins_update_admin" on public.englistudy_admins;
create policy "englistudy_admins_update_admin"
  on public.englistudy_admins
  for update
  to authenticated
  using (public.is_englistudy_admin())
  with check (public.is_englistudy_admin());

drop policy if exists "englistudy_admins_delete_admin" on public.englistudy_admins;
create policy "englistudy_admins_delete_admin"
  on public.englistudy_admins
  for delete
  to authenticated
  using (public.is_englistudy_admin());

-- 6. RLS — englistudy_progress (kullanıcı kendi satırına, admin tüm satırlara erişir)
alter table public.englistudy_progress enable row level security;

drop policy if exists "englistudy_progress_select_own" on public.englistudy_progress;
create policy "englistudy_progress_select_own"
  on public.englistudy_progress
  for select
  to authenticated
  using (auth.uid() = user_id or public.is_englistudy_admin());

drop policy if exists "englistudy_progress_insert_own" on public.englistudy_progress;
create policy "englistudy_progress_insert_own"
  on public.englistudy_progress
  for insert
  to authenticated
  with check (auth.uid() = user_id or public.is_englistudy_admin());

drop policy if exists "englistudy_progress_update_own" on public.englistudy_progress;
create policy "englistudy_progress_update_own"
  on public.englistudy_progress
  for update
  to authenticated
  using (auth.uid() = user_id or public.is_englistudy_admin())
  with check (auth.uid() = user_id or public.is_englistudy_admin());

drop policy if exists "englistudy_progress_delete_own" on public.englistudy_progress;
create policy "englistudy_progress_delete_own"
  on public.englistudy_progress
  for delete
  to authenticated
  using (auth.uid() = user_id or public.is_englistudy_admin());

-- 7. Site ayarları tablosu (singleton)
create table if not exists public.englistudy_settings (
  id integer primary key default 1 check (id = 1),
  guest_free_tests integer not null default 1 check (guest_free_tests >= 0 and guest_free_tests <= 50),
  pass_threshold integer not null default 82 check (pass_threshold >= 50 and pass_threshold <= 100),
  hero_video_id text not null default 'Ueqm3PQKYPk',
  hero_video_start integer not null default 45 check (hero_video_start >= 0),
  announcement_text text not null default '',
  announcement_active boolean not null default false,
  disabled_static_ids jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_englistudy_settings_updated_at on public.englistudy_settings;
create trigger trg_englistudy_settings_updated_at
  before update on public.englistudy_settings
  for each row
  execute function public.handle_englistudy_updated_at();

insert into public.englistudy_settings (id)
values (1)
on conflict (id) do nothing;

alter table public.englistudy_settings enable row level security;

drop policy if exists "englistudy_settings_select_public" on public.englistudy_settings;
create policy "englistudy_settings_select_public"
  on public.englistudy_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "englistudy_settings_insert_admin" on public.englistudy_settings;
create policy "englistudy_settings_insert_admin"
  on public.englistudy_settings
  for insert
  to authenticated
  with check (public.is_englistudy_admin());

drop policy if exists "englistudy_settings_update_admin" on public.englistudy_settings;
create policy "englistudy_settings_update_admin"
  on public.englistudy_settings
  for update
  to authenticated
  using (public.is_englistudy_admin())
  with check (public.is_englistudy_admin());

-- 8. Dinamik içerik tablosu (soru, eşleştirme, çeviri)
create table if not exists public.englistudy_custom_items (
  id text primary key,
  kind text not null check (kind in ('quiz', 'matching', 'translation')),
  level text not null check (level in ('A1', 'A2', 'B1', 'B2')),
  unit text,
  payload jsonb not null,
  is_active boolean not null default true,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_englistudy_custom_items_updated_at on public.englistudy_custom_items;
create trigger trg_englistudy_custom_items_updated_at
  before update on public.englistudy_custom_items
  for each row
  execute function public.handle_englistudy_updated_at();

alter table public.englistudy_custom_items enable row level security;

drop policy if exists "englistudy_custom_items_select_public" on public.englistudy_custom_items;
drop policy if exists "englistudy_custom_items_select_anon" on public.englistudy_custom_items;
create policy "englistudy_custom_items_select_anon"
  on public.englistudy_custom_items
  for select
  to anon
  using (is_active = true);

drop policy if exists "englistudy_custom_items_select_auth" on public.englistudy_custom_items;
create policy "englistudy_custom_items_select_auth"
  on public.englistudy_custom_items
  for select
  to authenticated
  using (is_active = true or public.is_englistudy_admin());

drop policy if exists "englistudy_custom_items_insert_admin" on public.englistudy_custom_items;
create policy "englistudy_custom_items_insert_admin"
  on public.englistudy_custom_items
  for insert
  to authenticated
  with check (public.is_englistudy_admin());

drop policy if exists "englistudy_custom_items_update_admin" on public.englistudy_custom_items;
create policy "englistudy_custom_items_update_admin"
  on public.englistudy_custom_items
  for update
  to authenticated
  using (public.is_englistudy_admin())
  with check (public.is_englistudy_admin());

drop policy if exists "englistudy_custom_items_delete_admin" on public.englistudy_custom_items;
create policy "englistudy_custom_items_delete_admin"
  on public.englistudy_custom_items
  for delete
  to authenticated
  using (public.is_englistudy_admin());

-- 9. Yönetici RPC fonksiyonları
create or replace function public.englistudy_check_admin()
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := auth.uid();
  v_email text := lower(coalesce(auth.jwt() ->> 'email', ''));
  v_row public.englistudy_admins%rowtype;
begin
  if v_uid is null then
    return jsonb_build_object('is_admin', false, 'role', null, 'email', null);
  end if;

  select * into v_row
  from public.englistudy_admins
  where user_id = v_uid
  limit 1;

  if found then
    return jsonb_build_object('is_admin', true, 'role', v_row.role, 'email', v_row.email);
  end if;

  if v_email <> '' then
    select * into v_row
    from public.englistudy_admins
    where user_id is null
      and lower(email) = v_email
    limit 1;

    if found and exists (
      select 1 from auth.users where id = v_uid and lower(email) = v_email
    ) then
      update public.englistudy_admins
      set user_id = v_uid
      where id = v_row.id;

      return jsonb_build_object('is_admin', true, 'role', v_row.role, 'email', v_row.email);
    end if;
  end if;

  return jsonb_build_object('is_admin', false, 'role', null, 'email', v_email);
end;
$$;

revoke all on function public.englistudy_check_admin() from anon, public;
grant execute on function public.englistudy_check_admin() to authenticated;

create or replace function public.admin_list_users()
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_result jsonb;
begin
  if not public.is_englistudy_admin() then
    raise exception 'Yetkisiz erisim';
  end if;

  select coalesce(jsonb_agg(row_data order by created_at desc), '[]'::jsonb)
  into v_result
  from (
    select
      u.id as user_id,
      u.email as email,
      coalesce(p.display_name, u.raw_user_meta_data ->> 'display_name', split_part(u.email, '@', 1)) as display_name,
      u.created_at as created_at,
      u.last_sign_in_at as last_sign_in_at,
      u.email_confirmed_at as email_confirmed_at,
      a.role as admin_role,
      coalesce(jsonb_array_length(case when jsonb_typeof(p.seen_ids) = 'array' then p.seen_ids else '[]'::jsonb end), 0) as seen_count,
      coalesce(jsonb_array_length(case when jsonb_typeof(p.mistake_ids) = 'array' then p.mistake_ids else '[]'::jsonb end), 0) as mistake_count,
      coalesce(jsonb_array_length(case when jsonb_typeof(p.history) = 'array' then p.history else '[]'::jsonb end), 0) as tests_count,
      coalesce(p.mastery, '{}'::jsonb) as mastery,
      p.updated_at as updated_at
    from auth.users u
    left join public.englistudy_progress p on p.user_id = u.id
    left join public.englistudy_admins a on (a.user_id = u.id or lower(a.email) = lower(u.email))
  ) as row_data;

  return v_result;
end;
$$;

revoke all on function public.admin_list_users() from anon, public;
grant execute on function public.admin_list_users() to authenticated;

create or replace function public.admin_update_user_mastery(target_user_id uuid, new_mastery jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public.is_englistudy_admin() then
    raise exception 'Yetkisiz erisim';
  end if;

  insert into public.englistudy_progress (user_id, mastery, updated_at)
  values (target_user_id, coalesce(new_mastery, '{}'::jsonb), now())
  on conflict (user_id) do update
    set mastery = coalesce(new_mastery, '{}'::jsonb),
        updated_at = now();

  return jsonb_build_object('ok', true, 'user_id', target_user_id);
end;
$$;

revoke all on function public.admin_update_user_mastery(uuid, jsonb) from anon, public;
grant execute on function public.admin_update_user_mastery(uuid, jsonb) to authenticated;

create or replace function public.admin_reset_user_progress(target_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public.is_englistudy_admin() then
    raise exception 'Yetkisiz erisim';
  end if;

  insert into public.englistudy_progress (user_id, seen_ids, mistake_ids, history, mastery, updated_at)
  values (target_user_id, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, '{}'::jsonb, now())
  on conflict (user_id) do update
    set seen_ids = '[]'::jsonb,
        mistake_ids = '[]'::jsonb,
        history = '[]'::jsonb,
        mastery = '{}'::jsonb,
        updated_at = now();

  return jsonb_build_object('ok', true, 'user_id', target_user_id);
end;
$$;

revoke all on function public.admin_reset_user_progress(uuid) from anon, public;
grant execute on function public.admin_reset_user_progress(uuid) to authenticated;

create or replace function public.admin_upsert_admin(target_email text, target_role text default 'admin')
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_email text := lower(trim(coalesce(target_email, '')));
  v_role text := coalesce(target_role, 'admin');
  v_uid uuid;
begin
  if not public.is_englistudy_admin() then
    raise exception 'Yetkisiz erisim';
  end if;

  if v_email = '' or position('@' in v_email) = 0 then
    raise exception 'Gecersiz e-posta adresi';
  end if;

  if v_role not in ('admin', 'super_admin') then
    raise exception 'Gecersiz rol';
  end if;

  if v_role = 'super_admin' and not public.is_englistudy_super_admin() then
    raise exception 'Sadece super_admin baska bir super_admin atayabilir';
  end if;

  select id into v_uid
  from auth.users
  where lower(email) = v_email
  limit 1;

  insert into public.englistudy_admins (user_id, email, role)
  values (v_uid, v_email, v_role)
  on conflict (email) do update
    set role = v_role,
        user_id = coalesce(excluded.user_id, public.englistudy_admins.user_id);

  return jsonb_build_object('ok', true, 'email', v_email, 'role', v_role, 'user_id', v_uid);
end;
$$;

revoke all on function public.admin_upsert_admin(text, text) from anon, public;
grant execute on function public.admin_upsert_admin(text, text) to authenticated;

create or replace function public.admin_remove_admin(target_email text)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_email text := lower(trim(coalesce(target_email, '')));
  v_target public.englistudy_admins%rowtype;
  v_super_count integer;
begin
  if not public.is_englistudy_admin() then
    raise exception 'Yetkisiz erisim';
  end if;

  select * into v_target
  from public.englistudy_admins
  where lower(email) = v_email
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Yonetici kaydi bulunamadi');
  end if;

  if v_target.role = 'super_admin' then
    if not public.is_englistudy_super_admin() then
      raise exception 'super_admin yetkisi sadece baska bir super_admin tarafindan kaldirilabilir';
    end if;

    select count(*) into v_super_count
    from public.englistudy_admins
    where role = 'super_admin';

    if v_super_count <= 1 then
      raise exception 'Sistemdeki son super_admin kaldirilamaz';
    end if;
  end if;

  delete from public.englistudy_admins where id = v_target.id;
  return jsonb_build_object('ok', true, 'email', v_email);
end;
$$;

revoke all on function public.admin_remove_admin(text) from anon, public;
grant execute on function public.admin_remove_admin(text) to authenticated;

create or replace function public.admin_confirm_user_email(target_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public.is_englistudy_admin() then
    raise exception 'Yetkisiz erisim';
  end if;

  update auth.users
  set email_confirmed_at = coalesce(email_confirmed_at, now())
  where id = target_user_id;

  return jsonb_build_object('ok', true, 'user_id', target_user_id);
end;
$$;

revoke all on function public.admin_confirm_user_email(uuid) from anon, public;
grant execute on function public.admin_confirm_user_email(uuid) to authenticated;
