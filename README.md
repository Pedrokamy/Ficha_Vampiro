# Criação de Vampiro

Ferramenta gratuita, feita por fã, para criar personagens de Vampiro: A Máscara (3ª edição) passo a passo, em português.

Não é material oficial do World of Darkness. Publicada sob o [acordo Dark Pack](https://www.paradoxinteractive.com/games/world-of-darkness/community/dark-pack-agreement).

Portions of the materials are the copyrights and trademarks of Paradox Interactive AB, and are used with permission. All rights reserved. For more information please visit worldofdarkness.com.

## Rolagem de dados e registro para o Narrador

O botão **Rolar** abre o rolador de d10 (Vampiro 3ª ed.: dificuldade, 1 cancela sucesso, falha crítica, especialização rola os 10 de novo, Força de Vontade dá +1 sucesso). Os números vêm de `crypto.getRandomValues` com amostragem por rejeição, sem viés.

As rolagens ficam na aba do navegador (`sessionStorage`) até ela ser fechada. Para também registrá-las num banco Supabase:

1. No Supabase, abra **SQL Editor** e rode o arquivo `supabase/migrations/20261204000000_rolagens_sessao.sql`.
2. Em **Project Settings > API**, copie a **Project URL** e a chave **anon public**.
3. Cole as duas em `config.js` e publique. Nunca use a chave `service_role` no site.

A tabela só aceita inserções do site (sem leitura, alteração ou exclusão) e cada linha expira em 24 horas.
