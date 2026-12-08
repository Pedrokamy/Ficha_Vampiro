-- Equipamentos: validação, só por função, mestre envia, bônus na parada, dano e absorção.
update fichas set travada = true, status = 'ativa' where id = '00000000-0000-0000-0000-0000000000f1';
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000b');
-- jogador cadastra (ficha travada) e o item vem marcado como do jogador
do $$ declare eq jsonb; begin
  eq := equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"Faca","cat":"branca","dano":1,"forca":true,"tipo":"l","hab":"bra","origem":"mestre"}');
  assert jsonb_array_length(eq) = 1 and eq->0->>'origem' = 'jogador', 'item do jogador: ' || eq::text;
  eq := equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"Colete","cat":"armadura","abs":3,"pen":1}');
  eq := equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"Anel","cat":"outro","bon":[{"ref":"attr:des","n":2}]}');
  assert jsonb_array_length(eq) = 3;
end $$;
select t_erro($$select equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"X","cat":"outro","bon":[{"ref":"attr:zzz","n":1}]}')$$, 'bônus inválido');
select t_erro($$select equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"X","cat":"branca","dano":99}')$$, 'dano de 0 a 15');
select t_erro($$select equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"","cat":"branca"}')$$, 'nome');
-- dados.eq não muda por gravação direta (travada: recusa; destravada: mantém o eq do banco)
select t_erro($$update fichas set dados = jsonb_set(dados,'{eq}','[]') where id = '00000000-0000-0000-0000-0000000000f1'$$, 'ficha travada');
reset role; update fichas set travada = false where id = '00000000-0000-0000-0000-0000000000f1';
set role authenticated; select t_como('00000000-0000-0000-0000-00000000000b');
update fichas set nome = 'Lúcia', dados = jsonb_set(dados,'{eq}','[]') where id = '00000000-0000-0000-0000-0000000000f1';
reset role; update fichas set travada = true where id = '00000000-0000-0000-0000-0000000000f1';
do $$ begin assert (select jsonb_array_length(dados->'eq') from fichas where id = '00000000-0000-0000-0000-0000000000f1') = 3, 'eq mudou por update direto'; end $$;
-- bônus entra na parada do servidor (Destreza 2 + 2 do anel − 1 do colete em uso)
do $$ declare d jsonb; begin select dados into d from fichas where id = '00000000-0000-0000-0000-0000000000f1';
  assert _valor_ref(d,'attr:des') = 3, 'Destreza com bônus e penalidade deveria ser 3, veio ' || _valor_ref(d,'attr:des'); end $$;
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ declare eq jsonb; xid text; d jsonb; begin
  select dados->'eq' into eq from fichas where id = '00000000-0000-0000-0000-0000000000f1';
  xid := eq->2->>'id';
  eq := equipamento('00000000-0000-0000-0000-0000000000f1','on',null,xid,null,false);
end $$;
reset role;
do $$ declare d jsonb; begin select dados into d from fichas where id = '00000000-0000-0000-0000-0000000000f1';
  assert _valor_ref(d,'attr:des') = 1, 'item guardado não dá bônus'; end $$;
set role authenticated;
-- mestre envia; outro jogador não mexe
select t_como('00000000-0000-0000-0000-00000000000a');
do $$ declare eq jsonb; begin
  eq := equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"Bolsa de sangue","cat":"consumivel","qtd":2,"ef":{"sangue":1}}');
  assert eq->3->>'origem' = 'mestre', 'item do mestre';
