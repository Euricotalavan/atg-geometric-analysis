// Independent sparse endpoint-parity replay, alternate A+C/B+D factorization.
// C6 sole both-own pair, actual five-region containment rows.
const Z=[0,2],Bs=[[1,3],[1,5],[3,5]];
const geom=[
 ["DD",[[2,0],[1,0]],[[1,3],[1,4]],[[1,[2,3,4]]]],
 ["DNs",[[2,0],[1,0]],[[1,3],[3,4]],[[4,[2,3,3]],[2,[3,3,4]]]],
 ["DNl",[[2,0],[1,0]],[[3,4],[1,3]],[[4,[2,3,3]],[2,[3,3,4]]]],
 ["NDs",[[0,1],[1,2]],[[1,3],[1,4]],[[2,[0,3,4]],[3,[0,2,4]],[4,[0,2,3]]]],
 ["NDl",[[1,2],[0,1]],[[1,3],[1,4]],[[2,[0,3,4]],[3,[0,2,4]],[4,[0,2,3]]]]
];
// Put every adjacency into the actual stored convention: DD/DN outer short/long from exterior.
for(let g of geom.slice(0,3)) g[1]=g[1].map(e=>e.slice().reverse());
function label(c,v){return [c,v[0],v[1]].join(":")}
function parity(edges){
 let p=new Set();for(let z of edges.flat())if(p.has(z))p.delete(z);else p.add(z);return p;
}
function xor(a,b){let c=new Set(a);for(let x of b){if(c.has(x))c.delete(x);else c.add(x)}return c}
function key(a){return [...a].sort().join("|")}
function segment(c,r,w,uv){
 let v=[[w,w],[w,w]];v[0][r]=uv[0];v[1][r]=uv[1];return v.map(z=>label(c,z));
}
function single(x,y){
 let a=[];for(let w=0;w<5;w++)for(let r=0;r<2;r++)for(let s=0;s<2;s++)for(let c=0;c<2;c++)for(let d=0;d<2;d++){
 let e=[segment(c,r,w,x),segment(d,s,w,y)];a.push({k:[c,d,r,s,w],e,p:parity(e)});
 }return a;
}
function double(U,V){
 let out=[];for(let r=0;r<2;r++){
 let R=r?[V,U]:[U,V];for(let q of [0,1])for(let c of [0,1]){
 let e=[[label(c,[R[0][0],R[1][q]]),label(c,[R[0][1],R[1][1-q]])]];
 out.push({k:[c,r,q],e,p:parity(e)});
 }}return out;
}
function shortMid(p){return p[1]-p[0]===2?p[0]+1:(p[1]+1)%6}
function regionArc(p,i){if(i===p[0]||i===p[1])throw Error("selected own point has no such port");return +(shortMid(p)!==i)}
function permutations(a){
 let out=[];function rec(v,used){if(v.length===a.length){out.push(v);return}for(let i=0;i<a.length;i++)if(!used.includes(i))rec([...v,a[i]],[...used,i])}rec([],[]);return out;
}
function tips(g){
 let map=new Map();for(let [minor,maj] of g[3])for(let k of [0,1])for(let v of permutations(maj)){
 let t=v.slice();t.splice(k,0,minor);map.set(t.join(","),t);
 }return [...map.values()];
}
function ends(t){return [label(0,[0,t[0]]),label(0,[0,t[1]]),label(1,[0,t[3]]),label(1,[t[2],0])]}
function make(a,b){let d=new Map();for(let x of a)for(let y of b){let k=key(xor(x.p,y.p));if(!d.has(k))d.set(k,[]);d.get(k).push([x,y])}return d}
function markedTerminal(g,t,s1,s2,edges){
 if(!["DD","NDs","NDl"].includes(g))return false;
 let counts=[[0,0],[0,0]],ticks=[[0,0],[0,0]],used=[[false,false],[false,false]];
 const parse=e=>e.split(":").map(Number);
 for(let z of ends(t)){let a=parse(z);for(let r=0;r<2;r++)if(a[r+1]===3){ticks[a[0]][r]++;used[a[0]][r]=true}}
 for(let [e,f] of edges){let a=parse(e),b=parse(f);if(a[0]!==b[0])throw Error("bad");
  for(let r=0;r<2;r++){if((a[r+1]===3)!==(b[r+1]===3))counts[a[0]][r]++;if(a[r+1]===3||b[r+1]===3)used[a[0]][r]=true}
 }
 let good=0;
 for(let s of [s1,s2]){
  let [c,d,r,v,w]=s.k;if(c===d&&r===v&&w===3){
   let cr=1-r;if(counts[c][cr]===1&&ticks[c][cr]===1&&used.flat().filter(Boolean).length===1&&used[c][cr])good++;
  }
 }
 return good>0;
}
let summary=[],witness=[];
for(let g of geom)for(let p of Bs){
 let [name,O,I]=g,rem=[...Array(6).keys()].filter(i=>!Z.includes(i)&&!p.includes(i));
 let A=double(I[regionArc(p,0)],I[regionArc(p,2)]),B=double(O[regionArc(Z,p[0])],O[regionArc(Z,p[1])]);
 let C=single(O[regionArc(Z,rem[0])],I[regionArc(p,rem[0])]),D=single(O[regionArc(Z,rem[1])],I[regionArc(p,rem[1])]);
 let L=[];for(let a of A)for(let c of C)L.push([a,c,xor(a.p,c.p)]);
 let right=make(B,D),tlist=tips(g),n=0,rej=0,nt=0;
 for(let t of tlist){let e=parity([ends(t)]),has=false;for(let [a,c,k] of L){let candidates=right.get(key(xor(k,e)));if(!candidates)continue;
  for(let [b,d] of candidates){n++;has=true;let ok=markedTerminal(name,t,c,d,[...a.e,...b.e,...c.e,...d.e]);if(ok)rej++;
   witness.push([name,p.join(""),t,a.k,b.k,c.k,d.k,ok?1:0]);
  }
 }if(has)nt++}
 summary.push([name,p.join(""),tlist.length,n,rej,nt]);
}
return {summary,witness:witness.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))};
