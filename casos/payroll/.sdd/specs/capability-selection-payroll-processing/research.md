# Pesquisa e Decisões de Design — capability-selection-payroll-processing

## Sumário

- **Estágio**: 2 — Seleção de Capacidade (run Payroll)
- **Escopo de descoberta**: *light* / document-first sobre o fonte congelado.
- **Achados-chave**:
  - payroll-processing concentra a lógica em `CALCULATE-PAYROLL` sobre estado de arquivo
  - a capacidade depende de um funcionário existente (`CHECK-EMPLOYEE-EXISTS`)
  - dois candidatos a ambiguidade/achado já visíveis (net negativo; validação de entradas)

## Registro de Pesquisa

### Tópico 1: Fronteira da capacidade

- **Fontes**: `payroll.cbl:411-500`.
- **Achados**: `PAYROLL-PROCESSING` orquestra: `CHECK-EMPLOYEE-EXISTS` (`:454-470`) → coleta de entradas → `CALCULATE-PAYROLL` (`:472-482`) → `SAVE-PAYROLL-RECORD` (`:484-500`) → apresentação. Cruza a leitura de `employee.dat` e a escrita em `payroll.dat`, mas é unitária.
- **Implicações**: capability-first justificada; foco único.

### Tópico 2: Fontes primárias de evidência (estágio 3)

- **Achados**: `CALCULATE-PAYROLL` (fórmulas/taxas), `PAYROLL-PROCESSING` (fluxo/entradas), `CHECK-EMPLOYEE-EXISTS` (pré-condição), `SAVE-PAYROLL-RECORD` (persistência), campos `WS-PAYROLL-CALC`/`WS-PAYROLL-INPUT` (`:63-78`).
- **Implicações**: escopo de evidência downstream.

### Tópico 3: Ambiguidades/achados candidatos

- **A-1 (net negativo)**: `WS-CALC-NET = gross − tax − deductions` (`:481-482`) sem guarda; se deductions altas, net pode ficar negativo — **sem** o equivalente à regra R-1 do account-balance.
- **A-2 (validação de entradas)**: "max 31" é apenas texto de prompt (`:424`); dias/horas/etc. não são validados no COBOL. Comportamento com entradas fora de faixa é indeterminado.
- **Implicações**: registro `A-n` não-bloqueante; resolução por evidência/semântica nos estágios 3–4; fortes candidatos a achado de fuzzing no estágio 8.

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos | Nota |
| --- | --- | --- | --- | --- |
| Documento seccionado + registro `A-n` | Autoridade → identificação → justificativa → evidência → ambiguidades → gate | Rastreabilidade; separa seleção de evidência | — | Escolhida |
| Nota curta | Só nomeia | Rápida | Perde justificativa/ambiguidades | Rejeitada |

## Decisões de Design

### Decisão: Selecionar payroll-processing por ser a capacidade de negócio mais rica

- **Contexto**: entre as candidatas, é a que tem regra de negócio real (4 partes) e um candidato a achado (net negativo).
- **Escolha**: payroll-processing.
- **Justificativa**: exercita o pipeline de forma substantiva e permite contraste direto com a regra R-1 do account-balance.

### Decisão: Seleção entre alternativas (não determinada)

- **Contexto**: diferente do account-balance (1 capacidade), aqui há escolha real.
- **Escolha**: registrar critérios e a rejeição justificada das demais.
- **Justificativa**: mais próximo do caso institucional (RQ8); a seleção é uma etapa não-trivial.

## Riscos e Mitigações

- Selecionar sobre stub — Mitigação: employee-mgmt/reports têm stubs; payroll-processing é completo.
- Resolver ambiguidade cedo — Mitigação: `A-n` preliminares, resolução downstream.

## Referências

- `settings/rules/design-discovery-light.md`, `ambiguity-management.md`, `traceability.md`
