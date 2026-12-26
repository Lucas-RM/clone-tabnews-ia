# AGENTS.md

Orientações para agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- **Next.js** com App Router
- **React** / react-dom
- **PostgreSQL** acessado com `pg`

Versões exatas e dependências instaladas estão em `package.json`.

## Estrutura

O código da aplicação fica em `app/`, seguindo as convenções do App Router do Next.js. As rotas de API ficam em `app/api/v1/`.

Infraestrutura fica em `infra/`: `compose.yaml` (Postgres no Docker) e `database.js`, o módulo com `query()` que as rotas usam para acessar o banco.

Para importar arquivos do projeto, use o alias `@/`, que aponta para a raiz do repositório (por exemplo, `import database from "@/infra/database.js"`), em vez de caminhos relativos como `../../../`. O alias é definido em `jsconfig.json`. O Next.js lê esse arquivo sozinho, e o Vitest o lê por causa do `resolve.tsconfigPaths` no `vitest.config.mjs`.

## Banco de dados

O banco local é um **PostgreSQL 19.0** (`postgres:19.0-alpine`) rodando no Docker via `infra/compose.yaml`. As credenciais ficam em `.env.development`, lido pelo container e carregado automaticamente pelo Next.js em `npm run dev`. Nos testes, o `vitest.config.mjs` carrega esse mesmo arquivo, porque o `next start` não o lê.

## Testes

**Toda rota precisa de um teste E2E.** O teste faz requisições HTTP de verdade para o servidor Next.js que o `tests/global-setup.mjs` sobe, e esse servidor acessa o Postgres de verdade. Não use mocks do banco nem do servidor.

- O teste de cada rota fica em `tests/integration/`, espelhando o caminho dela. Exemplo: `GET /api/v1/status` fica em `tests/integration/api/v1/status/get.test.js`.
- Use `inject("baseUrl")` para obter o endereço do servidor.
- Arquivos de teste usam a extensão `.js` (`*.test.js`), que é a única que o `vitest.config.mjs` procura. O Vitest entende `import`/`export` em `.js`. Use `.mjs` só em arquivos que o Node executa direto, sem Vite nem Next.js no meio, como `vitest.config.mjs`. O `package.json` não tem `"type": "module"`, então nesses arquivos o Node trataria um `.js` como CommonJS.
- Quando a resposta depende do banco, confira os valores consultando o banco direto, com `infra/database.js`.

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # servidor de produção (requer build)
npm test        # sobe o Postgres, faz o build, sobe o servidor e roda os testes com Vitest
npm run lint    # verifica o código com ESLint
npm run format  # formata os arquivos com Prettier
npm run format:check  # verifica a formatação sem alterar arquivos
npm run services:up    # sobe o Postgres local (Docker) definido em infra/compose.yaml
npm run services:stop  # para o container do Postgres
npm run services:down  # remove o container do Postgres
```

## Fluxo de trabalho (GitHub Flow)

Siga o [GitHub Flow](https://docs.github.com/pt/get-started/using-github/github-flow): a `main` está sempre pronta para deploy, e toda mudança entra por um pull request.

1. Antes de criar a branch, atualize a `main` local: `git checkout main && git pull`.
2. Crie uma branch a partir dessa `main` atualizada, com um nome que descreva a mudança (por exemplo, `feat/api-v1-users` ou `docs/github-flow`). Nunca faça commit direto na `main`.
3. Faça os commits na branch e envie para o GitHub com `git push -u origin <branch>`.
4. Abra um pull request para a `main` e espere o CI passar.
5. Depois do merge, apague a branch remota e a local, e atualize a `main`:

   ```bash
   git checkout main && git pull
   git push origin --delete <branch>
   git branch -d <branch>
   ```

   Se o merge foi feito com `gh pr merge --delete-branch`, as duas branches já foram apagadas, e basta atualizar a `main`.
