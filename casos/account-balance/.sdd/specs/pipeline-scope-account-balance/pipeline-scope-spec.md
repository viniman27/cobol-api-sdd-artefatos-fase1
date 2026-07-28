# Especificação de Escopo do Pipeline

## Propósito

Este artefato delimita a execução do pipeline de modernização para a capacidade **account-balance** (gerenciamento de saldo de conta) sobre o sistema COBOL público `cobol-accounting-system`, congelado em `legacy-cobol/`.

Ele define quais artefatos legados estão em escopo, quais fronteiras de capacidade governam a execução e sob qual enquadramento de pesquisa o restante do pipeline opera. É a primeira etapa do pipeline de oito estágios e serve de autoridade de escopo para todos os estágios seguintes. Não seleciona a capacidade em detalhe (estágio 2), não interpreta comportamento (estágios 3–4) e não decide interface (estágios 6 em diante).

## Disciplina de Integridade de Escopo

- Este artefato apenas delimita a execução; a seleção justificada da capacidade é do estágio 2 e a interpretação de comportamento é dos estágios 3–4.
- O inventário de fontes é observacional: nomes, papéis e tamanho aproximado. Afirmações comportamentais fortes ficam para o estágio de evidência.
- Toda fronteira distingue explicitamente as condições da prova de conceito (PoC) das condições institucionais esperadas.
- Vocabulário de nível de teste: esta execução fala em *confiança comportamental baseada em testes* e *conformidade a contrato para cenários validados*, nunca em "verificação" ou "preservação de semântica" como garantia (ver `settings/rules/validation-principles.md`).

## Seção 1: Identificação da Camada de Fontes

### 1.1 Programas COBOL Legados

Entrada legada congelada em `legacy-cobol/`, composta por três programas COBOL, sem copybooks, totalizando 100 linhas de código-fonte COBOL.

| Programa | Arquivo | Linhas | Papel aparente (nível de inventário) |
| --- | --- | --- | --- |
| `MainProgram` | `main.cob` | 36 | Laço de menu interativo; despacho da operação escolhida |
| `OperationsProgram` | `operations.cob` | 41 | Lógica das operações de saldo (consulta, crédito, débito) |
| `DataProgram` | `data.cob` | 23 | Acesso ao estado do saldo em memória (READ/WRITE) |

**Tamanho do sistema da PoC**: **~192 linhas** = 100 (COBOL, tabela acima) + 91 (módulos de referência Node.js, fonte, sem testes). O `wc -l` mede 191; a diferença de 1 vem de uma última linha sem `newline` final. A divergência frente a valores anteriores ("102" na tese, "100" só do COBOL) está reconciliada em `research.md`. Nota de integridade: o legado sob estudo é o COBOL (100 linhas); as 192 incluem a camada de referência não-autoritativa.

Observações de inventário (não comportamentais):

- não há copybooks nem `FILE SECTION`; o estado reside em `WORKING-STORAGE`
- a comunicação entre programas ocorre por `CALL ... USING` com `LINKAGE SECTION`
- o despacho de operação em `MainProgram` usa `EVALUATE` sobre a escolha do usuário

A caracterização detalhada de entradas, saídas, regras e efeitos observáveis é responsabilidade do estágio 3 (Evidência Legada) e não deve ser antecipada aqui.

### 1.2 Camada de Referência

Existe uma implementação Node.js em `cobol-accounting-system/node-accounting-app/`, com módulos `main.js`, `operations.js`, `data.js` e testes.

Papel e restrição:

- é **camada de referência não-autoritativa**: pode apoiar execução, comparação e preparação de ambiente
- **não** é autoridade semântica; a autoridade flui apenas pela cadeia de especificações
- qualquer uso dela em validação é rotulado como âncora de camada de referência, com peso probatório menor que o COBOL

## Seção 2: Fronteira de Capacidade

### 2.1 Operações em Escopo

A capacidade `account-balance` abrange três operações observáveis no `OperationsProgram`:

- **Consulta de saldo** (ramo `TOTAL`)
- **Crédito** (ramo `CREDIT`)
- **Débito** (ramo `DEBIT`), incluindo a regra de proteção contra saldo negativo

Estas três operações são o alvo da modernização orientada a API desta execução.

### 2.2 Capacidades Fora de Escopo

- o laço de menu e a interação de console do `MainProgram` (superfície de interação legada que não sobrevive à modernização; suas restrições de ordenação, se relevantes, são tratadas como evidência)
- qualquer capacidade de negócio além de consulta/crédito/débito de um único saldo
- múltiplas contas, autenticação, extrato, histórico de transações — inexistentes no sistema
- persistência real e concorrência (o estado é em memória, por processo)

### 2.3 Escopo PoC vs. Institucional

- **PoC (esta execução)**: sistema pequeno, três programas, uma capacidade, estado em memória, execução de processo único. Serve para exercitar e refinar o pipeline em ambiente controlado.
- **Institucional (Fase 2, fora desta execução)**: escala real, múltiplos programas e copybooks, múltiplas capacidades, persistência e dependências complexas, avaliação com especialistas de domínio e concordância entre avaliadores.
- Nota de aplicabilidade institucional: a transferabilidade dos resultados do PoC para o contexto institucional é uma hipótese de pesquisa (ver `steering/research-questions.md`, RQ8), não uma consequência automática.

