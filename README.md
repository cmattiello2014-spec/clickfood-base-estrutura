# ClickFood — Estrutura-base

Estrutura reutilizável para cardápio digital, painel administrativo, aplicativo do garçom e backend. O repositório não contém catálogo, preços, dados de clientes, credenciais ou identidade visual de um restaurante.

**Para novos projetos:** siga o [Padrão ClickFood v1](docs/PADRAO-CLICKFOOD.md). Horários, modalidades e frete são configurados no Worker com `STORE_CONFIG`.

## Componentes

- `index.html`: catálogo configurável, carrinho, checkout e acompanhamento do pedido.
- `admin.html`: painel de pedidos, gestão de mesas, garçons e relatórios.
- `garcom.html`: pedidos do salão, seleção de mesas e consulta de mesas abertas.
- `config/clickfood-config.js`: identidade e parâmetros específicos de cada estabelecimento.
- `data/order-standard.json`: contrato dos pedidos e regras padronizadas.
- `backend/`: Worker, esquemas SQL e migrações para pedidos, garçons, mesas e rastreamento.
- `css/` e `assets/`: estilos neutros e recursos da plataforma, separados da marca do restaurante.

## Padrões incluídos

- Atendimento: Delivery, Local (mesa) e Retirada.
- Pagamento: PIX, Cartão no recebimento e Dinheiro com troco opcional.
- Nome e WhatsApp obrigatórios; campos de endereço e mesa dependem da modalidade.
- Referência obrigatória quando o endereço não tem número.
- Acompanhamento do pedido por token privado, com atualizações de status.
- Comanda de cozinha impressa em duas vias quando o pedido entra em preparo.
- Etiqueta de entrega impressa quando um pedido Delivery sai para entrega.
- Configurações, banco de dados e credenciais isolados por estabelecimento.

## Instalação por estabelecimento

1. Copie este repositório para um novo projeto privado.
2. Preencha `config/clickfood-config.js` com identidade, endereço, chave PIX e URL da API; configure taxas, horários e modalidades em `STORE_CONFIG` no Worker.
3. Cadastre o catálogo em `js/catalog-data.js` e imagens em `assets/`.
4. Configure o Worker e um banco D1 exclusivo; aplique as migrações na ordem numérica.
5. Defina a identidade visual nos arquivos CSS da cópia do estabelecimento.
6. Configure domínio e HTTPS; mantenha segredos em variáveis do ambiente, nunca no Git.
7. Revise impressão, checkout, acompanhamento e acessos administrativos antes de publicar.

A estrutura inicia sem produtos e bloqueia pedidos enquanto a API, os horários e as modalidades não forem configurados. As páginas administrativas e do garçom não devem ser expostas sem a API e autenticação do servidor configuradas.

Veja também `backend/README.md` e `data/order-standard.json`.
