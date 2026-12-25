# Both actual marked lens ports determine the entire Alexander polynomial over framed rank one

Supply a genuine knot \(K\) in an oriented integral homology three-sphere \(Y\) and its genuine preferred integer filling
\[
                         Y_{\pm pq}(K)=L_p\# L_q,
                 \qquad p\ge2\ \text{even},\quad q\ge1,\quad (p,q)=1.
\]
Here \(L_p,L_q\) are actual lens spaces of the indicated orders, using the known \(S^3\) for \(q=1\). For each actual lens factor of order \(d>1\), supply its comparison with known-sphere \(d/r_d\) unknot surgery, \(r_d\) a signed unit modulo \(d\), and its actual projected surgery dual \(k_d\) times the reference unknot meridian, up to orientation sign. Take the true original pair to have \(\dim I^\#(Y)=1\).

Then these genuine marks determine the entire normalized symmetric integral Alexander polynomial \(D\). They give a finite exact construction of its sole candidate, described below. If the construction fails the necessary integral or alternation tests, the supplied marks obstruct rank one. Passing them does not give occurrence, identify a knot exterior, or bound the Heegaard genus of an arbitrary ambient. We use the even-order hypothesis in the exact reciprocal lift from the two cyclic registers.

## 1. The actual two-character data determine both centered residues

By the [actual marked lens-sum argument, §1 and §2](poincare-r03-an-actual-marked-lens-sum-filling-over-rank-one-has-an-explicit-peripheral-torsion-norm-bound.md), the actual \(D\) is alternating in its nonzero coefficients (which are \(1,-1\)), and its span is at most \(pq\), since \(p\) is even. Its symmetric quotient \(B=D/T_c\) is integral, with \(B(1)=1\), where \(T_c\) is the centered polynomial for
\[
            T(t)=\frac{(1-t^{pq})(1-t)}{(1-t^p)(1-t^q)} .
\]
For \(q=1\) set \(T_c=1\). In all cases \(B\) has support in \([-h,h]\), where
\[
                           h=\frac{p+q-1}{2},
\]
because the span of \(T\) is \((p-1)(q-1)\). At the port of order \(d\) denote the other order by \(s=pq/d\). Formula (3) of that actual lens-sum argument gives the marked character values
\[
         |B(\zeta)|=\left|\frac{(1-\zeta)(1-\zeta^s)}
                         {(1-\zeta^\gamma)(1-\zeta^\delta)}\right|,
     \qquad \gamma=k_d^{-1},\quad
            \delta=k_d^{-1}r_d^{-1},\quad
            \zeta^d=1,\quad\zeta\ne1 .
\]
Only the actual characters of the given surgery are compared.

The actual linking pairing gives \(s r_d k_d^2\equiv\pm1\bmod d\). Indeed the old meridian represents the actual dual up to sign and has self-linking \(\pm1/(ds)\) in the integral surgery; this follows from the true filling disk and the preferred Seifert longitude. To project to the actual order-\(d\) factor, multiply this class by \(s u\) with \(s u=1\bmod d\). The other component vanishes, and its actual self-linking is \(\pm s^{-1}/d\). On the marked \(d/r_d\) unknot lens the reference meridian has self-linking \(\pm r_d/d\): subtract \(r_d\) reference longitude bounding disks from the actual filling disk and use the reference meridian intersection once. The summand is orthogonal to the other genuine side of the actual sphere, so its true projected mark has self-linking \(\pm r_d k_d^2/d\). This gives the stated congruence, allowing the indicated actual orientation choices. Consequently \(s\equiv\pm\gamma\delta\bmod d\). All these signs disappear in the displayed magnitudes; no relative orientation of two abstract group generators is inferred.

The [integral cyclic-unit theorem](poincare-r03-an-exact-cyclic-group-ring-unit-makes-marked-torsion-magnitudes-rigid-up-to-rotation.md) with \((\alpha,\beta,\gamma,\delta)=(1,\gamma\delta,\gamma,\delta)\) gives the precise cyclic residue of \(B\) up to rotation from its explicit comparison \(Q_d\) of augmentation one. To fix the rotation, let \(u,v\) be its two geometric-sum lengths and take
\[
                          a=\gamma(u-1)+\delta(v-1).
\]
In the cyclic ring \(Q_d(t^{-1})=t^{-a}Q_d(t)\), by reversing the sums and fixing the all-ones term. Since \(Q_d\) is a unit, \(t^\ell Q_d\) is symmetric exactly when \(2\ell=-a\bmod d\). At odd \(d\) this is unique. At even \(d\) the integer \(a\) is even (the units and the two lengths are odd), so there are precisely two solutions, separated by \(d/2\). They cannot give the same cyclic polynomial, since multiplying by the inverse \(Q_d^{-1}\) would give the false \(t^{d/2}=1\) in the integral cyclic ring. In a symmetric cyclic polynomial of augmentation one the coefficients in residues \(0,d/2\) have opposite parity, as all other residue contributions come in pairs. The two symmetric shifts exchange those two positions. Exactly one gives an even coefficient in residue \(d/2\), which is necessary for an actual symmetric Laurent representative because its genuine exponents in that residue occur in distinct opposite pairs. This uniquely determines the centered cyclic register. Reversing any allowed reference orientation leaves the absolute character values and hence this unique register unchanged.

Denote the resulting residues by \(B_p,B_q\). When \(q=1\) the second register is just \(B(1)=1\).

## 2. The unique reciprocal lift and an exact finite recovery

Suppose two symmetric Laurent polynomials supported in \([-h,h]\) give these same cyclic residues. Multiply their difference by \(t^h\). The resulting ordinary polynomial is divisible by both \(t^p-1\) and \(t^q-1\), hence by their monic least common multiple
\[
                         L(t)=\frac{(t^p-1)(t^q-1)}{t-1}
                             =(t^p-1)\sum_{i=0}^{q-1}t^i .
\]
This remains true at \(q=1\). The polynomials \(t^p-1,t^q-1\) have exactly one common simple root, since \(p,q\) are coprime. The degree of \(L\) is \(2h\), so the multiplied difference, of degree at most \(2h\), is a constant multiple of \(L\). But \(L\) is skew-reciprocal with respect to degree \(2h\), whereas that polynomial difference is reciprocal with respect to the same degree. Thus the difference is zero. In particular a possible smaller actual support does not introduce another candidate.

For a literal integer construction of \(X=t^h B\) let \(R_p,R_q\) be the usual degree \(<p,<q\) representatives of \(t^h B_p,t^h B_q\). Write
\[
                    X=R_p+(t^p-1)S,\qquad \deg S\le q-1 .
\]
Modulo \(t^q-1\), let \(C_j\) be the coefficients of \(R_q-R_p\). The unknown cyclic coefficients of \(S\) satisfy
\[
                         S_{j-p}-S_j=C_j\quad(j\bmod q).
\]
Indices \(j\mapsto j-p\) form a single cycle and \(\sum_jC_j=0\) by augmentation, so solving successively from \(S_0=0\) gives an integer solution. All solutions change \(S\) by an integer multiple of \(\sum_{i=0}^{q-1}t^i\). Thus all representatives \(X\) in this window differ by an integer multiple of \(L\). When \(q=1\) the same construction is the single zero equation with \(S_0\) free. Since \(L\) is monic and has constant \(-1\), there is at most one integer adjustment equalizing the two end coefficients \(X_0,X_{2h}\); if the required adjustment is not integral there is no candidate. Once the end coefficients agree, the entire polynomial is reciprocal: its reciprocal \(t^{2h}X(t^{-1})\) has the same prescribed residues by the symmetry of both \(B_d\); their difference is a multiple of \(L\) and its top coefficient is zero.

Return \(D=T_c\,t^{-h}X\) as the sole candidate, and apply the actual alternating coefficient condition. For example, shifting this normalized polynomial into the nonnegative degree window, its quotient by \(1-t\) has every coefficient zero or one if the nonzero coefficients alternate beginning with \(+1\). Failure of this elementary test obstructs the actual framed rank-one premise. This construction takes all actual marks as input and uses no inferred occurrence from the cyclic residue calculations.