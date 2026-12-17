migrate(
  (app) => {
    const orders = app.findCollectionByNameOrId('orders')
    orders.listRule = '@request.auth.id != null'
    orders.viewRule = '@request.auth.id != null'
    orders.updateRule = '@request.auth.id != null'
    orders.deleteRule = '@request.auth.id != null'
    app.save(orders)
  },
  (app) => {
    // Rollback intencionalmente não reabre acesso público: regras de coleção
    // permanecem restritas a usuários autenticados.
  },
)
