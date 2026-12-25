const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

test('entry.txt contains one nonempty line under 159 characters and a final newline', (t) => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'refill-'));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const outputDir = path.join(temp, 'output');

  execFileSync(process.execPath, [path.resolve(__dirname, '../main.ts')], {
    env: { ...process.env, OUTPUT_DIR: outputDir },
  });

  const output = fs.readFileSync(path.join(outputDir, 'entry.txt'), 'utf8');
  assert.match(output, /^[^\r\n]+\n$/);
  const line = output.slice(0, -1);
  assert.ok(line.trim().length > 0);
  assert.ok([...line].length < 159);
});
