-- Rolagens de dados auditáveis para a ferramenta de criação de personagem.
--
-- Como funciona:
--   * O site NÃO sorteia nem grava nada direto na tabela. Ele chama a função public.rolar_dados(...).
--   * A função sorteia os d10 no servidor (pgcrypto, gerador criptográfico, com amostragem por rejeição),
--     aplica as regras de Vampiro 3ª ed., grava a rolagem e devolve o resultado pronto.
--   * Cada rolagem fica marcada com a sessão (aba do navegador) e a data, e expira em 24 horas.
--     Uma limpeza automática (pg_cron) apaga as vencidas.
--   * Tabelas TEMP do Postgres não servem: somem ao fim de cada conexão e o mestre não as veria.
--
-- Observação: o tamanho da parada é informado pelo site (a ficha fica no navegador). Os DADOS em si
-- não podem ser forjados, e a parada declarada fica registrada para o Narrador conferir com a ficha.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.rolagens_sessao (
  id              uuid        primary key default gen_random_uuid(),
  sessao_id       uuid        not null,
  personagem      text        check (char_length(personagem) <= 80),
  jogador         text        check (char_length(jogador) <= 80),
  descricao       text        not null check (char_length(descricao) <= 120),
  parada          smallint    not null check (parada between 0 and 30),
  dificuldade     smallint    not null check (dificuldade between 3 and 10),
  especializacao  boolean     not null default false,
  forca_vontade   boolean     not null default false,
  dados           smallint[]  not null,
  extras          smallint[]  not null default '{}',
  acertos         smallint    not null,
  uns             smallint    not null,
  sucessos        smallint    not null,
  resultado       text        not null check (resultado in ('sucesso','falha','falha crítica')),
  rolado_em       timestamptz not null default now(),
  expira_em       timestamptz not null default now() + interval '24 hours'
);

create index if not exists rolagens_sessao_sessao_idx on public.rolagens_sessao (sessao_id, rolado_em desc);
create index if not exists rolagens_sessao_expira_idx on public.rolagens_sessao (expira_em);

-- Ninguém de fora mexe na tabela diretamente: nem ler, nem inserir, nem alterar, nem apagar.
alter table public.rolagens_sessao enable row level security;
revoke all on public.rolagens_sessao from anon, authenticated;

-- d10 sem viés: 4 bytes aleatórios -> inteiro de 0 a 2^32-1; descarta valores acima do maior múltiplo de 10.
create or replace function public._d10()
returns smallint
language plpgsql
volatile
set search_path = ''
as $$
declare
  v bigint;
  lim constant bigint := 4294967290; -- 2^32 - (2^32 % 10)
begin
  loop
    v := ('x' || encode(extensions.gen_random_bytes(4), 'hex'))::bit(32)::bigint;
    if v < lim then
      return (v % 10 + 1)::smallint;
    end if;
  end loop;
end;
$$;

create or replace function public.rolar_dados(
  p_sessao         uuid,
  p_descricao      text,
  p_parada         int,
  p_dificuldade    int,
  p_especializacao boolean default false,
  p_forca_vontade  boolean default false,
  p_personagem     text default null,
  p_jogador        text default null
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  dados  smallint[] := '{}';
  extras smallint[] := '{}';
  d smallint;
  pend int;
  acertos int := 0;
  uns int := 0;
  liquido int;
  res text;
  linha public.rolagens_sessao;
begin
  if p_sessao is null then raise exception 'sessão obrigatória'; end if;
  if p_parada is null or p_parada < 0 or p_parada > 30 then raise exception 'parada inválida (0 a 30)'; end if;
  if p_dificuldade is null or p_dificuldade < 3 or p_dificuldade > 10 then raise exception 'dificuldade inválida (3 a 10)'; end if;
  if p_parada = 0 and not coalesce(p_forca_vontade,false) then raise exception 'parada vazia'; end if;

  -- limite simples contra abuso: até 60 rolagens por minuto por sessão
  if (select count(*) from public.rolagens_sessao r
      where r.sessao_id = p_sessao and r.rolado_em > now() - interval '1 minute') >= 60 then
    raise exception 'muitas rolagens em pouco tempo, espere um instante';
  end if;

  for i in 1..p_parada loop
    dados := dados || public._d10();
  end loop;

  -- especialização: cada 10 rola de novo (os dados extras somam acertos, mas seus 1 não cancelam)
  if coalesce(p_especializacao,false) then
    pend := (select count(*) from unnest(dados) x where x = 10);
    while pend > 0 and cardinality(extras) < 50 loop
      d := public._d10();
      extras := extras || d;
      pend := pend - 1;
      if d = 10 then pend := pend + 1; end if;
    end loop;
  end if;

  acertos := (select count(*) from unnest(dados) x where x >= p_dificuldade)
           + (select count(*) from unnest(extras) x where x >= p_dificuldade);
  uns := (select count(*) from unnest(dados) x where x = 1);

  -- regras: 1 cancela acerto; nenhum acerto e algum 1 = falha crítica;
  -- Força de Vontade dá 1 sucesso automático que não é cancelado e evita a falha crítica.
  if acertos = 0 and uns > 0 and not coalesce(p_forca_vontade,false) then
    res := 'falha crítica'; liquido := 0;
  else
    liquido := greatest(acertos - uns, 0) + case when coalesce(p_forca_vontade,false) then 1 else 0 end;
    res := case when liquido > 0 then 'sucesso' else 'falha' end;
  end if;

  insert into public.rolagens_sessao
    (sessao_id, personagem, jogador, descricao, parada, dificuldade, especializacao, forca_vontade,
     dados, extras, acertos, uns, sucessos, resultado)
  values
    (p_sessao, nullif(left(trim(p_personagem),80),''), nullif(left(trim(p_jogador),80),''),
     left(coalesce(p_descricao,''),120), p_parada, p_dificuldade, coalesce(p_especializacao,false),
     coalesce(p_forca_vontade,false), dados, extras, acertos, uns, liquido, res)
  returning * into linha;

  return jsonb_build_object(
    'id', linha.id, 'dados', linha.dados, 'extras', linha.extras, 'acertos', linha.acertos,
    'uns', linha.uns, 'sucessos', linha.sucessos, 'resultado', linha.resultado, 'rolado_em', linha.rolado_em);
end;
$$;

-- O site (papel anon) só pode chamar a função de rolagem.
revoke all on function public._d10() from public, anon, authenticated;
revoke all on function public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text) from public;
grant execute on function public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text) to anon, authenticated;

-- Limpeza automática a cada 30 minutos (precisa da extensão pg_cron: Database > Extensions > pg_cron).
-- Rode depois de ativar a extensão:
-- select cron.schedule('limpa-rolagens', '*/30 * * * *', $$delete from public.rolagens_sessao where expira_em < now()$$);

-- Futuro (quando houver login do Narrador): liberar leitura só para o mestre, por exemplo
-- create policy "narrador le rolagens" on public.rolagens_sessao
--   for select to authenticated using (auth.uid() in (select user_id from public.narradores));
-- grant select on public.rolagens_sessao to authenticated;
