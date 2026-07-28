// Expansão exploratória (estágio 8): harness PROPERTY-BASED sobre o contrato (openapi.yaml).
// Substituto dependency-free do RESTler (que exige .NET). Foco: exercitar o cálculo e
// caracterizar a anomalia do net negativo (A-1) contra o COBOL real.
//
// Funcionário de referência: id=10001, base=50000.00.
//   gross(math)   = 50000 + overtimeHours*100 + bonus
//   tax(math)     = round(gross*0.10, 2)
//   net(math)     = gross - tax - deductions
// Classifica: [CONTRATO] = bug do adaptador; [LEGADO] = anomalia do COBOL (reportar).

const { startApp } = require('../src/app');
const BASE_SALARY = 50000.0;

function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const SEED = Number(process.env.FUZZ_SEED || 4242);
const ITERS = Number(process.env.FUZZ_ITERS || 60);
const rand = rng(SEED);
const money = () => Math.round(rand() * 80000 * 100) / 100; // 0..80000, 2 casas

const post = (base, b) =>
  fetch(base + '/payroll/calculations', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) });

const contract = [];
const legacy = [];
const rec = (a, m) => { if (!a.some((x) => x === m)) a.push(m); };
const r2 = (x) => Math.round(x * 100) / 100;

async function main() {
  const app = await startApp(0);
  const base = `http://localhost:${app.port}`;
  let ops = 0, negCases = 0, negAnomalies = 0;
  try {
    for (let i = 0; i < ITERS; i++) {
      const inp = {
        employeeId: 10001,
        daysWorked: 1 + Math.floor(rand() * 31),
        overtimeHours: Math.round(rand() * 50 * 100) / 100,
        bonus: money(),
        deductions: money(),
        month: 1 + Math.floor(rand() * 12),
        year: 2026,
      };
      const res = await post(base, inp);
      let body;
      try { body = await res.json(); } catch { rec(contract, `resposta não-JSON status=${res.status}`); continue; }
      ops++;

      if (res.status >= 500) { rec(legacy, `status ${res.status} (integração)`); continue; }
      if (res.status !== 200) { rec(contract, `entrada válida deu ${res.status}: ${JSON.stringify(body)}`); continue; }

      const grossMath = r2(BASE_SALARY + inp.overtimeHours * 100 + inp.bonus);
      // COBOL COMPUTE sem ROUNDED TRUNCA para as 2 casas do campo (não arredonda):
      const taxMath = Math.floor(grossMath * 0.1 * 100) / 100;
      const netMath = r2(grossMath - taxMath - inp.deductions);

      // gross/tax: comparar (dentro dos limites do campo legado 9(7)V99 = 9999999.99)
      if (grossMath <= 9999999.99) {
        if (body.gross !== grossMath) rec(legacy, `gross esperado=${grossMath} obtido=${body.gross} (OT=${inp.overtimeHours},bonus=${inp.bonus})`);
        if (body.tax !== taxMath) rec(legacy, `tax esperado=${taxMath} obtido=${body.tax}`);
      }

      // net: foco do estudo
      if (netMath < 0) {
        negCases++;
        if (body.net !== netMath) {
          negAnomalies++;
          rec(legacy, `[NET-NEGATIVO] math=${netMath} obtido=${body.net} (ded=${inp.deductions}) -> campo sem sinal expõe |valor|/anomalia`);
        }
      } else {
        if (body.net !== netMath) rec(legacy, `[NET] math=${netMath} obtido=${body.net}`);
      }
      // invariante de contrato: forma
      if (typeof body.gross !== 'number' || typeof body.tax !== 'number' || typeof body.net !== 'number') {
        rec(contract, `PayrollResult malformado: ${JSON.stringify(body)}`);
      }
    }
  } finally {
    await app.close();
  }
  console.log(`\n=== Property-based fuzz payroll (seed=${SEED}, iters=${ITERS}, ops=${ops}) ===`);
  console.log(`Casos de net matematicamente negativo: ${negCases}; anomalias observadas: ${negAnomalies}`);
  console.log(`Violações de CONTRATO (bug do adaptador): ${contract.length}`);
  contract.forEach((m) => console.log('  [CONTRATO] ' + m));
  console.log(`Achados de LEGADO (reportar): ${legacy.length}`);
  legacy.slice(0, 12).forEach((m) => console.log('  [LEGADO]   ' + m));
  process.exit(contract.length > 0 ? 1 : 0);
}
main().catch((e) => { console.error('ERRO:', e); process.exit(2); });
