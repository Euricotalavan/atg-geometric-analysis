"use strict";

function inverseLetter(letter) {
  return letter === letter.toUpperCase() ? letter.toLowerCase() : letter.toUpperCase();
}

function inverseWord(word) {
  return Array.from(word).reverse().map(inverseLetter).join("");
}

function countKind(word, kind) {
  return Array.from(word).filter(letter => letter.toLowerCase() === kind).length;
}

function candidateWords() {
  const words = [""];
  function walk(word) {
    if (word.length >= 2 && word[0].toLowerCase() === "t" &&
        word[word.length - 1].toLowerCase() === "x") {
      words.push(word);
    }
    if (word.length === 4) return;
    for (const letter of "xXtT") {
      if (word.length > 0 && letter === inverseLetter(word[word.length - 1])) continue;
      if (countKind(word, letter.toLowerCase()) === 2) continue;
      walk(word + letter);
    }
  }
  walk("");
  return words;
}

function normalizedFoxX(relator) {
  const degree = { x: 1, X: -1, t: -1, T: 1 };
  const terms = new Map();
  let prefixDegree = 0;
  function add(k, coefficient) {
    terms.set(k, (terms.get(k) || 0) + coefficient);
  }
  for (const letter of relator) {
    if (letter === "x") add(prefixDegree, 1);
    if (letter === "X") add(prefixDegree - 1, -1);
    prefixDegree += degree[letter];
  }
  if (prefixDegree !== 0) throw new Error("The actual relator must abelianize to zero.");
  const exponents = Array.from(terms.keys()).filter(k => terms.get(k) !== 0).sort((a, b) => a - b);
  if (exponents.length === 0) throw new Error("A vanishing Alexander polynomial is impossible here.");
  const lo = exponents[0], hi = exponents[exponents.length - 1];
  let coefficients = Array.from({ length: hi - lo + 1 }, (_, i) => terms.get(lo + i) || 0);
  const augmentation = coefficients.reduce((sum, coefficient) => sum + coefficient, 0);
  if (Math.abs(augmentation) !== 1) throw new Error("Augmentation must be a unit.");
  if (augmentation === -1) coefficients = coefficients.map(a => -a);
  return coefficients;
}

function run() {
  const all = candidateWords().map(word => {
    // Uppercase is inverse; R = x^{-1} w t^{-1} w^{-1}.
    const relator = "X" + word + "T" + inverseWord(word);
    if (countKind(relator, "x") > 5 || countKind(relator, "t") > 5) {
      throw new Error("Candidate violates actual disk crossing bound.");
    }
    const coefficients = normalizedFoxX(relator);
    const reciprocal = coefficients.every((a, i) => a === coefficients[coefficients.length - 1 - i]);
    return { word, relator, coefficients, reciprocal };
  });
  if (all.length !== 33) throw new Error("Unexpected candidate count.");
  const surviving = all.filter(row => row.reciprocal);
  if (surviving.length !== 9) throw new Error("Unexpected reciprocal count.");
  const units = surviving.filter(row => row.coefficients.length === 1);
  if (units.length !== 1 || units[0].word !== "") {
    throw new Error("The only reciprocal unit must come from the empty word.");
  }
  return { candidateCount: all.length, reciprocalCount: surviving.length, surviving, all };
}

module.exports = { run };
