-- Área logada: perfis, campanhas com código de convite, participantes, fichas na conta
-- e rolagens ligadas ao usuário, à ficha e à campanha.
--
-- Quem vê o quê:
--   * Jogador: vê e edita só as próprias fichas; vê só as próprias rolagens.
--   * Mestre: vê (sem editar) as fichas e as rolagens da campanha dele, e aprova quem pediu para entrar.
--   * Pendente ou recusado: não vê nada da campanha.
--   * Sem login: continua podendo rolar (rolagem avulsa, expira em 24 h).
-- Toda escrita sensível passa por funções (RPC) que conferem as regras no servidor.

-- ---------- perfis ----------
create table if not exists public.perfis (
  id         uuid primary key references auth.users(id) on delete cascade,
  nome       text not null default '' check (char_length(nome) <= 60),
  criado_em  timestamptz not null default now()
);
alter table public.perfis enable row level security;

create or replace function public._novo_perfil()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (id, nome)
  values (new.id, left(coalesce(new.raw_user_meta_data->>'nome', split_part(new.email,'@',1), ''), 60))
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario after insert on auth.users
  for each row execute function public._novo_perfil();
-- contas criadas antes desta migração também ganham perfil
insert into public.perfis (id, nome)
  select id, left(coalesce(raw_user_meta_data->>'nome', split_part(email,'@',1), ''), 60) from auth.users
  on conflict (id) do nothing;

-- ---------- campanhas e participantes ----------
create table if not exists public.campanhas (
  id         uuid primary key default gen_random_uuid(),
  nome       text not null check (char_length(nome) between 1 and 80),
  descricao  text check (char_length(descricao) <= 500),
  mestre_id  uuid not null references auth.users(id) on delete cascade,
  codigo     text not null unique,
  criado_em  timestamptz not null default now()
);
alter table public.campanhas enable row level security;

create table if not exists public.participantes (
  campanha_id uuid not null references public.campanhas(id) on delete cascade,
  usuario_id  uuid not null references public.perfis(id) on delete cascade,
  papel       text not null check (papel in ('mestre','jogador')),
  status      text not null check (status in ('pendente','aprovado','recusado')),
  criado_em   timestamptz not null default now(),
  primary key (campanha_id, usuario_id)
);
alter table public.participantes enable row level security;
create index if not exists participantes_usuario_idx on public.participantes (usuario_id);

-- ---------- fichas ----------
create table if not exists public.fichas (
  id            uuid primary key default gen_random_uuid(),
  dono_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  campanha_id   uuid references public.campanhas(id) on delete set null,
  nome          text not null default '' check (char_length(nome) <= 80),
  dados         jsonb not null default '{}'::jsonb check (pg_column_size(dados) < 200000),
  atualizado_em timestamptz not null default now()
);
alter table public.fichas enable row level security;
create index if not exists fichas_dono_idx on public.fichas (dono_id);
create index if not exists fichas_campanha_idx on public.fichas (campanha_id);

-- ---------- rolagens: ligar a usuário, ficha e campanha ----------
alter table public.rolagens_sessao
  add column if not exists usuario_id  uuid references auth.users(id) on delete set null,
  add column if not exists ficha_id    uuid references public.fichas(id) on delete set null,
  add column if not exists campanha_id uuid references public.campanhas(id) on delete cascade;
alter table public.rolagens_sessao alter column expira_em drop not null; -- null = permanente (rolagem de campanha)
create index if not exists rolagens_campanha_idx on public.rolagens_sessao (campanha_id, rolado_em desc);
create index if not exists rolagens_usuario_idx on public.rolagens_sessao (usuario_id, rolado_em desc);

-- ---------- funções auxiliares para as regras ----------
create or replace function public.e_mestre(c uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.campanhas where id = c and mestre_id = auth.uid());
$$;
create or replace function public.e_aprovado(c uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.participantes
                 where campanha_id = c and usuario_id = auth.uid() and status = 'aprovado');