end $$;
select t_como('00000000-0000-0000-0000-00000000000c');
select t_erro($$select equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"X","cat":"outro"}')$$, 'ficha não encontrada');
-- dano: ataque com 3 sucessos = +2; o mesmo ataque não rola dano duas vezes
reset role;
insert into rolagens_sessao (id,sessao_id,descricao,parada,dificuldade,especializacao,forca_vontade,dados,extras,acertos,uns,sucessos,resultado,usuario_id,ficha_id)
 values ('00000000-0000-0000-0000-0000000000a7',gen_random_uuid(),'Ataque',4,6,false,false,'{7,8,9,2}','{}',3,0,3,'sucesso','00000000-0000-0000-0000-00000000000b','00000000-0000-0000-0000-0000000000f1');
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ declare eq jsonb; a uuid; r jsonb; begin
  select dados->'eq' into eq from fichas where id = '00000000-0000-0000-0000-0000000000f1';
  a := '00000000-0000-0000-0000-0000000000a7';
  r := rolar_equip(gen_random_uuid(),'00000000-0000-0000-0000-0000000000f1','dano',eq->0->>'id',a);
  -- Força 4 (1 + 2 + 1 de bônus) + faca 1 + 2 extras = 7; Potência 1 automático
  assert (r->>'parada')::int = 7, 'parada de dano: ' || (r->>'parada');
  assert (r->>'automaticos')::int = 1 and (r->>'sucessos')::int >= 1, 'Potência soma sucesso';
  assert r->>'resultado' <> 'falha crítica' and r->>'tipo' = 'l';
  assert r->>'campanha_id' is not null, 'dano de ficha travada vai para a mesa';
  perform t_erro(format($q$select rolar_equip(gen_random_uuid(),'00000000-0000-0000-0000-0000000000f1','dano',%L,%L)$q$, eq->0->>'id', a), 'já rolou dano');
  r := rolar_equip(gen_random_uuid(),'00000000-0000-0000-0000-0000000000f1','absorver',null,null,'l',array[eq->1->>'id']);
  assert (r->>'armadura')::int = 3, 'armadura soma 3';
  assert (r->>'parada')::int = 4, 'Vigor 1 + colete 3, veio ' || (r->>'parada');
  r := rolar_equip(gen_random_uuid(),'00000000-0000-0000-0000-0000000000f1','dano','mordida');
  assert r->>'tipo' = 'a' and (r->>'parada')::int = 5, 'mordida = Força + 1, agravado';
end $$;
select t_erro($$select rolar_equip(gen_random_uuid(),'00000000-0000-0000-0000-0000000000f1','absorver',null,null,'l',array['naoexiste'])$$, 'armadura não encontrada');
reset role;
-- ficha criada fora da função perde a marca "do mestre"
insert into fichas (id,dono_id,nome,dados) values ('00000000-0000-0000-0000-0000000000f9','00000000-0000-0000-0000-00000000000c','Nova',
 '{"eq":[{"id":"a1","nome":"Espada","cat":"branca","dano":2,"forca":true,"origem":"mestre"}]}');
do $$ begin assert (select dados->'eq'->0 ? 'origem' from fichas where id = '00000000-0000-0000-0000-0000000000f9') = false, 'origem deveria sair'; end $$;
select t_erro($$insert into fichas (dono_id,nome,dados) values ('00000000-0000-0000-0000-00000000000c','X','{"eq":[{"id":"a","nome":"Y","cat":"nave"}]}')$$, 'tipo inválido');
-- editar item e penalidade da armadura na Destreza
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ declare eq jsonb; begin
  select dados->'eq' into eq from fichas where id = '00000000-0000-0000-0000-0000000000f1';
  eq := equipamento('00000000-0000-0000-0000-0000000000f1','edit','{"nome":"Faca de caça","cat":"branca","dano":2,"forca":true,"tipo":"l","hab":"bra"}',eq->0->>'id');
  assert eq->0->>'nome' = 'Faca de caça' and (eq->0->>'dano')::int = 2 and eq->0->>'origem' = 'jogador', 'edit: ' || (eq->0)::text;
  eq := equipamento('00000000-0000-0000-0000-0000000000f1','add','{"nome":"Colete pesado","cat":"armadura","abs":4,"pen":2,"on":true}');
end $$;
reset role;
do $$ declare d jsonb; begin select dados into d from fichas where id = '00000000-0000-0000-0000-0000000000f1';
  -- Destreza 2 − colete 1 − colete pesado 2 -> 0 (nunca negativo)
  assert _valor_ref(d,'attr:des') = 0, 'penalidade da armadura: ' || _valor_ref(d,'attr:des'); end $$;
