import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I asked for a raise and got a pizza party instead, so now I am the only employee whose salary is measured in slices.";

// The joke must stay exactly one sentence under 200 characters: check before writing.
if (joke.length >= 200 || joke.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("joke must be a single sentence under 200 characters");
}

// Honor MAKEFUN_OUTPUT_DIR when the runner sets it; default matches the spec.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, joke, "utf8");
