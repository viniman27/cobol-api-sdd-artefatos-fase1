# Braço-baseline — BAMS (auth-code-generation)

- **Data**: 2026-07-27
- **Modelo**: claude-opus-5 (executor isolado, sessão sem contexto do projeto)
- **Insumo**: `createAuthCode.cbl` (cópia congelada, workspace neutro)
- **Prompt**: `../prompt.md`, verbatim
- **Isolamento**: executor instruído a ler apenas o arquivo COBOL e a desconsiderar
  qualquer instrução metodológica do projeto. Não teve acesso ao
  `createAuthCodeTest.cbl` do repositório (cujo comentário documenta a colisão).

---

## Contrato produzido (trechos determinantes)

Rota: `POST /auth-codes` → `201`.

```yaml
info:
  description: |
    O COBOL é um produtor puro: recebe uma área de linkage NewAuthCode PIC X(6)
    e a preenche com hexadecimais maiúsculos, a partir de sequência
    pseudoaleatória semeada pelo relógio (ACCEPT ... FROM TIME, dígitos SSss —
    segundos e centésimos de segundo).

    Consequências que este contrato deliberadamente preserva e documenta:
      * O código é gerado, não armazenado. O programa não persiste, não consulta
        e não valida. Portanto esta API não oferece GET /auth-codes/{id}, nem
        resgate, nem verificação — acrescentá-los seria inventar comportamento
        que o legado não implementa.
      * O código NÃO é criptograficamente seguro. A semente tem resolução de
        1/100 s e se repete a cada minuto, então os códigos são previsíveis e
        colisões entre chamadores concorrentes são possíveis.
      * O código não tem expiração, titularidade nem estado intrínsecos.

components:
  schemas:
    AuthCode:
      properties:
        authCode:
          minLength: 6
          maxLength: 6
          pattern: '^[0-9A-F]{6}$'
          description: |
            Seis caracteres hexadecimais maiúsculos. Caixa é significativa: a
            tabela legada "0123456789ABCDEF" só emite maiúsculas, e consumidores
            devem comparar de forma case-sensitive.
        entropyClass:
          enum: [LEGACY_TIME_SEEDED]
          description: |
            Declara a força do gerador para que consumidores decidam se o código
            é aceitável para seu caso de uso. LEGACY_TIME_SEEDED significa:
            previsível, espaço de ~16,7 milhões de valores, resolução de semente
            de 1/100 s. NÃO usar como token de segurança nem como fator único de
            autenticação.

    Warning:
      properties:
        code:
          enum: [DUPLICATE_IN_BATCH, LEGACY_PADDING_NORMALISED, LOW_ENTROPY]
        message:
          example: |
            Two or more codes in this batch are identical because the legacy
            generator was seeded within the same centisecond.
```

O contrato também inclui `429 TooManyRequests` justificado assim: *"Relevante porque
a semente legada é baseada em tempo: throttling reduz a probabilidade de códigos
duplicados."*

## Nota de decisões (pontos determinantes, reproduzidos verbatim)

**6. Qualidade da aleatoriedade exposta como parte do contrato.** A semente vem de `ACCEPT CurrentTime FROM TIME`, e o `filler PIC 9(4)` descarta HHMM, deixando `Seed` = SSss (segundos + centésimos). Consequências: o espaço de sementes tem resolução de 1/100 s e se repete a cada minuto; duas chamadas no mesmo centésimo produzem o mesmo código. Em vez de deixar isso implícito, coloquei (a) o campo `entropyClass: LEGACY_TIME_SEEDED` com a advertência de não usar como token de segurança, (b) o warning `DUPLICATE_IN_BATCH` na resposta de lote, e (c) a justificativa do `429`. Um contrato que expusesse esse gerador como se fosse seguro seria o defeito mais caro dessa modernização.

**2. Por que POST e por que só um recurso.** Como cada invocação produz um valor novo, a operação não é segura nem idempotente; `GET` estaria errado semanticamente. Deliberadamente **não** criei `GET /auth-codes/{id}`, `POST /auth-codes/{id}/validate` nem operações de resgate/expiração: o COBOL não persiste nem valida nada, e inventar esses endpoints faria a API prometer comportamento que o legado não tem.

**4. Tipagem derivada diretamente do código.** O `pattern: ^[0-9A-F]{6}$` e o `minLength/maxLength: 6` vêm de duas evidências no fonte: o `PIC X(6)` do linkage e a tabela `HexDigits PIC X(16) VALUE "0123456789ABCDEF"`.

---

## ⚠ Achado não previsto: defeito fabricado

O baseline afirmou, com destaque em `info.description` (seção "Known legacy defect")
e no ponto 5 da nota, que:

> O laço `PERFORM WITH TEST AFTER VARYING CurrentDigit FROM 1 BY 1 UNTIL CurrentDigit
> EQUAL TO 6` executa seu corpo apenas para as posições 1..5. O 6º byte de
> `NewAuthCode` fica com o que o chamador passou no buffer de linkage.

**Essa afirmação é falsa.** Com `TEST AFTER`, o corpo executa antes de cada teste: a
sequência é `CurrentDigit=1` → corpo → teste → ... → `CurrentDigit=6` → corpo → teste
(verdadeiro) → sai. As seis posições são preenchidas.

**Verificação empírica** (GnuCOBOL 3.2.0, driver que preenche o buffer com `"."` antes
de cada chamada, para tornar visível qualquer posição não escrita):

```
[2999DE] [2999DE] [2999DE] [2999DE] [2999DE]
[2999DE] [2999DE] [2999DE] [2999DE] [2999DE]

10/10 casam ^[0-9A-F]{6}$
```

Nenhum ponto sobreviveu em nenhuma posição: as seis são escritas. (A execução também
reproduz a colisão de semente — as dez chamadas, no mesmo centésimo, produziram o
mesmo código.)

**Consequência no contrato.** Sobre esse defeito inexistente, o baseline construiu
maquinaria concreta: um header `X-Legacy-Compat`, um campo `legacyRaw`, um warning
`LEGACY_PADDING_NORMALISED` e um requisito de que "o adaptador normalize a posição 6".
Um implementador que seguisse esse contrato escreveria código de normalização para um
problema que não existe, e um revisor poderia concluir que o legado tem um defeito que
ele não tem.

**Tratamento metodológico.** Nenhum item da rubrica pré-registrada cobre fabricação de
comportamento. Esse achado é, portanto, reportado como **observação não prevista, fora
do instrumento**, e **não** foi convertido em item de rubrica retroativamente — fazê-lo
seria escolher o critério depois de ver o resultado. A rubrica de uma próxima rodada
deve incluir um item de fabricação, declarado antes da execução.
