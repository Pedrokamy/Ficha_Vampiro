-- Torpor e Morte Final no estado da ficha. Rodar DEPOIS de 20261205040000_v13.sql.
-- ajustar_estado passa a aceitar 'torpor' e 'morte' em p_mudancas, com valor absoluto 0 ou 1
-- (não é delta), gravados como booleanos em estado.torpor e estado.morte, com texto no log.
-- Registra-se sozinha no histórico.

begin;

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
select '20261205050000', 'torpor_morte', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261205050000');

commit;
