# Especificação de Seleção de Capacidade

## Propósito

Este artefato seleciona e justifica a capacidade **account-balance** (gerenciamento de saldo de conta) como alvo desta execução do pipeline, delimita suas operações constituintes em nível preliminar, registra ambiguidades iniciais e define o escopo de evidência que o estágio 3 deverá coletar.

A seleção precede a coleta de evidência: as afirmações aqui são de baixo comprometimento e serão confirmadas, refinadas ou revistas nos estágios seguintes.

## Disciplina de Integridade de Seleção

- A capacidade selecionada é justificada, não assumida; fronteiras de arquivo não definem fronteiras de capacidade.
- Afirmações comportamentais permanecem preliminares (hipóteses), a serem ancoradas no estágio 3.
- Ambiguidades já visíveis são registradas (`A-n`), não resolvidas por conveniência.
- Vocabulário de nível de teste; nenhuma alegação de verificação ou preservação de semântica.

## Seção 1: Autoridade Upstream e Restrições Herdadas

### 1.1 Autoridade Upstream

- Artefato upstream: **Especificação de Escopo do Pipeline** (`pipeline-scope-account-balance`), gate aprovado em 2026-07-20.
- Condição de entrada herdada: escopo concluído — camada de fontes inventariada, fronteiras declaradas, restrições registradas.

### 1.2 Restrições Herdadas

Permanecem vinculantes e herdam para os estágios seguintes:

- **C1** — ausência de identificador de conta (modelo singleton)
- **C2** — estado em memória / sem persistência real (escopo de sessão)
- **C3** — acoplamento de I/O de console
- **C4** — legado read-only; modernização por *wrapper* (`settings/rules/legacy-code-policy.md`)

## Seção 2: Identificação da Capacidade

### 2.1 Capacidade Selecionada

**account-balance — gerenciamento de saldo de conta.**

Capacidade de negócio que mantém um saldo monetário e o expõe a três operações: consultar o valor corrente, aumentá-lo por crédito e reduzi-lo por débito sob uma regra de suficiência de fundos. É a capacidade central e única do sistema, materializada principalmente no `OperationsProgram` sobre o estado mantido pelo `DataProgram`.

### 2.2 Operações Constituintes

Em nível preliminar (a confirmar no estágio 3):

- **Consulta de saldo** — ramo `TOTAL`: lê e apresenta o saldo corrente
- **Crédito** — ramo `CREDIT`: lê, adiciona um valor e persiste o novo saldo
- **Débito** — ramo `DEBIT`: lê e, se houver fundos suficientes, subtrai e persiste; caso contrário, rejeita a operação

### 2.3 Fronteira Operacional

- a capacidade opera sobre **um único saldo global**, sem chave de conta (C1)
- o estado é **de sessão**, mantido em memória enquanto o processo vive (C2)
- o despacho entre operações (`MainProgram`, `EVALUATE`) é meio de invocação, não parte da lógica de negócio da capacidade
- a interação de console (C3) é superfície de invocação legada, fora da fronteira de negócio da capacidade

### 2.4 Estado de Foco Único

Esta execução trata **uma única capacidade**. Não há decomposição em subcapacidades concorrentes: consulta, crédito e débito são operações de uma mesma capacidade de saldo, não capacidades independentes. Coerente com a restrição do PoC (uma capacidade) e com o enquadramento confirmado com o orientador.

## Seção 3: Justificativa de Seleção

### 3.1 Critérios de Seleção

- **Acessibilidade probatória**: sistema pequeno e legível (100 linhas de COBOL, 3 programas, sem copybooks), permitindo evidência ancorada de alta qualidade
- **Significância de negócio**: operações de saldo (consulta/crédito/débito) são representativas de lógica transacional financeira, incluindo uma regra de negócio real (suficiência de fundos)
- **Valor para exercitar o pipeline**: expõe despacho, estado compartilhado, uma regra condicional e ambiguidades genuínas — suficiente para exercitar todos os oito estágios
- **Viabilidade**: comportamento reproduzível em ambiente controlado; camada de referência Node.js disponível para apoio de execução

