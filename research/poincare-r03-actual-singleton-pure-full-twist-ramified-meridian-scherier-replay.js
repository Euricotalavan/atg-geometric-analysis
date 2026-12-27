// Exact R639 four-sheet singleton Hurwitz Schreier cocycle replay.
// The input is the independently proved cusp type (3,1) at A,B,(AB)^-1.
// Every eligible ordered pair of sheets is tested; integer-only computation.
const S=[0,1,2,3];
function assert(x,s){if(!x)throw Error(s)}
function perms(a){return a.length? a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]]}
function cycles(p){let seen=new Set(),out=[];for(let s of S)if(!seen.has(s)){let c=[],j=s;do{c.push(j);seen.add(j);j=p[j]}while(j!==s);out.push(c)}return out}
function cusp(p){return cycles(p).map(c=>c.length).sort((a,b)=>a-b).join(',')==='1,3'}
function comp(a,b){return a.map(x=>b[x])} // read first a, then b
const all=perms(S),P=all.filter(cusp);
const A0=[0,2,3,1],B0=[3,1,0,2],x0=[1,0,1,0];
let pairs=0,markedBases=0,closedSingle=0,closedZero=0,keys={},residueRows={};
for(let A of P)for(let B of P){
 if(A.findIndex((x,i)=>x===i)===B.findIndex((x,i)=>x===i))continue;
 if(!cusp(comp(A,B)))continue;
 pairs++;
 let Q=all.filter(q=>S.every(i=>q[A[i]]===A0[q[i]]&&q[B[i]]===B0[q[i]]));
 assert(Q.length===1,'unique simultaneous identification');
 let q=Q[0],x=S.map(i=>x0[q[i]]);
 for(let c of cycles(A))assert(c.reduce((s,i)=>s+x[i],0)===1,'A cusp weight');
 for(let c of cycles(B))assert(c.reduce((s,i)=>s+0,0)===0,'B cusp weight');
 for(let c of cycles(comp(A,B)))assert(c.reduce((s,i)=>s+x[i],0)===1,'AB cusp weight');
 function run(o,k,m){let j=o,w=0;for(let i=0;i<Math.abs(k);i++){if(k>0){w+=x[j];j=A[j]}else{j=A.indexOf(j);w-=x[j]}}for(let i=0;i<m;i++)j=B[j];return {endpoint:j,weight:w}}
 for(let o of S)if(B[o]!==o){
   markedBases++;
   for(let e of [-1,1])for(let m=0;m<3;m++){
     let z=run(o,e,m);
     if(z.endpoint!==o)continue;
     closedSingle++;
     let key=[e,m,z.weight].join(',');
     keys[key]=(keys[key]||0)+1;
     assert(z.weight===e,'single full twist coefficient');
   }
   // k=3r+e, e=0,1,2. Three A steps contribute s=1 or 3.
   let s=run(o,3,0).weight;
   assert(s===(A[o]===o?3:1),'three-step A weight');
   let cand=[];
   for(let e=0;e<3;e++)for(let m=0;m<3;m++){
     let z=run(o,e,m);
     if(z.endpoint!==o)continue;
     if(z.weight%s!==0)continue;
     let r=-z.weight/s,k=3*r+e;
     assert(run(o,k,m).endpoint===o&&run(o,k,m).weight===0,'zero-weight replay');
     if(k!==0)closedZero++;
     cand.push({k,m});
   }
   let key=String(q[o]),val=JSON.stringify(cand);
   if(key in residueRows)assert(residueRows[key]===val,'canonical residue rows');
   residueRows[key]=val;
 }
}
assert(pairs===24&&markedBases===72&&closedSingle===96&&closedZero===48,'totals');
const result={eligibleOrderedPairs:pairs,markedDegreeThreeBases:markedBases,closedSingleFullTwistWitnesses:closedSingle,singleCounts:Object.fromEntries(Object.entries(keys).sort()),nonzeroTwistZeroCoefficientWitnesses:closedZero,canonicalZeroCoefficientRows:Object.fromEntries(Object.entries(residueRows).map(([k,v])=>[k,JSON.parse(v)]))};
console.log(JSON.stringify(result));
