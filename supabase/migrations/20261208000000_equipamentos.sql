-- Equipamentos na ficha. Rodar DEPOIS de 20261205090000_npc_ativo.sql. Registra-se sozinha no histórico.
--
-- * dados.eq: lista de itens (até 40). Cada item: id, nome, cat (branca, fogo, armadura, consumivel, outro),
--   e opcionais: cod (código do catálogo), dano (0–15), forca (soma Força no dano), tipo (c, l, a),
--   hab (perícia do ataque: bri, bra, fog, esp), abs e pen (armadura, 0–5), qtd (0–99), on (em uso),
--   ef {sangue, fdv} (efeito ao usar, −10 a 10), rol {a, h, dif} (rolagem do item),
--   bon [{ref, n}] (até 6 bônus de −5 a +5 em qualquer característica rolável), info, nota, origem (mestre|jogador).
-- * _fichas_guarda: dados.eq só muda pela função equipamento() (como dados.x). Na criação, o item chega sem origem.
-- * _valor_ref: soma os bônus dos itens em uso. Vale nas rolagens do servidor (ficha travada e testes pedidos).
-- * equipamento(ficha, ação, ...): dono ou mestre da campanha adiciona, remove, muda quantidade ou põe/tira de uso.
-- * rolar_equip(...): rolagem de dano (arma + Força se for arma branca + sucessos extras do ataque; dificuldade 6,
--   1 não cancela, sem falha crítica, Potência soma sucessos) e de absorção (Vigor + Fortitude, ou só Fortitude
--   contra agravado, + armaduras marcadas). O ataque só rende dano uma vez.

begin;

