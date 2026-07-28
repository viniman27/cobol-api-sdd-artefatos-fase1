# Relatório de Validação Semântica — Account Balance

<!-- Resultados da execução do plano. As alegações não excedem o que os cenários executados sustentam. -->

## Sumário

**Estado de execução: EXECUTADO** (2026-07-20) contra o **COBOL não modificado**.

A operacionalização compilou o legado congelado com GnuCOBOL 3.2, construiu o adaptador *wrapper* de 5 camadas (Node→COBOL, processo legado vivo preservando a sessão) e executou:

- **Suíte de cenários projetados (V-1…V-8): 8/8 consistentes** com o comportamento esperado, para os cenários validados.
- **Expansão exploratória (harness property-based sobre o `openapi.yaml`, 300 operações, semente 12345): 0 violações de contrato** e **103 anomalias observadas**, das quais **20 atribuíveis ao legado** (DIV-1) e **83 de DIV-2** — ver `operationalization/FINDINGS.md`.
  - *Escopo probatório de "0 violações de contrato"* (revisão 2026-07-27): o harness, o contrato e o adaptador foram produzidos no mesmo pipeline. O resultado é **autoconsistência de schema**, não atestação de fidelidade por instrumento independente. Atestação independente requer o RESTler.

Vocabulário de nível de teste: declara-se **consistência comportamental para os cenários validados**, não verificação nem preservação de semântica.

## Resultados por Cenário (executados)

| ID | Esperado | Observado | Resultado |
| --- | --- | --- | --- |
| V-1 | 200 `{ balance: 1000.00 }` | idem | consistente |
| V-2 | 200 `{ balance: 1100.00 }` | idem | consistente |
| V-3 | 200 `DebitAccepted{600.00}` | idem | consistente |
| V-4 | 200 `DebitRejected`, estado inalterado | idem (débito 2000 sobre 1000 → rejeitado; saldo 1000) | consistente |
| V-5 | 400 `ValidationError` (valor negativo) | idem | consistente |
| V-6 | 400 `ValidationError` (>2 casas) | idem | consistente |
| V-7 | estado persiste na sessão (1150.00) | idem | consistente |
| V-8 | 400 `ValidationError` (> máximo) | idem | consistente |

A regra `R-1` (proteção contra saldo negativo) foi observada executando **no COBOL real** (V-4).

## Registro de Divergências

| ID | Cenário(s) | Esperado vs observado | Origem provável | Disposição |
| --- | --- | --- | --- | --- |
| DIV-1 | fuzz (20 casos) | resultado > 999999.99 trunca o dígito de milhão | largura do campo legado `PIC 9(6)V99` | **reportar** (não corrigir) — `legacy-code-policy.md` |
| DIV-2 | fuzz (83 casos) | valores com 6 dígitos inteiros perdem o último centavo na entrada (ex.: `494651.07`→`494651.00`) | o `ACCEPT` lê no máx. 8 caracteres (posições de dígito de `PIC 9(6)V99`) e o ponto decimal ocupa uma; o domínio declarado exige 9 | **reportar** — caracterizado em `analise/div2/` |

**Atribuição (revisão 2026-07-27).** Ambas atribuíveis ao legado, por mecanismos distintos. DIV-1: largura declarada do campo. DIV-2: o campo declara um domínio (até 999999,99) cujo limite exige 9 caracteres, enquanto o `ACCEPT` sobre esse mesmo campo lê 8 — cerca de quatro quintos do domínio declarado são inalcançáveis pelo próprio programa, sem validação. Caracterizado por experimento isolado em `casos/analise/div2/`. A forma da perda é definida pela implementação; o conflito é do legado. Detalhes em `operationalization/FINDINGS.md`.

## Avaliação de Conformidade (escopada)

Para os **cenários projetados (V-1…V-8)**: o comportamento do adaptador sobre o COBOL real foi **consistente** com o comportamento esperado derivado do contrato/`R-1`/evidência — incluindo a rejeição de débito como resultado de negócio (D-3) e a validação de entrada (D-1..D-3). Nenhuma alegação de verificação, preservação de semântica ou equivalência é feita.

Para além dos cenários projetados: a expansão exploratória expôs **anomalias monetárias latentes do legado** (DIV-1, DIV-2) fora do escopo desenhado. Elas **não** invalidam os cenários projetados; demonstram os limites do comportamento legado e o valor do fuzzing.

## Escopo e Limitações

- **Oráculo**: comparação contra o comportamento esperado derivado do contrato/`R-1`/evidência, executando o **COBOL real** via wrapper. Este é o oráculo de execução legada (o mais forte); a camada de referência Node.js não foi necessária.
- **RESTler**: não executado — requer .NET, indisponível neste ambiente. Substituído por um harness **property-based** dependency-free sobre o mesmo `openapi.yaml`; o RESTler (stateful) permanece como próximo passo quando o .NET estiver disponível.
- **Ambiente**: GnuCOBOL 3.2 em macOS. As anomalias DIV-2 podem ter interação com o runtime `ACCEPT` do GnuCOBOL e exigem replicação em outro runtime antes de serem afirmadas como defeito de lógica de negócio.

## Nota de Proveniência

- Ferramenta: Claude via workflow SDD (comandos `/sdd:*`) + operacionalização em Node 24 / GnuCOBOL 3.2. Execução de 2026-07-20.
- Intervenção humana: aprovação por fase em todos os estágios.
- Legado: **não modificado** (compilado a partir de `legacy-cobol/`); defeitos reportados, não corrigidos.
- Custo (tokens por estágio): não instrumentado nesta execução — limitação reconhecida (RQ7), a coletar em execuções futuras.

## Estado da Execução após este Relatório

**Cadeia de artefatos completa (estágios 1–8) e operacionalizada**: adaptador funcional sobre o COBOL não modificado, suíte transferível 8/8 consistente, e achados de legado registrados. Próximos passos: caracterizar a causa-raiz de DIV-2; rodar o RESTler quando houver .NET; instrumentar custo em tokens.

## Gate

- [x] Resultados registrados por cenário (executados)
- [x] Registro de divergências completo com origem e disposição (DIV-1, DIV-2)
- [x] Conformidade escopada à evidência; sem overclaim; vocabulário de nível de teste
- [x] Divergências de origem legada roteadas à política de defeitos (reportar)
- [x] Limitações e proveniência explícitas
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

## Revisão de 2026-07-27 — escopo probatório e orçamento

Registrado após revisão crítica da dissertação. Não altera resultados; delimita o que eles sustentam.

- **Orçamento da campanha de fuzzing**: 300 operações, semente 12345. As contagens brutas de achados **não são comparáveis entre casos** com orçamentos diferentes; usar taxa normalizada. Ver `casos/analise/PROVENIENCIA.md`.
- **Escopo de "0 violações de contrato"**: harness, contrato e adaptador têm a mesma proveniência (o mesmo pipeline). O resultado é **autoconsistência de schema**, não atestação independente de fidelidade. Atestação independente requer instrumento externo (RESTler).
- **Transferibilidade da suíte**: exercitada empiricamente em `casos/analise/transferibilidade/`. Dois achados: (i) cenários que **caracterizam** comportamento legado não transferem como critério de aceitação — contra uma reimplementação corrigida eles falham por construção, e devem ser marcados como detectores de mudança; (ii) a suíte depende de reinício de estado entre cenários, capacidade que **o contrato não especifica**.
