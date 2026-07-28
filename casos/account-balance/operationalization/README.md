# Operacionalização — Wrapper Node→COBOL + Suíte Transferível

Operacionalização dos estágios 7–8 do pipeline: um adaptador (*wrapper*) que dirige o **COBOL legado não modificado** expondo o contrato `openapi.yaml`, e uma **suíte de testes transferível** fraseada contra o contrato. Auxiliar e subordinado à cadeia de especificações em `.sdd/specs/`.

## Arquitetura (5 camadas, decisão D-4)

```
HTTP (contrato) → validação → adaptador/mapeador → binding Node→COBOL → núcleo COBOL não modificado
   server.js       validation.js     mapper.js         cobolBinding.js        build/accountsys
```

O binding mantém **um processo do menu COBOL vivo** e o dirige por stdin/stdout, preservando o estado de sessão em memória (C2). A regra `R-1` (proteção contra saldo negativo) executa **no COBOL**; o adaptador só traduz. O legado **não é modificado** (apenas compilado a partir de `../legacy-cobol/`).

## Pré-requisitos

- Node.js ≥ 20 (testado em 24)
- GnuCOBOL (`cobc`) — `brew install gnucobol`

## Uso

```bash
npm run build     # compila o COBOL não modificado -> build/accountsys
npm start         # sobe o adaptador em http://localhost:3000
npm test          # suíte transferível (V-1..V-8) contra o contrato
npm run fuzz      # expansão exploratória property-based sobre o openapi.yaml
```

## Suíte transferível

`test/transferable.test.js` é fraseada contra a **superfície do contrato**, não contra internals. Por padrão sobe o adaptador local (COBOL); com `TARGET_BASE_URL=<url>` roda contra **qualquer** implementação atrás do mesmo contrato — ex.: uma futura reimplementação em Java:

```bash
TARGET_BASE_URL=http://localhost:8080 npm test
```

Isso materializa o "suíte transferível" da pesquisa: os mesmos testes dão confiança comportamental a outro backend.

## Resultados (2026-07-20)

- Suíte projetada: **8/8 consistentes** com o comportamento esperado, contra o COBOL real.
- Fuzz exploratório: **0 violações de contrato**; **103 achados de legado** (ver `FINDINGS.md`) — anomalias monetárias do COBOL, reportadas, não corrigidas.

## Expansão com RESTler

O `openapi.yaml` está pronto para o **RESTler** (fuzzing stateful, Microsoft). Não executado aqui (requer .NET). O harness `test/property-fuzz.js` é o substituto dependency-free; o RESTler é o próximo passo quando o .NET estiver disponível.

## Relação com as especificações

Este código é **auxiliar** (estágio 7, Seção 6.1: não-autoritativo). A autoridade é a cadeia `.sdd/specs/`. Os resultados alimentam o `validation-report.md` do estágio 8.
