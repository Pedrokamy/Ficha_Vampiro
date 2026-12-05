-- Rolagem e estado na campanha. Rodar DEPOIS de 20261205070000_valida_ficha.sql. Registra-se sozinha no histórico.
--
-- * rolar_dados: versiona a correção B de segurança v1.3 (já aplicada em produção pelo SQL Editor em 04/12):
--   ficha destravada em campanha rola como avulsa; na campanha só vale a parada calculada pelo servidor.
-- * _valor_ref: Virtude ('vir:...') nunca rende mais dados que a Humanidade (V:tM Revisada).
-- * ajustar_estado: em campanha, só o mestre tira do torpor ou desfaz a Morte Final.

begin;

create or replace function public._valor_ref(d jsonb, p_ref text) returns int
language plpgsql immutable set search_path = '' as $$
begin
  if p_ref is null or p_ref = '' then return 0; end if;
  if split_part(p_ref, ':', 1) = 'vir' then
    return least(public._valor(d, 'vir', split_part(p_ref, ':', 2)), public._valor(d, 'hum', 'x'));
  end if;
  return public._valor(d, split_part(p_ref, ':', 1), split_part(p_ref, ':', 2));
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
  rr record; linha public.rolagens_sessao; v_estado jsonb; v_fdv int;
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
    select * into f from public.fichas where id = p_ficha and dono_id = v_user for update;
    if found then
      v_ficha := f.id;
      if f.status in ('ativa','exclusao_pendente','trava_pendente') and public.e_aprovado(f.campanha_id) then
        v_camp := f.campanha_id;
      end if;
    end if;
  end if;

  -- ficha destravada não rola na mesa: a parada viria do site (vira rolagem avulsa)
  if v_camp is not null and not f.travada and p_pedido is null then
    v_camp := null;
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

  -- Força de Vontade com ficha travada: debita 1 do valor temporário (estado.fdv)
  if v_fv and v_ficha is not null and f.travada then
    v_fdv := public._estado_val(f.estado, 'fdv', public._valor(f.dados, 'fdv', 'x'));
    if v_fdv <= 0 then raise exception 'sem Força de Vontade temporária'; end if;
    v_estado := f.estado || jsonb_build_object('fdv', v_fdv - 1);
    update public.fichas set estado = v_estado where id = v_ficha;
    if v_camp is not null then
      perform public._log(v_camp, 'estado', coalesce(nullif(f.nome,''), 'Ficha') || ': FV temporária −1 · '
        || left(coalesce(nullif(trim(v_desc),''), 'rolagem'), 120));
    end if;
  end if;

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
    'parada', linha.parada, 'pedido_id', linha.pedido_id,
    'estado', case when v_ficha is not null then coalesce(v_estado, f.estado) end);
end;
$$;

revoke all on function public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text,uuid,text,text,int,uuid) from public;
grant execute on function public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text,uuid,text,text,int,uuid) to anon, authenticated;

