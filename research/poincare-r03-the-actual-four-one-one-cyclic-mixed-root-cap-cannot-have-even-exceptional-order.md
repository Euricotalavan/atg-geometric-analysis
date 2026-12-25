# The actual four-one-one cyclic mixed-root cap cannot have even exceptional order

Keep the genuine \((4,1,1)\) contact pattern of the [signed wave-cover theorem](poincare-r03-a-four-one-one-cyclic-mixed-root-rim-has-an-exact-signed-two-wave-cover-polynomial.md), including its actual pocket orders \(B,q,r>1\), signed full return exponents \(u,v,w\), and two actual phase words. Then the order \(B\) of the exceptional four-hit pocket is odd. This is a full-cap group obstruction for both true phase words, not just a condition on first homology.

## 1. Signed divisibility and a nonzero pair of rotations

Suppose \(B\) is even. The actual augmentation-unit evaluation at \(-1\) yields
\[
 A=rv-qw=-2qr+\epsilon,\qquad \epsilon\in\{1,-1\}.
\]
Let \(D=rv+qw\). It is odd and has the congruences
\[
          D\equiv\epsilon\pmod{2q},\qquad
          D\equiv-\epsilon\pmod{2r},
\]
using \(D-A=2qw\) and \(D+A=2rv\). In particular \(\gcd(D,qr)=1\), and \(D\ne\pm1\) since \(q,r>1\). Moreover \(D\nmid rv\). To see this, that divisibility would imply \(D\mid A\), by \(D+A=2rv\), so \(K=A/D\) would be an integer with
\[
                         K\equiv1\pmod{2q},\qquad
                         K\equiv-1\pmod{2r}.
\]
For \(N=\max(q,r)\), neither \(D\) nor \(K\) is \(1\) or \(-1\), and their residues modulo \(2N\) are each \(1\) or \(-1\). They would both have magnitude at least \(2N-1\). The orders \(q,r\) are relatively prime and exceed one, so \(qr\le N(N-1)\) and
\[
            |A|=|DK|\ge(2N-1)^2>2N(N-1)+1\ge |A|,
\]
a contradiction.

In one circle of spatial rotations start with a primitive rotation \(h_0\) of the odd order \(|D|\). For an integer \(k\), take \(h=h_0^k\), \(Y=h^r\), \(Z=h^{-q}\). Thus \(Y^q Z^r=1\), and \(Y^v=Z^w=P\) because \(h^D=1\). Put \(H=Y^{-q}\), the actual wave image. As \(k\) varies over the full register modulo \(|D|\), the scalars of quaternion lifts of \(H,P\) may be taken as
\[
          \cos(-\pi qr k/|D|),\qquad \cos(\pi rv k/|D|).
\]
The squared scalars of each average \(1/2\), by a finite geometric sum: its coefficient \(-qr\) or \(rv\) is nonzero modulo \(|D|\). At \(k=0\) the sum of the two squares is \(2\), so some \(k\) has sum strictly less than one. At that choice both projective rotations are nontrivial and have odd order. No claim that this \(h\) generates the whole circle subgroup is needed.

## 2. Both actual phase words give a nonabelian witness

Write the selected quaternion lifts of \(P,H\) as \(p+\mathbf p,h_*+\mathbf h\). The strict scalar inequality is equivalent to
\[
                       |p h_*|<|\mathbf p|\,|\mathbf h|.
\]
Consequently we can rotate the axis of \(P\) so the conjugated quaternion \(P'\) satisfies \(\operatorname{Re}(P'H)=0\); choose its new unit vector to give dot product \(p h_*/(|\mathbf p|\,|\mathbf h|)\) with the old unit vector of \(H\). This dot product is strictly between \(-1\) and \(1\). The rotation transporting the old \(P\)-vector to the new one can be taken to be a half-turn \(X\), about the bisector of their two unit vectors. Its axis is not the old circle axis, since the prescribed new vector is neither parallel nor antiparallel to it.

Now \(u\) is odd since it is a unit modulo the even order \(B\). Hence all actual \(x\)-exponents \(\pm u,\pm(u+B)\) in both phase words are odd. Send the actual old cores \(x,y,z\) to \(X,Y,Z\). The genuine pant relation \(x^B y^q z^r=1\) holds. Both signed wave words become, in \(\mathrm{SO}(3)\),
\[
        (X P X^{-1} H)^2=1:
\]
the two single returns are the equal rotation \(P\), the two literal waves are \(H\), and all signs of the half-turn collapse. Indeed \(P'H\) is a pure unit quaternion, so its projective square is one. But \(H\) is a nontrivial odd-order rotation, and \(X\), about a different axis, does not commute with it. This gives a nonabelian image of the genuine full cap group, which is impossible for a cyclic cap.