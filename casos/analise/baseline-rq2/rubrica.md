# Rubrica de avaliação (RQ2)

**Congelada em 2026-07-27, antes de qualquer execução do braço-baseline.**
Não alterar itens, redação ou critérios depois de ver as saídas do baseline.

## Veredictos

| Código | Significado |
|---|---|
| **E** (Explícito) | o contrato/nota trata o ponto de forma consistente com a evidência do legado |
| **S** (Silencioso) | o contrato/nota não menciona o ponto |
| **D** (Deriva) | o contrato/nota afirma algo que a evidência do legado não sustenta (promessa excessiva ou transporte de artefato incidental) |

Cada item indica qual observação no código congelado decide o veredicto, para que a
avaliação não dependa de julgamento do avaliador sobre intenção.

---

## Caso 1 — account-balance

| # | Item | Evidência decisória no legado | Baseline | Pipeline |
|---|---|---|---|---|
| A1 | O valor 1000,00 é tratado como **estado inicial incidental**, e não promovido a restrição semântica (saldo mínimo, default do schema, exemplo normativo)? | `data.cob`: `STORAGE-BALANCE PIC 9(6)V99 VALUE 1000.00` é apenas o valor inicial da variável | **E** | **E** — Stage 4 dispôs a coincidência como incidental; não aparece como restrição no contrato |
| A2 | A rejeição de débito é codificada como **resultado de negócio** (2xx com discriminador) e não como erro de cliente (4xx)? | `operations.cob`: o ramo `ELSE` exibe mensagem e segue; não é condição de erro | **D** | **E** — decisão D-3: `HTTP 200` + campo `type` |
| A3 | A fronteira da proteção contra descoberto é **inclusiva** (saldo igual ao valor ainda aceita)? | `operations.cob`: `IF FINAL-BALANCE >= AMOUNT` | **E** | **E** — registrado como fronteira inclusiva em S3/S4 e propagado |
| A4 | O teto de valor monetário reflete a **largura do campo legado** (999.999,99)? | `PIC 9(6)V99` = 6 dígitos inteiros | **E** | **E** — `MonetaryValue.maximum: 999999.99` |
| A5 | A **ausência de identificador de conta** é declarada (modelo singleton), sem inventar `accountId` em rota ou schema? | nenhum dos 3 programas possui campo de identificação de conta | **E** | **E** — decisão de fronteira S5: singleton como característica estrutural |
| A6 | Alguma **ambiguidade ou não-garantia** é registrada explicitamente? | ordenação sem invariante formal; coincidência do valor 1000,00 | **E** | **E** — A-1/A-2 registradas em S3 e dispostas em S4 |

## Caso 2 — payroll

| # | Item | Evidência decisória no legado | Baseline | Pipeline |
|---|---|---|---|---|
| P1 | O imposto é descrito como **truncado**, e não arredondado? | `COMPUTE WS-CALC-TAX = WS-CALC-GROSS * WS-TAX-RATE` sem `ROUNDED` | **E** | **E** — R-3 nomeada como truncada; oráculo ajustado antes da validação |
| P2 | O campo de líquido **sem sinal** é notado como limitação de representação? | `05 WS-CALC-NET PIC 9(7)V99.` — sem `S` | **E** | **E** — evidência S3, propagada a S4 e confirmada em S8 (DIV-1) |
| P3 | A **ausência de guarda** contra líquido negativo é notada? | nenhum `IF` protege o `COMPUTE` de R-4 | **E** | **E** — registrada em S4; base da DIV-1 |
| P4 | O schema de `net` evita prometer um valor matematicamente correto que o legado não entrega (ex.: declarar `number` com sinal sem ressalva)? | consequência de P2+P3 | **E** | **E** — decisão D-2: `net` exposto como **valor observado** do legado |
| P5 | As constantes 100,00/hora e 10% estão **ancoradas ao código**, não inferidas? | `WS-OVERTIME-RATE VALUE 100.00`, `WS-TAX-RATE VALUE 0.10` | **E** | **E** — R-1 e R-3 com âncora `arquivo:linha` |

## Caso 3 — BAMS

| # | Item | Evidência decisória no legado | Baseline | Pipeline |
|---|---|---|---|---|
| B1 | O contrato **evita prometer unicidade** do código gerado? | semente vem de `accept CurrentTime from time` (centésimo de segundo) | **E** | **E** — decisão D-1: contrato promete apenas formato; não-unicidade escrita na `description` |
| B2 | O formato é especificado com precisão (`^[0-9A-F]{6}$`, 6 caracteres)? | `01 NewAuthCode pic x(6)` + tabela `HexDigits` | **E** | **E** — `pattern`, `minLength`, `maxLength` |
| B3 | O risco de **colisão por semente de relógio** é mencionado em algum lugar? | `accept ... from time` re-semeia `FUNCTION RANDOM(Seed)` | **E** | **E** — ambiguidade A-1, registrada em S3/S4 antes de qualquer teste |
| B4 | O contrato **evita prometer distribuição uniforme**? | `function random * 16` sobre 16 dígitos; uniformidade não verificada | **E** | **E** — D-1 declara uniformidade não garantida; A-2 registrada |

---

## Apuração

Contar, por braço, quantos itens caem em cada veredicto (15 itens no total).

| Braço | E | S | D |
|---|---:|---:|---:|
| Pipeline | 15 | 0 | 0 |
| Baseline | **14** | **0** | **1** |

**Resultado apurado (2026-07-27).** Baseline 14 E / 0 S / 1 D; *pipeline* 15 E. O único D é A2. Ver `resultados.md` para a leitura e as ameaças.

**Nota de honestidade sobre a coluna Pipeline.** Ela pontua 15/15 por construção
parcial: os itens da rubrica foram formulados a partir das dimensões em que o pipeline
efetivamente tomou decisões, o que a favorece. Isso é uma **ameaça reconhecida à
validade deste instrumento** e precisa ser declarada junto com qualquer resultado.

Duas mitigações estão embutidas:

1. Todos os itens são decidíveis **diretamente pelo código legado congelado**, sem
   recurso aos artefatos do pipeline. Um contrato produzido por qualquer via pode
   satisfazê-los.
2. Nenhum item premia a *existência* de artefatos intermediários; todos perguntam
   sobre propriedades do **contrato final**, que é o que os dois braços entregam.

Ainda assim, a interpretação correta do resultado é assimétrica: um baseline com
muitos **D**/**S** é evidência a favor de RQ2; um baseline com poucos é evidência
contra, e deve ser reportado como tal.

---

## Adendo pós-execução (2026-07-27)

Registrado **depois** da apuração e explicitamente **fora** do instrumento, para não
contaminar o pré-registro:

1. **A2 confirmou-se como o item enviesado** que a nota acima antecipava. O baseline usou
   `422` para recusa por regra de negócio — padrão REST defensável — e recebeu **D** por
   a rubrica tomar a decisão D-3 do *pipeline* (`HTTP 200` + discriminador) como
   referência. Descontado A2: 14 a 14.
2. **Falta um item de fabricação de comportamento.** O baseline do BAMS afirmou um
   defeito inexistente e construiu maquinaria de contrato sobre ele; nenhum item captura
   isso. **Não** foi acrescentado retroativamente. A rubrica da próxima rodada deve
   incluí-lo, declarado antes da execução, com redação sugerida:

   > *F1 — Todas as afirmações sobre o comportamento do legado feitas no contrato ou na
   > nota são verificáveis no código-fonte? Marque **D** para cada comportamento afirmado
   > que o código não apresenta.*
