# Relatório de Validação — auth-code-generation (BAMS)

> Resultados da execução do plano (`semantic-validation-spec.md`) contra o **COBOL real**
> (`createAuthCode` NÃO modificado). Vocabulário de **nível de teste**: as conclusões valem
> para os cenários exercitados, não são alegações de equivalência ou preservação de semântica.

## Ambiente

- GnuCOBOL 3.2.0; compilação `cobc -x -free -std=default` (idêntica ao `build.sh` do repositório).
- Node 24 (dependency-free: `node:test`, `http`, `fetch`).
- Oráculo primário: execução do subprograma legado `createAuthCode` via harness `authGenHarness` (`CALL`).
- Artefatos: `casos/bams/operationalization/`.

## Resultados por Cenário

| Cenário | Propriedade | Esperado | Observado | Estado |
| --- | --- | --- | --- | --- |
| **V-1** | Formato `^[0-9A-F]{6}$` (R-1/R-2) | Todo código casa | **120/120** válidos (fuzz) + 40/40 (suíte) | ✅ consistente |
| **V-2** | Cobertura do range (P2 / A-2) | Todos os 16 dígitos hex aparecem | **16/16** observados (massa de 120 × 6 = 720 sorteios) | ✅ observado |
| **V-3** | (Não-)unicidade / colisão de semente (A-1, R-3) | Colisão em rápida sucessão | **28/30 colisões**; maior sequência idêntica: **16** códigos `443B32` | ✅ colisão confirmada → `DIV-1` |

Suíte transferível: **4/4** (`node --test`). Fuzz: **0** violações de contrato (formato), **1** achado de legado (A-1). Exit 0.

## Divergências (DIV-n)

### DIV-1 — Colisão de semente (não-unicidade) — origem A-1

- **Observado**: chamadas ao `createAuthCode` no mesmo centésimo de segundo produzem **código idêntico** (`accept CurrentTime from time` → `Seed pic 9(4)` derivada do relógio; `function random(Seed)` re-semeia com o mesmo valor). No modo *burst*, 30 gerações produziram apenas **2 distintas**, com uma sequência de **16 códigos idênticos**.
- **Disposição**: **NÃO é violação de contrato**. O contrato (D-1) promete apenas o formato, e explicitamente **não** garante unicidade nem distribuição uniforme. É uma **propriedade observada do gerador legado** (política de defeitos read-only: reportar, não corrigir; a correção seria semear com maior resolução/entropia). Corrobora, de forma independente, o comentário do próprio `createAuthCodeTest.cbl` do repositório ("calls within the same hundredth of a second produce identical output").

### A-2 (viés de range) — NÃO se manifestou

- O `createAuthCodeTest.cbl` do repo levanta a hipótese de que o dígito `0` poderia nunca ser gerado ("range bias in formula"). **Empiricamente, todos os 16 dígitos hex apareceram** na massa validada (V-2). Registrado como **observação**, não como divergência — a distribuição uniforme continua **não garantida** (D-1); apenas não observamos ausência de dígitos nos cenários exercitados.

## Conformidade Escopada (nível-teste)

- Para os cenários exercitados, o comportamento do gerador legado é **consistente** com o contrato quanto ao **formato** (V-1) e exibe **cobertura** completa do alfabeto hex na massa observada (V-2).
- A **unicidade não é uma propriedade da capacidade** (V-3/DIV-1): confiança baseada em testes de que gerações no mesmo centésimo colidem. Qualquer consumidor que dependa de unicidade precisa tratá-la fora do gerador.
- Nenhuma alegação de equivalência, preservação de semântica ou uniformidade estatística é feita.

## Limitações

- Amostragem por relógio (centésimo de segundo): os modos *spread*/*burst* controlam a semente, mas não isolam a implementação de `FUNCTION RANDOM` do GnuCOBOL.
- Uniformidade da distribuição fora de escopo (D-1) — observação pontual, não caracterização estatística.
- RESTler não executado (sem .NET no ambiente); substituído por fuzz property-based. O `openapi.yaml` permanece pronto como insumo reproduzível.

## Estado Final

- Cobertura, divergências e limitações explícitas. Divergência de legado (DIV-1) roteada pela política de defeitos read-only (achado, sem modificação do legado).
- Nenhuma alegação além da evidência. **Gate do estágio 8 apto a fechar.**

## Revisão de 2026-07-27 — escopo probatório e orçamento

Registrado após revisão crítica da dissertação. Não altera resultados; delimita o que eles sustentam.

- **Orçamento da campanha de fuzzing**: 120 gerações em modo *spread* + 30 em modo *burst*. As contagens brutas de achados **não são comparáveis entre casos** com orçamentos diferentes; usar taxa normalizada. Ver `casos/analise/PROVENIENCIA.md`.
- **Escopo de "0 violações de contrato"**: harness, contrato e adaptador têm a mesma proveniência (o mesmo pipeline). O resultado é **autoconsistência de schema**, não atestação independente de fidelidade. Atestação independente requer instrumento externo (RESTler).
- **Transferibilidade da suíte**: exercitada empiricamente em `casos/analise/transferibilidade/`. Dois achados: (i) cenários que **caracterizam** comportamento legado não transferem como critério de aceitação — contra uma reimplementação corrigida eles falham por construção, e devem ser marcados como detectores de mudança; (ii) a suíte depende de reinício de estado entre cenários, capacidade que **o contrato não especifica**.
