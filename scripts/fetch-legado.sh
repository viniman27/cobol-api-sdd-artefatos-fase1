#!/usr/bin/env bash
#
# fetch-legado.sh --- obtém os três sistemas COBOL legados nos commits exatos
# usados na Fase 1 e verifica a integridade byte a byte.
#
# Os fontes legados NÃO são redistribuídos neste repositório: dois dos três
# repositórios de origem impõem restrições de licença (ver NOTICE-legado.md).
# Este script os obtém diretamente da origem, no commit fixado, e confere cada
# arquivo contra scripts/MANIFEST-legado.sha256.
#
# Uso:   ./scripts/fetch-legado.sh
# Requer: git, shasum (ou sha256sum)
#
set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MANIFESTO="$RAIZ/scripts/MANIFEST-legado.sha256"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# caso|repositório|commit  (commits idênticos aos da Tabela 3.3 da dissertação)
CASOS=(
  "account-balance|https://github.com/tjsingh85/cobol-accounting-system|26841fe"
  "payroll|https://github.com/JAGADISHSUNILPEDNEKAR/Payroll_Management_System|433ea00"
  "bams|https://github.com/mikebharris/BAMS|a86d9ca"
)

echo "==> Obtendo os legados COBOL nos commits fixados"
for entrada in "${CASOS[@]}"; do
  IFS='|' read -r caso url commit <<< "$entrada"
  destino="$RAIZ/casos/$caso/legacy-cobol"

  echo "    $caso  <-  $url @ $commit"
  git clone --quiet "$url" "$TMP/$caso"
  git -C "$TMP/$caso" checkout --quiet "$commit"

  mkdir -p "$destino"
  # copia apenas os arquivos listados no manifesto para este caso
  while IFS= read -r linha; do
    caminho="${linha#*  }"
    [[ "$caminho" == casos/$caso/legacy-cobol/* ]] || continue
    arquivo="$(basename "$caminho")"
    cp "$TMP/$caso/$arquivo" "$destino/$arquivo"
  done < "$MANIFESTO"
done

echo "==> Verificando integridade contra o manifesto"
cd "$RAIZ"
if command -v sha256sum >/dev/null 2>&1; then
  sha256sum -c "$MANIFESTO"
else
  shasum -a 256 -c "$MANIFESTO"
fi

echo
echo "OK: 28 arquivos conferem byte a byte com os commits fixados."
echo "Os legados estão em casos/<caso>/legacy-cobol/ e não devem ser modificados"
echo "(política read-only da Fase 1: defeitos são reportados, não corrigidos)."
