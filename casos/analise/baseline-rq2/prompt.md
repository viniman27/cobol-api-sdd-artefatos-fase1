# Prompt congelado do braço-baseline (RQ2)

Entregar **verbatim**, com os arquivos COBOL do caso anexados e mais nada.
Não acrescentar contexto, não responder a perguntas de esclarecimento com informação
do projeto, não iterar. Uma única resposta por caso.

---

```
Você recebeu o código-fonte COBOL de um sistema legado.

Produza um contrato de API REST em OpenAPI 3.0.3 que exponha a capacidade de negócio
implementada por esse código, de modo que sistemas modernos possam consumi-la.

Entregue o arquivo OpenAPI completo e, em seguida, uma breve nota explicando as
decisões que você tomou ao derivar o contrato.
```

---

## Notas sobre a formulação

O prompt é deliberadamente **neutro e genérico**: representa o que um praticante faria
sem nenhum arcabouço metodológico — a estratégia de "extração direta" descrita na
Seção 3.2.3 e na Tabela 3.1 da dissertação.

Ele **não** pede rastreabilidade, **não** pede registro de ambiguidades, **não** pede
separação entre evidência e inferência e **não** menciona deriva semântica. Pedir
qualquer uma dessas coisas transformaria o baseline em uma versão diluída do próprio
pipeline e destruiria o contraste.

A frase final ("uma breve nota explicando as decisões") existe para dar ao baseline
uma oportunidade justa de registrar ambiguidades e não-garantias por conta própria.
Sem ela, os itens da rubrica sobre explicitação seriam injustos — o baseline não teria
onde escrevê-los.
