-- Ajustes de equipamentos e golpes. Rodar DEPOIS de 20261208010000_golpes.sql. Registra-se sozinha no histórico.
--
-- * equipamento(): nova ação 'edit' (troca os campos do item, mantém id e origem).
-- * _valor_ref: armadura em uso tira a penalidade da Destreza nas rolagens do servidor (V:tM Revisada).
-- * golpes: índices nas chaves estrangeiras e política de leitura com (select auth.uid()) (alertas de desempenho).

begin;

create or replace function public._pen_eq(d jsonb) returns int
language sql immutable set search_path = '' as $$
  select coalesce(sum(public._num(e->'pen')), 0)::int
  from jsonb_array_elements(case when jsonb_typeof(d->'eq') = 'array' then d->'eq' else '[]'::jsonb end) e
  where public._num(e->'abs') > 0 and coalesce(e->'on', 'true'::jsonb) <> 'false'::jsonb;
$$;
revoke all on function public._pen_eq(jsonb) from public, anon, authenticated;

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
  v := v + public._bonus_eq(d, p_ref);
  if p_ref = 'attr:des' then v := v - public._pen_eq(d); end if;   -- armadura em uso pesa na Destreza
  return greatest(0, v);
end;
$$;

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
    elsif p_acao = 'edit' then
      if p_item is null or jsonb_typeof(p_item) <> 'object' then raise exception 'equipamento inválido'; end if;
      eq := jsonb_set(eq, array[i::text], (p_item - 'id' - 'origem') || jsonb_build_object('id', it->'id') ||
            case when it ? 'origem' then jsonb_build_object('origem', it->'origem') else '{}'::jsonb end);
      txt := case when mestre and not dono then 'Mestre → ' else '' end || nm || ': editou ' || (it->>'nome');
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

create index if not exists golpes_npc_idx on public.golpes (alvo_npc);
create index if not exists golpes_autor_idx on public.golpes (autor_id);
drop policy if exists golpes_ler on public.golpes;
create policy golpes_ler on public.golpes for select to authenticated using (
  public.e_mestre(campanha_id) or autor_id = (select auth.uid())
  or exists (select 1 from public.fichas f where f.id = alvo_ficha and f.dono_id = (select auth.uid())));

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261208020000', 'equip_ajustes', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261208020000');

commit;
