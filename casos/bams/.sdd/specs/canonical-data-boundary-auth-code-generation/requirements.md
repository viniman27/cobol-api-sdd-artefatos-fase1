# Documento de Requisitos — canonical-data-boundary-auth-code-generation

## Descrição do Projeto (Entrada)

Estágio 5 (Fronteira Canônica) do run BAMS. Derivar da semântica os significados de dados neutros: o tipo canônico `AuthCode` (string de 6 caracteres hex), a fronteira da operação de geração, e as decisões `D-n` sobre a exposição das propriedades (formato/alfabeto validáveis; cobertura/unicidade **não garantidas**). Sem transporte. Herda o gate do estágio 4.

## Requisitos

> Estágio *document-first* de modelagem canônica; **sem EARS**. Cada elemento deriva de `R-n`/semântica ou `D-n`. Sem endpoints/métodos/status. Nível de teste.

### Requisito 1: Autoridade Upstream e Integridade da Fronteira

#### Critérios de Aceitação

1. Citar o gate do estágio 4 e reafirmar C1–C4.
2. Cada elemento deriva de `R-n`/semântica ou `D-n`.
3. Sem vocabulário de transporte.

### Requisito 2: Decisões de Projeto

#### Critérios de Aceitação

1. `D-1` — **Propriedades validáveis vs. não garantidas**: o tipo canônico carrega `R-1` (6 chars) e `R-2` (alfabeto hex) como restrições **validáveis** por um consumidor; **P2** (cobertura) e a **unicidade** (A-1) são propriedades **estatísticas/não garantidas**, expostas como observadas, não asseguradas pelo contrato.
2. `D-2` — **Exposição do não-determinismo**: a fronteira não introduz determinismo nem unicidade; a geração é exposta como é (achado A-1/A-2 fica para o estágio 8).

### Requisito 3: Tipo Canônico

#### Critérios de Aceitação

1. `AuthCode`: string de comprimento **exatamente 6**, cada caractere ∈ `[0-9A-F]` (padrão `^[0-9A-F]{6}$`), derivado de R-1/R-2.

### Requisito 4: Fronteira Canônica da Operação

#### Critérios de Aceitação

1. A operação `gerarAuthCode` deve ter **nenhuma entrada** e saída `AuthCode`, mapeada ao subprograma legado (`CALL createAuthCode`, âncora).
2. A pré-condição/efeito: sem estado; não-determinística.

### Requisito 5: Nota de Propriedades para o Estágio 6

#### Critérios de Aceitação

1. Nota de mapeamento: o contrato (estágio 6) pode expressar `R-1`/`R-2` no esquema (pattern), mas **não** deve prometer unicidade nem distribuição uniforme.

### Requisito 6: Gate e Condição de Entrada do Estágio 6

#### Critérios de Aceitação

1. Condições de completude (tipo, operação, `D-n`, nota de propriedades).
2. Condição de entrada do estágio 6 com rastreabilidade a `R-n`/`D-n`.
