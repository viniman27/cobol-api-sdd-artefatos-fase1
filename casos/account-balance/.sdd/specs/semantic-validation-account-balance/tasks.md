# Plano de Implementação — semantic-validation-account-balance

Estágio de validação: a "implementação" (`spec-impl`) produz o **plano** (`semantic-validation-spec.md`) e o **relatório** (`validation-report.md`), separados. Sequencial (plano → execução → relatório é cumulativo). Vocabulário de nível de teste.

- [x] 1. Redigir o plano — Seção 1 (autoridade, escopo) e Seção 2 (inventário de oráculos)
  - Gates 6–7; oráculo primário = contrato revisado + `E-n`; referência Node.js rotulada; limitação de não executar o COBOL diretamente
  - _Requisitos: 1, 2_

- [x] 2. Redigir o plano — Seção 3 (grupos de cenários `V-n`)
  - Grupos A) consulta, B) crédito, C) débito aceito, D) débito rejeitado (R-1), E) validação de `MonetaryValue`; cada `V-n` ancorado e com oráculo, fraseado contra o contrato
  - _Requisitos: 3_

- [x] 3. Redigir o plano — Seção 4 (cobertura)
  - Operações/regras exercitadas vs. não; exclusões por ambiguidade; não-validado = execução direta do COBOL
  - _Requisitos: 4_

- [x] 4. Redigir o plano — Seção 5 (protocolo + expansão exploratória)
  - Ambiente, isolamento, registro; RESTler sobre `openapi.yaml`; roteamento de achados legados à política de defeitos
  - _Requisitos: 5_

- [x] 5. Redigir o relatório — resultados por `V-n` e registro `DIV-n`
  - Esperado/observado/resultado por cenário; divergências com origem e disposição
  - _Requisitos: 6_

- [x] 6. Redigir o relatório — conformidade escopada, limitações e gate/estado final
  - Conformidade em vocabulário de nível de teste; cobertura/limitações explícitas; roteamento de divergências upstream/legado
  - _Requisitos: 6, 7_

- [x] 7. Conferir R1–R7; confirmar ancoragem dos cenários e ausência de overclaim
  - Verificação por inspeção; nenhuma alegação de verificação/preservação de semântica
  - _Requisitos: 1, 2, 3, 4, 5, 6, 7_
