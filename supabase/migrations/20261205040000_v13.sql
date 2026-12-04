-- v1.3 (backend). Rodar DEPOIS de 20261205030000_mesa_jogadores.sql. Registra-se sozinha no histórico.
--
-- A. Trava com aprovação do mestre (item 14)
-- * Status novo 'trava_pendente' (a ficha continua em jogo: rola, recebe XP, testes e bônus).
-- * pedir_trava / cancelar_trava (dono); responder_ficha ganha o caso 'trava_pendente'.
-- * travar_ficha direto: só fora de campanha (ou o mestre na própria ficha da campanha).
-- B. remover_participante (item 7): o mestre tira um jogador; sair_campanha também cancela testes abertos.
-- C. Convites antigos de 4 caracteres ganham código novo de 8 (item 13).
-- D. Tempo real da mesa (item 11): log_campanha entra na publicação (só o mestre lê, pela RLS).

begin;

alter table public.fichas drop constraint if exists fichas_status_check;
alter table public.fichas add constraint fichas_status_check check (
  (campanha_id is null and status is null)
  or (campanha_id is not null and status in ('pendente','ativa','exclusao_pendente','trava_pendente')));

create or replace function public.travar_ficha(p_ficha uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.fichas set travada = true
  where id = p_ficha and dono_id = auth.uid()
    and (status is null or (status = 'ativa' and public.e_mestre(campanha_id)));
  if not found then raise exception 'em campanha, peça ao mestre para travar a ficha'; end if;
end;
$$;

create or replace function public.pedir_trava(p_ficha uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare f public.fichas;
begin
  update public.fichas set status = 'trava_pendente'
  where id = p_ficha and dono_id = auth.uid() and status = 'ativa' and not travada
  returning * into f;
  if not found then raise exception 'só dá para pedir trava de ficha ativa e destravada numa campanha'; end if;
  perform public._log(f.campanha_id, 'trava_pedida',
    public._nome(auth.uid()) || ' pediu para travar a ficha ' || coalesce(nullif(f.nome,''), 'sem nome'));
end;
$$;

create or replace function public.cancelar_trava(p_ficha uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.fichas set status = 'ativa'
  where id = p_ficha and dono_id = auth.uid() and status = 'trava_pendente';
  if not found then raise exception 'não há pedido de trava para essa ficha'; end if;
end;
$$;

create or replace function public.responder_ficha(p_ficha uuid, p_aprovar boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare f public.fichas; nm text;
begin
  select * into f from public.fichas where id = p_ficha for update;
  if not found or f.campanha_id is null or not public.e_mestre(f.campanha_id) then
    raise exception 'ficha não encontrada'; end if;
  nm := coalesce(nullif(f.nome,''), 'sem nome');
  if f.status = 'pendente' then
    if p_aprovar then
      update public.fichas set status = 'ativa' where id = p_ficha;
      perform public._log(f.campanha_id, 'ficha_aprovada', 'Ficha ' || nm || ' aprovada');
    else
      update public.fichas set campanha_id = null where id = p_ficha;
      perform public._log(f.campanha_id, 'ficha_recusada', 'Ficha ' || nm || ' recusada');
    end if;
  elsif f.status = 'exclusao_pendente' then
    if p_aprovar then
      perform public._log(f.campanha_id, 'exclusao_aprovada', 'Ficha ' || nm || ' excluída');
      delete from public.fichas where id = p_ficha;
    else
      update public.fichas set status = 'ativa' where id = p_ficha;
      perform public._log(f.campanha_id, 'exclusao_recusada', 'Exclusão da ficha ' || nm || ' recusada');
    end if;
  elsif f.status = 'trava_pendente' then
    if p_aprovar then
      update public.fichas set status = 'ativa', travada = true where id = p_ficha;
      perform public._log(f.campanha_id, 'trava_aprovada', 'Ficha ' || nm || ' travada para jogo');
    else
      update public.fichas set status = 'ativa' where id = p_ficha;
      perform public._log(f.campanha_id, 'trava_recusada', 'Trava da ficha ' || nm || ' recusada');
    end if;
  else
    raise exception 'essa ficha não tem pedido pendente';
  end if;
end;
$$;

create or replace function public.comprar_xp(p_ficha uuid, p_cat text, p_chave text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare f public.fichas; a int; custo int; saldo int; d jsonb;
begin
  if p_cat = 'vir' then p_cat := 'virt'; end if;
  if p_cat is null or p_cat not in ('attr','hab','disc','virt','hum','fdv') then
    raise exception 'isso não se compra com XP'; end if;
  if p_cat in ('hum','fdv') then p_chave := 'x'; end if;
  select * into f from public.fichas where id = p_ficha for update;
  if not found or f.dono_id is distinct from auth.uid() then raise exception 'ficha não encontrada'; end if;
  if f.status is null or f.status not in ('ativa','trava_pendente') then raise exception 'XP só em ficha ativa numa campanha'; end if;
  if p_cat = 'attr' and p_chave = 'apa' and f.dados->>'cla' = 'nos' then
    raise exception 'Nosferatu não compra Aparência'; end if;
  a := public._valor(f.dados, p_cat, p_chave);
  if a >= public._max(p_cat) then raise exception 'já está no máximo'; end if;
  custo := public._custo(f.dados, p_cat, p_chave);
  saldo := (select coalesce(sum(valor), 0) from public.xp_lancamentos where ficha_id = p_ficha);
  if saldo < custo then raise exception 'XP insuficiente: custa %, saldo %', custo, saldo; end if;
  d := public._x_add(f.dados, p_cat, p_chave, 1);
  perform set_config('app.via_rpc', '1', true);
  update public.fichas set dados = d where id = p_ficha;
  insert into public.xp_lancamentos (ficha_id, campanha_id, tipo, valor, cat, chave, de, para)
  values (p_ficha, f.campanha_id, 'compra', -custo, p_cat, p_chave, a, a + 1);
  perform public._log(f.campanha_id, 'compra',
    coalesce(nullif(f.nome,''), 'Ficha') || ' comprou ' || p_cat || ':' || p_chave || ' ' || a || '→' || (a+1)
    || ' (' || custo || ' XP)');
  return jsonb_build_object('dados', d, 'saldo', saldo - custo);
end;
$$;

create or replace function public.enviar_xp(p_campanha uuid, p_fichas uuid[], p_valor int, p_motivo text)
returns int language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre envia XP'; end if;
  if p_valor is null or p_valor not between 1 and 50 then raise exception 'XP de 1 a 50'; end if;
  insert into public.xp_lancamentos (ficha_id, campanha_id, tipo, valor, motivo)
  select f.id, p_campanha, 'ganho', p_valor, nullif(left(trim(coalesce(p_motivo,'')), 200), '')
  from public.fichas f
  where f.id = any(coalesce(p_fichas, '{}')) and f.campanha_id = p_campanha
    and f.status in ('ativa','exclusao_pendente','trava_pendente');
  get diagnostics n = row_count;
  if n = 0 then raise exception 'nenhuma ficha ativa selecionada'; end if;
  perform public._log(p_campanha, 'xp_enviado',
    p_valor || ' XP para ' || n || ' ficha(s)' || coalesce(': ' || nullif(left(trim(coalesce(p_motivo,'')), 200), ''), ''));
  return n;
end;
$$;

create or replace function public.conceder_bonus(p_ficha uuid, p_cat text, p_chave text, p_delta int, p_motivo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare f public.fichas; a int; novo int; d jsonb;
begin
  if p_cat = 'vir' then p_cat := 'virt'; end if;
  if p_cat is null or p_cat not in ('attr','hab','disc','antec','virt','hum','fdv') then
    raise exception 'categoria inválida'; end if;
  if p_delta is null or p_delta not in (-1, 1) then raise exception 'bônus é +1 ou -1'; end if;
  if p_cat in ('hum','fdv') then p_chave := 'x'; end if;
  select * into f from public.fichas where id = p_ficha for update;
  if not found or f.campanha_id is null or not public.e_mestre(f.campanha_id)
     or f.status not in ('ativa','exclusao_pendente','trava_pendente') then
    raise exception 'ficha não encontrada'; end if;
  if p_cat = 'attr' and p_chave = 'apa' and f.dados->>'cla' = 'nos' then
    raise exception 'Nosferatu não tem Aparência'; end if;
  a := public._valor(f.dados, p_cat, p_chave);
  novo := a + p_delta;
  if novo < 0 or novo > public._max(p_cat) then raise exception 'fora do limite (0 a %)', public._max(p_cat); end if;
  d := public._x_add(f.dados, p_cat, p_chave, p_delta);
  perform set_config('app.via_rpc', '1', true);
  update public.fichas set dados = d where id = p_ficha;
  insert into public.xp_lancamentos (ficha_id, campanha_id, tipo, valor, cat, chave, de, para, motivo)
  values (p_ficha, f.campanha_id, 'bonus', 0, p_cat, p_chave, a, novo, nullif(left(trim(coalesce(p_motivo,'')), 200), ''));
  perform public._log(f.campanha_id, 'bonus',
    'Mestre concedeu ' || case when p_delta > 0 then '+1 ' else '-1 ' end || p_cat || ':' || p_chave
    || ' a ' || coalesce(nullif(f.nome,''), 'Ficha'));
  return jsonb_build_object('dados', d);
end;
$$;

create or replace function public.pedir_teste(p_ficha uuid, p_atributo text, p_habilidade text,
                                              p_dificuldade int, p_texto text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare f public.fichas; v_id uuid;
begin
  select * into f from public.fichas where id = p_ficha;
  if not found or f.campanha_id is null or not public.e_mestre(f.campanha_id) or f.status not in ('ativa','trava_pendente') then
    raise exception 'ficha não encontrada'; end if;
  if coalesce(p_atributo,'') = '' then raise exception 'escolha a característica do teste'; end if;
  perform public._valor_ref(f.dados, p_atributo);            -- valida as chaves
  perform public._valor_ref(f.dados, nullif(p_habilidade,''));
  if p_dificuldade is null or p_dificuldade not between 3 and 10 then raise exception 'dificuldade de 3 a 10'; end if;
  if (select count(*) from public.pedidos_teste where campanha_id = f.campanha_id and status = 'aberto') >= 30 then
    raise exception 'muitos testes em aberto nessa campanha'; end if;
  insert into public.pedidos_teste (campanha_id, ficha_id, jogador_id, atributo, habilidade, dificuldade, texto)
  values (f.campanha_id, f.id, f.dono_id, p_atributo, nullif(p_habilidade,''), p_dificuldade,
          nullif(left(trim(coalesce(p_texto,'')), 200), ''))
  returning id into v_id;
  perform public._log(f.campanha_id, 'teste_pedido',
    'Mestre pediu teste de ' || p_atributo || coalesce(' + ' || nullif(p_habilidade,''), '')
    || ' (dif. ' || p_dificuldade || ') a ' || coalesce(nullif(f.nome,''), 'Ficha'));
  return v_id;
end;
$$;

create or replace function public.rolar_dados(
  p_sessao         uuid,
  p_descricao      text,
  p_parada         int,
  p_dificuldade    int,
  p_especializacao boolean default false,
  p_forca_vontade  boolean default false,
  p_personagem     text default null,
  p_jogador        text default null,
  p_ficha          uuid default null,
  p_atributo       text default null,
  p_habilidade     text default null,
  p_mod            int  default 0,
  p_pedido         uuid default null
)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  f public.fichas; pd public.pedidos_teste;
  v_ficha uuid; v_camp uuid;
  v_parada int := p_parada; v_dif int := p_dificuldade;
  v_esp boolean := coalesce(p_especializacao, false); v_fv boolean := coalesce(p_forca_vontade, false);
  v_desc text := p_descricao; v_pers text := p_personagem; v_atr text := p_atributo; v_hab text := p_habilidade;
  v_mod int := coalesce(p_mod, 0); v_pen int;
  rr record; linha public.rolagens_sessao; v_estado jsonb; v_fdv int;
begin
  if p_sessao is null then raise exception 'sessão obrigatória'; end if;

  -- limites: por sessão (escolhida pelo site), por usuário e global para quem não tem login
  if (select count(*) from public.rolagens_sessao
      where sessao_id = p_sessao and rolado_em > now() - interval '1 minute') >= 60 then
    raise exception 'muitas rolagens em pouco tempo, espere um instante';
  end if;
  if v_user is not null then
    if (select count(*) from public.rolagens_sessao
        where usuario_id = v_user and rolado_em > now() - interval '1 minute') >= 60 then
      raise exception 'muitas rolagens em pouco tempo, espere um instante';
    end if;
  elsif (select count(*) from public.rolagens_sessao
         where usuario_id is null and rolado_em > now() - interval '1 minute') >= 300 then
    raise exception 'o rolador está muito movimentado, tente em um minuto';
  end if;

  if v_user is not null and p_ficha is not null then
    select * into f from public.fichas where id = p_ficha and dono_id = v_user for update;
    if found then
      v_ficha := f.id;
      if f.status in ('ativa','exclusao_pendente','trava_pendente') and public.e_aprovado(f.campanha_id) then
        v_camp := f.campanha_id;
      end if;
    end if;
  end if;

  if p_pedido is not null then
    select * into pd from public.pedidos_teste where id = p_pedido for update;
    if not found or v_camp is null or pd.status <> 'aberto' or pd.jogador_id is distinct from v_user
       or pd.ficha_id is distinct from v_ficha or pd.campanha_id is distinct from v_camp then
      raise exception 'pedido de teste não encontrado ou já respondido';
    end if;
    v_atr := pd.atributo; v_hab := pd.habilidade; v_dif := pd.dificuldade; v_mod := 0;
    v_desc := coalesce(nullif(trim(p_descricao), ''), pd.texto, 'Teste pedido pelo mestre');
  end if;

  -- ficha travada em campanha (ou teste pedido): a parada vem da ficha, não do site
  if v_camp is not null and (f.travada or p_pedido is not null) then
    if coalesce(v_atr, '') = '' then raise exception 'informe a característica da rolagem'; end if;
    if v_mod not between -3 and 3 then raise exception 'modificador de -3 a +3'; end if;
    v_pen := public._penalidade(public._dano(f.estado));
    if v_pen is null then raise exception 'personagem incapacitado não rola'; end if;
    v_parada := public._valor_ref(f.dados, v_atr) + public._valor_ref(f.dados, nullif(v_hab, '')) + v_mod - v_pen;
    v_parada := greatest(0, least(30, v_parada));
    if v_esp and not (public._tem_esp(f.dados, v_atr) or public._tem_esp(f.dados, v_hab)) then
      raise exception 'especialização só vale com a característica em 4 ou mais';
    end if;
    v_pers := coalesce(nullif(f.nome, ''), v_pers);
  end if;

  if v_parada is null or v_parada < 0 or v_parada > 30 then raise exception 'parada inválida (0 a 30)'; end if;
  if v_dif is null or v_dif < 3 or v_dif > 10 then raise exception 'dificuldade inválida (3 a 10)'; end if;
  if v_parada = 0 and not v_fv then raise exception 'parada vazia'; end if;

  -- Força de Vontade com ficha travada: debita 1 do valor temporário (estado.fdv)
  if v_fv and v_ficha is not null and f.travada then
    v_fdv := public._estado_val(f.estado, 'fdv', public._valor(f.dados, 'fdv', 'x'));
    if v_fdv <= 0 then raise exception 'sem Força de Vontade temporária'; end if;
    v_estado := f.estado || jsonb_build_object('fdv', v_fdv - 1);
    update public.fichas set estado = v_estado where id = v_ficha;
    if v_camp is not null then
      perform public._log(v_camp, 'estado', coalesce(nullif(f.nome,''), 'Ficha') || ': FV temporária −1 · '
        || left(coalesce(nullif(trim(v_desc),''), 'rolagem'), 120));
    end if;
  end if;

  select * into rr from public._rolagem(v_parada, v_dif, v_esp, v_fv);

  insert into public.rolagens_sessao
    (sessao_id, personagem, jogador, descricao, parada, dificuldade, especializacao, forca_vontade,
     dados, extras, acertos, uns, sucessos, resultado, usuario_id, ficha_id, campanha_id, expira_em,
     autor, pedido_id)
  values
    (p_sessao, nullif(left(trim(v_pers),80),''), nullif(left(trim(p_jogador),80),''),
     left(coalesce(v_desc,''),120), v_parada, v_dif, v_esp, v_fv,
     rr.dados, rr.extras, rr.acertos, rr.uns, rr.sucessos, rr.resultado,
     v_user, v_ficha, v_camp, now() + interval '6 hours', 'jogador', p_pedido)
  returning * into linha;

  if p_pedido is not null then
    update public.pedidos_teste set status = 'respondido', rolagem_id = linha.id where id = p_pedido;
    perform public._log(v_camp, 'teste_respondido',
      coalesce(nullif(f.nome,''), 'Ficha') || ' rolou ' || pd.atributo || coalesce(' + ' || pd.habilidade, '')
      || ': ' || rr.resultado || ' (' || rr.sucessos || ' sucesso(s))');
  end if;

  return jsonb_build_object(
    'id', linha.id, 'dados', linha.dados, 'extras', linha.extras, 'acertos', linha.acertos,
    'uns', linha.uns, 'sucessos', linha.sucessos, 'resultado', linha.resultado,
    'rolado_em', linha.rolado_em, 'campanha_id', linha.campanha_id,
    'parada', linha.parada, 'pedido_id', linha.pedido_id,
    'estado', case when v_ficha is not null then coalesce(v_estado, f.estado) end);
end;
$$;

revoke all on function public.pedir_trava(uuid), public.cancelar_trava(uuid) from public, anon;
grant execute on function public.pedir_trava(uuid), public.cancelar_trava(uuid) to authenticated;
revoke all on function public.travar_ficha(uuid), public.responder_ficha(uuid,boolean), public.comprar_xp(uuid,text,text),
  public.enviar_xp(uuid,uuid[],int,text), public.conceder_bonus(uuid,text,text,int,text),
  public.pedir_teste(uuid,text,text,int,text) from public, anon;
grant execute on function public.travar_ficha(uuid), public.responder_ficha(uuid,boolean), public.comprar_xp(uuid,text,text),
  public.enviar_xp(uuid,uuid[],int,text), public.conceder_bonus(uuid,text,text,int,text),
  public.pedir_teste(uuid,text,text,int,text) to authenticated;
revoke all on function public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text,uuid,text,text,int,uuid) from public;
grant execute on function public.rolar_dados(uuid,text,int,int,boolean,boolean,text,text,uuid,text,text,int,uuid) to anon, authenticated;

-- ---------- B. remover jogador / sair ----------
create or replace function public.remover_participante(p_campanha uuid, p_usuario uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre remove jogadores'; end if;
  if p_usuario = auth.uid() then raise exception 'o mestre não sai da própria campanha'; end if;
  delete from public.participantes where campanha_id = p_campanha and usuario_id = p_usuario;
  if not found then raise exception 'jogador não encontrado na campanha'; end if;
  update public.pedidos_teste set status = 'cancelado'
  where campanha_id = p_campanha and jogador_id = p_usuario and status = 'aberto';
  update public.fichas set campanha_id = null where campanha_id = p_campanha and dono_id = p_usuario;
  perform public._log(p_campanha, 'jogador_removido', public._nome(p_usuario) || ' saiu da campanha (removido pelo mestre)');
end;
$$;

create or replace function public.sair_campanha(p_campanha uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.e_mestre(p_campanha) then raise exception 'o mestre não sai da própria campanha'; end if;
  delete from public.participantes where campanha_id = p_campanha and usuario_id = auth.uid();
  if not found then raise exception 'você não está nessa campanha'; end if;
  update public.pedidos_teste set status = 'cancelado'
  where campanha_id = p_campanha and jogador_id = auth.uid() and status = 'aberto';
  update public.fichas set campanha_id = null where campanha_id = p_campanha and dono_id = auth.uid();
  perform public._log(p_campanha, 'jogador_saiu', public._nome(auth.uid()) || ' saiu da campanha');
end;
$$;

revoke all on function public.remover_participante(uuid,uuid), public.sair_campanha(uuid) from public, anon;
grant execute on function public.remover_participante(uuid,uuid), public.sair_campanha(uuid) to authenticated;

-- ---------- C. convites antigos ----------
do $$
declare r record; cod text;
begin
  for r in select id from public.campanhas where codigo ~ '^NOITE-[A-Z2-9]{4}$' loop
    loop
      cod := public._codigo();
      exit when not exists (select 1 from public.campanhas where codigo = cod);
    end loop;
    update public.campanhas set codigo = cod where id = r.id;
  end loop;
end $$;

-- ---------- D. tempo real da mesa ----------
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables
                     where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'log_campanha') then
    alter publication supabase_realtime add table public.log_campanha;
  end if;
end $$;

insert into supabase_migrations.schema_migrations (version, name, statements)
select '20261205040000', 'v13', '{}'::text[]
where not exists (select 1 from supabase_migrations.schema_migrations where version = '20261205040000');

commit;