$$;

-- ---------- regras de acesso (RLS) ----------
revoke all on public.perfis, public.campanhas, public.participantes, public.fichas from anon, authenticated;

-- perfis: cada um lê e muda o próprio nome; o mestre lê o nome de quem está na campanha dele.
grant select, update (nome) on public.perfis to authenticated;
drop policy if exists perfis_ler on public.perfis;
create policy perfis_ler on public.perfis for select to authenticated using (
  id = auth.uid()
  or exists (select 1 from public.participantes p where p.usuario_id = perfis.id and public.e_mestre(p.campanha_id))
);
drop policy if exists perfis_mudar on public.perfis;
create policy perfis_mudar on public.perfis for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- campanhas: só o mestre e os aprovados leem; criar, mudar código etc. só por função.
grant select on public.campanhas to authenticated;
drop policy if exists campanhas_ler on public.campanhas;
create policy campanhas_ler on public.campanhas for select to authenticated
  using (mestre_id = auth.uid() or public.e_aprovado(id));

-- participantes: cada um vê a própria linha; o mestre vê todas da campanha. Mudanças só por função.
grant select on public.participantes to authenticated;
drop policy if exists participantes_ler on public.participantes;
create policy participantes_ler on public.participantes for select to authenticated
  using (usuario_id = auth.uid() or public.e_mestre(campanha_id));

-- fichas: o dono faz tudo com as suas; o mestre só lê as da campanha.
grant select, insert, update, delete on public.fichas to authenticated;
drop policy if exists fichas_ler on public.fichas;
create policy fichas_ler on public.fichas for select to authenticated
  using (dono_id = auth.uid() or (campanha_id is not null and public.e_mestre(campanha_id)));
drop policy if exists fichas_criar on public.fichas;
create policy fichas_criar on public.fichas for insert to authenticated
  with check (dono_id = auth.uid()
              and (campanha_id is null or public.e_aprovado(campanha_id) or public.e_mestre(campanha_id)));
drop policy if exists fichas_mudar on public.fichas;
create policy fichas_mudar on public.fichas for update to authenticated
  using (dono_id = auth.uid())
  with check (dono_id = auth.uid()
              and (campanha_id is null or public.e_aprovado(campanha_id) or public.e_mestre(campanha_id)));
drop policy if exists fichas_apagar on public.fichas;
create policy fichas_apagar on public.fichas for delete to authenticated using (dono_id = auth.uid());

create or replace function public._ficha_atualizada()
returns trigger language plpgsql set search_path = '' as $$
begin new.atualizado_em := now(); return new; end; $$;
drop trigger if exists ficha_atualizada on public.fichas;
create trigger ficha_atualizada before update on public.fichas
  for each row execute function public._ficha_atualizada();

-- rolagens: ninguém grava direto; cada um lê as suas; o mestre lê as da campanha.
grant select on public.rolagens_sessao to authenticated;
drop policy if exists rolagens_ler on public.rolagens_sessao;
create policy rolagens_ler on public.rolagens_sessao for select to authenticated
  using (usuario_id = auth.uid() or (campanha_id is not null and public.e_mestre(campanha_id)));

-- ---------- funções (RPC) ----------
-- código de convite no formato NOITE-7K2Q (sem letras que confundem, como O/0 e I/1)
create or replace function public._codigo()
returns text language plpgsql volatile set search_path = '' as $$
declare
  alfa constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  b bytea := extensions.gen_random_bytes(4);
  s text := '';
begin
  for i in 0..3 loop s := s || substr(alfa, (get_byte(b, i) % 32) + 1, 1); end loop;
  return 'NOITE-' || s;
end; $$;

