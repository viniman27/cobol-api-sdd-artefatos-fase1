# Especificação de Evidência Legada — Payroll Processing

## Propósito

Consolida a evidência observável da capacidade **payroll-processing** em `payroll.cbl` (congelado em `payroll/legacy-cobol/`), com âncoras `arquivo:linhas`. Base para a semântica do estágio 4. Não interpreta intenção.

## Disciplina de Qualidade de Evidência

- Cada afirmação é **evidência observada** (`E-n`, com âncora), **inferência** (rotulada) ou **ambiguidade** (`A-n`).
- Âncoras sobre `payroll.cbl`. Sem camada de referência neste run.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Escopo — Payroll** e **Seleção — payroll-processing**, gates aprovados 2026-07-20.
- Restrições herdadas: C1 (credenciais), C2 (arquivos flat), C3 (console), C4 (read-only).

## Seção 2: Estrutura e Propriedade

| ID | Parágrafo | Âncora | Papel |
| --- | --- | --- | --- |
| E-1 | `PAYROLL-PROCESSING` | `payroll.cbl:411-452` | orquestra o fluxo da capacidade |
| E-2 | `CHECK-EMPLOYEE-EXISTS` | `:454-470` | pré-condição: funcionário existente + salário-base |
| E-3 | `CALCULATE-PAYROLL` | `:472-482` | proprietário do cálculo (fórmulas/taxas) |
| E-4 | `SAVE-PAYROLL-RECORD` | `:484-500` | persistência em `payroll.dat` |

## Seção 3: Evidência das Etapas

| ID | Etapa | Âncora | Comportamento observado |
| --- | --- | --- | --- |
| E-5 | Pré-condição | `:454-470` | lê `employee.dat`; se `EMP-ID = WS-INPUT-ID`, `MOVE EMP-BASE-SALARY TO WS-TEMP-SALARY`; senão `WS-FOUND='N'` |
| E-6 | Funcionário ausente | `:419-422` | "Employee not found!" e `EXIT PARAGRAPH` (sem cálculo) |
| E-7 | Coleta de entradas | `:415-440` | `ACCEPT` de ID, dias, horas extras, bônus, deduções, mês, ano |
| E-8 | Overtime | `:473-474` | `WS-CALC-OVERTIME-PAY = WS-INPUT-OT-HOURS * WS-OVERTIME-RATE` |
| E-9 | Gross | `:476-477` | `WS-CALC-GROSS = WS-TEMP-SALARY + WS-CALC-OVERTIME-PAY + WS-INPUT-BONUS` |
| E-10 | Tax | `:479` | `WS-CALC-TAX = WS-CALC-GROSS * WS-TAX-RATE` |
| E-11 | Net | `:481-482` | `WS-CALC-NET = WS-CALC-GROSS - WS-CALC-TAX - WS-INPUT-DEDUCTIONS` |
| E-12 | Persistência + apresentação | `:484-500`, `:445-452` | `WRITE PAYROLL-RECORD` em `payroll.dat`; exibe gross/tax/net |

## Seção 4: Modelo de Dados e Campos

| ID | Âncora | Evidência |
| --- | --- | --- |
| E-13 | `:68` | `WS-OVERTIME-RATE PIC 9(3)V99 VALUE 100.00` (taxa fixa de hora extra) |
| E-14 | `:69` | `WS-TAX-RATE PIC V999 VALUE 0.10` (imposto 10%) |
| E-15 | `:71-78` | entradas: `WS-INPUT-DAYS 9(2)`, `OT-HOURS 9(3)V99`, `BONUS 9(6)V99`, `DEDUCTIONS 9(6)V99`, `MONTH 9(2)`, `YEAR 9(4)` |
| E-16 | `:63-67` | cálculo: `OVERTIME-PAY 9(6)V99`, `GROSS 9(7)V99`, `TAX 9(6)V99`, `NET 9(7)V99` |
| E-17 | `:24` | `EMP-BASE-SALARY PIC 9(7)V99` |
| E-18 | `:11-12`, `:485`, `:497` | `payroll.dat` LINE SEQUENTIAL; `OPEN EXTEND` + `WRITE` (persiste entre execuções, C2) |

## Seção 5: Fatores de Complexidade e Candidatos a Achado

| ID | Âncora | Comportamento observado |
| --- | --- | --- |
| E-19 | `:415-452` | I/O de console (múltiplos `ACCEPT`/`DISPLAY`); acoplamento C3 |
| E-20 | `:456`, `:485` | dependência de arquivo: `employee.dat` (pré-condição) e `payroll.dat` (escrita) |
| E-21 | `:481-482` + `:67` | `net = gross − tax − deductions` **sem guarda** contra net negativo; e `WS-CALC-NET PIC 9(7)V99` **sem sinal** → net negativo não representável. *(Comportamento observável; intenção não afirmada.)* |
| E-22 | `:424-440` | **sem validação** de entradas: "max 31" apenas no prompt (`:424`); dias/horas/valores aceitos sem `IF` de faixa |

## Seção 6: Registro de Ambiguidades e Condição de Entrada do Estágio 4

### 6.1 Ambiguidades

| ID | Descrição | Âncoras | Classificação | Bloqueante? | Status |
| --- | --- | --- | --- | --- | --- |
| A-1 | Net negativo sem guarda e não-representável (campo sem sinal) | `:481-482`, `:67` | evidência (comportamento) + ambiguidade (efeito real) | Não | Aberta — dispor no estágio 4 |
| A-2 | Validação de entradas ausente; comportamento fora de faixa indeterminado | `:424-440` | evidência (ausência) + ambiguidade (efeito) | Não | Aberta — dispor no estágio 4 |

### 6.2 Condições de Completude

- [x] Etapas evidenciadas com âncoras (E-5–E-12) — R3
- [x] Modelo de dados e persistência evidenciados (E-13–E-18) — R4
- [x] Estrutura e propriedade (E-1–E-4) — R2
- [x] Complexidade e candidatos a achado (E-19–E-22) — R5
- [x] A-1/A-2 ancoradas (Seção 6.1) — R6
- [x] Toda afirmação classificada — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

### 6.3 Condição de Entrada do Estágio 4

O estágio 4 pode iniciar quando as condições valerem; A-1/A-2 são não-bloqueantes.
