# Especificação de Semântica da Capacidade

## Propósito

Este artefato reconstrói a semântica estruturada da capacidade **account-balance** a partir da evidência ancorada do estágio 3. É a autoridade semântica da capacidade e a base para a fronteira canônica (estágio 5). Cada afirmação cita `E-n` ou é rotulada como inferência.

## Disciplina de Integridade Semântica

- Cada afirmação semântica cita evidência (`E-n`) ou é inferência rotulada com justificativa.
- Regras são nomeadas (`R-n`); downstream referencia regras, não prosa.
- Ambiguidades são dispostas explicitamente (Seção 5), nunca absorvidas silenciosamente.
- Sem vocabulário de interface/transporte/implementação. Vocabulário de nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

### 1.1 Autoridade Upstream

- **Evidência Legada** (`legacy-evidence-account-balance`) — gate aprovado 2026-07-20; fonte das âncoras `E-n`.

### 1.2 Restrições Herdadas

C1 (sem identificador de conta), C2 (estado em memória/sessão), C3 (I/O de console), C4 (legado read-only) permanecem vinculantes.

## Seção 2: Modelo Semântico das Operações

### 2.1 Consulta de Saldo

- **Propósito**: expor o saldo corrente (E-7).
- **Entradas**: nenhuma (além da seleção da operação).
- **Pré-condição**: saldo corrente disponível via READ (E-11; disposição A-1).
- **Comportamento**: lê o saldo do estado e o apresenta (E-7).
- **Pós-condição**: saldo inalterado.
- **Saída**: valor do saldo corrente.
- **Efeitos**: nenhum efeito sobre o estado.

### 2.2 Crédito

- **Propósito**: aumentar o saldo por um valor informado (E-8).
- **Entradas**: valor de crédito (monetário, não-negativo por tipo — E-13).
- **Pré-condição**: saldo corrente lido (E-11; A-1).
- **Comportamento**: soma o valor ao saldo e persiste (E-8).
- **Pós-condição**: saldo = saldo anterior + valor.
- **Saída**: novo saldo.
- **Efeitos**: escrita do novo saldo no estado (E-12).

### 2.3 Débito

- **Propósito**: reduzir o saldo por um valor informado, sob a regra `R-1` (E-9, E-10).
- **Entradas**: valor de débito (monetário, não-negativo por tipo — E-13).
- **Pré-condição**: saldo corrente lido (E-11; A-1).
- **Comportamento**: se `R-1` satisfeita, subtrai e persiste (E-9); senão, rejeita sem alterar o estado (E-10).
- **Pós-condição (aceito)**: saldo = saldo anterior − valor.
- **Pós-condição (rejeitado)**: saldo inalterado.
- **Saída**: novo saldo (aceito) ou indicação de rejeição.
- **Efeitos**: escrita no estado apenas no caminho aceito.

### 2.4 Modelo de Despacho

O despacho por seleção (E-1) é meio de invocação; não faz parte da semântica de negócio da capacidade.

## Seção 3: Regras Nomeadas

### 3.1 R-1 — Proteção contra Saldo Negativo

- **Enunciado**: um débito só é aplicado se o valor não exceder o saldo corrente; caso contrário, é rejeitado sem alterar o estado.
- **Resultado aceito** (regra satisfeita): saldo reduzido pelo valor; novo saldo persistido (E-9).
- **Resultado rejeitado** (regra não satisfeita): operação recusada; saldo inalterado; mensagem de fundos insuficientes (E-10).
- **Escopo**: aplica-se somente ao débito; crédito e consulta não a invocam.
- **Evidência**: E-18 (`operations.cob:32`, guarda `IF FINAL-BALANCE >= AMOUNT`), E-10 (caminho de rejeição).
- **Nota**: interpretação ancorada na evidência; não importa premissas bancárias externas.

## Seção 4: Semântica dos Dados

### 4.1 Conceito de Saldo

Valor monetário único que representa o saldo corrente da conta. Tipo observado `PIC 9(6)V99` (E-13): não-negativo por tipo, duas casas decimais, máximo 999999.99.

### 4.2 Modelo de Identidade

Singleton: um único saldo global, sem chave de conta (C1). Não há noção de múltiplas contas.

### 4.3 Escopo de Estado e Persistência

Estado de sessão em memória (C2); sem persistência entre execuções. O `DataProgram` é o detentor do estado (E-3, E-11, E-12).

### 4.4 Valor Inicial

Saldo inicial 1000.00, com autoridade em `DataProgram.STORAGE-BALANCE` (E-14; disposição A-2). O valor local de `OperationsProgram` não é semanticamente autoritativo.

### 4.5 Protocolo de Acesso como Pré-condição

Toda operação opera sobre o saldo corrente obtido por READ antes de computar (E-11; disposição A-1). Esta é uma pré-condição semântica das três operações.

## Seção 5: Disposição de Ambiguidades

### 5.1 A-1 — READ-antes-de-computar

- **Disposição**: adotada como **pré-condição semântica** — as operações operam sobre o saldo lido do estado, não sobre um valor local.
- **Interpretação adotada**: a ordem READ→computa(→WRITE) é semântica, não incidental.
- **Gatilho de revisão**: evidência de uso do saldo sem READ prévio.
- **Status**: disposta (permanece registrada).

### 5.2 A-2 — Valor inicial duplicado

- **Disposição**: `DataProgram` é a **autoridade** do valor inicial; o `FINAL-BALANCE` local de `OperationsProgram` é **código morto** (sempre sobrescrito por READ).
- **Interpretação adotada**: inferência forte, sustentada por E-7–E-9 e pela disposição de A-1.
- **Gatilho de revisão**: caminho que use `FINAL-BALANCE` antes de um READ.
- **Status**: disposta (inferência).

## Seção 6: Gate de Completude e Condição de Entrada do Estágio 5

### 6.1 Condições de Completude

- [x] Três operações modeladas com pré/pós-condições e efeitos (Seção 2) — R2
- [x] `R-1` nomeada com resultados aceito/rejeitado e evidência (Seção 3) — R3
- [x] Semântica de dados definida: conceito, identidade, escopo, persistência, valor inicial (Seção 4) — R4
- [x] A-1 e A-2 dispostas (Seção 5) — R5
- [x] Autoridade upstream e disciplina de citação declaradas (Seção 1 + Disciplina) — R1
- [x] Nenhum vocabulário de interface/implementação presente — R1

### 6.2 Condição de Integridade Semântica

- [x] Claims amostrados resolvem para `E-n` ou carregam rótulo de inferência (verificação de rastreabilidade)

### 6.3 Condição de Entrada do Estágio 5

- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

O estágio 5 pode iniciar: condições satisfeitas e revisão humana aprovada. Sem ambiguidade bloqueante remanescente.
