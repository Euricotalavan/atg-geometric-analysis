# The actual width-ten mixed theta old-bank atlas leaves a precise cut-vertex octagon exception

Keep a connected actual finite-\(29\), no-two-contact mixed theta selection, now on its old side measured at **opposite width ten**. That bank has seven retained transverse strands with genuine name counts \(3,4\). The width-nine octagon theorem need not follow from the same *local* width-ten tests alone. For either actual selected traversal order the necessary local rank register below leaves 5232 records, including **224** records with the based octagon intersection of rank two. **All** 224 have a cut vertex in the genuine opposite selected-rim Whitehead graph but no bridge. Among the 4656 records with no cut vertex the exact octagon intersection is always cyclic. This is a conservative atlas, not a claim that the 224 records extend to strong originals, or that any actual width-ten strong case fails or passes the octagon test.

## 1. Genuine seven-strand records and tests

Apply the physical collar/band proof of the [first-bank atlas](poincare-r03-the-actual-first-bank-of-a-connected-light-mixed-theta-chart-has-a-finite-marked-ribbon-atlas.md) with the two retained names fixed by their actual lengths \(3,4\), respectively. Each of the two actual bigon intervals of the wide opposite rim is still nonempty by the genuine adjacent inverse-letter drop; the complete cyclic opposite-rim word retains the two physical names, signs, and order. There are 21 ways to apportion seven contacts to the three actual intervals with these two mandatory nonempty strips. The genuine oriented rim permutations are \(2!\) and \(3!\), for 12 joint choices. The same capped three-cuff oriented band union has Euler characteristic \(3-7=-4\), and is connected planar precisely when it has six boundary circles to fill by the true disk faces from the reconstruction. Thus the actual outside pants is cut into six real disks. The full old-level cell graph of the three first-bank rims and this one wide opposite rim has six genuine faces. Its dual using just the true edges of the opposite rim again tests actual completeness of the first-bank system. These steps are the same real surface constructions at the correct widths, not a comparison of only an unsigned count matrix.

