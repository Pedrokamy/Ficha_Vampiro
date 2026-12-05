-- P0: o banco recusa ficha com tipos errados e limpa o estado na criação.
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000b');
select t_erro($$insert into fichas (nome, dados, estado) values ('X', '{"attr":{"for":"\"><img src=x onerror=alert(1)>"}}', '{}')$$, 'ficha inválida');
select t_erro($$insert into fichas (nome, dados, estado) values ('X', '{"sangue":"<img src=x>"}', '{}')$$, 'sangue inválido');
select t_erro($$insert into fichas (nome, dados, estado) values ('X', '{"hab":{"<x>":1}}', '{}')$$, 'chave desconhecida');
select t_erro($$insert into fichas (nome, dados, estado) values ('X', '{"q":{"a":{"b":1}}}', '{}')$$, 'só aceita texto');
select t_erro($$insert into fichas (nome, dados, estado) values ('X', '{"nome":{"a":1}}', '{}')$$, 'precisa ser texto');
insert into fichas (nome, dados, estado) values ('Ok1',
  '{"nome":"Ok1","cla":"bru","attr":{"for":3},"hab":{"bri":2},"virt":{"cons":2,"auto":3,"cor":2},"b":{"hum":0,"fdv":1},"sangue":7,"q":{"h1":"texto"},"pa":["fis","soc","men"],"step":12,"qz":{"a":1}}',
  '{"sangue":"<b>x</b>","fdv":99,"dano":{"c":"<i>","l":2,"a":3},"torpor":"sim","lixo":"<script>"}');
do $$ declare e jsonb; begin
  select estado into e from fichas where nome = 'Ok1';
  assert not (e ? 'lixo'), 'estado guardou chave desconhecida';
  assert jsonb_typeof(e->'sangue') = 'number' and jsonb_typeof(e->'fdv') = 'number', 'estado com tipo errado: ' || e;
  assert (e->'fdv')::int <= 10, 'FV acima do máximo';
  assert e->'dano' = '{"c":0,"l":2,"a":3}'::jsonb, 'dano errado: ' || (e->'dano');
  assert e->'torpor' = 'false'::jsonb, 'torpor deveria ser false';
end $$;
select t_erro($$update fichas set dados = jsonb_set(dados, '{attr,for}', '"<svg onload=alert(1)>"') where nome = 'Ok1'$$, 'ficha inválida');
select t_erro($$update fichas set dados = jsonb_set(dados, '{antec}', '{"ger":-9}') where nome = 'Ok1'$$, 'antec.ger');
update fichas set dados = jsonb_set(dados, '{attr,for}', '4') where nome = 'Ok1';
do $$ begin assert (select dados->'attr'->>'for' from fichas where nome = 'Ok1') = '4', 'update válido não gravou'; end $$;
