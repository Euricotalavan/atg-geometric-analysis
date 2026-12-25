# The three actual twenty-nine-rim compact residues have exact real polynomial quaternion witnesses

Supply a genuine isolated orientation-reversing level comparison over an integral homology sphere \(Q\). Assume one of the following actually matched quotient even rims \(v\) and actual degree-one-in-magnitude capped Klein-boundary words \(u\). Capital letters are inverses.

| \(v\) | First or second actual \(u\) |
|---|---|
| `XXYxxyyXYxxyXYYXyyxYXYYXyyxY` | `XYYXXyyxYYXXyxx` or `XXyxYYXXyxYYXXyxx` |
| `XXyyxYxYYXXyyxyxYYXYYXyyxyxYY` | `XXyyxyxYxYY` or `XYYXXyyxyxYY` |
| `XXYXyyxYxxyxYYXyXYYxyxxYxyyXY` | `XXYXyyxYxyyxYxyyXYXXYXy` or `XXYXyXXYXyyxYxyyxYxyyXY` |

Each actual original \(\pi_1(Q)\) has a noncyclic \(SU(2)\) representation. This is an exact real compact representation for each of the six physical marks, independent of any finite projective image or numerical approximation.

## 1. Exact algebraic numbers and real quaternion coordinates

For each row take a real root \(b\) of the indicated polynomial \(P(t)\) in the stated rational open interval, and put \(c=N(b)/M\).

| Row | Interval for \(b\) | \(M\) | Sign of \(v(X,Y)\) |
|---|---|---:|---:|
| 1 | \((1813/10000,1814/10000)\) | 5367 | \(+1\) |
| 2 | \((13581/10000,13582/10000)\) | 1 | \(-1\) |
| 3 | \((12636/10000,12637/10000)\) | 1 | \(+1\) |

The integer polynomials are
\[
\begin{aligned}
 P_1(t)&=t^9-t^8-t^7+4t^6-16t^5+3t^4+33t^3-9t^2-16t+3,\\
 N_1(t)&=833+15612t+648t^2-10329t^3+3857t^4-809t^5-517t^6+752t^7-149t^8,\\
 P_2(t)&=t^5-2t^4-t^3+2t^2+1,\qquad N_2(t)=1,\\
 P_3(t)&=4t^{10}+16t^9+t^8-63t^7-48t^6+77t^5+72t^4-35t^3-22t^2+12t-1,\\
 N_3(t)&=-2t^4-3t^3+5t^2+6t-3 .
\end{aligned}
\]
Each \(P_i\) has signs \(+,-\) at its two rational endpoints, checked by ordinary exact Horner evaluation in the [standalone coefficient replay](poincare-r03-actual-twenty-nine-rim-three-compact-polynomial-witness-replay.js). Thus a real \(b\) exists in the indicated interval. No uniqueness of that root is needed.

Set
\[
  X=\tfrac12+\tfrac{\sqrt3}{2}\mathbf i,\qquad
  Y=\tfrac b2+\frac{b/2-c}{\sqrt3}\mathbf i+
          \sqrt{\,1-b^2/4-(b/2-c)^2/3\,}\,\mathbf j .
\]
The replay bounds the radicand uniformly over each entire rational interval strictly above \(1/3\), using rational Horner interval evaluation of \(N/M\) and ordinary interval operations. Hence these are real unit quaternions. Their traces in the usual \(SU(2)\) realization are \(1,b\), and \(\operatorname{tr}(XY)=c\) by the displayed signed choice of the \(\mathbf i\) component.

## 2. Exact words, the true orientation kernel and lifting

Use \(1,X,Y,XY\) in the coefficient calculation with the same Cayley--Hamilton multiplication and inverse rules as in the [last twenty-seven compact proof](poincare-r03-the-actual-last-twenty-seven-rim-residue-has-a-genuine-compact-quaternion-witness.md). Work first over \(\mathbb Z[b,c]\) with no relation imposed. For each coefficient of \(v(X,Y)-\varepsilon I\), where \(\varepsilon\) is the sign in the table, and for each of the two traces \(\operatorname{tr}u(X,Y)\), substitute \(c=N(b)/M\) and clear the fixed denominator by \(M^{\deg_c}\). The exact integer pseudo-remainder on division by the corresponding \(P(b)\) is zero in every case. The same replay checks \(\operatorname{tr}(X^2)=-1\). This arithmetic uses no polynomial solver, floating-point output or chosen approximation to a real root. A zero pseudo-remainder suffices because the nonzero leading coefficient of \(P\) and the integer \(M\) are nonzero scalars over the reals.

It follows that \(v(X,Y)=\pm I\) and both genuine marked \(u\)-words have trace zero and square \(-I\). This gives a representation of the actual \(\langle x,y\mid v,u^2\rangle\) into \(SO(3)\). The [genuine Klein-square theorem](poincare-r03-the-actual-klein-boundary-scar-word-recovers-the-native-meridian-square-and-original-group.md) identifies the original group as the true orientation kernel of that presentation, with neither a free choice of meridian word nor a group-only surgery assumption. In this kernel \(x^2\) has nonidentity projective image because its trace is \(-1\). The original is perfect by actual integral homology, so its nontrivial projective image is nonabelian. The central extension lifts on the genuine original group because \(H^2(\pi_1Q;\mathbb Z/2)\) injects into \(H^2(Q;\mathbb Z/2)=0\), as in the last twenty-seven proof. The resulting compact lift has noncyclic image. No compact lift of the larger nonorientable quotient group is assumed.

This is a conditional witness for the six actual marks only; it does not assert existence or strength of the comparison or any further contact bound without the other geometric cases.

~~~js
const m = {exports: {}};
Function("module", raw)(m);
text(m.exports.run());
~~~
