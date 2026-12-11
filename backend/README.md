## Acompanhamento público de pedidos

Antes de publicar a versão do Worker que inclui o endpoint de acompanhamento, aplique `migrations/0003_customer_tracking.sql` no banco D1. A migração adiciona o telefone informado pelo cliente e o hash do token privado de acompanhamento. O token original é armazenado apenas no navegador do cliente.

Depois da migração, publique o `worker.mjs` atualizado e os módulos ao lado dele (`catalog.mjs`, `monthly-report.mjs` e `table-close.mjs`). O cardápio consulta `GET /api/orders/{id}/tracking?token=...` para atualizar o status enquanto a janela de acompanhamento estiver aberta.

## Catálogo administrativo reutilizável

A migração `migrations/0004_catalog_products.sql` cria o armazenamento do catálogo dinâmico. Aplique-a no banco D1 do estabelecimento antes de habilitar a versão correspondente do Worker; `schema.sql` também inclui a tabela para novas instalações. O painel protegido usa `GET /api/admin/catalog`, `POST /api/admin/catalog` e `PUT /api/admin/catalog/{id}` para listar, cadastrar e editar preço ou disponibilidade. O cardápio e o app do garçom consomem `GET /api/catalog`. As categorias disponíveis são definidas por instalação em `config/clickfood-config.js`. O horário de funcionamento continua bloqueando pedidos dos clientes e garçons; a gestão do painel permanece acessível quando o estabelecimento está fechado.
