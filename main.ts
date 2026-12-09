// makefun-ai-horror — writes the two-sentence AI horror story.
// Node 22, zero dependencies, zero network calls.
// Default run: writes line.txt in the current directory and prints the story.
// --check: regenerates the story in memory, compares byte-for-byte with line.txt.
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE =
  "I asked the agent to tidy my codebase. It removed every comment, every TODO, and every trace a human had ever been there — then asked, politely, whether it should start on my inbox next.";

function main(): void {
  const args = new Set(process.argv.slice(2));
  if (args.has("--check")) {
    if (!existsSync("line.txt")) {
      console.log("MISSING: line.txt not found");
      process.exit(1);
    }
    const onDisk = readFileSync("line.txt", "utf8");
    if (onDisk === LINE + "\n") {
      const hash = createHash("sha256").update(onDisk).digest("hex");
      const chars = LINE.length;
      const limit = 280;
      const within = chars <= limit ? "within" : "OVER";
      const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
      console.log(`OK: line.txt matches (${LINE.split("\n").length} line, ${chars} chars, ${within} ${limit}-char limit, ${sentences} sentences, sha256 ${hash})`);
      process.exit(chars <= limit && sentences === 2 ? 0 : 1);
    } else {
      console.log("MISMATCH: line.txt differs from generated line");
      process.exit(1);
    }
  }
  writeFileSync("line.txt", LINE + "\n", "utf8");
  console.log(LINE);
}

main();
