// Camada 3 do adaptador (D-4): tradução contrato <-> legado.
// NÃO recomputa R-1 (a guarda executa no legado, camada 5): apenas dá forma ao resultado.

function toBalanceResponse(balance) {
  return { balance };
}

function toDebitOutcome(portOutcome) {
  if (portOutcome.status === 'accepted') {
    return { status: 'accepted', newBalance: portOutcome.newBalance };
  }
  // rejeição de negócio (R-1 no legado) -> resultado de negócio, não erro (D-3)
  return { status: 'rejected', reason: 'insufficient_funds' };
}

module.exports = { toBalanceResponse, toDebitOutcome };
