# Especificação de Semântica da Capacidade — Payroll Processing

## Propósito

Reconstrói a semântica da capacidade **payroll-processing** a partir da evidência `E-n` (estágio 3). Autoridade semântica e base para a fronteira canônica (estágio 5). Cada afirmação cita `E-n` ou é inferência rotulada.

## Disciplina de Integridade Semântica

- Cada afirmação cita `E-n` ou é inferência rotulada; regras nomeadas (`R-n`); ambiguidades dispostas; sem vocabulário de interface; nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Evidência Legada — payroll-processing** (`legacy-evidence-payroll-processing`), gate aprovado 2026-07-20.
- Restrições: C1 (credenciais), C2 (arquivos flat/persistência), C3 (console), C4 (read-only).

## Seção 2: Modelo Semântico da Operação

**Operação: calcular a folha de um funcionário para um período.**

- **Propósito**: dado um funcionário e parâmetros do período, computar e persistir gross/tax/net (E-1).
- **Entradas (significado)**: ID do funcionário; dias trabalhados; horas extras; bônus; deduções; mês/ano (E-7, E-15).
- **Pré-condição**: o funcionário deve existir; seu salário-base é a base do cálculo (E-5). Se não existe, a operação não calcula (E-6).
- **Comportamento**: aplica `R-1..R-4` (E-8–E-11).
- **Pós-condições**: um registro de folha é persistido em `payroll.dat` (E-12); gross/tax/net são apresentados.
- **Efeitos**: escrita de estado persistente (C2).

## Seção 3: Regras Nomeadas

- **R-1 — Overtime**: pagamento de hora extra = horas extras × 100,00 (taxa fixa). Evidência: E-8, E-13.
- **R-2 — Gross**: salário bruto = salário-base + overtime + bônus. Evidência: E-9.
- **R-3 — Tax**: imposto = gross × 10%. Evidência: E-10, E-14.
- **R-4 — Net**: salário líquido = gross − imposto − deduções. Evidência: E-11.

### 3.1 Propriedade Observada: Ausência de Proteção contra Net Negativo

O legado **não** possui regra que impeça net negativo (contraste com a regra R-1 do account-balance). Além disso, `WS-CALC-NET` é `PIC 9(7)V99` **sem sinal** (E-16, E-21): um net negativo **não é representável**. O **efeito exato** de um cálculo negativo (truncamento, valor absoluto, ou outro) é **inferência a confirmar empiricamente** no estágio 8 — não é afirmado aqui.

## Seção 4: Semântica dos Dados

### 4.1 Conceitos Monetários

Salário-base, overtime, bônus, deduções, gross, tax, net — valores monetários. Formatos observados (E-15–E-17): entradas com 2 casas; gross/net até `9(7)V99`; net **sem sinal**.

### 4.2 Pré-condição de Funcionário

O cálculo pressupõe um funcionário existente em `employee.dat` (E-5). Fora do escopo desta capacidade: cadastrar o funcionário (é outra capacidade).

### 4.3 Persistência

Cada cálculo gera um registro por período (mês/ano) em `payroll.dat`, persistente entre execuções (E-18, C2).

## Seção 5: Disposição de Ambiguidades

### 5.1 A-1 — Net negativo

- **Disposição**: a semântica **não introduz** guarda (o legado não a tem); registra a **ausência** como propriedade e a não-representabilidade (campo sem sinal).
- **Interpretação adotada**: o efeito exato é anomalia latente a **observar** no estágio 8 (inferência).
- **Gatilho de revisão**: evidência de guarda em outro caminho.

### 5.2 A-2 — Validação ausente

- **Disposição**: o legado **não valida** entradas; a validação será **decisão de projeto** na fronteira/contrato (estágios 5–6), não regra do legado.
- **Gatilho de revisão**: evidência de validação em outro caminho.

## Seção 6: Gate de Completude e Condição de Entrada do Estágio 5

- [x] Operação modelada (pré/pós/efeitos) (Seção 2) — R2
- [x] `R-1..R-4` nomeadas com evidência (Seção 3) — R3
- [x] Ausência de proteção de net negativo registrada (Seção 3.1) — R3
- [x] Semântica de dados (conceitos, pré-condição, persistência) (Seção 4) — R4
- [x] A-1/A-2 dispostas (Seção 5) — R5
- [x] Autoridade e disciplina de citação (Seção 1 + Disciplina) — R1
- [x] Sem vocabulário de interface — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 5**: gate aprovado; sem ambiguidade bloqueante. **Satisfeita.**
