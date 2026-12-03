import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, one line, an office joke picked from
// 18 candidates by a pairwise knockout scored on the bounty's judge brief
// (office centre first, then real laugh, freshness, tightness, universality).
// Runner-up, beaten on the brief's first criterion (deadline is a named
// centre; company-as-family is not): "Our 'we're a family' company laid
// off my work dad, my work mum, and my work self."
const LINE =
  "My password expires every 90 days, which is the only deadline this company has ever enforced.";

// Gate self-check, mirroring the sealed scorer's caps: the file must be
// UTF-8 text of 1-200 characters, a single line, not only white space.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
