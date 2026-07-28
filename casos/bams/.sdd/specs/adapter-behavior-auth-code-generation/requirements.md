# Documento de Requisitos — adapter-behavior-auth-code-generation

## Descrição do Projeto (Entrada)

Estágio 7 (Adaptador) do run BAMS. Especificar o *wrapper* que conecta o contrato ao **subprograma legado não modificado** `createAuthCode`: um **harness** (driver mínimo, análogo ao `createAuthCodeTest` do repo) que `CALL createAuthCode` e emite o código; o binding executa esse harness e faz o parsing do `AuthCode`; validação da forma na borda; e a suíte transferível/property-based contra o contrato. Herda o gate do estágio 6.

## Requisitos

> Estágio de adaptação: **EARS apropriado**. O adaptador realiza o contrato; não o reinterpreta. Legado **read-only** (`legacy-code-policy.md`): `createAuthCode.cbl` **não é modificado**; o harness é um driver adicional (ambiente), não alteração do núcleo.

### Requisito 1: Autoridade Upstream e Integridade do Adaptador

#### Critérios de Aceitação

1. Citar o gate do estágio 6 e `D-1`..`D-3` vinculantes.
2. O adaptador não reinterpreta o contrato; desvios viram `D-n`/revisão.
3. `createAuthCode.cbl` é read-only; a regra de geração executa no legado.

### Requisito 2: Estratégia de Adaptação

#### Critérios de Aceitação

1. Declarar o wrapper em camadas com um **harness** COBOL que `CALL 'createAuthCode' USING <código>` e faz `DISPLAY` do resultado — driver adicional, distinto de modificar o núcleo.
2. Preparação de ambiente (compilar o harness junto ao subprograma não modificado; binding) é permitida.
3. Autoridade semântica: prevalecem os artefatos upstream.

### Requisito 3: Mapeamento de Comportamento

#### Critérios de Aceitação

1. Quando `POST /auth-codes` é recebido, o adaptador deve executar o harness (que `CALL createAuthCode`) e retornar 201 com `{ authCode }`.
2. O `authCode` retornado deve ser o valor produzido pelo legado, sem alteração.

### Requisito 4: Modelo de Estado

#### Critérios de Aceitação

1. Sem estado persistente: cada geração é independente; sem seed compartilhado gerenciado pelo adaptador (o legado semeia pelo relógio).

### Requisito 5: Comportamento de Erro e de Borda

#### Critérios de Aceitação

1. Se o binding/legado está indisponível ou a saída não casa com `^[0-9A-F]{6}$`, então o adaptador deve retornar um erro de integração controlado.
2. O adaptador não deve mascarar propriedades do legado (unicidade/distribuição); elas são observadas no estágio 8.

### Requisito 6: Notas de Implementação e Suíte Transferível

#### Critérios de Aceitação

1. Notas não-autoritativas (harness como binding; camadas).
2. A suíte deve ser fraseada contra o contrato (`openapi.yaml`), **property-based** (formato/alfabeto; e sondas para unicidade/cobertura), transferível.

### Requisito 7: Gate e Condição de Entrada do Estágio 8

#### Critérios de Aceitação

1. Condições de completude (mapeamento, estado, erros, não-reinterpretação).
2. Condição de entrada do estágio 8 (mapeamentos suficientes para cenários/propriedades).
