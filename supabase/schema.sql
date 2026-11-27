create table public.medicamentos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  nome_remedio text not null,
  dosagem text not null,
  horario_previsto text not null,
  tomado_hoje boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.medicamentos enable row level security;

create policy "Usuário lê seus medicamentos"
on public.medicamentos for select
using (auth.uid() = user_id);

create policy "Usuário cria seus medicamentos"
on public.medicamentos for insert
with check (auth.uid() = user_id);

create policy "Usuário atualiza seus medicamentos"
on public.medicamentos for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Usuário exclui seus medicamentos"
on public.medicamentos for delete
using (auth.uid() = user_id);
