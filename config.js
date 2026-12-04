/* Configuração pública do registro de rolagens.
   Preencha com a URL do projeto Supabase e a chave pública "anon" (Project Settings > API).
   A chave anon é feita para ficar no navegador: quem protege os dados são as regras (RLS) da tabela.
   NUNCA coloque aqui a chave "service_role" nem senhas.
   Com os campos preenchidos, os dados são sorteados no servidor (função rolar_dados) e ficam registrados.
   Com os campos vazios, os dados são sorteados no navegador e marcados como "não auditada". */
window.ROLAGENS_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: ''
};
