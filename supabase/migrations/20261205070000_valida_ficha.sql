-- P0 de segurança: o banco recusa ficha com tipos errados e limpa o estado gravado na criação.
-- Rodar DEPOIS de 20261205060000_avisos_realtime.sql. Registra-se sozinha no histórico.
--
-- * _ficha_problema(dados): devolve o motivo da recusa ou null. Confere só o que o site desenha:
--   números inteiros nas faixas (atributos etc. 0–5; Humanidade/FV de bônus 0–10; sangue 0–20),
--   chaves conhecidas por categoria, textos como texto, esp/q com valores texto, pa/ph como listas.
--   Chaves extras no topo (step, upd, qz...) continuam aceitas.
-- * _estado_limpo(estado, dados): refaz o estado só com sangue, fdv, dano (c, l, a) e torpor/morte,
--   tudo como número ou booleano e dentro dos limites do servidor.
-- * _fichas_guarda: quando a gravação NÃO vem de função (via site, direto na tabela), aplica as duas
--   no INSERT e confere `dados` no UPDATE. Gravações feitas pelas funções (app.via_rpc) não mudam.

begin;

create or replace function public._int_ok(j jsonb, p_max int) returns boolean
language sql immutable set search_path = '' as $$
  select jsonb_typeof(j) = 'number'
     and (j #>> '{}')::numeric = floor((j #>> '{}')::numeric)
     and (j #>> '{}')::numeric between 0 and p_max;
$$;

create or replace function public._ficha_problema(d jsonb) returns text
language plpgsql immutable set search_path = '' as $$
declare k text; c text; s jsonb; v jsonb; x record;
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
  return null;
end;
$$;

create or replace function public._estado_limpo(e jsonb, d jsonb) returns jsonb
language plpgsql immutable set search_path = '' as $$
declare r jsonb; a int; l int; c int;
begin
  if e is null or jsonb_typeof(e) <> 'object' then e := '{}'::jsonb; end if;
  a := greatest(0, least(7,         public._num(e->'dano'->'a')));
  l := greatest(0, least(7 - a,     public._num(e->'dano'->'l')));
  c := greatest(0, least(7 - a - l, public._num(e->'dano'->'c')));
  r := jsonb_build_object('dano', jsonb_build_object('c', c, 'l', l, 'a', a),
                          'torpor', coalesce(e->'torpor' = 'true'::jsonb, false),
                          'morte',  coalesce(e->'morte'  = 'true'::jsonb, false));
  if e ? 'sangue' then
    r := r || jsonb_build_object('sangue', greatest(0, least(public._sangue_max(d), public._num(e->'sangue'))));
  end if;
  if e ? 'fdv' then
    r := r || jsonb_build_object('fdv', greatest(0, least(public._valor(d, 'fdv', 'x'), public._num(e->'fdv'))));
  end if;
  return r;
end;
$$;

revoke all on function public._int_ok(jsonb,int), public._ficha_problema(jsonb), public._estado_limpo(jsonb,jsonb)
  from public, anon, authenticated;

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
  end if;
  return new;
end;
$$;

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261205070000', 'valida_ficha', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261205070000');

commit;
