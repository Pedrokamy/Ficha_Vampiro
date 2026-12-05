-- NPC ativo na aventura: o mestre marca na lista de NPCs; só os ativos aparecem na Mesa.
-- Rodar DEPOIS de 20261205080000_rolagem_estado_mestre.sql. Registra-se sozinha no histórico.

begin;

alter table public.npcs add column if not exists ativo boolean not null default false;
create index if not exists npcs_ativos_idx on public.npcs (campanha_id) where ativo;
grant update (ativo) on public.npcs to authenticated;   -- a política npcs_mudar já limita ao mestre

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261205090000', 'npc_ativo', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261205090000');

commit;
