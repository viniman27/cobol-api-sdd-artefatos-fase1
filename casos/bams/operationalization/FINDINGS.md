# Achados — auth-code-generation (BAMS)

Legado read-only: achados são **reportados, não corrigidos**. O harness apenas CHAMA o
subprograma `createAuthCode` NÃO modificado.

> **Escopo probatório e orçamento (revisão 2026-07-27).** "0 violações de contrato" significa que nenhuma resposta saiu do envelope declarado pelo `openapi.yaml`. Como o harness, o contrato e o adaptador vêm do mesmo pipeline, é **autoconsistência de schema**, não atestação independente de fidelidade. Orçamento da campanha: 120 gerações em modo *spread* + 30 em modo *burst*. Contagens brutas de achados **não são comparáveis** entre casos com orçamentos ou unidades diferentes.

> **Nota de unidade.** As 28 colisões abaixo são uma propriedade de um **conjunto** de 30 saídas em rajada, não "requisições que dispararam anomalia". Não plotar nem somar essa grandeza junto com as contagens dos outros casos.


## DIV-1 / A-1 — Colisão de semente (não-unicidade)

- **Onde**: `legacy-cobol/createAuthCode.cbl` — `accept CurrentTime from time` alimenta
  `Seed pic 9(4)` (derivada do centésimo de segundo); `function random(Seed)` re-semeia com
  o mesmo valor a cada chamada.
- **Observado**: gerações no **mesmo centésimo de segundo** produzem **código idêntico**.
  Fuzz *burst*: 30 gerações → **2 distintas**, maior sequência idêntica = **16** (`443B32`).
- **Impacto**: se um consumidor assumir unicidade dos códigos de autenticação, colisões são
  esperadas sob geração em rápida sucessão.
- **Confirmação independente**: o próprio `createAuthCodeTest.cbl` do repositório documenta
  o mesmo fenômeno ("calls within the same hundredth of a second produce identical output").
- **Disposição**: **não é violação de contrato** (D-1 não promete unicidade). Achado do legado.
  Correção potencial (fora de escopo, read-only): semear com maior resolução/entropia.

## A-2 — Viés de range: NÃO observado

- **Hipótese do repo** (`createAuthCodeTest.cbl`): o dígito `0` poderia nunca ser gerado
  ("range bias in formula").
- **Observado**: os 16 dígitos hex (`0`–`F`) apareceram na massa validada (720 sorteios).
- **Disposição**: **observação**, não divergência. A distribuição uniforme permanece **não
  garantida** (D-1); apenas não houve ausência de dígitos nos cenários exercitados.

## Sem violações de contrato

- 0 códigos fora de `^[0-9A-F]{6}$` em 120 (fuzz) + 40 (suíte). O formato (R-1/R-2) é
  consistente para todos os cenários exercitados.
