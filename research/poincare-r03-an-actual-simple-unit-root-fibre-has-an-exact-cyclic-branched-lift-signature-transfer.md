# An actual simple unit-root fibre has an exact cyclic branched-lift signature transfer

## 1. The genuine oriented Seifert and monodromy computation (R563)

Let \(K\) be an actual fibred knot in an oriented integral homology sphere \(Y\), with its real once-bordered fibre and integral first-return matrix \(H\). Suppose that all the eigenvalues of \(H\) are distinct, lie on the complex unit circle, and are different from \(1\). For a positive integer \(d\), supply the genuine \(d\)-fold cyclic meridional branched cover \(W_d\) of \(Y\) along \(K\), assume that it is itself an integral homology sphere, and assume the \(d\)-th powers of the actual eigenvalues are still distinct and different from \(1\). Let \(K_d\subset W_d\) be the actual lifted core knot. The true signature function of that knot, away from its actual roots, satisfies
\[
 \boxed{\quad
  \sigma_{K_d}(e^{2\pi i t})
     =\sum_{j=0}^{d-1}\sigma_K(e^{2\pi i(t+j)/d})
                   -\sum_{j=0}^{d-1}\sigma_K(e^{2\pi i j/d}).
        \quad}                                               \tag{1}
\]
In particular this is the genuine sum of the actual signatures, not a deduction of signatures from their abstract characteristic polynomial.

The given cyclic exterior cover is the genuine mapping torus of the \(d\)-th power of the actual return with the same oriented page; the old page lifts homeomorphically. Its true meridian \(d\mu\) and actual unchanged page longitude provide the actual branched cap and the genuine once-bordered fibre of \(K_d\). Thus both actual knot pages have the identical oriented integral intersection pairing (under this real page identification), and the return on the second is \(H^d\).

Use the ordinary Seifert bilinear form \(S(x,y)=\operatorname{lk}(x^+,y)\) defined by positive push-off in this actual oriented homology sphere and real oriented page. Its skew part \(\Omega=S-S^{\mathsf T}\) is the actual unimodular oriented page intersection pairing (with the same fixed sign convention for both pages). The true first-return transport gives \(S(x,y)=S(y,h_*x)\): in the actual cut-open bundle the positive push-off of \(x\) can be carried through the product of the page complement to the negative push-off of its true first return \(h(x)\), without meeting \(y\) on the page. Linking in the genuine integral homology sphere is unchanged by this transport. The negative-push linking \(\operatorname{lk}(h(x)^-,y)\) equals \(\operatorname{lk}(y^+,h(x))\) by linking symmetry and a common local collar displacement. Hence in column coordinates \(S^{\mathsf T}=SH\). With the opposite convention for naming return the inverse is used on both pages, and the following identical-power calculation is unchanged. This is also the familiar actual monodromy–Seifert relation; here we derived it using only the genuine fibre and the actual integral homology ambient. Consequently
\[
                 S(I-H)=\Omega,\qquad S=\Omega(I-H)^{-1},
       \qquad S_d=\Omega(I-H^d)^{-1},                         \tag{2}
\]
where \(S_d\) is the actual Seifert form of \(K_d\). No algebraic arbitrary-IHS realization of a prescribed Seifert matrix is needed.

The actual \(H\) preserves \(\Omega\). Let \(z=e^{2\pi i\theta}\), \(0<\theta<1\), be an eigenvalue, with nonzero complex eigenvector \(v\). In a complex eigenbasis, the sesquilinear skew form \(v^*\Omega u\) is zero between distinct eigenvalues: if \(H u=w u\) then \((\bar z w-1)v^*\Omega u=0\), and distinct unit eigenvalues give \(\bar z w\ne1\). On each one-dimensional eigenline it is \(v^*\Omega v=i c\), with \(c\in\mathbb R\setminus\{0\}\) by nonsingularity of \(\Omega\). The complex-conjugate eigenline has the opposite coefficient \(c\) in the conjugate basis. These coefficients are those of the true actual oriented page pairing and stay the same on the genuine lifted page.

