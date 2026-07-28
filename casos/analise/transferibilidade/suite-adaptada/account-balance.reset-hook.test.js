// Suíte de testes TRANSFERÍVEL — fraseada contra a superfície do contrato (openapi.yaml).
//
// Backend-agnóstica: por padrão sobe o adaptador local (wrapper Node->COBOL); mas se
// TARGET_BASE_URL estiver definido, roda contra QUALQUER implementação atrás do mesmo
// contrato (ex.: uma futura reimplementação em Java). Isto materializa o "suíte transferível"
// do estágio 7-8: os mesmos testes dão confiança comportamental a outro backend.
//
// Cada teste parte de uma sessão nova (saldo inicial conhecido = 1000.00), preservando o
// isolamento do protocolo de execução (estágio 8).

const { test, before, after, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');

// ---------------------------------------------------------------------------
// VARIANTE DE EXPERIMENTO (casos/analise/transferibilidade).
// Idêntica à suíte original de `account-balance/operationalization/test/`, com
// UMA alteração: `freshSession()` passa a reiniciar explicitamente o estado do
// backend externo, em vez de assumir que ele "gerencia seu próprio estado".
//
// Motivo: contra o legado, a sessão nova é obtida subindo um processo COBOL novo.
// O contrato não expõe nenhuma operação de reinício, então um backend externo não
// tem como oferecer essa semântica de forma padronizada — a suíte original carrega
// uma dependência NÃO ESPECIFICADA. Este arquivo torna a dependência explícita.
// Ver RELATORIO-TRANSFERIBILIDADE.md.
// ---------------------------------------------------------------------------

const EXTERNAL = process.env.TARGET_BASE_URL;
let startApp;
if (!EXTERNAL) startApp = require('../../../account-balance/operationalization/src/app').startApp;

let app = null;
let base = EXTERNAL || null;

async function freshSession() {
  if (EXTERNAL) {
    // Gancho fora do contrato, exigido para tornar a suíte de fato transferível.
    await fetch(EXTERNAL + '/__test__/reset', { method: 'POST' });
    return;
  }
  app = await startApp(0);
  base = `http://localhost:${app.port}`;
}
async function endSession() {
  if (app) {
    await app.close();
    app = null;
  }
}

const get = (p) => fetch(base + p);
const post = (p, body) =>
  fetch(base + p, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
const j = async (r) => ({ status: r.status, body: await r.json() });

beforeEach(freshSession);
afterEach(endSession);

// V-1 — Consulta [contrato §4.1; E-7]
test('V-1: GET /balance retorna saldo inicial 1000.00', async () => {
  const { status, body } = await j(await get('/balance'));
  assert.strictEqual(status, 200);
  assert.strictEqual(body.balance, 1000.0);
});

// V-2 — Crédito [contrato §4.2; E-8]
test('V-2: crédito válido soma ao saldo', async () => {
  const { status, body } = await j(await post('/balance/credit', { amount: 100.0 }));
  assert.strictEqual(status, 200);
  assert.strictEqual(body.balance, 1100.0);
});

// V-3 — Débito aceito [contrato §4.3; R-1; E-9]
test('V-3: débito com saldo suficiente é aceito', async () => {
  const { status, body } = await j(await post('/balance/debit', { amount: 400.0 }));
  assert.strictEqual(status, 200);
  assert.deepStrictEqual(body, { status: 'accepted', newBalance: 600.0 });
});

// V-4 — Débito rejeitado [contrato §4.3; R-1; E-10]
test('V-4: débito acima do saldo é rejeitado sem alterar estado', async () => {
  const rej = await j(await post('/balance/debit', { amount: 2000.0 }));
  assert.strictEqual(rej.status, 200);
  assert.deepStrictEqual(rej.body, { status: 'rejected', reason: 'insufficient_funds' });
  // estado inalterado
  const after = await j(await get('/balance'));
  assert.strictEqual(after.body.balance, 1000.0);
});

// V-5 — Validação: valor negativo [contrato §3; canônico]
test('V-5: valor negativo retorna 400 validation_error', async () => {
  const { status, body } = await j(await post('/balance/credit', { amount: -5.0 }));
  assert.strictEqual(status, 400);
  assert.strictEqual(body.error, 'validation_error');
});

// V-6 — Validação: mais de 2 casas decimais
test('V-6: mais de 2 casas decimais retorna 400', async () => {
  const { status, body } = await j(await post('/balance/credit', { amount: 1.234 }));
  assert.strictEqual(status, 400);
  assert.strictEqual(body.error, 'validation_error');
});

// V-7 — Persistência de sessão (invariante entre operações)
test('V-7: estado persiste na sessão entre operações', async () => {
  await post('/balance/credit', { amount: 200.0 }); // 1200
  await post('/balance/debit', { amount: 50.0 }); // 1150
  const { body } = await j(await get('/balance'));
  assert.strictEqual(body.balance, 1150.0);
});

// V-8 — Validação: acima do máximo canônico (999999.99)
test('V-8: valor acima do máximo retorna 400', async () => {
  const { status, body } = await j(await post('/balance/credit', { amount: 1000000.0 }));
  assert.strictEqual(status, 400);
  assert.strictEqual(body.error, 'validation_error');
});
