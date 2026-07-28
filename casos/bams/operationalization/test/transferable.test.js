// Suíte TRANSFERÍVEL — property-based, fraseada contra o contrato (openapi.yaml).
// Backend-agnóstica: TARGET_BASE_URL roda contra qualquer implementação atrás do mesmo
// contrato (ex.: uma futura reimplementação do gerador). Sem TARGET_BASE_URL, sobe o
// adaptador local sobre o subprograma createAuthCode legado NÃO modificado.
//
// Este caso é INERENTEMENTE property-based: o contrato promete o FORMATO, não valores
// específicos (D-1). As asserções são sobre propriedades de uma MASSA de códigos.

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
    base = app.url;
  }
});
after(async () => {
  if (app) await app.close();
});

const AUTH_CODE_RE = /^[0-9A-F]{6}$/;
const postCode = async () => {
  const r = await fetch(base + '/auth-codes', { method: 'POST' });
  return { status: r.status, body: await r.json() };
};

// Coleta N códigos pela superfície HTTP (cada POST = uma geração pelo COBOL real).
async function collect(n) {
  const codes = [];
  for (let i = 0; i < n; i++) {
    const { status, body } = await postCode();
    assert.strictEqual(status, 201, `POST /auth-codes deveria retornar 201 (obtido ${status})`);
    assert.ok(body && typeof body.authCode === 'string', 'resposta deve conter authCode string');
    codes.push(body.authCode);
  }
  return codes;
}

// V-1 (formato) — R-1/R-2: todo código de uma massa casa ^[0-9A-F]{6}$.
test('V-1: formato — toda geração casa ^[0-9A-F]{6}$', async () => {
  const codes = await collect(40);
  for (const c of codes) {
    assert.match(c, AUTH_CODE_RE, `código fora do formato: "${c}"`);
  }
});

// V-1b (contrato de resposta) — uma geração isolada respeita o shape do contrato.
test('V-1b: resposta 201 com authCode de 6 chars hex', async () => {
  const { status, body } = await postCode();
  assert.strictEqual(status, 201);
  assert.strictEqual(typeof body.authCode, 'string');
  assert.strictEqual(body.authCode.length, 6);
  assert.match(body.authCode, AUTH_CODE_RE);
});

// V-2 (cobertura do range, P2) — sobre uma massa suficiente, todos os 16 dígitos hex
// aparecem em ALGUMA posição. Observação empírica de A-2 (viés de range).
// Nota nível-teste: propriedade observada nos cenários; não é garantia de uniformidade (D-1).
test('V-2: cobertura do range — todos os 16 dígitos hex observados na massa', async () => {
  const codes = await collect(80); // 80 x 6 = 480 sorteios
  const seen = new Set(codes.join('').split(''));
  const alphabet = '0123456789ABCDEF'.split('');
  const missing = alphabet.filter((d) => !seen.has(d));
  assert.deepStrictEqual(
    missing,
    [],
    `dígitos hex ausentes na massa (candidato a A-2 viés de range): ${missing.join(',')}`,
  );
});

// V-3 (unicidade NÃO garantida, A-1) — o contrato não promete unicidade (D-1). Aqui apenas
// documentamos que colisões PODEM ocorrer; a confirmação forte da colisão de semente está
// no fuzz (modo burst). Este teste NÃO falha em colisão — asseverar unicidade seria overclaim.
test('V-3: unicidade não é propriedade do contrato (documentado, sem asserção de unicidade)', async () => {
  const codes = await collect(30);
  const distinct = new Set(codes).size;
  // Sem asserção de distinct === codes.length: o contrato (D-1) não garante unicidade.
  assert.ok(distinct >= 1, 'sanidade: ao menos um código distinto');
});
