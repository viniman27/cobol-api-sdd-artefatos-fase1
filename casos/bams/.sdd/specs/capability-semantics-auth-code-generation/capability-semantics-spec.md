# Especificação de Semântica da Capacidade — Auth Code Generation

## Propósito

Reconstrói a semântica da capacidade **auth-code-generation** a partir da evidência `E-n` (estágio 3). Autoridade semântica e base para a fronteira canônica (estágio 5). Cada afirmação cita `E-n` ou é inferência rotulada.

## Disciplina de Integridade Semântica

- Cada afirmação cita `E-n` ou é inferência; regras/propriedades nomeadas; ambiguidades dispostas; sem vocabulário de interface; nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Evidência Legada — auth-code-generation** (`legacy-evidence-auth-code-generation`), gate aprovado 2026-07-21.
- Restrições: C1 (UI curses), C2 (persistência em arquivo), C3 (subprogramas), C4 (read-only).

## Seção 2: Modelo Semântico da Operação

**Operação: gerar um código de autenticação.**

- **Propósito**: produzir um código de autenticação para um participante (E-1).
- **Entradas**: nenhuma além da invocação (E-2).
- **Comportamento**: gera 6 caracteres, cada um escolhido pseudo-aleatoriamente do alfabeto hex, semeado pelo relógio (E-4–E-8).
- **Saída**: um `AuthCode` de 6 caracteres (E-1).
- **Efeitos**: **nenhum estado persistente** (subprograma puro de saída).
- **Natureza**: **não-determinística** — a saída depende do relógio e do PRNG do runtime (E-12).

## Seção 3: Regras e Propriedades Nomeadas

- **R-1 — Formato**: o código tem **exatamente 6 caracteres**. Evidência: E-1, E-6.
- **R-2 — Alfabeto**: cada caractere pertence a `{0-9, A-F}` (hexadecimal maiúsculo). Evidência: E-3, E-8, P1 (E-9).
- **R-3 — Geração semeada pelo relógio**: a geração é **não-determinística** e **não garante unicidade** entre chamadas próximas no tempo. Evidência: E-4, E-5, E-14.

### 3.1 Propriedade Esperada P2 (Cobertura do Range) — Sem Garantia Formal

O teste do repo espera que **todos os 16 dígitos hex sejam alcançáveis** (E-10). Esta é uma **propriedade esperada**, mas o algoritmo **não a garante formalmente** — há um candidato a viés de range (`Seed`/`FUNCTION RANDOM`, E-13). A distribuição efetiva é **inferência a confirmar empiricamente** no estágio 8; não é afirmada aqui.

## Seção 4: Semântica dos Dados

### 4.1 Conceito `AuthCode`

String de **6 caracteres hexadecimais maiúsculos** (`0-9A-F`). Sem estado persistente; produzido a cada geração. Não há identidade nem persistência associada à capacidade.

## Seção 5: Disposição de Ambiguidades

### 5.1 A-1 — Colisão de seed

- **Disposição**: a semântica **não garante unicidade**; a "unicidade prática" depende da granularidade do relógio (chamadas no mesmo centésimo colidem). Registra-se a **ausência de garantia de unicidade** como propriedade (E-11, E-14).
- **Gatilho de revisão**: evidência de mecanismo anti-colisão.

### 5.2 A-2 — Viés de range

- **Disposição**: P2 (cobertura) é esperada mas não garantida; a distribuição exata é **inferência a observar** no estágio 8 (property-based).
- **Gatilho de revisão**: evidência de garantia de distribuição.

## Seção 6: Gate de Completude e Condição de Entrada do Estágio 5

- [x] Operação modelada (não-determinística, sem estado) (Seção 2) — R2
- [x] `R-1..R-3` nomeadas com evidência (Seção 3) — R3
- [x] P2 registrada como esperada sem garantia (Seção 3.1) — R3
- [x] Semântica de `AuthCode` (Seção 4) — R4
- [x] A-1/A-2 dispostas (Seção 5) — R5
- [x] Autoridade e disciplina (Seção 1 + Disciplina) — R1
- [x] Sem vocabulário de interface — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-21)

**Condição de entrada do estágio 5**: gate aprovado; sem ambiguidade bloqueante. **Satisfeita.**
