# Every actual finite-group strong genus-three diagram has at least twenty-six contacts

Let the original integral homology sphere of a genuine strongly irreducible genus-three Heegaard splitting have finite fundamental group. Then **every actual complete meridian diagram has at least 26 geometric contacts**. This is a finite-original bound, not an \(\mathrm{SU}(2)\)-cyclicity assumption. More precisely, every genuine loop-free \(25\)-contact diagram in this genus with no coherent two-contact pair has a disconnected actual two-contact chart whose drilled exterior is the genuine marked unit/Mazur parent.

## 1. Keep the actual disconnected witnesses instead of pruning them

The [previous finite bound \(25\)](poincare-r03-every-actual-strong-genus-three-diagram-with-finite-original-group-has-at-least-twenty-five-contacts.md) excludes the lower totals. A scar loop at total \(25\) would strictly lower it by the genuine one-slot wave replacement while keeping the actual splitting and original group. In the finite-original case, any coherent two-contact pair is impossible by the [actual coherent finite veto](poincare-r03-a-finite-actual-genus-three-strong-original-cannot-have-a-coherent-two-contact-pair.md). No other consequence of \(\mathrm{SU}(2)\)-cyclicity is used.

Use the [exact \(25\)-contact unsigned shapes, signed rotations and whole opposite cut test, §§1–3](poincare-r03-twenty-five-actual-genus-three-contacts-cannot-keep-all-opposite-two-contact-interfaces-connected.md). In particular there are \(8,11,2\) normalized shapes according as the chosen marked matching has \(0,2,4\) extra odd entries, and the three lightless shapes use every genuine first positive rotation modulo simultaneous mirror. In this calculation **do not** assume that opposite two-contact complements are connected. On the contrary, set `connected:false` in the complete rotation routine and retain every record passing both actual cut tests. In each completed record inspect all position pairs with two contacts. Restoring all but the selected actual opposite cut via the true paired-scar intervals gives the number of genuine complementary components, exactly as in the old \(24\)-contact proof.

At a disconnected pair the raw physical foot words in the two banks come from the two actual open intervals between the opposite crossings in the row word and in the corresponding opposite-bank word. The closures go through real disk scars and add no contacts. Old loops are absent, so these intervals have no adjacent inverse pair. In each bank the true separating foot has zero signed abelian row. It follows that if a four-letter interval has zero row and **every** zero-row interval has length four, the actual separating foot has length four; this test does not assume that a zero row characterizes a separating foot. The same check in both banks gives the [actual disconnected two-port and four-cycle theorem](poincare-r03-a-disconnected-actual-genus-three-opposite-two-contact-pair-has-two-ports-and-a-four-cycle-unit-test.md). In particular the annular complement is excluded by the unimodular original row, even if neither retained total is odd.

The exact terminal counts in the old order of unsigned shapes are as follows. In the second column every listed record passes both real cuts; in the third, every one of those records has at least one actual disconnected pair satisfying the two four-letter tests. These are counts for the selected normalizations, not a count of mutually nonisotopic diagrams.

| Extra odd entries | Both real cuts, per shape | With genuine unit product witness, per shape |
|---|---|---|
| \(0\) | \(0,0,16,86,4,0,0,0\) | \(0,0,16,86,4,0,0,0\) |
| \(2\) | \(8,32,4,30,0,6,0,0,50,78,2\) | \(8,32,4,30,0,6,0,0,50,78,2\) |
| \(4\) | \(34,52\) | \(34,52\) |

Thus all \(402\) completing records have a real marked unit/Mazur exterior. Their actual original fills are homology-sphere slopes on that real parent, which has [no finite-group homology-sphere filling](poincare-r03-the-actual-disconnected-five-by-five-unit-drill-has-no-finite-homology-sphere-filling.md). This contradicts the proposed finite original at \(25\) contacts. No inference at \(26\) contacts, or for an arbitrary higher-genus strong splitting, follows.

