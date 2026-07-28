# Documento de Requisitos — capability-semantics-account-balance

## Descrição do Projeto (Entrada)

Estágio 4 do pipeline (Semântica da Capacidade). Reconstruir a semântica estruturada da capacidade account-balance a partir da evidência ancorada do estágio 3: modelo semântico de cada operação (propósito, pré/pós-condições, invariantes, efeitos), regras nomeadas (`R-n`, incluindo a regra de proteção contra saldo negativo), semântica dos dados (conceito de saldo, identidade, escopo de estado, persistência, valor inicial) e a disposição explícita das ambiguidades A-1 e A-2. Cada afirmação semântica cita evidência `E-n` ou é rotulada como inferência. Herda a autoridade do gate aprovado do estágio 3.

## Requisitos

> Estágio *document-first* de reconstrução semântica. **EARS não é usado** (documentos amplos de semântica são onde `ears-format.md` desaconselha EARS). Cada afirmação cita `E-n` ou é rotulada como inferência. Sem vocabulário de interface, transporte ou implementação (reservado aos estágios 5–6). Vocabulário de nível de teste.

### Requisito 1: Autoridade Upstream e Integridade Semântica

**Objetivo:** Como pesquisador, quero a autoridade upstream e a disciplina semântica declaradas, para que a semântica seja rastreável à evidência.

#### Critérios de Aceitação

1. O documento deve citar o gate aprovado do estágio 3 como condição de entrada e reafirmar C1–C4.
2. Cada afirmação semântica deve citar `E-n` ou ser rotulada como inferência com justificativa.
3. O documento não deve conter vocabulário de interface/transporte/implementação.

### Requisito 2: Modelo Semântico das Operações

**Objetivo:** Como pesquisador, quero cada operação modelada semanticamente, para sustentar a fronteira canônica e o contrato.

#### Critérios de Aceitação

1. O documento deve modelar consulta, crédito e débito com propósito, entradas (significado), pré-condições, comportamento, pós-condições, saídas e efeitos.
2. Cada elemento do modelo deve citar `E-n`.
3. O documento deve descrever o modelo de despacho de operação enquanto relevante à semântica.

### Requisito 3: Regras Semânticas Nomeadas

**Objetivo:** Como pesquisador, quero as regras de negócio nomeadas, para que downstream referencie regras, não prosa.

#### Critérios de Aceitação

1. O documento deve nomear a regra de proteção contra saldo negativo (`R-n`) com enunciado, resultado aceito, resultado rejeitado, escopo e evidência (`E-18`, `E-10`).
2. O documento deve nomear quaisquer outras regras semânticas que a evidência sustente.

### Requisito 4: Semântica dos Dados

**Objetivo:** Como pesquisador, quero o significado dos dados do saldo estabelecido, para sustentar os tipos canônicos (estágio 5).

#### Critérios de Aceitação

1. O documento deve definir o conceito de saldo, o modelo de identidade (singleton, sem chave — C1), o escopo de estado (sessão — C2) e a semântica de persistência.
2. O documento deve caracterizar o valor inicial com base na evidência (`E-14`) e na disposição de A-2.
3. O documento deve declarar o protocolo de acesso como pré-condição semântica (READ antes de computar), conforme a disposição de A-1.

### Requisito 5: Disposição de Ambiguidades

**Objetivo:** Como pesquisador, quero A-1 e A-2 dispostas explicitamente, para que nenhuma incerteza seja absorvida silenciosamente.

#### Critérios de Aceitação

1. O documento deve dispor A-1 (READ-antes-de-computar) com a interpretação adotada e o gatilho de revisão.
2. O documento deve dispor A-2 (valor inicial duplicado/código morto) com a interpretação adotada e o gatilho de revisão.

### Requisito 6: Gate e Condição de Entrada do Estágio 5

**Objetivo:** Como pesquisador, quero um gate semântico, para que a fronteira canônica só derive de semântica estável.

#### Critérios de Aceitação

1. O documento deve conter condições de completude verificáveis cobrindo operações, regras, semântica dos dados e disposição de ambiguidades.
2. O documento deve declarar a condição de entrada do estágio 5, com verificação de rastreabilidade `E-n` por amostragem.
