# The finite icosahedral opposite cap has an actual trefoil slope and a second linking congruence

In the actual order-five residue, keep a [finite opposite auxiliary with the genuine binary icosahedral spin product](poincare-r03-a-finite-odd-charge-opposite-cap-in-the-order-five-residue-is-a-binary-icosahedral-product.md). Write \(n=|H_1(X_H;\mathbb Z)|\), so \(\gcd(n,30)=1\) and \(n\equiv2\) or \(3\bmod5\). The true cap \(X_H\) has a genuine Seifert fiber of order five whose exterior is a trefoil exterior, allowing mirror. With an oriented trefoil convention choosing the regular slope \(6\mu_T+\lambda_T\), its actual filling slope is \(n\mu_T+q\lambda_T\) for an integer \(q\) with
\[
                             |n-6q|=5.
\]
The two genuine surgery linkings then require **one of \(6,-6\) to be a square modulo \(n\), with a single sign for the entire modulus**. In particular \(n=13\) and \(n=17\) cannot occur. This is a necessary condition in the supplied finite icosahedral branch, not a converse or a restriction on every finite auxiliary without that hypothesis.

## 1. The true spin quotient furnishes the actual Seifert fiber and slope

Use the actual spherical identification \(X_H=S^3/B\) of the preceding proof. Up to exchanging the two spin coordinates (allowing orientation reversal), the full lift acts by \(v\mapsto \ell v r^{-1}\) with \(\ell\in I^*\) and \(r\in C_{2n}\) on the right. Conjugate the actual right cyclic to a subgroup of the circle \(C\) of unit quaternions commuting with \(i\). The genuine Hopf fibration \(v\mapsto v i v^{-1}\) has right \(C\)-orbits as fibers. The right \(C_{2n}\) acts trivially on the base, and the left \(I^*\) induces on it the true icosahedral rotation group \(A_5\). Thus the actual base of the descended fiber action is the quotient \(S^2/A_5\) with cone orders \(2,3,5\). The effective right fiber circle is \(C/C_{2n}\), since this is the right action kernel over a generic point. Over a cone of order \(p\in\{2,3,5\}\), a lift of its primitive left rotation acts on the true Hopf circle as angle \(\pi/p\) up to inversion. After dividing the circle by \(C_{2n}\) this has angle \(2n\pi/p\), still of exact order \(p\) since \(\gcd(n,30)=1\). This is the actual Seifert description with these multiplicities; no identification of the original daughter is involved.

Remove the genuine fibered solid torus of order five. The complement fibers over a disk with cone orders \(2,3\). In its section model, removing the two remaining singular solid tori leaves a real pair-of-pants times circle. Changing the section on its two inner ports independently absorbs integral multiples of the fiber. The order-two port has its unique unit residue, and the order-three port has either sign of one; simultaneous orientation reversal exchanges the latter signs. Consequently, allowing mirror and changing only the unmarked outer longitude, this actual fibered complement is the standard trefoil exterior, which carries exactly these two multiplicities (as in [Moser, §2 and Proposition 3.1, PDF pp. 4–6](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-s.pdf#page=6)). In the chosen convention its true regular fiber on the boundary is \(6\mu_T+\lambda_T\). The actual removed solid torus is restored by its true meridian. Its coefficient at \(\mu_T\) has absolute value \(n\), by the usual exterior homology quotient on its knot meridian. Choose the sign of this unoriented filling slope to make that coefficient \(+n\). Its intersection with the indicated true fiber slope is the actual multiplicity five, proving \(|n-6q|=5\).

## 2. Compare linking forms on genuine generators

Let \(a_T\) be the class of the actual trefoil meridian in \(H_1(X_H)\). Its self-linking is \(\tau q/n\bmod1\), for the sign \(\tau\in\{1,-1\}\) recording the actual oriented identification with the chosen trefoil model. For a direct chain check, subtract \(q\) copies of the preferred longitude surface from the true meridian disk of the \(n\mu_T+q\lambda_T\) filling, using a boundary chain for the slope equality. The resulting chain bounds \(n\mu_T\), and its intersection with an inward meridian is \(\pm q\), with the stated single orientation sign. This calculation uses the knot-meridian generator, not a generator picked from the spherical group by order alone.

In the old genuine integral \(\sigma\)-surgery of the original IHS, the [marked linking calculation](poincare-r03-the-actual-order-five-lens-bank-forces-a-nonsquare-opposite-abelian-charge.md#1-compute-on-the-actual-surgery-generator-before-splitting-it) gives self-linking \(-\epsilon\,5^{-1}/n\) on the actual projected sector sum \(\mu_H\), where \(\epsilon\) is the sign of the old integral surgery coefficient. Both \(\mu_H\) and \(a_T\) generate the actual cyclic \(H_1(X_H)\), so \(\mu_H=h a_T\) with \(h\) a unit modulo \(n\). Write \(n-6q=\eta\,5\) with \(\eta=\pm1\). Comparing forms gives
\[
              5\tau q h^2\equiv-\epsilon\pmod n,\qquad
              6q\equiv-\eta\,5\pmod n.
\]
Thus
\[
                          (5h)^2\equiv 6\,\epsilon\tau\eta\pmod n .
\]
In particular the sign is one fixed sign, not a separate option at each prime divisor. At \(n=13\) neither \(6\) nor \(7=-6\) is a square; at \(n=17\) neither \(6\) nor \(11=-6\) is a square. The original marked signs can only sharpen the necessary test, not establish existence of a cap.
