# Pesquisa e Decisões de Design — pipeline-scope-bams

## Sumário

- **Estágio**: 1 — Escopo (run BAMS)
- **Escopo de descoberta**: *light* / document-first sobre o fonte congelado.
- **Achados-chave**:
  - o `bams.cbl` principal usa `SCREEN SECTION` (UI curses) → difícil de dirigir por stdin
  - `createAuthCode` é subprograma autocontido (`CALL USING`) — capacidade ideal, evita curses
  - o repo já traz um teste (`createAuthCodeTest`) com propriedades (hex válido; cobertura do range)

## Registro de Pesquisa

### Tópico 1: Inventário

- **Programas**: `bams.cbl` (principal, curses), `ImportAttendees`, `ExportAttendees`, `BarnCampReport`, `createAuthCode`, `createAuthCodeTest`.
- **Copybooks**: dados `DD-Attendee`/`DD-CommandKeys`/`DD-HlEvent`/`DD-ScreenHeader`; telas `SC-HomeScreen`/`SC-ListScreen`/`SC-ViewScreen`/`SC-EditScreen`/`SC-SearchScreen`.
- **Implicações**: uso de copybooks (estrutura mais rica que os casos anteriores); curses no principal.

### Tópico 2: Capacidades candidatas

- gestão de participantes via telas (bams.cbl, curses); import/export; relatório; **geração de auth code** (createAuthCode).
- **Implicações**: a UI curses (C1) torna as capacidades de tela difíceis de operacionalizar por stdin; `createAuthCode` é subprograma dirigível por um harness que o `CALL`.

### Tópico 3: createAuthCode como candidato

- `PROCEDURE DIVISION USING NewAuthCode`; gera 6 chars de `HexDigits "0123456789ABCDEF"` via `function random`, seed do relógio (`ACCEPT ... FROM TIME`).
- quirk observável (documentado no teste): chamadas no mesmo centésimo de segundo produzem o **mesmo** código (colisão de seed).
- **Implicações**: capacidade autocontida, com propriedades testáveis e um quirk — ideal para property-based/fuzzing.

## Decisões de Design

### Decisão: Panorama de capacidades no escopo; curses (C1) como restrição de operacionalização
### Decisão: Sinalizar createAuthCode (subprograma) como candidato que evita a UI curses

## Riscos e Mitigações

- Selecionar capacidade de tela (curses) → difícil operacionalizar — Mitigação: sinalizar C1 e o candidato subprograma.
- Antecipar semântica — Mitigação: achados como candidatos.

## Achado de Reprodutibilidade

Contagem congelada: 6 `.cbl` + 9 `.cpy` = ~1105 linhas. Compila em GnuCOBOL 3.x (`cobc -x -free -std=default`), sem camada de referência.

## Referências

- `steering/pipeline.md`, `research-questions.md`; `settings/rules/legacy-code-policy.md`
