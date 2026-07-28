# Pesquisa e Decisões de Design — capability-semantics-account-balance

## Sumário

- **Estágio**: 4 — Semântica da Capacidade
- **Escopo de descoberta**: *integration-focused* sobre a evidência `E-n` do estágio 3; sem pesquisa externa. As decisões deste estágio são interpretativas (nomeação de regra, disposição de ambiguidades).
- **Achados-chave**:
  - a guarda de débito (E-18) sustenta uma regra de negócio nomeável de proteção contra saldo negativo
  - A-1 resolve-se como pré-condição semântica (READ antes de computar)
  - A-2 resolve-se como código morto: `DataProgram` é a autoridade do valor inicial

## Registro de Pesquisa

### Tópico 1: Nomeação da regra de proteção contra saldo negativo (R-1)

- **Contexto**: E-18 (`operations.cob:32`) e E-10 (`operations.cob:37-38`) mostram que o débito só reduz o saldo quando `FINAL-BALANCE >= AMOUNT`, senão rejeita sem alterar estado.
- **Achados**: comportamento consistente de não permitir saldo negativo por débito.
- **Implicações**: nomear `R-1` — Proteção contra Saldo Negativo, com resultado aceito (débito aplicado) e rejeitado (débito recusado, saldo inalterado). Interpretação sustentada por evidência, não importada de "como bancos funcionam".

### Tópico 2: Disposição de A-1 (READ-antes-de-computar)

- **Contexto**: E-n mostram READ antes de cada uso do saldo (`operations.cob:17,23,31`).
- **Decisão**: adotar como **pré-condição semântica** — toda operação opera sobre o saldo corrente lido do estado, não sobre um valor local.
- **Gatilho de revisão**: se evidência futura mostrar uso sem READ prévio.

### Tópico 3: Disposição de A-2 (valor inicial duplicado)

- **Contexto**: `VALUE 1000.00` em `operations.cob:8` e `data.cob:6` (E-14).
- **Decisão**: `DataProgram.STORAGE-BALANCE` é a **autoridade** do valor inicial; o `FINAL-BALANCE` local de `OperationsProgram` é **código morto** (sempre sobrescrito por READ — consistente com A-1). Rotulado como inferência forte, sustentada por E-7–E-9.
- **Gatilho de revisão**: se algum caminho usar `FINAL-BALANCE` antes de um READ.

### Tópico 4: Semântica dos dados

- **Contexto**: C1 (sem chave), C2 (sessão), E-13 (PIC), E-11/E-12 (protocolo).
- **Achados**: saldo = valor monetário único, não-negativo, duas casas decimais, escopo de sessão, sem persistência.
- **Implicações**: base para os tipos canônicos do estágio 5 (sem decidi-los ainda).

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
| --- | --- | --- | --- | --- |
| Semântica por operação + regras nomeadas + semântica de dados + disposição de ambiguidades | Alinhada à anatomia canônica | Rastreabilidade a `E-n`; regras referenciáveis | Volume | Escolhida |
| Descrição narrativa das operações | Texto corrido | Simples | Sem regras nomeáveis nem rastreabilidade | Rejeitada |

## Decisões de Design

### Decisão: Nomear R-1 (Proteção contra Saldo Negativo) a partir da evidência

- **Contexto**: transformar E-18/E-10 em regra referenciável.
- **Escolha**: `R-1` com enunciado, resultado aceito/rejeitado, escopo (apenas débito) e evidência.
- **Justificativa**: regras nomeadas são referenciadas pelos estágios 5–8; interpretação ancorada.

### Decisão: A-2 disposta como código morto com autoridade em DataProgram

- **Contexto**: evitar ambiguidade do valor inicial na fronteira canônica.
- **Escolha**: autoridade em `DataProgram`; valor local morto (inferência).
- **Justificativa**: consistente com A-1; simplifica a caracterização do valor inicial no estágio 5.

## Riscos e Mitigações

- Importar semântica bancária não evidenciada — Mitigação: R-1 ancorada em E-18/E-10 apenas.
- Tratar A-2 como fato — Mitigação: rótulo de inferência forte + gatilho de revisão.
- Vazar vocabulário de interface — Mitigação: disciplina de integridade semântica (sem endpoints/tipos de transporte).

## Referências

- `settings/rules/ambiguity-management.md` — disposição de A-1, A-2
- `settings/rules/traceability.md` — `R-n` e âncoras
- `settings/rules/validation-principles.md` — vocabulário de nível de teste
- `steering/glossary.md` — regra semântica, disposição
