# Verificação de ancoragem — condição de gate do Stage 3

## Regra

O Stage 3 (Legacy Evidence) **não passa no gate** enquanto toda evidência `E-n` não
resolver para uma âncora verificável no legado congelado.

Verificação mecânica, executada antes da revisão humana:

| Check | Exigência | Bloqueia o gate? |
| --- | --- | --- |
| A1 | a evidência declara ao menos uma âncora `arquivo:linha` ou `arquivo:início-fim` | **sim** |
| A2 | o arquivo existe no diretório do legado congelado | **sim** |
| A3 | o intervalo está dentro dos limites do arquivo | **sim** |
| A4 | a citação entre crases, quando reconhecível como código, ocorre no intervalo | não — aviso |

A4 não bloqueia porque artefatos condensam trechos de forma legítima: escrever
`LINKAGE PASSED-OPERATION PIC X(6)` para duas linhas do fonte é prática correta, e
exigir literalidade produziria falso positivo. O aviso existe para direcionar a
inspeção humana, não para reprovar.

Âncoras podem ser curtas (`:69`) quando o arquivo estiver declarado no cabeçalho da
seção; o verificador resolve o contexto.

## Execução

```bash
python3 casos/analise/ancoragem/verificar-ancoras.py \
  <caso>/.sdd/specs/legacy-evidence-*/legacy-evidence-spec.md \
  <caso>/legacy-cobol
```

Código de saída 0 satisfaz a condição; 1 reprova o gate.

## Por que esta regra existe

No braço de comparação de RQ2 (`casos/analise/baseline-rq2/`), um executor sem
pipeline afirmou que o laço de `createAuthCode` preenchia apenas 5 das 6 posições do
código gerado. A afirmação é falsa — verificada por execução em GnuCOBOL 3.2 — e
atravessou até o contrato, gerando um cabeçalho HTTP, um campo de resposta e um
requisito de normalização para um defeito inexistente.

A exigência de ancoragem já constava do template do Stage 3, mas era conferida por
inspeção. Uma afirmação sem âncora que resolva para linha real não teria sobrevivido a
uma verificação mecânica. Tornar a exigência executável é a resposta direta a esse
achado.

## O que a regra não faz

Ancoragem é condição **necessária, não suficiente**. O verificador confirma que a
afirmação aponta para código que existe; não confirma que a interpretação daquele
código está correta. O julgamento semântico permanece humano, no gate.

## Estado de conformidade (2026-07-27)

| Caso | Evidências ancoradas | Gate |
| --- | --- | --- |
| account-balance | 18/18 | satisfeito (2 avisos A4) |
| payroll | 22/22 | satisfeito |
| BAMS | 14/14 | satisfeito (2 avisos A4) |

Os três casos satisfazem a condição. As pendências originalmente detectadas no BAMS
(E-9 a E-11, que localizavam a evidência por descrição em vez de intervalo) foram
corrigidas pela inclusão dos números de linha de `createAuthCodeTest.cbl`, sem
alteração de interpretação.
