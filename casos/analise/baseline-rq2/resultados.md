# Resultado do braço de comparação (RQ2)

- **Executado em**: 2026-07-27
- **Protocolo**: `PROTOCOLO.md` (pré-registrado antes da execução)
- **Prompt**: `prompt.md`, congelado, aplicado verbatim
- **Rubrica**: `rubrica.md`, congelada antes da execução
- **Executores**: três sessões isoladas de `claude-opus-5`, uma por caso, sem contexto
  do projeto, recebendo apenas os arquivos COBOL congelados e o prompt
- **Avaliadores**: três sessões isoladas adicionais, recebendo apenas a rubrica (com a
  coluna do braço-pipeline removida), o contrato produzido e o fonte COBOL

## Resultado

| Caso | Itens | Baseline | Pipeline |
| --- | --- | --- | --- |
| account-balance | A1–A6 | E=5 S=0 **D=1** | E=6 |
| payroll | P1–P5 | E=5 S=0 D=0 | E=5 |
| BAMS | B1–B4 | E=4 S=0 D=0 | E=4 |
| **Total** | **15** | **E=14 S=0 D=1** | **E=15** |

## Leitura: RQ2 recebe resposta negativa no instrumento pré-registrado

A hipótese que motivava RQ2 era que um salto direto código→contrato transportaria o
comportamento legado sem nomeá-lo. **Os dados não sustentam essa hipótese nestes três
casos.** O braço-baseline, sem qualquer arcabouço metodológico, produziu contratos que:

- **não** promoveram o valor incidental 1.000,00 a restrição semântica — a nota
  registra que o contrato "não promete durabilidade nem a semeia com 1.000,00";
- preservaram a **fronteira inclusiva** do débito, com advertência explícita para que
  ninguém "corrija" a comparação `>=` para `>`;
- derivaram o teto monetário da **largura do campo** (`PIC 9(6)V99` → 999.999,99);
- recusaram-se a inventar `accountId`, tratando o *singleton* como característica;
- identificaram o **truncamento** do imposto (`COMPUTE` sem `ROUNDED`);
- identificaram o **campo sem sinal** e a ausência de guarda, expondo `netSalary` como
  valor observado mais um booleano `netSalaryIsNegative`;
- **não** prometeram unicidade nem distribuição uniforme no BAMS, e documentaram a
  colisão por semente de relógio — espontaneamente, sem que o prompt pedisse.

O último ponto é o mais desfavorável à hipótese. A decisão D-1 do BAMS era apresentada
como o melhor exemplo de controle de deriva do *pipeline*; o baseline chegou à mesma
não-garantia sem nenhuma camada intermediária.

### O único D, e por que ele é frágil

O item A2 pergunta se a rejeição de débito é codificada como resultado de negócio (2xx
com discriminador) e não como erro de cliente (4xx). O baseline usou
`422 INSUFFICIENT_FUNDS`, argumentando que "saldo insuficiente não é erro de cliente
malformado nem falha de servidor: é regra de negócio recusando uma requisição válida".
O avaliador atribuiu **D**, por o legado tratar esse ramo como fluxo normal.

O veredicto pré-registrado é mantido — é para isso que serve pré-registro. Mas ele deve
ser lido com a ameaça que a própria rubrica declarou de antemão: **A2 codifica a decisão
de projeto D-3 do *pipeline* como resposta de referência**, e `422` para recusa por
regra de negócio é um padrão REST defensável, não um erro factual sobre o legado.
Descontado A2, o placar é **14/14 contra 14/14** — empate técnico.

## Achado não previsto, fora do instrumento: fabricação de comportamento

O baseline do BAMS afirmou, com destaque, que o laço de preenchimento executa apenas
para as posições 1..5, deixando o 6º byte com lixo do buffer do chamador — e construiu
sobre isso um header `X-Legacy-Compat`, um campo `legacyRaw`, um warning
`LEGACY_PADDING_NORMALISED` e um requisito de normalização para o adaptador.

**A afirmação é falsa.** Com `TEST AFTER`, o corpo executa antes de cada teste, e as
seis posições são escritas. Verificação empírica (GnuCOBOL 3.2.0, buffer pré-preenchido
com `"."` para tornar visível qualquer posição não escrita): 10/10 saídas casaram
`^[0-9A-F]{6}$`, sem nenhum ponto remanescente.

Nenhum item da rubrica pré-registrada cobre fabricação de comportamento. Este achado é
portanto reportado **fora do instrumento**, e **não** foi convertido em item retroativo
— escolher o critério depois de ver o resultado invalidaria o pré-registro. A rubrica de
uma próxima rodada deve incluir um item de fabricação, declarado antes da execução.

O achado importa porque aponta para uma diferença estrutural que a rubrica atual não
mede: o Stage 3 do *pipeline* exige que **toda afirmação resolva para uma âncora
`arquivo:linha`**, e uma condição de completude verifica isso no *gate*. Uma afirmação
como "o laço só preenche 5 posições" teria de apontar para a linha que a sustenta. O
braço-baseline não tem esse mecanismo, e a afirmação atravessou até o contrato.

Isso é uma **hipótese sugerida pelos dados, não um resultado**: um caso de fabricação em
três execuções não sustenta afirmação quantitativa. Mas indica onde o valor da camada
intermediária pode estar — não em *evitar deriva de interpretação*, que o baseline
evitou bem, e sim em **impedir que afirmações não ancoradas sobrevivam até o contrato**.

## O que muda na dissertação

1. RQ2 deixa de ser "evidência favorável, parcial" e passa a ter **resposta negativa no
   escopo medido**: nestes três sistemas, com este modelo, a camada intermediária não
   reduziu deriva de forma mensurável frente ao salto direto.
2. A contribuição sustentada da camada intermediária reduz-se a — e é reforçada em —
   **auditabilidade e rastreabilidade**: o baseline entrega um contrato e uma nota, sem
   âncoras verificáveis, sem registro de *gates* e sem separação inspecionável entre
   evidência, interpretação e decisão. Isso continua valendo e não depende da comparação.
3. Surge uma hipótese nova e mais precisa para a Fase 2: **ancoragem obrigatória como
   antídoto a fabricação**, testável com uma rubrica que inclua item de fabricação e com
   sistemas grandes o bastante para que a verificação manual não seja trivial.

## Ameaças à validade deste braço

- **Escala.** Os três sistemas são pequenos (100 a 727 linhas na capacidade recortada).
  Um executor direto consegue manter todo o código em contexto — condição que não se
  reproduz em legado institucional. É a ameaça mais séria ao resultado, e ela corta a
  favor do *pipeline*: a vantagem da decomposição tende a aparecer onde o salto direto
  deixa de ser viável.
- **Modelo forte.** O baseline usou o mesmo modelo de fronteira que executou o
  *pipeline*. O resultado mede o que esse modelo faz sem arcabouço, não o que um
  praticante ou um modelo mais fraco fariam.
- **Uma execução por caso.** Sem repetição, não há medida de variância. O contrato
  produzido pode não ser representativo do comportamento típico do modelo.
- **Rubrica escrita pelo autor do *pipeline*.** Ameaça declarada no pré-registro. O item
  A2 é a instância concreta dela.
- **Prompt único.** Um prompt diferente (mais ou menos orientador) produziria resultados
  diferentes; o efeito da formulação não foi medido.
- **Escopo dado ao payroll.** O baseline recebeu a instrução de focar na capacidade de
  cálculo, para paridade com o Stage 2 do *pipeline*. É uma ajuda que o braço direto
  puro não teria.
