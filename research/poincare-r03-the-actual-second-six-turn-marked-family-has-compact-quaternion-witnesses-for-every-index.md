# The actual second six-turn marked family has compact quaternion witnesses for every index

For any integer \(k\ge1\), supply a genuine isolated orientation-reversing level comparison over an integral homology sphere \(Q\). In the true quotient coordinates assume its real even rim is the cyclic word of
\[
          v_k=T B^k y,\qquad
          T=\texttt{XXYxxyXYY},\quad B=\texttt{XyyxYY},
\]
with capitals denoting inverses. Assume that an actual primitive-degree capped Klein-boundary word \(u\) has cyclic read \(\texttt{YXXyyxx}\) or \(\texttt{XXYxxyXXYxx}\), allowing inverse. Then the actual \(\pi_1(Q)\) admits a noncyclic \(SU(2)\) representation. For \(k\ge3\) this representation can be chosen with dense image. This uses the real peripheral marking, not a claim that arbitrary algebraic rim words or even both rotations must occur geometrically.

## 1. An integral identity before any algebraic specialization

For unit quaternions \(X,Y\) with traces \(1,b\) and with \(\operatorname{tr}(XY)=c\), keep the relation \(c^2=bc-b^2+2\) and impose **no** polynomial equation on \(b\). Set \(Z=T(X,Y)^{-1}Y^{-1}\). The [generic exact coefficient replay](poincare-r03-actual-second-six-turn-family-generic-compact-quaternion-replay.js) works integrally over \(\mathbb Z[b,c]/(c^2-bc+b^2-2)\) and gives
\[
        \operatorname{tr}Z=b,\qquad Z^2 B(X,Y)=-I,\qquad
        \operatorname{tr}u(X,Y)=0
\]
for each of the two listed \(u\)-words. For a check of the algebra, the four coefficient entries of the two words in the basis \(1,X,Y,XY\) are respectively
\[
 (b,-b,1-b^2,b^2-bc),\qquad (-b,c,2,-1).
\]
Use \(X^2=X-1\), \(Y^2=bY-1\), \(YX=(c-b)1+bX+Y-XY\), \((XY)X=-b1+cX+Y\), and \((XY)Y=bXY-X\); these are the exact Cayley--Hamilton identities of the [last twenty-seven compact proof](poincare-r03-the-actual-last-twenty-seven-rim-residue-has-a-genuine-compact-quaternion-witness.md). Inverse letters multiply by \(1-X\) or \(b-Y\), respectively. The coefficient replay uses polynomials in \(b\) with exact integer coefficients and reduces only \(c^2\); it does not fit polynomial data to numerical roots or extrapolate from one index.

## 2. Real specialization and the actual original group

Let \(\theta=k\pi/(2k+1)\), \(b=2\cos\theta\), put \(s=\sqrt{2/3-b^2/4}\), and choose the genuine unit quaternions
\[
       X=\tfrac12+\tfrac{\sqrt3}{2}\mathbf i,\qquad
       Y=\tfrac b2-s\mathbf i+\tfrac1{\sqrt3}\mathbf j .
\]
Here \(0<b\le1\), so the coordinates are real. Then \(c=\operatorname{tr}(XY)=b/2+\sqrt{2-3b^2/4}\) satisfies the required quadratic. The trace identity gives quaternion angle \(\theta\) for \(Z\), since \(0<\theta<\pi\). It follows that \(Z^{2k+1}=(-1)^k I\). The other matrix identity now gives
\[
             B(X,Y)^k=(-1)^k Z^{-2k}=Z,\qquad
             T(X,Y) B(X,Y)^kY=I.
\]
Each indicated \(u(X,Y)\) has square \(-I\). Thus we have a genuine representation into \(SO(3)=SU(2)/\{\pm I\}\) of \(\langle x,y\mid v_k,u^2\rangle\), and hence of the actual original group by restriction to the true orientation kernel supplied by the [actual marked Klein square theorem](poincare-r03-the-actual-klein-boundary-scar-word-recovers-the-native-meridian-square-and-original-group.md). A cyclic/inverse choice for \(u\) gives the same normal relation. The primitive degree of the true quotient coordinates is, up to simultaneous sign, \(\phi(x)=-1,\phi(y)=1\); the two words have opposite unit degrees as stated by the marking.

The actual orientation kernel contains \(x^2\), whose image is a projective rotation of order three. Thus the restricted image is nontrivial and is nonabelian because the original group of the actual integral homology sphere is perfect. It lifts to \(SU(2)\) by the integral-homology-sphere \(H^2\) argument of the last twenty-seven compact proof, so its lift is noncyclic. For \(k\ge3\) the same kernel contains \(y^2\), whose projective rotation has odd order \(2k+1\ge7\) because \(\gcd(k,2k+1)=1\). Its axis differs from that of \(X^2\) due to the nonzero \(\mathbf j\) component. The elementary finite and closed subgroup argument of the [actual dense compact witness](poincare-r03-the-actual-last-twenty-seven-rim-compact-witness-has-dense-su2-image.md) applies verbatim to odd order at least seven in place of seven. Therefore the projective restriction, and hence its actual \(SU(2)\) lift, is dense.

~~~js
const m = {exports: {}};
Function("module", raw)(m);
text(m.exports.run());
~~~
