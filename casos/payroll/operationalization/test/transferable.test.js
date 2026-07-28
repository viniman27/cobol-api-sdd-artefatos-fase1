// Suíte TRANSFERÍVEL — fraseada contra o contrato (openapi.yaml).
// Backend-agnóstica: TARGET_BASE_URL roda contra qualquer implementação atrás do mesmo contrato.
// Funcionário de referência semeado pelo adaptador: id=10001, base=50000.00.

const { test, before, after } = require('node:test');
const assert = require('node:assert');

const EXTERNAL = process.env.TARGET_BASE_URL;
let startApp;
if (!EXTERNAL) startApp = require('../src/app').startApp;

let app = null;
let base = EXTERNAL || null;

before(async () => {
  if (!EXTERNAL) {
    app = await startApp(0);
    base = `http://localhost:${app.port}`;
  }
});
after(async () => {
  if (app) await app.close();
});

const post = (b) =>
  fetch(base + '/payroll/calculations', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(b),
  });
const j = async (r) => ({ status: r.status, body: await r.json() });
const INP = { employeeId: 10001, daysWorked: 22, overtimeHours: 10, bonus: 2000, deductions: 3000, month: 1, year: 2026 };

// V-1 — cálculo válido [R-1..R-4]
test('V-1: cálculo válido (gross/tax/net esperados)', async () => {
  const { status, body } = await j(await post(INP));
  assert.strictEqual(status, 200);
  assert.deepStrictEqual(body, { gross: 53000.0, tax: 5300.0, net: 44700.0 });
});

// V-2 — overtime + imposto [R-1, R-3]
test('V-2: overtime e imposto de 10%', async () => {
  const { status, body } = await j(await post({ ...INP, overtimeHours: 5, bonus: 0, deductions: 0 }));
  assert.strictEqual(status, 200);
  // overtime=500 -> gross=50500, tax=5050, net=45450
  assert.deepStrictEqual(body, { gross: 50500.0, tax: 5050.0, net: 45450.0 });
});

// V-3 — funcionário inexistente [E-6]
test('V-3: funcionário inexistente retorna 404', async () => {
  const { status, body } = await j(await post({ ...INP, employeeId: 99999 }));
  assert.strictEqual(status, 404);
  assert.strictEqual(body.error, 'employee_not_found');
});

// V-4/5/6 — validação [D-1]
test('V-4: dias > 31 retorna 400', async () => {
  const { status } = await j(await post({ ...INP, daysWorked: 40 }));
  assert.strictEqual(status, 400);
});
test('V-5: mês inválido retorna 400', async () => {
  const { status } = await j(await post({ ...INP, month: 13 }));
  assert.strictEqual(status, 400);
});
test('V-6: valor negativo retorna 400', async () => {
  const { status } = await j(await post({ ...INP, bonus: -100 }));
  assert.strictEqual(status, 400);
});

// V-7 — exploratório: net negativo (A-1). Documenta a anomalia observada (não é conformidade).
test('V-7: net matematicamente negativo é exposto como observado (anomalia A-1)', async () => {
  const { status, body } = await j(await post({ ...INP, overtimeHours: 0, bonus: 0, deductions: 50000 }));
  assert.strictEqual(status, 200);
  // math: 50000 - 5000 - 50000 = -5000; legado (campo sem sinal) expõe outro valor.
  assert.notStrictEqual(body.net, -5000); // confirma que o net negativo NÃO é representado corretamente
});
