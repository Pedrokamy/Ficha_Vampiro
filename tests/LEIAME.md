# Testes

Rodam sozinhos no GitHub Actions a cada push (`.github/workflows/testes.yml`). Nenhum teste toca o Supabase de produção.

- **Banco** (`tests/db/run.sh`): sobe um Postgres local descartável, aplica todas as migrações em ordem com imitações do Supabase (`stubs.sql`) e roda cada `a*.sql`. Os testes usam `assert` e `t_erro(sql, trecho)` (exige que o comando dê erro). Precisa de PostgreSQL 15+ no PATH e não roda como root.
- **Navegador** (`tests/e2e/run.js`): abre o site com o Playwright, troca o supabase-js por um Supabase falso (`fake-*.js`) e confere o comportamento com `node:assert`. Inclui o cenário do jogador hostil (XSS na tela do mestre).

Rodar no computador:

```
tests/db/run.sh
npm install --no-save playwright && npx playwright install chromium
node tests/e2e/run.js
```

Para um teste novo: `tests/db/aNN_assunto.sql` ou um caso novo em `CASOS` de `tests/e2e/run.js`.