## 2. Reproducible extension of the full physical rotation calculation

Append this exact code in the same JS evaluation as the previously embedded full \(25\)-contact replay. It checks the literal words and actual paired-scar gaps without either of the old early connectedness vetoes.

~~~js
function f25Ports(N,R,r,b){
 const L=[0,1,2].map(i=>N[3*i]+N[3*i+1]+N[3*i+2]);
 const start=[0,L[0],L[0]+L[1]][r], end=start+L[r];
 const w=R.w[r], Q=R.J.map(q=>q.filter(d=>d>=2*start&&d<2*end));
 const mate=[],next=[],F=[];
 for(let i=0;i<w.length;i++){
  const u=2*(start+i), v=2*(start+(i+w.length-1)%w.length)+1;
  mate[u]=v;mate[v]=u;
 }
 for(const q of Q)for(let i=0;i<q.length;i++){
  const a=q[i],d=q[(i+1)%q.length];next[a]=d;next[mate[d]]=mate[a];
 }
 let f=0;
 for(let i=2*start;i<2*end;i++)if(F[i]===undefined){
  let d=i;do{F[d]=f;d=next[d^1];}while(d!==i);f++;
 }
 if(f!==w.length-4)throw Error("not a true single-color spherical cut");
 const labels=Array.from({length:f},(_,i)=>i);
 for(let j=0;j<3;j++)if(j!==b){
  const q=Q[j];
  for(let i=0;i<q.length;i++){
   const A=F[q[i]^1],B=F[mate[q[(i+1)%q.length]]^1];
   if(labels[A]!==labels[B]){
    const old=labels[B];
    for(let t=0;t<f;t++)if(labels[t]===old)labels[t]=labels[A];
   }
  }
 }
 return new Set(labels).size;
}
function actualIntervals(w,j){
 const chars="xyz", where=[...w].flatMap((c,i)=>c.toLowerCase()===chars[j]?[i]:[]);
 if(where.length!==2||w[where[0]]===w[where[1]])throw Error("not a true opposite pair");
 const [a,b]=where;
 return [w.slice(a+1,b),w.slice(b+1)+w.slice(0,a)];
}
const zeroRow=w=>[..."xyz"].every(g=>[...w].reduce((n,c)=>n+(c===g?1:c===g.toUpperCase()?-1:0),0)===0);
const fourSep=W=>W.some(w=>w.length===4&&zeroRow(w))&&W.every(w=>!zeroRow(w)||w.length===4);
const f25Expected={0:[0,0,16,86,4,0,0,0],2:[8,32,4,30,0,6,0,0,50,78,2],4:[34,52]};
const f25Shapes=allShapes();let f25Total=0;
for(const k of [0,2,4])for(const [i,N] of f25Shapes[k].rows.entries()){
 const r=doShape(N,false,{keep:permit(N),connected:false});
 const unit=r.survivors.filter(q=>{
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(N[3*a+b]===2&&
     f25Ports(N,q,a,b)===2&&fourSep(actualIntervals(q.w[a],b))&&
     fourSep(actualIntervals(q.bw[b],a)))return true;
  return false;
 }).length;
 if(r.survivors.length!==f25Expected[k][i]||unit!==r.survivors.length)
  throw Error("actual finite-branch record "+[k,i,r.survivors.length,unit]);
 f25Total+=unit;
 console.log(k,i,r.survivors.length,unit);
}
if(f25Total!==402)throw Error("actual total");
~~~

The timed replay may also discard a proposed gap cycle early if two of its arcs have endpoints alternating around one old face in four **distinct** old gaps. This is just a necessary disjointness test for arcs in an actual old disk face; the cyclic order of those four positions is independent of the order of multiple new ends within a gap. The complete code above works without this optional acceleration and the actual completed record list is unchanged. In either version one still tests the full Euler number after each insertion.
