# Especificação de Contrato de API — Payroll Processing

## Propósito

Deriva da fronteira canônica o contrato de API da capacidade **payroll-processing**, em OpenAPI (`openapi.yaml`). Base para o adaptador (estágio 7). Cada elemento deriva de canônico/`R-n`/`D-n`.

## Disciplina de Integridade do Contrato

- Elementos derivam de canônico/`R-n`/`D-n`; net exposto como observado (`D-2`); EARS para comportamento; nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Fronteira Canônica — payroll-processing** (gate 2026-07-20); herda `D-1` (validação), `D-2` (net observado).

## Seção 2: Superfície de Operação

- `POST /payroll/calculations` (`D-3`) — cria um cálculo de folha para um funcionário/período.

## Seção 3: Esquemas de Tipos

- `MonetaryValue` (≥0, 2 casas); `PayrollInput` (validades `D-1`); `PayrollResult` (gross, tax, net observado `D-2`); `EmployeeNotFound`; `ValidationError`.

## Seção 4: Contrato de Comportamento (EARS)

- Quando um `PayrollInput` válido é enviado para um funcionário existente, a API deve retornar 200 `PayrollResult`.
- Se o funcionário não existe, então a API deve retornar 404 `EmployeeNotFound`, sem persistir cálculo.
- Se o `PayrollInput` viola as validades de `D-1`, então a API deve retornar 400 `ValidationError`.
- O `net` retornado deve refletir o observado do legado (`D-2`), sem correção.

## Seção 5: Estratégia de Erros (D-4)

| Categoria | Condição | Status | Corpo |
| --- | --- | --- | --- |
| Sucesso | cálculo realizado | 200 | `PayrollResult` |
| Funcionário inexistente | pré-condição falha | 404 | `EmployeeNotFound` |
| Validação | entrada inválida (`D-1`) | 400 | `ValidationError` |

Contraste (registro analítico): diferente do account-balance (rejeição de débito = resultado de negócio, 200), aqui funcionário-inexistente e validação são **erros de cliente**; o net anômalo **não** é erro (200 com observado, `D-2`).

## Seção 6: Matriz de Rastreabilidade e Gate

### 6.1 Matriz

| Elemento do contrato | Canônico | Regra | Decisão |
| --- | --- | --- | --- |
| `POST /payroll/calculations` | `calcularFolha` | R-1..R-4 | D-3 |
| gross/tax | `PayrollResult` | R-2/R-3 | — |
| net (observado) | `PayrollResult.net` | R-4 | D-2 |
| 404 funcionário inexistente | variante employee_not_found | — | D-4 |
| 400 validação | variante validation_error | — | D-1, D-4 |

### 6.2 Gate

- [x] Operação em OpenAPI (Seção 2 + `openapi.yaml`) — R2, R4
- [x] Tipos representados (Seção 3) — R3
- [x] `net` observado conforme `D-2` (Seção 4) — R4
- [x] Estratégia de erros com decisões (`D-3`, `D-4`) — R5
- [x] Matriz de rastreabilidade (Seção 6.1) — R6
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 7**: gate aprovado. **Satisfeita.**
