import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const here = process.argv[2] ?? path.dirname(fileURLToPath(import.meta.url));
const stem = "poincare-r03-r794-seat4-neutral-odd-two-forward-neighbor-";
const read = name => fs.readFileSync(path.join(here, name), "utf8");
const expected = read(stem + "raw.json");
for (const variant of ["A", "B"]) {
  const result = Function(read(stem + variant + ".js"))();
  if (JSON.stringify(result) !== expected) {
    throw new Error("Full literal comparison failed: " + variant);
  }
  const table = result.map(x => x.stats);
  if (JSON.stringify(table) !== "[[2592,1327104,4],[288,73728,4],[48,6144,0],[288,73728,4]]") {
    throw new Error("Unexpected phase counts: " + variant);
  }
  console.log("PASS " + variant + ": exact 5450-character output; 12 total spherical phases");
}
