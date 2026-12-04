# Criação de Vampiro

Ferramenta gratuita, feita por fã, para criar personagens de Vampiro: A Máscara (3ª edição) passo a passo, em português.

Não é material oficial do World of Darkness. Publicada sob o [acordo Dark Pack](https://www.paradoxinteractive.com/games/world-of-darkness/community/dark-pack-agreement).

Portions of the materials are the copyrights and trademarks of Paradox Interactive AB, and are used with permission. All rights reserved. For more information please visit worldofdarkness.com.

## Rolagem de dados e registro para o Narrador

O botão **Rolar** abre o rolador de d10 (Vampiro 3ª ed.: dificuldade, 1 cancela sucesso, falha crítica, especialização rola os 10 de novo, Força de Vontade dá +1 sucesso).

**Com o Supabase configurado**, o site não sorteia nada: ele chama a função `rolar_dados` no banco, que sorteia os dados no servidor (pgcrypto, sem viés), aplica as regras, grava e devolve o resultado. O site não tem permissão para ler, gravar, alterar ou apagar a tabela. Cada rolagem fica marcada com a sessão e a data e é apagada 6 horas depois de feita.

**Sem o Supabase** (ou sem internet), os dados são sorteados no navegador com `crypto.getRandomValues` e aparecem como "não auditada".

Para ligar:

1. No Supabase, rode `supabase/migrations/20261204000000_rolagens_sessao.sql` no **SQL Editor**.
2. Ative a extensão **pg_cron** (Database > Extensions) e rode o comando de limpeza que está comentado no fim do arquivo.
3. Copie a **Project URL** e a chave **anon public** (Project Settings > API) para `config.js`. Nunca use a chave `service_role` no site.

## Contas, fichas na conta e campanhas

A migração `supabase/migrations/20261204010000_contas_campanhas.sql` cria perfis, campanhas
(com código de convite como `NOITE-7K2Q`), participantes (pendente, aprovado ou recusado),
fichas na conta e liga cada rolagem ao usuário, à ficha e à campanha. As regras de acesso
ficam no banco (RLS): o jogador vê e edita só o que é dele; o mestre lê as fichas e as rolagens
da campanha sem poder alterar; quem está pendente não vê nada.

Para ligar no Supabase:

1. Rode as duas migrações, em ordem, no SQL Editor.
2. Em Authentication > URL Configuration, use `https://pedrokamy.github.io/Ficha_Vampiro/`
   como Site URL e como Redirect URL.
3. Deixe ligada a confirmação de email (Authentication > Sign In / Providers > Email).
4. Coloque a URL do projeto e a chave **anon public** em `config.js`.

Sem `config.js` preenchido, o site continua funcionando só no aparelho, sem botão de entrar.
