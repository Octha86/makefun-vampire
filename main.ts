import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line =
  "Count, it's SPF 5000: the first beach day where you're not the barbecue.";
writeFileSync(`${out}/entry.txt`, line + "\n");
