// Compila o subprograma COBOL NÃO MODIFICADO (createAuthCode.cbl) junto ao harness
// de validação (authGenHarness.cbl), no mesmo formato usado pelo build.sh do repositório:
// cobc -x -free -std=default. O legado NÃO é alterado; o harness apenas o CHAMA.
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const opRoot = path.resolve(__dirname, '..');
const caseRoot = path.resolve(opRoot, '..');
const legacy = path.join(caseRoot, 'legacy-cobol', 'createAuthCode.cbl'); // NÃO modificado
const harness = path.join(opRoot, 'harness', 'authGenHarness.cbl'); // andaime de teste
const outDir = path.join(opRoot, 'build');
const out = path.join(outDir, 'authgen');

fs.mkdirSync(outDir, { recursive: true });
for (const f of [legacy, harness]) {
  if (!fs.existsSync(f)) {
    console.error(`Fonte ausente: ${f}`);
    process.exit(1);
  }
}
try {
  execFileSync('cobc', ['-x', '-free', '-std=default', '-o', out, harness, legacy], { stdio: 'inherit' });
  console.log(`COBOL compilado (createAuthCode legado NÃO modificado + harness) -> ${out}`);
} catch (e) {
  console.error('Falha ao compilar. GnuCOBOL (cobc) instalado?');
  process.exit(1);
}
