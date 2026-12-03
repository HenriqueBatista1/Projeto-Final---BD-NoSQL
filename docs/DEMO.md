# Guia de demonstração local (WSL2)

Este roteiro prepara a Polyglot Store para uma apresentação local no WSL2. A
aplicação roda na máquina local e usa PostgreSQL, MongoDB e Redis de
desenvolvimento/teste. Não use bancos de produção.

## Pré-requisitos

- WSL2 com Node.js 20 e npm;
- PostgreSQL acessível pelo `psql`;
- instâncias de desenvolvimento/teste do Supabase PostgreSQL, MongoDB Atlas e
  Upstash Redis;
- acesso à FakeStoreAPI durante a carga inicial.

Consulte [ENVIRONMENT.md](./ENVIRONMENT.md) para detalhes das URLs e requisitos
de conexão. O checkout precisa de uma conexão PostgreSQL direta ou pooler em
Session Mode.

## Preparar o ambiente

No terminal WSL2, na raiz do repositório, instale as dependências e crie o
arquivo local de variáveis:

```sh
npm ci
cp .env.example .env.local
```

Edite `.env.local` e substitua os placeholders por URLs dos três serviços de
desenvolvimento/teste. Não cole credenciais em arquivos versionados, comandos
compartilhados ou capturas de tela. O arquivo `.env.local` é ignorado pelo Git;
confirme com:

```sh
git check-ignore .env.local
```

Exporte as variáveis no terminal atual, aplique o schema e carregue o catálogo e
os usuários:

```sh
set -a
source .env.local
set +a
psql "$POSTGRES_URL" -v ON_ERROR_STOP=1 -f init.sql
npm run seed
```

O seed consulta a FakeStoreAPI, insere produtos no MongoDB e cria usuários e
estoque ausentes no PostgreSQL. Ele pode ser executado novamente sem sobrescrever
as quantidades de estoque existentes. Veja [ENVIRONMENT.md](./ENVIRONMENT.md)
para detalhes de configuração e de acesso de demonstração.

## Iniciar e percorrer a loja

Mantenha o mesmo terminal com as variáveis exportadas:

```sh
npm run dev
```

Abra <http://localhost:3000> e entre com o email de um usuário importado pelo
seed e a senha acadêmica `123456`. Essa senha é exclusiva da demonstração e não
deve ser reutilizada em produção.

Roteiro sugerido:

1. Explore o catálogo, pesquise ou filtre por categoria e observe o indicador de
   estoque.
2. Adicione um produto ao carrinho e confira o drawer.
3. Finalize a compra e observe a confirmação com o número do pedido.
4. Abra **Meus Pedidos** para conferir o histórico e os itens gravados.

## Demonstrar duas compras concorrentes

Para representar dois clientes independentes, abra a loja em duas sessões de
navegador isoladas (por exemplo, uma janela normal e outra privativa) e entre com
dois usuários diferentes importados pelo seed. Duas abas no mesmo perfil
compartilham cookies e carrinho; use sessões isoladas para manter os carrinhos
separados. Em ambas, adicione o mesmo produto e envie o checkout quase ao mesmo
tempo. As duas compras usam o estoque compartilhado no PostgreSQL; o resultado
depende do saldo e da ordem em que as transações obtêm o lock.

Para uma prova determinística de disputa por estoque, rode o teste E2 em vez de
alterar manualmente o estoque seed. Com os serviços de desenvolvimento/teste
configurados e as variáveis exportadas no terminal:

```sh
RUN_LIVE_TESTS=1 npx tsx --test tests/persistence/checkout-concurrency.test.ts
```

O E2 cria dados temporários isolados: dez usuários e carrinhos, um produto com
estoque três, e executa os checkouts simultaneamente. O resultado esperado é
três pedidos aprovados, sete recusas por estoque insuficiente, saldo final zero
e nenhuma ocorrência de deadlock ou oversell. O teste remove seus dados
sintéticos ao terminar. Consulte [TESTING.md](./TESTING.md) para as salvaguardas
e o cenário completo. Não execute testes live em bancos de produção.

## Alternativa serverless

Se a apresentação precisar de uma URL pública e o tráfego esperado for baixo,
consulte [DEPLOY.md](./DEPLOY.md) para a alternativa Vercel com os serviços
gerenciados. O guia descreve a configuração e a validação, mas este roteiro não
faz o deploy nem afirma que há uma URL publicada; o F1 continua independente e
pendente no TODO.