### 3.2 Enquadramento Honesto: Seleção Determinada

No PoC a seleção é **determinada**, não uma escolha entre alternativas: o sistema tem uma só capacidade. O que esta execução exercita é o **mecanismo** de seleção e registro (identificação, justificativa, escopo de evidência, ambiguidades), não a comparação entre capacidades candidatas.

### 3.3 Contexto PoC vs. Institucional

No contexto institucional, a seleção será uma etapa não-trivial: múltiplas capacidades candidatas, critérios de priorização e recorte incremental (nunca big-bang). Nota de aplicabilidade institucional; a transferabilidade é hipótese de pesquisa (`steering/research-questions.md`, RQ8).

## Seção 4: Escopo de Evidência Downstream

### 4.1 Fontes Primárias de Evidência

Prioridade para o estágio 3:

- `operations.cob` (`OperationsProgram`) — proprietário primário da lógica das três operações e da regra de suficiência
- `data.cob` (`DataProgram`) — protocolo de acesso ao estado (READ/WRITE) e modelo do saldo
- `main.cob` (`MainProgram`) — estrutura de despacho e mapeamento escolha→operação

### 4.2 Alvo de Coleta de Evidência

O estágio 3 deve estabelecer, com âncoras `arquivo:linhas`:

- gatilho, entradas, fluxo de controle, saídas e efeitos de cada operação
- o protocolo READ/WRITE e a definição do campo de saldo (incluindo `PIC` e valor inicial)
- a estrutura de despacho e os literais de operação (`'TOTAL '`, `'CREDIT'`, `'DEBIT '`)
- a regra condicional do débito (guarda de suficiência)

### 4.3 Fatores de Complexidade

A documentar como evidência (não interpretar ainda):

- acoplamento de I/O de console por operação (C3)
- modelo de estado em memória e valor inicial (C2)
- estrutura de despacho baseada em literais de 6 caracteres com preenchimento (`'TOTAL '`, `'DEBIT '`)
- a guarda de não-negatividade no débito (regra de proteção contra saldo negativo)

## Registro de Ambiguidades (inicial)

Ambiguidades preliminares já visíveis no nível de seleção, a serem ancoradas e dispostas nos estágios 3–4:

| ID | Descrição | Exposta por | Impacto | Bloqueante? |
| --- | --- | --- | --- | --- |
| A-1 | Dependência READ-antes-de-computar: toda operação parece depender de um READ prévio para obter o saldo corrente antes de computar/apresentar; a obrigatoriedade semântica dessa ordem precisa de confirmação | Padrão observável em `operations.cob` (`CALL 'DataProgram' USING 'READ'` antes de cada uso) | Semântica das operações (estágio 4); mapeamento de estado no adaptador (estágio 7) | Não (progressão cautelosa) |
| A-2 | Valor inicial compartilhado/duplicado: `1000.00` é declarado tanto em `OperationsProgram` (`FINAL-BALANCE`) quanto em `DataProgram` (`STORAGE-BALANCE`); qual é autoritativo e se o valor local é morto (sempre sobrescrito por READ) é ambíguo | Declarações `VALUE 1000.00` em `operations.cob` e `data.cob` | Caracterização do valor inicial na fronteira canônica (estágio 5) | Não (progressão cautelosa) |

Nenhuma ambiguidade é bloqueante para o estágio 3: ambas são questões a **resolver por evidência**, e a coleta de evidência é justamente o próximo passo.

## Gate de Completude e Condição de Entrada do Estágio 3

- [x] Capacidade nomeada, caracterizada e de foco único (Seção 2) — R2
- [x] Autoridade upstream e restrições herdadas declaradas (Seção 1) — R1
- [x] Justificativa de seleção explícita, com enquadramento honesto e nota institucional (Seção 3) — R3
- [x] Escopo e alvo de evidência definidos para o estágio 3 (Seção 4) — R4
- [x] Ambiguidades iniciais registradas (A-1, A-2) — R5
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 3**: gate aprovado e registrado em `spec.json`. **Satisfeita.**
