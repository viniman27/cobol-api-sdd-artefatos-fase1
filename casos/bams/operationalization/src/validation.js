// Guarda de formato conforme o contrato (openapi.yaml): AuthCode ^[0-9A-F]{6}$
// (R-1 comprimento/formato, R-2 alfabeto hex maiúsculo). Unicidade e distribuição
// NÃO são propriedades do contrato (D-1) e portanto NÃO são checadas aqui.
const AUTH_CODE_RE = /^[0-9A-F]{6}$/;

function isValidAuthCode(code) {
  return typeof code === 'string' && AUTH_CODE_RE.test(code);
}

module.exports = { isValidAuthCode, AUTH_CODE_RE };
