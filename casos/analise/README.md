# Análises transversais aos três casos

Artefatos que não pertencem a um caso específico: proveniência, instrumentos de medida
e experimentos que atravessam os três sistemas. Criados em 2026-07-27, na revisão
crítica da dissertação de qualificação.

## Conteúdo

| Diretório / arquivo | O que é | Estado |
| --- | --- | --- |
| `PROVENIENCIA.md` | Repositórios, *commits* congelados, verificação byte a byte contra o *upstream*, ambiente de execução, versões de modelo, orçamentos de *fuzzing* | Verificado |
| `DISCIPLINA-DE-EVIDENCIA.md` | As sete regras (R-E1..R-E7) que governam como resultados são reportados, com o caso motivador de cada uma | Vigente |
| `custo/` | Instrumento de apuração de custo (RQ7) e relatório | **Executado** |
| `transferibilidade/` | Experimento que submete a suíte derivada a um segundo *backend* | **Executado** |
| `baseline-rq2/` | Braço de comparação de RQ2: protocolo pré-registrado, execuções e apuração | **Executado** |
| `ancoragem/` | Verificador de ancoragem: condição de gate mecânica do Stage 3 | **Em uso** |
| `div2/` | Caracterização isolada do DIV-2 (perda de centavos no `ACCEPT`) | **Executado** |

## `custo/` — RQ7

`extrair-custo.py` reconstrói o consumo de *tokens* por caso e por estágio a partir do
transcript de sessão do Claude Code, por heurística de atribuição sobre os caminhos de
arquivo tocados. É **instrumentação retrospectiva**, não medição ao vivo; as ressalvas
estão no cabeçalho do script e no relatório.

Resultado principal: o custo marginal por caso cai para 37% (2º) e 26% (3º) da primeira
execução, e os estágios de reconstrução semântica (S3–S5) respondem por ~17% do
consumo, contra ~50% de operacionalização e validação.

```bash
cd custo
python3 extrair-custo.py ~/.claude/projects/<slug>/<sessionId>.jsonl --json custo-fase1.json
```

## `transferibilidade/` — RQ3/RQ4

Executa a mesma suíte contra dois *backends* atrás do mesmo contrato: o adaptador que
dirige o COBOL não modificado e uma reimplementação de referência em Node com **uma**
divergência deliberada.

```bash
cd transferibilidade && ./executar.sh
```

Requer GnuCOBOL 3.2 e Node 20+. Dois achados: cenários que caracterizam comportamento
legado não transferem como critério de aceitação; e a suíte depende de reinício de
estado, capacidade que o contrato não especifica.

## `baseline-rq2/` — RQ2, executado

Executado em 2026-07-27. Três sessões isoladas produziram os contratos-baseline
(`execucoes/`), e três sessões avaliadoras adicionais aplicaram a rubrica cega.

**Resultado: RQ2 recebe resposta negativa no escopo medido.** Baseline **14/15**,
pipeline 15/15 — e 14 a 14 descontado o item A2, o único enviesado a favor do pipeline
(ver `resultados.md`). O salto direto não produziu a deriva prevista: não transportou o
valor incidental 1.000,00, preservou a fronteira inclusiva, derivou o teto do campo,
identificou o truncamento e o campo sem sinal, e não prometeu unicidade no BAMS.

**Achado fora do instrumento**: o baseline do BAMS *fabricou* um defeito inexistente
(alegou que o laço preenche só 5 das 6 posições) e construiu maquinaria de contrato
sobre ele. Refutado empiricamente com GnuCOBOL. Não foi convertido em item de rubrica
retroativamente; a rubrica da próxima rodada deve incluir um item de fabricação,
declarado antes da execução.

Arquivos: `PROTOCOLO.md` (desenho e regra de contaminação), `prompt.md` (congelado),
`rubrica.md` (15 itens, fixados antes da execução), `execucoes/` (saídas brutas),
`resultados.md` (apuração, leitura e ameaças).

## `ancoragem/` — condição de gate do Stage 3

`verificar-ancoras.py` torna executável a exigência de que toda evidência `E-n` resolva
para uma âncora `arquivo:linha` no legado congelado. Checa existência do arquivo (A2),
validade do intervalo (A3) e presença de âncora (A1) como condições bloqueantes; a
conferência de citação literal (A4) é aviso, porque artefatos condensam trechos de
forma legítima.

```bash
python3 ancoragem/verificar-ancoras.py \
  ../<caso>/.sdd/specs/legacy-evidence-*/legacy-evidence-spec.md ../<caso>/legacy-cobol
```

Estado em 2026-07-27: os três casos satisfazem o gate (18/18, 22/22 e 14/14). A
primeira execução reprovou o BAMS em 11/14, por E-9 a E-11 localizarem a evidência por
descrição em vez de intervalo; corrigido pela inclusão dos números de linha.

A regra correspondente está em `<caso>/.sdd/settings/rules/anchor-verification.md`, e a
motivação é o achado de fabricação registrado em `baseline-rq2/resultados.md`.

## `div2/` — caracterização da perda de centavos

`caracterizar-div2.sh` reproduz o DIV-2 fora do programa legado, em seis linhas de
COBOL que apenas declaram o campo e o leem por `ACCEPT`.

Resultado: o `ACCEPT` lê no máximo tantos caracteres quantas forem as posições de dígito
do campo. Em `PIC 9(6)V99` são oito, e o ponto decimal ocupa uma delas, de modo que
valores com seis dígitos inteiros perdem o último. O mesmo valor em `PIC 9(7)V99` é
preservado.

Isso resolve a atribuição que estava pendente: o legado declara um campo cujo limite
superior exige nove caracteres e o lê por um canal que aceita oito, deixando cerca de
quatro quintos do domínio declarado inalcançáveis pelo próprio programa, sem validação. O conflito é
do legado; a forma da perda é definida pela implementação.

```bash
cd div2 && ./caracterizar-div2.sh
```
