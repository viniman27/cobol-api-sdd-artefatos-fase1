# Documento de Requisitos — pipeline-scope-bams

## Descrição do Projeto (Entrada)

Estágio 1 (Escopo) do run **BAMS** (BarnCamp Attendee Management System, COBOL/GnuCOBOL), congelado em `casos/bams/legacy-cobol/`. Sistema de gestão de participantes de evento (~1105 linhas, 6 programas + 9 copybooks, sem CICS). Delimitar a fonte, as capacidades candidatas, as restrições (notadamente a **UI curses** do programa principal) e o enquadramento de pesquisa. A seleção da capacidade única é do estágio 2.

## Requisitos

> Estágio *document-first* de descoberta; **sem EARS**. Critérios verificáveis por inspeção do documento e do fonte congelado.

### Requisito 1: Identificação da Camada de Fontes

#### Critérios de Aceitação

1. O documento deve inventariar os 6 programas `.cbl` (`bams`, `ImportAttendees`, `ExportAttendees`, `BarnCampReport`, `createAuthCode`, `createAuthCodeTest`) e os 9 copybooks `.cpy` (dados `DD-*` e telas `SC-*`), com tamanho/papel de inventário.
2. O documento deve registrar as características estruturais (uso de **copybooks**; `SCREEN SECTION` no principal; subprogramas via `CALL USING`), sem afirmações comportamentais.
3. As contagens de linhas devem refletir a cópia congelada.

### Requisito 2: Fronteira de Capacidade

#### Critérios de Aceitação

1. O documento deve enumerar as capacidades candidatas (gestão de participantes via telas; import/export; relatório; **geração de auth code**).
2. O documento deve declarar o fora de escopo (a UI curses do `bams.cbl` como superfície de interação; `createAuthCodeTest` é teste, não capacidade).
3. O documento deve registrar as restrições conhecidas (**C1 UI curses** — difícil de dirigir por stdin; C2 persistência em arquivo de participantes; C3 subprogramas via `CALL`; **C4 legado read-only**), para herança downstream.
4. O documento deve distinguir PoC de condições institucionais.

### Requisito 3: Cobertura de Estágios e Separação

#### Critérios de Aceitação

1. Enumerar os oito estágios da taxonomia.
2. Declarar os compromissos de separação e o legado read-only.

### Requisito 4: Contexto de Pesquisa e Papel do LLM

#### Critérios de Aceitação

1. Declarar o objetivo em vocabulário de nível de teste e o papel deste run como **3º caso empírico** (domínio novo + capacidade inerentemente property-based), referenciando `steering/research-questions.md`.
2. Declarar as restrições do legado (UI curses; subprogramas; GnuCOBOL).
3. Declarar o papel assistivo/não-autoritativo do LLM e a proveniência (incl. custo em tokens).

### Requisito 5: Cadeia de Artefatos e Conclusão de Escopo

#### Critérios de Aceitação

1. Enumerar os diretórios de especificação a produzir.
2. Conter um gate de completude com condição de entrada do estágio 2.
3. Progressão só após revisão humana Aprovar.
