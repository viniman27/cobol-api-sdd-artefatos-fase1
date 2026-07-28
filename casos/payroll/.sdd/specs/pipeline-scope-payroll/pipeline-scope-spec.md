# Especificação de Escopo do Pipeline — Payroll

## Propósito

Este artefato delimita a execução do pipeline de modernização sobre o **Payroll Management System** (COBOL), congelado em `payroll/legacy-cobol/`. É o segundo caso empírico da pesquisa (contraste com o account-balance): um sistema multi-capacidade, mais rico. Serve de autoridade de escopo para os estágios seguintes; a seleção da capacidade única do run é do estágio 2.

## Disciplina de Integridade de Escopo

- Delimita a execução; não seleciona a capacidade (estágio 2) nem interpreta comportamento (estágios 3–4).
- Inventário observacional; achados são **candidatos**, não afirmações.
- Distingue PoC de condições institucionais.
- Vocabulário de nível de teste (sem "verificação"/"preservação de semântica").

## Seção 1: Identificação da Camada de Fontes

### 1.1 Programas e Dados

Entrada legada congelada em `payroll/legacy-cobol/`, **727 linhas** COBOL (formato fixo, sem CICS, sem copybooks).

| Item | Arquivo | Linhas/Tipo | Papel (inventário) |
| --- | --- | --- | --- |
| `PAYROLL-MANAGEMENT-SYSTEM` | `payroll.cbl` | 638 | Programa principal: login, menus, módulos |
| Módulos auxiliares | `enhanced_modules.cbl` | 89 | Rotinas auxiliares |
| Dados de funcionários | `employee.dat` | LINE SEQUENTIAL | Registros de funcionário |
| Dados de folha | `payroll.dat` | LINE SEQUENTIAL | Registros de folha calculada |
| Relatórios | `reports.txt` | LINE SEQUENTIAL | Saída de relatório |

Observações (não comportamentais):

- programa único com PROCEDURE em parágrafos (`PERFORM`/`EVALUATE`); `FILE-CONTROL` com 3 arquivos LINE SEQUENTIAL (`payroll.cbl:8-14`)
- sem copybooks, sem CICS; formato fixo (compila com `cobc -x`)
- **não há camada de referência** (diferente do account-balance)

### 1.2 Camada de Referência

Ausente neste run. A validação (estágio 8) usará execução direta do COBOL via wrapper.

## Seção 2: Fronteira de Capacidade

### 2.1 Capacidades Candidatas (panorama)

| Capacidade | Âncora | Observação |
| --- | --- | --- |
| Autenticação | `payroll.cbl:108-123` | login com credenciais hardcoded (`admin`/`payroll123`) |
| Gestão de funcionários | `payroll.cbl:155-409` | add, search (ID/nome), list; update/delete = stubs |
| **Processamento de folha** | `payroll.cbl:411-500` | cálculo (overtime, gross, tax 10%, net) + persistência |
| Relatórios | `payroll.cbl:502-638` | relatório mensal, holerite; top-5/dept-summary = stubs |

O estágio 2 selecionará **uma** capacidade. Candidata natural: **processamento de folha** (regra de negócio real de 4 partes).

### 2.2 Fora de Escopo

- parágrafos "under development": `UPDATE-EMPLOYEE`/`DELETE-EMPLOYEE` (`:369-387`), `TOP-EMPLOYEES-REPORT`/`DEPARTMENT-SUMMARY` (`:624-638`)
- qualquer capacidade não selecionada no estágio 2 (fora do run corrente)

### 2.3 Escopo PoC vs. Institucional

- **PoC**: sistema pequeno, arquivos flat, processo único, credenciais hardcoded.
- **Institucional**: escala real, persistência robusta, autenticação real, múltiplas capacidades — nota de aplicabilidade (RQ8).

### 2.4 Restrições Arquiteturais Conhecidas

- **C1 — Credenciais hardcoded**: `admin`/`payroll123` (`payroll.cbl:88-89`). Não é modelo de autenticação a modernizar; é meio de acesso do PoC.
- **C2 — Persistência em arquivos flat**: `employee.dat`/`payroll.dat` (LINE SEQUENTIAL). Estado persiste entre execuções (diferente do account-balance em memória).
- **C3 — Acoplamento de I/O de console**: `ACCEPT`/`DISPLAY`; navegação por menus aninhados.
- **C4 — Legado read-only**: o COBOL não é modificado; modernização por *wrapper* (`settings/rules/legacy-code-policy.md`).

## Seção 3: Mapa de Estágios do Pipeline

### 3.1 Estágios

1. Escopo (este) · 2. Seleção de Capacidade · 3. Evidência Legada · 4. Semântica · 5. Fronteira Canônica · 6. Contrato de API (OpenAPI) · 7. Comportamento do Adaptador · 8. Validação Semântica.

Percorridos um a um, com ciclo interno `requirements → design → tasks → impl` e aprovação por fase.

### 3.2 Compromissos de Separação

Evidência/semântica/contrato/adaptador separados; pesquisa/framework separados; código gerado subordinado à cadeia de especificações; legado read-only.

## Seção 4: Contexto de Pesquisa

### 4.1 Objetivo e Papel do Run

Segundo caso empírico da pesquisa: aplicar o pipeline a um sistema COBOL mais rico para contrastar com o account-balance e fortalecer a base da qualificação. Objetivo em vocabulário de nível de teste; RQs em `steering/research-questions.md` (o contraste alimenta RQ2, RQ8).

### 4.2 Restrições do Artefato Legado

- execução interativa (login + menus); processo único; persistência em arquivos flat.

### 4.3 Papel do LLM

- assistivo e não-autoritativo (`ai-assistance.md`); saída autoritativa só após revisão no gate; proveniência a preservar (ferramenta, data, intervenção humana, custo em tokens).

## Seção 5: Cadeia de Artefatos e Conclusão de Escopo

### 5.1 Cadeia Pretendida

`pipeline-scope-payroll` (este) → `capability-selection-*` → `legacy-evidence-*` → `capability-semantics-*` → `canonical-data-boundary-*` → `api-contract-*` → `adapter-behavior-*` → `semantic-validation-*` (sufixo = capacidade selecionada no estágio 2).

### 5.2 Gate de Conclusão de Escopo

Concluído quando fontes inventariadas, capacidades candidatas mapeadas, restrições registradas e divergências PoC vs. institucional anotadas.

## Gate de Completude e Condição de Entrada do Estágio 2

- [x] Fonte inventariada com papéis (Seção 1) — R1
- [x] Capacidades candidatas e fora-de-escopo declarados (Seção 2) — R2
- [x] Restrições C1–C4 registradas para herança (Seção 2.4) — R2
- [x] Cobertura de estágios e separações (Seção 3) — R3
- [x] Contexto de pesquisa e papel do LLM (Seção 4) — R4
- [x] Cadeia de artefatos e condição de entrada do estágio 2 (Seção 5) — R5
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 2**: gate aprovado e registrado em `spec.json`. **Satisfeita.**
