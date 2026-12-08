-- Ataque com alvo. Rodar DEPOIS de 20261208000000_equipamentos.sql. Registra-se sozinha no histórico.
--
-- * golpes: dano rolado contra um alvo (personagem da campanha ou NPC ativo), esperando a absorção do alvo.
-- * npcs.estado: Vitalidade do NPC ({dano:{c,l,a}}).
-- * alvos_campanha(campanha): personagens ativos e NPCs ativos que podem ser alvo (para jogador e mestre).
-- * golpear(rolagem, alvo_ficha, alvo_npc): o jogador manda a rolagem de dano (de rolar_equip) para um alvo.
-- * golpe_mestre(campanha, alvo_ficha, alvo_npc, parada, tipo, atacante): o mestre rola o dano no servidor e cria o golpe.
-- * absorver_golpe(golpe, armaduras, parada, vampiro): o dono da ficha alvo (ou o mestre) rola a absorção no servidor;
--   o sistema compara (dano − sucessos; contusão pela metade em vampiro) e marca na Vitalidade. NPC: só o mestre, com a
--   parada informada. Passou de Incapacitado: torpor (ou Morte Final, se agravado).
-- * cancelar_golpe(golpe): mestre ou quem atacou. zerar_dano_npc(npc): mestre.

begin;

alter table public.npcs add column if not exists estado jsonb not null default '{}'::jsonb;

create table if not exists public.golpes (
  id           uuid primary key default gen_random_uuid(),
  campanha_id  uuid not null references public.campanhas(id) on delete cascade,
  autor_id     uuid references auth.users(id) on delete set null,
  atacante     text not null default '' check (char_length(atacante) <= 80),
  alvo_ficha   uuid references public.fichas(id) on delete cascade,
  alvo_npc     uuid references public.npcs(id) on delete cascade,
  alvo_nome    text not null default '' check (char_length(alvo_nome) <= 80),
  dano         smallint not null check (dano between 0 and 40),
  tipo         text not null check (tipo in ('c','l','a')),
  rolagem_id   uuid unique references public.rolagens_sessao(id) on delete set null,
  status       text not null default 'aberto' check (status in ('aberto','resolvido','cancelado')),
  absorvido    smallint,
  final        smallint,
  criado_em    timestamptz not null default now(),
  resolvido_em timestamptz,
  constraint golpes_um_alvo check ((alvo_ficha is null) <> (alvo_npc is null))
);
create index if not exists golpes_campanha_idx on public.golpes (campanha_id, criado_em desc);
create index if not exists golpes_ficha_idx on public.golpes (alvo_ficha) where status = 'aberto';
alter table public.golpes enable row level security;
revoke all on public.golpes from anon, authenticated;
grant select on public.golpes to authenticated;
drop policy if exists golpes_ler on public.golpes;
create policy golpes_ler on public.golpes for select to authenticated using (
  public.e_mestre(campanha_id) or autor_id = auth.uid()
  or exists (select 1 from public.fichas f where f.id = alvo_ficha and f.dono_id = auth.uid()));

