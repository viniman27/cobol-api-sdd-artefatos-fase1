# Especificação de Fronteira Canônica de Dados — Payroll Processing

## Propósito

Estabelece os significados de dados neutros da capacidade **payroll-processing**, derivados da semântica (estágio 4). Base para o contrato (estágio 6). Cada elemento deriva de `R-n`/semântica ou `D-n`.

## Disciplina de Integridade da Fronteira

- Elementos derivam de `R-n`/`D-n`; sem endpoints/métodos/status/serialização; nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Semântica — payroll-processing** (`capability-semantics-payroll-processing`), gate aprovado 2026-07-20.
- Restrições: C1 (credenciais), C2 (persistência flat), C3 (console), C4 (read-only).

## Seção 2: Decisões de Projeto

### D-1 — Validação de Entrada na Fronteira (modernização)

- **Decisão**: a fronteira introduz validação canônica das entradas: `daysWorked` 1–31; `overtimeHours` ≥ 0; `bonus`/`deductions` como `MonetaryValue` (≥ 0); `month` 1–12; `year` de 4 dígitos.
- **Racional**: o legado **não valida** (A-2); a modernização rejeita entradas inválidas na borda.
- **Consequência**: entrada inválida → variante `validation_error` (estágio 6: provável 400). **Difere do legado**, que aceitaria.

### D-2 — Exposição do Net como Observado

- **Decisão**: `PayrollResult.net` **preserva o valor observado do legado**; a fronteira não "corrige" para um net assinado nem clampa.
- **Racional**: fidelidade ao comportamento observado; a anomalia de net negativo (A-1; campo legado sem sinal) é **achado**, não correção (`legacy-code-policy.md`).
- **Consequência**: o estágio 8 registrará a divergência entre o net matematicamente esperado e o observado.

## Seção 3: Tipos Canônicos

- **`MonetaryValue`**: número ≥ 0, exatamente 2 casas decimais. Máximos derivados dos formatos legados: componentes de entrada `≤ 999999.99` (`9(6)V99`); gross/net `≤ 9999999.99` (`9(7)V99`).
- **`PayrollInput`**: `{ employeeId (5 dígitos), daysWorked (1–31), overtimeHours (≥0), bonus (MonetaryValue), deductions (MonetaryValue), month (1–12), year (AAAA) }` — validades por `D-1`.
- **`PayrollResult`**: `{ gross (MonetaryValue), tax (MonetaryValue), net (conforme D-2) }`.

## Seção 4: Fronteira Canônica da Operação

**`calcularFolha(PayrollInput) → PayrollResult | employee_not_found | validation_error`**

| Elemento | Tipo | Significado | Mapeamento legado |
| --- | --- | --- | --- |
| entrada | `PayrollInput` | parâmetros do período | `WS-INPUT-*` (`payroll.cbl:71-78`) |
| gross | `MonetaryValue` | R-2 | `WS-CALC-GROSS` (`:476-477`) |
| tax | `MonetaryValue` | R-3 (10%) | `WS-CALC-TAX` (`:479`) |
| net | `MonetaryValue` (D-2) | R-4 | `WS-CALC-NET` (`:481-482`) |
| pré-condição | — | funcionário existente | `CHECK-EMPLOYEE-EXISTS` (`:454-470`) |

## Seção 5: Modelo de Resultado

- **success**: `PayrollResult` (gross/tax/net).
- **employee_not_found**: funcionário inexistente (pré-condição E-6).
- **validation_error**: entrada fora das validades de `D-1`.

**Nota de mapeamento (estágio 6)**: `employee_not_found` e `validation_error` são resultados distintos; a escolha de status/representação é do estágio 6.

## Seção 6: Gate de Completude e Condição de Entrada do Estágio 6

- [x] `D-1` e `D-2` registradas com racional e consequências (Seção 2) — R2
- [x] `MonetaryValue`/`PayrollInput`/`PayrollResult` definidos (Seção 3) — R3
- [x] Operação `calcularFolha` com mapeamento legado (Seção 4) — R4
- [x] Variantes de resultado + nota de mapeamento (Seção 5) — R5
- [x] Autoridade e disciplina (Seção 1) — R1
- [x] Sem vocabulário de transporte — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 6**: gate aprovado. **Satisfeita.**
