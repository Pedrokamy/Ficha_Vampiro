-- Ataque com alvo: golpe do mestre em ficha, absorção com armadura, golpe em NPC.
update fichas set travada = true, status = 'ativa' where id = '00000000-0000-0000-0000-0000000000f1';
insert into npcs (id,campanha_id,nome,tipo,dados,ativo) values ('00000000-0000-0000-0000-0000000000e1','00000000-0000-0000-0000-0000000000c1','Guarda','simples','{}',true);
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ declare a jsonb; begin
  a := alvos_campanha('00000000-0000-0000-0000-0000000000c1');
  assert jsonb_array_length(a) = 2, 'alvos: ' || a::text;
  perform equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"Colete","cat":"armadura","abs":3}');
end $$;
select t_erro($$select golpe_mestre('00000000-0000-0000-0000-0000000000c1','00000000-0000-0000-0000-0000000000f1',null,5,'l')$$, 'só o mestre');
select t_como('00000000-0000-0000-0000-00000000000a');
do $$ declare g jsonb; begin
  g := golpe_mestre('00000000-0000-0000-0000-0000000000c1','00000000-0000-0000-0000-0000000000f1',null,10,'l','Guarda');
  assert g->>'alvo_nome' = 'Lúcia' and g->>'tipo' = 'l';
  perform set_config('t.g', g->>'id', false);
  g := golpe_mestre('00000000-0000-0000-0000-0000000000c1',null,'00000000-0000-0000-0000-0000000000e1',10,'c','Lúcia');
  perform set_config('t.n', g->>'id', false);
end $$;
select t_erro($$select golpe_mestre('00000000-0000-0000-0000-0000000000c1','00000000-0000-0000-0000-0000000000f3',null,5,'l')$$, 'alvo não encontrado');
-- o jogador alvo absorve com o colete; o dano vai para a Vitalidade
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ declare r jsonb; arm text; begin
  select dados->'eq'->0->>'id' into arm from fichas where id = '00000000-0000-0000-0000-0000000000f1';
  if current_setting('t.g') is null then raise exception 'sem golpe'; end if;
  r := absorver_golpe(current_setting('t.g')::uuid, array[arm]);
  assert (r->>'armadura')::int = 3 and (r->>'parada')::int = 4, 'Vigor 1 + colete 3: ' || r::text;
  assert (r->>'final')::int = greatest(0,(r->>'dano')::int - (r->>'absorvido')::int), 'final = dano − absorvido';
  assert r->>'status' = 'resolvido';
  assert (r->'estado'->'dano'->>'l')::int = least(7,(r->>'final')::int), 'letal marcado: ' || (r->'estado')::text;
end $$;
select t_erro(format('select absorver_golpe(%L)', current_setting('t.g')), 'já foi resolvido');
select t_erro(format('select absorver_golpe(%L,%L,3)', current_setting('t.n'), '{}'), 'só o mestre');
-- NPC: mestre informa a parada; contusão pela metade
select t_como('00000000-0000-0000-0000-00000000000a');
do $$ declare r jsonb; begin
  r := absorver_golpe(current_setting('t.n')::uuid, '{}', 0, true);
  assert (r->>'absorvido')::int = 0 and (r->>'final')::int = (r->>'dano')::int / 2, 'contusão pela metade: ' || r::text;
  assert (select (estado->'dano'->>'c')::int from npcs where id = '00000000-0000-0000-0000-0000000000e1') = least(7,(r->>'final')::int);
  perform zerar_dano_npc('00000000-0000-0000-0000-0000000000e1');
end $$;
-- jogador manda dano de rolar_equip para o NPC
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ declare d jsonb; g jsonb; begin
  d := rolar_equip(gen_random_uuid(),'00000000-0000-0000-0000-0000000000f1','dano','soco');
  g := golpear((d->>'id')::uuid, null, '00000000-0000-0000-0000-0000000000e1');
  assert g->>'tipo' = 'c' and (g->>'dano')::int = (d->>'sucessos')::int, 'golpe do jogador: ' || g::text;
  perform t_erro(format('select golpear(%L,null,%L)', d->>'id', '00000000-0000-0000-0000-0000000000e1'), 'já foi aplicado');
  perform cancelar_golpe((g->>'id')::uuid);
end $$;
