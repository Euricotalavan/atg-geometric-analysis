# The three actual Brieskorn restoring classes have explicit different hyperbolic base lengths

Keep the [three genuinely recognized oriented product-reference originals](poincare-r03-a-genuine-single-hit-seam-band-identifies-all-three-actual-product-originals-as-the-oriented-brieskorn-sphere.md) with their actual inverse restoring core classes. Normalize the metric of the genuine base orbifold \(S^2(2,3,11)\) to curvature \(-1\). Put \(t=2\cos(\pi/11)\) and
\[
\begin{aligned}
 F_1(t)&=31-81t-138t^2+57t^3+62t^4,\\
 F_2(t)&=71-175t-302t^2+124t^3+135t^4,\\
 F_3(t)&=-133+333t+576t^2-237t^3-258t^4.
\end{aligned}
\]
Then the lengths of the closed base geodesics in the three actual marked classes, in physical order \((3,23),(5,17),(9,11)\), are exactly
\[
                       2\operatorname{arccosh}(|F_i(t)|/2).
\]
The absolute trace intervals from the exact proof are \((610,612),(1329,1331),(2545,2548)\), so the lengths are strictly increasing in this order. These are lengths of the parameterized marked base classes; they are not asserted primitive lengths, lengths in the original knot exteriors, or isotopy invariants of unrelated knots. No identification of a manifold is drawn from a trace.

## 1. An exact homomorphism to the genuine geometric triangle

Use the [actual common based presentation and restoring words](poincare-r03-the-three-actual-product-reference-originals-have-one-common-fundamental-group-with-three-marked-core-words.md), with capital \(A,D\) denoting inverse letters:
\[
 G=\langle a,d\mid\mathtt{AAdaDAdadADad},\mathtt{ADAdaDAddddADad}\rangle,
 \quad
 (w_1,w_2,w_3)=
 (\mathtt{aDAddddAdddddd},\mathtt{aDAdddAdddAdddddd},\mathtt{daDDDDDAAAA}).
\]
Its actual quotient by the centre is the genuine hyperbolic triangle group: the true ordinary fibre is infinite cyclic and central, and the Fuchsian base group is centreless. The actual group is perfect because its manifold is an integral homology sphere.

Write \(x,y\) for the determinant-one lifts of standard rotations of orders two and three in the hyperbolic triangle of angles \(\pi/2,\pi/3,\pi/11\). Reflection in its sides gives the usual faithful orientation-preserving triangle group, with projective presentation \(\langle x,y\mid x^2=y^3=(xy)^{11}=1\rangle\). Choose the lifts with \(\operatorname{tr}x=0,\ \operatorname{tr}y=1,\ \operatorname{tr}(xy)=t>0\). This is possible by the sign choice on the order-two lift. The latter trace has absolute value \(2\cos(\pi/11)\) since the product is the ordinary minimal cone rotation adjacent to the third triangle vertex. Thus \(x^2=-I,\ y^2=y-I\), and the determinant-one trace identity gives \(yx=x+tI-xy\). Uppercase \(Y\) below means \(y^{-1}\).

Use the concrete assignment
\[
                   a\ \mapsto\ xyxyxYxY,\qquad
                   d\ \mapsto\ xyxY
\]
first in this determinant-one model. The exact relation replay in §3 returns \(I,-I\) for the first and second old relators, respectively; the old traces of \(a,d\) are \(2-3t^2+t^4,\ 1-t^2\). Negating the entire lift of \(d\) changes the signs of the two old relators by \((-1)^6,(-1)^9\) respectively, according to the number of \(d,D\) letters. This makes both actual relators equal to \(I\), so gives an honest representation \(G\to SL_2(\mathbb R)\) with image projectively contained in the actual standard triangle group. The sign adjustment changes a core trace at most by its sign. The representation is not projectively trivial, since \(t>\sqrt3\) gives \(1-t^2<-2\) at \(d\) before the adjustment. Perfectness of \(G\) implies absolute irreducibility over \(\mathbb C\), because a common invariant line would put this nontrivial perfect image in the solvable triangular group. Schur's lemma therefore sends the actual centre to scalars. Our projectivized homomorphism consequently factors through the true triangle quotient.

