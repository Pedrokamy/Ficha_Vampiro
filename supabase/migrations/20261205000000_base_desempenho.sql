-- Pacote base do backend (rodar ANTES de 20261205010000_features_v11.sql).
--
-- 1. Regras de acesso (RLS) com (select auth.uid()): o Postgres calcula o usuário uma vez por consulta,
--    e não uma vez por linha. As regras continuam as mesmas.
-- 2. Índices que faltavam (campanhas.mestre_id, rolagens_sessao.ficha_id, rolagens_sessao.rolado_em).
-- 3. Limpeza: toda rolagem é apagada 6 h depois de feita, com ou sem campanha (cron a cada 15 min).
-- 4. Limpeza do log do próprio pg_cron (guarda 7 dias).

begin;

-- ---------- 1. RLS ----------
drop policy if exists perfis_ler on public.perfis;
create policy perfis_ler on public.perfis for select to authenticated using (
  id = (select auth.uid())
  or exists (select 1 from public.participantes p where p.usuario_id = perfis.id and public.e_mestre(p.campanha_id))
);
drop policy if exists perfis_mudar on public.perfis;
create policy perfis_mudar on public.perfis for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

drop policy if exists campanhas_ler on public.campanhas;
create policy campanhas_ler on public.campanhas for select to authenticated
  using (mestre_id = (select auth.uid()) or public.e_aprovado(id));

drop policy if exists participantes_ler on public.participantes;
create policy participantes_ler on public.participantes for select to authenticated
  using (usuario_id = (select auth.uid()) or public.e_mestre(campanha_id));

drop policy if exists fichas_ler on public.fichas;
create policy fichas_ler on public.fichas for select to authenticated
  using (dono_id = (select auth.uid()) or (campanha_id is not null and public.e_mestre(campanha_id)));
drop policy if exists fichas_criar on public.fichas;
create policy fichas_criar on public.fichas for insert to authenticated
  with check (dono_id = (select auth.uid())
              and (campanha_id is null or public.e_aprovado(campanha_id) or public.e_mestre(campanha_id)));
drop policy if exists fichas_mudar on public.fichas;
create policy fichas_mudar on public.fichas for update to authenticated
  using (dono_id = (select auth.uid()))
  with check (dono_id = (select auth.uid())
              and (campanha_id is null or public.e_aprovado(campanha_id) or public.e_mestre(campanha_id)));
drop policy if exists fichas_apagar on public.fichas;
create policy fichas_apagar on public.fichas for delete to authenticated using (dono_id = (select auth.uid()));

drop policy if exists rolagens_ler on public.rolagens_sessao;
create policy rolagens_ler on public.rolagens_sessao for select to authenticated
  using (usuario_id = (select auth.uid()) or (campanha_id is not null and public.e_mestre(campanha_id)));

-- ---------- 2. índices ----------
create index if not exists campanhas_mestre_idx on public.campanhas (mestre_id);
create index if not exists rolagens_ficha_idx   on public.rolagens_sessao (ficha_id) where ficha_id is not null;
create index if not exists rolagens_rolado_idx  on public.rolagens_sessao (rolado_em);
drop index if exists public.rolagens_sessao_expira_idx; -- a limpeza passa a usar rolado_em

-- ---------- 3. limpeza de 6 h ----------
alter table public.rolagens_sessao alter column expira_em set default now() + interval '6 hours';

create extension if not exists pg_cron;
select cron.unschedule('limpa-rolagens') where exists (select 1 from cron.job where jobname = 'limpa-rolagens');
select cron.schedule('limpa-rolagens', '*/15 * * * *',
  $$delete from public.rolagens_sessao where rolado_em < now() - interval '6 hours'$$);

-- ---------- 4. log do pg_cron ----------
select cron.unschedule('limpa-log-cron') where exists (select 1 from cron.job where jobname = 'limpa-log-cron');
select cron.schedule('limpa-log-cron', '15 3 * * *',
  $$delete from cron.job_run_details where end_time < now() - interval '7 days'$$);

commit;
