# Achados de Legado — Operacionalização (estágio 8)

Achados expostos pela expansão exploratória (harness property-based) sobre o `openapi.yaml`, executada contra o adaptador que dirige o **COBOL não modificado**. Conforme `settings/rules/legacy-code-policy.md`: **reportar, não corrigir** (no PoC open-source, um PR é opção documentada; no institucional, apenas sinalizar).

Nenhum destes é bug do adaptador: o fuzz reportou **0 violações de contrato**.

> **Escopo probatório (revisão 2026-07-27).** "0 violações de contrato" significa que nenhuma resposta saiu do envelope declarado pelo `openapi.yaml`. Como o harness, o contrato e o adaptador vêm do mesmo pipeline, é **autoconsistência de schema**, não atestação independente de fidelidade.

> **Atribuição (revisão 2026-07-27).** As 103 anomalias têm causa-raiz identificada: **DIV-1 (20)** na largura declarada do campo, **DIV-2 (83)** no conflito entre o domínio declarado e o que o `ACCEPT` sobre esse campo consegue ler (caracterizado em `casos/analise/div2/`). As duas são atribuíveis ao legado, por mecanismos distintos.

> **Orçamento**: 300 operações, semente 12345. Contagens brutas não são comparáveis entre casos com orçamentos diferentes.

## DIV-1 — Overflow acima de 999999.99 (limite do `PIC 9(6)V99`)

- **Sintoma**: crédito/débito cujo resultado excederia 999999.99 trunca o dígito de milhão. Ex.: `179122.80 + 999999.99` → obtido `179122.70` (em vez de 1179122.79).
- **Origem provável**: largura do campo `FINAL-BALANCE PIC 9(6)V99` / `STORAGE-BALANCE` (6 dígitos inteiros) — `data.cob:6`, `operations.cob:8`.
- **Frequência no fuzz** (seed 12345, 300 ops): 20 ocorrências.
- **Disposição**: reportar (limitação estrutural do modelo de dados legado).

## DIV-2 — Perda do último centavo na leitura de valores com 6 dígitos inteiros

- **Sintoma**: valores monetários válidos pelo contrato, com a parte inteira usando os 6 dígitos, perdem o último centavo na entrada. Ex.: `1000 + 494651.07` → `495651.00`.
- **Causa-raiz (caracterizada em 2026-07-27)**: o `ACCEPT` lê no máximo tantos caracteres quantas forem as posições de dígito do campo. Em `PIC 9(6)V99` são 8, e o ponto decimal ocupa uma delas; valores com 6 dígitos inteiros exigem 9 caracteres e perdem o último. O mesmo valor lido em `PIC 9(7)V99` é preservado. Reproduzido fora do programa legado — ver `casos/analise/div2/caracterizar-div2.sh`.
- **Atribuição**: **legado**. O campo declara um domínio cujo limite superior (999999.99) exige 9 caracteres, enquanto o único canal de entrada do programa lê 8. Cerca de quatro quintos do domínio declarado são inalcançáveis pelo próprio programa, sem validação que sinalize a perda. A *forma* da perda é definida pela implementação; o *conflito* é do legado.
- **Frequência no fuzz**: 83 ocorrências (300 operações, semente 12345).
- **Disposição**: reportar (política read-only).

## Relevância para a pesquisa

- Os **cenários projetados** (V-1..V-8, valores pequenos) passam 8/8: consistência comportamental para o escopo desenhado.
- O **fuzzing exploratório** expôs anomalias fora desse escopo — exatamente o valor previsto para o fuzzing sobre APIs: revelar comportamentos latentes em código legado de décadas.
- Como a **suíte é transferível** (fraseada contra o contrato), uma futura reimplementação atrás da mesma API que corrija estas anomalias **divergiria** do legado nestes casos — e a suíte detectaria a diferença. Isso ilustra o poder e o limite da validação baseada em testes.
