// Last Words at 1 Percent — make.fun entry (program/v1, Node 22).
//
// Writes one line to /output/entry.txt: the funniest last words a phone
// could say as its battery hits 1%. The line is fixed and deterministic —
// the joke is the deliverable, so the program writes it verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's last words. The joke turns the one detail every phone owner
// knows — 1% that hangs on far longer than it should — into a confession:
// the phone wasn't dying, it was enjoying the panic.
const LINE =
  "I've been at 1% for forty minutes. I wasn't dying — I was enjoying the panic.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check, mirroring the sealed scorer: UTF-8 text, 1–200
// characters, not only whitespace. Fail loudly instead of writing a
// file the gate would refuse.
if ([...LINE].length < 1 || [...LINE].length > 200 || !LINE.trim()) {
  throw new Error(
    `entry line fails the gate: ${[...LINE].length} characters`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
