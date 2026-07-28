# Custo de execução do pipeline — Fase 1 (RQ7)

**Data da análise**: 2026-07-27
**Instrumento**: `extrair-custo.py` (neste diretório)
**Fonte**: transcript da sessão Claude Code `69853466-cba8-4385-87c0-63e0f847b17e`
**Janela**: 2026-07-06T20:26Z → 2026-07-21T15:27Z
**Modelos**: `claude-opus-4-8` (1.575 turnos, 92,8% da saída) e `claude-fable-5` (139 turnos, 7,2%)

## Natureza do dado — ler antes de citar

Esta é uma **instrumentação retrospectiva**, não medição ao vivo. A atribuição de um
turno a um par (caso, estágio) é feita por heurística sobre os caminhos de arquivo
tocados pelas chamadas de ferramenta: o turno herda o último marcador observado.
Consequências que precisam ser declaradas em qualquer citação destes números:

1. **A fronteira entre estágios é aproximada.** Turnos de transição (revisão do
   pesquisador, correções que atravessam artefatos) caem no estágio corrente, não
   em um bucket próprio.
2. **S1 do `account-balance` está inflado** (282k tokens de saída, ~3× os demais S1).
   Esse bucket absorveu o trabalho de configuração do framework SDD v2, que é custo
   único do projeto e não custo do estágio. Tratar como teto, não como valor típico.
3. **Não há separação entre trabalho produtivo e retrabalho.** Ciclos descartados
   antes de um gate contam junto.
4. **Os números medem o custo do LLM, não o custo humano.** O esforço de revisão do
   pesquisador em cada gate não está instrumentado.

A conversão para valor monetário depende do tier de preço vigente na data de
execução e não é reportada aqui; a unidade de RQ7 é consumo de tokens.

## Saída (output tokens) por estágio e por caso

| Estágio | account-balance | payroll | BAMS |
|---|---:|---:|---:|
| S1 Pipeline Scope | 282.086¹ | 24.172 | 26.293 |
| S2 Capability Selection | 68.939 | 16.811 | 17.200 |
| S3 Legacy Evidence | 81.682 | 30.366 | 27.836 |
| S4 Capability Semantics | 51.262 | 21.703 | 22.365 |
| S5 Canonical Data Boundary | 44.978 | 22.130 | 20.971 |
| S6 API Contract | 110.262 | 40.261 | 33.128 |
| S7 Adapter Behavior | 50.418 | 23.137 | 28.060 |
| S8 Semantic Validation | 264.371 | 72.973 | 34.516 |
| Operacionalização (S7–S8) | 196.618 | 177.633 | 91.810 |
| **Total** | **1.150.616** | **429.186** | **302.179** |

¹ inclui a configuração do framework (custo único do projeto), ver ressalva 2.

## Entrada por caso

| Caso | Entrada faturável (input + cache write) | Cache read |
|---|---:|---:|
| account-balance | 5.931.132 | 320.161.518 |
| payroll | 2.980.868 | 262.772.609 |
| BAMS | 3.414.230 | 243.001.427 |

O volume de *cache read* (860M no total) domina a entrada e reflete o padrão de
trabalho do Claude Code: o contexto do projeto é relido a cada turno a partir do
cache de prompt. É a métrica menos comparável entre execuções, porque depende da
duração da sessão e da política de cache, não do tamanho do problema.

## Resultado principal: o custo marginal por caso cai fortemente

| Caso | Saída total | Relativo ao 1º caso |
|---|---:|---:|
| account-balance (1º) | 1.150.616 | 100% |
| payroll (2º) | 429.186 | **37%** |
| BAMS (3º) | 302.179 | **26%** |

A queda persiste mesmo descontando a configuração do framework do S1 do primeiro
caso (1.150.616 − 282.086 + ~25.000 ≈ 894k, o que ainda coloca payroll em ~48% e
BAMS em ~34%).

Duas leituras, ambas relevantes para a Fase 2:

- **Favorável a RQ7/RQ8**: o custo do pipeline não escala linearmente com o número
  de capacidades. O investimento pesado é a primeira execução, que estabiliza
  templates, convenções de ancoragem e formato dos artefatos. Casos subsequentes
  reaproveitam essa estrutura.
- **Ressalva**: os três casos são pequenos e do mesmo executor na mesma sessão. A
  queda mistura dois efeitos que este desenho não separa — maturação dos templates
  (transferível) e aprendizado do executor sobre o próprio pipeline (não
  transferível). Distingui-los exige a Fase 2, com executor diferente ou intervalo
  longo entre execuções.

## Distribuição do custo entre estágios

Somando os três casos, os estágios mais caros são **operacionalização (S7–S8)** e
**validação semântica (S8)** — juntos ~50% da saída total. Os estágios documentais
de reconstrução semântica (S3–S5), que concentram a contribuição metodológica
central da pesquisa, custam ~17% do total.

Isso qualifica a discussão de viabilidade: o gasto está majoritariamente na
materialização em código e testes, não na camada intermediária de especificação que
a pesquisa propõe. A camada que o trabalho defende é a mais barata do pipeline.

## Reprodução

```bash
python3 extrair-custo.py \
  ~/.claude/projects/-Users-viniciusassumpcao-Documents-C-digos-Mestrado-com-spec/69853466-cba8-4385-87c0-63e0f847b17e.jsonl \
  --json custo-fase1.json
```

Saída completa em `custo-fase1.json`.
