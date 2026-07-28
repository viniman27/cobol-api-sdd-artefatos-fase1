#!/usr/bin/env bash
# Experimento de transferibilidade da suíte (RQ3/RQ4).
#
# Executa a MESMA suíte de validação contra dois backends distintos atrás do
# mesmo contrato:
#   (a) o adaptador que dirige o COBOL legado não modificado;
#   (b) uma reimplementação de referência em Node, sem COBOL, com UMA divergência
#       deliberada por caso.
#
# Uso:  ./executar.sh
set -uo pipefail

AQUI="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CASOS="$(cd "$AQUI/../.." && pwd)"
PORTA_PAY=3211
PORTA_ACC=3311

limpar() {
  [[ -n "${PID_PAY:-}" ]] && kill "$PID_PAY" 2>/dev/null
  [[ -n "${PID_ACC:-}" ]] && kill "$PID_ACC" 2>/dev/null
  return 0
}
trap limpar EXIT

secao() { printf '\n\033[1m=== %s ===\033[0m\n' "$1"; }
resumo() { grep -E '^(✔|✖|ℹ (tests|pass|fail)) ' || true; }

# ---------------------------------------------------------------- payroll ----
secao "PAYROLL — referência: suíte vs COBOL legado não modificado"
( cd "$CASOS/payroll/operationalization" && npm run --silent build >/dev/null 2>&1
  node --test test/transferable.test.js 2>&1 | resumo )

secao "PAYROLL — suíte vs reimplementação (net COM sinal; corrige DIV-1)"
PORT=$PORTA_PAY node "$AQUI/reimplementacao-payroll/server.js" >/dev/null 2>&1 &
PID_PAY=$!
sleep 1.5
( cd "$CASOS/payroll/operationalization" &&
  TARGET_BASE_URL="http://localhost:$PORTA_PAY" node --test test/transferable.test.js 2>&1 | resumo )

# -------------------------------------------------------- account-balance ----
secao "ACCOUNT-BALANCE — referência: suíte vs COBOL legado não modificado"
( cd "$CASOS/account-balance/operationalization" && npm run --silent build >/dev/null 2>&1
  node --test test/transferable.test.js 2>&1 | resumo )

PORT=$PORTA_ACC node "$AQUI/reimplementacao-account-balance/server.js" >/dev/null 2>&1 &
PID_ACC=$!
sleep 1.5

secao "ACCOUNT-BALANCE — suíte ORIGINAL vs reimplementação (sem gancho de reset)"
( cd "$CASOS/account-balance/operationalization" &&
  TARGET_BASE_URL="http://localhost:$PORTA_ACC" node --test test/transferable.test.js 2>&1 | resumo )

secao "ACCOUNT-BALANCE — suíte ADAPTADA vs reimplementação (com gancho de reset)"
( cd "$AQUI" &&
  TARGET_BASE_URL="http://localhost:$PORTA_ACC" node --test suite-adaptada/account-balance.reset-hook.test.js 2>&1 | resumo )

printf '\nInterpretação dos resultados: ver RELATORIO-TRANSFERIBILIDADE.md\n'
