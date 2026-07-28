# Especificação de Evidência Legada — Auth Code Generation

## Propósito

Consolida a evidência observável da capacidade **auth-code-generation** em `createAuthCode.cbl` e `createAuthCodeTest.cbl` (congelados em `casos/bams/legacy-cobol/`), com âncoras. Base para a semântica do estágio 4. Não interpreta intenção.

## Disciplina de Qualidade de Evidência

- Cada afirmação é **evidência observada** (`E-n`), **inferência** (rotulada) ou **ambiguidade** (`A-n`). Âncoras sobre os fontes; sem camada de referência.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Escopo — BAMS** e **Seleção — auth-code-generation**, gates aprovados 2026-07-21.
- Restrições: C1 (UI curses), C2 (persistência em arquivo), C3 (subprogramas `CALL`), C4 (read-only).

## Seção 2: Estrutura e Contrato

| ID | Âncora | Evidência |
| --- | --- | --- |
| E-1 | `createAuthCode.cbl:14-15` | Contrato: `LINKAGE 01 NewAuthCode pic x(6)` (saída de 6 caracteres) |
| E-2 | `:17`, `:25` | `PROCEDURE DIVISION USING NewAuthCode`; `GOBACK` (subprograma, C3) |
| E-3 | `:6-12` | Dados locais: `CurrentTime`/`Seed` (`9(4)`), `DecimalDigit 99`, `CurrentDigit 9`, `HexDigits x(16) "0123456789ABCDEF"` |

## Seção 3: Algoritmo

| ID | Âncora | Comportamento observado |
| --- | --- | --- |
| E-4 | `:18` | `ACCEPT CurrentTime FROM TIME` — o seed provém do relógio |
| E-5 | `:19` | `COMPUTE DecimalDigit = FUNCTION RANDOM(Seed)` — semeia o gerador com `Seed` |
| E-6 | `:20-24` | Laço `PERFORM WITH TEST AFTER VARYING CurrentDigit FROM 1 BY 1 UNTIL = 6` (6 posições) |
| E-7 | `:22` | `COMPUTE DecimalDigit = (FUNCTION RANDOM * 16)` — índice em 0..15 |
| E-8 | `:23` | `MOVE HexDigits(DecimalDigit + 1:1) TO NewAuthCode(CurrentDigit:1)` — cada posição recebe um dígito hex |

Conjunto de saída: `"0123456789ABCDEF"` (16 dígitos, E-3).

## Seção 4: Propriedades Esperadas (do teste)

| ID | Âncora | Propriedade |
| --- | --- | --- |
| E-9 | `createAuthCodeTest.cbl:7-9`, `createAuthCodeTest.cbl:23-29` (classe `HexNumber`; Teste 1) | **P1**: o código gerado é **hex válido** (0–9/A–F) |
| E-10 | `createAuthCodeTest.cbl:31-55` (Teste 2; 20 códigos × 6 dígitos = 120 sorteios) | **P2**: o dígito **"0" deve ser alcançável** (senão "range bias in formula") |
| E-11 | `createAuthCodeTest.cbl:32-34`, `createAuthCodeTest.cbl:40-43` (comentário do Teste 2 e laço de espera do tique) | O teste **espera a mudança do tick do relógio** entre chamadas para garantir seed único — documenta a colisão de seed |

## Seção 5: Fatores de Complexidade e Candidatos a Achado

| ID | Âncora | Comportamento observado |
| --- | --- | --- |
| E-12 | `:18-19` | **Não-determinismo**: saída depende do relógio + `FUNCTION RANDOM` do runtime |
| E-13 | `:19` | Na 1ª chamada, `FUNCTION RANDOM(Seed)` usa `Seed` (parte de `CurrentTime`); a inicialização de `Seed` e a distribuição resultante são candidatas a **viés de range** (P2) — *comportamento observável; intenção não afirmada* |
| E-14 | `:18`, E-11 | **Colisão de seed**: chamadas no mesmo centésimo de segundo tendem a produzir o **mesmo** código (seed idêntico) |

## Seção 6: Registro de Ambiguidades e Condição de Entrada do Estágio 4

### 6.1 Ambiguidades

| ID | Descrição | Âncoras | Classificação | Bloqueante? | Status |
| --- | --- | --- | --- | --- | --- |
| A-1 | Colisão de seed: mesmo centésimo → mesmo código | `:18`, E-11/E-14 | evidência (padrão) + ambiguidade (unicidade) | Não | Aberta — dispor no estágio 4 |
| A-2 | Viés de range: `Seed`/`FUNCTION RANDOM` podem enviesar a distribuição dos 16 dígitos | `:19`, E-13, P2 | evidência (ausência de garantia) + ambiguidade (distribuição) | Não | Aberta — dispor/observar no estágio 8 |

### 6.2 Condições de Completude

- [x] Contrato e dados evidenciados (E-1–E-3) — R2
- [x] Algoritmo evidenciado (E-4–E-8) — R3
- [x] Propriedades P1/P2 do teste evidenciadas (E-9–E-11) — R4
- [x] Complexidade e candidatos a achado (E-12–E-14) — R5
- [x] A-1/A-2 ancoradas — R6
- [x] Toda afirmação classificada — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-21)

### 6.3 Condição de Entrada do Estágio 4

O estágio 4 pode iniciar; A-1/A-2 são não-bloqueantes.
