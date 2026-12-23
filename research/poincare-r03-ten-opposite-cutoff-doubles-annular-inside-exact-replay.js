"use strict";
// Exact upper menu; every genuine chart appears, regardless of cap locations.
const m=20, stats={match:0,deg:0,pair:0,shape:0,route:0,uniqueInsideDisk:0,uniqueOnlyAnnulus:0,fail:0}, cases=[];
function match(lo,hi){
 if(lo===hi)return [[]];
 let all=[];for(let j=lo+1;j<hi;j+=2)
  for(const a of match(lo+1,j))for(const b of match(j+1,hi))
   all.push([[lo,j],...a,...b]);
 return all;
}
const A=match(0,m);
function records(M){
 let outer=[[-1,m]],du=[[]],va=[[]],stack=[0];
 let open={},close={};for(let [a,b] of M){open[a]=b;close[b]=a;}
 let depth=[0];
 for(let i=0;i<m;i++){
   if(i in open){let p=stack.at(-1),j=outer.length;depth.push(depth[p]+1);outer.push([i,open[i]]);du.push([]);va.push([]);du[p].push(j);du[j].push(p);stack.push(j);
      let odd= depth[p]%2?p:j;va[odd].push(i);
   }else{let j=stack.pop(),p=stack.at(-1);if(close[i]!==outer[j][0])throw Error("stack");
      let odd=depth[p]%2?p:j;va[odd].push(i);
   }
 }
 let odd=outer.flatMap((_,i)=>depth[i]%2?[i]:[]),even=outer.flatMap((_,i)=>depth[i]%2?[]:[i]);
 if(odd.length!==6||even.length!==5||even.slice(1).some(i=>du[i].length<2))return null;
 let D=odd.map(i=>du[i].length).sort((a,b)=>a-b).join();
 if(D!=="1,1,1,1,3,3"&&D!=="1,1,2,2,2,2")return null;
 // Walk each exterior disk adjacent to the c_j circle direction. At odd region with its own outer bracket,
 // every paired sequence (outer left → first interior child left) is a positive c_j bank;
 // when enumerated angularly, alternates c_j and a returning arc, starting c_j.
 const B=Array(m).fill(-1);
 for(const ids of odd.map(i=>va[i])){
  if(ids.length%2)throw Error("size");
  for(let t=0;t<ids.length;t+=2)if((ids[t]+1)%m!==ids[t+1])throw Error("adj");
  // exterior disk boundary edges on c_j occur at slots i even→i+1; these are NOT Q2.
  // Remaining matches along c_j connect the two endpoints of intervals incident to even regions.
 }
 const used=new Set();
 for(const i of odd)for(let t=0;t<va[i].length;t+=2)used.add(va[i][t]);
 for(let i=0;i<m;i++)if(!used.has(i)){let j=(i+1)%m;if(B[i]!==-1||B[j]!==-1)throw Error("Q2 match");B[i]=j;B[j]=i;}
 return {va,odd,du,B};
}
function pairings(odd,du){if(!odd.length)return [[]];let i=odd[0],out=[];
 for(let j of odd.slice(1))if(du[j].length===du[i].length)
  for(let t of pairings(odd.filter(x=>x!==i&&x!==j),du))out.push([[i,j],...t]);
 return out;
}
function go(va,B,du,Q,p,k=0){
 if(k<Q.length){const [a,b]=Q[k],U=va[a],W=va[b],s=U.length;
  // Reverse cyclic disk boundaries and swap edge types: c edge 0--1 goes to the arc
  // joining an odd and following even bank, hence offset even.
  for(let o=0;o<s;o+=2){for(let i=0;i<s;i++){let j=(o-i+s)%s;p[U[i]]=W[j];p[W[j]]=U[i];}
   go(va,B,du,Q,p,k+1);
  }return;
 }
 stats.pair++;
 const C=[],seen=Array(m).fill(-1),D=p.map((z,i)=>p[B[z]]);
 for(let i=0;i<m;i++)if(seen[i]<0){const s=[],todo=[i];seen[i]=C.length;
  while(todo.length){let j=todo.pop();s.push(j);for(let x of [B[j],D[j]])if(seen[x]<0){seen[x]=C.length;todo.push(x);}}
  C.push(s);
 }
 if(C.map(x=>x.length).sort((a,b)=>a-b).join()!=="2,2,4,4,4,4")return;
 let orb=C.map(c=>seen[p[c[0]]]);if(orb.some((j,i)=>i===j||orb[j]!==i||C[j].length!==C[i].length))return;
 stats.shape++;
 let F=C.map((_,i)=>Math.min(i,orb[i]));
 for(let [i,j] of Q)if(du[i].length>=2){
   stats.route++;let T={};
   for(let v of va[i]){let g=F[seen[v]];T[g]=(T[g]??0)+1;}
   const targets=Object.keys(T).filter(g=>T[g]===1).map(Number);
   if(targets.some(g=>C[g].length===4))stats.uniqueInsideDisk++;
   else if(targets.some(g=>C[g].length===2))stats.uniqueOnlyAnnulus++;
   else stats.fail++;
   cases.push({deckOutsidePairs:Q,vertexDeck:[...p],outsideVertex:i,insideCorners:T,
     insideCycleLengths:C.map(c=>c.length),targets});
 }
}
for(const M of A){stats.match++;const z=records(M);if(!z)continue;
 stats.deg++;
 for(const Q of pairings(z.odd,z.du))go(z.va,z.B,z.du,Q,Array(m).fill(-1));}
if(Object.values(stats).join()!=="16796,30,315,38,58,40,18,0")throw Error("changed physical upper-menu ledger");
console.log(JSON.stringify({stats,cases}));