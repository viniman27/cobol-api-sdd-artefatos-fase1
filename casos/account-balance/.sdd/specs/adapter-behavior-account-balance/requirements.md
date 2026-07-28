# Documento de Requisitos — adapter-behavior-account-balance

## Descrição do Projeto (Entrada)

Estágio 7 do pipeline (Comportamento do Adaptador). Especificar como o contrato de API (estágio 6) se conecta ao comportamento legado sem reinterpretá-lo: estratégia de adaptação por *wrapper* sobre o núcleo COBOL não modificado (bind Node→COBOL), mapeamento de cada operação do contrato ao comportamento legado (com pontos de aplicação de `R-1`), modelo de estado/sessão, comportamento de erro e de borda (falha do legado vs. rejeição de negócio vs. erro de validação), e as notas de implementação (não-autoritativas). O legado é read-only; a suíte de testes deve ser fraseada contra o contrato (transferível). Herda a autoridade do gate aprovado do estágio 6.

## Requisitos

> Estágio de adaptação: **EARS apropriado** para expectativas de comportamento do adaptador (`ears-format.md`). O adaptador realiza o contrato; não o reinterpreta. Legado **read-only** (`legacy-code-policy.md`): o núcleo COBOL não é modificado; regras executam no legado via *wrapper*. Vocabulário de nível de teste.

### Requisito 1: Autoridade Upstream e Integridade do Adaptador

**Objetivo:** Como pesquisador, quero o adaptador subordinado ao contrato, para que a semântica não seja redefinida na implementação.

#### Critérios de Aceitação

1. O documento deve citar o gate aprovado do estágio 6 e as decisões `D-1`/`D-2`/`D-3` como vinculantes.
2. O adaptador não deve reinterpretar o contrato; qualquer desvio necessário deve ser escalado como revisão upstream ou registrado como `D-n`.
3. O documento deve declarar que o núcleo COBOL é read-only (nenhuma modificação de código-fonte legado).

### Requisito 2: Estratégia de Adaptação

**Objetivo:** Como pesquisador, quero a estratégia de *wrapper* declarada, para que as regras executem no legado, não reimplementadas.

#### Critérios de Aceitação

1. O documento deve declarar a estratégia de *wrapper* sobre o núcleo COBOL não modificado (bind Node→COBOL).
2. O documento deve declarar a autoridade semântica: em dúvidas de implementação, prevalecem os artefatos upstream.
3. Onde preparação de ambiente for necessária (popular estado, harness, binding), deve ser distinguida de modificação de código.

### Requisito 3: Mapeamentos de Comportamento por Operação

**Objetivo:** Como pesquisador, quero cada operação do contrato mapeada ao legado, para preservar fidelidade.

#### Critérios de Aceitação

1. Quando `GET /balance` é invocado, o adaptador deve executar o ramo TOTAL do legado e retornar o saldo corrente.
2. Quando `POST /balance/credit` é invocado com valor válido, o adaptador deve executar o ramo CREDIT (READ→ADD→WRITE) e retornar o novo saldo.
3. Quando `POST /balance/debit` é invocado e o saldo é suficiente, o adaptador deve executar o ramo DEBIT aceito (guarda `R-1` no legado) e retornar `DebitAccepted`.
4. Se o débito excede o saldo, então o adaptador deve retornar `DebitRejected` refletindo a rejeição do legado, sem alterar o estado.

### Requisito 4: Modelo de Estado e Sessão

**Objetivo:** Como pesquisador, quero o estado do adaptador alinhado ao escopo canônico, para fidelidade de sessão.

#### Critérios de Aceitação

1. O adaptador deve realizar o escopo de sessão (C2): estado em memória do legado durante a sessão, sem persistência entre execuções.
2. O documento deve descrever a inicialização do saldo consistente com o valor inicial autoritativo do `DataProgram` (disposição A-2).

### Requisito 5: Comportamento de Erro e de Borda

**Objetivo:** Como consumidor, quero erros e resultados de negócio distinguidos, conforme a estratégia do contrato.

#### Critérios de Aceitação

1. Quando a entrada falha na validação de esquema, o adaptador deve retornar 400 `ValidationError` sem invocar o legado.
2. Quando o débito é rejeitado pela regra do legado, o adaptador deve retornar 200 `DebitRejected` (resultado de negócio, não erro) — `D-3`.
3. Se o núcleo legado/binding está indisponível, então o adaptador deve retornar um erro de integração controlado, distinto da rejeição de negócio.
4. O adaptador não deve mascarar silenciosamente defeitos do legado; qualquer resposta deliberada a um defeito deve ser registrada como `D-n` (`legacy-code-policy.md`).

### Requisito 6: Notas de Implementação e Suíte Transferível

**Objetivo:** Como pesquisador, quero as notas de implementação e a base de testes definidas, para o estágio 8.

#### Critérios de Aceitação

1. O documento deve conter notas de implementação (tecnologia, estrutura em camadas) marcadas como não-autoritativas.
2. O documento deve exigir que a suíte de testes seja fraseada contra a superfície do contrato (transferível a uma futura reimplementação atrás da mesma API).

### Requisito 7: Gate e Condição de Entrada do Estágio 8

**Objetivo:** Como pesquisador, quero um gate de adaptação, para que a validação derive de comportamento estável.

#### Critérios de Aceitação

1. O documento deve conter condições de completude cobrindo mapeamentos, estado, erros/borda e ausência de reinterpretação do contrato.
2. O documento deve declarar a condição de entrada do estágio 8, com mapeamentos suficientes para derivar cenários.
