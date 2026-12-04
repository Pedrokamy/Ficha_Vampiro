-- v1.1: modo jogo (ficha travada), pedidos de ficha, XP, bônus do mestre, testes pedidos,
-- NPCs, log da campanha, rolagem do mestre com visibilidade e Realtime.
-- Segue planejamento/contrato-api-v1.1.md e os itens 1 a 14 de planejamento/seguranca-v1.1.md.
-- Rodar DEPOIS de 20261205000000_base_desempenho.sql. Tudo numa transação: se der erro, nada muda.

begin;

-- =====================================================================
-- 1. Funções auxiliares (internas; o site não chama)
-- =====================================================================

-- número inteiro seguro de um valor JSON (texto, nulo ou lixo = 0)
create or replace function public._num(j jsonb) returns int
language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(j) = 'number'
              then greatest(-100, least(100, floor((j #>> '{}')::numeric)))::int
              else 0 end;
$$;

-- chaves válidas por categoria (contrato, seção 1)
create or replace function public._chaves(p_cat text) returns text[]
language sql immutable set search_path = '' as $$
  select case p_cat
    when 'attr'  then array['for','des','vig','car','man','apa','per','int','rac']
    when 'hab'   then array['pro','esp','bri','esq','emp','exp','inti','lid','man','lab',
                            'ani','ofi','con','eti','fog','bra','perf','seg','fur','sob',
                            'aca','comp','fin','inv','lei','lin','med','ocu','pol','cie']
    when 'disc'  then array['ani','aus','rap','dem','dom','for','met','ofu','pot','pre','tau']
    when 'antec' then array['ali','cot','fam','ger','inf','lac','men','reb','rec','sta']
    when 'virt'  then array['cons','auto','cor']
    when 'hum'   then array['x']
    when 'fdv'   then array['x']
  end;
$$;

create or replace function public._max(p_cat text) returns int
language sql immutable set search_path = '' as $$
  select case when p_cat in ('hum','fdv') then 10 else 5 end;
$$;

-- valor efetivo de uma característica (mesma conta do site)
create or replace function public._valor(d jsonb, p_cat text, p_chave text) returns int
language plpgsql immutable set search_path = '' as $$
declare v int;
begin
  if p_cat = 'vir' then p_cat := 'virt'; end if;
  if p_cat in ('hum','fdv') then p_chave := 'x'; end if;
  if p_cat is null or p_chave is null or not (p_chave = any(coalesce(public._chaves(p_cat), '{}'::text[]))) then
    raise exception 'característica inválida: %:%', p_cat, p_chave;
  end if;
  if p_cat = 'hum' then
    v := (1 + public._num(d->'virt'->'cons') + public._num(d->'b'->'virt'->'cons'))
       + (1 + public._num(d->'virt'->'auto') + public._num(d->'b'->'virt'->'auto'))
       + public._num(d->'b'->'hum') + public._num(d->'x'->'hum');
    return greatest(0, least(10, v));
  elsif p_cat = 'fdv' then
    v := 1 + public._num(d->'virt'->'cor') + public._num(d->'b'->'virt'->'cor')
       + public._num(d->'b'->'fdv') + public._num(d->'x'->'fdv');
    return greatest(0, least(10, v));
  end if;
  if p_cat = 'attr' and p_chave = 'apa' and d->>'cla' = 'nos' then return 0; end if;
  v := public._num(d->p_cat->p_chave) + public._num(d->'b'->p_cat->p_chave) + public._num(d->'x'->p_cat->p_chave);
  if p_cat in ('attr','virt') then v := v + 1; end if;
  return greatest(0, least(10, v));
end;
$$;

-- valor a partir da referência do site: 'attr:des', 'hab:bri', 'disc:pot', 'vir:auto', 'fdv:x', 'hum:x'
create or replace function public._valor_ref(d jsonb, p_ref text) returns int
language plpgsql immutable set search_path = '' as $$
begin
  if p_ref is null or p_ref = '' then return 0; end if;
  return public._valor(d, split_part(p_ref, ':', 1), split_part(p_ref, ':', 2));
end;
$$;

-- especialização vale se houver texto em esp['a'+k] / esp['h'+k] e a característica estiver em 4 ou mais
create or replace function public._tem_esp(d jsonb, p_ref text) returns boolean
language plpgsql immutable set search_path = '' as $$
declare c text := split_part(coalesce(p_ref,''), ':', 1); k text := split_part(coalesce(p_ref,''), ':', 2); t text;
begin
  if c = 'attr' then t := d->'esp'->>('a' || k);
  elsif c = 'hab' then t := d->'esp'->>('h' || k);
  else return false; end if;
  return coalesce(trim(t), '') <> '' and public._valor(d, c, k) >= 4;
end;
$$;

create or replace function public._disc_do_cla(p_cla text, p_disc text) returns boolean
language sql immutable set search_path = '' as $$
  select p_disc = any(case p_cla
    when 'bru' then array['rap','pot','pre'] when 'gan' then array['ani','for','met']
    when 'mal' then array['aus','dem','ofu'] when 'nos' then array['ani','ofu','pot']
    when 'tor' then array['aus','rap','pre'] when 'tre' then array['aus','dom','tau']
    when 'ven' then array['dom','for','pre'] else array[]::text[] end);
$$;

-- custo em XP do próximo ponto (3ª ed. revisada, contrato seção 4)
create or replace function public._custo(d jsonb, p_cat text, p_chave text) returns int
language plpgsql immutable set search_path = '' as $$
declare a int := public._valor(d, p_cat, p_chave); c int;
begin
  c := case p_cat
    when 'attr' then a * 4
    when 'hab'  then case when a = 0 then 3 else a * 2 end
    when 'disc' then case when a = 0 then 10
                          when d->>'cla' = 'cai' then a * 6
                          when public._disc_do_cla(d->>'cla', p_chave) then a * 5
                          else a * 7 end
    when 'virt' then a * 2
    when 'hum'  then a * 2
    when 'fdv'  then a
  end;
  if c is null then raise exception 'essa característica não se compra com XP'; end if;
  return greatest(c, 1);
end;
$$;

-- soma p_delta em dados.x (onde ficam XP e bônus do mestre)
create or replace function public._x_add(d jsonb, p_cat text, p_chave text, p_delta int) returns jsonb
language plpgsql immutable set search_path = '' as $$
declare x jsonb := case when jsonb_typeof(d->'x') = 'object' then d->'x' else '{}'::jsonb end; s jsonb;
begin
  if p_cat in ('hum','fdv') then
    x := x || jsonb_build_object(p_cat, public._num(x->p_cat) + p_delta);
  else
    s := case when jsonb_typeof(x->p_cat) = 'object' then x->p_cat else '{}'::jsonb end;
    s := s || jsonb_build_object(p_chave, public._num(s->p_chave) + p_delta);
    x := x || jsonb_build_object(p_cat, s);
  end if;
  return d || jsonb_build_object('x', x);
end;
$$;

create or replace function public._x_val(d jsonb, p_cat text, p_chave text) returns int
language sql immutable set search_path = '' as $$
  select case when p_cat in ('hum','fdv') then public._num(d->'x'->p_cat) else public._num(d->'x'->p_cat->p_chave) end;
$$;

-- níveis de dano (c+l+a) e penalidade: 0-1 → 0; 2-3 → 1; 4-5 → 2; 6 → 5; 7 → não rola (null)
create or replace function public._dano(e jsonb) returns int
language sql immutable set search_path = '' as $$
  select greatest(0, public._num(e->'dano'->'c')) + greatest(0, public._num(e->'dano'->'l'))
       + greatest(0, public._num(e->'dano'->'a'));
$$;
create or replace function public._penalidade(n int) returns int
language sql immutable set search_path = '' as $$
  select case when n <= 1 then 0 when n <= 3 then 1 when n <= 5 then 2 when n = 6 then 5 end;
$$;

create or replace function public._nome(u uuid) returns text
language sql stable security definer set search_path = '' as $$
  select coalesce(nullif((select nome from public.perfis where id = u), ''), 'Jogador');
$$;

-- sorteio + regras (extraído do rolar_dados original, sem mudança de regra)
create or replace function public._rolagem(p_parada int, p_dif int, p_esp boolean, p_fv boolean,
  out dados smallint[], out extras smallint[], out acertos int, out uns int, out sucessos int, out resultado text)
language plpgsql volatile set search_path = '' as $$
declare d smallint; pend int;
begin
  dados := '{}'; extras := '{}';
  for i in 1..p_parada loop dados := dados || public._d10(); end loop;
  if p_esp then
    pend := (select count(*) from unnest(dados) v where v = 10);
    while pend > 0 and cardinality(extras) < 50 loop
      d := public._d10(); extras := extras || d; pend := pend - 1;
      if d = 10 then pend := pend + 1; end if;
    end loop;
  end if;
  acertos := (select count(*) from unnest(dados) v where v >= p_dif)
           + (select count(*) from unnest(extras) v where v >= p_dif);
  uns := (select count(*) from unnest(dados) v where v = 1);
  if acertos = 0 and uns > 0 and not p_fv then
    resultado := 'falha crítica'; sucessos := 0;
  else
    sucessos := greatest(acertos - uns, 0) + case when p_fv then 1 else 0 end;
    resultado := case when sucessos > 0 then 'sucesso' else 'falha' end;
  end if;
end;
$$;

-- =====================================================================
-- 2. Tabelas e colunas
-- =====================================================================

-- ---------- fichas ----------
alter table public.fichas
  add column if not exists travada boolean not null default false,
  add column if not exists status  text,
  add column if not exists estado  jsonb not null default '{}'::jsonb;

-- fichas já ligadas a campanha: ativas se o dono está aprovado; senão, saem da campanha
update public.fichas f set campanha_id = null
  where campanha_id is not null
    and not exists (select 1 from public.participantes p
                    where p.campanha_id = f.campanha_id and p.usuario_id = f.dono_id and p.status = 'aprovado');
update public.fichas set status = 'ativa' where campanha_id is not null and status is null;

alter table public.fichas drop constraint if exists fichas_status_check;
alter table public.fichas add constraint fichas_status_check check (
  (campanha_id is null and status is null)
  or (campanha_id is not null and status in ('pendente','ativa','exclusao_pendente')));
-- teto de tamanho pelo texto (pg_column_size mede o valor já comprimido); fichas reais têm ~0,5 KB
alter table public.fichas drop constraint if exists fichas_dados_check;
alter table public.fichas add constraint fichas_dados_check
  check (jsonb_typeof(dados) = 'object' and octet_length(dados::text) < 32768);
alter table public.fichas drop constraint if exists fichas_estado_check;
alter table public.fichas add constraint fichas_estado_check
  check (jsonb_typeof(estado) = 'object' and octet_length(estado::text) < 1024);

-- ---------- participantes ----------
alter table public.participantes
  add column if not exists max_fichas smallint not null default 1 check (max_fichas between 1 and 5);

-- ---------- npcs ----------
create table if not exists public.npcs (
  id            uuid primary key default gen_random_uuid(),
  campanha_id   uuid not null references public.campanhas(id) on delete cascade,
  nome          text not null default '' check (char_length(nome) <= 80),
  tipo          text not null default 'simples' check (tipo in ('simples','completa')),
  dados         jsonb not null default '{}'::jsonb check (jsonb_typeof(dados) = 'object'),
  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  constraint npcs_tamanho check (octet_length(dados::text) < case when tipo = 'simples' then 4096 else 20480 end)
);
create index if not exists npcs_campanha_idx on public.npcs (campanha_id);

-- ---------- pedidos de teste ----------
create table if not exists public.pedidos_teste (
  id          uuid primary key default gen_random_uuid(),
  campanha_id uuid not null references public.campanhas(id) on delete cascade,
  ficha_id    uuid not null references public.fichas(id) on delete cascade,
  jogador_id  uuid not null references auth.users(id) on delete cascade,
  atributo    text not null check (char_length(atributo) <= 20),
  habilidade  text check (char_length(habilidade) <= 20),
  dificuldade smallint not null check (dificuldade between 3 and 10),
  texto       text check (char_length(texto) <= 200),
  status      text not null default 'aberto' check (status in ('aberto','respondido','cancelado')),
  rolagem_id  uuid references public.rolagens_sessao(id) on delete set null,
  criado_em   timestamptz not null default now()
);
create index if not exists pedidos_campanha_idx on public.pedidos_teste (campanha_id, criado_em desc);
create index if not exists pedidos_jogador_idx  on public.pedidos_teste (jogador_id);
create index if not exists pedidos_ficha_idx    on public.pedidos_teste (ficha_id);
create index if not exists pedidos_rolagem_idx  on public.pedidos_teste (rolagem_id) where rolagem_id is not null;

-- ---------- rolagens: autor, visibilidade, NPC, pedido ----------
alter table public.rolagens_sessao
  add column if not exists autor        text   not null default 'jogador' check (autor in ('jogador','mestre')),
  add column if not exists visivel_para uuid[] not null default '{}',
  add column if not exists npc_id       uuid references public.npcs(id) on delete set null,
  add column if not exists pedido_id    uuid references public.pedidos_teste(id) on delete set null;
create index if not exists rolagens_npc_idx    on public.rolagens_sessao (npc_id)    where npc_id is not null;
create index if not exists rolagens_pedido_idx on public.rolagens_sessao (pedido_id) where pedido_id is not null;

-- ---------- XP ----------
create table if not exists public.xp_lancamentos (
  id          uuid primary key default gen_random_uuid(),
  seq         bigint generated always as identity,
  ficha_id    uuid not null references public.fichas(id) on delete cascade,
  campanha_id uuid references public.campanhas(id) on delete set null,
  tipo        text not null check (tipo in ('ganho','compra','anulacao','bonus')),
  valor       int  not null,             -- ganho +n; compra -custo; anulação +custo; bônus 0
  cat         text, chave text, de smallint, para smallint,
  motivo      text check (char_length(motivo) <= 200),
  anulado     boolean not null default false,
  ref         uuid references public.xp_lancamentos(id) on delete set null,
  criado_em   timestamptz not null default now()
);
create index if not exists xp_ficha_idx    on public.xp_lancamentos (ficha_id, seq desc);
create index if not exists xp_campanha_idx on public.xp_lancamentos (campanha_id, criado_em desc);
create index if not exists xp_ref_idx      on public.xp_lancamentos (ref) where ref is not null;

-- ---------- log da campanha ----------
create table if not exists public.log_campanha (
  id          uuid primary key default gen_random_uuid(),
  campanha_id uuid not null references public.campanhas(id) on delete cascade,
  tipo        text not null check (char_length(tipo) <= 40),
  texto       text not null check (char_length(texto) <= 300),
  favorito    boolean not null default false,
  criado_em   timestamptz not null default now()
);
create index if not exists log_campanha_idx on public.log_campanha (campanha_id, criado_em desc);

-- ---------- tentativas de código de convite (limite de 10 por hora) ----------
create table if not exists public.tentativas_convite (
  usuario_id uuid not null,
  criado_em  timestamptz not null default now()
);
create index if not exists tentativas_idx on public.tentativas_convite (usuario_id, criado_em);

-- =====================================================================
-- 3. Triggers
-- =====================================================================

-- guarda da ficha: trava, dados.x, estado, teto de 50 fichas por conta
create or replace function public._fichas_guarda() returns trigger
language plpgsql security definer set search_path = '' as $$
declare via boolean := coalesce(current_setting('app.via_rpc', true), '') = '1';
begin
  if public._dano(new.estado) > 7 then raise exception 'dano acima de 7 níveis'; end if;
  if tg_op = 'INSERT' then
    if not via then
      new.dados := jsonb_set(new.dados, '{x}', '{}'::jsonb);
      new.travada := false; new.status := null; new.campanha_id := null;
      perform pg_advisory_xact_lock(hashtext('fichas:' || new.dono_id::text));
      if (select count(*) from public.fichas where dono_id = new.dono_id) >= 50 then
        raise exception 'limite de 50 fichas por conta';
      end if;
    end if;
    return new;
  end if;
  if new.campanha_id is null then new.status := null; end if;   -- inclui campanha excluída (on delete set null)
  if not via then
    if old.travada and new.dados is distinct from old.dados then
      raise exception 'ficha travada: só muda por XP ou pelo mestre';
    end if;
    new.dados := jsonb_set(new.dados, '{x}', coalesce(old.dados->'x', '{}'::jsonb));  -- dados.x só por função
  end if;
  return new;
end;
$$;
drop trigger if exists fichas_guarda on public.fichas;
create trigger fichas_guarda before insert or update on public.fichas
  for each row execute function public._fichas_guarda();

drop trigger if exists npc_atualizado on public.npcs;
create trigger npc_atualizado before update on public.npcs
  for each row execute function public._ficha_atualizada();

-- log: grava e poda (100 mais recentes não favoritos)
create or replace function public._log(p_campanha uuid, p_tipo text, p_texto text) returns void
language sql security definer set search_path = '' as $$
  insert into public.log_campanha (campanha_id, tipo, texto) values (p_campanha, p_tipo, left(p_texto, 300));
$$;
create or replace function public._podar_log(p_campanha uuid) returns void
language sql security definer set search_path = '' as $$
  delete from public.log_campanha
  where campanha_id = p_campanha and not favorito
    and id not in (select id from public.log_campanha
                   where campanha_id = p_campanha and not favorito
                   order by criado_em desc, id desc limit 100);
$$;
create or replace function public._log_podar() returns trigger
language plpgsql security definer set search_path = '' as $$
begin perform public._podar_log(new.campanha_id); return null; end;
$$;
drop trigger if exists log_podar on public.log_campanha;
create trigger log_podar after insert on public.log_campanha
  for each row execute function public._log_podar();

-- =====================================================================
-- 4. Regras de acesso (RLS) e permissões de tabela
-- =====================================================================

-- campanhas: o código de convite só sai por minhas_campanhas() (mestre)
revoke select on public.campanhas from authenticated;
grant select (id, nome, descricao, mestre_id, criado_em, destaque_titulo, destaque_texto, atualizado_em)
  on public.campanhas to authenticated;

-- fichas: o site grava só nome, dados (se não travada) e estado. campanha_id, status e travada só por função.
revoke insert, update on public.fichas from authenticated;
grant insert (nome, dados, estado), update (nome, dados, estado) on public.fichas to authenticated;
drop policy if exists fichas_criar on public.fichas;
create policy fichas_criar on public.fichas for insert to authenticated
  with check (dono_id = (select auth.uid()));
drop policy if exists fichas_mudar on public.fichas;
create policy fichas_mudar on public.fichas for update to authenticated
  using (dono_id = (select auth.uid())) with check (dono_id = (select auth.uid()));
drop policy if exists fichas_apagar on public.fichas;
create policy fichas_apagar on public.fichas for delete to authenticated
  using (dono_id = (select auth.uid()) and campanha_id is null);

-- rolagens: as próprias, as que o mestre mostrou para você, e todas da campanha para o mestre
drop policy if exists rolagens_ler on public.rolagens_sessao;
create policy rolagens_ler on public.rolagens_sessao for select to authenticated
  using (usuario_id = (select auth.uid())
         or (select auth.uid()) = any(visivel_para)
         or (campanha_id is not null and public.e_mestre(campanha_id)));

-- tabelas novas: o site só lê (NPC: o mestre também muda e apaga)
alter table public.npcs               enable row level security;
alter table public.pedidos_teste      enable row level security;
alter table public.xp_lancamentos     enable row level security;
alter table public.log_campanha       enable row level security;
alter table public.tentativas_convite enable row level security;
revoke all on public.npcs, public.pedidos_teste, public.xp_lancamentos, public.log_campanha,
              public.tentativas_convite from anon, authenticated;
grant select on public.npcs, public.pedidos_teste, public.xp_lancamentos, public.log_campanha to authenticated;
grant update (nome, tipo, dados), delete on public.npcs to authenticated;

drop policy if exists npcs_ler on public.npcs;
create policy npcs_ler on public.npcs for select to authenticated using (public.e_mestre(campanha_id));
drop policy if exists npcs_mudar on public.npcs;
create policy npcs_mudar on public.npcs for update to authenticated
  using (public.e_mestre(campanha_id)) with check (public.e_mestre(campanha_id));
drop policy if exists npcs_apagar on public.npcs;
create policy npcs_apagar on public.npcs for delete to authenticated using (public.e_mestre(campanha_id));

drop policy if exists pedidos_ler on public.pedidos_teste;
create policy pedidos_ler on public.pedidos_teste for select to authenticated
  using (jogador_id = (select auth.uid()) or public.e_mestre(campanha_id));

drop policy if exists xp_ler on public.xp_lancamentos;
create policy xp_ler on public.xp_lancamentos for select to authenticated
  using (exists (select 1 from public.fichas f where f.id = ficha_id and f.dono_id = (select auth.uid()))
         or (campanha_id is not null and public.e_mestre(campanha_id)));

drop policy if exists log_ler on public.log_campanha;
create policy log_ler on public.log_campanha for select to authenticated using (public.e_mestre(campanha_id));

-- =====================================================================
-- 5. Funções chamadas pelo site
-- =====================================================================

-- ---------- convite: 8 caracteres e limite de tentativas ----------
create or replace function public._codigo() returns text
language plpgsql volatile set search_path = '' as $$
declare
  alfa constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  b bytea := extensions.gen_random_bytes(8);
  s text := '';
begin
  for i in 0..7 loop s := s || substr(alfa, (get_byte(b, i) % 32) + 1, 1); end loop;
  return 'NOITE-' || s;
end;
$$;

create or replace function public.criar_campanha(p_nome text, p_descricao text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.campanhas; cod text;
begin
  if auth.uid() is null then raise exception 'entre na sua conta primeiro'; end if;
  if coalesce(trim(p_nome),'') = '' then raise exception 'dê um nome para a campanha'; end if;
  perform pg_advisory_xact_lock(hashtext('campanhas:' || auth.uid()::text));
  if (select count(*) from public.campanhas where mestre_id = auth.uid()) >= 5 then
    raise exception 'limite de 5 campanhas por mestre na fase beta'; end if;
  loop
    cod := public._codigo();
    exit when not exists (select 1 from public.campanhas where codigo = cod);
  end loop;
  insert into public.campanhas (nome, descricao, mestre_id, codigo)
  values (left(trim(p_nome),80), nullif(left(trim(p_descricao),5000),''), auth.uid(), cod)
  returning * into c;
  insert into public.participantes (campanha_id, usuario_id, papel, status)
  values (c.id, auth.uid(), 'mestre', 'aprovado');
  return jsonb_build_object('id', c.id, 'nome', c.nome, 'codigo', c.codigo);
end;
$$;

-- Código errado NÃO gera exceção: devolve {erro}. Exceção desfaria o registro da tentativa.
create or replace function public.entrar_campanha(p_codigo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.campanhas; st text; novo boolean;
begin
  if auth.uid() is null then raise exception 'entre na sua conta primeiro'; end if;
  perform pg_advisory_xact_lock(hashtext('convite:' || auth.uid()::text));
  if (select count(*) from public.tentativas_convite
      where usuario_id = auth.uid() and criado_em > now() - interval '1 hour') >= 10 then
    raise exception 'muitas tentativas de código, tente de novo daqui a uma hora';
  end if;
  insert into public.tentativas_convite (usuario_id) values (auth.uid());
  select * into c from public.campanhas where codigo = upper(trim(p_codigo));
  if not found then return jsonb_build_object('erro', 'código não encontrado'); end if;
  insert into public.participantes (campanha_id, usuario_id, papel, status)
  values (c.id, auth.uid(), 'jogador', 'pendente')
  on conflict (campanha_id, usuario_id) do nothing
  returning true into novo;
  select status into st from public.participantes where campanha_id = c.id and usuario_id = auth.uid();
  if novo then
    perform public._log(c.id, 'entrada_pedida', public._nome(auth.uid()) || ' pediu para entrar');
  end if;
  return jsonb_build_object('campanha_id', c.id, 'nome', c.nome, 'status', st);
end;
$$;

create or replace function public.responder_participante(p_campanha uuid, p_usuario uuid, p_aprovar boolean)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre pode aprovar'; end if;
  if p_usuario = auth.uid() then raise exception 'o mestre já faz parte'; end if;
  update public.participantes set status = case when p_aprovar then 'aprovado' else 'recusado' end
  where campanha_id = p_campanha and usuario_id = p_usuario;
  if not found then raise exception 'jogador não encontrado na campanha'; end if;
  if not p_aprovar then
    update public.fichas set campanha_id = null where campanha_id = p_campanha and dono_id = p_usuario;
  end if;
  perform public._log(p_campanha, case when p_aprovar then 'entrada_aprovada' else 'entrada_recusada' end,
    public._nome(p_usuario) || case when p_aprovar then ' entrou na campanha' else ' foi recusado' end);
end;
$$;

create or replace function public.sair_campanha(p_campanha uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.e_mestre(p_campanha) then raise exception 'o mestre não sai da própria campanha'; end if;
  delete from public.participantes where campanha_id = p_campanha and usuario_id = auth.uid();
  if not found then raise exception 'você não está nessa campanha'; end if;
  update public.fichas set campanha_id = null where campanha_id = p_campanha and dono_id = auth.uid();
  perform public._log(p_campanha, 'jogador_saiu', public._nome(auth.uid()) || ' saiu da campanha');
end;
$$;

create or replace function public.definir_max_fichas(p_campanha uuid, p_usuario uuid, p_max int)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre muda o limite'; end if;
  if p_max is null or p_max not between 1 and 5 then raise exception 'limite de 1 a 5 fichas'; end if;
  update public.participantes set max_fichas = p_max where campanha_id = p_campanha and usuario_id = p_usuario;
  if not found then raise exception 'jogador não encontrado na campanha'; end if;
end;
$$;

-- ---------- vínculo, exclusão e trava da ficha ----------
create or replace function public.pedir_vinculo(p_ficha uuid, p_campanha uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare f public.fichas; p public.participantes; st text;
begin
  select * into f from public.fichas where id = p_ficha for update;
  if not found or f.dono_id is distinct from auth.uid() then raise exception 'ficha não encontrada'; end if;
  if f.campanha_id is not null then raise exception 'a ficha já está numa campanha'; end if;
  select * into p from public.participantes
   where campanha_id = p_campanha and usuario_id = auth.uid() and status = 'aprovado' for update;
  if not found then raise exception 'você não está aprovado nessa campanha'; end if;
  if (select count(*) from public.fichas where campanha_id = p_campanha and dono_id = auth.uid()) >= p.max_fichas then
    raise exception 'limite de % ficha(s) nessa campanha', p.max_fichas;
  end if;
  st := case when p.papel = 'mestre' then 'ativa' else 'pendente' end;
  update public.fichas set campanha_id = p_campanha, status = st where id = p_ficha;
  perform public._log(p_campanha, 'ficha_pedida',
    public._nome(auth.uid()) || ' pediu para usar a ficha ' || coalesce(nullif(f.nome,''), 'sem nome'));
  return jsonb_build_object('status', st);
end;
$$;

create or replace function public.cancelar_vinculo(p_ficha uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.fichas set campanha_id = null
  where id = p_ficha and dono_id = auth.uid() and status = 'pendente';
  if not found then raise exception 'não há pedido pendente para essa ficha'; end if;
end;
$$;

create or replace function public.pedir_exclusao(p_ficha uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare f public.fichas;
begin
  update public.fichas set status = 'exclusao_pendente'
  where id = p_ficha and dono_id = auth.uid() and status = 'ativa' returning * into f;
  if not found then raise exception 'só dá para pedir exclusão de ficha ativa numa campanha'; end if;
  perform public._log(f.campanha_id, 'exclusao_pedida',
    public._nome(auth.uid()) || ' pediu para excluir a ficha ' || coalesce(nullif(f.nome,''), 'sem nome'));
end;
$$;

create or replace function public.cancelar_exclusao(p_ficha uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.fichas set status = 'ativa'
  where id = p_ficha and dono_id = auth.uid() and status = 'exclusao_pendente';
  if not found then raise exception 'não há pedido de exclusão para essa ficha'; end if;
end;
$$;

create or replace function public.responder_ficha(p_ficha uuid, p_aprovar boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare f public.fichas; nm text;
begin
  select * into f from public.fichas where id = p_ficha for update;
  if not found or f.campanha_id is null or not public.e_mestre(f.campanha_id) then
    raise exception 'ficha não encontrada'; end if;
  nm := coalesce(nullif(f.nome,''), 'sem nome');
  if f.status = 'pendente' then
    if p_aprovar then
      update public.fichas set status = 'ativa' where id = p_ficha;
      perform public._log(f.campanha_id, 'ficha_aprovada', 'Ficha ' || nm || ' aprovada');
    else
      update public.fichas set campanha_id = null where id = p_ficha;
      perform public._log(f.campanha_id, 'ficha_recusada', 'Ficha ' || nm || ' recusada');
    end if;
  elsif f.status = 'exclusao_pendente' then
    if p_aprovar then
      perform public._log(f.campanha_id, 'exclusao_aprovada', 'Ficha ' || nm || ' excluída');
      delete from public.fichas where id = p_ficha;
    else
      update public.fichas set status = 'ativa' where id = p_ficha;
      perform public._log(f.campanha_id, 'exclusao_recusada', 'Exclusão da ficha ' || nm || ' recusada');
    end if;
  else
    raise exception 'essa ficha não tem pedido pendente';
  end if;
end;
$$;

create or replace function public.travar_ficha(p_ficha uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.fichas set travada = true
  where id = p_ficha and dono_id = auth.uid() and (status is null or status = 'ativa');
  if not found then raise exception 'ficha não encontrada ou com pedido pendente'; end if;
end;
$$;

create or replace function public.destravar_ficha(p_ficha uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.fichas set travada = false
  where id = p_ficha
    and ((dono_id = auth.uid() and campanha_id is null)
         or (campanha_id is not null and public.e_mestre(campanha_id)));
  if not found then raise exception 'só o mestre destrava ficha de campanha'; end if;
end;
$$;

-- ---------- XP e bônus ----------
create or replace function public.comprar_xp(p_ficha uuid, p_cat text, p_chave text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare f public.fichas; a int; custo int; saldo int; d jsonb;
begin
  if p_cat = 'vir' then p_cat := 'virt'; end if;
  if p_cat is null or p_cat not in ('attr','hab','disc','virt','hum','fdv') then
    raise exception 'isso não se compra com XP'; end if;
  if p_cat in ('hum','fdv') then p_chave := 'x'; end if;
  select * into f from public.fichas where id = p_ficha for update;
  if not found or f.dono_id is distinct from auth.uid() then raise exception 'ficha não encontrada'; end if;
  if f.status is distinct from 'ativa' then raise exception 'XP só em ficha ativa numa campanha'; end if;
  if p_cat = 'attr' and p_chave = 'apa' and f.dados->>'cla' = 'nos' then
    raise exception 'Nosferatu não compra Aparência'; end if;
  a := public._valor(f.dados, p_cat, p_chave);
  if a >= public._max(p_cat) then raise exception 'já está no máximo'; end if;
  custo := public._custo(f.dados, p_cat, p_chave);
  saldo := (select coalesce(sum(valor), 0) from public.xp_lancamentos where ficha_id = p_ficha);
  if saldo < custo then raise exception 'XP insuficiente: custa %, saldo %', custo, saldo; end if;
  d := public._x_add(f.dados, p_cat, p_chave, 1);
  perform set_config('app.via_rpc', '1', true);
  update public.fichas set dados = d where id = p_ficha;
  insert into public.xp_lancamentos (ficha_id, campanha_id, tipo, valor, cat, chave, de, para)
  values (p_ficha, f.campanha_id, 'compra', -custo, p_cat, p_chave, a, a + 1);
  perform public._log(f.campanha_id, 'compra',
    coalesce(nullif(f.nome,''), 'Ficha') || ' comprou ' || p_cat || ':' || p_chave || ' ' || a || '→' || (a+1)
    || ' (' || custo || ' XP)');
  return jsonb_build_object('dados', d, 'saldo', saldo - custo);
end;
$$;

create or replace function public.anular_compra(p_lancamento uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare l public.xp_lancamentos; f public.fichas; d jsonb;
begin
  select * into l from public.xp_lancamentos where id = p_lancamento for update;
  if not found or l.tipo <> 'compra' or l.campanha_id is null or not public.e_mestre(l.campanha_id) then
    raise exception 'compra não encontrada'; end if;
  if l.anulado then raise exception 'compra já anulada'; end if;
  if exists (select 1 from public.xp_lancamentos o
             where o.ficha_id = l.ficha_id and o.tipo = 'compra' and not o.anulado
               and o.cat = l.cat and o.chave = l.chave and o.seq > l.seq) then
    raise exception 'anule antes a compra mais recente dessa característica';
  end if;
  select * into f from public.fichas where id = l.ficha_id for update;
  if public._x_val(f.dados, l.cat, l.chave) < 1 then
    raise exception 'o ponto comprado já foi retirado'; end if;
  d := public._x_add(f.dados, l.cat, l.chave, -1);
  perform set_config('app.via_rpc', '1', true);
  update public.fichas set dados = d where id = f.id;
  update public.xp_lancamentos set anulado = true where id = l.id;
  insert into public.xp_lancamentos (ficha_id, campanha_id, tipo, valor, cat, chave, de, para, ref)
  values (l.ficha_id, l.campanha_id, 'anulacao', -l.valor, l.cat, l.chave, l.para, l.de, l.id);
  perform public._log(l.campanha_id, 'compra_anulada',
    'Mestre anulou ' || l.cat || ':' || l.chave || ' de ' || coalesce(nullif(f.nome,''), 'Ficha')
    || ' (' || (-l.valor) || ' XP devolvidos)');
  return jsonb_build_object('dados', d);
end;
$$;

create or replace function public.enviar_xp(p_campanha uuid, p_fichas uuid[], p_valor int, p_motivo text)
returns int language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre envia XP'; end if;
  if p_valor is null or p_valor not between 1 and 50 then raise exception 'XP de 1 a 50'; end if;
  insert into public.xp_lancamentos (ficha_id, campanha_id, tipo, valor, motivo)
  select f.id, p_campanha, 'ganho', p_valor, nullif(left(trim(coalesce(p_motivo,'')), 200), '')
  from public.fichas f
  where f.id = any(coalesce(p_fichas, '{}')) and f.campanha_id = p_campanha
    and f.status in ('ativa','exclusao_pendente');
  get diagnostics n = row_count;
  if n = 0 then raise exception 'nenhuma ficha ativa selecionada'; end if;
  perform public._log(p_campanha, 'xp_enviado',
    p_valor || ' XP para ' || n || ' ficha(s)' || coalesce(': ' || nullif(left(trim(coalesce(p_motivo,'')), 200), ''), ''));
  return n;
end;
$$;

create or replace function public.conceder_bonus(p_ficha uuid, p_cat text, p_chave text, p_delta int, p_motivo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare f public.fichas; a int; novo int; d jsonb;
begin
  if p_cat = 'vir' then p_cat := 'virt'; end if;
  if p_cat is null or p_cat not in ('attr','hab','disc','antec','virt','hum','fdv') then
    raise exception 'categoria inválida'; end if;
  if p_delta is null or p_delta not in (-1, 1) then raise exception 'bônus é +1 ou -1'; end if;
  if p_cat in ('hum','fdv') then p_chave := 'x'; end if;
  select * into f from public.fichas where id = p_ficha for update;
  if not found or f.campanha_id is null or not public.e_mestre(f.campanha_id)
     or f.status not in ('ativa','exclusao_pendente') then
    raise exception 'ficha não encontrada'; end if;
  if p_cat = 'attr' and p_chave = 'apa' and f.dados->>'cla' = 'nos' then
    raise exception 'Nosferatu não tem Aparência'; end if;
  a := public._valor(f.dados, p_cat, p_chave);
  novo := a + p_delta;
  if novo < 0 or novo > public._max(p_cat) then raise exception 'fora do limite (0 a %)', public._max(p_cat); end if;
  d := public._x_add(f.dados, p_cat, p_chave, p_delta);
  perform set_config('app.via_rpc', '1', true);
  update public.fichas set dados = d where id = p_ficha;
  insert into public.xp_lancamentos (ficha_id, campanha_id, tipo, valor, cat, chave, de, para, motivo)
  values (p_ficha, f.campanha_id, 'bonus', 0, p_cat, p_chave, a, novo, nullif(left(trim(coalesce(p_motivo,'')), 200), ''));
  perform public._log(f.campanha_id, 'bonus',
    'Mestre concedeu ' || case when p_delta > 0 then '+1 ' else '-1 ' end || p_cat || ':' || p_chave
    || ' a ' || coalesce(nullif(f.nome,''), 'Ficha'));
  return jsonb_build_object('dados', d);
end;
$$;

-- ---------- testes pedidos pelo mestre ----------
create or replace function public.pedir_teste(p_ficha uuid, p_atributo text, p_habilidade text,
                                              p_dificuldade int, p_texto text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare f public.fichas; v_id uuid;
begin
  select * into f from public.fichas where id = p_ficha;
  if not found or f.campanha_id is null or not public.e_mestre(f.campanha_id) or f.status <> 'ativa' then
    raise exception 'ficha não encontrada'; end if;
  if coalesce(p_atributo,'') = '' then raise exception 'escolha a característica do teste'; end if;
  perform public._valor_ref(f.dados, p_atributo);            -- valida as chaves
  perform public._valor_ref(f.dados, nullif(p_habilidade,''));
  if p_dificuldade is null or p_dificuldade not between 3 and 10 then raise exception 'dificuldade de 3 a 10'; end if;
  if (select count(*) from public.pedidos_teste where campanha_id = f.campanha_id and status = 'aberto') >= 30 then
    raise exception 'muitos testes em aberto nessa campanha'; end if;
  insert into public.pedidos_teste (campanha_id, ficha_id, jogador_id, atributo, habilidade, dificuldade, texto)
  values (f.campanha_id, f.id, f.dono_id, p_atributo, nullif(p_habilidade,''), p_dificuldade,
          nullif(left(trim(coalesce(p_texto,'')), 200), ''))
  returning id into v_id;
  perform public._log(f.campanha_id, 'teste_pedido',
    'Mestre pediu teste de ' || p_atributo || coalesce(' + ' || nullif(p_habilidade,''), '')
    || ' (dif. ' || p_dificuldade || ') a ' || coalesce(nullif(f.nome,''), 'Ficha'));
  return v_id;
end;
$$;

create or replace function public.cancelar_teste(p_pedido uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.pedidos_teste set status = 'cancelado'
  where id = p_pedido and status = 'aberto' and public.e_mestre(campanha_id);
  if not found then raise exception 'pedido não encontrado ou já respondido'; end if;
end;
$$;

-- ---------- rolagem do jogador ----------
drop function if exists public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text,uuid);
create or replace function public.rolar_dados(
  p_sessao         uuid,
  p_descricao      text,
  p_parada         int,
  p_dificuldade    int,
  p_especializacao boolean default false,
  p_forca_vontade  boolean default false,
  p_personagem     text default null,
  p_jogador        text default null,
  p_ficha          uuid default null,
  p_atributo       text default null,
  p_habilidade     text default null,
  p_mod            int  default 0,
  p_pedido         uuid default null
)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  f public.fichas; pd public.pedidos_teste;
  v_ficha uuid; v_camp uuid;
  v_parada int := p_parada; v_dif int := p_dificuldade;
  v_esp boolean := coalesce(p_especializacao, false); v_fv boolean := coalesce(p_forca_vontade, false);
  v_desc text := p_descricao; v_pers text := p_personagem; v_atr text := p_atributo; v_hab text := p_habilidade;
  v_mod int := coalesce(p_mod, 0); v_pen int;
  rr record; linha public.rolagens_sessao;
begin
  if p_sessao is null then raise exception 'sessão obrigatória'; end if;

  -- limites: por sessão (escolhida pelo site), por usuário e global para quem não tem login
  if (select count(*) from public.rolagens_sessao
      where sessao_id = p_sessao and rolado_em > now() - interval '1 minute') >= 60 then
    raise exception 'muitas rolagens em pouco tempo, espere um instante';
  end if;
  if v_user is not null then
    if (select count(*) from public.rolagens_sessao
        where usuario_id = v_user and rolado_em > now() - interval '1 minute') >= 60 then
      raise exception 'muitas rolagens em pouco tempo, espere um instante';
    end if;
  elsif (select count(*) from public.rolagens_sessao
         where usuario_id is null and rolado_em > now() - interval '1 minute') >= 300 then
    raise exception 'o rolador está muito movimentado, tente em um minuto';
  end if;

  if v_user is not null and p_ficha is not null then
    select * into f from public.fichas where id = p_ficha and dono_id = v_user;
    if found then
      v_ficha := f.id;
      if f.status in ('ativa','exclusao_pendente') and public.e_aprovado(f.campanha_id) then
        v_camp := f.campanha_id;
      end if;
    end if;
  end if;

  if p_pedido is not null then
    select * into pd from public.pedidos_teste where id = p_pedido for update;
    if not found or v_camp is null or pd.status <> 'aberto' or pd.jogador_id is distinct from v_user
       or pd.ficha_id is distinct from v_ficha or pd.campanha_id is distinct from v_camp then
      raise exception 'pedido de teste não encontrado ou já respondido';
    end if;
    v_atr := pd.atributo; v_hab := pd.habilidade; v_dif := pd.dificuldade; v_mod := 0;
    v_desc := coalesce(nullif(trim(p_descricao), ''), pd.texto, 'Teste pedido pelo mestre');
  end if;

  -- ficha travada em campanha (ou teste pedido): a parada vem da ficha, não do site
  if v_camp is not null and (f.travada or p_pedido is not null) then
    if coalesce(v_atr, '') = '' then raise exception 'informe a característica da rolagem'; end if;
    if v_mod not between -3 and 3 then raise exception 'modificador de -3 a +3'; end if;
    v_pen := public._penalidade(public._dano(f.estado));
    if v_pen is null then raise exception 'personagem incapacitado não rola'; end if;
    v_parada := public._valor_ref(f.dados, v_atr) + public._valor_ref(f.dados, nullif(v_hab, '')) + v_mod - v_pen;
    v_parada := greatest(0, least(30, v_parada));
    if v_esp and not (public._tem_esp(f.dados, v_atr) or public._tem_esp(f.dados, v_hab)) then
      raise exception 'especialização só vale com a característica em 4 ou mais';
    end if;
    v_pers := coalesce(nullif(f.nome, ''), v_pers);
  end if;

  if v_parada is null or v_parada < 0 or v_parada > 30 then raise exception 'parada inválida (0 a 30)'; end if;
  if v_dif is null or v_dif < 3 or v_dif > 10 then raise exception 'dificuldade inválida (3 a 10)'; end if;
  if v_parada = 0 and not v_fv then raise exception 'parada vazia'; end if;

  select * into rr from public._rolagem(v_parada, v_dif, v_esp, v_fv);

  insert into public.rolagens_sessao
    (sessao_id, personagem, jogador, descricao, parada, dificuldade, especializacao, forca_vontade,
     dados, extras, acertos, uns, sucessos, resultado, usuario_id, ficha_id, campanha_id, expira_em,
     autor, pedido_id)
  values
    (p_sessao, nullif(left(trim(v_pers),80),''), nullif(left(trim(p_jogador),80),''),
     left(coalesce(v_desc,''),120), v_parada, v_dif, v_esp, v_fv,
     rr.dados, rr.extras, rr.acertos, rr.uns, rr.sucessos, rr.resultado,
     v_user, v_ficha, v_camp, now() + interval '6 hours', 'jogador', p_pedido)
  returning * into linha;

  if p_pedido is not null then
    update public.pedidos_teste set status = 'respondido', rolagem_id = linha.id where id = p_pedido;
    perform public._log(v_camp, 'teste_respondido',
      coalesce(nullif(f.nome,''), 'Ficha') || ' rolou ' || pd.atributo || coalesce(' + ' || pd.habilidade, '')
      || ': ' || rr.resultado || ' (' || rr.sucessos || ' sucesso(s))');
  end if;

  return jsonb_build_object(
    'id', linha.id, 'dados', linha.dados, 'extras', linha.extras, 'acertos', linha.acertos,
    'uns', linha.uns, 'sucessos', linha.sucessos, 'resultado', linha.resultado,
    'rolado_em', linha.rolado_em, 'campanha_id', linha.campanha_id,
    'parada', linha.parada, 'pedido_id', linha.pedido_id);
end;
$$;

-- ---------- rolagem do mestre ----------
create or replace function public.rolar_mestre(
  p_campanha uuid, p_descricao text, p_parada int, p_dificuldade int,
  p_especializacao boolean, p_forca_vontade boolean, p_visivel uuid[], p_npc uuid default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid(); v_vis uuid[]; v_npc text; rr record; linha public.rolagens_sessao;
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre da campanha'; end if;
  if (select count(*) from public.rolagens_sessao
      where usuario_id = v_user and rolado_em > now() - interval '1 minute') >= 60 then
    raise exception 'muitas rolagens em pouco tempo, espere um instante';
  end if;
  if p_parada is null or p_parada < 0 or p_parada > 30 then raise exception 'parada inválida (0 a 30)'; end if;
  if p_dificuldade is null or p_dificuldade < 3 or p_dificuldade > 10 then raise exception 'dificuldade inválida (3 a 10)'; end if;
  if p_parada = 0 and not coalesce(p_forca_vontade,false) then raise exception 'parada vazia'; end if;

  v_vis := array(select distinct u from unnest(coalesce(p_visivel, '{}'::uuid[])) u where u is not null and u <> v_user);
  if cardinality(v_vis) > 50 then raise exception 'jogadores demais'; end if;
  if exists (select 1 from unnest(v_vis) u
             where not exists (select 1 from public.participantes p
                               where p.campanha_id = p_campanha and p.usuario_id = u and p.status = 'aprovado')) then
    raise exception 'só jogadores aprovados da campanha podem ver a rolagem';
  end if;
  if p_npc is not null then
    select nome into v_npc from public.npcs where id = p_npc and campanha_id = p_campanha;
    if not found then raise exception 'NPC não encontrado'; end if;
  end if;

  select * into rr from public._rolagem(p_parada, p_dificuldade, coalesce(p_especializacao,false), coalesce(p_forca_vontade,false));

  insert into public.rolagens_sessao
    (sessao_id, personagem, descricao, parada, dificuldade, especializacao, forca_vontade,
     dados, extras, acertos, uns, sucessos, resultado, usuario_id, campanha_id, expira_em,
     autor, visivel_para, npc_id)
  values
    (v_user, nullif(left(trim(v_npc),80),''), left(coalesce(p_descricao,''),120), p_parada, p_dificuldade,
     coalesce(p_especializacao,false), coalesce(p_forca_vontade,false),
     rr.dados, rr.extras, rr.acertos, rr.uns, rr.sucessos, rr.resultado,
     v_user, p_campanha, now() + interval '6 hours', 'mestre', v_vis, p_npc)
  returning * into linha;

  return jsonb_build_object(
    'id', linha.id, 'dados', linha.dados, 'extras', linha.extras, 'acertos', linha.acertos,
    'uns', linha.uns, 'sucessos', linha.sucessos, 'resultado', linha.resultado,
    'rolado_em', linha.rolado_em, 'visivel_para', linha.visivel_para, 'npc_id', linha.npc_id);
end;
$$;

-- ---------- NPCs ----------
create or replace function public.criar_npc(p_campanha uuid, p_nome text, p_tipo text, p_dados jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre cria NPCs'; end if;
  perform 1 from public.campanhas where id = p_campanha for update;
  if (select count(*) from public.npcs where campanha_id = p_campanha) >= 50 then
    raise exception 'limite de 50 NPCs: apague algum antes';
  end if;
  insert into public.npcs (campanha_id, nome, tipo, dados)
  values (p_campanha, left(trim(coalesce(p_nome,'')), 80), coalesce(p_tipo, 'simples'), coalesce(p_dados, '{}'::jsonb))
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.copiar_npc(p_npc uuid, p_campanha uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare n public.npcs;
begin
  select * into n from public.npcs where id = p_npc;
  if not found or not public.e_mestre(n.campanha_id) then raise exception 'NPC não encontrado'; end if;
  return public.criar_npc(p_campanha, n.nome, n.tipo, n.dados);
end;
$$;

-- ---------- log ----------
create or replace function public.favoritar_log(p_id uuid, p_favorito boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare l public.log_campanha;
begin
  select * into l from public.log_campanha where id = p_id;
  if not found or not public.e_mestre(l.campanha_id) then raise exception 'evento não encontrado'; end if;
  if coalesce(p_favorito, false) and not l.favorito then
    perform 1 from public.campanhas where id = l.campanha_id for update;
    if (select count(*) from public.log_campanha where campanha_id = l.campanha_id and favorito) >= 100 then
      raise exception 'limite de 100 favoritos: desfavorite outro antes';
    end if;
  end if;
  update public.log_campanha set favorito = coalesce(p_favorito, false) where id = p_id;
  if not coalesce(p_favorito, false) then perform public._podar_log(l.campanha_id); end if;
end;
$$;

-- =====================================================================
-- 6. Permissões das funções
-- =====================================================================
-- Fecha tudo e abre só o que o site chama. (O Supabase dá EXECUTE a anon/authenticated por padrão.)
do $$
declare fn record;
begin
  for fn in select p.oid::regprocedure as sig from pg_proc p
            where p.pronamespace = 'public'::regnamespace and p.prokind = 'f' loop
    execute format('revoke all on function %s from public, anon, authenticated', fn.sig);
  end loop;
end $$;

grant execute on function public.e_mestre(uuid), public.e_aprovado(uuid) to authenticated;  -- usadas nas regras (RLS)
grant execute on function
  public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text,uuid,text,text,int,uuid)
  to anon, authenticated;
grant execute on function
  public.criar_campanha(text,text), public.entrar_campanha(text), public.minhas_campanhas(),
  public.responder_participante(uuid,uuid,boolean), public.novo_codigo(uuid),
  public.atualizar_campanha(uuid,text,text,text,text), public.sair_campanha(uuid),
  public.definir_max_fichas(uuid,uuid,int),
  public.pedir_vinculo(uuid,uuid), public.cancelar_vinculo(uuid), public.pedir_exclusao(uuid),
  public.cancelar_exclusao(uuid), public.responder_ficha(uuid,boolean),
  public.travar_ficha(uuid), public.destravar_ficha(uuid),
  public.comprar_xp(uuid,text,text), public.anular_compra(uuid), public.enviar_xp(uuid,uuid[],int,text),
  public.conceder_bonus(uuid,text,text,int,text),
  public.pedir_teste(uuid,text,text,int,text), public.cancelar_teste(uuid),
  public.rolar_mestre(uuid,text,int,int,boolean,boolean,uuid[],uuid),
  public.criar_npc(uuid,text,text,jsonb), public.copiar_npc(uuid,uuid), public.favoritar_log(uuid,boolean)
  to authenticated;

-- =====================================================================
-- 7. Realtime e limpeza
-- =====================================================================
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    if not exists (select 1 from pg_publication_tables
                   where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'rolagens_sessao') then
      alter publication supabase_realtime add table public.rolagens_sessao;
    end if;
    if not exists (select 1 from pg_publication_tables
                   where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'pedidos_teste') then
      alter publication supabase_realtime add table public.pedidos_teste;
    end if;
  end if;
end $$;

select cron.unschedule('limpa-rolagens') where exists (select 1 from cron.job where jobname = 'limpa-rolagens');
select cron.schedule('limpa-rolagens', '*/15 * * * *', $$
  delete from public.rolagens_sessao    where rolado_em < now() - interval '6 hours';
  delete from public.pedidos_teste      where criado_em < now() - interval '6 hours';
  delete from public.tentativas_convite where criado_em < now() - interval '1 hour';
$$);

commit;
