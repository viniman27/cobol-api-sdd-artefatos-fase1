# Documento de Requisitos — pipeline-scope-payroll

## Descrição do Projeto (Entrada)

Estágio 1 do pipeline (Escopo) para o **Payroll Management System** (COBOL, ~727 linhas, sem CICS), congelado em `payroll/legacy-cobol/`. Delimitar a fonte legada, as fronteiras de capacidade (o sistema tem múltiplas capacidades candidatas: autenticação, gestão de funcionários, processamento de folha, relatórios), o enquadramento de pesquisa e a cadeia de artefatos, herdando a metodologia do framework v2. A seleção da capacidade única do run é do estágio 2.

## Requisitos

> Estágio *document-first* de descoberta. Requisitos de completude do documento de escopo; **sem EARS** (`ears-format.md`). Critérios verificáveis por inspeção do documento e do fonte congelado.

### Requisito 1: Identificação da Camada de Fontes

**Objetivo:** Como pesquisador, quero um inventário fundamentado da fonte Payroll, para dar base rastreável aos estágios seguintes.

#### Critérios de Aceitação

1. O documento deve inventariar `payroll.cbl` e `enhanced_modules.cbl` com tamanho e papel de inventário, e os arquivos de dados (`employee.dat`, `payroll.dat`, `reports.txt`).
2. O documento deve registrar as características estruturais (programa único com PROCEDURE em parágrafos; `FILE SECTION` LINE SEQUENTIAL; sem CICS/copybooks), sem afirmações comportamentais.
3. As contagens de linhas devem refletir a cópia congelada em `payroll/legacy-cobol/`.

### Requisito 2: Fronteira de Capacidade

**Objetivo:** Como pesquisador, quero as capacidades candidatas mapeadas e a fronteira do run declarada, para que o estágio 2 selecione uma capacidade justificadamente.

#### Critérios de Aceitação

1. O documento deve enumerar as capacidades candidatas observadas (autenticação; gestão de funcionários; processamento de folha; relatórios) em nível de inventário.
2. O documento deve declarar o que fica fora de escopo (ex.: parágrafos marcados "under development": update/delete de funcionário, top-5, department-summary).
3. O documento deve registrar as restrições arquiteturais conhecidas (ex.: credenciais hardcoded; persistência em arquivos flat; acoplamento de I/O de console; legado read-only) para herança downstream.
4. O documento deve distinguir condições de PoC das condições institucionais esperadas.

### Requisito 3: Cobertura de Estágios e Compromissos de Separação

**Objetivo:** Como pesquisador, quero o mapa de estágios e os compromissos de separação declarados.

#### Critérios de Aceitação

1. O documento deve enumerar os oito estágios da taxonomia.
2. O documento deve declarar os compromissos de separação (evidência/semântica/contrato/adaptador; pesquisa/framework) e o legado read-only.

### Requisito 4: Contexto de Pesquisa e Papel do LLM

**Objetivo:** Como pesquisador, quero o enquadramento de pesquisa e o papel do LLM declarados.

#### Critérios de Aceitação

1. O documento deve declarar o objetivo em vocabulário de nível de teste e o papel deste run como **2º caso empírico** (contraste com account-balance), referenciando `steering/research-questions.md`.
2. O documento deve declarar as restrições do artefato legado (execução interativa, arquivos flat, processo único).
3. O documento deve declarar o papel assistivo e não-autoritativo do LLM e a proveniência a preservar (incl. custo em tokens).

### Requisito 5: Cadeia de Artefatos e Conclusão de Escopo

**Objetivo:** Como pesquisador, quero a cadeia de artefatos pretendida e um gate de conclusão.

#### Critérios de Aceitação

1. O documento deve enumerar os diretórios de especificação a produzir, um por estágio.
2. O documento deve conter um gate de completude com condições verificáveis e condição de entrada do estágio 2.
3. A progressão ao estágio 2 só deve ser permitida após revisão humana com resultado Aprovar.
