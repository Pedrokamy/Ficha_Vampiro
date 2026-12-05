-- Ajudantes dos testes (só no banco local de teste).
create or replace function public.t_como(p_usuario text) returns void language sql as $$
  select set_config('request.jwt.claim.sub', p_usuario, false); $$;
-- roda um comando e exige que dê erro com o trecho indicado
create or replace function public.t_erro(p_sql text, p_trecho text) returns void language plpgsql as $$
begin
  begin execute p_sql;
  exception when others then
    if position(p_trecho in sqlerrm) = 0 then
      raise exception 'esperava erro com "%", veio "%"', p_trecho, sqlerrm;
    end if;
    return;
  end;
  raise exception 'esperava erro com "%", mas o comando passou: %', p_trecho, left(p_sql, 120);
end $$;
grant execute on function public.t_como(text), public.t_erro(text,text) to authenticated;
