# Documento de Requisitos — pipeline-scope-account-balance

## Introdução

Este documento define os requisitos que o artefato autoritativo do estágio 1 (Especificação de Escopo do Pipeline) deve satisfazer. Como estágio *document-first*, os requisitos são de **completude e adequação do documento de escopo**, não requisitos comportamentais de um sistema executável. EARS não é usado aqui (impróprio para o estágio de descoberta, conforme `settings/rules/ears-format.md`); os critérios de aceitação são condições verificáveis por inspeção do documento e da cadeia upstream.

## Requisitos

### Requisito 1: Identificação da Camada de Fontes

**Objetivo:** Como pesquisador, quero um inventário fundamentado dos artefatos legados em escopo, para que os estágios seguintes tenham uma base de fontes explícita e rastreável.

#### Critérios de Aceitação

1. O documento deve inventariar cada programa COBOL em escopo com arquivo, tamanho aproximado e papel de nível de inventário.
2. O documento deve registrar a ausência de copybooks e a localização do estado (WORKING-STORAGE), sem afirmações comportamentais.
3. O documento deve identificar a camada de referência Node.js e declará-la explicitamente não-autoritativa.
4. As contagens de linhas devem refletir a cópia congelada em `legacy-cobol/`, não valores herdados de material anterior.

### Requisito 2: Definição da Fronteira de Capacidade

**Objetivo:** Como pesquisador, quero fronteiras de escopo explícitas, para que a seleção de capacidade (estágio 2) opere sobre um recorte justificado.

#### Critérios de Aceitação

1. O documento deve listar as operações em escopo da capacidade account-balance.
2. O documento deve declarar capacidades e comportamentos fora de escopo com justificativa.
3. O documento deve registrar as restrições arquiteturais conhecidas no escopo (C1–C4) para herança downstream.
4. O documento deve distinguir condições de PoC das condições institucionais esperadas.

### Requisito 3: Cobertura de Estágios e Compromissos de Separação

**Objetivo:** Como pesquisador, quero um mapa de estágios e compromissos de separação, para que a disciplina metodológica seja explícita desde o início.

#### Critérios de Aceitação

1. O documento deve enumerar os oito estágios da taxonomia e quaisquer ajustes específicos desta execução.
2. O documento deve declarar os compromissos de separação estrutural (evidência/semântica/contrato/adaptador; pesquisa/framework).

### Requisito 4: Contexto de Pesquisa e Posições Metodológicas

**Objetivo:** Como pesquisador, quero o enquadramento de pesquisa e o papel do LLM declarados, para que a execução permaneça alinhada ao objetivo e às disciplinas do projeto.

#### Critérios de Aceitação

1. O documento deve declarar o objetivo de pesquisa em vocabulário de nível de teste (sem "verificável"/"preservação de semântica") e referenciar `steering/research-questions.md`.
2. O documento deve declarar as restrições do artefato legado (execução, persistência, estado).
3. O documento deve declarar o papel do LLM como assistivo e não-autoritativo, com proveniência a preservar (incluindo custo em tokens).

### Requisito 5: Cadeia de Artefatos e Critério de Conclusão de Escopo

**Objetivo:** Como pesquisador, quero a cadeia de artefatos pretendida e um gate de conclusão, para que a progressão ao estágio 2 seja condicionada e rastreável.

#### Critérios de Aceitação

1. O documento deve enumerar os diretórios de especificação a produzir, um por estágio.
2. O documento deve conter um gate de completude com condições verificáveis e uma condição de entrada explícita para o estágio 2.
3. A progressão ao estágio 2 só deve ser permitida após revisão humana com resultado Aprovar.
