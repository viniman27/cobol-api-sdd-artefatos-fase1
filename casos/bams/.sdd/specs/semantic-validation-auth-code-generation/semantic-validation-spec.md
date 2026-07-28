# Plano de Validação — auth-code-generation (BAMS)

> Estágio 8 (Validação). Artefato **plano**; os resultados ficam em `validation-report.md`.
> Vocabulário de **nível de teste**. Caso **inerentemente property-based**: o contrato promete
> o FORMATO, não valores nem unicidade (D-1). As conclusões são sobre propriedades de uma massa.

## §1. Autoridade Upstream e Escopo

- Herda os gates aprovados dos estágios 6 (`api-contract-auth-code-generation`, `POST /auth-codes` → 201, `openapi.yaml`) e 7 (`adapter-behavior-auth-code-generation`).
- Capacidade: geração de código de autenticação de 6 dígitos hex pelo subprograma legado `createAuthCode` (BAMS).
- Cada cenário `V-n` deriva do contrato e das regras/ambiguidades de `capability-semantics` (R-1 formato, R-2 alfabeto, R-3 não-determinismo; A-1 colisão de semente, A-2 viés de range).
- Conclusões limitadas aos cenários exercitados; nenhuma alegação de "equivalência" ou "preservação de semântica".

## §2. Inventário de Oráculos

| Oráculo | Papel | Natureza |
| --- | --- | --- |
| **Execução do COBOL real** (`CALL createAuthCode` via harness `authGenHarness`) | Primário | Comportamento observável do legado NÃO modificado |
| Contrato `openapi.yaml` (pattern `^[0-9A-F]{6}$`) | Guarda de formato | Propriedade prometida (D-1) |
| Regras `R-n` / ambiguidades `A-n` de `capability-semantics` | Referência | Propriedades esperadas/observadas |

O harness é **andaime de teste** (análogo ao `createAuthCodeTest.cbl` que já acompanha o repo); não altera o legado.

## §3. Cenários e Propriedades (V-n)

- **V-1 (formato) — R-1/R-2.** Para uma massa de códigos gerados pelo COBOL real, todo código casa `^[0-9A-F]{6}$`. Oráculo: contrato + execução real. *Deve valer sempre.*
- **V-2 (cobertura do range, P2) — observação de A-2.** Sobre uma massa suficiente, todos os 16 dígitos hex (`0`–`F`) aparecem em alguma posição. Oráculo: execução real. *Propriedade observada, não garantida (D-1).*
- **V-3 (unicidade / colisão de semente, A-1) — R-3.** Chamadas em rápida sucessão (mesmo centésimo de segundo) são observadas quanto a **colisão** (códigos idênticos). Oráculo: execução real em modo *burst*. *Candidato a `DIV-n`; o contrato NÃO promete unicidade (D-1).*

## §4. Cobertura e Limitações

- Propriedades exercitadas: **formato**, **cobertura do range**, **(não-)unicidade**.
- Fora de escopo: uniformidade estatística da distribuição (D-1 — não garantida; observação pontual apenas), qualidade criptográfica da aleatoriedade, e o restante do BAMS (telas/curses).
- A semente vem do relógio (centésimo de segundo) — logo a amostragem usa dois modos: *spread* (espera o tick mudar → sementes distintas) e *burst* (sem espera → mesma semente).

## §5. Protocolo de Execução

1. Compilar `createAuthCode.cbl` legado NÃO modificado + `authGenHarness.cbl` (`cobc -x -free -std=default`, idêntico ao `build.sh` do repo).
2. Gerar massa *spread* (formato + cobertura) e rajada *burst* (colisão), lendo a saída do COBOL real.
3. A suíte transferível (`transferable.test.js`) é fraseada contra o contrato e aceita `TARGET_BASE_URL` (reutilizável contra futura reimplementação).

## §6. Expansão Exploratória (RESTler / fuzz)

- **RESTler** (recomendação do orientador): fuzzer stateful de APIs REST guiado por OpenAPI; exige runtime .NET, **indisponível** neste ambiente. Registrado como trabalho reproduzível quando .NET estiver presente; o `openapi.yaml` já é o insumo.
- **Substituto dependency-free**: `property-fuzz.js` — massa *spread* (formato/cobertura) + rajada *burst* (colisão A-1) contra o COBOL real, classificando `[CONTRATO]` (violação de formato → bug) vs `[LEGADO]` (colisão/viés → achado, política de defeitos read-only).

## §7. Critérios de Gate

- Toda `V-n` com resultado esperado/observado registrado no relatório.
- Divergências roteadas como `DIV-n` com disposição.
- Cobertura e limitações explícitas; nenhuma alegação além da evidência.
