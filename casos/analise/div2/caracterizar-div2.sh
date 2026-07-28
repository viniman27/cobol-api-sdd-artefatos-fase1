#!/usr/bin/env bash
# Caracterização do DIV-2 (account-balance): perda de centavos no ACCEPT.
#
# Isola o comportamento do ACCEPT fora do programa legado, para decidir se a
# anomalia decorre da lógica COBOL, do runtime, ou da declaração do campo.
set -uo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT

cat > "$TMP/t.cob" <<'EOF'
       IDENTIFICATION DIVISION.
       PROGRAM-ID. T.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  A6   PIC 9(6)V99.
       01  A7   PIC 9(7)V99.
       PROCEDURE DIVISION.
           ACCEPT A6
           ACCEPT A7
           DISPLAY "9(6)V99=" A6 " 9(7)V99=" A7
           STOP RUN.
EOF
cobc -x "$TMP/t.cob" -o "$TMP/t" || exit 1

printf '%-13s %-6s %s\n' ENTRADA CHARS RESULTADO
for v in 1.00 1000.50 94651.07 494651.07 494651.50 999999.99 123456.78; do
  printf '  %-11s %-6s %s\n' "$v" "${#v}" "$(printf '%s\n%s\n' "$v" "$v" | "$TMP/t")"
done

cat <<'TXT'

Regra observada (GnuCOBOL 3.2.0)
  O ACCEPT lê no máximo N caracteres, onde N = número de posições de dígito do
  campo. Em PIC 9(6)V99, N=8. O ponto decimal ocupa uma dessas posições, de modo
  que valores com 6 dígitos inteiros ("999999.99", 9 caracteres) perdem o último
  dígito. O mesmo valor em PIC 9(7)V99 (N=9) é lido corretamente.

Atribuição
  A anomalia decorre de um conflito interno ao legado: o campo declara um domínio
  cujo limite superior (999999,99) exige 9 caracteres para ser expresso, enquanto
  o único canal de entrada do programa (ACCEPT de console sobre o mesmo campo) lê
  8. Cerca de quatro quintos do domínio declarado são inalcançáveis pelo próprio programa, e
  não há validação que sinalize a perda.
  A FORMA da perda é definida pela implementação; o CONFLITO é do legado.
TXT