create or replace function public.criar_campanha(p_nome text, p_descricao text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.campanhas; cod text;
begin
  if auth.uid() is null then raise exception 'entre na sua conta primeiro'; end if;
  if coalesce(trim(p_nome),'') = '' then raise exception 'dê um nome para a campanha'; end if;
  if (select count(*) from public.campanhas where mestre_id = auth.uid()) >= 20 then
    raise exception 'limite de 20 campanhas por mestre'; end if;
  loop
    cod := public._codigo();
    exit when not exists (select 1 from public.campanhas where codigo = cod);
  end loop;
  insert into public.campanhas (nome, descricao, mestre_id, codigo)
  values (left(trim(p_nome),80), nullif(left(trim(p_descricao),500),''), auth.uid(), cod)
  returning * into c;
  insert into public.participantes (campanha_id, usuario_id, papel, status)
  values (c.id, auth.uid(), 'mestre', 'aprovado');
  return jsonb_build_object('id', c.id, 'nome', c.nome, 'codigo', c.codigo);
end; $$;

create or replace function public.entrar_campanha(p_codigo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.campanhas; st text;
begin
  if auth.uid() is null then raise exception 'entre na sua conta primeiro'; end if;
  select * into c from public.campanhas where codigo = upper(trim(p_codigo));
  if not found then raise exception 'código não encontrado'; end if;
  insert into public.participantes (campanha_id, usuario_id, papel, status)
  values (c.id, auth.uid(), 'jogador', 'pendente')
  on conflict (campanha_id, usuario_id) do nothing;
  select status into st from public.participantes where campanha_id = c.id and usuario_id = auth.uid();
  return jsonb_build_object('campanha_id', c.id, 'nome', c.nome, 'status', st);
end; $$;

create or replace function public.minhas_campanhas()
returns table (campanha_id uuid, nome text, papel text, status text, codigo text)
language sql stable security definer set search_path = '' as $$
  select c.id, c.nome, p.papel, p.status, case when c.mestre_id = auth.uid() then c.codigo end
  from public.participantes p join public.campanhas c on c.id = p.campanha_id
  where p.usuario_id = auth.uid()
  order by p.criado_em desc;
$$;

create or replace function public.responder_participante(p_campanha uuid, p_usuario uuid, p_aprovar boolean)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre pode aprovar'; end if;
  if p_usuario = auth.uid() then raise exception 'o mestre já faz parte'; end if;
  update public.participantes set status = case when p_aprovar then 'aprovado' else 'recusado' end
  where campanha_id = p_campanha and usuario_id = p_usuario;
  if not p_aprovar then
    update public.fichas set campanha_id = null where campanha_id = p_campanha and dono_id = p_usuario;
  end if;
end; $$;

create or replace function public.novo_codigo(p_campanha uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare cod text;
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre pode trocar o código'; end if;
  loop
    cod := public._codigo();
    exit when not exists (select 1 from public.campanhas where codigo = cod);
  end loop;
  update public.campanhas set codigo = cod where id = p_campanha;
  return cod;
end; $$;

-- rolar_dados ganha a ficha (opcional). Com login + ficha numa campanha aprovada,
-- a rolagem fica ligada à campanha e é permanente; sem isso, expira em 24 horas.
drop function if exists public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text);
create or replace function public.rolar_dados(
  p_sessao         uuid,
  p_descricao      text,
  p_parada         int,
  p_dificuldade    int,
  p_especializacao boolean default false,
  p_forca_vontade  boolean default false,
  p_personagem     text default null,
  p_jogador        text default null,
  p_ficha          uuid default null
)
returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  dados  smallint[] := '{}';
  extras smallint[] := '{}';
  d smallint; pend int; acertos int := 0; uns int := 0; liquido int; res text;
  v_user uuid := auth.uid(); v_camp uuid := null; v_ficha uuid := null;
  linha public.rolagens_sessao;
begin
  if p_sessao is null then raise exception 'sessão obrigatória'; end if;
  if p_parada is null or p_parada < 0 or p_parada > 30 then raise exception 'parada inválida (0 a 30)'; end if;
  if p_dificuldade is null or p_dificuldade < 3 or p_dificuldade > 10 then raise exception 'dificuldade inválida (3 a 10)'; end if;
  if p_parada = 0 and not coalesce(p_forca_vontade,false) then raise exception 'parada vazia'; end if;
  if (select count(*) from public.rolagens_sessao r
      where r.sessao_id = p_sessao and r.rolado_em > now() - interval '1 minute') >= 60 then
    raise exception 'muitas rolagens em pouco tempo, espere um instante';
  end if;

  if v_user is not null and p_ficha is not null then
    select f.id, case when f.campanha_id is not null
                       and exists (select 1 from public.participantes p
                                   where p.campanha_id = f.campanha_id and p.usuario_id = v_user and p.status = 'aprovado')
                      then f.campanha_id end
      into v_ficha, v_camp
    from public.fichas f where f.id = p_ficha and f.dono_id = v_user;
  end if;

  for i in 1..p_parada loop dados := dados || public._d10(); end loop;
  if coalesce(p_especializacao,false) then
    pend := (select count(*) from unnest(dados) x where x = 10);
    while pend > 0 and cardinality(extras) < 50 loop
      d := public._d10(); extras := extras || d; pend := pend - 1;
      if d = 10 then pend := pend + 1; end if;
    end loop;
  end if;
  acertos := (select count(*) from unnest(dados) x where x >= p_dificuldade)
           + (select count(*) from unnest(extras) x where x >= p_dificuldade);
  uns := (select count(*) from unnest(dados) x where x = 1);
  if acertos = 0 and uns > 0 and not coalesce(p_forca_vontade,false) then
    res := 'falha crítica'; liquido := 0;
  else
    liquido := greatest(acertos - uns, 0) + case when coalesce(p_forca_vontade,false) then 1 else 0 end;
    res := case when liquido > 0 then 'sucesso' else 'falha' end;
  end if;

  insert into public.rolagens_sessao
    (sessao_id, personagem, jogador, descricao, parada, dificuldade, especializacao, forca_vontade,
     dados, extras, acertos, uns, sucessos, resultado, usuario_id, ficha_id, campanha_id, expira_em)
  values
    (p_sessao, nullif(left(trim(p_personagem),80),''), nullif(left(trim(p_jogador),80),''),
     left(coalesce(p_descricao,''),120), p_parada, p_dificuldade, coalesce(p_especializacao,false),
     coalesce(p_forca_vontade,false), dados, extras, acertos, uns, liquido, res,
     v_user, v_ficha, v_camp, case when v_camp is null then now() + interval '24 hours' end)
  returning * into linha;

  return jsonb_build_object(
    'id', linha.id, 'dados', linha.dados, 'extras', linha.extras, 'acertos', linha.acertos,
    'uns', linha.uns, 'sucessos', linha.sucessos, 'resultado', linha.resultado,
    'rolado_em', linha.rolado_em, 'campanha_id', linha.campanha_id);
end; $$;

-- permissões das funções
revoke all on function public._codigo() from public, anon, authenticated;
revoke all on function public._novo_perfil() from public, anon, authenticated;
revoke all on function public.criar_campanha(text,text) from public, anon;
revoke all on function public.entrar_campanha(text) from public, anon;
revoke all on function public.minhas_campanhas() from public, anon;
revoke all on function public.responder_participante(uuid,uuid,boolean) from public, anon;
revoke all on function public.novo_codigo(uuid) from public, anon;
grant execute on function public.criar_campanha(text,text) to authenticated;
grant execute on function public.entrar_campanha(text) to authenticated;
grant execute on function public.minhas_campanhas() to authenticated;
grant execute on function public.responder_participante(uuid,uuid,boolean) to authenticated;
grant execute on function public.novo_codigo(uuid) to authenticated;
revoke all on function public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text,uuid) from public;
grant execute on function public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text,uuid) to anon, authenticated;
