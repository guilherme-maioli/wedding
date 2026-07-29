-- Tabela de presentes
create table if not exists gifts (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  image_url text,
  target_amount numeric(10,2) not null,
  category text,
  created_at timestamp with time zone default now()
);

-- Tabela de contribuições
create table if not exists contributions (
  id uuid default gen_random_uuid() primary key,
  gift_id uuid references gifts(id) on delete cascade,
  contributor_name text not null,
  contributor_email text not null,
  amount numeric(10,2) not null,
  message text,
  stripe_payment_intent_id text unique,
  status text not null default 'pending',
  created_at timestamp with time zone default now(),
  constraint status_check check (status in ('pending', 'completed', 'failed'))
);

-- Índices para performance
create index if not exists contributions_gift_id_idx on contributions(gift_id);
create index if not exists contributions_status_idx on contributions(status);
create index if not exists contributions_stripe_pi_idx on contributions(stripe_payment_intent_id);

-- Row Level Security
alter table gifts enable row level security;
alter table contributions enable row level security;

-- Políticas para gifts: leitura pública
create policy "gifts_select_public" on gifts
  for select using (true);

-- Políticas para gifts: escrita apenas para autenticados (admin)
create policy "gifts_all_authenticated" on gifts
  for all using (auth.role() = 'authenticated');

-- Políticas para contributions: leitura apenas autenticados
create policy "contributions_select_authenticated" on contributions
  for select using (auth.role() = 'authenticated');

-- Políticas para contributions: service role pode fazer tudo (usado nas API routes)
-- (service_role bypassa RLS automaticamente)
