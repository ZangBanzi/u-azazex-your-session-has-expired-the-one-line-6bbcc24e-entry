// Your Session Has Expired: The One-Line Version That Hurts — a make.fun
// entry (Node 22+, standard library only). Writes exactly one line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), or to
// --output <dir>/entry.txt when that flag is given. Gate: 1..199 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The notice, rewritten to name everything that actually expired with the
// session: the unsaved form, the queue place, and the brand-new password
// invented thirty seconds earlier — then the polite fiction that this
// was all done for your security.
const LINE =
  'Your session has expired. So has your unsaved form, your place in the queue, and the password you just invented — please log in again and pretend this is security.';

const LIMIT = 199;
if (LINE.length < 1 || LINE.length > LIMIT) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1..${LIMIT} limit`);
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry must be a single line');
}
// Whitespace-only text is invalid at the gate; fail here instead of
// writing an entry that would score zero without being judged.
if (LINE.trim().length === 0) {
  throw new Error('entry line must not be only white space');
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);
