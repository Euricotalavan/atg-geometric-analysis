// Reproduce the exact R711 necessary-domain and relative-handle records with Node/V8.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const read = n => fs.readFileSync(path.join(__dirname, n), "utf8");
const execute = n => Function(read(n))();
const a = execute("A.js");
const b = execute("B.js");
const expected = JSON.parse(read("summary.json"));
const archive = Array.from({length: expected.rawParts}, (_, i) =>
  JSON.parse(read("raw-part-" + String(i + 1).padStart(2, "0") + ".json"))
).flat();
assert.equal(JSON.stringify(a.rows), JSON.stringify(b.rows), "Independent replays differ");
assert.equal(JSON.stringify(a.rows), JSON.stringify(archive), "Archived full records differ");
assert.equal(JSON.stringify({counts:a.counts, stats:a.stats}), JSON.stringify(expected.A));
assert.equal(JSON.stringify({counts:b.counts, stats:b.stats}), JSON.stringify(expected.B));
assert.equal(a.rows.length, 576);
console.log(JSON.stringify({exactRows:true, rows:a.rows.length, counts:a.counts,stats:a.stats},null,2));
