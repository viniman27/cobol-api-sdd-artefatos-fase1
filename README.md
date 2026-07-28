# Artefatos da Fase 1

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.21648170.svg)](https://doi.org/10.5281/zenodo.21648170)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Artefatos de reprodução da dissertação de qualificação **“Extração e Construção de
APIs a partir de Sistemas Legados COBOL com LLMs sob uma Abordagem
Specification-Driven: Um Estudo Multi-Caso”** (PPCA/UnB, 2026).

A Fase 1 é um estudo multi-caso de replicação: o mesmo *pipeline*
specification-driven de oito estágios, sem alterações metodológicas, aplicado a
três sistemas COBOL públicos de domínios distintos e, em cada um, operacionalizado
contra o **COBOL legado não modificado**.

> **Disciplina terminológica.** Os relatórios deste repositório afirmam
> *consistência comportamental para os cenários e propriedades exercitados* e
> *confiança baseada em testes* — nunca verificação, equivalência ou preservação de
> semântica. Essa distinção é resultado metodológico do trabalho, não cautela
> retórica.

## Da alegação ao arquivo

Cada linha corresponde à Tabela 3.4 da dissertação. `<caso>` é
`account-balance`, `payroll` ou `bams`.

| Alegação | Caminho |
|---|---|
| Oito artefatos formais aprovados por caso (S1–S8) | `casos/<caso>/.sdd/specs/` |
| Legado executado **não modificado** | `casos/<caso>/legacy-cobol/` ¹ |
| Adaptador, suíte transferível e *harness* de *fuzzing* (S7–S8) | `casos/<caso>/operationalization/` |
| Divergências reportadas e não corrigidas | `casos/<caso>/operationalization/FINDINGS.md` |
| Linha de base de RQ2 (§5.6) | `casos/analise/baseline-rq2/` |
| Transferibilidade da suíte (§5.7) | `casos/analise/transferibilidade/` |
| Custo por caso e por estágio (§5.8) | `casos/analise/custo/` |
| 54/54 evidências ancoradas (§5.9) | `casos/analise/ancoragem/verificar-ancoras.py` |
| Caracterização do DIV-2 (§5.2.1) | `casos/analise/div2/caracterizar-div2.sh` |
| Proveniência e ambiente de execução | `casos/analise/PROVENIENCIA.md` |

¹ Obtido por `scripts/fetch-legado.sh`, não redistribuído — ver
[NOTICE-legado.md](NOTICE-legado.md).

## Reprodução

### Pré-requisitos

| Ferramenta | Versão usada no estudo |
|---|---|
| GnuCOBOL | 3.2.0 |
| Node.js | 24.15.0 |
| Python | 3 (apenas para os instrumentos de análise) |
| git | qualquer |

O estudo rodou em macOS/Apple Silicon. A forma específica da perda de precisão
documentada em DIV-2 depende da implementação do compilador; ver
`casos/analise/div2/`.

### 1. Obter os legados COBOL

```bash
./scripts/fetch-legado.sh
```

Clona os três repositórios de origem nos *commits* fixados, copia os arquivos e
confere os 28 contra `scripts/MANIFEST-legado.sha256`. É assim que a afirmação de
verificação byte a byte da Seção 3.4 da dissertação se torna executável.

### 2. Executar um caso

```bash
cd casos/account-balance/operationalization
npm run build     # compila o COBOL legado (GnuCOBOL), sem modificá-lo
npm start         # sobe o adaptador HTTP conforme openapi.yaml
npm test          # suíte transferível, fraseada contra o contrato
npm run fuzz      # fuzzing baseado em propriedades
```

Mesmos comandos para `payroll` e `bams`.

A suíte aceita `TARGET_BASE_URL`, o que permite reexecutá-la contra qualquer
implementação que respeite o mesmo contrato — é essa propriedade que o experimento
de transferibilidade submete a teste.

### 3. Reexecutar os experimentos transversais

```bash
./casos/analise/transferibilidade/executar.sh   # suíte contra um 2º backend
python3 casos/analise/ancoragem/verificar-ancoras.py   # gate mecânico do Stage 3
./casos/analise/div2/caracterizar-div2.sh              # perda de centavos no ACCEPT
python3 casos/analise/custo/extrair-custo.py           # custo por caso e estágio
```

O protocolo, o *prompt* congelado, a rubrica de quinze itens e as execuções da
linha de base de RQ2 estão em `casos/analise/baseline-rq2/` e são material
documental — não há script a reexecutar, por dependerem de sessões de LLM.

## Limites que estes artefatos não escondem

- **Zero violações de contrato é autoconsistência.** O *harness*, o contrato e o
  adaptador foram produzidos pelo mesmo *pipeline*. O resultado verifica
  conformidade ao `openapi.yaml` escrito por esse mesmo processo, não fidelidade
  atestada por instrumento independente.
- **O *fuzzer* é um substituto do RESTler**, sem estado entre requisições. Não
  reproduz a exploração *stateful* de sequências de chamadas.
- **A instrumentação de custo é retrospectiva**, por heurística de atribuição sobre
  o transcript, e cobre apenas o consumo do LLM — não o esforço humano nos *gates*.
- **A avaliação foi feita por inspeção do mesmo pesquisador** que produziu os
  artefatos, sem instrumento independente nem medida de concordância.
- **A linha de base de RQ2 teve uma execução por caso**, com o mesmo modelo de
  fronteira que executou o *pipeline*, e rubrica redigida pelo autor.

## Licenciamento

O trabalho próprio do autor está sob [MIT](LICENSE). Os sistemas COBOL legados são
de terceiros, não são redistribuídos aqui e têm licenciamento próprio —
ver [NOTICE-legado.md](NOTICE-legado.md).

## Citação

Depósito permanente: [`10.5281/zenodo.21648170`](https://doi.org/10.5281/zenodo.21648170)
(DOI de conceito, resolve sempre para a versão mais recente).

Metadados completos em [CITATION.cff](CITATION.cff).
