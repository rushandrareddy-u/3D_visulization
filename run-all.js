const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
let failed = 0;
for (const f of fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js'))) {
  const out = execFileSync('node', [path.join(__dirname, f)]).toString();
  const bad = /FAIL|SYNTAX|failures [1-9]|bad [1-9]/.test(out);
  console.log((bad ? 'FAIL ' : 'ok   ') + f); if (bad) { failed++; console.log(out); }
}
process.exit(failed ? 1 : 0);