For a complete first-bank row form the actual Whitehead graph of the one wide opposite circle, retaining each distinct signed scar and physical segment. Its scar degrees are \(3,3,3,3,4,4\). Discard a disconnected graph or a bridge by the [disjoint spot disk proof](poincare-r03-the-actual-first-bank-light-theta-atlas-has-two-thousand-locally-diskbusting-rows-per-traversal.md#1-actual-disjoint-meridians-from-the-physical-cut-sphere); those actual constructions only use the indicated graph components and the one real outgoing arc in a bridge and work in these degrees too. Unlike in the cubic case, **do not discard a bridgeless cut-vertex graph**. A connected graph without a cut vertex here does certify that the actual wide opposite curve is diskbusting in that bank by the same primary cut-vertex converse.

From the proper-rank-two injection and [neither-onto theorem](poincare-r03-neither-actual-old-pants-in-a-connected-three-contact-theta-chart-can-generate-its-bank.md) every actual strong chart must have both genuine old folded pants images proper of rank two. Apply those necessary tests and compute the exact based product intersections, using the [actual common-cuff access and direction conventions](poincare-r03-the-actual-octagon-is-a-common-exact-same-cuff-intersection-in-every-connected-nine-nine-mixed-theta-chart.md), with seven old strands and six outside disk faces. Both real cuff loops at their common true marked corner are compared by their exact full oriented word in the actual two-letter basis. No row is discarded merely because its octagon rank is two.

## 2. Exact local registration, not a strong counterexample

For either true traversal the successive counts are 21 interval placements, 33,440 signed registers after the cyclic same-scar check, 401,280 assigned oriented outside pairings, 396,224 connected capped collar networks, 8344 genuine planar pants cuts, and 7536 complete first-bank records. No complete record has disconnected Whitehead graph; 2160 have bridges, and 144 of the remainder fail the two proper-rank-two tests. For the remaining 5232, list the rank triples physically in the order (positive-corner \(0\) bigon, positive-corner \(1\) bigon, octagon):
\[
\begin{array}{c|rrrrrrr}
\text{ranks}&111&112&121&122&211&212&221\\\hline
\text{all retained}&3976&96&112&64&112&64&808\\
\text{no cut vertex (local diskbusting)}&3784&0&112&0&112&0&648\\
\text{cut vertex but no bridge}&192&96&0&64&0&64&160 .
\end{array}
\]
Thus a width-ten occurrence with noncyclic actual octagon would have to lie in exactly the highlighted type of unresolved **first-bank** cut-vertex situation: \(96+64+64=224\) local records per traversal, all with the actual cut vertex rather than a missing true mark. At the other side of an actual \(9/10\) chart the known width-nine result continues to hold. Nothing here assumes those local alternatives occur in an actual finite original or infers their absence. In particular retaining a cut-vertex graph here is not a certificate of diskbusting.

## 3. Frozen standalone

The code includes the same original signed-cuff product graphs and the independently computed full-level face connection test. It asserts the total histograms and one physically reconstructed \(112\) control for each selected traversal. Those controls are local complete first-bank records that pass the necessary filters, but their real cut vertices are not glossed over.

~~~js
function assert(x,m){if(!x)throw Error(m);}
function ribbon(A,B,s){
 const E=[],R=[];
 for(let i=0;i<B.length;i++){
  const [a,A,b,B]=[4*i,4*i+1,4*i+2,4*i+3],o=s[i]===1?[a,b,A,B]:[a,B,A,b];
  for(let j=0;j<4;j++)R[o[j]]=o[(j+1)%4];
 }
 function join(C,u,v){for(let j=0;j<C.length;j++){
  const p=4*C[j]+u,q=4*C[(j+1)%C.length]+v;E[p]=q;E[q]=p;
 }}
 for(const C of A)join(C,0,1);join(B,2,3);
 return {E,R,...faces(E,R)};
}
function faces(E,R){
 const at=Array(E.length).fill(-1),F=[];
 for(let d=0;d<E.length;d++)if(at[d]<0){
    const C=[]; let k=d;
    do{assert(Number.isInteger(k)&&at[k]===-1,"not a permutation");at[k]=F.length;C.push(k);k=R[E[k]];}while(k!==d);
    F.push(C);
 }
 return {F,at};
}
function conn(n,pairs){
 const x=Array.from({length:n},(_,i)=>i);
 function root(i){while(x[i]!==i)i=x[i];return i;}
 for(const [i,j] of pairs)x[root(i)]=root(j);
 return x.every((_,i)=>root(i)===root(0));
}
function fold(n,arcs,base){
 const parent=Array.from({length:n},(_,i)=>i);
 const f=i=>parent[i]===i?i:parent[i]=f(parent[i]);
 for(const [u,k,v] of arcs)if(!k)parent[f(u)]=f(v);
 let D;
 for(;;){
   D=new Map;let changed=false;
   for(const [u,k,v] of arcs)if(k)for(const [i,j,s] of [[u,v,k],[v,u,-k]]){
     const h=f(i)+","+s,l=f(j);
     if(D.has(h)){const r=f(D.get(h)); if(r!==l){parent[r]=l;changed=true;}}
     else D.set(h,l);
   }
   if(!changed)break;
 }
 const start=f(base),go=(i,g)=>D.get(i+","+g);
 return {start,go,rank:D.size/2-new Set(parent.map((_,i)=>f(i))).size+1,
         onto: [1,2].every(k=>go(start,k)===start)};
}
function productRank(A,B){
 const L=[ [A.start,B.start] ],got=new Set([L[0].join()]);let count=0;
 for(let i=0;i<L.length;i++)for(const g of [1,-1,2,-2]){
   const j=A.go(L[i][0],g),k=B.go(L[i][1],g);
   if(j==null||k==null)continue;
   count++;
   const key=j+","+k;if(!got.has(key)){got.add(key);L.push([j,k]);}
 }
 return count/2-L.length+1;
}
function accepted(F,w){
 let p=F.start;
 for(const g of w){p=F.go(p,g);if(p==null)return false;}
 return p===F.start;
}
function cuffCase(B,base,bSlot,parts,s,names,match,outside){
 const oldWord=i=>s[i+3]*names[i];
 const pathSign=d=>d%4===2?1:-1;
 const scar=(d)=>s[d>>2]*pathSign(d)>0?1:0;
 const lip=d=>d%4<2?[]:(d%4===2?parts[bSlot(d)]:parts[bSlot(d)].slice().reverse()).map(i=>2*i+(d%4===3?1:0));
 let n=2;const P=[]
 for(let i=0;i<3;i++){
   let u=s[B[i]]>0?1:0; const to=s[B[(i+1)%3]]<0?1:0;
   const marks=parts[i];
   if(!marks.length)P.push([u,0,to]);
   for(const [j,k] of marks.entries()){
      const v=j===marks.length-1?to:n++;
      P.push([u,oldWord(k),v]);u=v;
   }
 }
 const S=Array.from({length:7},(_,i)=>{
   const out=2*i+(s[i+3]===1?0:1);
   return [outside.at[out],names[i],outside.at[match[out]]];
 });
 const ans=Array(3);
 for(const cuff of base.F){
   const j=cuff.findIndex(d=>d%4>=2),C=cuff.slice(j).concat(cuff.slice(0,j)),D=C.flatMap(lip);
   const word=D.map(d=>names[d>>1]*s[(d>>1)+3]*(d%2===0?1:-1));
   const P0=scar(C[0]),S0=outside.at[D[0]];
   const PP=fold(n,P,P0),SS=fold(6,S,S0);
   if(PP.rank!==2||SS.rank!==2||PP.onto||SS.onto)return null;
   assert(word.length&&accepted(PP,word)&&accepted(SS,word),"same full oriented cuff word with genuine corner accesses");
   const where=cuff.length===8?2:cuff.some(d=>(d>>2)===0)?0:1;
   ans[where]=productRank(PP,SS);
   assert(ans[where]===1||ans[where]===2,"same-cuff intersection rank");
 }
 return ans;
}
function cycles(x){
 const out=[];
 function rec(a,b){if(!b.length){out.push(a);return;}for(const [k,v] of b.entries())rec(a.concat(v),b.filter((_,j)=>j!==k));}
 rec([x[0]],x.slice(1));return out;
}
function widthTen(B){
 const base=ribbon([[0,1,2]],B,[1,1,-1]),bSlot=d=>(B.indexOf(d>>2)+(d%4===3?2:0))%3;
 const bigons=base.F.filter(F=>F.length===2).map(F=>bSlot(F.find(d=>d%4>=2)));
 assert(new Set(bigons).size===2&&base.F.map(F=>F.length).sort((x,y)=>x-y).join()==="2,2,8","mixed collar");
 const total=Array(10).fill(0),histAll={},histCertain={},histCut={},examples={};
 for(let c0=0;c0<=7;c0++)for(let c1=0;c1<=7-c0;c1++){
  const counts=[c0,c1,7-c0-c1];if(bigons.some(i=>counts[i]===0))continue;total[0]++;
  const parts=[[],[],[]],full=[];let L=0;
  for(let i=0;i<3;i++){
   full.push(B[i]);
   for(let j=0;j<counts[i];j++){parts[i].push(L);full.push(L+3);L++;}
  }
  const collars=base.F.map(F=>F.flatMap(d=>{
   if(d%4<2)return [];
   const pts=parts[bSlot(d)];return d%4===2?pts.map(i=>2*i):pts.slice().reverse().map(i=>2*i+1);
  }));
  assert(collars.every(C=>C.length)&&collars.flat().length===14,"all true cuffs");
  const S=[],cv=[];
  for(const [i,C] of collars.entries())for(let k=0;k<C.length;k++){S[C[k]]=C[(k+1)%C.length];cv[C[k]]=i;}
  for(let mask=0;mask<128;mask++){
   const names=Array.from({length:7},(_,i)=>1+((mask>>i)&1));
   if(names.filter(n=>n===1).length!==3)continue;
   const A=cycles(names.flatMap((n,i)=>n===1?[i+3]:[])),C=cycles(names.flatMap((n,i)=>n===2?[i+3]:[]));
   for(let sm=0;sm<128;sm++){
    const s=[1,1,-1,...names.map((_,i)=>1-2*((sm>>i)&1))],letter=[0,0,0,...names];
    if(full.some((v,i)=>{const w=full[(i+1)%10];return letter[v]===letter[w]&&s[v]!==s[w];}))continue;
    total[1]++;
    const W=full.map(v=>2*letter[v]+(s[v]<0?1:0)),edges=W.map((u,i)=>[u,W[(i+1)%10]^1]);
    const deg=Array(6).fill(0);
    for(const [u,v] of edges){assert(u!==v,"no same-scar turn");deg[u]++;deg[v]++;}
    assert(deg.join()==="3,3,3,3,4,4","signed scars of the actual names");
    const connected=conn(6,edges),bridge=connected&&edges.some((_,i)=>!conn(6,edges.filter((_,j)=>i!==j)));
    const noCutVertex=connected&&Array.from({length:6},(_,u)=>{
      const vs=edges.filter(([i,j])=>i!==u&&j!==u).map(([i,j])=>[i-(i>u?1:0),j-(j>u?1:0)]);
      return conn(5,vs);
    }).every(Boolean);
    for(const a of A)for(const c of C){
     total[2]++;
     const E=[],co=[];
     for(const cyc of [a,c])for(let k=0;k<cyc.length;k++){
      const h=cyc[k],t=cyc[(k+1)%cyc.length],p=2*(h-3)+(s[h]===1?0:1),q=2*(t-3)+(s[t]===1?1:0);
      E[p]=q;E[q]=p;co.push([cv[p],cv[q]]);
     }
     if(!conn(3,co))continue;total[3]++;
     const outside=faces(E,S);
     if(outside.F.length!==6)continue;total[4]++;
     const whole=ribbon([[0,1,2],a,c],full,s);
     assert(whole.F.length===6,"independent full six faces");
     const bd=full.map(i=>{const d=4*i+2;return [whole.at[d],whole.at[whole.E[d]]];});
     if(!conn(6,bd))continue;total[5]++;
     if(!connected){total[6]++;continue;}if(bridge){total[7]++;continue;}
     const rp=cuffCase(B,base,bSlot,parts,s,names,E,outside);
     if(rp===null){total[8]++;continue;}total[9]++;
     const t=rp.join(), tt=rp.join("");
     histAll[tt]=(histAll[tt]??0)+1;
     const box=noCutVertex?histCertain:histCut;
     box[tt]=(box[tt]??0)+1;
     if(!examples[t])examples[t]={counts,names,signs:s.slice(3),a,c,cuffs:rp,noCutVertex};
    }
   }
  }
 }
 return {B,bigons,total,histAll,histCertain,histCut,examples};
}
const out=[[0,1,2],[0,2,1]].map(widthTen);
const h=[["111",3976],["112",96],["121",112],["122",64],["211",112],["212",64],["221",808]];
const j=[["111",3784],["121",112],["211",112],["221",648]];
const k=[["111",192],["112",96],["122",64],["212",64],["221",160]];
const proof=[{"counts":[0,2,5],"names":[2,2,2,1,1,1,2],"signs":[1,1,-1,1,1,1,1],"a":[6,7,8],"c":[3,5,9,4],"cuffs":[1,1,2],"noCutVertex":false},{"counts":[2,4,1],"names":[2,2,2,1,2,1,1],"signs":[1,1,1,1,1,1,1],"a":[6,9,8],"c":[3,4,7,5],"cuffs":[1,1,2],"noCutVertex":false}];
for(const [i,r] of out.entries()){
 assert(r.total.join()==="21,33440,401280,396224,8344,7536,0,2160,144,5232","all conservative stages");
 assert(JSON.stringify(Object.entries(r.histAll))===JSON.stringify(h),"all old-pants rank rows");
 assert(JSON.stringify(Object.entries(r.histCertain))===JSON.stringify(j),"no-cut certain diskbusting subset");
 assert(JSON.stringify(Object.entries(r.histCut))===JSON.stringify(k),"unresolved cut subset");
 assert(JSON.stringify(r.examples["1,1,2"])===JSON.stringify(proof[i]),"physical possible octagon failures with cut vertex");
}
return out;
~~~
