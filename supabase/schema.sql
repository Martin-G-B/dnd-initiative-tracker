-- Tabla de combatientes para Supabase
-- Ejecuta esto en el SQL Editor de tu proyecto Supabase

create table public.combatants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  initiative integer not null default 0,
  hp integer not null default 0,
  max_hp integer not null default 0,
  type text not null check (type in ('player', 'npc', 'enemy')),
  is_active boolean not null default false,
  created_at timestamptz not null default now()
);

-- Índice útil para ordenar por iniciativa
create index combatants_initiative_idx on public.combatants (initiative desc);

-- Habilitar Row Level Security (ajusta las políticas según tu auth)
alter table public.combatants enable row level security;

create policy "Lectura pública de combatientes"
  on public.combatants for select
  using (true);

create policy "Inserción pública de combatientes"
  on public.combatants for insert
  with check (true);

create policy "Actualización pública de combatientes"
  on public.combatants for update
  using (true);

create policy "Borrado público de combatientes"
  on public.combatants for delete
  using (true);