### 2.4 Restrições Arquiteturais Conhecidas no Escopo

Restrições já visíveis no nível de inventário, que herdam para os estágios seguintes e devem ser reafirmadas enquanto vincularem:

- **C1 — Ausência de identificador de conta**: o estado de saldo é um valor único global (`DataProgram`), sem chave de conta. O modelo é singleton. Terá impacto transversal na fronteira canônica (estágio 5) e no contrato (estágio 6).
- **C2 — Estado em memória / sem persistência real**: o saldo vive em `WORKING-STORAGE`, perdido ao fim do processo. Define o escopo de sessão da capacidade.
- **C3 — Acoplamento de I/O de console**: entradas e saídas por `ACCEPT`/`DISPLAY`. A superfície de console não é modernizada, mas suas eventuais restrições de ordenação são evidência a documentar.
- **C4 — Legado read-only**: o código COBOL não é modificado por esta execução; a modernização adiciona um *wrapper* por cima (`settings/rules/legacy-code-policy.md`). Defeitos encontrados são reportados, não corrigidos silenciosamente.

## Seção 3: Mapa de Estágios do Pipeline

### 3.1 Estágios de Artefato de Especificação

Esta execução segue a taxonomia de oito estágios (ver `steering/pipeline.md`):

1. Escopo do Pipeline (este artefato)
2. Seleção de Capacidade
3. Evidência Legada
4. Semântica da Capacidade
5. Fronteira Canônica de Dados
6. Contrato de API (OpenAPI)
7. Comportamento do Adaptador
8. Validação Semântica (plano + relatório)

Sem ajustes específicos de execução nesta rodada: a sequência completa é percorrida um estágio por vez, e dentro de cada estágio o ciclo `requirements → design → tasks → impl` com aprovação humana por fase.

### 3.2 Compromissos de Separação Estrutural

Esta execução compromete-se a preservar:

- evidência (estágio 3) separada de semântica (estágio 4)
- semântica separada de fronteira canônica (estágio 5)
- fronteira canônica separada de contrato (estágio 6)
- contrato separado de comportamento do adaptador (estágio 7)
- artefatos de pesquisa separados de metadados de framework
- código gerado (camada de referência/adaptador) subordinado à cadeia de especificações

## Seção 4: Contexto de Pesquisa

### 4.1 Objetivo de Pesquisa

Esta execução serve ao objetivo de avaliar a utilidade de uma abordagem incremental, apoiada por especificações, para migração de COBOL, em que capacidades legadas selecionadas são expostas por contratos de API derivados e exercitadas por suítes de teste derivadas — fornecendo confiança comportamental baseada em testes para uma futura reimplementação, sem alegar preservação formal de semântica.

As questões de pesquisa que operacionalizam o objetivo estão em `steering/research-questions.md` (RQ0 guarda-chuva; RQ1–RQ8 atreladas aos estágios). Esta execução visa produzir a cadeia de artefatos que dá base empírica a essas questões na reescrita da qualificação.

### 4.2 Restrições do Artefato Legado

- execução interativa orientada a console
- comportamento de processo único no PoC
- modelo de persistência/estado simplificado (em memória) frente a ambientes COBOL corporativos
- o legado é fonte de evidência e alvo de rastreabilidade, não modelo de arquitetura-alvo

### 4.3 Declaração do Papel do LLM

- LLMs assistem extração e estruturação; **não** são oráculos semânticos ou de validação autoritativos (`settings/rules/ai-assistance.md`)
- toda saída de LLM torna-se autoritativa apenas após revisão humana no gate da fase/estágio
- proveniência a preservar por estágio: ferramenta/modelo, data aproximada, artefatos de entrada, profundidade da intervenção humana e, quando disponível, custo em tokens (limitação reconhecida do primeiro PoC)

## Seção 5: Cadeia de Artefatos e Conclusão de Escopo

### 5.1 Cadeia de Artefatos Pretendida

Diretórios de especificação a produzir, um por estágio, em `.sdd/specs/`:

- `pipeline-scope-account-balance` (este)
- `capability-selection-account-balance`
- `legacy-evidence-account-balance`
- `capability-semantics-account-balance`
- `canonical-data-boundary-account-balance`
- `api-contract-account-balance`
- `adapter-behavior-account-balance`
- `semantic-validation-account-balance`

### 5.2 Gate de Conclusão de Escopo

O escopo está concluído quando a camada de fontes está inventariada, as fronteiras estão declaradas e justificadas, as restrições conhecidas estão registradas para herança e as divergências PoC vs. institucional estão anotadas.

## Gate de Completude e Condição de Entrada do Estágio 2

- [x] Camada de fontes inventariada com papéis atribuídos (Seção 1) — R1
- [x] Fronteiras em escopo e fora de escopo declaradas e justificadas (Seção 2) — R2
- [x] Restrições conhecidas (C1–C4) registradas para herança downstream (Seção 2.4) — R2
- [x] Cobertura de estágios e compromissos de separação (Seção 3) — R3
- [x] Contexto de pesquisa e papel do LLM declarados (Seção 4) — R4
- [x] Cadeia de artefatos e condição de entrada do estágio 2 (Seção 5) — R5
- [x] Divergências PoC vs. institucional anotadas (Seção 2.3)
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 2**: gate aprovado e registrado em `spec.json`. **Satisfeita.**
