migrate(
  (app) => {
    const payments = app.findCollectionByNameOrId('payments')
    payments.listRule = '@request.auth.id != null'
    payments.viewRule = '@request.auth.id != null'
    payments.createRule = '@request.auth.id != null'
    payments.updateRule = '@request.auth.id != null'
    payments.deleteRule = '@request.auth.id != null'
    app.save(payments)
  },
  (app) => {
    // Rollback intencionalmente não reabre acesso público: regras de coleção
    // permanecem restritas a usuários autenticados.
  },
)
