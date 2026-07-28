# Documento de Requisitos — legacy-evidence-account-balance

## Descrição do Projeto (Entrada)

Estágio 3 do pipeline (Evidência Legada). Consolidar a evidência observável dos três programas COBOL congelados (`main.cob`, `operations.cob`, `data.cob`) para a capacidade account-balance, com âncoras `arquivo:linhas`, mantendo a distinção entre evidência observada, inferência e ambiguidade. Cobrir as três operações (consulta/crédito/débito), o protocolo READ/WRITE e o modelo de saldo, a estrutura de despacho, a regra de proteção contra saldo negativo e os fatores de complexidade. Ancorar e dispor as ambiguidades herdadas A-1 e A-2. Herda a autoridade dos gates aprovados dos estágios 1 e 2.

## Requisitos

> Estágio *document-first* de reverse engineering. Os requisitos são de completude e disciplina probatória do documento de evidência; **EARS não é usado** (impróprio para evidência legada e sumários de código, conforme `settings/rules/ears-format.md`). Cada afirmação do artefato deve ser classificável como **evidência observada** (com âncora), **inferência** (rotulada) ou **ambiguidade** (`A-n`). Âncoras no formato `arquivo:linhas`; âncoras da camada de referência Node.js marcadas como tal e com peso menor.

### Requisito 1: Autoridade Upstream e Disciplina de Qualidade de Evidência

**Objetivo:** Como pesquisador, quero a autoridade upstream e a disciplina probatória declaradas, para que toda evidência seja rastreável e honesta quanto à sua natureza.

#### Critérios de Aceitação

1. O documento deve citar os gates aprovados dos estágios 1 e 2 como condição de entrada e reafirmar C1–C4.
2. O documento deve classificar cada afirmação como evidência observada, inferência ou ambiguidade.
3. Toda evidência observada deve carregar âncora `arquivo:linhas`; âncoras da referência Node.js devem ser marcadas e ter peso probatório menor.

### Requisito 2: Evidência dos Programas-Fonte

**Objetivo:** Como pesquisador, quero o inventário estrutural ancorado dos três programas, para que os papéis relativos à capacidade fiquem estabelecidos.

#### Critérios de Aceitação

1. O documento deve inventariar cada programa com seu papel relativo à capacidade e âncoras (`E-n`).
2. O documento deve registrar as características estruturais relevantes (WORKING-STORAGE, LINKAGE, CALL, EVALUATE) com âncoras.
3. O documento deve atribuir a propriedade primária de cada comportamento a um programa, evitando dupla atribuição.

### Requisito 3: Evidência por Ramo de Operação

**Objetivo:** Como pesquisador, quero cada operação evidenciada isoladamente, para que a semântica do estágio 4 tenha base observável.

#### Critérios de Aceitação

1. O documento deve evidenciar o ramo `TOTAL` (consulta): gatilho, leitura do saldo, saída, com âncoras.
2. O documento deve evidenciar o ramo `CREDIT`: entrada do valor, leitura, adição, escrita, saída, com âncoras.
3. O documento deve evidenciar o ramo `DEBIT`: entrada, leitura, guarda de suficiência, subtração/escrita ou rejeição, com âncoras.

### Requisito 4: Protocolo de Acesso a Dados e Modelo de Saldo

**Objetivo:** Como pesquisador, quero o protocolo de estado e o modelo do saldo evidenciados, para sustentar a fronteira canônica (estágio 5).

#### Critérios de Aceitação

1. O documento deve evidenciar o protocolo READ/WRITE do `DataProgram` e a passagem por `LINKAGE`, com âncoras.
2. O documento deve evidenciar a definição do campo de saldo (`PIC 9(6)V99`) e o valor inicial (`VALUE 1000.00`), com âncoras.
3. O documento deve evidenciar a estrutura de despacho do `MainProgram` e os literais de operação de 6 caracteres, com âncoras.

### Requisito 5: Fatores de Complexidade e Regra de Proteção contra Saldo Negativo

**Objetivo:** Como pesquisador, quero os fatores de complexidade e a regra do débito documentados como evidência, sem interpretá-los ainda.

#### Critérios de Aceitação

1. O documento deve documentar, com âncoras, o acoplamento de I/O de console, o modelo de estado em memória e o despacho por literais.
2. O documento deve documentar a guarda de não-negatividade no débito (`IF FINAL-BALANCE >= AMOUNT`) como evidência observada, sem afirmar sua intenção de negócio (reservada ao estágio 4).

### Requisito 6: Registro de Ambiguidades e Condição de Entrada do Estágio 4

**Objetivo:** Como pesquisador, quero as ambiguidades ancoradas e o gate definido, para que a progressão à semântica seja segura.

#### Critérios de Aceitação

1. O documento deve ancorar as ambiguidades herdadas A-1 (READ-antes-de-computar) e A-2 (valor inicial duplicado) com âncoras e avaliar seu status bloqueante.
2. O documento deve registrar quaisquer novas ambiguidades encontradas durante a evidência.
3. O documento deve conter um gate de completude com condição de entrada explícita para o estágio 4, exigindo que nenhuma ambiguidade bloqueante impeça a reconstrução do conjunto de regras central.
