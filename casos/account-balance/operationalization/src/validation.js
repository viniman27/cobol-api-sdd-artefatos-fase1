// Camada 2 do adaptador (D-4): validação de esquema ANTES de invocar o legado.
// MonetaryValue: número, >= 0, no máximo 2 casas decimais, máximo 999999.99 (estágio 5/6).

const MAX = 999999.99;

function validateMonetaryValue(v) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return false;
  if (v < 0) return false;
  if (v > MAX) return false;
  // no máximo 2 casas decimais
  if (Math.round(v * 100) !== Number((v * 100).toFixed(0))) return false;
  const decimals = (v.toString().split('.')[1] || '').length;
  if (decimals > 2) return false;
  return true;
}

module.exports = { validateMonetaryValue, MAX };
