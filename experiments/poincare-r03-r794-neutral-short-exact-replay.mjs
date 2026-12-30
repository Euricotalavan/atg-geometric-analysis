import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const here = process.argv[2] ?? path.dirname(fileURLToPath(import.meta.url));
const read = name => fs.readFileSync(path.join(here, name), "utf8");
const stem = "poincare-r03-r795-seat4-neutral-";
const get = suffix => read(stem + suffix);
const check = (label, value, expected) => {
  if (JSON.stringify(value) !== expected) throw new Error("Literal mismatch: " + label);
  console.log("PASS " + label + ": " + expected.length + " characters");
};
const U = JSON.parse(read("poincare-r03-r789-seat4-universal-even-terminal-rim-raw.json"));
const L = get("length-two-exception-raw.json");
const LOCAL = JSON.parse(L);
const O = get("short-double-outer-raw.json");
const FULL = get("short-double-face-full.json");
const F = get("short-double-face-raw.json");
const G = get("short-double-orbifold-raw.json");
for (const v of ["A","B"]) {
  check(v + " local", Function(get("length-two-exception-" + v + ".js"))(), L);
  const src = get("short-double-outer-" + v + ".js");
  const f = Function("MASK","U","LOCAL",src);
  check(v + " outer", [1,3,5,7,9,11,13,15].map(m=>({m,r:f(m,U,LOCAL)})), O);
  const d = Function("SRC","U","LOCAL",get("short-double-face-decode.js"));
  check(v + " full", d(src,U,LOCAL), FULL);
  check(v + " faces", Function("R",get("short-double-face-"+v+".js"))(JSON.parse(FULL)), F);
  check(v + " orbifold", Function(get("short-double-orbifold-"+v+".js"))(), G);
}
