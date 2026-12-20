// Mom Just Learned to Text: The One-Liner — one line, max 120
// characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "HI SWEETIE, IT'S MOM, I CAN TEXT NOW!! WHY IS THE WHOLE FAMILY ASKING ABOUT YOUR RASH? I ONLY SENT IT TO YOU.";

// Why this line, in detail:
// - All caps and the double exclamation are the classic new-texter
//   tell: mom is not shouting, she simply has not met the caps
//   lock key yet, and the reader hears her voice instantly.
// - "HI SWEETIE, IT'S MOM" is how moms announce themselves on a
//   medium that already shows their name — warm, redundant, true.
// - The turn is the group-chat leak, the brief's own suggested
//   disaster: a private health detail ("YOUR RASH") broadcast to
//   the whole family in her very first texting session.
// - Mom is genuinely baffled, not apologetic. "I ONLY SENT IT TO
//   YOU" is her sincere defence, which makes it funnier than any
//   confession — she still does not know what she did.
// - The kid never speaks. The family's questions, reported second
//   hand, let the reader picture the replies flooding in.
const cap = 120;
for (const cue of ['MOM', 'WHOLE FAMILY', 'RASH']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
