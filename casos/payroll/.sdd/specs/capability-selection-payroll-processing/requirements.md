# Documento de Requisitos — capability-selection-payroll-processing

## Descrição do Projeto (Entrada)

Estágio 2 (Seleção de Capacidade) do run Payroll. Selecionar e justificar a capacidade **payroll-processing** (cálculo de folha) entre as candidatas mapeadas no escopo; delimitar suas operações; registrar ambiguidades iniciais (notadamente a ausência de guarda contra net negativo); e definir o escopo de evidência para o estágio 3. Herda a autoridade do gate do estágio 1 e as restrições C1–C4.

## Requisitos

> Estágio *document-first* de descoberta; **sem EARS**. Afirmações comportamentais são preliminares (hipóteses a confirmar no estágio 3). Ambiguidades registradas como `A-n`. Vocabulário de nível de teste.

### Requisito 1: Autoridade Upstream e Restrições Herdadas

**Objetivo:** Como pesquisador, quero a seleção derivada do escopo aprovado, de forma rastreável.

#### Critérios de Aceitação

1. O documento deve citar o gate do estágio 1 (`pipeline-scope-payroll`) e reafirmar C1–C4.
2. O documento deve situar a capacidade selecionada entre as candidatas do escopo.

### Requisito 2: Identificação da Capacidade e Operações

**Objetivo:** Como pesquisador, quero a capacidade nomeada e delimitada, para orientar a evidência do estágio 3.

#### Critérios de Aceitação

1. O documento deve nomear e caracterizar **payroll-processing** (cálculo de folha a partir de dados de um funcionário existente, com persistência do registro).
2. O documento deve listar as operações/etapas preliminares (verificar funcionário; coletar entradas; calcular overtime/gross/tax/net; persistir; apresentar), marcadas como hipóteses.
3. O documento deve declarar a fronteira operacional (uma capacidade; depende de dados de funcionário existente; persistência em `payroll.dat`) e o foco único.

### Requisito 3: Justificativa de Seleção

**Objetivo:** Como pesquisador, quero a seleção justificada frente a critérios explícitos.

#### Critérios de Aceitação

1. O documento deve declarar os critérios (regra de negócio real e não-trivial; acessibilidade probatória; valor para exercitar o pipeline; viabilidade de operacionalização via wrapper).
2. O documento deve contrastar honestamente com o account-balance (aqui a seleção é **entre várias** capacidades — mais próxima do institucional) e incluir nota de aplicabilidade institucional.
3. O documento deve justificar por que **não** selecionar as demais (autenticação = meio de acesso; employee-management com stubs; reports com stubs).

### Requisito 4: Escopo de Evidência Downstream

**Objetivo:** Como pesquisador, quero o escopo de evidência definido para o estágio 3.

#### Critérios de Aceitação

1. O documento deve priorizar as fontes primárias (`CALCULATE-PAYROLL`, `PAYROLL-PROCESSING`, `CHECK-EMPLOYEE-EXISTS`, `SAVE-PAYROLL-RECORD`) com âncoras.
2. O documento deve declarar o alvo de coleta (fórmulas, taxas, entradas/saídas, pré-condição de funcionário existente, persistência) com exigência de âncoras `arquivo:linhas`.
3. O documento deve documentar os fatores de complexidade (I/O de console; dependência de arquivo; ausência de validações) como itens de evidência.

### Requisito 5: Registro Inicial de Ambiguidades

**Objetivo:** Como pesquisador, quero as ambiguidades já visíveis registradas.

#### Critérios de Aceitação

1. O documento deve registrar as ambiguidades iniciais como `A-n` com descrição, o que as expõe, impacto e status bloqueante.
2. O documento deve incluir, no mínimo, o candidato: **ausência de guarda contra net negativo** (se deductions > gross − tax) e a **ausência de validação de entradas** (ex.: dias > 31).
