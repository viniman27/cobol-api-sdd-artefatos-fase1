# Especificação de Seleção de Capacidade — Payroll Processing

## Propósito

Este artefato seleciona e justifica a capacidade **payroll-processing** (cálculo de folha) como alvo do run Payroll, delimita suas operações em nível preliminar, registra ambiguidades iniciais e define o escopo de evidência para o estágio 3.

## Disciplina de Integridade de Seleção

- Capacidade justificada, não assumida; afirmações preliminares (hipóteses).
- Ambiguidades registradas (`A-n`), não resolvidas por conveniência.
- Vocabulário de nível de teste.

## Seção 1: Autoridade Upstream e Restrições Herdadas

### 1.1 Autoridade Upstream

- **Escopo do Pipeline — Payroll** (`pipeline-scope-payroll`), gate aprovado 2026-07-20, que mapeou as capacidades candidatas.

### 1.2 Restrições Herdadas

- **C1** credenciais hardcoded · **C2** persistência em arquivos flat (estado entre execuções) · **C3** I/O de console · **C4** legado read-only.

## Seção 2: Identificação da Capacidade

### 2.1 Capacidade Selecionada

**payroll-processing — cálculo de folha.** A partir de um funcionário existente, coleta parâmetros do período (dias, horas extras, bônus, deduções, mês/ano), calcula overtime, salário bruto, imposto e salário líquido, persiste o registro em `payroll.dat` e apresenta o resultado. Materializada em `PAYROLL-PROCESSING` (`payroll.cbl:411-500`) sobre `CALCULATE-PAYROLL` (`:472-482`).

### 2.2 Operações/Etapas Constituintes (preliminar)

- verificar existência do funcionário (`CHECK-EMPLOYEE-EXISTS`, `:454-470`)
- coletar entradas do período (`:415-440`)
- calcular: overtime = horas × 100,00; gross = base + overtime + bônus; tax = gross × 10%; net = gross − tax − deduções (`:472-482`)
- persistir o registro (`SAVE-PAYROLL-RECORD`, `:484-500`)
- apresentar gross/tax/net (`:445-452`)

### 2.3 Fronteira Operacional

- **uma capacidade**; depende de um funcionário previamente cadastrado; persiste em `payroll.dat` (C2)
- o menu/despacho (`:125-153`, `:411`) é meio de invocação, não lógica de negócio
- login (C1) e I/O de console (C3) são superfícies de acesso, fora da fronteira de negócio

### 2.4 Estado de Foco Único

Uma única capacidade; as etapas acima são operações de um mesmo cálculo de folha, não capacidades independentes.

## Seção 3: Justificativa de Seleção

### 3.1 Critérios

- **Regra de negócio real e não-trivial**: cálculo de 4 partes com taxas fixas (overtime 100,00; imposto 10%).
- **Acessibilidade probatória**: código legível, parágrafos bem delimitados.
- **Valor para exercitar o pipeline**: entradas/saídas, persistência, uma pré-condição (funcionário existente) e ambiguidades genuínas.
- **Viabilidade de operacionalização**: alcançável por wrapper (login → menu 2 → payroll processing).

### 3.2 Rejeição Justificada das Demais

- **Autenticação**: meio de acesso do PoC (credenciais hardcoded), não capacidade de negócio a modernizar.
- **Gestão de funcionários**: útil, mas update/delete são stubs; menos regra de negócio.
- **Relatórios**: leitura/agregação; top-5 e dept-summary são stubs.

### 3.3 Contraste e Nota Institucional

Diferente do account-balance (capacidade única, seleção determinada), aqui a seleção é **entre alternativas** — mais próxima do caso institucional, onde priorizar capacidades é etapa não-trivial (nota de aplicabilidade; `steering/research-questions.md`, RQ8). Este run também permite **contrastar regras**: o account-balance tinha a regra R-1 (guarda contra saldo negativo); o payroll **não** tem guarda análoga contra net negativo (ver A-1).

## Seção 4: Escopo de Evidência Downstream

### 4.1 Fontes Primárias

- `CALCULATE-PAYROLL` (`:472-482`) — fórmulas e taxas
- `PAYROLL-PROCESSING` (`:411-452`) — fluxo e entradas
- `CHECK-EMPLOYEE-EXISTS` (`:454-470`) — pré-condição
- `SAVE-PAYROLL-RECORD` (`:484-500`) — persistência
- campos `WS-PAYROLL-CALC`/`WS-PAYROLL-INPUT` (`:63-78`)

### 4.2 Alvo de Coleta

Com âncoras `arquivo:linhas`: fórmulas e taxas; entradas/saídas e seus significados; a pré-condição de funcionário existente; o protocolo de persistência; os formatos de campo (`PIC`).

### 4.3 Fatores de Complexidade

- I/O de console (C3) com múltiplos `ACCEPT`
- dependência de arquivo (`employee.dat` para pré-condição; `payroll.dat` para escrita)
- **ausência de validações** (candidato a achado)

## Registro de Ambiguidades (inicial)

| ID | Descrição | Exposta por | Impacto | Bloqueante? |
| --- | --- | --- | --- | --- |
| A-1 | Ausência de guarda contra net negativo: `net = gross − tax − deductions` sem verificar se deductions excedem `gross − tax`; net pode ficar negativo (sem análogo à regra R-1 do account-balance) | `payroll.cbl:481-482` | Semântica (estágio 4); modelo de resultado (estágio 5); achado de fuzzing (estágio 8) | Não |
| A-2 | Ausência de validação de entradas: "max 31" é só texto de prompt (`:424`); dias/horas/valores não são validados; comportamento fora de faixa é indeterminado | `payroll.cbl:424-440` | Semântica; validação na fronteira/contrato (estágios 5–6); achado de fuzzing | Não |

Nenhuma é bloqueante para o estágio 3: são questões a resolver por evidência.

## Gate de Completude e Condição de Entrada do Estágio 3

- [x] Capacidade nomeada, caracterizada e de foco único (Seção 2) — R2
- [x] Autoridade upstream e restrições herdadas (Seção 1) — R1
- [x] Justificativa explícita + rejeição das demais + nota institucional (Seção 3) — R3
- [x] Escopo e alvo de evidência para o estágio 3 (Seção 4) — R4
- [x] Ambiguidades iniciais registradas (A-1, A-2) — R5
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 3**: gate aprovado e registrado em `spec.json`. **Satisfeita.**
