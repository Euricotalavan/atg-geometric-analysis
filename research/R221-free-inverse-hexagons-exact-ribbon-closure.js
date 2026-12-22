"use strict";
// Deterministic exact finite proof under the free-coordinate model in the companion note.
// Run: node R221-free-inverse-hexagons-exact-ribbon-closure.js
// The program uses only finite integer and free-word calculations.

const POS = [[1,1],[2,2],[3,3],[-2,-1],[-3,-2],[-1,-3]];
const EDGES = POS.concat(POS.map(([a,b])=>[-a,-b]));
const inv = i => (i+6)%12;
const mates = k => EDGES.map((p,i)=>EDGES.findIndex((q,j)=>j!==i&&q[k]===p[k]));
const rowMate = mates(0), colMate = mates(1);
const pairs = m => m.flatMap((j,i)=>i<j?[[i,j]]:[]);
const colPairs = pairs(colMate);
const perfect = n => n===0?[[]]:
  Array.from({length:n/2},(_,i)=>2*i+1).flatMap(j=>
    perfect(j-1).flatMap(l=>perfect(n-j-1).map(r=>[[0,j],...l.map(([a,b])=>[a+1,b+1]),...r.map(([a,b])=>[a+j+1,b+j+1])])));
const perm = x => x.length?x.flatMap((a,i)=>perm(x.filter((_,j)=>i!==j)).map(p=>[a,...p])):[[]];
const rowOrders = perm(pairs(rowMate).filter(([i])=>i!==0));
const around = (p,q,r) => r!==p && (r-p+12)%12 < (q-p+12)%12;
const interleaves = (p,q,r,s) => around(p,q,r)!==around(p,q,s);
const interval = (p,q) => {
  let visits=1<<p, edges=0;
  for(let j=p;j!==q;){edges|=1<<j;j=(j+1)%12;visits|=1<<j;}
  return {visits,edges};
};
const out=p=>2*p, incoming=p=>2*p+1;
const assert = (ok, msg) => { if(!ok) throw Error(msg); };

function comparators(k,at,word) {
  return [1,2,3].map(z=>{
    const i=EDGES.findIndex(e=>e[k]===z), j=(k===0?rowMate:colMate)[i];
    const [p,q,r,s]=[i,j,inv(i),inv(j)].map(e=>at[e]);
    let comp=null;
    for(const [a,b] of [[p,q],[q,p]])for(const [c,d] of [[r,s],[s,r]]){
      const I=interval(a,b),J=interval(c,d);
      if(I.visits&J.visits)continue;
      assert(comp===null,"Unique disjoint-interval comparator");
      const mask=I.visits|J.visits;
      const local=Array.from({length:6},()=>[]);
      const ends={[a]:out(a),[b]:incoming(b),[c]:out(c),[d]:incoming(d)};
      for(let p=0;p<12;p++)if(mask>>p&1){
        const t=word[p], node=t%6;
        if(p in ends) {
          if(t<6)local[node].push([ends[p],ends[at[inv(t)]]]);
        } else local[node].push([out(p),incoming(p)]);
      }
      comp={edges:I.edges|J.edges,local,simple:local.every(l=>l.length<=1)};
    }
    assert(comp!==null,"Comparator exists in two noncrossing incidence pairs");
    return comp;
  });
}

function pairQuality(A,B,at) {
  const shared=A.edges&B.edges, common=[];
  for(let e=0;e<12;e++)if(shared>>e&1)common.push(e);
  let once=false;
  for(let z=0;z<1<<common.length;z++){
    let flips=0,count=0;
    for(let i=0;i<common.length;i++)if(z>>i&1)flips|=1<<common[i];
    for(let i=0;i<6;i++){
      if(!A.local[i].length||!B.local[i].length)continue;
      const p=at[i],q=at[i+6],cycle=[out(p),out(q),incoming(p),incoming(q)];
      const points=[];
      for(const h of cycle){
        const edge=((h>>1)-(h&1)+12)%12;
        const useA=A.edges>>edge&1, useB=B.edges>>edge&1;
        if(useA&&useB) {
          const flip=(flips>>edge&1)^(h&1);
          if(flip)points.push(2*h+1,2*h); else points.push(2*h,2*h+1);
        } else if(useA)points.push(2*h);
        else if(useB)points.push(2*h+1);
      }
      for(const [p,q] of A.local[i])for(const [r,s] of B.local[i]){
        const [x,y]=[points.indexOf(2*p),points.indexOf(2*q)].sort((a,b)=>a-b);
        const z=points.indexOf(2*r+1),w=points.indexOf(2*s+1);
        assert(x>=0&&y>=0&&z>=0&&w>=0,"Actual local endpoint slots");
        if((x<z&&z<y)!==(x<w&&w<y))count++;
      }
      if(count>1)break;
    }
    if(count===0)return 2;
    if(count===1&&(A.simple||B.simple))once=true;
  }
  return once?1:0;
}

