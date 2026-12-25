# The two actual thirty-one-rim compact residues have exact real quaternion witnesses

Supply the genuine isolated orientation-reversing comparison over an integral homology sphere \(Q\), with one of the following actual even rim words and one of its two actual primitive-degree capped Klein-boundary words (capital letters are inverses).

| Actual even rim \(v\) | Actual Klein words \(u\) of primitive degree \(\pm1\) |
|---|---|
| `XXYxxyXXYxyyXYYxyyXYYxyyXYYxyy` | `XYYXyxxYXXyxx` or `XXYxxyy` |
| `XXyXYYxxyyXYXYYxyyXyXYXYYxxyyXY` | `yxYYXXyyxyxYY` or `yxYYXXyyxyxYxx` |

In each case the actual \(\pi_1(Q)\) admits a noncyclic \(SU(2)\) representation. In the first row the representation can be chosen dense. These are exact compact witnesses for supplied actual marks, not a conversion of a finite-field image or an assertion that a comparison occurs.

## 1. Two real coefficient specializations

In the first row use precisely the genuine unit quaternions of the [actual last twenty-seven compact witness](poincare-r03-the-actual-last-twenty-seven-rim-residue-has-a-genuine-compact-quaternion-witness.md). The traces of \(X,Y,XY\) are \(1,b,c\) with \(b=2\cos(3\pi/7)\) and \(c=b/2+\sqrt{2-3b^2/4}\). Thus \(b^3=b^2+2b-1\), \(c^2=bc-b^2+2\), with actual unit quaternion coordinates as in that proof. The [standalone exact arithmetic replay](poincare-r03-actual-thirty-one-rim-two-compact-quaternion-witness-replay.js) checks the **different** supplied rim and both actual peripheral words in this same six-monomial coefficient quotient. It finds \(v=-I\) at these real matrices. The coefficient lists of the two \(u\)'s in \(I,X,Y,XY\) are
\[
        (0,c,2-b^2,-1+b^2-bc),\qquad
        (-b,b-c,-1+b^2,1-b^2+bc).
\]
The trace functional \((2,1,b,c)\) gives zero on both using just the two displayed coefficient identities.

In the second row take \(b\) a real root in \((13581/10000,13582/10000)\) of
\[
                b^5-2b^4-b^3+2b^2+1=0,\qquad c=1.
\]
Use precisely the middle real specialization of the [three twenty-nine compact witnesses](poincare-r03-the-three-actual-twenty-nine-rim-compact-residues-have-exact-real-polynomial-quaternion-witnesses.md). Re-evaluate the **present** actual three words using the same exact \(1,X,Y,XY\) multiplication rules. The standalone checks by integer pseudo-remainders that \(v=-I\) and that both \(u\)'s have trace zero after this specialization. It independently checks opposite endpoint signs for the quintic and the rational interval positivity of the unit-quaternion radicand, so no numerical root or symbolic solver is necessary to replay.

## 2. Restrict and lift on the true original

In either row a trace-zero \(u\) has square \(-I\). The true marked relations \(v,u^2\) therefore give a genuine representation of \(\langle x,y\mid v,u^2\rangle\) into \(SO(3)\). By the [actual capped Klein square theorem](poincare-r03-the-actual-klein-boundary-scar-word-recovers-the-native-meridian-square-and-original-group.md) the original \(\pi_1(Q)\) is the actual orientation kernel. Its element \(x^2\) has trace \(-1\) in the chosen matrices and hence nonidentity projective image. The original group is perfect, so that genuine restricted projective image is nonabelian. The same integral-homology-sphere degree-two lifting obstruction vanishes on \(\pi_1(Q)\), giving a noncyclic lift to \(SU(2)\).

In the first row \(x^2\) and \(y^2\) belong to this actual kernel and have respective projective orders three and seven about distinct axes. The [actual dense compact witness argument](poincare-r03-the-actual-last-twenty-seven-rim-compact-witness-has-dense-su2-image.md) applies unchanged and proves the first restricted lift is dense. This paragraph is not needed for the noncyclic conclusion in either row.

~~~js
const m = {exports: {}};
Function("module", raw)(m);
text(m.exports.run());
~~~
