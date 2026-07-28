# Especificação de Escopo do Pipeline — BAMS

## Propósito

Delimita a execução do pipeline sobre o **BAMS — BarnCamp Attendee Management System** (COBOL/GnuCOBOL), congelado em `casos/bams/legacy-cobol/`. Terceiro caso empírico (domínio de gestão de participantes/segurança; estrutura com copybooks). Autoridade de escopo para os estágios seguintes; a seleção da capacidade é do estágio 2.

## Disciplina de Integridade de Escopo

- Delimita a execução; não seleciona a capacidade (estágio 2) nem interpreta comportamento (estágios 3–4).
- Inventário observacional; achados são candidatos. PoC vs. institucional distinguidos. Vocabulário de nível de teste.

## Seção 1: Identificação da Camada de Fontes

### 1.1 Programas e Copybooks

Entrada legada congelada, **~1105 linhas** COBOL, formato livre, **sem CICS**; compila em GnuCOBOL (`cobc -x -free -std=default`).

| Item | Arquivo | Papel (inventário) |
| --- | --- | --- |
| `bams` | `bams.cbl` (465 l.) | Programa principal (Welcome Desk), **UI curses** (`SCREEN SECTION`) |
| Import | `ImportAttendees.cbl` | Importa participantes |
| Export | `ExportAttendees.cbl` | Exporta participantes |
| Relatório | `BarnCampReport.cbl` | Relatório de participantes |
| **Auth code** | `createAuthCode.cbl` (27 l.) | Subprograma: gera código de autenticação de 6 dígitos hex (`CALL USING`) |
| Teste | `createAuthCodeTest.cbl` | Teste do createAuthCode (não é capacidade) |

Copybooks: dados `DD-Attendee`/`DD-CommandKeys`/`DD-HlEvent`/`DD-ScreenHeader`; telas `SC-HomeScreen`/`SC-ListScreen`/`SC-ViewScreen`/`SC-EditScreen`/`SC-SearchScreen`.

Observações (não comportamentais): uso de **copybooks** (estrutura mais rica que os casos anteriores); o principal usa `SCREEN SECTION`; subprogramas invocados por `CALL USING`. Sem camada de referência.

## Seção 2: Fronteira de Capacidade

### 2.1 Capacidades Candidatas (panorama)

| Capacidade | Âncora | Observação |
| --- | --- | --- |
| Gestão de participantes (telas) | `bams.cbl` | CRUD via UI curses |
| Import / Export | `ImportAttendees.cbl` / `ExportAttendees.cbl` | I/O de arquivo |
| Relatório | `BarnCampReport.cbl` | agregação/saída |
| **Geração de auth code** | `createAuthCode.cbl` | subprograma autocontido; candidato natural |

### 2.2 Fora de Escopo

- a UI curses do `bams.cbl` (superfície de interação, não capacidade de negócio)
- `createAuthCodeTest.cbl` (é teste, não capacidade)
- capacidades não selecionadas no estágio 2

### 2.3 Escopo PoC vs. Institucional

- **PoC**: sistema de evento pequeno; persistência em arquivo; UI curses.
- **Institucional**: escala real, integração (o BAMS já integra com o CLAMS na nuvem), autenticação robusta — nota de aplicabilidade (RQ8).

### 2.4 Restrições Arquiteturais Conhecidas

- **C1 — UI curses (`SCREEN SECTION`)**: o `bams.cbl` é orientado a tela; **difícil de dirigir por stdin**. Impacta a operacionalização (estágios 7–8) das capacidades de tela → favorece selecionar o subprograma `createAuthCode`, dirigível por um harness que o `CALL`.
- **C2 — Persistência em arquivo** de participantes.
- **C3 — Subprogramas via `CALL USING`** (contrato interno por LINKAGE).
- **C4 — Legado read-only**: o COBOL não é modificado; harness/wrapper por cima (`settings/rules/legacy-code-policy.md`).

## Seção 3: Mapa de Estágios do Pipeline

### 3.1 Estágios

1. Escopo (este) · 2. Seleção · 3. Evidência · 4. Semântica · 5. Fronteira Canônica · 6. Contrato (OpenAPI) · 7. Adaptador · 8. Validação. Percorridos um a um, ciclo interno `requirements → design → tasks → impl` com aprovação por fase.

### 3.2 Compromissos de Separação

Evidência/semântica/contrato/adaptador separados; pesquisa/framework separados; código gerado subordinado às specs; legado read-only.

## Seção 4: Contexto de Pesquisa

### 4.1 Objetivo e Papel do Run

Terceiro caso empírico: domínio novo (gestão de evento/segurança) e capacidade **inerentemente property-based** (geração de código com propriedades: hex, cobertura de range) — permite exercitar diretamente o mecanismo de **property-based testing/fuzzing** central à pesquisa. Objetivo em vocabulário de nível de teste; RQs em `steering/research-questions.md` (alimenta RQ4, RQ8).

### 4.2 Restrições do Artefato Legado

- UI curses no principal; subprogramas por `CALL`; GnuCOBOL; sem camada de referência.

### 4.3 Papel do LLM

- assistivo/não-autoritativo (`ai-assistance.md`); autoritativo só após revisão no gate; proveniência a preservar (incl. custo em tokens).

## Seção 5: Cadeia de Artefatos e Conclusão de Escopo

### 5.1 Cadeia Pretendida

`pipeline-scope-bams` (este) → `capability-selection-*` → `legacy-evidence-*` → `capability-semantics-*` → `canonical-data-boundary-*` → `api-contract-*` → `adapter-behavior-*` → `semantic-validation-*` (sufixo = capacidade do estágio 2, provável `auth-code-generation`).

### 5.2 Gate de Conclusão de Escopo

Concluído quando fontes inventariadas, capacidades candidatas mapeadas, restrições (incl. C1) registradas e divergências PoC vs. institucional anotadas.

## Gate de Completude e Condição de Entrada do Estágio 2

- [x] Fonte inventariada (programas + copybooks) (Seção 1) — R1
- [x] Capacidades candidatas e fora-de-escopo (Seção 2) — R2
- [x] Restrições C1–C4 registradas (Seção 2.4) — R2
- [x] Cobertura de estágios e separações (Seção 3) — R3
- [x] Contexto de pesquisa e LLM (Seção 4) — R4
- [x] Cadeia de artefatos e condição de entrada do estágio 2 (Seção 5) — R5
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-21)

**Condição de entrada do estágio 2**: gate aprovado e registrado em `spec.json`. **Satisfeita.**
