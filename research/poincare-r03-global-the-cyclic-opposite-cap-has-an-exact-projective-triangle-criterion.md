# The actual cyclic opposite cap has an exact projective triangle criterion

Keep the genuine residual coherent-triangle reciprocal chart, temporarily testing the group presented by the two actual auxiliary cap factors and the actual old four-span relation. Suppose the selected triangle cap is \(C_p\), \(p\ge5\) odd, and its opposite actual cap is \(C_q\) (possibly \(q=1\)). In the generator given by the actual meridian projection, let its ordered span charges be \(r,s\), so \(r+s=1\) modulo \(q\). The actual presentation is
\[
   G=\langle a,b\mid a^p=b^q=1,\ a b^r a^\delta b^s=1\rangle,
   \qquad \delta\in\{2,-2\}.
\]
It admits an irreducible \(\mathrm{PSL}_2(\mathbb C)\) representation exactly when
\[
              \delta=-2,\qquad 3\mid p,\qquad
                    \gcd(q,2r-1)>1 .
\]
Here irreducible means the projective image has no common fixed point in the complex projective line. The possible exact projective orders of the two marked generators in such representations are \((3,d)\), where \(d>1\) ranges over the divisors of \(\gcd(q,2r-1)\). Thus the displayed branch is impossible when the true simultaneous normal quotient is trivial. Failure of the criterion does not imply triviality of \(G\), geometric realizability of the data, or recognition of the original filling.

## 1. The irreducible matrix equation forces a triangle

The actual [marked coherent triangle relation](poincare-r03-global-the-actual-primitive-pair-bank-forces-odd-lens-charges-and-a-coherent-triangle.md), §2, and the [cyclic opposite charge calculation](poincare-r03-global-a-cyclic-opposite-cap-forces-marked-residue-classes-in-large-quotients.md), §1, give exactly the displayed ordered word: the first selected span is \(a\), its true partner is \(a^\delta\), and the two interposed opposite spans are \(b^r,b^s\). The presentation uses the two actual cap groups and the normal closure of the actual \(\mu\)-word, as in the simultaneous \((c,\mu)\) quotient, not a separate \(\mu\) filling of the original torus after \(c\). The algebra below allows arbitrary orders with these given relations, without assuming in advance that the resulting group is trivial.

Take an irreducible projective representation and choose any determinant-one lifts \(A,B\) for the individual marked generators. Neither image can be projectively trivial, since otherwise the whole image would be cyclic and fix a point. In particular \(q>1\). Finite nontrivial projective order implies diagonalizability of each lift with distinct eigenvalues: a finite projective order makes a positive power scalar, and a nontrivial Jordan block cannot have a scalar nonzero power over \(\mathbb C\). Diagonalize \(A=\operatorname{diag}(\lambda,\lambda^{-1})\). In that basis both off-diagonal entries of \(B\) are nonzero, since otherwise one of the two \(A\)-eigenlines is \(B\)-invariant.

For any integer \(j\), write \(B^j=u_j B+v_j I\), possible also for negative \(j\) because \(B\) is invertible with determinant one. If \(z,z^{-1}\) are its two distinct eigenvalues, then
\[
                  u_j=\frac{z^j-z^{-j}}{z-z^{-1}}.
\]
In particular \(u_j=0\) precisely when \(B^j\) is scalar. The true relation becomes \(A B^r A^\delta=\epsilon B^{-s}\) in these individual lifts, for one sign \(\epsilon\in\{1,-1\}\). The two off-diagonal comparisons, cancelling the corresponding nonzero entries of \(B\), give
\[
       u_r\lambda^{1-\delta}=\epsilon u_{-s}
          =u_r\lambda^{\delta-1}.
\]
If \(u_r=0\) then \(u_{-s}=0\); hence both \(B^r\) and \(B^s\) are projectively trivial. Since \(r+s=1\bmod q\) and the projective order of \(B\) divides \(q\), this would make \(B\) projectively trivial. Thus both compared coefficients are nonzero. We obtain \(\lambda^{2(1-\delta)}=1\), so the projective order of \(A\) divides \(|1-\delta|\). The plus sign is impossible, while for the minus sign the order is exactly three and \(3\mid p\). Also \(\lambda^{1-\delta}=\lambda^{3}\in\{1,-1\}\), so \(u_r^2=u_{-s}^2=u_s^2\).

If \(d\) is the projective order of \(B\), then \(z^2\) has order \(d\). Squaring the eigenvalue numerator equality yields \(z^{2r}+z^{-2r}=z^{2s}+z^{-2s}\). Equating the two corresponding quadratic root sets shows \(r\equiv s\) or \(r\equiv-s\pmod d\). The second is impossible because \(r+s\equiv1\pmod d\) and \(d>1\). Consequently \(2r\equiv1\pmod d\), so \(d\) is odd and divides \(\gcd(q,2r-1)\). The true relator now reads \((A B^r)^2=1\) projectively: \(A^{-2}=A\) in order three and \(B^r=B^s\) projectively. This also confirms that every such representation factors through the marked ordinary triangle quotient with \(A\) and \(B^r\) as its order-three and order-\(d\) generators.

## 2. Every indicated order occurs in a noncyclic geometric triangle image

Conversely, let \(\delta=-2\), \(3\mid p\), and let \(d>1\) divide \(\gcd(q,2r-1)\). Its oddness gives \(d\ge3\). Take the ordinary triangle group with generators \(x,y\) of exact orders \(3,d\) and \((xy)^2=1\). Its usual orientation-preserving realization comes from the triangle of angles \(\pi/3,\pi/d,\pi/2\), on the sphere for \(d=3,5\) and in the hyperbolic plane for all odd \(d\ge7\). The two rotations are about distinct triangle vertices. In the spherical model a projective fixed point common to the two rotations would make both preserve the same oriented axis, impossible for these two distinct rotational axes. In the hyperbolic model the two elliptics have distinct centres in the upper half-plane and hence have distinct conjugate pairs of fixed points on the complex sphere. Thus these realizations are irreducible in \(\mathrm{PSL}_2(\mathbb C)\). Send
\[
                         a\longmapsto x,\qquad b\longmapsto y^2.
\]
Because \(d\mid q\), \(3\mid p\), and \(2r\equiv 2s\equiv1\pmod d\), the individual order relations hold, and both true opposite spans go to \(y\). The displayed actual relation goes to \(xyxy=1\). As \(d\) is odd, \(y^2\) generates the same cyclic subgroup as \(y\); the image is the whole indicated triangle group and the exact marked orders are \((3,d)\). This proves sufficiency and hence the criterion.

In the actual chart \(\gcd(p,q)=1\) by the cyclic first homology of the true alternate \(c\)-filling, so any surviving \(d\) in this obstruction is coprime to three. For instance the test obstructs the minus-sign trivial group whenever \(3\mid p\) and some nontrivial divisor of \(q\) makes the two actual ordered opposite charges equal. In the plus-sign case no irreducible complex projective witness of this particular presentation exists; the abelianization and other quotients remain separate tests. No assertion here recovers an actual manifold from a group presentation alone.
