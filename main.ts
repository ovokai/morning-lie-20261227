// One Sentence: The Lie You Tell Yourself Every Morning
// Writes a single sentence (<=240 chars) to entry.txt in the output dir.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCE =
  "I tell myself I'll go to bed early tonight so today doesn't really count, drinking yesterday's coffee at the sink in the shirt I slept in.";

function main(): void {
  // Self-check: length limit.
  if (SENTENCE.length < 1 || SENTENCE.length > 240) {
    throw new Error(`sentence length ${SENTENCE.length} outside 1..240`);
  }
  // Self-check: exactly one sentence terminator, at the end.
  const terminators = SENTENCE.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(SENTENCE)) {
    throw new Error("sentence must end with its only terminator");
  }
  // Self-check: no stray line breaks or padding inside the one line.
  if (SENTENCE !== SENTENCE.trim() || /[\r\n]/.test(SENTENCE)) {
    throw new Error("sentence must be a single unpadded line");
  }

  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  // Write the sentence exactly as judged: no trailing newline to trim.
  writeFileSync(outFile, SENTENCE, "utf8");
  chmodSync(outFile, 0o644);
  console.log(`wrote ${SENTENCE.length} chars to ${outFile}`);
}

main();
