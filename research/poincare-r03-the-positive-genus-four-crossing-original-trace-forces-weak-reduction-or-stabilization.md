# A positive-genus four-crossing original trace forces weak reduction or stabilization

Let \(A\cup_\Sigma B\) be an actual genus-two Heegaard splitting of an integral homology sphere. Suppose a nontrivial original common-kernel class has an oriented immersed-circle representative \(\gamma\) with exactly four ordinary transverse double points, no other contacts or shared intervals, and with positive-genus regular neighborhood of its trace. Then the original splitting is weakly reducible or genuinely destabilizes. No metric assumption is made. A four-crossing trace with a planar regular neighborhood is not covered.

## 1. One genuine chart and its two different cap disks

The actual integral homology-sphere marking makes the original \([\gamma]\) zero. Apply the height and exterior-capping arguments of the [at-most-three proof](poincare-r03-an-original-genus-two-common-null-trace-with-at-most-three-double-points-forces-reduction.md), §1: every crossing sees at least three actual old complementary regions and thus at least three boundary circuits of a small connected trace ribbon \(R\). Since \(\chi(R)=-4\), positive genus gives genus one and four rims. Cap all the inessential old rims with their actual disjoint exterior disks to obtain \(U\). Its remaining complement has nonpositive Euler characteristic, whence \(\chi(U)\ge-2\). Thus at least two old disks were capped. If three were capped, the actual one-rim genus-one criterion gives the assertion; four caps are impossible since a connected closed subsurface in \(\Sigma\) is the whole \(\Sigma\). In the remaining case there are just two actual exterior cap disks and one actual exterior annulus with essential rims. There are three true complementary regions and their heights are distinct. The annulus pairs the only two bank circuits of the same height.

The exact chart is visit word \(01203213\) with mask \(2\), up to cyclic change of start, reversal, relabeling, and mirror. For transparency the exhaustive check below uses all of the 105 named perfect matchings of eight visits normalized on first appearance. At each one its two alternating rotations per vertex exhaust the actual local possibilities. Relabeling, cyclic start and reversal are safe reductions before testing all rotations. Dart \(2i\) is forward edge \(i\) and dart \(2i+1\) is backward edge \(i-1\) modulo eight. The two possible rotations at visits \(p,q\) are \((2p,2q,2p+1,2q+1)\) and \((2p,2q+1,2p+1,2q)\), using the second when the mask bit is set. The true old height difference across each forward edge is one. Reflecting all rotations at once gives the other listed mask, and reverses the bank words and height directions without changing the marked conclusion.

~~~js
const N=8,D=16, found=[];
let count=0;
function pairings(w=[],used=[]){
  if(w.length===N){count++;check(w);return;}
  for(let j=0;j<Math.min(used.length+1,4);j++){
    if((used[j]||0)===2)continue;
    const u=used.slice();u[j]=(u[j]||0)+1;
    pairings([...w,j],u);
  }
}
const normal=w=>{const m=new Map();return w.map(j=>{
  if(!m.has(j))m.set(j,m.size);return m.get(j);
}).join("");};
const flip=d=>(d+(d%2?13:3))%D;
function check(w){
  const id=w.join("");
  for(let i=0;i<N;i++){
    const r=w.slice(i).concat(w.slice(0,i));
    if(normal(r)<id||normal(r.slice().reverse())<id)return;
  }
  for(let m=0;m<16;m++){
    const rot=[];
    for(let j=0;j<4;j++){
      const p=w.indexOf(j),q=w.lastIndexOf(j);
      const r=(m>>j&1)?[2*p,2*q+1,2*p+1,2*q]:[2*p,2*q,2*p+1,2*q+1];
      r.forEach((d,k)=>rot[d]=r[(k+1)%4]);
    }
    const face=Array(D).fill(-1),cycles=[];
    for(let s=0;s<D;s++)if(face[s]<0){
      let d=s,C=[];do{C.push(d);face[d]=cycles.length;d=rot[flip(d)];}while(d!==s);
      cycles.push(C);
    }
    if(cycles.length!==4)continue;
    const h=cycles.map(()=>null);h[0]=0;
    let ok=true;
    for(let k=0;k<8;k++)for(let d=0;d<D;d+=2){
      const a=face[d],b=face[flip(d)];
      if(h[a]!==null&&h[b]!==null){if(h[a]-h[b]!==1)ok=false;}
      else if(h[a]!==null)h[b]=h[a]-1;
      else if(h[b]!==null)h[a]=h[b]+1;
    }
    if(!ok||h.includes(null)||new Set(h).size!==3)continue;
    found.push([id,m,cycles,h]);
  }
}
pairings();
const expect=[
 ["01203213",2,[[0,12,8,4],[1,9],[2,11,14,7,10,3,6,15],[5,13]],[0,-2,-1,-2]],
 ["01203213",13,[[0,13,4,1,8,5,12,9],[2,10],[3,7,11,15],[6,14]],[0,1,-1,1]]
];
if(count!==105||JSON.stringify(found)!==JSON.stringify(expect))throw Error("tally");
console.log(count,found.map(row=>row.slice(0,2)));
~~~

