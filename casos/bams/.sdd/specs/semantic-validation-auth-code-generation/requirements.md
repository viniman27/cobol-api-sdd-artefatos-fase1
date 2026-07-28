# Documento de Requisitos — semantic-validation-auth-code-generation

## Descrição do Projeto (Entrada)

Estágio 8 (Validação) do run BAMS. Produzir o **plano** (`semantic-validation-spec.md`) e o **relatório** (`validation-report.md`), separados. Este caso é **inerentemente property-based**: derivar cenários/propriedades `V-n` ancorados (contrato/`R-n`/`E-n`), executar contra o **COBOL real** (harness que `CALL createAuthCode`), avaliar consistência em vocabulário de nível de teste, e registrar divergências (`DIV-n`) — incl. a confirmação empírica esperada da **colisão de seed** (A-1) e a observação da **cobertura do range** (A-2). Herda os gates 6–7.

## Requisitos

> Estágio de validação: **EARS/propriedades** para os cenários. **Vocabulário nível-teste obrigatório**. Plano e relatório separados. Cada `V-n` deriva de upstream e nomeia oráculo.

### Requisito 1: Autoridade Upstream e Integridade da Validação

#### Critérios de Aceitação

1. Citar os gates 6–7 e o escopo.
2. Cada `V-n` deriva de contrato/`R-n`/`E-n`; conclusões nível-teste.

### Requisito 2: Inventário de Oráculos

#### Critérios de Aceitação

1. Oráculo primário: **execução do COBOL real** via harness (`CALL createAuthCode`).

### Requisito 3: Cenários e Propriedades (V-n)

#### Critérios de Aceitação

1. **V-1 (formato)**: para uma massa de códigos gerados, todos devem casar `^[0-9A-F]{6}$` (R-1/R-2).
2. **V-2 (cobertura do range, P2)**: sobre uma massa suficiente, todos os 16 dígitos hex devem aparecer (observação de A-2).
3. **V-3 (unicidade/colisão, A-1)**: gerações em rápida sucessão (mesmo centésimo de segundo) devem ser observadas quanto a **colisão** (códigos idênticos) — candidato a `DIV-n`.

### Requisito 4: Cobertura

#### Critérios de Aceitação

1. Declarar propriedades exercitadas (formato, cobertura, unicidade) e limitações; a distribuição uniforme não é garantida (D-1).

### Requisito 5: Protocolo e Expansão Exploratória

#### Critérios de Aceitação

1. Ambiente (harness + COBOL); geração em massa; registro.
2. Fuzz property-based sobre o `openapi.yaml`; RESTler quando houver .NET; achados de legado → política de defeitos.

### Requisito 6: Relatório

#### Critérios de Aceitação

1. Resultados por `V-n` (esperado/observado).
2. Registro `DIV-n` com origem e disposição.
3. Conformidade escopada, nível-teste.

### Requisito 7: Gate e Estado Final

#### Critérios de Aceitação

1. Cobertura, divergências e limitações explícitas.
2. Nenhuma alegação além da evidência; divergências de legado roteadas.