create or replace function public.alvos_campanha(p_campanha uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not (public.e_mestre(p_campanha) or public.e_aprovado(p_campanha)) then raise exception 'campanha não encontrada'; end if;
  return coalesce((select jsonb_agg(x order by x->>'nome') from (
      select jsonb_build_object('tipo','ficha','id',f.id,'nome',coalesce(nullif(f.nome,''),'Sem nome')) x
      from public.fichas f where f.campanha_id = p_campanha and f.status in ('ativa','exclusao_pendente','trava_pendente') and f.travada
      union all
      select jsonb_build_object('tipo','npc','id',n.id,'nome',coalesce(nullif(n.nome,''),'NPC'))
      from public.npcs n where n.campanha_id = p_campanha and n.ativo) s), '[]'::jsonb);
end;
$$;

-- confere o alvo dentro da campanha e devolve o nome
create or replace function public._alvo(p_campanha uuid, p_ficha uuid, p_npc uuid) returns text
language plpgsql stable security definer set search_path = '' as $$
declare nm text;
begin
  if (p_ficha is null) = (p_npc is null) then raise exception 'escolha um alvo'; end if;
  if p_ficha is not null then
    select coalesce(nullif(nome,''),'Sem nome') into nm from public.fichas
    where id = p_ficha and campanha_id = p_campanha and travada and status in ('ativa','exclusao_pendente','trava_pendente');
  else
    select coalesce(nullif(nome,''),'NPC') into nm from public.npcs where id = p_npc and campanha_id = p_campanha and ativo;
  end if;
  if nm is null then raise exception 'alvo não encontrado nesta campanha'; end if;
  return nm;
end;
$$;

create or replace function public._golpe_aviso(g public.golpes) returns void
language plpgsql security definer set search_path = '' as $$
declare dono uuid;
begin
  perform public._avisar('m:' || g.campanha_id, 'golpe', jsonb_build_object('golpe_id', g.id));
  if g.alvo_ficha is not null then
    select dono_id into dono from public.fichas where id = g.alvo_ficha;
    if dono is not null then perform public._avisar('u:' || dono, 'golpe', jsonb_build_object('golpe_id', g.id)); end if;
  end if;
  if g.autor_id is not null then perform public._avisar('u:' || g.autor_id, 'golpe', jsonb_build_object('golpe_id', g.id)); end if;
end;
$$;

create or replace function public.golpear(p_rolagem uuid, p_alvo_ficha uuid default null, p_alvo_npc uuid default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare r public.rolagens_sessao; f public.fichas; nm text; g public.golpes; t text;
begin
  select * into r from public.rolagens_sessao
  where id = p_rolagem and usuario_id = auth.uid() and descricao like 'Dano: %' and rolado_em > now() - interval '30 minutes'
  for update;
  if not found then raise exception 'rolagem de dano não encontrada'; end if;
  select * into f from public.fichas where id = r.ficha_id and dono_id = auth.uid();
  if not found or f.campanha_id is null or not f.travada or not public.e_aprovado(f.campanha_id) then
    raise exception 'só dá para atacar um alvo com ficha em jogo numa campanha';
  end if;
  if exists (select 1 from public.golpes where rolagem_id = p_rolagem) then raise exception 'este dano já foi aplicado'; end if;
  if p_alvo_ficha = f.id then raise exception 'escolha outro alvo'; end if;
  nm := public._alvo(f.campanha_id, p_alvo_ficha, p_alvo_npc);
  t := case when r.descricao like '%(contusão)%' then 'c' when r.descricao like '%(agravado)%' then 'a' else 'l' end;
  insert into public.golpes (campanha_id, autor_id, atacante, alvo_ficha, alvo_npc, alvo_nome, dano, tipo, rolagem_id)
  values (f.campanha_id, auth.uid(), coalesce(nullif(f.nome,''),'Personagem'), p_alvo_ficha, p_alvo_npc, nm, least(40, r.sucessos), t, r.id)
  returning * into g;
  perform public._log(g.campanha_id, 'golpe', g.atacante || ' → ' || g.alvo_nome || ': ' || g.dano || ' de dano '
    || case t when 'c' then 'de contusão' when 'l' then 'letal' else 'agravado' end || ', esperando a absorção');
  perform public._golpe_aviso(g);
  return to_jsonb(g);
end;
$$;

create or replace function public.golpe_mestre(p_campanha uuid, p_alvo_ficha uuid, p_alvo_npc uuid, p_parada int, p_tipo text, p_atacante text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare nm text; rr record; linha public.rolagens_sessao; g public.golpes; v_vis uuid[]; at text := left(coalesce(nullif(trim(p_atacante),''),'Mestre'),80);
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre da campanha'; end if;
  if p_parada is null or p_parada < 1 or p_parada > 30 then raise exception 'dados de dano de 1 a 30'; end if;
  if coalesce(p_tipo,'') not in ('c','l','a') then raise exception 'tipo de dano inválido'; end if;
  nm := public._alvo(p_campanha, p_alvo_ficha, p_alvo_npc);
  v_vis := array(select usuario_id from public.participantes where campanha_id = p_campanha and status = 'aprovado' and papel = 'jogador');
  select * into rr from public._rolagem(p_parada, 6, false, false);
  insert into public.rolagens_sessao
    (sessao_id, personagem, descricao, parada, dificuldade, especializacao, forca_vontade, dados, extras, acertos, uns,
     sucessos, resultado, usuario_id, campanha_id, expira_em, autor, visivel_para)
  values
    (auth.uid(), at, left('Dano: ' || at || ' → ' || nm || ' (' || case p_tipo when 'c' then 'contusão' when 'l' then 'letal' else 'agravado' end || ')', 120),
     p_parada, 6, false, false, rr.dados, rr.extras, rr.acertos, rr.uns, rr.acertos,
     case when rr.acertos > 0 then 'sucesso' else 'falha' end, auth.uid(), p_campanha, now() + interval '6 hours', 'mestre', v_vis)
  returning * into linha;
  insert into public.golpes (campanha_id, autor_id, atacante, alvo_ficha, alvo_npc, alvo_nome, dano, tipo, rolagem_id)
  values (p_campanha, auth.uid(), at, p_alvo_ficha, p_alvo_npc, nm, rr.acertos, p_tipo, linha.id)
  returning * into g;
  perform public._log(p_campanha, 'golpe', at || ' → ' || nm || ': ' || g.dano || ' de dano '
    || case p_tipo when 'c' then 'de contusão' when 'l' then 'letal' else 'agravado' end
    || case when g.dano > 0 then ', esperando a absorção' else '' end);
  if g.dano = 0 then
    update public.golpes set status = 'resolvido', absorvido = 0, final = 0, resolvido_em = now() where id = g.id returning * into g;
  end if;
  perform public._golpe_aviso(g);
  return to_jsonb(g) || jsonb_build_object('dados', linha.dados);
end;
$$;

create or replace function public.absorver_golpe(p_golpe uuid, p_armaduras text[] default '{}', p_parada int default null, p_vampiro boolean default true)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  g public.golpes; f public.fichas; n public.npcs; mestre boolean; eq jsonb; v_arm int := 0; n_arm int; v_base int := 0;
  v_par int; rr record; v_abs int := 0; v_fin int; vamp boolean := true; c0 int; l0 int; a0 int; marca int; sobra int;
  mud jsonb; e jsonb; txt text; dd smallint[] := '{}';
begin
  select * into g from public.golpes where id = p_golpe for update;
  if not found then raise exception 'golpe não encontrado'; end if;
  mestre := public.e_mestre(g.campanha_id);
  if g.status <> 'aberto' then raise exception 'este golpe já foi resolvido'; end if;
  if g.alvo_ficha is not null then
    select * into f from public.fichas where id = g.alvo_ficha for update;
    if not found or (f.dono_id is distinct from auth.uid() and not mestre) then raise exception 'golpe não encontrado'; end if;
    eq := case when jsonb_typeof(f.dados->'eq') = 'array' then f.dados->'eq' else '[]'::jsonb end;
    v_base := case when g.tipo = 'a' then public._valor_ref(f.dados, 'disc:for')
                   else public._valor_ref(f.dados, 'attr:vig') + public._valor_ref(f.dados, 'disc:for') end;
    select count(*), coalesce(sum(public._num(x->'abs')), 0) into n_arm, v_arm
    from jsonb_array_elements(eq) x where x->>'id' = any(coalesce(p_armaduras, '{}')) and public._num(x->'abs') > 0;
    if n_arm < cardinality(coalesce(p_armaduras, '{}')) then raise exception 'armadura não encontrada'; end if;
    v_par := least(30, v_base + v_arm);
  else
    if not mestre then raise exception 'só o mestre resolve golpe em NPC'; end if;
    select * into n from public.npcs where id = g.alvo_npc for update;
    if not found then raise exception 'NPC não encontrado'; end if;
    v_par := greatest(0, least(30, coalesce(p_parada, 0)));
    vamp := coalesce(p_vampiro, true);
  end if;

  if v_par > 0 then
    select * into rr from public._rolagem(v_par, 6, false, false);
    v_abs := rr.acertos; dd := rr.dados;                       -- absorção: 1 não cancela
  end if;
  v_fin := greatest(0, g.dano - v_abs);
  if g.tipo = 'c' and vamp then v_fin := v_fin / 2; end if;

  e := case when g.alvo_ficha is not null then f.estado else n.estado end;
  a0 := greatest(0, public._num(e->'dano'->'a')); l0 := greatest(0, public._num(e->'dano'->'l')); c0 := greatest(0, public._num(e->'dano'->'c'));
  marca := least(v_fin, greatest(0, 7 - a0 - l0 - c0)); sobra := v_fin - marca;

  if g.alvo_ficha is not null then
    mud := jsonb_build_object(g.tipo, marca);
    if sobra > 0 then mud := mud || case when g.tipo = 'a' then '{"morte":1}'::jsonb else '{"torpor":1}'::jsonb end; end if;
    e := public.ajustar_estado(f.id, mud, left('Golpe de ' || g.atacante, 120));
  else
    e := jsonb_set(coalesce(n.estado,'{}'::jsonb), '{dano}', jsonb_build_object('c', c0, 'l', l0, 'a', a0) || jsonb_build_object(g.tipo, public._num(e->'dano'->g.tipo) + marca));
    if sobra > 0 then e := e || case when g.tipo = 'a' then '{"morte":true}'::jsonb else '{"torpor":true}'::jsonb end; end if;
    update public.npcs set estado = e where id = n.id;
  end if;

  update public.golpes set status = 'resolvido', absorvido = v_abs, final = v_fin, resolvido_em = now() where id = g.id returning * into g;
  txt := g.atacante || ' → ' || g.alvo_nome || ': ' || g.dano || ' de dano '
      || case g.tipo when 'c' then 'de contusão' when 'l' then 'letal' else 'agravado' end
      || ', absorveu ' || v_abs || case when g.tipo = 'c' and vamp then ', metade' else '' end || ' = ' || v_fin
      || case when sobra > 0 then case when g.tipo = 'a' then ' (Morte Final)' else ' (torpor)' end else '' end;
  perform public._log(g.campanha_id, 'golpe', txt);
  perform public._golpe_aviso(g);
  return to_jsonb(g) || jsonb_build_object('parada', v_par, 'dados', dd, 'armadura', v_arm, 'sobra', sobra, 'estado', e);
end;
$$;

create or replace function public.cancelar_golpe(p_golpe uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare g public.golpes;
begin
  select * into g from public.golpes where id = p_golpe for update;
  if not found or not (public.e_mestre(g.campanha_id) or g.autor_id = auth.uid()) then raise exception 'golpe não encontrado'; end if;
  if g.status <> 'aberto' then raise exception 'este golpe já foi resolvido'; end if;
  update public.golpes set status = 'cancelado', resolvido_em = now() where id = g.id returning * into g;
  perform public._log(g.campanha_id, 'golpe', 'Golpe cancelado: ' || g.atacante || ' → ' || g.alvo_nome);
  perform public._golpe_aviso(g);
end;
$$;

create or replace function public.zerar_dano_npc(p_npc uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare e jsonb;
begin
  update public.npcs set estado = '{"dano":{"c":0,"l":0,"a":0}}'::jsonb
  where id = p_npc and public.e_mestre(campanha_id) returning estado into e;
  if e is null then raise exception 'NPC não encontrado'; end if;
  return e;
end;
$$;

revoke all on function public._alvo(uuid,uuid,uuid), public._golpe_aviso(public.golpes) from public, anon, authenticated;
revoke all on function public.alvos_campanha(uuid), public.golpear(uuid,uuid,uuid), public.golpe_mestre(uuid,uuid,uuid,int,text,text),
  public.absorver_golpe(uuid,text[],int,boolean), public.cancelar_golpe(uuid), public.zerar_dano_npc(uuid) from public, anon;
grant execute on function public.alvos_campanha(uuid), public.golpear(uuid,uuid,uuid), public.golpe_mestre(uuid,uuid,uuid,int,text,text),
  public.absorver_golpe(uuid,text[],int,boolean), public.cancelar_golpe(uuid), public.zerar_dano_npc(uuid) to authenticated;

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261208010000', 'golpes', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261208010000');

commit;
