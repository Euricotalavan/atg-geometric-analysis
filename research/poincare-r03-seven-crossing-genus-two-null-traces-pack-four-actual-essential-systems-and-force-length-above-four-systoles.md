# Seven-crossing genus-two null traces have length strictly above four systoles

Let \(c\) be an actual oriented closed geodesic in a smooth strictly negatively curved metric on a closed oriented genus-two surface. Assume its integral homology is zero, its original trace fills, and it has exactly seven ordinary transverse double points and no other multiple points or shared open stretches. If \(\sigma\) is the ordinary systole, then
\[
                            \ell(c)>4\sigma .
\]
This is a length result for **every** such geodesic, with no Heegaard assumption or prior bound on its length. It does not assert that the seven-crossing chart is supplied or that it is topologically excluded without a metric bound.

## 1. True ribbon roster and a four-unit packing of essential circuits

The actual graph has seven vertices and fourteen edges and Euler characteristic \(-7\). Since it fills a genus-two surface, the original five faces are disks. No face is a monogon or digon: its actual disk lift is a compact convex polygon bounded by successive parts of the complete lifted geodesic lines, as shown in the [actual convex face argument](poincare-r03-comparison-triangles-give-a-bounded-cone-competitor-with-the-same-marked-kernel-systole.md), §1; one or two true minimizing sides cannot bound such a disk. Orient edges in the true temporal direction. Null homology gives an actual integral cellular 2-chain with boundary the entire oriented \(c\), hence face heights differing by exactly one across each edge, with the sign consistent with its orientation.

Register the temporal word by the order of first visits in one direction and use the least normalized word over all cyclic starts and both directions. At each crossing the two genuine directions alternate, giving the two choices of local oriented rotation from the [six-double roster](poincare-r03-six-double-genus-two-filling-traces-have-an-explicit-majorization-gap.md), §1. Mirroring reverses all seven rotations and negates all the height differences; for the unsigned incidence and length certificate it suffices to keep masks below 64. The exact finite roster is the six rows below. Edge \(i\) always goes from visit \(i\) to the next visit, modulo 14. The circuit notation gives edge sets, whose genuine cyclic walks are determined by their incidences.
\[
\begin{array}{c|r|l}
 \text{visit word}&\text{mask}&\text{circuits}\\ \hline
01203243561465&20&
 (0,1,2),(2,3,4),(0,3,7,9,12),(4,5,6),\\
 &&(1,5,10),(6,7,8,11),(8,12),(9,10,11)\\
01203245165364&29&
 (2,3,4),(0,1,5,13),(9,10,11),(6,7,8,12)\\
01203413564265&4&
 (1,2,3,6),(0,4,5,7,13),(8,12),(9,10,11)\\
01203415635246&21&
 (0,5,12,13),(2,3,4,11),(1,6,10),(7,8,9)\\
01203415635246&36&
 (0,1,2),(3,8,13),(5,6,7,12),(4,9,10,11)\\
01203415635246&50&
 (4,5,6,9),(3,8,13),(0,1,2),(7,10,11,12)
\end{array}
\]
In the first row each circuit has weight \(1/2\), and each of edges 0 through 12 appears twice while edge 13 is unused; in the other rows each circuit has weight 1, and every actual edge appears once. Thus the weighted sum of the circuit lengths is at most \(\ell(c)\) and the total weight is four.

Every displayed circuit is connected and 2-regular on its participating physical vertices, hence a true embedded circle in the surface (two edges may form a circle with two distinct vertices). For each such circuit the true face dual remains connected when its edge adjacencies are deleted. Consequently its original complement is connected: paths through the other edge interiors connect the actual disk interiors, and every complement point can reach a disk interior locally without crossing the circle. This proves that every listed circle is nonseparating, and in particular essential, **before** its length is used. Dual connectivity is checked from the actual rows, not from an arbitrary abstract graph realization.

## 2. Exact replay and the strict length conclusion

