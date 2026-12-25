# Two actual Brieskorn restoring cores are not invertible even by a whole-group automorphism

In the three actual oriented product-reference originals, the true \((5,17)\) and \((9,11)\) inverse restoring cores are not conjugate to their own inverses under **any** automorphism of their respective whole fundamental groups. In particular no ambient homeomorphism of either filled pair reverses that actual marked knot, and neither knot has a strong inversion. This is distinct from the [genuine \((3,23)\) strong inversion](poincare-r03-the-actual-three-twenty-three-product-reference-has-an-equivariant-two-string-ball-atlas.md), which does reverse its true core. Moreover all three actual projected closed base geodesics avoid the unique order-two cone point of the genuine base orbifold. These are statements about the supplied actual reference cores and their characteristic base quotients; no claim is made here about every orientation-preserving symmetry of their complements.

## 1. The only possible outer action on the actual base is its genuine reflection

Keep the [actual common group and marked restoring words](poincare-r03-the-three-actual-product-reference-originals-have-one-common-fundamental-group-with-three-marked-core-words.md). Its centre is exactly the genuine ordinary fibre subgroup of the known Brieskorn fibration. Thus every automorphism of the whole group induces an automorphism of the true triangle base \(\Delta(2,3,11)\). The [exact geometric identification in the base-length calculation, §2](poincare-r03-the-three-actual-brieskorn-restoring-classes-have-explicit-different-hyperbolic-base-lengths.md#2-the-actual-triangle-identification-is-geometric) proves that any nontrivial homomorphism of this triangle group to its standard geometric model is conjugation by a plane isometry on the geometric group. This proof applies in particular to every automorphism, because the exact prime cone orders and the product trace force the unique distance between the centres of its two generators. Hence an automorphism is induced by a normalizer element of the plane action. No general orbifold automorphism classification is required.

On the underlying base sphere, each cone point is fixed individually by every such normalizer isometry, since their orders \(2,3,11\) are all distinct. An orientation-preserving base isometry is conformal on the regular part, extends conformally at the finitely many cone points in the underlying complex sphere charts by the removable singularity theorem, and fixes three distinct points. It is therefore the identity Möbius map. A plane isometry inducing the identity on the base is a projected deck transformation: on a small regular disk its map is the same as one deck transformation, hence the two isometries agree everywhere. There is an orientation-reversing normalizer element, namely the reflection in the standard triangle side joining the order-two and order-three centres. Composing any orientation-reversing base isometry with this reflection gives an orientation-preserving one, hence the identity on the base. Consequently every automorphism is inner or, modulo an inner automorphism, induced by this single base reflection \(\iota\). In standard generators it is
\[
                    x\longmapsto x^{-1},\qquad
                    y\longmapsto y^{-1}
\]
projectively. This keeps the two real centres and their joining line; the same reflection is unique in the underlying base, even if a different lift to the plane is chosen.

## 2. Actual nonidentity unipotents separate inner and reflected inverses

We use the literal group map of the length calculation,
\[
                     a=xyxyxYxY,\qquad d=xyxY
                     \quad\text{projectively},
\]
with \(Y=y^{-1}\). Its faithful geometric triangle quotient and true core words were checked there. For the finite-field certificates below take
\(X=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)\), and \(Y_0\) of determinant one and trace one, with \(T=\operatorname{tr}(XY_0)\) in the respective field. The displayed assignments have the two cone orders \(2,3\) and product order \(11\) in the projective group. Using their exact lifts, negate the assigned matrix of \(d\), as in the real word calculation, to satisfy the true old group relators linearly. Here are explicit three witnesses, in the actual core order:
\[
\begin{array}{c|r|r|c|c}
 i&p&T&Y_0&\text{actual core image }M_i\\\hline
 1&23&19&\begin{pmatrix}0&5\\9&1\end{pmatrix}&
                       \begin{pmatrix}0&2\\11&2\end{pmatrix}\\
 2&43&21&\begin{pmatrix}5&22\\1&39\end{pmatrix}&
                       \begin{pmatrix}5&24\\28&40\end{pmatrix}\\
 3&23&17&\begin{pmatrix}0&7\\13&1\end{pmatrix}&
                       \begin{pmatrix}19&7\\2&2\end{pmatrix}
\end{array}
\]
The exact replay below verifies the two genuine relators, the genuine base-generator equations, all entries, and the nonidentity repeated-eigenvalue condition. In particular each actual projected core has nontrivial projective unipotent image. All three primes are \(3\bmod4\).

A nontrivial projective unipotent in \(PSL_2(\mathbb F_p)\) for such an odd prime is not conjugate to its inverse there. Choose the determinant-one lift \(I+B\), with \(B\ne0,\ B^2=0\), negating the lift if necessary. A putative projective conjugacy by a determinant-one lift must conjugate this ordinary lift to \(I-B\), not its negative: their nonzero trace is two and the trace of the negative is distinct. In a basis where \(B\) has its single Jordan off-diagonal entry one, a conjugator from \(B\) to \(-B\) must preserve \(\ker B\). It is upper triangular with diagonal \(s,s^{-1}\). Thus it scales that entry by \(s^2\). The required \(s^2=-1\) is impossible in this field. This proves that none of the three projected cores is conjugate to its inverse by an **inner** automorphism of the true base group.

