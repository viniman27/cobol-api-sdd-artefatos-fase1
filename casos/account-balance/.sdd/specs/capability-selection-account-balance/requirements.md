# Documento de Requisitos — capability-selection-account-balance

## Descrição do Projeto (Entrada)

Estágio 2 do pipeline (Seleção de Capacidade). Selecionar e justificar a capacidade **account-balance** como alvo desta execução; delimitar suas operações constituintes (consulta/crédito/débito) em nível preliminar; registrar ambiguidades iniciais visíveis; e definir o escopo de evidência que o estágio 3 deverá coletar. Herda a autoridade do gate aprovado do estágio 1 e as restrições de escopo C1–C4.

## Requisitos

> Estágio *document-first* de descoberta. Os requisitos são de completude e adequação do documento de seleção; **EARS não é usado** (impróprio para descoberta, conforme `settings/rules/ears-format.md`; o `CLAUDE.md` faz a lógica de pesquisa prevalecer sobre o default do framework). Os critérios de aceitação são verificáveis por inspeção do documento e da cadeia upstream.

### Requisito 1: Autoridade Upstream e Restrições Herdadas

**Objetivo:** Como pesquisador, quero a autoridade upstream e as restrições herdadas declaradas, para que a seleção derive de forma rastreável do escopo aprovado.

#### Critérios de Aceitação

1. O documento deve nomear a Especificação de Escopo do Pipeline como autoridade upstream e citar seu gate aprovado como condição de entrada.
2. O documento deve reafirmar as restrições C1–C4 como vinculantes e herdáveis.

### Requisito 2: Identificação da Capacidade e Operações Constituintes

**Objetivo:** Como pesquisador, quero a capacidade nomeada e suas operações delimitadas em nível preliminar, para que o estágio 3 saiba o que evidenciar.

#### Critérios de Aceitação

1. O documento deve nomear e caracterizar a capacidade account-balance.
2. O documento deve listar as operações constituintes (consulta/crédito/débito) em nível preliminar, marcadas como hipóteses a confirmar no estágio 3.
3. O documento deve declarar a fronteira operacional (saldo único global; escopo de sessão) e o estado de foco único da capacidade.

### Requisito 3: Justificativa de Seleção

**Objetivo:** Como pesquisador, quero a seleção justificada frente a critérios explícitos, para que a escolha seja defensável e não assumida.

#### Critérios de Aceitação

1. O documento deve declarar os critérios de seleção (acessibilidade probatória, significância de negócio, valor para exercitar o pipeline, viabilidade).
2. O documento deve reconhecer honestamente que, no PoC, a seleção é determinada (capacidade única), distinguindo o **mecanismo** de seleção do espaço de escolha.
3. O documento deve incluir nota de aplicabilidade institucional (seleção não-trivial na Fase 2).

### Requisito 4: Escopo de Evidência Downstream

**Objetivo:** Como pesquisador, quero o escopo de evidência definido, para que o estágio 3 colete o que sustenta a semântica.

#### Critérios de Aceitação

1. O documento deve priorizar as fontes primárias de evidência (`operations.cob`, `data.cob`, `main.cob`) com seus papéis.
2. O documento deve declarar o alvo de coleta de evidência (gatilho/entradas/saídas/efeitos por operação; protocolo READ/WRITE; regra do débito) com exigência de âncoras `arquivo:linhas` no estágio 3.
3. O documento deve documentar os fatores de complexidade (I/O de console, estado em memória, despacho por literais, guarda de não-negatividade) como itens de evidência, não interpretação.

### Requisito 5: Registro Inicial de Ambiguidades

**Objetivo:** Como pesquisador, quero as ambiguidades já visíveis registradas, para que sejam resolvidas por evidência e não por conveniência.

#### Critérios de Aceitação

1. O documento deve registrar as ambiguidades iniciais como itens `A-n` com descrição, o que as expõe, impacto e status bloqueante.
2. O documento deve marcar cada ambiguidade inicial como não-bloqueante ou bloqueante para o estágio 3, com justificativa.
