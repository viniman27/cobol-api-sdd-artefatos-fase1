# Pesquisa e Decisões de Design — legacy-evidence-account-balance

## Sumário

- **Estágio**: 3 — Evidência Legada
- **Escopo de descoberta**: **full** / reverse engineering document-first sobre `legacy-cobol/` (3 programas, 100 linhas).
- **Achados-chave** (com âncoras; consolidação completa é do artefato de impl):
  - a lógica das três operações está em `operations.cob:16-40`; o estado, em `data.cob`
  - o saldo é `PIC 9(6)V99` com `VALUE 1000.00`, declarado em `operations.cob:8` e `data.cob:6`
  - a guarda de débito `IF FINAL-BALANCE >= AMOUNT` está em `operations.cob:32` (evidência; intenção de negócio reservada ao estágio 4)

## Registro de Pesquisa

### Tópico 1: `MainProgram` (`main.cob`) — despacho

- **Fontes**: `legacy-cobol/main.cob`.
- **Achados (âncoras)**: `WORKING-STORAGE` com `USER-CHOICE PIC 9` e `CONTINUE-FLAG` (`main.cob:6-7`); laço `PERFORM UNTIL` com menu (`main.cob:11-19`); `ACCEPT USER-CHOICE` (`main.cob:20`); `EVALUATE` mapeando 1→`CALL 'OperationsProgram' USING 'TOTAL '`, 2→`'CREDIT'`, 3→`'DEBIT '`, 4→saída (`main.cob:22-33`).
- **Implicações**: despacho por literais de 6 caracteres com preenchimento (`'TOTAL '`, `'DEBIT '`); superfície de console (C3). Alimenta o R4 (despacho) e o R2.

### Tópico 2: `OperationsProgram` (`operations.cob`) — lógica das operações

- **Fontes**: `legacy-cobol/operations.cob`.
- **Achados (âncoras)**:
  - dados: `AMOUNT PIC 9(6)V99`, `FINAL-BALANCE PIC 9(6)V99 VALUE 1000.00` (`operations.cob:6-8`); `LINKAGE PASSED-OPERATION PIC X(6)` (`operations.cob:11`)
  - `TOTAL`: `CALL 'DataProgram' USING 'READ', FINAL-BALANCE` + `DISPLAY` (`operations.cob:16-18`)
  - `CREDIT`: `ACCEPT AMOUNT`, READ, `ADD AMOUNT TO FINAL-BALANCE`, WRITE, `DISPLAY` (`operations.cob:20-26`)
  - `DEBIT`: `ACCEPT AMOUNT`, READ, `IF FINAL-BALANCE >= AMOUNT` → `SUBTRACT` + WRITE + `DISPLAY`; `ELSE` → `DISPLAY "Insufficient funds..."` (`operations.cob:28-39`)
- **Implicações**: proprietário primário das três operações e da guarda de débito. Alimenta R3 e R5.

### Tópico 3: `DataProgram` (`data.cob`) — estado e protocolo

- **Fontes**: `legacy-cobol/data.cob`.
- **Achados (âncoras)**: `STORAGE-BALANCE PIC 9(6)V99 VALUE 1000.00` (`data.cob:6`); `LINKAGE PASSED-OPERATION`, `BALANCE` (`data.cob:10-11`); `READ` → `MOVE STORAGE-BALANCE TO BALANCE` (`data.cob:16-17`); `WRITE` → `MOVE BALANCE TO STORAGE-BALANCE` (`data.cob:19-20`).
- **Implicações**: estado singleton em memória (C1, C2); protocolo READ/WRITE por `LINKAGE`. Alimenta R4.

### Tópico 4: Ambiguidades herdadas, agora ancoradas

- **A-1 (READ-antes-de-computar)**: cada operação faz `CALL 'DataProgram' USING 'READ'` antes de usar `FINAL-BALANCE` (`operations.cob:17,23,31`). Evidência confirma o padrão; a *obrigatoriedade semântica* permanece a dispor no estágio 4.
- **A-2 (valor inicial duplicado)**: `VALUE 1000.00` em `operations.cob:8` e `data.cob:6`. Como `TOTAL`/`CREDIT`/`DEBIT` sempre fazem READ antes de usar, o valor local de `operations.cob` parece morto — inferência a confirmar no estágio 4.
- **Implicações**: ambas permanecem não-bloqueantes; disposição no estágio 4.

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
| --- | --- | --- | --- | --- |
| Documento de evidência por programa + por operação, com registro de ambiguidades | Seções: autoridade, programas, operações, dados, complexidade, ambiguidades, gate | Rastreabilidade E-n; separa evidência de interpretação | Volume de âncoras a manter | Escolhida |
| Sumário narrativo | Texto corrido | Rápido | Perde âncoras e classificação | Rejeitada |

## Decisões de Design

### Decisão: Regra de débito documentada como evidência, não interpretação

- **Contexto**: a guarda `IF FINAL-BALANCE >= AMOUNT` (`operations.cob:32`) é tentadora de rotular como "overdraft protection".
- **Escolha**: documentar apenas o comportamento observável (rejeita débito quando o valor excede o saldo), sem nomear a intenção de negócio.
- **Justificativa**: evidência antes de interpretação; a nomeação da regra (`R-n`) é do estágio 4.

### Decisão: Numeração de evidência `E-n` por âncora

- **Contexto**: sustentar rastreabilidade downstream.
- **Escolha**: cada item de evidência recebe `E-n` com âncora `arquivo:linhas`; itens da referência Node.js, se usados, marcados e com peso menor.
- **Justificativa**: `traceability.md` (âncoras e identificadores estáveis).

## Riscos e Mitigações

- Interpretar comportamento no estágio de evidência — Mitigação: classificação estrita evidência/inferência/ambiguidade.
- Dupla atribuição de comportamento entre programas — Mitigação: declaração de propriedade primária (R2).
- Elevar A-2 (código morto) a fato — Mitigação: rotular como inferência, dispor no estágio 4.

## Referências

- `steering/pipeline.md`; `steering/glossary.md`
- `settings/rules/design-discovery-full.md` — descoberta full
- `settings/rules/traceability.md` — âncoras e `E-n`
- `settings/rules/ambiguity-management.md` — A-1, A-2
