# Proveniência dos artefatos legados — Fase 1

**Verificado em 2026-07-27.**

## Repositórios públicos e versões congeladas

| Caso | Repositório | Commit congelado | Data do commit |
|---|---|---|---|
| account-balance | `github.com/tjsingh85/cobol-accounting-system` | `26841fe3fc4d2f65252cdc1b40f09b320857e526` | 2025-10-29 |
| payroll | `github.com/JAGADISHSUNILPEDNEKAR/Payroll_Management_System` | `433ea0074b4a90466136d41963b29abae69c4cfe` | 2025-10-30 |
| BAMS | `github.com/mikebharris/BAMS` | `a86d9ca1fb02cb8386bf49fb6cd9c1d3c5806829` | 2026-05-28 |

## Verificação de integridade

Os arquivos em `casos/*/legacy-cobol/` foram comparados byte a byte com o conteúdo
dos commits acima, via API do GitHub, em 2026-07-27:

| Arquivo verificado | Resultado |
|---|---|
| `account-balance/legacy-cobol/operations.cob` | idêntico ao upstream |
| `payroll/legacy-cobol/payroll.cbl` | idêntico ao upstream |
| `bams/legacy-cobol/createAuthCode.cbl` | idêntico ao upstream |

Reprodução:

```bash
gh api "repos/<owner>/<repo>/contents/<arquivo>?ref=<sha>" --jq '.content' \
  | base64 -d | diff - casos/<caso>/legacy-cobol/<arquivo>
```

## Ambiente de execução

| Item | Valor |
|---|---|
| Compilador COBOL | GnuCOBOL 3.2.0 (Homebrew, macOS) |
| Runtime do adaptador | Node.js 24.15.0 |
| Sistema operacional | macOS (Darwin 25.5.0), Apple Silicon |
| Modelo LLM | `claude-opus-4-8` (92,8% dos turnos) e `claude-fable-5` (7,2%) |
| Interface | Claude Code |
| Janela de execução do pipeline | 2026-07-06 a 2026-07-21 |
| Sessão de origem | `69853466-cba8-4385-87c0-63e0f847b17e` |

A distribuição entre modelos foi apurada a partir do transcript da sessão
(ver `analise/custo/RELATORIO-CUSTO.md`); não houve troca deliberada de modelo por
estágio.

## Política sobre o legado

O código COBOL não foi modificado em nenhum momento. Os diretórios `legacy-cobol/`
contêm cópias congeladas usadas como entrada do Stage 3 e como oráculo de execução nos
Stages 7–8. Defeitos encontrados (DIV-*n*) foram reportados nos `FINDINGS.md` de cada
caso, nunca corrigidos.

## Orçamento das campanhas de fuzzing

Registrado aqui porque a comparação entre casos depende dele (ver
`5_Resultados.tex`, Tabela 5.3):

| Caso | Orçamento | Semente | Arquivo |
|---|---|---|---|
| account-balance | 300 operações | 12345 | `operationalization/test/property-fuzz.js` |
| payroll | 60 operações | padrão do script | `operationalization/test/property-fuzz.js` |
| BAMS | 120 gerações em modo *spread* + 30 em *burst* | relógio (por construção) | `operationalization/test/property-fuzz.js` |

Os orçamentos são configuráveis por `FUZZ_ITERS`; os valores acima são os efetivamente
usados na execução reportada.