This self-contained replay enumerates normalized visit words, mirrors, rotations, disk-face and height tests, and verifies the weighted circuit certificate. Every step before the output uses only integer operations or finite strings.
~~~js
const n=7, N=14, D=28;
const flip=d=>(d+(d%2?D-3:3))%D;
const normalize=w=>{
  let seen=new Map(), next=0;
  return w.map(a=>{if(!seen.has(a))seen.set(a,next++);return seen.get(a)}).join("");
};
const canonical=w=>{
  const s=w.join("");
  for(const u of [w,w.slice().reverse()])
    for(let i=0;i<N;i++)
      if(normalize(u.slice(i).concat(u.slice(0,i)))<s)return false;
  return true;
};
const C=new Map([
 ["01203243561465:20",[[0,1,2],[2,3,4],[0,3,7,9,12],[4,5,6],[1,5,10],[6,7,8,11],[8,12],[9,10,11]]],
 ["01203245165364:29",[[2,3,4],[0,1,5,13],[9,10,11],[6,7,8,12]]],
 ["01203413564265:4",[[1,2,3,6],[0,4,5,7,13],[8,12],[9,10,11]]],
 ["01203415635246:21",[[0,5,12,13],[2,3,4,11],[1,6,10],[7,8,9]]],
 ["01203415635246:36",[[0,1,2],[3,8,13],[5,6,7,12],[4,9,10,11]]],
 ["01203415635246:50",[[4,5,6,9],[3,8,13],[0,1,2],[7,10,11,12]]]
]);
const got=new Set();
const across=(f,i)=>[f[2*i],f[flip(2*i)]];
function check(w,faces,disks,cycles) {
 const count=Array(N).fill(0);
 for(const q of cycles) {
   const ends=Array.from({length:n},()=>[]), mask=new Set(q);
   if(q.length<2||q.length>=N||mask.size!==q.length)throw Error("not proper");
   for(const i of q){const a=w[i],b=w[(i+1)%N];ends[a].push(b);ends[b].push(a);count[i]++;}
   if(ends.some(a=>a.length!==0&&a.length!==2))throw Error("bad circuit");
   let reached=new Set([w[q[0]]]);
   for(const a of reached)for(const b of ends[a])reached.add(b);
   if(reached.size!==ends.filter(a=>a.length>0).length)throw Error("circuit disconnected");
   let dual=new Set([0]);
   for(const f of dual)for(let i=0;i<N;i++)if(!mask.has(i)){
     const [p,r]=across(faces,i);if(f===p)dual.add(r);if(f===r)dual.add(p);
   }
   if(dual.size!==disks)throw Error("circuit separates");
 }
 if(count.some((a,i)=>a!==(cycles.length===8?(i===13?0:2):1)))throw Error("weight condition");
}
const w=[], usage=Array(n).fill(0);
let words=0;
function scan(maxLabel){
 if(w.length<N){
   for(let x=0;x<=Math.min(maxLabel+1,n-1);x++)if(usage[x]<2){
     w.push(x);usage[x]++;scan(Math.max(maxLabel,x));usage[x]--;w.pop();
   }
   return;
 }
 if(!canonical(w))return;
 words++;
 const visits=usage.map((_,x)=>[w.indexOf(x),w.lastIndexOf(x)]);
 for(let mask=0;mask<64;mask++){
   const rot=Array(D);
   for(let x=0;x<n;x++){
     const [p,q]=visits[x], r=mask>>x&1?
       [2*p,2*q+1,2*p+1,2*q]:[2*p,2*q,2*p+1,2*q+1];
     r.forEach((s,i)=>rot[s]=r[(i+1)%4]);
   }
   const face=Array(D).fill(-1), f=[];
   for(let d=0;d<D;d++)if(face[d]<0){
     let s=d,k=0;
     do{face[s]=f.length;s=rot[flip(s)];k++;}while(s!==d);
     f.push(k);
   }
   if(f.length!==5||f.some(x=>x<3))continue;
   let h=[0,null,null,null,null],bad=false;
   for(let pass=0;pass<6;pass++)for(let i=0;i<N;i++){
     const [a,b]=across(face,i);
     if(h[a]!==null&&h[b]!==null){if(h[a]-h[b]!==1)bad=true;}
     else if(h[a]!==null)h[b]=h[a]-1;
     else if(h[b]!==null)h[a]=h[b]+1;
   }
   if(bad||h.includes(null))continue;
   const id=w.join("")+":"+mask;
   if(!C.has(id))throw Error("unexpected roster "+id);
   check(w,face,f.length,C.get(id));
   got.add(id);
 }
}
scan(-1);
if(got.size!==C.size)throw Error("incomplete roster");
console.log(words,got.size,"all marked essential circuits verified");
~~~
The output is \(\texttt{5283 6 all marked essential circuits verified}\). The face rule is edge reversal followed by local rotation: dart \(2i\) leaves the \(i\)-th temporal visit forward, and \(2i+1\) leaves backwards. Heights are obtained by propagating all consecutive signed differences from one face in the connected true face dual, then checking every relation. Thus every possible actual ribbon has a row, independent of any automorphism among row presentations.

At a crossing, following a smooth geodesic line across the vertex is exactly the registered temporal continuation, or its reverse. A proper embedded circuit made of a strict subset of the old edges cannot continue in this manner at every vertex, including its closing vertex: doing so would follow the whole fourteen-edge oriented or reverse temporal period before returning to the same directed edge, since every original edge has one temporal address and there are no shared stretches. Thus every displayed circuit has a genuine nonstraight corner. A small class-preserving replacement in a convex metric ball at that corner is strictly shorter. Its essential free class gives a loop of length at least \(\sigma\), so the old circuit length is **strictly** larger than \(\sigma\). Summing with the verified positive weights yields \(\ell(c)>4\sigma\). No optimizing metrics or strictness under a singular limit are used.