Use tree edges \(0,1,3\) and mark the other edges \(2,4,5,6,7\) by \(a,b,c,d,e\) in temporal direction, with the basepoint at crossing 0. Reading the mask-2 dart circuits in the check gives the real capped disk words \(dba\) and \(b^{-1}e a^{-1} c d^{-1}\), and the real annular bank words \(e^{-1},c^{-1}\). The two disks thus give
\[
d=a^{-1}b^{-1},\qquad e=b a^{-1} b^{-1}c^{-1}a .
\]
Set \(u=bc\). The true old \(\gamma=abcde\) becomes \(a u a^{-2}u^{-1}a\), conjugate to \([u,a^{-2}]\), with \([x,y]=xyx^{-1}y^{-1}\). The actual annulus, attached along its two marked rims with opposite boundary orientation, supplies a path \(t\) through it with \(e=t c^{-1}t^{-1}\); its presentation relation has no further word because \(t\) uses the basing paths of these two named bank words. Thus the actual four words \(a,u,c,t\) generate the closed surface group and, in particular, the genuine rank-two free group of either handlebody. Its marked equation is
\[
             t c^{-1}t^{-1}=u c^{-1}a^{-1}c u^{-1} c^{-1}a.                 \tag{1}
\]
The occurrences of \(a,u\) here are simultaneously based words, not independently chosen representatives of their free conjugacy classes.

## 2. Every actual rank-two target kills one of three named words

In either genuine free target, the commutator equation for \(\gamma\) makes \(a,u\) commute: the centralizer of a nontrivial power in a free group is the cyclic group generated by its maximal root. If either is trivial we are done with this side. Otherwise write \(a=z^m,u=z^n\) for the same actual root \(z\), with nonzero integers \(m,n\). Use the faithful exponential expansion and the primitive centralizer of the [pentagon algebra proof](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. Write \(Z,C,T\) for the formal logarithms of \(z,c,t\), and \(A=mZ,U_0=nZ\). Subscripts indicate homogeneous degree.

Since \(a,u\) commute, the right side of (1) is exactly
\[
       (u c^{-1}u^{-1})\bigl(u a^{-1}c a u^{-1}\bigr)(a^{-1}c^{-1}a).
\]
Its three logarithmic inputs are
\[
      -e^{n\,\operatorname{ad}Z}C,\qquad
       e^{(n-m)\operatorname{ad}Z}C,\qquad
      -e^{-m\,\operatorname{ad}Z}C .
\]
In degree two their sum equals \(-C_2\), because the linear adjoint coefficients sum to zero. The bracket contributions from their degree-one terms are also zero (all are signed multiples of \(C_1\)). The actual left side has logarithm \(-e^{\operatorname{ad}T}C\), so \([T_1,C_1]=0\). Generation of the target and the proportionality of \(A_1,U_{0,1}\) to \(Z_1\) now force \(Z_1\ne0\), and one of \(C_1,T_1\) must be independent of \(Z_1\).

If \(C_1\ne0\), take the independent rational linear basis \(X=Z_1,Y=C_1\); \(T_1\) is a multiple of \(Y\). In degree three the sum of the three right logarithms differs from \(-C_3\) by
\[
       \frac{-n^2+(n-m)^2-m^2}{2}[X,[X,Y]]
       =-mn[X,[X,Y]] .
\]
All terms with exactly one adjoint cancel as before. All cubic Baker–Campbell–Hausdorff corrections are in the other line \(\mathbb{Q}[Y,[X,Y]]\): each mixed first- and second-degree bracket has one input a multiple of \(Y\) and the other a degree-two Lie term, and every iterated bracket on three degree-one inputs is zero. On the left, the degree-three change from \(-C_3\) is also in that other line, since \(T_1\) is a multiple of \(Y\), \([T_1,Y]=0\), and \(T_2,C_2\) are degree-two Lie terms. These two Lie lines are independent (their numbers of \(X\) and \(Y\) letters differ). Thus \(mn=0\), contradicting this case.

If \(C_1=0\) and \(c\ne1\), let \(C_k\ne0\) be its first nonzero logarithmic term, \(k\ge2\). At degree \(k+1\) the right side's logarithm is \(-C_{k+1}\), because the single adjoint coefficients sum to zero and brackets of two inputs have degree at least \(2k>k+1\). Comparing with the left gives \([T_1,C_k]=0\) with \(T_1\ne0\). Here \(C_k\) is primitive, and a primitive homogeneous term of degree at least two commuting with a nonzero linear form is zero. This contradiction proves \(c=1\) in this case. Thus every genuine target kills at least one of \(a,u,c\).

## 3. Three actual rims, two of them meeting once

The true closed circuits for \(a,u\) are, respectively, the oriented edge paths \(0,1,2\) and \(3,4,5,0^{-1}\) in the original trace. Their readings are precisely \(a\) and \(bc\), the latter by cancellation of the paths along the true tree. Both circuits are embedded before rounding. Their only shared strip is edge 0. At vertex 0 the cyclic order of the shared port and the two continuing ports is \((0,3,2)\), namely (shared, \(u,a\)), and at vertex 1 it is \((0,1,5)\), namely (shared, \(a,u\)). These orders are opposite, so two parallel lanes in the common strip permit both true pairs of ends to be joined without conflict at vertices 0 and 1. At vertex 2 the port order is \((2,5,1,4)\), which alternates between the two curves. Vertex 3 belongs only to the second curve. Hence true simple representatives of \(a,u\) have exactly one transverse geometric intersection and are both essential. The genuine \(c\)-rim is the actual essential annular bank above (with orientation reversed) and can be chosen disjoint from both rounded curves, which lie inside the old ribbon. Only each curve's free class is used for its disk, so the based paths from §1 need not be realized by a common geometric crossing point.

On each original side choose one of the names killed by its genuine target. By Dehn's lemma on the actual handlebody it bounds a proper meridian on that side. If the two choices coincide or one is \(c\), the rims can be made disjoint, giving original weak reduction. Otherwise they are the true one-hit pair \(a,u\), giving original destabilization by the [actual disk-neighborhood operation](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md), §2. This finishes the asserted positive-genus four-crossing branch; no statement about an arbitrary planar trace or forcing a short trace is used.