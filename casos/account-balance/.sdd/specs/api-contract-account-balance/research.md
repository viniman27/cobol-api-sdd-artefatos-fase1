# Pesquisa e Decisões de Design — api-contract-account-balance

## Sumário

- **Estágio**: 6 — Contrato de API
- **Escopo de descoberta**: *integration-focused* sobre a fronteira canônica; decisões de transporte (`D-n`). Formato: OpenAPI.
- **Achados-chave**:
  - recurso de saldo singleton (D-1) → rotas sem identificador de conta
  - rejeição de débito é resultado de negócio → HTTP 200, não erro (materializa a nota do estágio 5)
  - erro de validação de entrada é distinto da rejeição de débito

## Registro de Pesquisa

### Tópico 1: Estrutura de rotas e métodos (D-2)

- **Contexto**: expor 3 operações sobre um saldo singleton (D-1).
- **Decisão (D-2)**: `GET /balance` (consulta), `POST /balance/credit` (crédito), `POST /balance/debit` (débito). Sem path/param de conta.
- **Racional**: recurso único; verbos por efeito (leitura vs. mutação); nomes por operação de negócio.

### Tópico 2: Códigos de status (D-3)

- **Contexto**: distinguir resultado de negócio de erro de transporte.
- **Decisão (D-3)**:
  - `GET /balance` → 200 com saldo
  - `POST /balance/credit` → 200 com novo saldo; 400 se valor inválido
  - `POST /balance/debit` → **200** com `DebitOutcome` (Aceito **ou** Rejeitado); 400 se valor inválido
- **Racional**: a rejeição de débito satisfaz `R-1` e é um resultado de negócio esperado; usar 4xx/5xx confundiria erro de transporte com regra de negócio. A validação de esquema (valor negativo/formato) é erro de cliente → 400.

### Tópico 3: Representação de `DebitOutcome`

- **Contexto**: tipo discriminado do estágio 5.
- **Decisão**: corpo com discriminador (ex.: `status: "accepted" | "rejected"`), `newBalance` no aceito, `reason: "insufficient_funds"` no rejeitado.
- **Implicações**: consumidor distingue as variantes pelo discriminador, não pelo código HTTP.

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
| --- | --- | --- | --- | --- |
| Recurso singleton + verbos por efeito + DebitOutcome no corpo | REST leve, OpenAPI | Fiel a D-1; rejeição como negócio | — | Escolhida |
| Rejeição de débito como 4xx | Erro HTTP | Convencional para "falha" | Confunde regra de negócio com erro de transporte | Rejeitada |
| Endpoint único com ação no corpo | RPC-like | Simples | Perde clareza de operação | Rejeitada |

## Decisões de Design

### Decisão: D-2 — Estrutura de rotas singleton

- **Escolha**: `GET /balance`, `POST /balance/credit`, `POST /balance/debit`.
- **Justificativa**: fidelidade a D-1 (sem conta); operações de negócio explícitas.

### Decisão: D-3 — HTTP 200 na rejeição de débito

- **Escolha**: rejeição de débito retorna 200 com `DebitOutcome.Rejeitado`.
- **Justificativa**: rejeição é resultado de negócio de `R-1`, não erro; materializa a nota do estágio 5.
- **Trade-off**: consumidores devem ler o discriminador, não só o status.

## Riscos e Mitigações

- Consumidor tratar rejeição como sucesso incondicional — Mitigação: discriminador explícito + documentação no contrato.
- Vazar detalhes de implementação do adaptador — Mitigação: contrato só descreve a superfície observável.

## Referências

- `steering/tech.md` — OpenAPI como formato preferido
- `settings/rules/ears-format.md` — EARS para comportamento de contrato
- `settings/rules/traceability.md` — matriz contrato↔canônico/`R-n`/`D-n`
