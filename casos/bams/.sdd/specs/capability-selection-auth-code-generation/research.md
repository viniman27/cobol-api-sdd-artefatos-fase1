# Pesquisa e Decisões de Design — capability-selection-auth-code-generation

## Sumário

- **Estágio**: 2 — Seleção (run BAMS)
- **Escopo de descoberta**: *light* / document-first.
- **Achados-chave**:
  - `createAuthCode` é subprograma autocontido, dirigível por harness (evita curses)
  - a capacidade é property-based (formato hex; cobertura de range)
  - dois candidatos a ambiguidade/achado: colisão de seed (A-1) e viés de range (A-2)

## Registro de Pesquisa

### Tópico 1: Fronteira da capacidade

- `createAuthCode` (`createAuthCode.cbl`): `PROCEDURE DIVISION USING NewAuthCode pic x(6)`; sem estado persistente; saída = 6 chars hex. Unitária.

### Tópico 2: Fontes de evidência

- `createAuthCode.cbl` (algoritmo) e `createAuthCodeTest.cbl` (propriedades esperadas: hex válido; presença do dígito "0").

### Tópico 3: Ambiguidades/achados

- **A-1 (colisão de seed)**: seed vem de `ACCEPT ... FROM TIME` (centésimos); chamadas no mesmo centésimo → mesmo código. Documentado no teste do repo.
- **A-2 (viés de range)**: `compute DecimalDigit = function random(Seed)` (com `Seed` não inicializado) + `function random * 16`; possível viés na distribuição dos 16 dígitos. O teste checa a presença do "0".

## Decisões de Design

### Selecionar auth-code-generation (subprograma autocontido, property-based, evita curses)
### Registrar A-1 (colisão de seed) e A-2 (viés de range) como candidatos a achado do estágio 8

## Riscos e Mitigações

- Selecionar capacidade de tela (curses) — Mitigação: subprograma dirigível.
- Resolver ambiguidade cedo — Mitigação: `A-n` preliminares.

## Referências

- `design-discovery-light.md`, `ambiguity-management.md`, `validation-principles.md`
