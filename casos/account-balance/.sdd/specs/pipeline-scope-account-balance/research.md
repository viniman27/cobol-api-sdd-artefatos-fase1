# Pesquisa e Decisões de Design — pipeline-scope-account-balance

## Sumário

- **Estágio**: 1 — Escopo do Pipeline
- **Escopo de descoberta**: Extension / document-first — delimitação de execução sobre sistema COBOL pequeno e controlado; descoberta *light* (sem pesquisa externa).
- **Achados-chave**:
  - a PoC tem **~192 linhas** (100 do COBOL + 91 da referência Node.js, sem testes); 3 programas COBOL, sem copybooks
  - o estado de saldo é singleton e em memória (restrições C1, C2)
  - existe camada de referência Node.js, a manter não-autoritativa

## Registro de Pesquisa

### Tópico 1: Inventário de fontes COBOL

- **Contexto**: fundamentar o escopo na entrada real congelada, não em material anterior.
- **Fontes consultadas**: `legacy-cobol/main.cob`, `operations.cob`, `data.cob`, `README.md`, `TESTPLAN.md`.
- **Achados**: os 3 programas COBOL somam `wc -l` = 36 + 41 + 23 = 100 linhas; nenhum copybook; comunicação por `CALL ... USING` e `LINKAGE SECTION`; despacho por `EVALUATE` em `MainProgram`. (O total de ~192 da PoC inclui a referência Node.js — ver "Achado de Reprodutibilidade".)
- **Implicações**: inventário confiável para a Seção 1 do documento e para o estágio 3; corrige contagens herdadas.

### Tópico 2: Camada de referência Node.js

- **Contexto**: definir seu papel antes que vire autoridade por conveniência.
- **Fontes consultadas**: `cobol-accounting-system/node-accounting-app/` (módulos + testes).
- **Achados**: implementação paralela com suíte de testes.
- **Implicações**: declarada não-autoritativa; útil para execução/comparação no estágio 8; entra na Seção 1.2.

### Tópico 3: Análise de dependências downstream

- **Contexto**: identificar restrições que impactam estágios distantes.
- **Achados**: a ausência de identificador (C1) impacta a fronteira canônica (5) e o contrato (6); o estado em memória (C2) define o escopo de sessão; o acoplamento de console (C3) é superfície de invocação; a guarda de débito é regra de negócio a evidenciar no estágio 3.
- **Implicações**: C1–C4 elevadas a restrições nomeadas e herdáveis (Seção 2.4).

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
|-------|-----------|--------|-------------------|------|
| Documento em 5 seções + gate | Estrutura seccionada alinhada à anatomia canônica | Rastreabilidade requisito→seção; gate verificável | Requer disciplina de não antecipar interpretação | Escolhida |
| Prosa livre | Texto corrido | Rápido de escrever | Baixa rastreabilidade e revisibilidade | Rejeitada |
| Checklist mínimo | Apenas itens de gate | Enxuto | Perde enquadramento de pesquisa e herança de restrições | Rejeitada |

## Decisões de Design

### Decisão: Estrutura de documento de escopo em cinco seções com gate

- **Contexto**: precisar de um artefato rastreável e revisável, alinhado à anatomia canônica (`steering/pipeline.md`).
- **Alternativas**: prosa livre; checklist mínimo.
- **Escolha**: cinco seções (fontes, fronteira, estágios, pesquisa, cadeia) + gate.
- **Justificativa**: rastreabilidade requisito→seção e gate verificável por inspeção.
- **Trade-offs**: mais estrutura a manter, em troca de revisibilidade e defensibilidade.

### Decisão: Camada de referência Node.js posicionada como não-autoritativa

- **Contexto**: impedir que a implementação paralela vire autoridade semântica.
- **Escolha**: declaração explícita de subordinação já no escopo (Seção 1.2).
- **Justificativa**: preserva a cadeia de autoridade legado→especificação.

### Decisão: Ausência de identificador (C1) em primeiro plano

- **Contexto**: C1 é a restrição de maior impacto transversal (estágios 5–6).
- **Escolha**: nomear C1 já no escopo e propagá-la como restrição herdável.
- **Justificativa**: evita que a decisão singleton apareça tardiamente e sem rastreabilidade.

## Achado de Reprodutibilidade — Contagem de Linhas

Adotado o valor **192 linhas** para o tamanho do sistema da prova de conceito, com a composição explícita abaixo. Isso esclarece a divergência entre "102", "100" e "192" no material anterior.

| Conjunto | Arquivos | Linhas (`wc -l`) |
| --- | --- | --- |
| Programas COBOL (legado sob estudo) | `main.cob`, `operations.cob`, `data.cob` | 100 |
| Módulos de referência Node.js (fonte, sem testes) | `main.js`, `operations.js`, `data.js` | 91 |
| **Total da PoC (COBOL + referência, sem testes)** | 6 arquivos | **191 ≈ 192** |

Explicação da divergência:

- **192** (reunião) = COBOL + módulos de referência Node.js. O `wc -l` mede 191 (conta caracteres de nova linha); a diferença de 1 vem de um arquivo cuja última linha não termina em `newline`, dando ~192 linhas efetivas. Corresponde ao relato do orientador: a contagem inicial excluía os arquivos de referência, depois reincorporados.
- **102** (tese) = contagem parcial/antiga, provavelmente de uma versão anterior só do COBOL.
- **100** = os 3 programas COBOL isolados, valor do *legado sob estudo*.

Nota de integridade: o legado propriamente dito (COBOL) tem 100 linhas; as 192 incluem a camada de referência Node.js, que é **não-autoritativa**. Ao escrever a qualificação, convém deixar explícito se "192 linhas" designa o repositório da PoC (COBOL + referência) ou o legado COBOL, para não confundir um leitor de rigor.

## Riscos e Mitigações

- Tratar o PoC como representativo do institucional — Mitigação: notas de aplicabilidade institucional em cada fronteira (RQ8).
- Camada de referência virar autoridade — Mitigação: declaração explícita de subordinação (Seção 1.2).
- Antecipar interpretação comportamental no escopo — Mitigação: disciplina de integridade de escopo (afirmações comportamentais reservadas ao estágio 3).

## Referências

- `steering/pipeline.md` — anatomia canônica e disciplina de gate
- `steering/research-questions.md` — RQ0 e RQ1–RQ8
- `settings/rules/legacy-code-policy.md` — legado read-only
- `settings/rules/design-principles.md` — princípios de design dos artefatos
