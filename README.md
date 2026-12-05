# Criação de Vampiro

Ferramenta gratuita, feita por fã, para criar e jogar personagens de Vampiro: A Máscara (3ª edição revisada), em português. Site estático (GitHub Pages) com banco opcional no Supabase.

Não é material oficial do World of Darkness. Publicada sob o [acordo Dark Pack](https://www.paradoxinteractive.com/games/world-of-darkness/community/dark-pack-agreement).

Portions of the materials are the copyrights and trademarks of Paradox Interactive AB, and are used with permission. All rights reserved. For more information please visit worldofdarkness.com.

## O que o site faz

- **Criação passo a passo** (13 passos, com questionário que sugere clã e natureza), ficha pronta e PDF que pode ser importado de novo.
- **Rolador de d10**: dificuldade 3 a 10, 1 cancela sucesso, falha crítica, especialização rola os 10 de novo, Força de Vontade dá +1 sucesso. Testes de Virtude nunca usam mais dados que a Humanidade.
- **Modo jogo** (ficha travada): sangue, Força de Vontade temporária, dano com absorção, cura, torpor e Morte Final.
- **Contas e campanhas**: código de convite, aprovação de jogadores, fichas ligadas à campanha, XP em livro-razão, bônus do mestre, testes pedidos pelo mestre, NPCs, log da campanha e avisos ao vivo.

## Papéis

- **Jogador**: vê e edita só as próprias fichas. Com a ficha travada, ela só muda por compra de XP ou pelo mestre. Em campanha, pode marcar torpor ou Morte Final (pelo dano), mas só o mestre tira.
- **Mestre**: lê as fichas da campanha e não edita o que o jogador escreveu. Pode ajustar contadores (sangue, FV, dano, torpor, Morte Final), enviar XP e bônus, pedir testes, rolar em segredo e cuidar dos NPCs. Tudo vai para o log.

## Segurança

- Toda escrita sensível passa por funções `SECURITY DEFINER` com `search_path=''`. As regras de acesso ficam no banco (RLS).
- Os dados são sorteados no servidor (`rolar_dados`, pgcrypto, sem viés). Em campanha, a parada vem da ficha guardada no servidor; ficha destravada rola como avulsa.
- O banco recusa ficha com tipo errado (`_ficha_problema`) e limpa o estado na criação (`_estado_limpo`). O site também limpa fichas de outras contas antes de mostrar ao mestre.
- O código do site fica em `app.js`. A CSP do `index.html` não permite script inline (`script-src 'self'`), o que barra HTML injetado mesmo se algum escape falhar.
- Sem Supabase (ou sem internet), os dados são sorteados no navegador com `crypto.getRandomValues` e aparecem como "não auditada".

## Banco (Supabase)

Rode as migrações de `supabase/migrations/` **em ordem**, no SQL Editor. Da `20261205030000` em diante, cada uma se registra sozinha no histórico.

| Migração | O que faz |
|---|---|
| 20261204000000_rolagens_sessao | Rolador no servidor e tabela de rolagens |
| 20261204010000_contas_campanhas | Perfis, campanhas, participantes, fichas na conta |
| 20261204020000_campanha_detalhes | Descrição longa e bloco de destaque da campanha |
| 20261204030000_destaque_titulo_140 | Título do destaque com até 140 caracteres |
| 20261205000000_base_desempenho | RLS mais rápida e pacote base do backend |
| 20261205010000_features_v11 | Modo jogo, XP, bônus, testes, NPCs, log, Realtime |
| 20261205020000_estado_v12 | Contadores do modo jogo (`ajustar_estado`) |
| 20261205030000_mesa_jogadores | Log da mesa visível aos jogadores |
| 20261205040000_v13 | Pedido de trava, remover jogador, ajustes de segurança |
| 20261205050000_torpor_morte | Torpor e Morte Final no estado |
| 20261205060000_avisos_realtime | Avisos privados por Broadcast |
| 20261205070000_valida_ficha | Validação de `dados` e limpeza de `estado` |
| 20261205080000_rolagem_estado_mestre | Virtude limitada pela Humanidade; só o mestre desfaz torpor/Morte Final |

Depois:

1. Ative a extensão **pg_cron** (Database > Extensions). A limpeza roda a cada 6 horas.
2. Em Authentication > URL Configuration, use `https://pedrokamy.github.io/Ficha_Vampiro/` como Site URL e Redirect URL.
3. Deixe ligada a confirmação de email (Authentication > Sign In / Providers > Email).
4. Copie a **Project URL** e a chave **anon public** (Project Settings > API) para `config.js`. Nunca use a chave `service_role` no site.

Sem `config.js` preenchido, o site funciona só no aparelho, sem botão de entrar.

Backup: `pg_dump` com a connection string do projeto (Project Settings > Database).

## Testes

Veja `tests/LEIAME.md`. Rodam no GitHub Actions a cada push.
