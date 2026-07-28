// Expansão exploratória (estágio 8): harness PROPERTY-BASED sobre a superfície do contrato.
//
// Não é o RESTler (Microsoft, fuzzing stateful de REST, requer .NET — indisponível neste
// ambiente). É um substituto property-based, dependency-free e reprodutível, que exercita
// o mesmo openapi.yaml com massas de entrada e sequências aleatórias, checando invariantes.
// Quando .NET estiver disponível, o RESTler deve rodar sobre o mesmo openapi.yaml.
//
// Classifica achados em:
//   (a) VIOLAÇÃO DE CONTRATO  -> bug no adaptador (falha o harness)
//   (b) ACHADO DE LEGADO      -> comportamento do COBOL a REPORTAR (política de defeitos),
//                                 não corrigir; não falha o harness.

const { startApp } = require('../src/app');
// Oráculo de validade = a MESMA função do adaptador (fonte única de verdade).
// Evita falsos positivos: o harness considera "válido" exatamente o que o contrato aceita.
const { validateMonetaryValue } = require('../src/validation');

// PRNG determinístico (mulberry32) para reprodutibilidade.
function rng(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SEED = process.env.FUZZ_SEED ? Number(process.env.FUZZ_SEED) : 12345;
const ITERS = process.env.FUZZ_ITERS ? Number(process.env.FUZZ_ITERS) : 300;
const rand = rng(SEED);

function randomAmount() {
  const kind = rand();
  if (kind < 0.15) return -Math.floor(rand() * 1000); // negativo (inválido)
  if (kind < 0.25) return Math.round(rand() * 1e7) / 1000; // 3 casas (inválido)
  if (kind < 0.32) return 1000000 + Math.floor(rand() * 1e6); // acima do máximo (inválido)
  if (kind < 0.38) return 0; // borda
  if (kind < 0.5) return 999999.99; // máximo (válido) — provoca overflow acumulado
  return Math.round(rand() * 500000 * 100) / 100; // válido genérico
}

const post = (base, p, amount) =>
  fetch(base + p, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ amount }),
  });
const getBalance = async (base) => (await (await fetch(base + '/balance')).json()).balance;

const contractViolations = [];
const legacyFindings = [];
function record(list, msg) {
  if (!list.some((m) => m === msg)) list.push(msg);
}

const isValidMonetary = validateMonetaryValue;

async function main() {
  const app = await startApp(0);
  const base = `http://localhost:${app.port}`;
  let ops = 0;

  try {
    let prev = await getBalance(base);
    for (let i = 0; i < ITERS; i++) {
      const amount = randomAmount();
      const op = rand() < 0.5 ? 'credit' : 'debit';
      const res = await post(base, `/balance/${op}`, amount);
      let body;
      try {
        body = await res.json();
      } catch {
        record(contractViolations, `resposta não-JSON em ${op} amount=${amount} status=${res.status}`);
        continue;
      }
      ops++;

      // Invariante: 500 nunca deve ocorrer (erro de servidor não tratado)
      if (res.status >= 500) {
        record(legacyFindings, `status ${res.status} em ${op} amount=${amount} (integração/legado)`);
      }

      if (!isValidMonetary(amount)) {
        // Invariante de contrato: entrada inválida -> 400, sem tocar o estado
        if (res.status !== 400) {
          record(contractViolations, `entrada inválida amount=${amount} deveria dar 400, deu ${res.status}`);
        }
        const now = await getBalance(base);
        if (now !== prev) {
          record(contractViolations, `entrada inválida amount=${amount} alterou o estado ${prev}->${now}`);
        }
        continue;
      }

      // Entrada válida
      if (res.status !== 200) {
        record(contractViolations, `entrada válida amount=${amount} deu ${res.status}`);
        continue;
      }

      if (op === 'credit') {
        const expected = Math.round((prev + amount) * 100) / 100;
        if (typeof body.balance !== 'number') {
          record(contractViolations, `credit sem balance numérico: ${JSON.stringify(body)}`);
        } else if (body.balance !== expected) {
          // Divergência do valor esperado. Classifica:
          //  - overflow: soma excede 999999.99 (limite do PIC 9(6)V99)
          //  - anomalia de entrada: soma <= max mas resultado difere (perda de centavos no ACCEPT)
          const kind = expected > 999999.99 ? 'OVERFLOW>999999.99' : 'ANOMALIA-ENTRADA(centavos)';
          record(
            legacyFindings,
            `[${kind}] credit prev=${prev}+${amount} esperado=${expected} obtido=${body.balance}`,
          );
        }
        prev = typeof body.balance === 'number' ? body.balance : prev;
      } else {
        // debit
        if (body.status === 'accepted') {
          const expected = Math.round((prev - amount) * 100) / 100;
          if (body.newBalance < 0) {
            // Isto SIM seria violação de R-1 (saldo negativo): bug real.
            record(contractViolations, `debit levou saldo a NEGATIVO: ${body.newBalance} (violaria R-1)`);
          } else if (body.newBalance !== expected) {
            // Mesma anomalia de entrada monetária do legado (afeta credit e debit): reportar.
            const kind = amount > 999999.99 ? 'OVERFLOW>999999.99' : 'ANOMALIA-ENTRADA(centavos)';
            record(legacyFindings, `[${kind}] debit prev=${prev}-${amount} esperado=${expected} obtido=${body.newBalance}`);
          }
          prev = body.newBalance;
        } else if (body.status === 'rejected') {
          // R-1: rejeição só quando amount > saldo; estado inalterado
          if (amount <= prev) {
            record(legacyFindings, `debit rejeitado com amount=${amount} <= saldo=${prev} (R-1 inesperada)`);
          }
          const now = await getBalance(base);
          if (now !== prev) {
            record(contractViolations, `debit rejeitado alterou o estado ${prev}->${now}`);
          }
        } else {
          record(contractViolations, `DebitOutcome inválido: ${JSON.stringify(body)}`);
        }
      }
    }
  } finally {
    await app.close();
  }

  console.log(`\n=== Property-based fuzz (seed=${SEED}, iters=${ITERS}, ops=${ops}) ===`);
  console.log(`Violações de CONTRATO (bug no adaptador): ${contractViolations.length}`);
  contractViolations.forEach((m) => console.log('  [CONTRATO] ' + m));
  console.log(`Achados de LEGADO (reportar, não corrigir): ${legacyFindings.length}`);
  legacyFindings.forEach((m) => console.log('  [LEGADO]   ' + m));

  // Falha só em violação de contrato (bug do adaptador). Achados de legado são reportados.
  process.exit(contractViolations.length > 0 ? 1 : 0);
}

main().catch((e) => {
  console.error('ERRO no harness:', e);
  process.exit(2);
});