function ribbonFaces(at,word) {
  const rotation=[],seen=[],result=[];
  for(let i=0;i<6;i++){
    const p=at[i],q=at[i+6],cycle=[out(p),out(q),incoming(p),incoming(q)];
    for(let k=0;k<4;k++)rotation[cycle[k]]=cycle[(k+1)%4];
  }
  for(let h=0;h<24;h++)if(!seen[h]){
    let f=[],k=h;
    do{
      seen[k]=true;
      const j=k>>1,p=(j+(k&1?-1:1)+12)%12;
      f.push([word[j],word[p]]);
      k=rotation[2*p+(k&1?0:1)];
    }while(k!==h);
    result.push(f);
  }
  return result;
}
const reduce = w => {
  const out=[];for(const x of w)if(x){if(out.length&&out[out.length-1]===-x)out.pop();else out.push(x);}
  return out;
};
const cuffClauses={};
const wrd=w=>w.join(',');
function cyclicWord(w){
  const views=[];
  for(const z of [w,w.slice().reverse().map(x=>-x)])for(let i=0;i<z.length;i++)views.push(wrd(z.slice(i).concat(z.slice(0,i))));
  return views.sort()[0];
}
function pureCuffs(faces) {
  const off=(i,k)=>i<6?POS[i][k]:0;
  const values=faces.map(face=>[0,1].map(k=>reduce(face.flatMap(([a,b])=>[-off(a,k),off(b,k)]))));
  const A=values.find(([a,b])=>a.length&&!b.length),B=values.find(([a,b])=>!a.length&&b.length);
  if(!A||!B)return false;
  const clause=cyclicWord(A[0])+'/'+cyclicWord(B[1]);
  cuffClauses[clause]=(cuffClauses[clause]??0)+1;
  return true;
}

function pairedMonogons(word){
  const labels=[];
  for(let i=0;i<12;i++)if(word[(i+1)%12]===inv(word[i]))labels.push(EDGES[inv(word[i])]);
  if(labels.length!==6)return false;
  const A=[],B=[];
  for(let i=0;i<6;i++){
    const j=(i+1)%6,[a,b]=labels[i],[c,d]=labels[j];
    if(a===-c && b!==-d)A.push([i,j]);
    if(b===-d && a!==-c)B.push([i,j]);
  }
  return A.some(p=>B.some(q=>p.every(i=>!q.includes(i))));
}

const count={rowOrders:0,columnCompatible:0,disjointTracks:0,onceTracks:0,
             genusGate:0,oppositeCuffs:0,oppositeMonogons:0};
for(const cat of perfect(12))for(const order of rowOrders)for(let flip=0;flip<32;flip++){
  count.rowOrders++;
  const at=Array(12),word=Array(12);
  at[0]=0;at[rowMate[0]]=cat[0][1];word[0]=0;word[at[rowMate[0]]]=rowMate[0];
  for(let i=1;i<=5;i++){
    const [a,b]=order[i-1],p=cat[i],s=flip>>(i-1)&1;
    at[a]=p[s];at[b]=p[1-s];word[at[a]]=a;word[at[b]]=b;
  }
  const col=colPairs.map(p=>p.map(e=>at[e]));
  if(col.some(([p,q],i)=>col.slice(0,i).some(([r,s])=>interleaves(p,q,r,s))))continue;
  count.columnCompatible++;
  const A=comparators(0,at,word),B=comparators(1,at,word);
  let best=0;
  for(const a of A)for(const b of B){
    if(best===2)break;
    best=Math.max(best,pairQuality(a,b,at));
  }
  if(best===2){count.disjointTracks++;continue;}
  if(best===1){count.onceTracks++;continue;}
  const fs=ribbonFaces(at,word),genus=(8-fs.length)/2;
  if(genus>=3){count.genusGate++;continue;}
  if(pureCuffs(fs)){count.oppositeCuffs++;continue;}
  if(pairedMonogons(word)){count.oppositeMonogons++;continue;}
  throw Error("Residual word: "+JSON.stringify(word.map(i=>i<6?i+1:5-i)));
}
assert(count.rowOrders===506880 && count.columnCompatible===3696,"Order counts");
assert(count.genusGate===24 && count.oppositeCuffs===12 && count.oppositeMonogons===16,"Residual counts");
assert(count.disjointTracks+count.onceTracks===3644,"Track count");
const expected=['-1,-2,3,2/-1,3,2,-3','-1,-3,2,3/-1,-3,1,2','-1,-2,1,3/-1,-2,3,2','-1,-3,1,2/-1,2,3,-2','-1,2,3,-2/-1,-3,2,3','-1,3,2,-3/-1,-2,1,3'];
assert(Object.keys(cuffClauses).length===6&&expected.every(k=>cuffClauses[k]===2),'Rank-deficient cuff clauses');
console.log(JSON.stringify({count,cuffClauses}));
