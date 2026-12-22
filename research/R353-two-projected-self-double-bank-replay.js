// Exact cut-bank replay for two ordinary projected doubles, at least one self.
function projectedTwoDoubleSelfProfile() {
  function* permutations(a) {
    if (!a.length) { yield []; return; }
    for (let i = 0; i < a.length; i++)
      for (const s of permutations(a.filter((_, j) => i !== j)))
        yield [a[i], ...s];
  }
  const orders = [...permutations([1, 2, 3])].map(o => [0, ...o]);
  const visitWords = [["AAB","B"],["ABA","B"],["BAA","B"],
    ["AA","BB"],["AABB",""],["ABAB",""],["ABBA",""]];
  const out = {};
  for (const words of visitWords) {
    const counts = {A:0,B:0};
    const visits = words.map(s => [...s].map(v => [v, counts[v]++]));
    const edges = [];
    for (const [j, v] of visits.entries()) {
      const start = j ? 3 : 2, end = j ? 0 : 1;
      if (!v.length) { edges.push([[start], [end]]); continue; }
      edges.push([[start], [...v[0],"i"]]);
      for (let i = 0; i+1 < v.length; i++)
        edges.push([[...v[i],"o"], [...v[i+1],"i"]]);
      edges.push([[...v.at(-1),"o"], [end]]);
    }
    const rows = {};
    for (const order of orders) {
      const pattern = [];
      for (const pA of [0,1]) for (const pB of [0,1]) {
        const parent = new Map;
        function root(a) {
          if (!parent.has(a)) parent.set(a,a);
          return parent.get(a) === a ? a : root(parent.get(a));
        }
        function join(a,b) { parent.set(root(a),root(b)); }
        const bank = (e,s) => e.join("")+s;
        const d = i => "d"+((i+4)%4);
        for (const [v,p] of [["A",pA],["B",pB]]) {
          const rays = (p ? [[0,"i"],[1,"o"],[0,"o"],[1,"i"]] :
            [[0,"i"],[1,"i"],[0,"o"],[1,"o"]]).map(e => [v,...e]);
          for (let i = 0; i < 4; i++)
            join(bank(rays[i],"l"),bank(rays[(i+1)%4],"r"));
        }
        const banks = [];
        for (const [a,b] of edges) {
          if (a.length===1 && b.length===1) {
            const i=order.indexOf(a[0]), j=order.indexOf(b[0]);
            // A proper embedded reversing arc joins before to before, after to after.
            join(d(i-1),d(j-1)); join(d(i),d(j)); banks.push([d(i-1),d(i)]);
          } else if (a.length===3 && b.length===3) {
            // First visit plus, second minus. Equal sheet signs reverse outward banks.
            const equal = a[1]===b[1];
            join(bank(a,"l"),bank(b,equal?"r":"l"));
            join(bank(a,"r"),bank(b,equal?"l":"r"));
            banks.push([bank(a,"l"),bank(a,"r")]);
          } else {
            const [v,e] = a.length===1 ? [a[0],b] : [b[0],a];
            const i=order.indexOf(v);
            const q=-(v<2?1:-1)*(e[1]===0?1:-1); // + means left -> before
            join(bank(e,"l"),d(q===1?i-1:i)); join(bank(e,"r"),d(q===1?i:i-1));
            banks.push([bank(e,"l"),bank(e,"r")]);
          }
        }
        const old = [...new Set(order.map((_,i)=>root(d(i))))];
        const all = [...new Set([...parent.keys()].map(root))];
        const hidden = all.filter(v=>!old.includes(v));
        const graph = banks.map(([a,b])=>[root(a),root(b)]);
        if (graph.some(([a,b])=>a===b&&old.includes(a))) pattern.push("S");
        else if (!hidden.length) pattern.push("D");
        else {
          const label=new Map(old.map(v=>[v,order.map((_,i)=>root(d(i))===v?i:"").join("")]));
          hidden.forEach((v,i)=>label.set(v,"h"+i));
          pattern.push("H");
          (out.hidden??=[]).push({words,order:order.join(""),signs:""+pA+pB,
            regions:[...label.values()],edgePairs:graph.map(([a,b])=>
              [label.get(a),label.get(b)].sort().join("/")).sort()});
        }
      }
      rows[order.join("")]=pattern.join("");
    }
    out[words.join("/")]=rows;
  }
  return out;
}
if (typeof console !== "undefined") console.log(JSON.stringify(projectedTwoDoubleSelfProfile(),null,2));
