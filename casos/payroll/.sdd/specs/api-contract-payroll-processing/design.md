# Documento de Design — api-contract-payroll-processing

> Estágio de contrato. Arquitetura do contrato OpenAPI. Decisões `D-n` em `research.md`.

## Visão Geral

Contrato OpenAPI para `POST /payroll/calculations`, derivado da fronteira canônica. `net` exposto como observado (`D-2`); erros distinguem funcionário inexistente (404) e validação (400).

### Objetivos

- superfície OpenAPI da operação de cálculo
- esquemas `MonetaryValue`/`PayrollInput`/`PayrollResult`/erros
- estratégia de erros `D-4`

### Não-Objetivos

- implementação/adaptador (estágio 7)

## Arquitetura

### Padrão e Mapa de Fronteiras

```mermaid
flowchart TD
    C[Cliente] --> R[POST /payroll/calculations - PayrollInput]
    R --> V{válido? D-1}
    V -->|não| E[400 ValidationError]
    V -->|sim| F{funcionário existe?}
    F -->|não| N[404 EmployeeNotFound]
    F -->|sim| OK[200 PayrollResult - gross/tax/net observado]
```

- **Entrada**: gate do estágio 5 (tipos + `D-1/D-2`)
- **Saída**: contrato OpenAPI + estratégia de erros, para o estágio 7

### Stack e Alinhamento

- OpenAPI (preferido); `D-2` (net observado); nível de teste.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento |
| --- | --- | --- |
| 1 | Autoridade e integridade | Info OpenAPI |
| 2 | Superfície | rota `POST /payroll/calculations` (D-3) |
| 3 | Esquemas | `MonetaryValue`, `PayrollInput`, `PayrollResult`, erros |
| 4 | Comportamento (EARS) | operação |
| 5 | Erros | status D-4 |
| 6 | Rastreabilidade e gate | matriz + gate |

## Componentes e Contratos

### Superfície (D-3)

| Método | Rota | Requisição | Respostas |
| --- | --- | --- | --- |
| POST | `/payroll/calculations` | `PayrollInput` | 200 `PayrollResult`; 404 `EmployeeNotFound`; 400 `ValidationError` |

### Esquemas

- `MonetaryValue`: number, `minimum: 0`, `multipleOf: 0.01`.
- `PayrollInput`: employeeId, daysWorked (1–31), overtimeHours (≥0), bonus, deductions, month (1–12), year.
- `PayrollResult`: gross, tax, net (observado, `D-2`).
- `ValidationError`, `EmployeeNotFound`.

### Estratégia de Erros (D-4)

| Categoria | Status | Corpo |
| --- | --- | --- |
| Sucesso | 200 | `PayrollResult` |
| Funcionário inexistente | 404 | `EmployeeNotFound` |
| Validação | 400 | `ValidationError` |

## Decisões de Design

`D-3` rota/método; `D-4` status (200/404/400). Net anômalo permanece 200 com observado (`D-2`).

## Estratégia de Verificação (do documento)

Inspeção: cada critério (incl. EARS) mapeia à operação/esquema; matriz de rastreabilidade a canônico/`R-n`/`D-n`.
