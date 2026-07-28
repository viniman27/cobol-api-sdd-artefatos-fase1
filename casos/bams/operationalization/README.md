# Operacionalização — auth-code-generation (BAMS)

Harness Node→COBOL sobre o subprograma **`createAuthCode` legado NÃO modificado** do BAMS,
expondo o contrato `openapi.yaml` (`POST /auth-codes` → 201 `{ authCode }`) e validando por
**propriedade** (o contrato promete o formato, não valores nem unicidade — D-1).

## Estrutura

| Caminho | Papel |
| --- | --- |
| `harness/authGenHarness.cbl` | Andaime COBOL que faz `CALL "createAuthCode"` e emite os códigos (análogo ao `createAuthCodeTest.cbl` do repo). Modos `BURST`/`SPREAD` via env. |
| `scripts/build-cobol.js` | Compila `createAuthCode.cbl` legado (NÃO modificado) + harness — `cobc -x -free -std=default`. |
| `src/cobolBinding.js` | Binding: executa o binário COBOL, lê os códigos gerados (oráculo = COBOL real). |
| `src/validation.js` | Guarda de formato `^[0-9A-F]{6}$` (contrato). |
| `src/server.js` / `src/app.js` | Superfície HTTP conforme `openapi.yaml`. |
| `test/transferable.test.js` | Suíte property-based fraseada contra o contrato; aceita `TARGET_BASE_URL`. |
| `test/property-fuzz.js` | Fuzz: massa *spread* (formato/cobertura) + rajada *burst* (colisão A-1). Substituto do RESTler. |

## Uso

```sh
npm run build        # compila COBOL legado + harness (requer GnuCOBOL 3.2)
npm test             # suíte transferível (sobe o adaptador local sobre o COBOL real)
npm run fuzz         # fuzz property-based contra o COBOL real

# transferível contra uma reimplementação futura atrás do mesmo contrato:
TARGET_BASE_URL=http://host:port npm test
```

## Resultados observados (nível-teste)

- **V-1 formato**: 120/120 (fuzz) + 40/40 (suíte) casam `^[0-9A-F]{6}$`.
- **V-2 cobertura**: 16/16 dígitos hex observados (A-2 não se manifestou; uniformidade não garantida — D-1).
- **V-3 unicidade**: **colisão confirmada** (DIV-1/A-1) — 28/30 colisões em rajada, sequência de 16 idênticos. Não é violação de contrato (D-1).
- Violações de contrato: **0**.

Ver `FINDINGS.md` e `../.sdd/specs/semantic-validation-auth-code-generation/validation-report.md`.

## Notas de integridade

- O legado (`createAuthCode.cbl`) **não é alterado**; o harness apenas o **chama**, como o teste que já acompanha o repositório.
- Achados de legado seguem a política read-only: **reportar, não corrigir**.
- RESTler não executado (sem .NET); `openapi.yaml` permanece pronto como insumo reproduzível.
