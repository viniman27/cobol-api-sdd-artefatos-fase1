# Documento de Requisitos — capability-selection-auth-code-generation

## Descrição do Projeto (Entrada)

Estágio 2 (Seleção) do run BAMS. Selecionar e justificar a capacidade **auth-code-generation** (`createAuthCode`) entre as candidatas; delimitá-la; registrar ambiguidades iniciais (colisão de seed; possível viés de range); e definir o escopo de evidência para o estágio 3. Herda o gate do estágio 1 e as restrições C1–C4.

## Requisitos

> Estágio *document-first* de descoberta; **sem EARS**. Afirmações preliminares. Ambiguidades `A-n`. Nível de teste.

### Requisito 1: Autoridade Upstream e Restrições Herdadas

#### Critérios de Aceitação

1. Citar o gate do estágio 1 (`pipeline-scope-bams`) e reafirmar C1–C4.
2. Situar a capacidade entre as candidatas do escopo.

### Requisito 2: Identificação da Capacidade e Operações

#### Critérios de Aceitação

1. Nomear/caracterizar **auth-code-generation**: gerar um código de autenticação de 6 caracteres hexadecimais para um participante, via `createAuthCode` (subprograma `CALL USING NewAuthCode`).
2. Listar as etapas preliminares (semear do relógio; gerar 6 dígitos a partir de `HexDigits`; retornar por `LINKAGE`).
3. Declarar a fronteira (subprograma sem estado persistente; saída = string de 6 chars) e o foco único.

### Requisito 3: Justificativa de Seleção

#### Critérios de Aceitação

1. Critérios: capacidade autocontida e **testável** (já há `createAuthCodeTest`); **evita a UI curses** (C1), sendo operacionalizável por um harness que `CALL` o subprograma; **inerentemente property-based** (propriedades: formato hex, cobertura de range).
2. Rejeição justificada das demais: gestão de participantes/telas depende da UI curses (C1); import/export/relatório são I/O de arquivo com menos regra isolável.
3. Nota de aplicabilidade institucional (RQ8) e contraste com os casos anteriores (aqui a validação é **por propriedades**, não por igualdade de valor).

### Requisito 4: Escopo de Evidência Downstream

#### Critérios de Aceitação

1. Fontes primárias: `createAuthCode.cbl` (algoritmo) e `createAuthCodeTest.cbl` (propriedades esperadas).
2. Alvo de coleta (com âncoras): conjunto de dígitos (`HexDigits`), laço de 6 posições, uso de `function random`, seed do relógio, contrato de `LINKAGE`.
3. Fatores de complexidade: não-determinismo (seed do relógio); dependência de `function random` do runtime.

### Requisito 5: Registro Inicial de Ambiguidades

#### Critérios de Aceitação

1. Registrar as ambiguidades iniciais como `A-n`.
2. Incluir, no mínimo: **A-1 colisão de seed** (chamadas no mesmo centésimo de segundo produzem o mesmo código — documentado no próprio teste); **A-2 viés de range** (a fórmula `function random(Seed)`/`function random * 16` e o dígito `Seed` não inicializado podem enviesar a distribuição — o teste checa a presença do dígito "0").
