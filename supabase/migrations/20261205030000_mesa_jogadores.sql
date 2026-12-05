-- Log da mesa para o jogador (modo jogo). Rodar DEPOIS de 20261205020000_estado_v12.sql.
-- 1. Participante aprovado lê as rolagens de JOGADORES da campanha. As do mestre continuam
--    visíveis só para quem está em visivel_para (as secretas, para ninguém).
-- 2. log_mesa(p_campanha): eventos públicos do log (entrada aprovada, teste pedido, teste rolado).

begin;

drop policy if exists rolagens_ler on public.rolagens_sessao;
create policy rolagens_ler on public.rolagens_sessao for select to authenticated
  using (usuario_id = (select auth.uid())
         or (select auth.uid()) = any(visivel_para)
         or (campanha_id is not null and public.e_mestre(campanha_id))
         or (campanha_id is not null and autor = 'jogador' and public.e_aprovado(campanha_id)));

create or replace function public.log_mesa(p_campanha uuid)
returns table (id uuid, tipo text, texto text, criado_em timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not (public.e_aprovado(p_campanha) or public.e_mestre(p_campanha)) then
    raise exception 'campanha não encontrada';
  end if;
  return query
    select l.id, l.tipo, l.texto, l.criado_em from public.log_campanha l
    where l.campanha_id = p_campanha and l.tipo in ('entrada_aprovada','teste_pedido','teste_respondido')
    order by l.criado_em desc limit 30;
end;
$$;
revoke all on function public.log_mesa(uuid) from public, anon;
grant execute on function public.log_mesa(uuid) to authenticated;

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261205030000', 'mesa_jogadores', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261205030000');

commit;
