# Polyglot Store

Loja demonstrativa construída para explorar persistência poliglota: catálogo em
MongoDB, carrinho e sessões em Redis, e usuários, estoque e pedidos em
PostgreSQL. A aplicação usa Next.js App Router e mantém o acesso aos bancos no
servidor.

## Stack

- Next.js 16, React 19 e TypeScript;
- PostgreSQL para usuários, estoque, pedidos e auditoria;
- MongoDB para o catálogo de produtos;
- Redis para carrinhos e sessões;
- testes com `node:test` e Playwright.

## Começar

Instale as dependências e rode as verificações locais:

```sh
npm ci
npm run typecheck
npm test
```

Configure `.env.local`, aplique `init.sql` e carregue os dados antes de iniciar a
aplicação. O [guia local WSL2](./docs/DEMO.md) traz o passo a passo completo. O
seed requer acesso à FakeStoreAPI e as variáveis de ambiente configuradas:

```sh
npm run seed
npm run dev
```

## Documentação

- [Arquitetura](./docs/ARCHITECTURE.md)
- [Backlog e status do projeto](./docs/TODO.md)
- [Configuração do ambiente](./docs/ENVIRONMENT.md)
- [Demonstração local](./docs/DEMO.md)
- [Testes, incluindo E2 concorrente](./docs/TESTING.md)
- [Deploy opcional na Vercel](./docs/DEPLOY.md)

## Status

Os épicos de fundação, aplicação e testes (A–E) estão concluídos conforme
[`docs/TODO.md`](./docs/TODO.md). F2 (guia de demonstração) e F3 (este README)
estão concluídos. F1, o deploy público na Vercel, permanece pendente; a
alternativa serverless é apenas documentada e não implica que exista um deploy
publicado.
