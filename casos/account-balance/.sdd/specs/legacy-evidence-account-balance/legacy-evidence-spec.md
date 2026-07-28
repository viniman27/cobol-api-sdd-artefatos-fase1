# Especificação de Evidência Legada

## Propósito

Este artefato consolida a evidência observável dos três programas COBOL congelados em `legacy-cobol/` para a capacidade **account-balance**, com âncoras `arquivo:linhas`. É a base probatória para a reconstrução semântica do estágio 4. Não interpreta intenção de negócio nem nomeia regras — isso é do estágio 4.

## Disciplina de Qualidade de Evidência

- Cada afirmação é **evidência observada** (com âncora `E-n`), **inferência** (rotulada) ou **ambiguidade** (`A-n`).
- Âncoras no formato `arquivo:linhas` sobre `legacy-cobol/`. Não há uso da camada de referência Node.js neste artefato.
- Comportamento é descrito como observado; a nomeação de regras e a interpretação de intenção ficam reservadas ao estágio 4.

## Seção 1: Autoridade Upstream e Condição de Entrada

### 1.1 Autoridades Upstream e Herança de Escopo

- **Escopo do Pipeline** (`pipeline-scope-account-balance`) — gate aprovado 2026-07-20.
- **Seleção de Capacidade** (`capability-selection-account-balance`) — gate aprovado 2026-07-20; define a capacidade e o escopo de evidência.

### 1.2 Restrições Herdadas

C1 (sem identificador de conta), C2 (estado em memória), C3 (I/O de console), C4 (legado read-only) permanecem vinculantes.

## Seção 2: Evidência dos Programas-Fonte

### 2.1 Inventário e Papéis Relativos à Capacidade

| ID | Programa | Âncora | Observação |
| --- | --- | --- | --- |
| E-1 | `MainProgram` | `main.cob:22-33` | `EVALUATE USER-CHOICE` despacha 1→`'TOTAL '`, 2→`'CREDIT'`, 3→`'DEBIT '`, 4→saída via `CALL 'OperationsProgram'` |
| E-2 | `OperationsProgram` | `operations.cob:13-41` | `PROCEDURE DIVISION USING PASSED-OPERATION`; contém a lógica das três operações |
| E-3 | `DataProgram` | `data.cob:13-23` | `PROCEDURE DIVISION USING PASSED-OPERATION BALANCE`; acesso ao estado por READ/WRITE |

### 2.2 Características Estruturais

| ID | Âncora | Observação |
| --- | --- | --- |
| E-4 | `main.cob:6-7` | Estado local `USER-CHOICE PIC 9`, `CONTINUE-FLAG PIC X(3)` em WORKING-STORAGE |
| E-5 | `operations.cob:6-11` | `AMOUNT PIC 9(6)V99`; `FINAL-BALANCE PIC 9(6)V99 VALUE 1000.00`; `LINKAGE PASSED-OPERATION PIC X(6)` |
| E-6 | `data.cob:6-11` | `STORAGE-BALANCE PIC 9(6)V99 VALUE 1000.00`; `LINKAGE PASSED-OPERATION`, `BALANCE PIC 9(6)V99` |

### 2.3 Propriedade Primária

- lógica das operações e guarda de débito: `OperationsProgram` (E-2)
- estado do saldo e protocolo de acesso: `DataProgram` (E-3)
- despacho/invocação: `MainProgram` (E-1) — fora da fronteira de negócio (C3)

## Seção 3: Evidência por Ramo de Operação

| ID | Operação | Âncora | Comportamento observado |
| --- | --- | --- | --- |
| E-7 | TOTAL (consulta) | `operations.cob:16-18` | `CALL 'DataProgram' USING 'READ', FINAL-BALANCE`; `DISPLAY "Current balance: " FINAL-BALANCE` |
| E-8 | CREDIT | `operations.cob:20-26` | `ACCEPT AMOUNT`; READ; `ADD AMOUNT TO FINAL-BALANCE`; WRITE; `DISPLAY` novo saldo |
| E-9 | DEBIT (caminho aceito) | `operations.cob:28-36` | `ACCEPT AMOUNT`; READ; `IF FINAL-BALANCE >= AMOUNT` → `SUBTRACT AMOUNT FROM FINAL-BALANCE`; WRITE; `DISPLAY` |
| E-10 | DEBIT (caminho rejeitado) | `operations.cob:37-38` | `ELSE DISPLAY "Insufficient funds for this debit."` — sem WRITE, saldo inalterado |

