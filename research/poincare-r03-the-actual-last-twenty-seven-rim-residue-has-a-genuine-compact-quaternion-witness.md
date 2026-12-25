# The actual last twenty-seven-rim residue has a genuine compact quaternion witness

Supply a genuine isolated orientation-reversing genus-three comparison over an integral homology sphere \(Q\). Suppose that the actual even quotient rim is
\[
 v=\texttt{XXYxxyXYYXyyxYYXyyxYYXyyxY}
\]
and that the actual capped Klein-boundary degree-one-in-magnitude read is one of \(\texttt{YXXyyxx}\) and \(\texttt{XXYxxyXXYxx}\). Capitals stand for inverse letters. Then \(\pi_1(Q)\) admits a noncyclic \(SU(2)\) representation. The construction is an exact compact representation, not a projective finite-field quotient, a numerical trace root, or a claim that either marked layout must occur.

## 1. The same unit quaternions work for both actual boundary marks

Let \(b=2\cos(3\pi/7)\), put \(r=\sqrt{2/3-b^2/4}\), and set
\[
 X=\tfrac12+\tfrac{\sqrt3}{2}\mathbf i,\qquad
 Y=\tfrac b2-r\mathbf i+\tfrac1{\sqrt3}\mathbf j.
\]
They are unit quaternions, viewed in their usual \(SU(2)\) representation by complex \(2\times 2\) matrices. Their respective traces are \(1,b\), and
\[
 c=\operatorname{tr}(XY)=\tfrac b2+\sqrt{2-\tfrac34 b^2},
 \qquad c^2=bc-b^2+2.
\]
Here \(0<b<1\), so the radicals are real. The identity \(b^3=b^2+2b-1\) follows by dividing the elementary cyclotomic relation \(\Phi_{14}(t)=0\) by \(t^3\) at \(t=e^{3\pi i/7}\) and grouping reciprocal powers.

Use the coefficient basis \(1,X,Y,XY\) in the matrix algebra. Right multiplication is exact from
\[
 X^2=X-1,\quad Y^2=bY-1,\quad
 YX=(c-b)1+bX+Y-XY,\quad (XY)X=-b1+cX+Y,\quad
 (XY)Y=bXY-X .
\]
For the mixed relation, expand \(X^{-1}Y^{-1}\) using Cayley–Hamilton and also use \(X^{-1}Y^{-1}=(YX)^{-1}=c1-YX\). Use \(X^{-1}=1-X,\ Y^{-1}=b1-Y\) for inverse letters. The [standalone exact coefficient replay](poincare-r03-actual-twenty-seven-rim-last-compact-quaternion-replay.js) uses only the indicated six integer monomials \(1,b,b^2,c,bc,b^2c\), replacing \(b^3,c^2\) by the two displayed identities at each multiplication. It gives:

| Actual word | Coefficients in \(1,X,Y,XY\) |
|---|---|
| \(v\) | \((1,0,0,0)\) |
| \(\texttt{YXXyyxx}\) | \((b,-b,1-b^2,b^2-bc)\) |
| \(\texttt{XXYxxyXXYxx}\) | \((-b,c,2,-1)\) |
| \(x^2\) | \((-1,1,0,0)\) |

Taking the trace functional \((2,1,b,c)\), the two boundary words have trace zero, so each has square \(-1\). The rim relation is \(v=1\). Therefore the actual ambient capped quotient presentation \(\langle x,y\mid v,u^2\rangle\) has a representation in \(SO(3)=SU(2)/\{\pm1\}\) under either real mark. The use of projectivization is essential, since the selected \(SU(2)\) matrices send \(u^2\) to \(-1\), not \(+1\).

## 2. Restrict to the actual original group and lift

By the [genuine marked Klein-square theorem](poincare-r03-the-actual-klein-boundary-scar-word-recovers-the-native-meridian-square-and-original-group.md), the original \(\pi_1(Q)\) is the actual orientation kernel in that presentation. Its image contains the image of \(x^2\), because a square is orientation-even; the table gives \(\operatorname{tr}(X^2)=-1\), so that image is not the identity in \(SO(3)\). Since the actual \(Q\) is an integral homology sphere its fundamental group is perfect. Any nontrivial image of a perfect group is nonabelian, including this genuine restricted \(SO(3)\) image.

The central extension obstruction to lifting this restricted representation to \(SU(2)\) vanishes because \(H^2(\pi_1Q;\mathbb Z/2)\) injects into \(H^2(Q;\mathbb Z/2)=0\), by the same degree-two argument as in the [actual twenty-one-letter image proof](poincare-r03-the-actual-twenty-one-contact-scar-residues-have-noncyclic-su2-images-and-infinite-original-groups.md). The resulting lift is noncyclic because its projective image is nonabelian. No lift of the entire nonorientable quotient presentation has been assumed.

~~~js
const m = {exports: {}};
Function("module", raw)(m);
text(m.exports.run());
~~~
