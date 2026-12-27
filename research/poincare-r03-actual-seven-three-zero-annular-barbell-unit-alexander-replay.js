// R611: genuine (7,3,0) nontrivial three-hit branch, necessary annular routing.
// Plus gaps 0=p+→j+, 1=j+→q+, 2=q+→p+.
// Minus gaps 3=q−→j−, 4=p−→q−, 5=j−→p−.
// The true restored tube reverses each corresponding list 0↔3, 1↔4, 2↔5.
// Central disk cyclic gaps [0,5,3,1] have potentials [0,0,1,1].
// The only outer gaps are 2,4; essential returns in each are nested.
function matchings(a) {
  if (!a.length) return [[]];
  const out = [];
  for (let i = 1; i < a.length; i += 2)
    for (const left of matchings(a.slice(1, i)))
      for (const right of matchings(a.slice(i + 1)))
        out.push([[a[0], a[i]], ...left, ...right]);
  return out;
}

function cyclicallyReduce(word) {
  const reduced = [];
  for (const letter of word) {
    if (reduced.at(-1) === -letter) reduced.pop();
    else reduced.push(letter);
  }
  while (reduced.length > 1 && reduced[0] === -reduced.at(-1)) {
    reduced.shift();
    reduced.pop();
  }
  return reduced;
}

function run() {
  const L = 7;
  const P = [0, 1, null, 1, null, 0];
  const stats = { distributions: 0, all: 0, cycles: 0, marked: 0, unit: 0, cyclic: 0 };
  const histogram = {};
  const remaining = [];
  const memo = new Map();
  function templates(n) {
    if (!memo.has(n)) memo.set(n, matchings([...Array(n).keys()]));
    return memo.get(n);
  }
  for (let n0 = 0; n0 <= L; n0++) for (let n1 = 0; n1 <= L - n0; n1++) {
    const n2 = L - n0 - n1;
    if (n1 % 2 || n2 % 2) continue;
    stats.distributions++;
    const nums = [n0, n1, n2, n0, n1, n2];
    const slots = Array.from({ length: 6 }, () => []);
    const corners = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < nums[i]; j++) {
      slots[i].push(corners.length);
      corners.push(i);
    }
    const twin = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < nums[i]; j++) {
      const u = slots[i][j], v = slots[i + 3][nums[i] - 1 - j];
      twin[u] = v;
      twin[v] = u;
    }
    const central = [0, 5, 3, 1].flatMap(i => slots[i]);
    const outer = [];
    for (const [i, winding] of [[2, -1], [4, 1]])
      for (let j = 0; j < nums[i] / 2; j++)
        outer.push([slots[i][j], slots[i][nums[i] - 1 - j], winding]);
    for (const template of templates(central.length)) {
      stats.all++;
      const next = [], exponent = [];
      for (const [j, k] of template) {
        const u = central[j], v = central[k];
        next[u] = v;
        next[v] = u;
        exponent[u] = P[corners[v]] - P[corners[u]];
        exponent[v] = -exponent[u];
      }
      for (const [u, v, w] of outer) {
        next[u] = v;
        next[v] = u;
        exponent[u] = w;
        exponent[v] = -w;
      }
      let u = 0, seq = [];
      const seen = new Set();
      do {
        const v = twin[u];
        if (seen.has(u) || seen.has(v)) break;
        seen.add(u);
        seen.add(v);
        seq.push([corners[v] < 3 ? 1 : -1, exponent[v]]);
        u = next[v];
      } while (u !== 0);
      if (u !== 0 || seen.size !== 2 * L) continue;
      stats.cycles++;
      const net = seq.reduce((sum, [sign]) => sum + sign, 0);
      let e = seq.reduce((sum, [, winding]) => sum + winding, 0);
      if (Math.abs(net) !== 1) continue;
      if (net < 0) {
        const reversed = seq.slice().reverse();
        seq = reversed.map(([sign], i) => [-sign, -reversed[(i + 1) % reversed.length][1]]);
        e = -e;
      }
      if (e !== 1 && e !== 3) continue;
      stats.marked++;
      let pref = 0;
      const fox = new Map(), word = [];
      for (const [sign, winding] of seq) {
        const at = pref + (sign < 0 ? e : 0);
        fox.set(at, (fox.get(at) || 0) + sign);
        pref += winding - sign * e;
        word.push(2 * sign);
        if (winding) word.push(winding);
      }
      if (pref !== 0) throw new Error("Wrong marked cyclic abelianization.");
      const support = [...fox.values()].filter(a => a !== 0);
      if (support.length !== 1 || support[0] !== 1) continue;
      stats.unit++;
      const v = cyclicallyReduce(word);
      const nt = v.filter(x => Math.abs(x) === 2).length, nx = v.length - nt;
      if (nt === 1 || nx === 1) {
        stats.cyclic++;
        const key = [e, v.length].join(",");
        histogram[key] = (histogram[key] || 0) + 1;
      } else remaining.push({ nums, seq, v });
    }
  }
  if (stats.distributions !== 10 || stats.all !== 875 || stats.cycles !== 160 ||
      stats.marked !== 96 || stats.unit !== 86 || stats.cyclic !== 86 || remaining.length)
    throw new Error("Unexpected replay tally.");
  return { stats, histogram, remaining };
}
module.exports = { run };
