# Original native torus sides have unit knot Alexander order or zero winding in the high-norm residual

Work in the true opposite-sign six-hit native figure-eight branch with original two-core exterior \(R=P_{BD}(\mu)\), \(k=\epsilon q\), and actual page coefficient \(m=f-\epsilon q\). Suppose the actual localization in [the annulus and torus theorem](poincare-r03-original-native-core-link-acylindrical-and-knot-exterior-torus-sides.md) applies: any remaining original essential torus has both core cusps on the same side \(V\), with its other actual side \(W\) a nontrivial standard \(S^3\)-knot exterior embedded in a genuine ball after either single page-framing fill. This hypothesis is independently proved there for \(q\ge3, |m|\ne1\); the exact same hypothesis is the condition needed for any use at \(q=2\), not an automatic atoroidality assertion.

Use the actual two-meridian coordinates \(\xi_B,\xi_D\), and the true \((h,z)\) Laurent basis \(z=\xi_D/\xi_B\) of the [two-variable original-link Fox theorem](poincare-r03-native-original-link-multivariable-alexander-fox-specialization.md). If the standard knot meridian of \(W\) has nonzero image \(z^L\) in these deck coordinates, then
\[
                m\mid L,\qquad
                |L|\,\operatorname{width}\Delta_W\le q-1.
\]
In particular, for \(|m|\ge q\), every such remaining torus has either zero winding \(L=0\), or its genuine standard-knot side has unit Alexander polynomial \(\Delta_W\doteq1\). This leaves both possibilities open; a nontrivial standard knot can have trivial Alexander polynomial.

## 1. Actual winding lattice from the one-cusp comparison

The original two oriented meridians form a free \(H_1(R)\) basis because the original ambient \(M\) is an integral homology sphere. The actual incoming surgery slopes \(\eta_B,\eta_D\) have homology classes opposite to each other, each generating \(\langle m(\xi_B-\xi_D)\rangle\). This is the literal [two-core surgery linking matrix](poincare-r03-native-marked-two-core-linking-and-adjacent-cusp-comparison.md), §1. Either one-page-framing fill therefore has abelianization map with this exact kernel. The inclusion of \(W\) maps its entire \(H_1\) to zero after either such filling, because that *same actual* \(W\) is contained in a ball there. Thus it maps into \(\langle m(\xi_B-\xi_D)\rangle\) before filling, not just a rational line. In a genuine standard-knot exterior \(W\), the reference meridian generates its free \(H_1\), so its character is \(z^L\) with \(m\mid L\), up to sign of that generator. If \(m=0\), this part already forces \(L=0\). The reference homological longitude maps to one in multiplicative coordinates since it is zero in \(H_1(W)\).

## 2. Nonzero winding implies an integral factor

Assume \(L\ne0\). Use the true decomposition \(R=V\cup_T W\) and its abelian character to \(\mathbb Q(h,z)\). On \(T\) the reference meridian–longitude directions specialize to \(z^L,1\), respectively. Thus the twisted torus complex is acyclic with unit torsion, and the genuine standard-knot exterior has specialized rank-one torsion \(\Delta_W(z^L)/(z^L-1)\) up to a signed Laurent monomial. The nonzero two-variable \(\Delta_R\) from the Fox theorem is its integral torsion. The short exact sequence of cellular complexes for the actual gluing, with the same fields and compatible lifts, gives multiplicativity. In particular \(V\) is also acyclic with this character and
\[
        (z^L-1)\Delta_R(h,z)
           \doteq \tau_\varphi(V)\,\Delta_W(z^L).
\]
No arbitrary normalization scalar beyond a signed Laurent monomial arises from compatible cell lifts.

Here \(\tau_\varphi(V)\) is Laurent integral: both original cusp meridians are in \(V\), so \(H_1(V)\to H_1(R)\) is onto and \(b_1(V)\ge2\). The actual compact orientable \(V\) has only torus boundary components. [Turaev, Lemmas 7.3.1–7.3.2](https://arxiv.org/pdf/math/0101108#page=25) first place its full abelian torsion in \(\mathbb Z[H_1(V)]\), then identify the nontrivial characteristic-zero coefficient specialization with the specialized torsion. Thus the displayed relation is a relation in \(\mathbb Z[h^{\pm1},z^{\pm1}]\) after multiplying by the shown unit. Since an actual standard-knot Alexander polynomial has \(\Delta_W(1)=\pm1\), a Bezout identity between \(\Delta_W(t)\) and \(t-1\) already holds over \(\mathbb Z[t^{\pm1}]\). Substitution \(t=z^L\) proves that \(\Delta_W(z^L)\) divides \(\Delta_R(h,z)\) in integral Laurent polynomials.

This factor is independent of \(h\). Consequently it divides each \(h\)-coefficient, in particular the highest \(h\)-coefficient \(S_k(z)=(z^k-1)/(z-1)\) of the exact Fox polynomial, up to a unit. Width of a nonzero product of one-variable Laurent polynomials over the integers is the sum of the widths. The width of \(S_k\) is \(q-1\), while that of \(\Delta_W(z^L)\) is \(|L|\operatorname{width}\Delta_W\), giving the asserted inequality.

For the independently narrowed outstanding figure-eight branch \(|f|\ge1001\) and \(q\le14\), one has \(|m|\ge987\), so the stated unit/zero dichotomy follows wherever the localization theorem applies. This does not assert that a remaining same-side torus cannot exist in the \(q=2\) original unfilled link exterior, nor does it recognize the original closed \(M\).
