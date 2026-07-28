// Camada 2 (D-1): validação de entrada ANTES do legado (modernização; o legado não valida).
function isMonetary(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 && Math.round(v * 100) === Number((v * 100).toFixed(0));
}
function isInt(v, min, max) {
  return typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
}

// Retorna null se válido, ou string com o motivo.
function validatePayrollInput(b) {
  if (typeof b !== 'object' || b === null) return 'corpo inválido';
  if (!isInt(b.employeeId, 0, 99999)) return 'employeeId 0..99999';
  if (!isInt(b.daysWorked, 1, 31)) return 'daysWorked 1..31';
  if (typeof b.overtimeHours !== 'number' || b.overtimeHours < 0) return 'overtimeHours >= 0';
  if (!isMonetary(b.bonus)) return 'bonus MonetaryValue';
  if (!isMonetary(b.deductions)) return 'deductions MonetaryValue';
  if (!isInt(b.month, 1, 12)) return 'month 1..12';
  if (!isInt(b.year, 1900, 9999)) return 'year 1900..9999';
  return null;
}

module.exports = { validatePayrollInput };
