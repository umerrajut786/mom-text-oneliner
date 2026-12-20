import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = "HI SWEETIE, IT'S MOM, I CAN TEXT NOW!! WHY IS THE WHOLE FAMILY ASKING ABOUT YOUR RASH? I ONLY SENT IT TO YOU.";
test('writes the exact entry within 120 characters, deterministically', () => {
  const outs = [0, 1].map(() => {
    const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
    const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    return readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  });
  assert.equal(outs[0], expected + '\n');
  assert.equal(outs[1], outs[0]);
  assert.ok(expected.length <= 120, `${expected.length} chars`);
  assert.ok(!expected.includes('\n'));
  for (const cue of ["MOM", "RASH", "WHOLE FAMILY"]) assert.ok(expected.includes(cue), cue);
});
