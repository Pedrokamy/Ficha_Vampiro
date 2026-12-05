-- NPC ativo na aventura: só o mestre marca; jogador não vê NPCs.
set role authenticated;
select t_como('00000000-0000-0000-0000-00000000000a');
select criar_npc('00000000-0000-0000-0000-0000000000c1','Guarda','simples','{"paradas":[["Soco",5]]}') as nid \gset
update npcs set ativo = true where id = :'nid';
do $$ begin assert (select ativo from npcs where nome = 'Guarda'), 'mestre deveria ativar o NPC'; end $$;
select t_como('00000000-0000-0000-0000-00000000000b');
do $$ begin assert (select count(*) from npcs) = 0, 'jogador não deveria ver NPCs'; end $$;
update npcs set ativo = false;
reset role;
do $$ begin assert (select ativo from npcs where nome = 'Guarda'), 'jogador não deveria mudar NPC'; end $$;
