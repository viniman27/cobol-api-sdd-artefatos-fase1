# Experimento de transferibilidade da suíte — Fase 1 (RQ3/RQ4)

**Data**: 2026-07-27
**Reprodução**: `./executar.sh` (GnuCOBOL 3.2.0, Node 24)

## Motivação

A dissertação afirma, em três pontos, que a suíte de validação é um **ativo
transferível**: por ser fraseada contra o contrato e aceitar `TARGET_BASE_URL`,
poderia ser reexecutada contra qualquer implementação futura que respeite o mesmo
contrato. Até esta execução, isso era uma **propriedade de projeto declarada, nunca
exercida** — a suíte jamais havia sido apontada para um segundo backend.

Este experimento converte a alegação em evidência.

## Desenho

Para dois dos três casos, construiu-se uma **reimplementação de referência** em Node,
sem COBOL, atrás do mesmo `openapi.yaml`, fiel às regras nomeadas do Stage 4 e com
**uma única divergência deliberada e isolada**:

| Caso | Reimplementação | Divergência deliberada |
|---|---|---|
| payroll | `reimplementacao-payroll/` | líquido representado **com sinal** (corrige DIV-1) |
| account-balance | `reimplementacao-account-balance/` | aritmética exata em centavos (não reproduz DIV-1/DIV-2) |

O desenho é de **discriminação**: a suíte deve concordar em tudo que é contrato e
discordar exatamente onde a implementação diverge do legado — nem mais, nem menos.

O terceiro caso (BAMS) foi deixado fora: sua validação é por propriedade sobre um
gerador não determinístico, e uma reimplementação com outro gerador não produziria um
teste de discriminação interpretável.

## Resultados

| Execução | Resultado |
|---|---|
| payroll — suíte vs COBOL legado | **7/7** |
| payroll — suíte vs reimplementação | **6/7** (falha V-7) |
| account-balance — suíte vs COBOL legado | **8/8** |
| account-balance — suíte original vs reimplementação | **5/8** (falham V-3, V-4, V-7) |
| account-balance — suíte adaptada vs reimplementação | **8/8** |

## Achado 1 — a suíte discrimina, com zero falsos positivos (payroll)

Dos 7 cenários, 6 passaram contra ambos os backends. A única divergência foi **V-7**,
exatamente o cenário que caracteriza DIV-1:

```
✖ V-7: net matematicamente negativo é exposto como observado (anomalia A-1)
  AssertionError: Expected "actual" to be strictly unequal to: -5000
  actual: -5000
```

A reimplementação devolve `-5000` (o líquido matematicamente correto); o legado devolve
`+5000` (valor absoluto, campo `PIC 9(7)V99` sem sinal). A suíte detectou **a única
diferença injetada e nenhuma outra**.

**Consequência metodológica — a suíte contém dois tipos de cenário que não transferem
do mesmo jeito:**

- **Cenários de conformidade com o contrato** (V-1..V-6): transferem literalmente.
  Passam contra qualquer implementação correta.
- **Cenários de caracterização do legado** (V-7): **não transferem** — eles codificam
  um comportamento observado que uma reimplementação corrigida, por definição, não
  reproduz. Contra um backend novo, funcionam como **detectores de mudança**, não como
  critérios de aceitação.

Isso não é defeito da suíte; é a suíte funcionando. Mas obriga a uma qualificação que
a dissertação não fazia: *a suíte é transferível como detector de divergência; apenas
o seu subconjunto de conformidade é transferível como critério de aceitação.* Cenários
que caracterizam DIV-*n* precisam ser marcados como tal, sob pena de uma
reimplementação corrigida ser lida como regressão.

## Achado 2 — a suíte carrega uma dependência não especificada pelo contrato

Contra a reimplementação de `account-balance`, a suíte original falhou 3 de 8
cenários. Nenhuma falha é comportamental: todas decorrem de **estado acumulado entre
cenários**. V-3 esperava debitar sobre 1000,00, mas encontrou 1100,00 deixado por V-2.

A causa é estrutural. A suíte reinicia a sessão antes de cada cenário; contra o legado
isso é obtido **subindo um processo COBOL novo**. O contrato, porém, **não expõe
nenhuma operação de reinício de estado** — logo, um backend externo não tem como
oferecer essa semântica de modo padronizado. A suíte depende de uma capacidade que o
contrato não especifica.

Acrescentando um gancho explícito fora do contrato (`POST /__test__/reset`, ver
`suite-adaptada/`), a mesma suíte passa **8/8**, confirmando que a divergência era de
protocolo de teste, não de comportamento.

**Consequência**: para uma suíte ser genuinamente transferível, o contrato precisa ou
(i) especificar o gerenciamento de estado/sessão, ou (ii) declarar o gancho de teste
como pré-requisito de conformidade. Este é precisamente o tipo de decisão que o
Stage 5/6 deveria registrar — e não registrou. É uma lacuna do pipeline exposta pelo
próprio pipeline.

## Consequência para as afirmações da dissertação

O que **passa a ser sustentável** (antes não era):

- A suíte foi de fato reexecutada contra um segundo backend independente.
- Ela discriminou a divergência injetada com precisão, sem falsos positivos (payroll).
- Sob paridade de protocolo de estado, houve concordância total (account-balance 8/8).

O que precisa ser **qualificado**:

- "Suíte transferível" vale integralmente para os cenários de conformidade; os de
  caracterização de legado transferem como detectores, não como critérios.
- A transferibilidade depende de uma capacidade de reinício de estado que o contrato
  atual não especifica.

## Ameaças à validade deste experimento

- As reimplementações foram escritas **pelo mesmo executor**, com conhecimento do
  contrato e das divergências. Elas testam a capacidade de discriminação da suíte, não
  a sua robustez frente a uma implementação independente de boa-fé.
- Duas divergências, uma por caso. Não caracteriza a sensibilidade da suíte a classes
  amplas de defeito.
- BAMS ficou fora, então o resultado não cobre a modalidade de validação por
  propriedade.
