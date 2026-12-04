-- Registro temporário das rolagens de dados da ferramenta de criação de personagem.
-- "Temporário": cada linha guarda a sessão (aba do navegador) que a criou e expira em 24 horas.
-- Tabelas TEMP do Postgres não servem aqui, porque somem a cada conexão da API.

create table if not exists public.rolagens_sessao (
  id              uuid        primary key default gen_random_uuid(),
  sessao_id       uuid        not null,
  personagem      text        check (char_length(personagem) <= 80),
  jogador         text        check (char_length(jogador) <= 80),
  descricao       text        not null check (char_length(descricao) <= 120),
  parada          smallint    not null check (parada between 0 and 30),
  dificuldade     smallint    not null check (dificuldade between 2 and 10),
  especializacao  boolean     not null default false,
  forca_vontade   boolean     not null default false,
  dados           smallint[]  not null check (cardinality(dados) <= 30),
  extras          smallint[]  not null default '{}' check (cardinality(extras) <= 50),
  sucessos        smallint    not null check (sucessos between 0 and 81),
  resultado       text        not null check (resultado in ('sucesso','falha','falha crítica')),
  rolado_em       timestamptz not null,
  recebido_em     timestamptz not null default now(),
  expira_em       timestamptz not null default now() + interval '24 hours'
);

create index if not exists rolagens_sessao_sessao_idx on public.rolagens_sessao (sessao_id, recebido_em desc);
create index if not exists rolagens_sessao_expira_idx on public.rolagens_sessao (expira_em);

-- Segurança: o site (papel anon) só pode INSERIR, e só nas colunas abaixo.
-- Não pode ler, alterar nem apagar. recebido_em e expira_em são sempre do servidor.
alter table public.rolagens_sessao enable row level security;

revoke all on public.rolagens_sessao from anon, authenticated;
grant insert (sessao_id, personagem, jogador, descricao, parada, dificuldade, especializacao,
              forca_vontade, dados, extras, sucessos, resultado, rolado_em)
  on public.rolagens_sessao to anon;

drop policy if exists "site registra rolagens" on public.rolagens_sessao;
create policy "site registra rolagens" on public.rolagens_sessao
  for insert to anon
  with check (rolado_em between now() - interval '5 minutes' and now() + interval '1 minute');

-- Futuro (quando houver login do Narrador): liberar leitura só para quem for mestre, por exemplo
-- create policy "narrador le rolagens" on public.rolagens_sessao
--   for select to authenticated using (auth.uid() in (select user_id from public.narradores));
-- e grant select on public.rolagens_sessao to authenticated;

-- Limpeza automática de rolagens vencidas (requer a extensão pg_cron, em Database > Extensions):
-- select cron.schedule('limpa-rolagens', '*/30 * * * *', $$delete from public.rolagens_sessao where expira_em < now()$$);
