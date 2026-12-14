# Padrão ClickFood v1

Use esta base para **novos restaurantes**, não o repositório inteiro de um cliente.
A base começa sem catálogo, horários e credenciais de produção. Não copie produtos,
pedidos, cadastros, valores, fotos, segredos ou bancos de outra loja.

| Referência | Entra no padrão | Continua por loja |
|---|---|---|
| Saborella | Painel, aviso do pedido, acompanhamento, mesas e relatório com acesso protegido | Cancelamento por prazo fica desligado até definir regra no servidor e validação de pedidos pagos |
| Santo Forno | Catálogo administrável mesmo com vendas fechadas, garçom autenticado, troco e impressão | Acesso do garçom só é usado onde houver mesa; validar credenciais e impressora |
| Batata Club | Vitrine e filtros; painel mantém atendimento local e impressão | Vídeo, identidade, promoções e catálogo são opcionais e específicos |

## Implantação

1. Abra uma cópia isolada. Defina identidade, categorias, catálogo, contatos e URL da API; não leve HTML ou banco de outro cliente.
2. Crie um Worker e um D1 exclusivos. Aplique o esquema ou as migrações conforme o guia do D1 e o histórico do banco. Configure origem HTTPS e acessos no servidor.
3. Configure no Worker a variável `STORE_CONFIG`, usando **um JSON por loja** a partir de `config/store.example.json`. Se for só delivery, use `serviceModes: ["delivery"]`. Configure horários reais e o valor do frete em centavos, inclusive zero quando for grátis. Até configurar isso, pedidos ficam fechados. Horário e frete vêm do servidor, não do carrinho. O fuso é America/Sao_Paulo. Use `24:00` para fechar à meia-noite e repita a entrada para vários turnos. `TEST_MODE` só na cópia de teste.
4. Ative apenas os canais da loja. Pix manual, cartão no recebimento e dinheiro não são checkout online; pagamento automático futuro é uma integração separada.
5. Confira fechamento da loja e edição de produto com loja fechada. Depois teste: carrinho novo e salvo; preço e frete alterados; duplo clique no envio; aviso sem recarregar; aviso abrindo o pedido correspondente; fechamento de mesa quando habilitado; comanda física no aceite/preparo e etiqueta física ao despachar. Nenhum pedido real sem combinar o teste.
6. Só publique depois de validar as permissões da equipe, a separação dos bancos e os testes físicos. Avise explicitamente o que foi testado em produção e o que só foi simulado.


## Acompanhamento ilustrado do pedido

Use `js/tracking-journey.js`, `css/tracking-journey.css` e `assets/clickfood-entregador.svg` na janela de acompanhamento. Chame `ClickFoodJourney.render(order)` com `status` e `mode` normalizados pelo cardápio. Delivery mostra Recebido → Em preparo → Saiu para entrega → Entregue e desloca o motoboy entre etapas; retirada mostra Pronto para retirada, sem motoboy. Cancelamento tem caminho próprio.

O avanço usa exclusivamente o estado entregue pela API de cada loja. Não inclui GPS, localização, rota, prazo estimado ou botão de simulação. Para adaptar sites já publicados, mantenha seus acessos, tokens, endpoints e regras; reaproveite só a apresentação e teste um pedido fictício antes de publicar.
