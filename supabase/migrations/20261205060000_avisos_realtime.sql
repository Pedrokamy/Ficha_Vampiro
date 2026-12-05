-- Avisos ao vivo entre mestre e jogador (Realtime Broadcast, canais PRIVADOS).
-- Rodar DEPOIS de 20261205050000_torpor_morte.sql. Registra-se sozinha no histórico.
--
-- O banco manda só um "ping" pequeno ({ficha_id, op} etc.), nunca os dados da ficha; o site recarrega o que mudou.
-- Tópicos (o site assina com SB.channel(topico, {config:{private:true}})):
--   u:<usuario_id>   → só o próprio usuário. Eventos: ficha, xp, participacao
--   m:<campanha_id>  → só o mestre da campanha. Eventos: ficha, participantes
--   c:<campanha_id>  → participantes aprovados e o mestre. Evento: mesa (log público: entrada aprovada, teste pedido/rolado)
-- Ninguém consegue ENVIAR por esses canais pelo site (não há política de insert em realtime.messages).
-- Se o envio falhar, a gravação continua normalmente (o aviso é só um extra).

begin;

-- ---------- envio ----------
create or replace function public._avisar(p_topico text, p_evento text, p_payload jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform realtime.send(p_payload, p_evento, p_topico, true);
exception when others then
  null;
end;
$$;

-- fichas: avisa o dono (quando quem mudou foi outra pessoa) e o mestre da campanha (antiga e nova)
create or replace function public._fichas_aviso() returns trigger
language plpgsql security definer set search_path = '' as $$
declare r public.fichas; p jsonb; eu uuid := auth.uid();
begin
  if tg_op = 'DELETE' then r := old; else r := new; end if;
  p := jsonb_build_object('ficha_id', r.id, 'op', lower(tg_op));
  if eu is distinct from r.dono_id then perform public._avisar('u:' || r.dono_id, 'ficha', p); end if;
  if r.campanha_id is not null then perform public._avisar('m:' || r.campanha_id, 'ficha', p); end if;
  if tg_op = 'UPDATE' and old.campanha_id is not null and old.campanha_id is distinct from new.campanha_id then
    perform public._avisar('m:' || old.campanha_id, 'ficha', p);
  end if;
  return null;
end;
$$;
drop trigger if exists fichas_aviso on public.fichas;
create trigger fichas_aviso after insert or update or delete on public.fichas
  for each row execute function public._fichas_aviso();

-- participantes: pedido de entrada, aprovação, recusa, saída, remoção, limite de fichas
create or replace function public._participantes_aviso() returns trigger
language plpgsql security definer set search_path = '' as $$
declare r public.participantes; p jsonb;
begin
  if tg_op = 'DELETE' then r := old; else r := new; end if;
  p := jsonb_build_object('campanha_id', r.campanha_id, 'usuario_id', r.usuario_id, 'op', lower(tg_op));
  perform public._avisar('m:' || r.campanha_id, 'participantes', p);
  if auth.uid() is distinct from r.usuario_id then
    perform public._avisar('u:' || r.usuario_id, 'participacao', p);
  end if;
  return null;
end;
$$;
drop trigger if exists participantes_aviso on public.participantes;
create trigger participantes_aviso after insert or update or delete on public.participantes
  for each row execute function public._participantes_aviso();

-- XP: o saldo muda sem a ficha mudar (enviar_xp)
create or replace function public._xp_aviso() returns trigger
language plpgsql security definer set search_path = '' as $$
declare d uuid;
begin
  select dono_id into d from public.fichas where id = new.ficha_id;
  if d is not null and auth.uid() is distinct from d then
    perform public._avisar('u:' || d, 'xp', jsonb_build_object('ficha_id', new.ficha_id, 'tipo', new.tipo));
  end if;
  return null;
end;
$$;
drop trigger if exists xp_aviso on public.xp_lancamentos;
create trigger xp_aviso after insert on public.xp_lancamentos
  for each row execute function public._xp_aviso();

-- log público da mesa (os mesmos tipos de log_mesa)
create or replace function public._log_aviso() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.tipo in ('entrada_aprovada','teste_pedido','teste_respondido') then
    perform public._avisar('c:' || new.campanha_id, 'mesa', jsonb_build_object('tipo', new.tipo));
  end if;
  return null;
end;
$$;
drop trigger if exists log_aviso on public.log_campanha;
create trigger log_aviso after insert on public.log_campanha
  for each row execute function public._log_aviso();

-- ---------- quem pode ouvir cada tópico ----------
create or replace function public.pode_ouvir(p_topico text) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare u uuid := auth.uid(); id uuid;
begin
  if u is null or p_topico is null
     or p_topico !~ '^[umc]:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
    return false;
  end if;
  id := substr(p_topico, 3)::uuid;
  return case left(p_topico, 1)
    when 'u' then id = u
    when 'm' then public.e_mestre(id)
    when 'c' then public.e_mestre(id) or public.e_aprovado(id)
  end;
end;
$$;

drop policy if exists avisos_ouvir on realtime.messages;
create policy avisos_ouvir on realtime.messages for select to authenticated
  using (extension = 'broadcast' and public.pode_ouvir((select realtime.topic())));

-- ---------- permissões ----------
revoke all on function public._avisar(text,text,jsonb), public._fichas_aviso(), public._participantes_aviso(),
  public._xp_aviso(), public._log_aviso() from public, anon, authenticated;
revoke all on function public.pode_ouvir(text) from public, anon;
grant execute on function public.pode_ouvir(text) to authenticated;   -- usada na política acima

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261205060000', 'avisos_realtime', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261205060000');

commit;