create or replace function public.ajustar_estado(p_ficha uuid, p_mudancas jsonb, p_motivo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  f public.fichas; k text; e jsonb;
  s0 int; w0 int; c0 int; l0 int; a0 int;
  s1 int; w1 int; c1 int; l1 int; a1 int;
  smax int; wmax int; t0 boolean; m0 boolean; t1 boolean; m1 boolean; partes text[] := '{}'; mestre boolean; txt text;
begin
  if p_mudancas is null or jsonb_typeof(p_mudancas) <> 'object' then raise exception 'mudanças inválidas'; end if;
  for k in select jsonb_object_keys(p_mudancas) loop
    if k not in ('sangue','fdv','c','l','a','torpor','morte') then raise exception 'chave inválida: %', k; end if;
    if k in ('torpor','morte') then
      if (p_mudancas->>k) not in ('0','1','true','false') then raise exception '% aceita 0 ou 1', k; end if;
    elsif jsonb_typeof(p_mudancas->k) <> 'number' or abs(public._num(p_mudancas->k)) > 50 then
      raise exception 'valor inválido em %', k; end if;
  end loop;
  if char_length(coalesce(p_motivo,'')) > 120 then raise exception 'motivo com até 120 caracteres'; end if;

  select * into f from public.fichas where id = p_ficha for update;
  if not found then raise exception 'ficha não encontrada'; end if;
  mestre := f.campanha_id is not null and public.e_mestre(f.campanha_id);
  if f.dono_id is distinct from auth.uid() and not mestre then raise exception 'ficha não encontrada'; end if;

  e := f.estado;
  smax := public._sangue_max(f.dados);
  wmax := public._valor(f.dados, 'fdv', 'x');
  s0 := public._estado_val(e, 'sangue', smax);
  w0 := public._estado_val(e, 'fdv', wmax);
  c0 := greatest(0, public._num(e->'dano'->'c'));
  l0 := greatest(0, public._num(e->'dano'->'l'));
  a0 := greatest(0, public._num(e->'dano'->'a'));

  s1 := greatest(0, least(smax, s0 + public._num(p_mudancas->'sangue')));
  w1 := greatest(0, least(wmax, w0 + public._num(p_mudancas->'fdv')));
  -- dano total até 7: o agravado tem prioridade, depois o letal, depois a contusão
  a1 := greatest(0, least(7,           a0 + public._num(p_mudancas->'a')));
  l1 := greatest(0, least(7 - a1,      l0 + public._num(p_mudancas->'l')));
  c1 := greatest(0, least(7 - a1 - l1, c0 + public._num(p_mudancas->'c')));

  t0 := coalesce((e->>'torpor')::boolean, false);
  m0 := coalesce((e->>'morte')::boolean, false);
  t1 := case when p_mudancas ? 'torpor' then (p_mudancas->>'torpor') in ('1','true') else t0 end;
  m1 := case when p_mudancas ? 'morte'  then (p_mudancas->>'morte')  in ('1','true') else m0 end;

  -- em campanha, só o mestre tira do torpor ou desfaz a Morte Final (o jogador pode marcar, pelo dano)
  if f.campanha_id is not null and not mestre and ((t0 and not t1) or (m0 and not m1)) then
    raise exception 'só o mestre tira do torpor ou desfaz a Morte Final';
  end if;

  if s1 <> s0 then partes := partes || ('Sangue ' || case when s1 > s0 then '+' else '−' end || abs(s1 - s0)); end if;
  if w1 <> w0 then partes := partes || ('FV temporária ' || case when w1 > w0 then '+' else '−' end || abs(w1 - w0)); end if;
  if c1 <> c0 then partes := partes || ('contusão ' || case when c1 > c0 then '+' else '−' end || abs(c1 - c0)); end if;
  if l1 <> l0 then partes := partes || ('letal ' || case when l1 > l0 then '+' else '−' end || abs(l1 - l0)); end if;
  if a1 <> a0 then partes := partes || ('agravado ' || case when a1 > a0 then '+' else '−' end || abs(a1 - a0)); end if;

  if t1 and not t0 then partes := partes || 'entrou em torpor'::text; end if;
  if t0 and not t1 then partes := partes || 'saiu do torpor'::text; end if;
  if m1 and not m0 then partes := partes || 'Morte Final'::text; end if;
  if m0 and not m1 then partes := partes || 'Morte Final desmarcada'::text; end if;

  e := e || jsonb_build_object('torpor', t1, 'morte', m1) || jsonb_build_object('sangue', s1, 'fdv', w1, 'dano', jsonb_build_object('c', c1, 'l', l1, 'a', a1));
  update public.fichas set estado = e where id = p_ficha;

  if f.campanha_id is not null and cardinality(partes) > 0 then
    txt := case when mestre and f.dono_id is distinct from auth.uid() then 'Mestre → ' else '' end
        || coalesce(nullif(f.nome,''), 'Ficha') || ': ' || array_to_string(partes, ', ')
        || coalesce(' · ' || nullif(trim(p_motivo), ''), '');
    perform public._log(f.campanha_id, 'estado', txt);
  end if;
  return e;
end;
$$;

revoke all on function public.ajustar_estado(uuid,jsonb,text) from public, anon;
grant execute on function public.ajustar_estado(uuid,jsonb,text) to authenticated;

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261205080000', 'rolagem_estado_mestre', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261205080000');

commit;
