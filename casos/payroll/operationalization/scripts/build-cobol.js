// Compila o núcleo COBOL NÃO MODIFICADO (payroll.cbl) — formato fixo.
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const root = path.resolve(__dirname, '..', '..');
const src = path.join(root, 'legacy-cobol', 'payroll.cbl');
const outDir = path.join(__dirname, '..', 'build');
const out = path.join(outDir, 'payrollsys');

fs.mkdirSync(outDir, { recursive: true });
if (!fs.existsSync(src)) {
  console.error(`Fonte legada ausente: ${src}`);
  process.exit(1);
}
try {
  execFileSync('cobc', ['-x', '-o', out, src], { stdio: 'inherit' }); // formato fixo (default)
  console.log(`COBOL compilado (legado não modificado) -> ${out}`);
} catch (e) {
  console.error('Falha ao compilar. GnuCOBOL (cobc) instalado?');
  process.exit(1);
}
