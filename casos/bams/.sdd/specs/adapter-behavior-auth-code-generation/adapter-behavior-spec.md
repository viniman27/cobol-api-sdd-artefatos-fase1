# Especificação de Comportamento do Adaptador — Auth Code Generation

## Propósito

Especifica o *wrapper* que conecta o contrato ao subprograma legado não modificado `createAuthCode`, via um **harness** que o `CALL`. Base para a validação (estágio 8). O adaptador realiza o contrato; não o reinterpreta.

## Disciplina de Integridade do Adaptador

- Realiza o contrato; desvios = revisão upstream / `D-n`. Legado read-only; a regra de geração executa no núcleo. Nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Contrato de API — auth-code-generation** (gate 2026-07-21); `openapi.yaml`, `D-1..D-3` vinculantes. C1–C4.

## Seção 2: Modelo de Adaptação

### 2.1 Estratégia (D-4)

Wrapper em camadas: (1) rota HTTP, (2) adaptador/mapeador, (3) binding Node→COBOL, (4) **harness** COBOL — um driver que `CALL 'createAuthCode' USING code` e `DISPLAY code` —, (5) núcleo `createAuthCode.cbl` **não modificado**. O harness (análogo ao `createAuthCodeTest.cbl` do repo) é compilado junto ao subprograma; **não** altera o núcleo.

### 2.2 Autoridade Semântica e Ambiente

Prevalecem os artefatos upstream. Compilar o harness junto ao subprograma não modificado é **preparação de ambiente**, não modificação de código.

## Seção 3: Mapeamento de Comportamento

| Contrato | Comportamento legado | Resultado |
| --- | --- | --- |
| `POST /auth-codes` | harness `CALL createAuthCode` (`createAuthCode.cbl:17-25`) → `DISPLAY` do código | 201 `{ authCode }` (valor do legado, sem alteração) |

O adaptador traduz; não recomputa a geração. O `authCode` é o valor produzido pelo legado.

## Seção 4: Modelo de Estado

- **Sem estado persistente**: cada geração é independente. O seed é do relógio, no legado; o adaptador **não** gerencia seed nem introduz determinismo.

## Seção 5: Comportamento de Erro e de Borda

| Situação | Camada | Resposta |
| --- | --- | --- |
| Binding/harness/legado indisponível | 3/4 | 5xx erro de integração |
| Saída fora de `^[0-9A-F]{6}$` | 2 | 5xx integração (sonda de fidelidade; não deveria ocorrer se `R-1`/`R-2` valem) |
| Propriedades (unicidade/distribuição) | — | **não mascaradas**; observadas no estágio 8 |

## Seção 6: Notas de Implementação e Suíte Transferível

- Notas não-autoritativas: harness como binding; código/execução são operacionalização do estágio 8; `createAuthCode.cbl` intocado.
- A suíte deve ser fraseada contra o contrato (`openapi.yaml`), **property-based**: propriedades de formato/alfabeto em massa + sondas de unicidade (colisão) e cobertura (range). Transferível a outra implementação atrás da mesma API.

## Seção 7: Gate de Completude e Condição de Entrada do Estágio 8

- [x] Autoridade e legado read-only (Seção 1) — R1
- [x] Estratégia `D-4` (harness) e ambiente vs. núcleo (Seção 2) — R2
- [x] Mapeamento da operação (Seção 3) — R3
- [x] Modelo de estado (sem estado) (Seção 4) — R4
- [x] Erro/borda distinguidos; propriedades não mascaradas (Seção 5) — R5
- [x] Notas não-autoritativas e suíte property-based (Seção 6) — R6
- [x] Sem reinterpretação do contrato — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-21)

**Condição de entrada do estágio 8**: gate aprovado; mapeamentos suficientes para derivar cenários/propriedades. **Satisfeita.**