We must also check the genuine reflection, rather than infer its effect from an arbitrary matrix conjugator. In the literal determinant-one triangle matrices put
\[
    H=Y_0-\tfrac12 I+\tfrac T2 X,\qquad C=XH .
\]
By \(Y_0X+XY_0=X+T I\), \(\operatorname{tr}H=0\), \(XH=-HX\) and \(H^2=(T^2-3)I/4\). Hence \(C\) anticommutes with \(X,H\), and
\[
           CXC^{-1}=-X,\quad CY_0C^{-1}=Y_0^{-1},\qquad
           \det C=(3-T^2)/4 .
\]
For the three displayed actual witnesses these determinants are respectively \(14\bmod23,\ 41\bmod43,\ 9\bmod23\). The last two are nonzero squares, as explicitly checked in §3. Thus in the last two cases the conjugating matrix \(C\) itself can be scaled to determinant one over the given field. Its projective action implements exactly the true base reflection on the images of **both** generators, even though the lift of \(x^{-1}\) changes sign. Therefore the images of the reflected second and third cores are conjugate to their respective original projective images within \(PSL_2\) of the same field. Those original images are not conjugate to their inverses there. This excludes the other possible outer base automorphism for inversion of either of these cores. An arbitrary whole-group automorphism inverting its actual core would induce one of the two just-excluded base possibilities, a contradiction.

Finally a hyperbolic geodesic axis in the actual triangle plane passing through a lift of the order-two cone would be reversed by the genuine stabilizing half-turn about that point. This element lies in the orientation-preserving deck group, preserves the line, and conjugates the hyperbolic translation exactly to its inverse. That possibility is contradicted for all three actual axes by their inner noninvertibility just proved. Thus all three actual primitive closed projected geodesics from the [primitive-root result](poincare-r03-the-three-actual-brieskorn-restoring-classes-project-to-primitive-closed-base-geodesics.md) avoid the true order-two cone. This does not claim avoidance of the two odd-order cone points or embeddedness in the base.

## 3. Exact finite matrix replay

The following standalone body checks all three real marks over the finite fields, including the distinguishing determinant square conditions. No floating-point matrix or unverified choice of reflection enters these tests.

```javascript
const data=[
[23,19,[0,5,9,1],[0,2,11,2],14,false],
[43,21,[5,22,1,39],[5,24,28,40],41,true],
[23,17,[0,7,13,1],[19,7,2,2],9,true]
];
const W=["aDAddddAdddddd","aDAdddAdddAdddddd","daDDDDDAAAA"],R=["AAdaDAdadADad","ADAdaDAddddADad"],I=[1,0,0,1];
const ans=[];
for(let i=0;i<3;i++){
 const [p,t,Y,old,det0,square0]=data[i],m=x=>(x%p+p)%p,X=[0,p-1,1,0],neg=x=>x.map(m0=>m(-m0));
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(m),inv=([a,b,c,d])=>[d,m(-b),m(-c),a];
 const eq=(a,b)=>a.every((x,j)=>x===b[j]),det=([a,b,c,d])=>m(a*d-b*c),tr=([a,b,c,d])=>m(a+d),scalar=x=>x[1]===0&&x[2]===0&&x[0]===x[3];
 const pow=(a,n)=>{let z=I;for(let i=0;i<n;i++)z=mul(z,a);return z;},Sq=new Set(Array.from({length:p-1},(_,j)=>m((j+1)*(j+1))));
 const prime=n=>{for(let j=2;j*j<=n;j++)if(n%j===0)return false;return n>=2;};
 if(!prime(p)||p%4!==3||Sq.has(p-1)||[-1,3,3,-4,-1,1].reduceRight((z,x)=>m(z*t+x),0)!==0||
    det(X)!==1||det(Y)!==1||tr(Y)!==1||tr(mul(X,Y))!==t||!eq(pow(X,2),neg(I))||
    !eq(pow(Y,3),neg(I))||scalar(Y)||scalar(mul(X,Y))||!scalar(pow(mul(X,Y),11)))throw Error("true triangle model");
 const E={x:X,y:Y,Y:inv(Y)},ev=w=>[...w].reduce((z,c)=>mul(z,E[c]),I);
 const a=ev("xyxyxYxY"),d=neg(ev("xyxY")),D={a,A:inv(a),d,D:inv(d)},ev2=w=>[...w].reduce((z,c)=>mul(z,D[c]),I);
 const M=ev2(W[i]);
 if(!R.every(w=>eq(ev2(w),I))||!eq(M,old)||scalar(M)||![2,p-2].includes(tr(M)))throw Error("actual core unipotent");
 const half=(p+1)/2,H=Y.map((v,j)=>m(v-half*I[j]+t*half*X[j])),C=mul(X,H),delta=det(C);
 if(!delta||delta!==det0||Sq.has(delta)!==square0||!eq(mul(C,X),mul(neg(X),C))||!eq(mul(C,Y),mul(inv(Y),C)))throw Error("true reflection determinant");
 ans.push({p,t,a,d,core:M,det:delta,square:square0});
}return ans;
```
