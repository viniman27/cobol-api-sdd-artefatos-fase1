# Documento de Requisitos — canonical-data-boundary-account-balance

## Descrição do Projeto (Entrada)

Estágio 5 do pipeline (Fronteira Canônica de Dados). Derivar da semântica do estágio 4 os significados de dados estáveis e neutros em tecnologia: tipos canônicos (valor monetário, resultado de débito), fronteiras canônicas por operação (entradas/saídas/variantes), a decisão de projeto sobre o modelo de identidade (singleton/sem identificador de conta) como `D-n`, e o mapeamento para as estruturas legadas. Sem endpoints, métodos HTTP, códigos de status ou serialização (reservados ao estágio 6). Herda a autoridade do gate aprovado do estágio 4.

## Requisitos

> Estágio *document-first* de modelagem canônica. **EARS não é usado** (modelagem canônica de dados é onde `ears-format.md` desaconselha EARS). Cada elemento canônico deriva de uma regra semântica (`R-n`) ou de uma decisão de projeto rotulada (`D-n`). Sem vocabulário de transporte (endpoints, métodos, status). Vocabulário de nível de teste.

### Requisito 1: Autoridade Upstream e Integridade da Fronteira

**Objetivo:** Como pesquisador, quero a autoridade upstream e a disciplina da fronteira declaradas, para que os tipos canônicos derivem de semântica estável, não de conveniência de transporte.

#### Critérios de Aceitação

1. O documento deve citar o gate aprovado do estágio 4 como condição de entrada e reafirmar C1–C4.
2. Cada elemento canônico deve derivar de `R-n`/semântica ou de uma decisão `D-n`.
3. O documento não deve conter endpoints, métodos HTTP, códigos de status ou decisões de serialização.

### Requisito 2: Decisão do Modelo de Identidade

**Objetivo:** Como pesquisador, quero a decisão de identidade registrada como `D-n`, para que a ausência de identificador de conta seja explícita e rastreável.

#### Critérios de Aceitação

1. O documento deve registrar `D-1` (modelo singleton / sem identificador de conta) com decisão, racional, consequências downstream para esta execução e nota de aplicabilidade institucional.
2. A decisão deve citar C1 e a semântica de identidade do estágio 4.

### Requisito 3: Tipos Canônicos

**Objetivo:** Como pesquisador, quero tipos canônicos com restrições, para sustentar o contrato (estágio 6).

#### Critérios de Aceitação

1. O documento deve definir `MonetaryValue` (não-negativo, duas casas decimais, máximo 999999.99), derivado de E-13/semântica.
2. O documento deve definir `DebitOutcome` como tipo discriminado com variantes Aceito e Rejeitado, derivado de `R-1`.
3. Cada tipo deve declarar suas restrições de validade e a fonte semântica.

### Requisito 4: Fronteiras Canônicas por Operação

**Objetivo:** Como pesquisador, quero as operações delimitadas em termos canônicos, para que o contrato derive de entradas/saídas estáveis.

#### Critérios de Aceitação

1. O documento deve delimitar consulta, crédito e débito com entradas canônicas (nome, tipo, obrigatoriedade, significado) e saídas canônicas.
2. Cada elemento canônico deve mapear para a estrutura legada correspondente com âncora.

### Requisito 5: Modelo de Resultado de Débito

**Objetivo:** Como pesquisador, quero o resultado de débito modelado canonicamente, para que a variação aceito/rejeitado seja explícita antes do contrato.

#### Critérios de Aceitação

1. O documento deve modelar as variantes Aceito (novo saldo) e Rejeitado (saldo inalterado) com a condição de guarda de `R-1`.
2. O documento deve incluir uma nota de mapeamento indicando como o estágio 6 deverá representar as variantes (sem decidir o transporte aqui).

### Requisito 6: Gate e Condição de Entrada do Estágio 6

**Objetivo:** Como pesquisador, quero um gate de fronteira, para que o contrato só derive de uma fronteira estável.

#### Critérios de Aceitação

1. O documento deve conter condições de completude cobrindo tipos, operações, variantes de resultado e decisões `D-n`.
2. O documento deve declarar a condição de entrada do estágio 6, com verificação de que cada elemento canônico traça a `R-n` ou `D-n`.
