// Camadas 4–5 do adaptador (D-5): binding Node->COBOL sobre o payroll legado NÃO modificado.
//
// O legado é interativo e autenticado; o binding faz login (admin/payroll123), navega o
// menu (principal -> 2 Payroll Processing), envia as entradas e lê gross/tax/net.
// O estado é em arquivos flat: cada cálculo roda em um processo próprio dentro de um
// diretório de trabalho semeado com employee.dat (pré-condição). O legado não é alterado.

const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const BIN = path.join(__dirname, '..', 'build', 'payrollsys');

const RE_GROSS = /Gross Salary:\s*\$?([0-9]+\.[0-9]{2})/;
const RE_TAX = /Tax[^:]*:\s*\$?([0-9]+\.[0-9]{2})/;
const RE_NET = /Net Salary:\s*\$?([0-9]+\.[0-9]{2})/;
const RE_NOT_FOUND = /Employee not found!/;

// Monta um registro EMPLOYEE-RECORD (LINE SEQUENTIAL) fiel ao FD do legado:
// EMP-ID 9(5) | EMP-NAME X(30) | EMP-DEPARTMENT X(20) | EMP-POSITION X(25) | EMP-BASE-SALARY 9(7)V99
function employeeRecord(id, name, dept, pos, baseSalary) {
  const idF = String(id).padStart(5, '0').slice(0, 5);
  const nameF = String(name).padEnd(30, ' ').slice(0, 30);
  const deptF = String(dept).padEnd(20, ' ').slice(0, 20);
  const posF = String(pos).padEnd(25, ' ').slice(0, 25);
  const salF = String(Math.round(baseSalary * 100)).padStart(9, '0').slice(-9); // 9(7)V99
  return idF + nameF + deptF + posF + salF;
}

class PayrollLegacyPort {
  // workDir: diretório com employee.dat semeado (ambiente, não código).
  constructor(workDir) {
    this.workDir = workDir;
  }

  seedEmployees(employees) {
    fs.mkdirSync(this.workDir, { recursive: true });
    const lines = employees.map((e) =>
      employeeRecord(e.id, e.name || 'TEST EMP', e.dept || 'DEPT', e.pos || 'POS', e.baseSalary),
    );
    fs.writeFileSync(path.join(this.workDir, 'employee.dat'), lines.join('\n') + '\n');
    fs.writeFileSync(path.join(this.workDir, 'payroll.dat'), '');
    fs.writeFileSync(path.join(this.workDir, 'reports.txt'), '');
  }

  // Executa UM cálculo em um processo próprio (estado em arquivo), de forma INTERATIVA:
  // login -> menu 2 -> id; aguarda ramificar entre "Employee not found!" e o prompt de dias
  // (os prompts usam WITH NO ADVANCING, então só as saídas com newline são confiáveis).
  calculate(input, timeoutMs = 6000) {
    return new Promise((resolve, reject) => {
      const proc = spawn(BIN, [], { cwd: this.workDir, stdio: ['pipe', 'pipe', 'pipe'] });
      let out = '';
      let settled = false;
      const finish = (fn, arg) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { proc.kill(); } catch (_) {}
        fn(arg);
      };
      const timer = setTimeout(() => finish(reject, new Error('legacy_timeout')), timeoutMs);
      proc.on('error', () => finish(reject, new Error('legacy_unavailable')));
      proc.stdout.on('data', (d) => (out += d.toString()));

      const write = (s) => { try { proc.stdin.write(s); } catch (_) {} };
      const waitFor = (pred, cb) => {
        const started = Date.now();
        const tick = () => {
          if (settled) return;
          const r = pred(out);
          if (r) return cb(r);
          if (Date.now() - started > timeoutMs) return; // deixa o timer global tratar
          setTimeout(tick, 40);
        };
        tick();
      };

      // 1) login + menu 2 + id
      write(`admin\npayroll123\n2\n${input.employeeId}\n`);

      // 2) ramifica: não encontrado vs. prompt de dias
      waitFor(
        (o) => (RE_NOT_FOUND.test(o) ? 'nf' : /Enter Days Worked/.test(o) ? 'days' : null),
        (branch) => {
          if (branch === 'nf') return finish(resolve, { status: 'employee_not_found' });
          // 3) envia as 6 entradas do cálculo
          write(
            [
              input.daysWorked,
              input.overtimeHours.toFixed(2),
              input.bonus.toFixed(2),
              input.deductions.toFixed(2),
              input.month,
              input.year,
            ].join('\n') + '\n',
          );
          // 4) aguarda o resultado
          waitFor(
            (o) => RE_NET.test(o) && RE_GROSS.test(o) && RE_TAX.test(o),
            () => {
              const g = RE_GROSS.exec(out), t = RE_TAX.exec(out), n = RE_NET.exec(out);
              finish(resolve, { status: 'ok', gross: parseFloat(g[1]), tax: parseFloat(t[1]), net: parseFloat(n[1]) });
            },
          );
        },
      );
    });
  }
}

module.exports = { PayrollLegacyPort };
