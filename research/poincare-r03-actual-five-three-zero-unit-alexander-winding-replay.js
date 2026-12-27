"use strict";

// Actual (5,3,0) target-five cyclic signs, oriented to net +1.
// A word letter 1 is x, 2 is t, and the negative integers are inverses.
const signs = [[1, 1, 1, -1, -1], [1, 1, -1, 1, -1]];
const windings = [-1, 0, 1];

function cyclicReduce(word) {
  const stack = [];
  for (const letter of word) {
    if (stack.at(-1) === -letter) stack.pop();
    else stack.push(letter);
  }
  let start = 0;
  let end = stack.length;
  while (end - start > 1 && stack[start] === -stack[end - 1]) {
    start += 1;
    end -= 1;
  }
  return stack.slice(start, end);
}

function run() {
  let assignments = 0;
  let unit = 0;
  let immediate = 0;
  const lengths = Object.create(null);
  const exceptional = [];
  for (const epsilon of signs) {
    for (let row = 0; row < 3 ** 5; row += 1) {
      const a = Array.from({ length: 5 }, (_, i) => windings[Math.floor(row / 3 ** i) % 3]);
      const e = a.reduce((sum, value) => sum + value, 0);
      const abelianizedFoxT = new Map();
      const word = [];
      let level = 0;
      assignments += 1;
      for (let i = 0; i < 5; i += 1) {
        const sign = epsilon[i];
        const exponent = level + (sign === -1 ? e : 0);
        abelianizedFoxT.set(exponent, (abelianizedFoxT.get(exponent) || 0) + sign);
        level += a[i] - e * sign;
        word.push(2 * sign);
        if (a[i]) word.push(a[i]);
      }
      if (level !== 0) throw new Error("The real relator must abelianize to 1");
      const support = [...abelianizedFoxT].filter(([, coefficient]) => coefficient !== 0);
      if (support.length !== 1 || Math.abs(support[0][1]) !== 1) continue;
      unit += 1;
      const reduced = cyclicReduce(word);
      lengths[reduced.length] = (lengths[reduced.length] || 0) + 1;
      if (reduced.length <= 4) {
        const nT = reduced.filter((letter) => Math.abs(letter) === 2).length;
        const nX = reduced.filter((letter) => Math.abs(letter) === 1).length;
        if (nT !== 1 && nX !== 1) throw new Error("No single-generator elimination");
        immediate += 1;
      } else {
        exceptional.push({epsilon, a, e, reduced});
      }
    }
  }
  if (assignments !== 486 || unit !== 154 || immediate !== 150 ||
      exceptional.length !== 4 || exceptional.some((row) => row.e !== 0)) {
    throw new Error("Unexpected unit-polynomial count or exceptional x-total");
  }
  return { assignments, unit, immediate, lengths, exceptional };
}

if (typeof module !== "undefined") module.exports = { run };
