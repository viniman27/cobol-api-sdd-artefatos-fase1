# Documento de Requisitos — api-contract-account-balance

## Descrição do Projeto (Entrada)

Estágio 6 do pipeline (Contrato de API). Derivar da fronteira canônica do estágio 5 um contrato de API em **OpenAPI** que exponha as três operações da capacidade account-balance: superfície de operações (rotas/métodos), esquemas de tipos (`MonetaryValue`, `DebitOutcome`), contratos por operação (requisição/resposta/validação), estratégia de erros e a materialização da nota de mapeamento do `DebitOutcome` (rejeição de débito = resultado de negócio, não erro de transporte). Matriz de rastreabilidade contrato↔`R-n`/`D-n`/canônico. Herda a autoridade do gate aprovado do estágio 5 e a decisão `D-1` (singleton/sem account-id).

## Requisitos

> Estágio de contrato: **EARS é apropriado** para comportamento externamente observável (`ears-format.md`). Critérios comportamentais (operações, erros) usam EARS; critérios estruturais (superfície, esquemas, rastreabilidade) usam forma checável. Cada elemento do contrato deriva de canônico/`R-n`/`D-n`. Formato do contrato: OpenAPI. Vocabulário de nível de teste.

### Requisito 1: Autoridade Upstream e Integridade do Contrato

**Objetivo:** Como pesquisador, quero o contrato derivado da fronteira canônica em OpenAPI, para que a superfície seja rastreável e não inventada.

#### Critérios de Aceitação

1. O contrato deve citar o gate aprovado do estágio 5 e herdar `D-1` (singleton/sem account-id).
2. Cada elemento do contrato deve derivar de um elemento canônico, `R-n` ou `D-n`.
3. O contrato deve ser expresso (ou expressável) em OpenAPI.

### Requisito 2: Superfície de Operações

**Objetivo:** Como consumidor da API, quero uma superfície mínima e coerente, para exercitar as três operações.

#### Critérios de Aceitação

1. O contrato deve expor exatamente três operações (consulta, crédito, débito) sobre um recurso de saldo singleton.
2. O contrato não deve incluir identificador de conta em rota ou parâmetro (herança de `D-1`).
3. Onde uma rota/método não for óbvio, a escolha deve ser registrada como decisão `D-n`.

### Requisito 3: Esquemas de Tipos

**Objetivo:** Como consumidor, quero esquemas explícitos, para validar requisições e respostas.

#### Critérios de Aceitação

1. O contrato deve definir o esquema `MonetaryValue` preservando as restrições canônicas (≥0, 2 casas, máx 999999.99).
2. O contrato deve representar `DebitOutcome` com suas variantes Aceito e Rejeitado.
3. O contrato deve definir um esquema de erro de validação para entradas inválidas.

### Requisito 4: Contratos por Operação

**Objetivo:** Como consumidor, quero o comportamento de cada operação especificado, para consumir a API com previsibilidade.

#### Critérios de Aceitação

1. Quando uma consulta de saldo é solicitada, a API deve retornar o saldo corrente como `MonetaryValue`.
2. Quando um valor de crédito válido é fornecido, a API deve retornar o novo saldo após a adição.
3. Quando um valor de débito válido é fornecido e o saldo é suficiente, a API deve retornar a variante Aceito com o novo saldo.
4. Se um valor de débito excede o saldo corrente, então a API deve retornar a variante Rejeitado sem alterar o estado.
5. Se um valor monetário de entrada é inválido (negativo, mais de 2 casas ou acima do máximo), então a API deve retornar um erro de validação.

### Requisito 5: Estratégia de Erros

**Objetivo:** Como consumidor, quero categorias de resposta coerentes, para distinguir resultado de negócio de erro.

#### Critérios de Aceitação

1. Quando um débito é rejeitado pela regra `R-1`, a API deve tratá-lo como **resultado de negócio válido** (não erro de transporte), materializando a nota de mapeamento do estágio 5.
2. Se a entrada falha na validação de esquema, então a API deve retornar um erro de validação distinto do resultado de rejeição de débito.
3. A escolha de códigos de status para cada categoria deve ser registrada como decisão `D-n` com racional.

### Requisito 6: Rastreabilidade e Gate

**Objetivo:** Como pesquisador, quero rastreabilidade e um gate, para que o adaptador (estágio 7) derive de um contrato estável.

#### Critérios de Aceitação

1. O contrato deve incluir uma matriz de rastreabilidade mapeando elementos do contrato a canônico/`R-n`/`D-n`.
2. O documento deve conter um gate de completude com condição de entrada do estágio 7.
