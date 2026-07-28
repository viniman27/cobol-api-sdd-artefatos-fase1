# Documento de Requisitos — legacy-evidence-auth-code-generation

## Descrição do Projeto (Entrada)

Estágio 3 (Evidência) do run BAMS. Consolidar a evidência observável da capacidade **auth-code-generation** a partir de `createAuthCode.cbl` e `createAuthCodeTest.cbl`, com âncoras, distinguindo evidência/inferência/ambiguidade. Cobrir: contrato de `LINKAGE`; conjunto de dígitos hex; laço de 6 posições; uso de `function random`; seed do relógio; e as **propriedades esperadas** (formato hex; cobertura do range) documentadas no teste. Ancorar A-1 (colisão de seed) e A-2 (viés de range). Herda os gates 1–2.

## Requisitos

> Estágio *document-first* de reverse engineering; **sem EARS**. Cada afirmação é evidência (`E-n`, com âncora), inferência (rotulada) ou ambiguidade (`A-n`). Nível de teste.

### Requisito 1: Autoridade Upstream e Disciplina de Evidência

#### Critérios de Aceitação

1. Citar os gates 1–2 e reafirmar C1–C4.
2. Classificar cada afirmação; evidência com âncora `arquivo:linhas`.

### Requisito 2: Evidência de Estrutura e Contrato

#### Critérios de Aceitação

1. Evidenciar o contrato do subprograma: `LINKAGE NewAuthCode pic x(6)`; `PROCEDURE DIVISION USING NewAuthCode`; `GOBACK` (âncoras).
2. Evidenciar os dados locais (`HexDigits`, `DecimalDigit`, `CurrentDigit`, `CurrentTime`/`Seed`).

### Requisito 3: Evidência do Algoritmo

#### Critérios de Aceitação

1. Evidenciar: `ACCEPT CurrentTime FROM TIME` (seed); `COMPUTE DecimalDigit = FUNCTION RANDOM(Seed)`; o laço de 6 posições com `FUNCTION RANDOM * 16` e `MOVE HexDigits(DecimalDigit+1:1) TO NewAuthCode(CurrentDigit:1)` (âncoras).
2. Evidenciar que o conjunto de saída é `"0123456789ABCDEF"` (16 dígitos hex).

### Requisito 4: Evidência de Propriedades Esperadas (do teste)

#### Critérios de Aceitação

1. Evidenciar as propriedades do `createAuthCodeTest.cbl`: (a) o código gerado é **hex válido** (classe `HexNumber` 0–9/A–F); (b) o dígito **"0" deve ser alcançável** (cobertura do range).
2. Evidenciar o comentário do teste que documenta a **colisão de seed** (espera a mudança do tick do relógio para garantir seed único).

### Requisito 5: Fatores de Complexidade e Candidatos a Achado

#### Critérios de Aceitação

1. Documentar o **não-determinismo** (seed do relógio) e a dependência de `FUNCTION RANDOM` do runtime, como evidência.
2. Documentar, como comportamento observável (sem afirmar intenção): a **colisão de seed** e o possível **viés de range** (`Seed` não inicializado na primeira chamada de `RANDOM`).

### Requisito 6: Registro de Ambiguidades e Condição de Entrada do Estágio 4

#### Critérios de Aceitação

1. Ancorar A-1 (colisão de seed) e A-2 (viés de range); status bloqueante.
2. Registrar novas ambiguidades; gate com condição de entrada do estágio 4.
