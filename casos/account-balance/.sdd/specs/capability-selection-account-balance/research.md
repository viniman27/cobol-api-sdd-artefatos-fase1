# Pesquisa e Decisões de Design — capability-selection-account-balance

## Sumário

- **Estágio**: 2 — Seleção de Capacidade
- **Escopo de descoberta**: *light* / document-first — hipótese de fronteira de capacidade sobre o COBOL congelado, sem pesquisa externa.
- **Achados-chave**:
  - a capacidade candidata (account-balance) concentra-se no `OperationsProgram`, sobre o estado do `DataProgram`
  - as três operações (consulta/crédito/débito) são operações de **uma** capacidade, não capacidades independentes
  - duas ambiguidades já são visíveis no nível de seleção (A-1, A-2), ambas resolúveis por evidência

## Registro de Pesquisa

### Tópico 1: Hipótese de fronteira de capacidade

- **Contexto**: decidir a capacidade sem assumir que fronteira de arquivo = fronteira de capacidade.
- **Fontes consultadas**: `legacy-cobol/operations.cob`, `data.cob`, `main.cob`.
- **Achados**: `OperationsProgram` implementa a lógica das três operações; `DataProgram` mantém o saldo; `MainProgram` só despacha. A capacidade cruza os três arquivos, mas é unitária.
- **Implicações**: seleção capability-first justificada; foco único declarável.

### Tópico 2: Fontes primárias de evidência para o estágio 3

- **Contexto**: definir onde o estágio 3 deve ancorar evidência.
- **Achados**: prioridade `operations.cob` (lógica + regra de débito) > `data.cob` (protocolo READ/WRITE, saldo) > `main.cob` (despacho e literais).
- **Implicações**: escopo de evidência downstream (Seção 4 do artefato).

### Tópico 3: Ambiguidades visíveis no nível de seleção

- **Contexto**: registrar incerteza cedo, sem resolvê-la por conveniência.
- **Achados**:
  - **A-1**: toda operação faz `CALL 'DataProgram' USING 'READ'` antes de usar o saldo — a obrigatoriedade semântica dessa ordem precisa de confirmação.
  - **A-2**: `VALUE 1000.00` aparece em `OperationsProgram` e `DataProgram` — autoridade do valor inicial e possível código morto local ambíguos.
- **Implicações**: registro `A-n` não-bloqueante; resolução por evidência nos estágios 3–4.

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
| --- | --- | --- | --- | --- |
| Documento seccionado (autoridade → identificação → justificativa → escopo de evidência → ambiguidades → gate) | Estrutura alinhada à anatomia canônica | Rastreabilidade e revisibilidade; separa seleção de evidência | Requer disciplina de manter afirmações preliminares | Escolhida |
| Nota curta de seleção | Só nomeia a capacidade | Rápida | Perde justificativa, escopo de evidência e ambiguidades | Rejeitada |

## Decisões de Design

### Decisão: Enquadramento honesto de "seleção determinada"

- **Contexto**: no PoC há uma só capacidade; a seleção não é uma escolha entre alternativas.
- **Escolha**: declarar explicitamente que a seleção é determinada e que o **mecanismo** de seleção é o que está sendo exercitado.
- **Justificativa**: evita superdimensionar a contribuição; alinha com o enquadramento do orientador; sustenta a nota de aplicabilidade institucional (RQ8).

### Decisão: Registro de ambiguidades já na seleção

- **Contexto**: A-1 e A-2 são visíveis antes da evidência formal.
- **Escolha**: registrá-las como `A-n` preliminares, não-bloqueantes.
- **Justificativa**: incerteza explícita e rastreável; herdada e disposta nos estágios 3–4 (`ambiguity-management.md`).

## Riscos e Mitigações

- Assumir file=capability — Mitigação: hipótese capability-first explícita (Tópico 1).
- Resolver ambiguidade cedo demais — Mitigação: registro `A-n`, resolução adiada para evidência.
- Superdimensionar a seleção no PoC — Mitigação: enquadramento de "seleção determinada" + nota institucional.

## Referências

- `steering/pipeline.md` — anatomia canônica
- `steering/glossary.md` — capability, ambiguity, disposition
- `settings/rules/design-discovery-light.md` — disciplina de descoberta leve
- `settings/rules/ambiguity-management.md` — ciclo de vida de ambiguidades
