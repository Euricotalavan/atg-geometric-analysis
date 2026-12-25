# An actual close two-lens rank-one surgery with a nonflat port has Poincaré-signed nonzero Casson

Supply a genuine preferred surgery \(Y_{\epsilon pq}(K)=L_p\#L_q\) of an actual knot in an oriented integral homology sphere \(Y\) of framed instanton rank one, where \(\epsilon=\pm1\), \((p,q)=1\), \(1<q<p<2q\), and both actual summands are lenses of the indicated orders in the actual filling orientation. Suppose the larger actual lens port is nonflat in the centered Alexander quotient. With the [genuine close-order exponent \(\eta\)](poincare-r03-an-actual-nonflat-rank-one-port-is-larger-and-nearby-orders-fix-its-centered-alexander-quotient.md), put \(\eta=0\) also in the even-order case. Then
\[
                               \lambda(Y)=-\epsilon(1+\eta),
                           \qquad  \eta\in\{0,1\}.
\]
In particular no such actual surgery lies over a Casson-zero framed-rank-one original, including an \(SU(2)\)-cyclic integral homology sphere. If one order is even the forced value is exactly \(-\epsilon\). This is an exact invariant conclusion on supplied two-lens surgery, not a claim that \(Y\) is homeomorphic to the Poincaré sphere or that the other polynomial is realized.

## 1. The actual oriented recipient matches the genuine cable control

By the [genuine larger-lens signed roster](poincare-r03-a-genuine-close-order-nonflat-lens-port-has-an-exact-signed-marked-trefoil-roster.md), \(p=6n+\delta,\ q=5n+\delta\) for \(n\ge1,\delta=\pm1\). In any true oriented reference description \(L_p=S^3_{p/r_p}(U)\), the denominator is one of the two mutually inverse classes
\[
                         r_p=\epsilon\delta\,3/2
                   \quad\text{or}\quad r_p=\epsilon\delta\,2/3 \pmod p.
\]
They are tied to the two choices of actual named core mark as in that theorem; we do not choose either independently of the actual mark.

For the smaller actual lens, use the actual oriented model \(L_q=S^3_{q/r_q}(U)\) and mark the projected true dual \(\pm k_q\) in its own named meridian. The same [actual pure torsion formula and signed linking calculation](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md), with the two summands exchanged, applies on this real \(q\)-port. The actual close-order theorem gives \(B(\xi)=1\) at every \(\xi^q=1\); hence all nontrivial roots satisfy
\[
       |1-\xi|\,|1-\xi^p|
           =|1-\xi^{k_q^{-1}}|\,
                              |1-\xi^{(k_qr_q)^{-1}}|.
\]
Square, pair signed exponents, and apply the same all-roots Franz lemma as in the larger-lens proof. All four exponents are units, the coefficient difference is symmetric of sum zero, and the equality includes proper-order roots. Therefore the actual signed exponent classes on the smaller lens are \(\{[1],[p]\}\). Equivalently \(k_q\equiv\pm1\) or \(k_qr_q\equiv\pm1\). The actual signed linking identity \(p k_q^2r_q=\epsilon\bmod q\) gives \(r_q\equiv\epsilon p^{-1}\) in the first row and \(r_q\equiv\epsilon p\) in the second row. These are mutually inverse signed classes, including when the unordered alternatives coincide.

In oriented unknot lens coordinates, replacing a denominator by its inverse modulo the positive order preserves the orientation. To verify the exact sign, write the actual gluing of two oriented solid tori in disk meridian and longitude bases, with meridian column \((r,d)^t\) for an unknot \(d/r\) attachment and second column \((x,y)^t\). This matrix has determinant \(-1\) because it is a gluing between outward-oriented boundaries; in these exterior coordinates the actual unknot longitude is the disk meridian and the actual unknot meridian is the solid-torus longitude. Swapping the two actual roles replaces the matrix by its inverse, with first column \((-y,d)^t\). The determinant equation gives \((-y)r=1\bmod d\). Changing the reference longitude by an integral disk-meridian twist changes the denominator by a multiple of \(d\) and extends over that solid torus. This proves the oriented assertion without guessing which actual original generator matches which reference one.

The [genuine winding-\(q\) cable control](poincare-r03-actual-cables-in-poincare-realize-infinitely-many-nonflat-close-order-lens-sums-with-the-centered-small-quotient.md) supplies a genuine \(-pq\) filling over \(S^3_{+1}(T)\), \(T\) the right-handed trefoil, and the mirror supplies \(+pq\) over the opposite oriented sphere. Denote by \(Y_*\) the actual control ambient taking the same sign \(\epsilon\) as the supplied comparison. Its actual two lens factors are rank-minimal, with the same \(p,q\), and its actual normalized quotient is \(B_*=t^q+t^{-q}-1\), genuinely nonflat at the larger port. Thus the same larger-lens necessary signed denominator roster applies to the control itself without an identification of its projected mark. Its smaller actual lens from the explicit construction is \(S^3_{q/(\epsilon p)}(U)\). Since each factor's two possible denominators are inverse, the supplied oriented recipient and this genuine control recipient are orientation-preservingly homeomorphic. This comparison forgets the marks only after using their true signed identities; it does not posit a marked homeomorphism between the surgery knots.

## 2. Compare the same oriented filling in the two actual surgery formulas

Let \(D,D_*\) be the genuine normalized Alexander polynomials. If one order is even the actual quotient is \(B=B_*\) and \(D=D_*\). Otherwise put \(h=(p+q)/2\) and let \(T_{\rm sym}\) be the genuine mixed-root divisor centered with \(T_{\rm sym}(1)=1\). By the close-order theorem
\[
        D-D_*=\eta T_{\rm sym}t^{-h}(t^p-1)(t^q-1).
\]
The last two factors vanish at one and their product has second derivative \(2pq\) there; hence \((D''(1)-D_*''(1))/2=\eta pq\), including the even case with \(\eta=0\).

Apply the [signed Casson–Walker surgery formula, Ni–Wu Proposition 3.1, equation (7), printed p. 9](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=9) to the two genuine \(\epsilon pq\) surgeries. Their actual oriented recipients are homeomorphic, so the left sides agree. Their reference unknot lens terms also agree, since the actual signed integer coefficient is the same. Subtraction gives
\[
                    0=\lambda(Y)-\lambda(Y_*)
                         +\frac{\eta pq}{\epsilon pq}.
\]
In this same normalization the actual \(+1\) right-trefoil cap has Casson invariant \(+1\), as stated immediately before that proposition, and its mirror has value \(-1\). Thus \(\lambda(Y_*)=-\epsilon\), proving the claimed sign and magnitude. The last obstruction uses only that an \(SU(2)\)-cyclic integral homology sphere has no irreducible compact characters and hence has Casson zero; it makes no converse or topology claim.