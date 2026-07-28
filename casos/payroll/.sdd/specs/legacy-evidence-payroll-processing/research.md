# Pesquisa e Decisões de Design — legacy-evidence-payroll-processing

## Sumário

- **Estágio**: 3 — Evidência Legada (run Payroll)
- **Escopo de descoberta**: **full** sobre `payroll.cbl`.
- **Achados-chave** (com âncoras):
  - fórmulas do cálculo em `payroll.cbl:472-482`; taxas fixas em `:68-69`
  - net (`WS-CALC-NET`) é `PIC 9(7)V99` **sem sinal** (`:67`) — reforça A-1: net negativo não é representável
  - nenhuma validação de entrada nos `ACCEPT` (`:425-440`) — reforça A-2

## Registro de Pesquisa

### Tópico 1: Fluxo da capacidade (`PAYROLL-PROCESSING`, `:411-452`)

- `ACCEPT WS-INPUT-ID` (`:416`) → `CHECK-EMPLOYEE-EXISTS` (`:418`); se `WS-FOUND='N'`, exibe "Employee not found!" e sai (`:419-422`).
- coleta: dias (`:425`), horas extras (`:428`), bônus (`:431`), deduções (`:434`), mês (`:437`), ano (`:440`).
- `CALCULATE-PAYROLL` (`:442`) → `SAVE-PAYROLL-RECORD` (`:443`) → exibe gross/tax/net (`:445-452`).

### Tópico 2: Pré-condição e estado (`CHECK-EMPLOYEE-EXISTS`, `:454-470`)

- lê `employee.dat`; se `EMP-ID = WS-INPUT-ID`, `MOVE EMP-BASE-SALARY TO WS-TEMP-SALARY` (`:462-465`). O salário-base do funcionário é a base do cálculo.

### Tópico 3: Fórmulas e taxas (`CALCULATE-PAYROLL`, `:472-482`)

- overtime = `WS-INPUT-OT-HOURS * WS-OVERTIME-RATE` (`:473-474`), taxa 100,00/hora (`:68`)
- gross = base + overtime + bônus (`:476-477`)
- tax = gross × `WS-TAX-RATE` (`:479`), taxa 0,10 = 10% (`:69`, `PIC V999 VALUE 0.10`)
- net = gross − tax − deduções (`:481-482`)

### Tópico 4: Persistência (`SAVE-PAYROLL-RECORD`, `:484-500`)

- `OPEN EXTEND PAYROLL-FILE`; move campos para `PAYROLL-RECORD`; `WRITE`; `CLOSE`. Persiste entre execuções (C2).

### Tópico 5: Candidatos a achado (evidência, sem intenção)

- **A-1 (net negativo)**: `WS-CALC-NET = gross − tax − deductions` (`:481-482`) sem guarda; e `WS-CALC-NET PIC 9(7)V99` **sem sinal** (`:67`) — um net negativo não é representável, forte candidato a anomalia.
- **A-2 (validação ausente)**: `ACCEPT` de dias/horas/valores (`:425-440`) sem `IF` de faixa; "max 31" só no prompt (`:424`).

## Decisões de Design

### Decisão: Documentar as fórmulas como evidência e o sinal do campo como reforço de A-1

- **Escolha**: registrar `E-n` das fórmulas/taxas e a evidência de que `WS-CALC-NET` é sem sinal.
- **Justificativa**: sustenta a análise semântica (estágio 4) e o achado de fuzzing (estágio 8), sem afirmar intenção agora.

### Decisão: Numeração `E-n` por âncora (traceability)

## Riscos e Mitigações

- Interpretar no estágio de evidência — Mitigação: classificação estrita.
- Elevar A-1/A-2 a fato — Mitigação: comportamento observável + rótulo; resolução no estágio 4.

## Referências

- `settings/rules/design-discovery-full.md`, `traceability.md`, `ambiguity-management.md`
