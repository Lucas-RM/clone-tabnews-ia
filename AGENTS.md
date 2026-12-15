# AGENTS.md

Orientações para agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- **Next.js** com App Router
- **React** / react-dom

Versões exatas e dependências instaladas estão em `package.json`.

## Estrutura

O código da aplicação fica em `app/`, seguindo as convenções do App Router do Next.js.

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # servidor de produção (requer build)
npm test        # faz o build, sobe o servidor e roda os testes com Vitest
npm run lint    # verifica o código com ESLint
npm run format  # formata os arquivos com Prettier
npm run format:check  # verifica a formatação sem alterar arquivos
```
