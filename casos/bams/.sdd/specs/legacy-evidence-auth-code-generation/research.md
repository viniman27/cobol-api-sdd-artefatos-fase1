# Pesquisa e Decisões de Design — legacy-evidence-auth-code-generation

## Sumário

- **Estágio**: 3 — Evidência (run BAMS)
- **Escopo de descoberta**: **full** sobre `createAuthCode.cbl` (27 l.) e `createAuthCodeTest.cbl`.
- **Achados-chave** (com âncoras):
  - algoritmo em `createAuthCode.cbl:17-25`; conjunto hex em `:12`
  - a primeira `FUNCTION RANDOM(Seed)` usa `Seed` de `CurrentTime` (`:6-8,18-19`) — não-determinismo
  - o teste (`createAuthCodeTest.cbl`) documenta duas propriedades e a colisão de seed

## Registro de Pesquisa

### Tópico 1: Contrato e dados (createAuthCode.cbl)

- `LINKAGE 01 NewAuthCode pic x(6)` (`:14-15`); `PROCEDURE DIVISION USING NewAuthCode` (`:17`); `GOBACK` (`:25`).
- locais: `CurrentTime`/`Seed` (`:6-8`), `DecimalDigit 99` (`:10`), `CurrentDigit 9` (`:11`), `HexDigits x(16) "0123456789ABCDEF"` (`:12`).

### Tópico 2: Algoritmo

- `ACCEPT CurrentTime FROM TIME` (`:18`) — seed do relógio.
- `COMPUTE DecimalDigit = FUNCTION RANDOM(Seed)` (`:19`) — semeia o gerador.
- laço `PERFORM ... VARYING CurrentDigit FROM 1 BY 1 UNTIL = 6` (`:20-24`): `COMPUTE DecimalDigit = (FUNCTION RANDOM * 16)` (`:22`); `MOVE HexDigits(DecimalDigit + 1:1) TO NewAuthCode(CurrentDigit:1)` (`:23`).

### Tópico 3: Propriedades esperadas (createAuthCodeTest.cbl)

- **P1 — hex válido**: `AuthCode is HexNumber` (classe `"0"–"9","A"–"F"`).
- **P2 — cobertura do range**: o dígito `"0"` deve aparecer em ~20 códigos (senão "range bias in formula").
- comentário do teste documenta a **colisão de seed** (espera o tick do relógio mudar para seed único).

## Decisões de Design

### Documentar o algoritmo como evidência e as propriedades P1/P2 do teste como esperadas
### Numeração `E-n`; A-1 (colisão de seed) e A-2 (viés de range) ancoradas

## Riscos e Mitigações

- Afirmar viés/colisão como fato — Mitigação: comportamento observável + rótulo; confirmar no estágio 8.

## Referências

- `design-discovery-full.md`, `traceability.md`, `ambiguity-management.md`
