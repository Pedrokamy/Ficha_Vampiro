-- Virtude limitada pela Humanidade; torpor/Morte Final só o mestre desfaz; ficha destravada rola avulsa.
update fichas set dados = jsonb_set(jsonb_set(dados,'{virt}','{"cons":0,"auto":0,"cor":4}'),'{b,virt}','{}'), travada = true, status = 'ativa'
 where id = '00000000-0000-0000-0000-0000000000f1';
do $$ declare d jsonb; begin
  select dados into d from fichas where id = '00000000-0000-0000-0000-0000000000f1';
  assert _valor(d,'hum','x') = 2, 'Humanidade esperada 2';
  assert _valor_ref(d,'vir:cor') = 2, 'Coragem 5 deveria render 2 dados (Humanidade 2)';
  assert _valor_ref(d,'attr:for') = 4, 'Força esperada 4';
end $$;
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ declare r jsonb; begin
  r := rolar_dados(gen_random_uuid(),'Coragem',9,6,false,false,null,null,'00000000-0000-0000-0000-0000000000f1','vir:cor',null,0,null);
  assert (r->>'parada')::int = 2, 'parada do servidor deveria ser 2, veio ' || (r->>'parada');
  assert r->>'campanha_id' is not null, 'rolagem de ficha travada deveria ir para a campanha';
  assert (ajustar_estado('00000000-0000-0000-0000-0000000000f1','{"torpor":1}','dano')->>'torpor')::boolean, 'jogador deveria poder entrar em torpor';
end $$;
select t_erro($$select ajustar_estado('00000000-0000-0000-0000-0000000000f1','{"torpor":0}','acordei')$$, 'só o mestre');
select ajustar_estado('00000000-0000-0000-0000-0000000000f1','{"morte":1}','sol');
select t_erro($$select ajustar_estado('00000000-0000-0000-0000-0000000000f1','{"morte":0}','não')$$, 'só o mestre');
select t_como('00000000-0000-0000-0000-00000000000a');
do $$ declare e jsonb; begin
  e := ajustar_estado('00000000-0000-0000-0000-0000000000f1','{"torpor":0,"morte":0}','Despertar');
  assert e->'torpor' = 'false'::jsonb and e->'morte' = 'false'::jsonb, 'mestre deveria desfazer torpor e Morte Final';
end $$;
reset role;
update fichas set travada = false where id = '00000000-0000-0000-0000-0000000000f1';
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ declare r jsonb; begin
  r := rolar_dados(gen_random_uuid(),'Livre',9,6,false,false,null,null,'00000000-0000-0000-0000-0000000000f1','vir:cor',null,0,null);
  assert r->>'campanha_id' is null, 'ficha destravada deveria rolar como avulsa';
end $$;
