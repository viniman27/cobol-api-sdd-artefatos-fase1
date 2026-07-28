# Especificação de Comportamento do Adaptador — Payroll Processing

## Propósito

Especifica o *wrapper* que conecta o contrato ao COBOL não modificado, autenticando e navegando o menu do legado. Base para a validação (estágio 8). O adaptador realiza o contrato; não o reinterpreta.

## Disciplina de Integridade do Adaptador

- Realiza o contrato; desvios = revisão upstream / `D-n`. Legado read-only; `R-1..R-4` executam no COBOL. Nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Contrato de API — payroll-processing** (gate 2026-07-20); `openapi.yaml`, `D-1..D-4` vinculantes. C1–C4.

## Seção 2: Modelo de Adaptação

### 2.1 Estratégia (D-5)

Wrapper em 5 camadas sobre o COBOL não modificado: (1) rota HTTP, (2) validação `D-1`, (3) adaptador/mapeador, (4) binding Node→COBOL que **faz login (`admin`/`payroll123`) e navega o menu** (principal → 2 Payroll Processing), (5) núcleo legado. O login e a navegação são reproduzidos sem alterar o COBOL.

### 2.2 Autoridade Semântica e Ambiente

Prevalecem os artefatos upstream. Preparação de ambiente permitida (não é modificação de código): semear `employee.dat` com um funcionário conhecido; diretório de trabalho isolado por execução.

## Seção 3: Mapeamento de Comportamento

| Contrato | Comportamento legado | Enforcement | Resultado |
| --- | --- | --- | --- |
| `POST /payroll/calculations` | login → menu 2 → ACCEPT das entradas (`payroll.cbl:415-440`) → `CALCULATE-PAYROLL` (`:472-482`) → apresentação (`:445-452`) | `R-1..R-4` na camada 5 | `PayrollResult` (gross/tax/net observado) |
| funcionário inexistente | "Employee not found!" (`:420`) | — | 404 `EmployeeNotFound` |

O adaptador traduz corpo do contrato ↔ chamadas legadas; não recomputa as regras. O `net` é o valor observado (`D-2`).

## Seção 4: Modelo de Estado e Sessão

- **Pré-condição**: funcionário em `employee.dat` (seed de ambiente).
- **Efeito**: cada cálculo anexa um registro a `payroll.dat` (C2).
- **Isolamento de teste**: diretório de trabalho limpo por execução; sem estado residual entre cenários.

## Seção 5: Comportamento de Erro e de Borda

| Situação | Camada | Resposta |
| --- | --- | --- |
| Entrada inválida (`D-1`) | 2 (antes do legado) | 400 `ValidationError` |
| Funcionário inexistente | 5 | 404 `EmployeeNotFound` |
| Binding/legado indisponível | 4/5 | 5xx erro de integração |
| Net anômalo (net negativo/campo sem sinal) | — | 200 com observado (`D-2`); **não mascarado** — achado no estágio 8 |

## Seção 6: Notas de Implementação e Suíte Transferível

- Notas não-autoritativas: 5 camadas; navegação de menu como binding; código/execução são operacionalização do estágio 8.
- A suíte deve ser fraseada contra o contrato (`openapi.yaml`), transferível a outra implementação atrás da mesma API.

## Seção 7: Gate de Completude e Condição de Entrada do Estágio 8

- [x] Autoridade e legado read-only (Seção 1) — R1
- [x] Estratégia `D-5` e ambiente vs. código (Seção 2) — R2
- [x] Mapeamento da operação + funcionário inexistente (Seção 3) — R3
- [x] Modelo de estado (arquivos flat, seed, isolamento) (Seção 4) — R4
- [x] Erro/borda distinguidos; net não mascarado (Seção 5) — R5
- [x] Notas não-autoritativas e suíte transferível (Seção 6) — R6
- [x] Sem reinterpretação do contrato — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 8**: gate aprovado; mapeamentos suficientes para derivar cenários `V-n`. **Satisfeita.**
