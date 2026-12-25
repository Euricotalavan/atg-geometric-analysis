# The three actual Brieskorn restoring classes project to pairwise different primitive hyperbolic axes

For the three [actual oriented product-reference originals](poincare-r03-a-genuine-single-hit-seam-band-identifies-all-three-actual-product-originals-as-the-oriented-brieskorn-sphere.md), use the genuine Seifert base of each recognized \(\Sigma(2,3,11)\). Each true inverse restoring class has infinite order in its actual base triangle group, so projects to a hyperbolic class. Even under an arbitrary isomorphism of two of their **whole** fundamental groups, their two projected conjugacy classes cannot both be nonzero powers of conjugates of a common base element. In particular the closed base geodesics have different primitive axes under any such identification of base groups (and especially under all actual identifications of the filled manifolds). The projected geodesics may have self-intersections or pass through cone points; no geometric knot isotopy is inferred from this conjugacy test.

## 1. The true centre quotient and an exact projective order register

Write the [actual common group and core register](poincare-r03-the-three-actual-product-reference-originals-have-one-common-fundamental-group-with-three-marked-core-words.md) as
\[
 G=\langle a,d\mid\mathtt{AAdaDAdadADad},\mathtt{ADAdaDAddddADad}\rangle.
\]
In the physical reference order \((3,23),(5,17),(9,11)\) its true restoring words are
\[
 w_1=\mathtt{aDAddddAdddddd},\quad
 w_2=\mathtt{aDAdddAdddAdddddd},\quad
 w_3=\mathtt{daDDDDDAAAA}.
\]
The genuine ordinary fibre is a central infinite cyclic subgroup. It is exactly the centre of the whole group: the projection to the genuine orientable hyperbolic triangle base \(S^2(2,3,11)\) has that subgroup as kernel, and the cocompact Fuchsian triangle group is centreless. In particular any whole-group isomorphism induces an isomorphism of the actual base groups by taking this centre quotient.

Every nontrivial homomorphism of \(G\) to \(SL_2(\mathbb F_{23})\) is absolutely irreducible. Indeed a common invariant line over the algebraic closure would give a solvable triangular image; the actual group is perfect, so its perfect image in a solvable group would have to be trivial. Schur's lemma now makes every central element scalar. Thus the projectivization is an action of the **actual base group**, not just of a group with the same orders. These conclusions also apply to the trivial homomorphism.

We refine the [actual folded-trace census](poincare-r03-the-three-actual-brieskorn-restoring-cores-are-distinct-even-up-to-an-abstract-group-isomorphism.md) by computing **projective element orders** instead of traces, and explicitly separating all trivial cases. The exact standalone replay in §3 ranges 25 first-image representatives and all 12,144 determinant-one second images. A nonscalar first image is conjugate by \(GL_2(\mathbb F_{23})\) to a companion matrix of the same trace: it has a cyclic vector since otherwise every line would be invariant and it would be scalar. With that vector and its image as basis, Cayley–Hamilton gives the companion form. The two scalar possibilities are \(I,-I\). Simultaneous \(GL_2\) conjugation preserves all literal relators and projective orders. The following are therefore the complete joint rows of the genuine projected orders among **nontrivial** homomorphisms:
\[
\begin{array}{c|ccc|r}
 &w_1&w_2&w_3&\text{retained matrix pairs}\\\hline
 &23&2&11&24\\
 &11&11&23&22\\
 &11&11&12&24\\
 &11&11&4&22\\
 &11&11&11&24
\end{array}
\]
The counts are within this companion-representative register, not counts of different conjugacy classes of representations. There is one additional trivial matrix pair \((I,I)\), with order row \((1,1,1)\). No nontrivial homomorphism has even one of the three cores projectively scalar. This last fact is checked explicitly in the replay, not assumed from a trace of absolute sign \(2\).

## 2. Actual infinite base orders and failure of a common cyclic direction

In the genuine hyperbolic base triangle group, a finite-order element is identity or conjugate into one of the three actual cone groups, of orders \(2,3,11\), by its fixed point in the plane. The projective image of such an element cannot have order \(23\), so the rows with entries \(23\) for \(w_1,w_3\) rule out all finite orders for their projections. The second core has projective images of orders \(2\) and \(11\) in separate actual actions. No possible single finite base order is divisible by both; this rules out its finite order too. A cocompact hyperbolic base group has no parabolic element, so all three projected elements are hyperbolic.

In \(PSL_2(\mathbb F_{23})\) an element's order divides one of \(23,11,12\). For a determinant-one lift with distinct eigenvalues in \(\mathbb F_{23}\) the squared eigenvalue, i.e. the ratio of the two eigenvalues, has order dividing \((23-1)/2=11\). If the eigenvalues are not in that field, they are interchanged by Frobenius in the quadratic extension and their product is one. Thus each has order dividing \(23+1\), and the squared eigenvalue has order dividing \(12\). With a repeated eigenvalue the element is scalar or projectively unipotent of exact order \(23\). This proves the order bound without any finite simple group classification.