For \(\zeta=e^{2\pi i t}\), \(0<t<1\), the ordinary Levine–Tristram matrix
\[
                    A_t=(1-\zeta)S+(1-\overline\zeta)S^{\mathsf T}
\]
is Hermitian; its congruence in this complex eigenbasis is diagonal, because of (2) and the above orthogonality. On the actual \(z\)-eigenvector its scalar is
\[
 \begin{aligned}
       v^*A_t v
         &=i c\frac{(1-\zeta)+(1-\overline\zeta)z}{1-z}\\
         &=2c\,\frac{\sin(\pi t)\sin(\pi(\theta-t))}
                             {\sin(\pi\theta)}.              \tag{3}
 \end{aligned}
\]
The denominator and first sine factor are strictly positive. Thus the actual jump of this eigenline's signature contribution on increasing \(t\) through \(\theta\) is \(-2\operatorname{sgn}(c)\). This is an exact sign statement in the fixed Seifert/signature convention. Transposing the convention for \(S\) conjugates the Hermitian form and preserves its signature.

On the genuine lifted page the matrix is \(H^d\) with the very same eigenvectors and coefficients \(c\); its actual eigenangle is the fractional part \(\theta'=\{d\theta\}\in(0,1)\). By hypothesis these angles are still distinct. Formula (3), with \(\theta'\) instead of \(\theta\) and the actual \(S_d\) from (2), therefore gives the *same* signed jump at the relocated root. The actual \(\sigma_K\) and \(\sigma_{K_d}\) are both zero sufficiently near angle zero: their conjugate eigenline signs there cancel, by (3) and the opposite \(c\)'s. The right-hand side of (1) is also zero near zero, since none of the true sampled \(d\)-th roots is an Alexander root (every \(\theta'\) is nonzero). As \(t\) increases through any genuine relocated angle, exactly its original summand in that expression crosses its actual original eigenangle in the positive direction, giving the jump in (3). Thus the two genuine piecewise constant signature functions have the same initial value and the same every jump, and agree away from the finite true roots. At \(t=0\) the Hermitian zero matrix has signature zero and both sides of (1) are again zero. This proves the asserted exact signature transfer. ∎

For a positive integer \(n\) such that none of the actual \(nd\)-th roots is a root of the original polynomial, all genuine \(n\)-samples of \(K_d\) satisfy (1). Summing it at \(t=r/n\), \(r=0,\ldots,n-1\), simply runs over every actual original \(nd\)-sample once as \(j\) runs \(0,\ldots,d-1\). In particular the exact total-signature identity is
\[
                      \sigma_n(K_d)=\sigma_{nd}(K)-n\sigma_d(K).
                                                                 \tag{4}
\]
This retains the oriented signature signs and is not just an equality of root counts.

## 2. Genuine intermediate-branched-cover Casson equality in the six actual I rows

Apply the true transfer in §1 to any of the six actual positive half-integer icosahedral rows of the [genuine eight-residual theorem over SU(2)-cyclic](poincare-r03-a-genuine-half-integer-tetrahedral-or-icosahedral-filling-over-su-two-cyclic-has-only-eight-hyperbolic-slope-rows-without-finite-old-group.md). The actual old polynomial root set in those rows is simple, unit-circle, as checked exactly in the [actual six-row signature arithmetic](poincare-r03-the-six-actual-half-integer-icosahedral-rows-have-an-exact-signed-signature-register-from-their-p-fold-branched-covers.md). All its orders divide \(L\) prime to the genuine \(p\), so for every actual divisor \(d\mid p\) all the §1 power-eigenvalue hypotheses hold. The genuine \(W_d\) is an IHS by the [actual intermediate-cover theorem](poincare-r03-every-actual-deck-subgroup-of-the-six-icosahedral-p-fold-branched-covers-has-the-same-equivariant-casson-value.md), which also gives the exact actual free-cover and branched-cover formulas (2)–(3) there.

For \(d<p\), write \(n=p/d\), and substitute (4) into that genuine subgroup's branched Eq. (3). Its left side equals \(\lambda_{\rm C}(W_p)\) by that theorem, and the [actual full-deck Casson equality](poincare-r03-the-genuine-fibrewise-deck-action-of-the-six-icosahedral-reciprocal-caps-upgrades-signature-congruence-to-exact-casson-equality.md) makes the latter exactly \(\sigma_p(K)/8\). Thus cancellation gives
\[
                         \lambda_{\rm C}(W_d)=\frac{\sigma_d(K)}8.           \tag{5}
\]
For \(d=p\) it is exactly the already proved full-deck equality; for \(d=1\) both sides vanish since the actual source is SU(2)-cyclic. No further representation-theoretic regularity or arbitrary closed manifold recognition is used. The exact intermediate equality is forced by the genuine free fibrewise covering on the finite geometric recipient, not a general equality of ordinary and equivariant Casson invariants for arbitrary cyclic branched covers.