## 2. The actual triangle identification is geometric

It is essential that this is not merely a representation with the right relators. In fact any nontrivial homomorphism from the genuine base triangle group to the standard geometric triangle group of the same three cone orders is a geometric conjugacy on the base action. Here is a direct proof for these orders.

Take the actual order-two and order-three standard base rotations (the corresponding two cone loops on the actual orbifold), whose product has order eleven. All three of their images have their exact orders: if the image of any one is trivial, the other two are inverse and have orders dividing two different primes among \(2,3,11\), forcing the entire homomorphism to be trivial. The centres of the two image rotations are distinct: rotations about a single point with orders two and three would have product of order dividing six, not eleven. The same holds for the original pair.

For a pair of orientation-preserving elliptics of orders \(2,3\) with centres at distance \(u>0\), put those centres at \(i,e^u i\) in the upper half-plane. A determinant-one lift of the first is, up to sign, the matrix with rows \((0,-1),(1,0)\). A lift of the second of trace one is the rotation with diagonal entries \(1/2\) and off-diagonal entries \(\mp\sqrt3/2,\pm\sqrt3/2\), conjugated by \(\operatorname{diag}(e^{u/2},e^{-u/2})\). Direct multiplication gives product trace of absolute value \(\sqrt3\cosh u\). In particular it exceeds \(\sqrt3\).

A determinant-one lift of a primitive projective order-eleven rotation has absolute trace one of \(2\cos(k\pi/11)\), \(1\le k\le5\). For \(k\ge2\), this is at most \(2\cos(2\pi/11)<\sqrt3\), since \(2\pi/11>\pi/6\). Only \(k=1\) remains. Thus the distance between the two image centres is exactly the distance between the two genuine standard centres of the source triangle; the same calculation determines the distance in any genuine hyperbolic realization of this three-cone base.

There is a hyperbolic isometry carrying the ordered pair of standard centres to the ordered pair of image centres, since the distances agree. Choose its orientation to carry the order-three rotation in the source to the order-three image rotation (compose with reflection in their centre-joining line if necessary). The half-turn about the order-two centre is unchanged by this orientation choice. The isometry therefore conjugates both genuine source generators to their images, and hence the whole actual base action to the displayed image. In particular the factored homomorphism of §1 is faithful and computes the translation lengths in the **actual** normalized orbifold geometry. No assertion that a numerical character determines a manifold, and no guess about a different root of a character polynomial, is used.

In the faithful plane action the translation length of a hyperbolic element with determinant-one lift \(M\) is \(2\operatorname{arccosh}(|\operatorname{tr}M|/2)\), allowing a power of a primitive translation. The exact trace intervals in §3 are larger than two in absolute value, so the three lengths follow directly from this geometric identification. Their distinct primitive-axis obstruction by finite projective orders is a [separate actual result](poincare-r03-the-three-actual-brieskorn-restoring-classes-project-to-pairwise-different-primitive-hyperbolic-axes.md).

## 3. Exact polynomial arithmetic and signed trace bounds

The relation \(p(t)=t^5-t^4-4t^3+3t^2+3t-1=0\) follows by dividing \(\Phi_{22}(\zeta)\) by \(\zeta^5\) at \(\zeta=e^{i\pi/11}\) and using the recurrence for \(\zeta^k+\zeta^{-k}\). Its other four roots are \(2\cos(k\pi/11)\) for \(k=3,5,7,9\); only \(t\) is greater than \(\sqrt3\). Thus it suffices to work over the exact coefficient ring \(\mathbb Z[t]/(p)\) in the matrix span of \(I,x,y,xy\). Right multiplication on the coefficient tuple \((a,b,c,d)\) is
\[
 R_x(a,b,c,d)=(-b+tc-d,\ a+c+td,\ d,\ -c),\quad
 R_y(a,b,c,d)=(-c,\ -d,\ a+c,\ b+d).
\]
These follow from \(x^2=-I,\ y^2=y-I,\ yx=x+tI-xy\). The inverse operations use \(x^{-1}=-x,\ y^{-1}=I-y\), and the trace is \(2a+c+td\). These are exact identities of the chosen real matrices, irrespective of any linear independence claim for that span. Multiplication by \(t\) on ascending polynomial coefficients uses \(t^5=t^4+4t^3-3t^2-3t+1\).

