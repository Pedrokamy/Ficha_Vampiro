-- Título do bloco especial: de 80 para 140 caracteres.
alter table public.campanhas drop constraint if exists campanhas_destaque_titulo_check;
alter table public.campanhas add constraint campanhas_destaque_titulo_check
  check (char_length(destaque_titulo) <= 140);

create or replace function public.atualizar_campanha(
  p_campanha uuid, p_nome text, p_descricao text, p_destaque_titulo text, p_destaque_texto text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.campanhas;
begin
  if not public.e_mestre(p_campanha) then raise exception 'só o mestre pode editar a campanha'; end if;
  if char_length(trim(coalesce(p_nome,''))) not between 1 and 80 then
    raise exception 'o nome precisa ter de 1 a 80 caracteres'; end if;
  update public.campanhas set
    nome            = trim(p_nome),
    descricao       = nullif(left(trim(coalesce(p_descricao,'')), 5000), ''),
    destaque_titulo = nullif(left(trim(coalesce(p_destaque_titulo,'')), 140), ''),
    destaque_texto  = nullif(left(trim(coalesce(p_destaque_texto,'')), 1000), ''),
    atualizado_em   = now()
  where id = p_campanha
  returning * into c;
  return jsonb_build_object('id', c.id, 'nome', c.nome, 'descricao', c.descricao,
    'destaque_titulo', c.destaque_titulo, 'destaque_texto', c.destaque_texto, 'atualizado_em', c.atualizado_em);
end; $$;