create or replace function public._int_entre(j jsonb, p_min int, p_max int) returns boolean
language sql immutable set search_path = '' as $$
  select jsonb_typeof(j) = 'number'
     and (j #>> '{}')::numeric = floor((j #>> '{}')::numeric)
     and (j #>> '{}')::numeric between p_min and p_max;
$$;

create or replace function public._ref_ok(p_ref text) returns boolean
language plpgsql immutable set search_path = '' as $$
declare c text := split_part(coalesce(p_ref,''), ':', 1); k text := split_part(coalesce(p_ref,''), ':', 2);
begin
  if c in ('hum','fdv') then return k = 'x'; end if;
  if c not in ('attr','hab','vir','disc') then return false; end if;
  return k = any(coalesce(public._chaves(case when c = 'vir' then 'virt' else c end), '{}'::text[]));
end;
$$;

create or replace function public._equip_problema(eq jsonb) returns text
language plpgsql immutable set search_path = '' as $$
declare e jsonb; k text; b jsonb; n int := 0; ids text[] := '{}';
begin
  if eq is null or jsonb_typeof(eq) = 'null' then return null; end if;
  if jsonb_typeof(eq) <> 'array' then return 'eq precisa ser lista'; end if;
  if jsonb_array_length(eq) > 40 then return 'até 40 equipamentos por ficha'; end if;
  if octet_length(eq::text) > 40000 then return 'equipamentos grandes demais'; end if;
  for e in select * from jsonb_array_elements(eq) loop
    n := n + 1;
    if jsonb_typeof(e) <> 'object' then return 'equipamento ' || n || ' inválido'; end if;
    for k in select jsonb_object_keys(e) loop
      if k not in ('id','nome','cat','cod','dano','forca','tipo','hab','abs','pen','qtd','on','ef','rol','bon','info','nota','origem') then
        return 'equipamento: campo desconhecido ' || left(k, 20);
      end if;
    end loop;
    if jsonb_typeof(e->'id') <> 'string' or char_length(e->>'id') not between 1 and 24 then return 'equipamento sem id'; end if;
    if (e->>'id') = any(ids) then return 'equipamento com id repetido'; end if;
    ids := ids || (e->>'id');
    if jsonb_typeof(e->'nome') <> 'string' or char_length(trim(e->>'nome')) not between 1 and 60 then return 'equipamento precisa de nome (até 60 letras)'; end if;
    if coalesce(e->>'cat','') not in ('branca','fogo','armadura','consumivel','outro') then return 'equipamento com tipo inválido'; end if;
    if e ? 'cod' and (jsonb_typeof(e->'cod') <> 'string' or char_length(e->>'cod') > 24) then return 'cod inválido'; end if;
    if e ? 'info' and (jsonb_typeof(e->'info') <> 'string' or char_length(e->>'info') > 80) then return 'info com até 80 letras'; end if;
    if e ? 'nota' and (jsonb_typeof(e->'nota') <> 'string' or char_length(e->>'nota') > 300) then return 'descrição com até 300 letras'; end if;
    if e ? 'dano' and not public._int_entre(e->'dano', 0, 15) then return 'dano de 0 a 15'; end if;
    if e ? 'abs'  and not public._int_entre(e->'abs', 0, 5) then return 'absorção de 0 a 5'; end if;
    if e ? 'pen'  and not public._int_entre(e->'pen', 0, 5) then return 'penalidade de 0 a 5'; end if;
    if e ? 'qtd'  and not public._int_entre(e->'qtd', 0, 99) then return 'quantidade de 0 a 99'; end if;
    if e ? 'forca' and jsonb_typeof(e->'forca') <> 'boolean' then return 'forca precisa ser sim ou não'; end if;
    if e ? 'on' and jsonb_typeof(e->'on') <> 'boolean' then return 'on precisa ser sim ou não'; end if;
    if e ? 'tipo' and coalesce(e->>'tipo','') not in ('c','l','a') then return 'tipo de dano inválido'; end if;
    if e ? 'hab' and coalesce(e->>'hab','') not in ('','bri','bra','fog','esp') then return 'perícia do ataque inválida'; end if;
    if e ? 'origem' and coalesce(e->>'origem','') not in ('mestre','jogador') then return 'origem inválida'; end if;
    if e ? 'ef' then
      if jsonb_typeof(e->'ef') <> 'object' then return 'efeito inválido'; end if;
      for k in select jsonb_object_keys(e->'ef') loop
        if k not in ('sangue','fdv') or not public._int_entre(e->'ef'->k, -10, 10) then return 'efeito inválido'; end if;
      end loop;
    end if;
    if e ? 'rol' then
      if jsonb_typeof(e->'rol') <> 'object' or not public._ref_ok(e->'rol'->>'a')
         or split_part(e->'rol'->>'a', ':', 1) not in ('attr','vir','hum','fdv')
         or (coalesce(e->'rol'->>'h','') <> '' and not public._ref_ok(e->'rol'->>'h'))
         or not public._int_entre(e->'rol'->'dif', 3, 10) then
        return 'rolagem do item inválida';
      end if;
    end if;
    if e ? 'bon' then
      if jsonb_typeof(e->'bon') <> 'array' or jsonb_array_length(e->'bon') > 6 then return 'até 6 bônus por item'; end if;
      for b in select * from jsonb_array_elements(e->'bon') loop
        if jsonb_typeof(b) <> 'object' or not public._ref_ok(b->>'ref') or not public._int_entre(b->'n', -5, 5) or public._num(b->'n') = 0 then
          return 'bônus inválido';
        end if;
      end loop;
    end if;
  end loop;
  return null;
end;
$$;

-- tira a marca "do mestre" de itens que chegam fora da função equipamento()
create or replace function public._equip_jogador(eq jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  select coalesce(jsonb_agg(e - 'origem' order by i), '[]'::jsonb)
  from jsonb_array_elements(case when jsonb_typeof(eq) = 'array' then eq else '[]'::jsonb end) with ordinality as t(e, i);
$$;

-- soma dos bônus dos itens em uso para uma característica
create or replace function public._bonus_eq(d jsonb, p_ref text) returns int
language sql immutable set search_path = '' as $$
  select coalesce(sum(public._num(b->'n')), 0)::int
  from jsonb_array_elements(case when jsonb_typeof(d->'eq') = 'array' then d->'eq' else '[]'::jsonb end) e,
       jsonb_array_elements(case when jsonb_typeof(e->'bon') = 'array' then e->'bon' else '[]'::jsonb end) b
  where b->>'ref' = p_ref and coalesce(e->'on', 'true'::jsonb) <> 'false'::jsonb;
$$;

create or replace function public._valor_ref(d jsonb, p_ref text) returns int
language plpgsql immutable set search_path = '' as $$
declare v int;
begin
  if p_ref is null or p_ref = '' then return 0; end if;
  if split_part(p_ref, ':', 1) = 'vir' then
    v := least(public._valor(d, 'vir', split_part(p_ref, ':', 2)), public._valor(d, 'hum', 'x'));
  else
    v := public._valor(d, split_part(p_ref, ':', 1), split_part(p_ref, ':', 2));
  end if;
  return greatest(0, v + public._bonus_eq(d, p_ref));
end;
$$;

create or replace function public._ficha_problema(d jsonb) returns text
language plpgsql immutable set search_path = '' as $$
declare k text; c text; s jsonb; v jsonb; x record; p text;
begin
  if d is null or jsonb_typeof(d) <> 'object' then return 'dados precisa ser um objeto'; end if;
  foreach k in array array['nome','jogador','conceito','presa','nat','com','cla','hook'] loop
    if d ? k and jsonb_typeof(d->k) not in ('string','null') then return k || ' precisa ser texto'; end if;
  end loop;
  if d ? 'sangue' and not public._int_ok(d->'sangue', 20) then return 'sangue inválido'; end if;
  if d ? 'b' and jsonb_typeof(d->'b') not in ('object','null') then return 'b inválido'; end if;
  foreach k in array array['hum','fdv'] loop
    if d->'b' ? k and not public._int_ok(d->'b'->k, 10) then return 'b.' || k || ' inválido'; end if;
  end loop;
  foreach s in array array[d, coalesce(nullif(d->'b', 'null'::jsonb), '{}'::jsonb)] loop
    foreach c in array array['attr','hab','disc','antec','virt'] loop
      v := s->c;
      continue when v is null or jsonb_typeof(v) = 'null';
      if jsonb_typeof(v) <> 'object' then return c || ' precisa ser um objeto'; end if;
      for x in select * from jsonb_each(v) loop
        if not (x.key = any(public._chaves(c))) then return c || ': chave desconhecida'; end if;
        if not public._int_ok(x.value, 5) then return c || '.' || x.key || ' precisa ser inteiro de 0 a 5'; end if;
      end loop;
    end loop;
  end loop;
  foreach k in array array['esp','q'] loop
    v := d->k;
    continue when v is null or jsonb_typeof(v) = 'null';
    if jsonb_typeof(v) <> 'object' then return k || ' precisa ser um objeto'; end if;
    if exists (select 1 from jsonb_each(v) e where jsonb_typeof(e.value) <> 'string') then
      return k || ' só aceita texto';
    end if;
  end loop;
  foreach k in array array['pa','ph'] loop
    v := d->k;
    continue when v is null or jsonb_typeof(v) = 'null';
    if jsonb_typeof(v) <> 'array' or exists (select 1 from jsonb_array_elements(v) e where jsonb_typeof(e) <> 'string') then
      return k || ' precisa ser lista de textos';
    end if;
  end loop;
  p := public._equip_problema(d->'eq');
  if p is not null then return p; end if;
  return null;
end;
$$;

create or replace function public._fichas_guarda() returns trigger
language plpgsql security definer set search_path = '' as $$
declare via boolean := coalesce(current_setting('app.via_rpc', true), '') = '1'; p text;
begin
  if public._dano(new.estado) > 7 then raise exception 'dano acima de 7 níveis'; end if;
  if tg_op = 'INSERT' then
    if not via then
      p := public._ficha_problema(new.dados);
      if p is not null then raise exception 'ficha inválida: %', p; end if;
      new.dados := jsonb_set(new.dados, '{x}', '{}'::jsonb);
      new.dados := jsonb_set(new.dados, '{eq}', public._equip_jogador(new.dados->'eq'));   -- arquivo importado não traz item "do mestre"
      new.estado := public._estado_limpo(new.estado, new.dados);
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
    if new.dados is distinct from old.dados then
      p := public._ficha_problema(new.dados);
      if p is not null then raise exception 'ficha inválida: %', p; end if;
    end if;
    new.dados := jsonb_set(new.dados, '{x}', coalesce(old.dados->'x', '{}'::jsonb));  -- dados.x só por função
    new.dados := jsonb_set(new.dados, '{eq}', coalesce(old.dados->'eq', '[]'::jsonb)); -- dados.eq só por função
  end if;
  return new;
end;
$$;

revoke all on function public._int_entre(jsonb,int,int), public._ref_ok(text), public._equip_problema(jsonb),
  public._equip_jogador(jsonb), public._bonus_eq(jsonb,text) from public, anon, authenticated;

alter table public.rolagens_sessao add column if not exists ataque_id uuid;
create unique index if not exists rolagens_ataque_uq on public.rolagens_sessao (ataque_id) where ataque_id is not null;

create or replace function public.equipamento(
  p_ficha uuid, p_acao text, p_item jsonb default null, p_id text default null, p_qtd int default null, p_on boolean default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  f public.fichas; eq jsonb; it jsonb; p text; mestre boolean; dono boolean; nm text; txt text; i int; q0 int;
begin
  select * into f from public.fichas where id = p_ficha for update;
  if not found then raise exception 'ficha não encontrada'; end if;
  dono := f.dono_id = auth.uid();
  mestre := f.campanha_id is not null and public.e_mestre(f.campanha_id);
  if not dono and not mestre then raise exception 'ficha não encontrada'; end if;
  eq := case when jsonb_typeof(f.dados->'eq') = 'array' then f.dados->'eq' else '[]'::jsonb end;
  nm := coalesce(nullif(f.nome, ''), 'Ficha');

  if p_acao = 'add' then
    if p_item is null or jsonb_typeof(p_item) <> 'object' then raise exception 'equipamento inválido'; end if;
    it := (p_item - 'id' - 'origem') || jsonb_build_object(
      'id', 'e' || substr(md5(gen_random_uuid()::text), 1, 10),
      'origem', case when mestre and not dono then 'mestre' else 'jogador' end);
    eq := eq || jsonb_build_array(it);
    txt := case when mestre and not dono then 'Mestre → ' || nm || ': recebeu ' else nm || ': cadastrou ' end || (it->>'nome');
  else
    select (t.i - 1)::int into i from jsonb_array_elements(eq) with ordinality as t(e, i) where t.e->>'id' = p_id;
    if i is null then raise exception 'equipamento não encontrado'; end if;
    it := eq->i;
    if p_acao = 'del' then
      eq := eq - i;
      txt := case when mestre and not dono then 'Mestre → ' else '' end || nm || ': removeu ' || (it->>'nome');
    elsif p_acao = 'qtd' then
      if p_qtd is null or p_qtd not between 0 and 99 then raise exception 'quantidade de 0 a 99'; end if;
      q0 := public._num(it->'qtd');
      eq := jsonb_set(eq, array[i::text, 'qtd'], to_jsonb(p_qtd));
      txt := case when mestre and not dono then 'Mestre → ' else '' end || nm || ': '
          || case when p_qtd < q0 then 'usou ' || (it->>'nome') || ' (restam ' || p_qtd || ')'
                  else (it->>'nome') || ', quantidade ' || p_qtd end;
    elsif p_acao = 'on' then
      if p_on is null then raise exception 'informe se o item está em uso'; end if;
      eq := jsonb_set(eq, array[i::text, 'on'], to_jsonb(p_on));
      txt := nm || ': ' || case when p_on then 'pôs em uso ' else 'guardou ' end || (it->>'nome');
    else
      raise exception 'ação inválida';
    end if;
  end if;

  p := public._equip_problema(eq);
  if p is not null then raise exception '%', p; end if;
  perform set_config('app.via_rpc', '1', true);
  update public.fichas set dados = jsonb_set(dados, '{eq}', eq) where id = p_ficha;
  if f.campanha_id is not null then perform public._log(f.campanha_id, 'equipamento', txt); end if;
  return eq;
end;
$$;

create or replace function public.rolar_equip(
  p_sessao uuid, p_ficha uuid, p_acao text, p_item text default null, p_ataque uuid default null,
  p_tipo text default null, p_armaduras text[] default '{}')
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid(); f public.fichas; eq jsonb; it jsonb; v_camp uuid;
  v_forca boolean := false; v_tipo text; v_nome text; v_base int := 0; v_ext int := 0; v_auto int := 0; v_arm int := 0;
  v_parada int; v_suc int; v_res text; v_desc text; n_arm int; at public.rolagens_sessao; rr record; linha public.rolagens_sessao;
begin
  if v_user is null then raise exception 'entre na conta para rolar com a ficha'; end if;
  if p_sessao is null then raise exception 'sessão obrigatória'; end if;
  if (select count(*) from public.rolagens_sessao
      where usuario_id = v_user and rolado_em > now() - interval '1 minute') >= 60 then
    raise exception 'muitas rolagens em pouco tempo, espere um instante';
  end if;
  select * into f from public.fichas where id = p_ficha and dono_id = v_user for update;
  if not found then raise exception 'ficha não encontrada'; end if;
  if f.travada and f.status in ('ativa','exclusao_pendente','trava_pendente') and public.e_aprovado(f.campanha_id) then
    v_camp := f.campanha_id;
  end if;
  eq := case when jsonb_typeof(f.dados->'eq') = 'array' then f.dados->'eq' else '[]'::jsonb end;

  if p_acao = 'dano' then
    if p_item = 'soco' then v_nome := 'Soco'; v_forca := true; v_tipo := 'c';
    elsif p_item = 'mordida' then v_nome := 'Mordida'; v_forca := true; v_tipo := 'a'; v_base := 1;
    else
      select e into it from jsonb_array_elements(eq) e where e->>'id' = p_item;
      if it is null then raise exception 'equipamento não encontrado'; end if;
      v_nome := it->>'nome'; v_forca := coalesce(it->'forca' = 'true'::jsonb, false);
      v_tipo := coalesce(nullif(it->>'tipo', ''), 'l'); v_base := public._num(it->'dano');
      if v_base = 0 and not v_forca then raise exception 'este item não causa dano'; end if;
    end if;
    if v_forca then
      v_base := v_base + public._valor_ref(f.dados, 'attr:for');
      v_auto := public._valor(f.dados, 'disc', 'pot');
    end if;
    if p_ataque is not null then
      select * into at from public.rolagens_sessao
      where id = p_ataque and usuario_id = v_user and ficha_id = f.id and rolado_em > now() - interval '30 minutes';
      if not found or at.resultado <> 'sucesso' then raise exception 'ataque não encontrado ou sem sucesso'; end if;
      if exists (select 1 from public.rolagens_sessao where ataque_id = p_ataque) then raise exception 'este ataque já rolou dano'; end if;
      v_ext := greatest(0, at.sucessos - 1);
    end if;
    v_parada := greatest(0, least(30, v_base + v_ext));
    v_desc := 'Dano: ' || v_nome || ' (' || case v_tipo when 'c' then 'contusão' when 'l' then 'letal' else 'agravado' end || ')'
           || case when v_ext > 0 then ', +' || v_ext || ' do ataque' else '' end
           || case when v_auto > 0 then ', Potência +' || v_auto else '' end;
  elsif p_acao = 'absorver' then
    if coalesce(p_tipo, '') not in ('c','l','a') then raise exception 'tipo de dano inválido'; end if;
    v_tipo := p_tipo;
    v_base := case when p_tipo = 'a' then public._valor_ref(f.dados, 'disc:for')
                   else public._valor_ref(f.dados, 'attr:vig') + public._valor_ref(f.dados, 'disc:for') end;
    select count(*), coalesce(sum(public._num(e->'abs')), 0) into n_arm, v_arm
    from jsonb_array_elements(eq) e where e->>'id' = any(coalesce(p_armaduras, '{}')) and public._num(e->'abs') > 0;
    if n_arm < cardinality(coalesce(p_armaduras, '{}')) then raise exception 'armadura não encontrada'; end if;
    v_parada := greatest(0, least(30, v_base + v_arm));
    v_desc := 'Absorção de dano ' || case p_tipo when 'c' then 'de contusão' when 'l' then 'letal' else 'agravado' end
           || case when v_arm > 0 then ', armadura +' || v_arm else '' end;
  else
    raise exception 'ação inválida';
  end if;

  if v_parada = 0 and v_auto = 0 then raise exception 'parada vazia'; end if;
  select * into rr from public._rolagem(v_parada, 6, false, false);
  v_suc := rr.acertos + v_auto;                       -- dano e absorção: 1 não cancela, sem falha crítica
  v_res := case when v_suc > 0 then 'sucesso' else 'falha' end;

  insert into public.rolagens_sessao
    (sessao_id, personagem, descricao, parada, dificuldade, especializacao, forca_vontade,
     dados, extras, acertos, uns, sucessos, resultado, usuario_id, ficha_id, campanha_id, expira_em, autor, ataque_id)
  values
    (p_sessao, nullif(left(trim(coalesce(f.nome,'')),80),''), left(v_desc,120), v_parada, 6, false, false,
     rr.dados, rr.extras, rr.acertos, rr.uns, v_suc, v_res, v_user, f.id, v_camp, now() + interval '6 hours', 'jogador',
     case when p_acao = 'dano' then p_ataque end)
  returning * into linha;

  return jsonb_build_object(
    'id', linha.id, 'dados', linha.dados, 'extras', linha.extras, 'acertos', linha.acertos, 'uns', linha.uns,
    'sucessos', linha.sucessos, 'resultado', linha.resultado, 'rolado_em', linha.rolado_em,
    'campanha_id', linha.campanha_id, 'parada', linha.parada, 'descricao', linha.descricao,
    'tipo', v_tipo, 'extras_ataque', v_ext, 'automaticos', v_auto, 'armadura', v_arm);
end;
$$;

revoke all on function public.equipamento(uuid,text,jsonb,text,int,boolean) from public, anon;
grant execute on function public.equipamento(uuid,text,jsonb,text,int,boolean) to authenticated;
revoke all on function public.rolar_equip(uuid,uuid,text,text,uuid,text,text[]) from public, anon;
grant execute on function public.rolar_equip(uuid,uuid,text,text,uuid,text,text[]) to authenticated;

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261208000000', 'equipamentos', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261208000000');

commit;