The code checks the two actual relation signs and all five trace polynomials. It then checks by exact integer signs that \(p\) has a root between \(1918985/10^6\) and \(1918986/10^6\), an interval wholly above \(\sqrt3\), hence containing the correct \(t\). Exact interval Horner arithmetic gives the displayed signed intervals for the three core traces. They give strictly increasing absolute traces, and hyperbolic translation length is strictly increasing with its absolute trace greater than two. No floating-point estimate is used to ascertain which representation is geometric.

```javascript
const Z=()=>Array(5).fill(0n),one=()=>[1n,0n,0n,0n,0n];
const add=(a,b)=>a.map((v,i)=>v+b[i]),neg=a=>a.map(x=>-x),sub=(a,b)=>add(a,neg(b)),twice=a=>a.map(x=>2n*x);
function T(a){const v=a[4];return [v,a[0]-3n*v,a[1]-3n*v,a[2]+4n*v,a[3]+v];}
const I=()=>[one(),Z(),Z(),Z()];
function rx([a,b,c,d]){return [sub(sub(T(c),b),d),add(add(a,c),T(d)),d.slice(),neg(c)];}
function ry([a,b,c,d]){return [neg(c),neg(d),add(a,c),add(b,d)];}
function mulchar(v,c){if(c==="x")return rx(v);if(c==="X")return rx(v).map(neg);if(c==="y")return ry(v);if(c==="Y"){const q=ry(v);return v.map((a,i)=>sub(a,q[i]));}throw Error("char");}
const inv=w=>[...w].reverse().map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join("");
const aa="xyxyxYxY",dd="xyxY",S={a:aa,A:inv(aa),d:dd,D:inv(dd)};
function ev(w){return [...w].map(c=>S[c]).join("").split("").reduce(mulchar,I());}
const R=["AAdaDAdadADad","ADAdaDAddddADad"], W=["aDAddddAdddddd","aDAdddAdddAdddddd","daDDDDDAAAA"];
const r=R.map(ev),w=W.map(ev),a=ev("a"),d=ev("d"),tr=([a,b,c,d])=>add(add(twice(a),c),T(d)),as=x=>x.map(a=>Array.isArray(a)?a.map(String):String(a));
const scalar=v=>[v,["0","0","0","0","0"],["0","0","0","0","0"],["0","0","0","0","0"]];
const rr=r.map(as),expectR=[scalar(["1","0","0","0","0"]),scalar(["-1","0","0","0","0"])];
const traces=[a,d,...w].map(tr),expected=[
["2","0","-3","0","1"],["1","0","-1","0","0"],
["31","-81","-138","57","62"],["71","-175","-302","124","135"],["-133","333","576","-237","-258"]];
if(JSON.stringify(rr)!==JSON.stringify(expectR)||JSON.stringify(traces.map(as))!==JSON.stringify(expected))throw Error("exact relation or trace mismatch");
const A=1918985n,C=1918986n,D=1000000n,p=[-1n,3n,3n,-4n,-1n,1n];
function evalnum(coeff,x){let z=0n,q=1n;for(let k=coeff.length-1;k>=0;k--){q*=D;z=z*x+coeff[k]*q;}return z;}
if(evalnum(p,A)>=0n||evalnum(p,C)<=0n||A*A<=3n*D*D)throw Error("root interval");
function interval(coeff){let l=0n,h=0n,den=1n;for(let k=coeff.length-1;k>=0;k--){
 const a=l>=0n?l*A:l*C,b=h>=0n?h*C:h*A;den*=D;l=a+coeff[k]*den;h=b+coeff[k]*den;
 }return [l,h,den];}
const bounds=[[610,612],[1329,1331],[-2548,-2545]];
traces.slice(2).forEach((q,i)=>{const [l,h,den]=interval(q);if(l<=BigInt(bounds[i][0])*den||h>=BigInt(bounds[i][1])*den)throw Error("trace interval");});
return {relationSigns:[1,-1],traces:traces.map(as),bounds};
```
