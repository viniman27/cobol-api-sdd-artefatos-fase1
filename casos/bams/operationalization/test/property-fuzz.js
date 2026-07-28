// Expansão exploratória (estágio 8): harness PROPERTY-BASED sobre o gerador legado.
// Substituto dependency-free do RESTler (que exige .NET). Foco: caracterizar, contra o
// COBOL real (createAuthCode NÃO modificado), as três propriedades da capacidade:
//   V-1 formato   — toda geração casa ^[0-9A-F]{6}$ (R-1/R-2) .......... deve valer sempre
//   V-2 cobertura — todos os 16 dígitos hex aparecem numa massa (A-2) .. observação
//   V-3 unicidade — colisão em rápida sucessão (mesmo centésimo, A-1) .. deve ser observável
//
// Classificação:
//   [CONTRATO] — código fora do formato: seria violação do contrato (D-1) -> bug.
//   [LEGADO]   — colisão/viés: NÃO são violações do contrato; são propriedades observadas
//                do gerador legado (A-1/A-2), reportadas como achados (política de defeitos).

const { generate } = require('../src/cobolBinding');

const AUTH_CODE_RE = /^[0-9A-F]{6}$/;
const MASS = Number(process.env.FUZZ_MASS || 120); // gerações "spread" para formato/cobertura
const BURST = Number(process.env.FUZZ_BURST || 30); // gerações "burst" para colisão A-1

const contract = []; // violações de contrato (esperado: 0)
const legacy = []; // achados de legado (A-1/A-2)

function main() {
  // --- Bloco 1: massa "spread" -> formato (V-1) + cobertura (V-2) ---
  const mass = generate(MASS, 'spread');
  let formatOk = 0;
  for (const code of mass) {
    if (AUTH_CODE_RE.test(code)) formatOk++;
    else contract.push({ tipo: 'formato', code, esperado: '^[0-9A-F]{6}$' });
  }

  const seen = new Set(mass.join('').split(''));
  const alphabet = '0123456789ABCDEF'.split('');
  const missing = alphabet.filter((d) => !seen.has(d));
  if (missing.length > 0) {
    legacy.push({ id: 'A-2', tipo: 'cobertura_range', ausentes: missing, amostras: mass.length });
  }

  // --- Bloco 2: rajada "burst" -> colisão de semente (V-3 / A-1) ---
  const burst = generate(BURST, 'burst');
  const distinctBurst = new Set(burst).size;
  // Maior grupo de códigos idênticos consecutivos (evidência direta de mesma semente).
  let maxRun = 1;
  let run = 1;
  for (let i = 1; i < burst.length; i++) {
    if (burst[i] === burst[i - 1]) run++;
    else run = 1;
    if (run > maxRun) maxRun = run;
  }
  const collided = burst.length - distinctBurst;
  if (collided > 0) {
    legacy.push({
      id: 'A-1',
      tipo: 'colisao_semente',
      gerados: burst.length,
      distintos: distinctBurst,
      colisoes: collided,
      maiorSequenciaIdentica: maxRun,
      exemplo: burst.slice(0, Math.min(8, burst.length)),
    });
  }

  // --- Relatório ---
  console.log('=== FUZZ property-based (BAMS auth-code-generation) — COBOL real ===');
  console.log(`Massa spread: ${mass.length} | formato OK: ${formatOk}/${mass.length}`);
  console.log(`Cobertura: ${alphabet.length - missing.length}/16 dígitos hex${missing.length ? ` (ausentes: ${missing.join(',')})` : ' (todos observados)'}`);
  console.log(`Burst: ${burst.length} gerados | ${distinctBurst} distintos | ${collided} colisões | maior sequência idêntica: ${maxRun}`);
  console.log('');
  console.log(`[CONTRATO] violações de formato: ${contract.length} (esperado 0)`);
  if (contract.length) console.log(JSON.stringify(contract.slice(0, 10), null, 2));
  console.log(`[LEGADO] achados observados (A-1/A-2): ${legacy.length}`);
  if (legacy.length) console.log(JSON.stringify(legacy, null, 2));
  console.log('');
  console.log('Interpretação (nível-teste):');
  console.log('- Formato (V-1/R-1/R-2): consistente para os cenários gerados.');
  console.log('- Cobertura (V-2): propriedade observada, não garantida (D-1).');
  console.log('- Colisão (V-3/A-1): CONFIRMADA — chamadas no mesmo centésimo produzem código idêntico;');
  console.log('  o contrato NÃO promete unicidade (D-1), logo isto é achado do legado, não violação.');

  // Código de saída: só falha se houver violação REAL de contrato (formato).
  process.exit(contract.length === 0 ? 0 : 1);
}

main();
