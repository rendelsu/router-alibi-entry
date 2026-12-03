import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

const line =
  "I dropped the wedding livestream right at 'I do' because someone had to object, and the best man was just standing there smiling.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outFile = outDir + "/entry.txt";
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
