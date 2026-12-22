// Ochiai psi(3,3), actual marked relators as printed by Cavicchioli–Spaggiari, p. 266.
// Uppercase symbols denote inverses. Whitehead type I preserves cyclic length.
const A="xyzXYZ";
const inv=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase();
const red=w=>{const a=[];for(const x of w){if(a.length&&a.at(-1)===inv(x))a.pop();else a.push(x)}return a.join("")};
const cyc=w=>{w=red(w);while(w.length>1&&w[0]===inv(w.at(-1)))w=w.slice(1,-1);return w};
const moves=[];
for(const a of A){
 const other=[...A].filter(x=>x!==a&&x!==inv(a));
 for(let mask=0;mask<(1<<other.length);mask++){
  const S=new Set([a,...other.filter((_,i)=>(mask>>i)&1)]),T={};
  for(const x of A)T[x]=(x===a||x===inv(a))?x:(S.has(inv(x))?inv(a):"")+x+(S.has(x)?a:"");
  moves.push(w=>cyc([...w].map(x=>T[x]).join("")));
 }
}
const expected=[
 ["xzyyZXYZYZYZ","xzyyZXZZZ","xyyXZZZ","yyZZZ"],
 ["zyxzxzYZXXX","XzyzzYZXX","XyzzYXX","XzzXX"],
 ["xzyyyZXYZYZYZYZ","xzyyyZXZZZZ","xyyyXZZZZ","yyyZZZZ"]
];
const assert=b=>{if(!b)throw Error("Whitehead certificate mismatch")};
assert(moves.length===96);
for(const row of expected){
 for(let i=1;i<row.length;i++)assert(row[i].length<row[i-1].length&&moves.some(f=>f(row[i-1])===row[i]));
 const w=row.at(-1);assert(moves.every(f=>f(w).length>=w.length));
}
console.log("PASS exact Whitehead cyclic minima 5,5,7; 96 type-II moves each");
