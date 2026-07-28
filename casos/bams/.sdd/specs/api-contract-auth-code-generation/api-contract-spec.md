# Especificação de Contrato de API — Auth Code Generation

## Propósito

Deriva da fronteira canônica o contrato de API da capacidade **auth-code-generation**, em OpenAPI (`openapi.yaml`). Base para o adaptador (estágio 7). Cada elemento deriva de canônico/`R-n`/`D-n`.

## Disciplina de Integridade do Contrato

- Elementos derivam de canônico/`R-n`/`D-n`; o contrato expressa formato (R-1/R-2), não unicidade/uniformidade (D-1); EARS para comportamento; nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Fronteira Canônica — auth-code-generation** (gate 2026-07-21); herda `D-1` (validável vs. não garantido), `D-2` (não-determinismo).

## Seção 2: Superfície de Operação

- `POST /auth-codes` (`D-3`) — cria um novo código.

## Seção 3: Esquema de Tipo

- `AuthCode`: `type: string`, `pattern: ^[0-9A-F]{6}$` (R-1/R-2). Resposta: `{ authCode: AuthCode }`.

## Seção 4: Contrato de Comportamento (EARS)

- Quando uma geração é solicitada, a API deve retornar 201 com um `authCode` válido (`^[0-9A-F]{6}$`).
- A operação não recebe entrada; a resposta não depende de parâmetros.

## Seção 5: Estratégia de Propriedades

- O contrato **expressa** `R-1` (6 chars) e `R-2` (alfabeto hex) via `pattern`.
- O contrato **não** promete **unicidade** entre chamadas (A-1) nem **distribuição uniforme** (A-2) — `D-1`. Essas propriedades são verificadas empiricamente (property-based) no estágio 8.

## Seção 6: Matriz de Rastreabilidade e Gate

### 6.1 Matriz

| Elemento do contrato | Canônico | Regra/Propriedade | Decisão |
| --- | --- | --- | --- |
| `POST /auth-codes` | `gerarAuthCode` | R-3 (geração) | D-3 |
| `AuthCode` pattern | `AuthCode` | R-1, R-2 | D-1 |
| ausência de promessa de unicidade/uniformidade | — | A-1, A-2 / P2 | D-1 |

### 6.2 Gate

- [x] Operação em OpenAPI (Seção 2 + `openapi.yaml`) — R2, R4
- [x] `AuthCode` com pattern (Seção 3) — R3
- [x] Formato expresso; unicidade/uniformidade não prometidas (Seção 5) — R5
- [x] Decisão `D-3` documentada — R2
- [x] Matriz de rastreabilidade (Seção 6.1) — R6
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-21)

**Condição de entrada do estágio 7**: gate aprovado. **Satisfeita.**