Suppose a whole-group isomorphism of two actual originals carries their base elements to conjugates of nonzero powers of a common base element (allowing either core orientation). Under **any** projective base action arising as in §1, both orders must divide the order of the image of this same element. Transfer any nontrivial representation across the proposed whole-group isomorphism. It remains nontrivial, so its projected core orders lie in the exhaustive nontrivial sets
\[
 {\cal O}_1=\{11,23\},\qquad
 {\cal O}_2=\{2,11\},\qquad
 {\cal O}_3=\{4,11,12,23\}.
\]
For the first and second cores choose a representation with first order \(23\). Whichever of \(2,11\) occurs for the second upon transfer, the least common multiple cannot divide \(23,11,\) or \(12\). For the first and third choose a representation with third order \(4\); neither \(11\) nor \(23\) for the transferred first core is compatible. For the second and third choose a representation with third order \(23\); again neither \(2\) nor \(11\) for the transferred second is compatible. This handles each possible pair and all such isomorphisms, not only the particular old simultaneous marking. It uses actual projective representations, so a difference by an arbitrary power of the actual regular fibre would not affect the contradiction.

For hyperbolic elements with the same invariant geodesic line in \(\mathbb H^2\), their translations lie in the orientation-preserving translation subgroup of the line's stabilizer. The geometric stabilizer acts discretely, so its translation subgroup, if nontrivial, is infinite cyclic generated by its smallest positive translation. Both elements are powers of that generator (including orientation inversions), and if two axes are related by a projected deck isometry the same statement holds up to conjugacy. Thus the preceding obstruction separates their primitive axes. This description allows multiple covers of primitive geodesics, or axis stabilizers also containing half-turns; it asserts neither embeddedness of the projected geodesics nor any placement of the original curves.

## 3. Exact nontrivial order census replay

The following standalone integer V8 body checks the literal determinant-one equations, every actual marked core matrix, its projective order, and the complete nontrivial order sets. The companion reduction is the only coverage reduction. No floating-point hyperbolic lengths enter the proof.

```javascript
const p=23,mod=u=>((u%p)+p)%p,I=[1,0,0,1];
const mult=([a,b,c,d],[e,f,g,h])=>[(a*e+b*g)%p,(a*f+b*h)%p,(c*e+d*g)%p,(c*f+d*h)%p];
const inverse=([a,b,c,d])=>[d,mod(-b),mod(-c),a],key=([a,b,c,d])=>((a*p+b)*p+c)*p+d;
const inv=Array(p).fill(0);for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1)inv[a]=b;
const pool=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
 if(a)pool.push([a,b,c,mod(1+b*c)*inv[a]%p]);
 else if(mod(-b*c)===1)for(let d=0;d<p;d++)pool.push([a,b,c,d]);
}
if(pool.length!==12144||new Set(pool.map(key)).size!==12144)throw Error("SL2 pool");
const letters={a:0,A:1,d:2,D:3},encode=w=>[...w].map(c=>letters[c]);
const R=["AAdaDAdadADad","ADAdaDAddddADad"].map(encode),
 W=["aDAddddAdddddd","aDAdddAdddAdddddd","daDDDDDAAAA"].map(encode);
const first=[...Array.from({length:p},(_,t)=>[0,p-1,1,t]),I,[p-1,0,0,p-1]];
const joint=new Map,expected=["23,2,11","11,11,23","11,11,12","11,11,4","11,11,11"],sig=[new Set,new Set,new Set];
let valid=0,trivial=0;const identity=key(I);
function order(A){let M=I;for(let n=1;n<=23;n++){
 M=mult(M,A);if(M[1]===0&&M[2]===0&&M[0]===M[3])return n;
 }throw Error("projective order");}
for(const a of first)for(const d of pool){
 const L=[a,inverse(a),d,inverse(d)],ev=w=>w.reduce((z,g)=>mult(z,L[g]),I);
 if(key(ev(R[0]))!==identity||key(ev(R[1]))!==identity)continue;
 valid++;
 const row=W.map(w=>order(ev(w)));
 if(key(a)===identity&&key(d)===identity){if(row.join()!=="1,1,1")throw Error("trivial");trivial++;continue;}
 if(row.includes(1))throw Error("nontrivial character makes a core projectively scalar");
 row.forEach((x,i)=>sig[i].add(x));
 const k=row.join();
 if(!joint.has(k))joint.set(k,{a,d,count:0});
 joint.get(k).count++;
}
const rows=[...joint].map(([k])=>k).sort(),sets=sig.map(S=>[...S].sort((a,b)=>a-b));
if(trivial!==1||rows.join(";")!==expected.sort().join(";")||JSON.stringify(sets)!==JSON.stringify([[11,23],[2,11],[4,11,12,23]]))throw Error("joint order census");
return {first:first.length,second:pool.length,valid,trivial,rows:[...joint],sets};
```
