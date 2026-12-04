/* Configuração pública do registro de rolagens.
   Preencha com a URL do projeto Supabase e a chave pública "anon" (Project Settings > API).
   A chave anon é feita para ficar no navegador: quem protege os dados são as regras (RLS) da tabela.
   NUNCA coloque aqui a chave "service_role" nem senhas.
   Com os campos vazios, as rolagens ficam só no navegador, até fechar a aba. */
window.ROLAGENS_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  tabela: 'rolagens_sessao'
};