## Seção 4: Protocolo de Acesso a Dados e Modelo de Saldo

| ID | Âncora | Comportamento observado |
| --- | --- | --- |
| E-11 | `data.cob:16-17` | READ: `IF OPERATION-TYPE = 'READ' MOVE STORAGE-BALANCE TO BALANCE` |
| E-12 | `data.cob:19-20` | WRITE: `ELSE IF OPERATION-TYPE = 'WRITE' MOVE BALANCE TO STORAGE-BALANCE` |
| E-13 | `operations.cob:8`, `data.cob:6` | Campo de saldo `PIC 9(6)V99`; máximo 999999.99; não-negativo por tipo (sem sinal) |
| E-14 | `operations.cob:8`, `data.cob:6` | Valor inicial `VALUE 1000.00` declarado nos dois programas |
| E-15 | `main.cob:24,26,28` | Literais de operação de 6 caracteres com preenchimento: `'TOTAL '`, `'CREDIT'`, `'DEBIT '` |

## Seção 5: Fatores de Complexidade e Guarda de Débito

| ID | Âncora | Comportamento observado |
| --- | --- | --- |
| E-16 | `main.cob:20`, `operations.cob:22,30` | Entrada via `ACCEPT` (console); saídas via `DISPLAY` — acoplamento de I/O de console por operação (C3) |
| E-17 | `data.cob:6` (WORKING-STORAGE; ausência de `FILE SECTION`) | Estado mantido em memória; sem persistência entre execuções (C2) |
| E-18 | `operations.cob:32` | Guarda de débito: `IF FINAL-BALANCE >= AMOUNT`. **Evidência observada**: o débito só reduz o saldo quando o valor não excede o saldo corrente; caso contrário, rejeita sem alterar o estado (E-10). *A intenção de negócio desta guarda não é afirmada aqui (estágio 4).* |

## Seção 6: Registro de Ambiguidades e Condição de Entrada do Estágio 4

### 6.1 Ambiguidades

| ID | Descrição | Âncoras | Classificação | Bloqueante? | Status |
| --- | --- | --- | --- | --- | --- |
| A-1 | Dependência READ-antes-de-computar: toda operação faz READ do saldo antes de usá-lo; a obrigatoriedade semântica dessa ordem precisa de disposição | `operations.cob:17,23,31` | evidência (padrão) + ambiguidade (obrigatoriedade) | Não | Aberta — dispor no estágio 4 |
| A-2 | Valor inicial duplicado: `VALUE 1000.00` em dois programas; como toda operação faz READ antes de usar, o valor local de `OperationsProgram` parece morto | `operations.cob:8`, `data.cob:6` | inferência (código morto) | Não | Aberta — confirmar no estágio 4 |

### 6.2 Condições de Completude

- [x] Três operações evidenciadas com âncoras (E-7–E-10) — R3
- [x] Protocolo READ/WRITE e modelo de saldo evidenciados (E-11–E-15) — R4
- [x] Programas inventariados com propriedade primária (E-1–E-6) — R2
- [x] Complexidade e guarda de débito documentadas como evidência (E-16–E-18) — R5
- [x] Ambiguidades A-1/A-2 ancoradas e avaliadas (Seção 6.1) — R6
- [x] Toda afirmação classificada como evidência/inferência/ambiguidade — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

### 6.3 Condição de Entrada do Estágio 4

O estágio 4 pode iniciar quando as condições acima valerem e nenhuma ambiguidade bloqueante impedir a reconstrução do conjunto de regras central. A-1 e A-2 são não-bloqueantes.
