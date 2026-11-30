-- Execute no SQL Editor do projeto Supabase.
-- A tabela funciona como uma lista de contas autorizadas.
-- Nenhum usuário consegue se conceder acesso administrativo.

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

revoke all on table public.admin_users from anon;
grant select on table public.admin_users to authenticated;

drop policy if exists "Administrators can read their own authorization" on public.admin_users;

create policy "Administrators can read their own authorization"
on public.admin_users
for select
to authenticated
using (user_id = (select auth.uid()));
