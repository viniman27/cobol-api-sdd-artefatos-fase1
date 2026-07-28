# Especificação de Seleção de Capacidade — Auth Code Generation

## Propósito

Seleciona e justifica a capacidade **auth-code-generation** (`createAuthCode`) como alvo do run BAMS, delimita-a, registra ambiguidades iniciais e define o escopo de evidência para o estágio 3.

## Disciplina de Integridade de Seleção

- Capacidade justificada, não assumida; afirmações preliminares; ambiguidades `A-n`; nível de teste.

## Seção 1: Autoridade Upstream e Restrições Herdadas

### 1.1 Autoridade Upstream

- **Escopo do Pipeline — BAMS** (`pipeline-scope-bams`), gate aprovado 2026-07-21.

### 1.2 Restrições Herdadas

- **C1** UI curses (`SCREEN SECTION` no principal) · **C2** persistência em arquivo · **C3** subprogramas via `CALL USING` · **C4** legado read-only.

## Seção 2: Identificação da Capacidade

### 2.1 Capacidade Selecionada

**auth-code-generation — geração de código de autenticação.** Gera um código de 6 caracteres hexadecimais para um participante, materializado no subprograma `createAuthCode` (`createAuthCode.cbl`), invocado por `CALL 'createAuthCode' USING <NewAuthCode>`.

### 2.2 Etapas Constituintes (preliminar)

- semear a partir do relógio (`ACCEPT ... FROM TIME`)
- gerar 6 dígitos escolhidos de `HexDigits "0123456789ABCDEF"` via `function random`
- retornar o código por `LINKAGE` (`NewAuthCode pic x(6)`)

### 2.3 Fronteira Operacional

- subprograma **sem estado persistente**; entrada = nenhuma (além da chamada); saída = string de 6 chars
- não depende da UI curses (C1) nem de arquivos (C2) — é dirigível por um harness que o `CALL`
- foco único (uma capacidade)

### 2.4 Estado de Foco Único

Uma única capacidade; as etapas são de uma mesma geração de código, não capacidades independentes.

## Seção 3: Justificativa de Seleção

### 3.1 Critérios

- **Autocontida e testável**: o repo já traz `createAuthCodeTest.cbl` com propriedades esperadas.
- **Evita a UI curses (C1)**: operacionalizável por um harness que `CALL` o subprograma — ao contrário das capacidades de tela.
- **Inerentemente property-based**: a corretude é expressa por **propriedades** (formato hex; cobertura do range), não por um valor único — exercita diretamente o mecanismo de property-based testing/fuzzing central à pesquisa.
- **Regra + quirk reais**: algoritmo de geração + um comportamento não-óbvio (colisão de seed) para o estágio 8.

### 3.2 Rejeição Justificada das Demais

- **Gestão de participantes (telas)**: depende da UI curses (C1) — difícil de operacionalizar por stdin.
- **Import/Export/Relatório**: I/O de arquivo com menos regra de negócio isolável.

### 3.3 Contraste e Nota Institucional

Diferente dos casos anteriores (validação por **igualdade de valor**: saldo, folha), aqui a validação é **por propriedades** (o código não tem um "valor esperado" único). Isso amplia a base empírica com o mecanismo de fuzzing/property-based. Nota de aplicabilidade institucional (RQ8): geração de credenciais é recorrente em sistemas reais.

## Seção 4: Escopo de Evidência Downstream

### 4.1 Fontes Primárias

- `createAuthCode.cbl` (algoritmo) · `createAuthCodeTest.cbl` (propriedades esperadas)

### 4.2 Alvo de Coleta

Com âncoras: `HexDigits`, laço de 6 posições, `function random`, seed do relógio, contrato de `LINKAGE`.

### 4.3 Fatores de Complexidade

- **não-determinismo** (seed do relógio); dependência do `function random` do runtime; ausência de entrada além da chamada.

## Registro de Ambiguidades (inicial)

| ID | Descrição | Exposta por | Impacto | Bloqueante? |
| --- | --- | --- | --- | --- |
| A-1 | Colisão de seed: chamadas no mesmo centésimo de segundo produzem o **mesmo** código (seed de `ACCEPT ... FROM TIME`) | `createAuthCode.cbl` (seed) + comentário do `createAuthCodeTest.cbl` | Semântica de unicidade (estágio 4); achado de property-based (estágio 8) | Não |
| A-2 | Viés de range: `function random(Seed)` com `Seed` não inicializado + `function random * 16` podem enviesar a distribuição dos 16 dígitos | `createAuthCode.cbl` | Propriedade de cobertura (estágio 4); achado de fuzzing (estágio 8) | Não |

Nenhuma é bloqueante para o estágio 3.

## Gate de Completude e Condição de Entrada do Estágio 3

- [x] Capacidade nomeada, caracterizada e de foco único (Seção 2) — R2
- [x] Autoridade upstream e restrições herdadas (Seção 1) — R1
- [x] Justificativa + rejeição das demais + nota institucional (Seção 3) — R3
- [x] Escopo e alvo de evidência para o estágio 3 (Seção 4) — R4
- [x] Ambiguidades iniciais registradas (A-1, A-2) — R5
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-21)

**Condição de entrada do estágio 3**: gate aprovado e registrado em `spec.json`. **Satisfeita.**
