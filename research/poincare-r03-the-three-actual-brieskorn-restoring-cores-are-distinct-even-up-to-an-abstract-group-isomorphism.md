# The three actual Brieskorn restoring cores are distinct even up to an abstract group isomorphism

There is no isomorphism between the groups of two different actual marked product originals carrying one genuine restoring-core conjugacy class to the other, even allowing inversion of the core. In particular, after the [actual oriented recognition](poincare-r03-a-genuine-single-hit-seam-band-identifies-all-three-actual-product-originals-as-the-oriented-brieskorn-sphere.md) of their closed originals with the same \(\Sigma(2,3,11)\), the three transported cores are distinct even as unoriented free homotopy classes under any self-homeomorphism of that sphere. The obstruction is at the level of classes in the actual abstract groups, independent of the distinct genera of the three genuine knots.

## 1. Actual marked classes and the exhaustive invariant

Use the [reversible common group register with its three true core words](poincare-r03-the-three-actual-product-reference-originals-have-one-common-fundamental-group-with-three-marked-core-words.md). In the actual basis \(a,d\), with \(A=a^{-1},D=d^{-1}\), its group and the true conjugacy classes are
\[
 G=\langle a,d\mid \texttt{AAdaDAdadADad},\ \texttt{ADAdaDAddddADad}\rangle
\]
and
\[
 \begin{array}{c|l}
  (3,23)&\texttt{aDAddddAdddddd}\\
  (5,17)&\texttt{aDAdddAdddAdddddd}\\
  (9,11)&\texttt{daDDDDDAAAA}.
 \end{array}
\]
Here the words represent the actual surviving longitude after meridional filling, not some separately selected elements of the abstract Brieskorn group.

For \(w\in G\), take the set of \(\min(t,23-t)\) over \(t=\operatorname{tr}\rho(w)\) in its representative \(0,\ldots,22\), for every actual homomorphism \(\rho:G\to SL_2(\mathbb F_{23})\). Precomposition with any group isomorphism bijects the entire homomorphism sets, and matrix trace is invariant under conjugacy and inversion in \(SL_2\). Thus the set is an invariant of the group with its unoriented conjugacy class; the optional sign folding in the definition preserves invariance.

To compute this set, every nonscalar first image \(a\) of trace \(t\) is \(GL_2(\mathbb F_{23})\)-conjugate to the companion matrix with first column \((0,1)^\mathsf T\), second column \((-1,t)^\mathsf T\). Indeed it has a cyclic vector \(v\): if every line were invariant under \(a\), it would be scalar, by comparing two independent vectors and their sum. The ordered basis \((v,av)\) gives the displayed companion matrix by Cayley–Hamilton with determinant one. The only scalar cases are \(I,-I\). The simultaneous \(GL_2\)-conjugation preserves all the defining equations, determinant one and all the word traces, so the 25 listed first-image choices suffice. The second image is run over all \(23(23^2-1)=12144\) determinant-one matrices, with the lower right entry forced for nonzero upper left entry, and explicitly ranged otherwise. This covers *all* homomorphisms modulo the stated simultaneous conjugacies, including reducible and trivial ones, without assuming a surjection or using finiteness of the original group.

The complete joint rows of the three folded traces are
\[
 (10,11,11),\ (11,11,3),\ (2,0,4),\ (2,2,2),\ (4,11,5),\ (6,11,2).
\]
In the physical conjugacy-class order their coordinate sets are
\[
 \{2,4,6,10,11\},\qquad \{0,2,11\},\qquad \{2,3,4,5,11\}.
\]
They are pairwise distinct, proving the assertion. None of these finite-set comparisons is used to recognize an original manifold.

## 2. Standalone exact replay

The following integer V8 body checks all six joint rows and projects them to the three exact sets. All arithmetic is in a fixed field of 23 elements, so ordinary JS integers are exact.

```javascript
const p=23,mod=u=>((u%p)+p)%p,I=[1,0,0,1];
const mult=([a,b,c,d],[e,f,g,h])=>[(a*e+b*g)%p,(a*f+b*h)%p,(c*e+d*g)%p,(c*f+d*h)%p];
const inverse=([a,b,c,d])=>[d,mod(-b),mod(-c),a], key=([a,b,c,d])=>((a*p+b)*p+c)*p+d;
const inv=Array(p).fill(0);
for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1)inv[a]=b;
const pool=[];
for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
 if(a)pool.push([a,b,c,mod(1+b*c)*inv[a]%p]);
 else if(mod(-b*c)===1)for(let d=0;d<p;d++)pool.push([a,b,c,d]);
}
if(pool.length!==12144||new Set(pool.map(key)).size!==12144)throw Error("SL2 pool");
const letters={a:0,A:1,d:2,D:3},encode=w=>[...w].map(c=>letters[c]);
const R=["AAdaDAdadADad","ADAdaDAddddADad"].map(encode);
const W=["aDAddddAdddddd","aDAdddAdddAdddddd","daDDDDDAAAA"].map(encode);
const first=[...Array.from({length:p},(_,t)=>[0,p-1,1,t]),I,[p-1,0,0,p-1]];
const joint=new Set, sig=[new Set,new Set,new Set];
const start=Date.now();
for(const a of first)for(const d of pool){
 const L=[a,inverse(a),d,inverse(d)];
 const evalWord=w=>w.reduce((z,g)=>mult(z,L[g]),I);
 if(key(evalWord(R[0]))!==key(I)||key(evalWord(R[1]))!==key(I))continue;
 const row=W.map(w=>{const z=evalWord(w),tr=mod(z[0]+z[3]);return Math.min(tr,mod(-tr));});
 row.forEach((v,i)=>sig[i].add(v));
 joint.add(row.join(","));
}
const expected=["2,0,4","6,11,2","11,11,3","4,11,5","10,11,11","2,2,2"].sort();
const rows=Array.from(joint).sort(), sets=sig.map(S=>Array.from(S).sort((a,b)=>a-b));
if(JSON.stringify(rows)!==JSON.stringify(expected)||
 JSON.stringify(sets)!==JSON.stringify([[2,4,6,10,11],[0,2,11],[2,3,4,5,11]]))
  throw Error("trace set mismatch");
return {firstRepresentatives:first.length,secondMatrices:pool.length,rows,sets,ms:Date.now()-start};
```
