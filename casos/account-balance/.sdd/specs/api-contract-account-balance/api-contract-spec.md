# Especificação de Contrato de API

## Propósito

Este artefato deriva da fronteira canônica (estágio 5) o contrato de API da capacidade **account-balance**, expresso em OpenAPI (`openapi.yaml`). É a base para o comportamento do adaptador (estágio 7). Cada elemento do contrato deriva de um elemento canônico, `R-n` ou `D-n`.

## Disciplina de Integridade do Contrato

- Cada elemento deriva de canônico/`R-n`/`D-n`; nada entra por conveniência de implementação.
- A rejeição de débito segue a nota de mapeamento do estágio 5: resultado de negócio, não erro.
- EARS usado para comportamento observável. Vocabulário de nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

### 1.1 Autoridade Upstream

- **Fronteira Canônica de Dados** (`canonical-data-boundary-account-balance`) — gate aprovado 2026-07-20; fonte de `D-1`, `MonetaryValue`, `DebitOutcome`.

### 1.2 Herança de Modelo

`D-1` (singleton / sem identificador de conta) herdada: recurso `balance` único, sem rota/param de conta. C1–C4 vinculantes.

## Seção 2: Superfície de Operações

### 2.1 Inventário (D-2)

| Operação | Método | Rota | Fonte |
| --- | --- | --- | --- |
| Consulta | GET | `/balance` | E-7 |
| Crédito | POST | `/balance/credit` | E-8 |
| Débito | POST | `/balance/debit` | R-1, E-9/E-10 |

### 2.2 Restrição de Escopo

Recurso singleton; sem identificador de conta (D-1). Nenhuma operação além destas três.

## Seção 3: Esquemas de Tipos

- **`MonetaryValue`**: `number`, `minimum: 0`, `multipleOf: 0.01`, `maximum: 999999.99` (de `MonetaryValue` canônico / E-13).
- **`DebitOutcome`**: `oneOf` discriminado por `status`:
  - `DebitAccepted` → `{ status: "accepted", newBalance: MonetaryValue }`
  - `DebitRejected` → `{ status: "rejected", reason: "insufficient_funds" }`
- **`ValidationError`**: `{ error: "validation_error", details? }`.

## Seção 4: Contratos por Operação (EARS)

### 4.1 GET /balance

- Quando uma consulta de saldo é solicitada, a API deve retornar 200 com o saldo corrente como `MonetaryValue`.

### 4.2 POST /balance/credit

- Quando um valor de crédito válido é fornecido, a API deve retornar 200 com o novo saldo.
- Se o valor é inválido (negativo, >2 casas ou > máximo), então a API deve retornar 400 `ValidationError`.

### 4.3 POST /balance/debit

- Quando um valor de débito válido é fornecido e o saldo é suficiente (`R-1`), a API deve retornar 200 com `DebitAccepted` e o novo saldo.
- Se o valor de débito excede o saldo corrente, então a API deve retornar 200 com `DebitRejected` (fundos insuficientes), sem alterar o estado.
- Se o valor é inválido, então a API deve retornar 400 `ValidationError`.

## Seção 5: Estratégia de Erros

### 5.1 Categorias

| Categoria | Condição | Status | Corpo | Fonte |
| --- | --- | --- | --- | --- |
| Sucesso | consulta/crédito aplicados | 200 | saldo | E-7/E-8 |
| Resultado de débito | aceito ou rejeitado | 200 | `DebitOutcome` | R-1 |
| Erro de validação | entrada inválida | 400 | `ValidationError` | canônico |

### 5.2 Racional do HTTP 200 na Rejeição (D-3)

A rejeição de débito satisfaz a regra de negócio `R-1` e é um resultado esperado, não uma falha de transporte. Retorná-la como 4xx confundiria regra de negócio com erro. O consumidor distingue aceito/rejeitado pelo discriminador `status`, não pelo código HTTP. A validação de esquema (valor inválido) permanece 400, pois é erro de cliente.

## Seção 6: Matriz de Rastreabilidade e Gate

### 6.1 Matriz

| Elemento do contrato | Canônico | Regra | Decisão |
| --- | --- | --- | --- |
| `GET /balance` | Consulta / `MonetaryValue` | — | D-2 |
| `POST /balance/credit` | Crédito / `MonetaryValue` | — | D-2 |
| `POST /balance/debit` (aceito) | `DebitOutcome.Aceito` | R-1 | D-2 |
| `POST /balance/debit` (rejeitado) | `DebitOutcome.Rejeitado` | R-1 | D-2, D-3 |
| Ausência de account-id | — | — | D-1 |
| 400 em validação | `MonetaryValue` restrições | — | D-3 |

### 6.2 Gate de Completude

- [x] Três operações especificadas em OpenAPI (Seção 2 + `openapi.yaml`) — R2, R4
- [x] Todos os tipos canônicos representados com restrições (Seção 3) — R3
- [x] Mapeamento de `DebitOutcome` conforme nota do estágio 5 (Seção 5.2) — R5
- [x] Todas as decisões (`D-1`, `D-2`, `D-3`) documentadas — R1, R5
- [x] Matriz de rastreabilidade presente (Seção 6.1) — R6
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

### 6.3 Condição de Entrada do Estágio 7

O estágio 7 pode iniciar: condições satisfeitas e revisão humana aprovada.
