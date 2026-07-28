# Documento de Requisitos — api-contract-auth-code-generation

## Descrição do Projeto (Entrada)

Estágio 6 (Contrato de API) do run BAMS. Derivar da fronteira canônica um contrato **OpenAPI** que exponha a operação `gerarAuthCode`: superfície (rota/método), esquema (`AuthCode` com `pattern`), comportamento, e a estratégia de propriedades (o contrato expressa `R-1`/`R-2` mas **não** promete unicidade/uniformidade, `D-1`). Rastreabilidade. Herda o gate do estágio 5.

## Requisitos

> Estágio de contrato: **EARS apropriado**. Cada elemento deriva de canônico/`R-n`/`D-n`. Formato OpenAPI. Nível de teste.

### Requisito 1: Autoridade Upstream e Integridade do Contrato

#### Critérios de Aceitação

1. Citar o gate do estágio 5 e herdar `D-1`/`D-2`.
2. Cada elemento deriva de canônico/`R-n`/`D-n`.
3. Expresso em OpenAPI.

### Requisito 2: Superfície de Operação

#### Critérios de Aceitação

1. Expor a geração como `POST /auth-codes` (criar um novo código).
2. Escolhas de rota/método não óbvias registradas como `D-n`.

### Requisito 3: Esquema de Tipo

#### Critérios de Aceitação

1. `AuthCode`: string com `pattern: ^[0-9A-F]{6}$` (de R-1/R-2).
2. Corpo da resposta: `{ authCode: AuthCode }`.

### Requisito 4: Contrato de Comportamento (EARS)

#### Critérios de Aceitação

1. Quando uma geração é solicitada, a API deve retornar 201 com um `authCode` válido (`^[0-9A-F]{6}$`).
2. A resposta não deve depender de entrada (a operação não tem parâmetros).

### Requisito 5: Estratégia de Propriedades

#### Critérios de Aceitação

1. O contrato deve expressar `R-1` (6 chars) e `R-2` (alfabeto hex) via `pattern`.
2. O contrato **não** deve prometer unicidade entre chamadas nem distribuição uniforme (`D-1`); essas propriedades são verificadas empiricamente no estágio 8.

### Requisito 6: Rastreabilidade e Gate

#### Critérios de Aceitação

1. Matriz contrato↔canônico/`R-n`/`D-n`.
2. Gate com condição de entrada do estágio 7.
