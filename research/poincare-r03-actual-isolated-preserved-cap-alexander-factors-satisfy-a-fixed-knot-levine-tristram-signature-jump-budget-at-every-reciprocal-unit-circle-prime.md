# Actual isolated-preserved-cap Alexander factors satisfy a fixed-knot Levine–Tristram signature-jump budget at every reciprocal unit-circle prime

**R654 — the actual local cyclic-module bound expressed by ordinary Seifert data of the original fixed knot.** Retain the genuine fixed lower knot \(K\), actual mutually disjoint isolated-preserved-cap banks and the true simultaneous rational injection \(U=\bigoplus_i U_i\subset A=H_1(\widetilde X_K;\mathbb Q)\) of their actual marked modules with their true local orders \(f_i\). Use the actual isotropy \(\mathcal B(U,U)=0\) of [the frontier-supported Blanchfield theorem](poincare-r03-actual-frontier-supported-preserved-cap-alexander-torsion-is-blanchfield-isotropic-and-its-reciprocal-square-factor-divides-the-original-knot-polynomial.md) @20:53:26.503084Z and the arbitrary-primary odd-layer length bound of [its actual primary signature extension](poincare-r03-the-actual-frontier-supported-preserved-cap-blanchfield-isotropy-has-an-arbitrary-primary-exponent-odd-layer-signature-budget.md) @21:11:56.355242Z. These are hypotheses about the actual lower knot and local caps, not a proposed change of presentation.

Let \(R=\mathbb Q[t,t^{-1}]\), let \(\pi\) be an irreducible reciprocal prime of the genuine knot Alexander polynomial \(\Delta_K\), and let \(\omega=e^{i\theta_0}\in S^1\) be a complex root of \(\pi\). As \(\Delta_K(\pm1)\ne0\), neither \(\omega=1\) nor \(\omega=-1\) occurs, and a symmetric Laurent representative \(\pi=\bar\pi\) exists, as proved in the preceding primary theorem. Define the actual one-sided signature jump
\[
 J_K(\omega)=\lim_{\epsilon\downarrow0}
      \left[\sigma_K(e^{i(\theta_0+\epsilon)})
                     -\sigma_K(e^{i(\theta_0-\epsilon)})\right],
\]
where \(\sigma_K\) is the ordinary Levine–Tristram signature of a supplied actual Seifert matrix of \(K\) (standard definition away from the roots). Then the genuine local factors satisfy
\[
 \boxed{\quad
 \sum_i\nu_\pi(f_i)\le
       \frac{\nu_\pi(\Delta_K)-|J_K(\omega)|/2}{2}
 \quad \text{for every such }\omega .
 \quad}
\tag{1}
\]
Only the actual one-sided values near the root are used, not any convention for the signature at a singular matrix. In particular a prime at which the genuine signature jump has magnitude \(2\nu_\pi(\Delta_K)\) divides none of the actual local factors. No semisimplicity assumption is made. No existence of a same-source normalization prescribing these jumps is inferred.

## 1. Genuine Seifert presentation and exact sesquilinearity

Let \(V\) be an integral Seifert matrix obtained from an actual Seifert surface of the fixed lower knot and its actual ordinary basis. We use the precise primary formula of Stefan Friedl and Mark Powell, *A calculation of Blanchfield pairings of 3-manifolds and knots*, Moscow Mathematical Journal 17 (2017), 59–77, [Theorems 1.3 and 1.4 in the author's PDF, PDF pp2–3](https://www.maths.gla.ac.uk/~mpowell/blanchfield-pairing-for-knots_053116-untwisted-submit.pdf#page=2). This formula identifies the actual Alexander module with the cokernel of \(tV-V^T\) on column vectors, and identifies its Blanchfield pairing, in the convention linear first and conjugate-linear second, with
\[
    \mathcal B(v,w)=v^T(t-1)(V-tV^T)^{-1}\bar w
                              \pmod{\mathbb Q[t,t^{-1}]} .
\tag{2}
\]
Their paper explicitly distinguishes the presentation matrix in this convention from the matrix in the inverse; we use that exact distinction. Rationalizing their integral formula gives (2). In particular it is an isometry for the genuine knot form, not merely an abstract module isomorphism.

Define over \(R\) the Hermitian matrix
\[
 H(t)=(1-t^{-1})V+(1-t)V^T .
\]
Write \(*\) for conjugate transpose. Then \(H^*=H\),
\[
 H^T=-(1-t^{-1})(tV-V^T),\qquad
 H=(1-t^{-1})(V-tV^T).
\tag{3}
\]
Localize at \(O=R_{(\pi)}\), where \(1-t^{-1}\) is a unit since \(\pi\ne t-1\). Thus the actual primary module identifies with \(\operatorname{coker}_O(H^T)\), because localization kills the other primary summands and (3) differs from the genuine presentation by a unit. By the second equality of (3), (2) in this localization is
\[
 \mathcal B(v,w)=\gamma(t)v^TH^{-1}\bar w\pmod O,\qquad
 \gamma(t)=(t-1)(1-t^{-1})=t+t^{-1}-2.
\tag{4}
\]
The symmetric scalar \(\gamma\) is a unit in \(O\) and at any chosen unit-circle root \(\omega\ne1\) is a negative real number. The usual Levine–Tristram matrix \((1-t)V+(1-t^{-1})V^T\) equals \(H^T\); when evaluated at a unit-circle point its signature is the same as that of \(H\), by complex conjugation of Hermitian matrices. Hence the actual signature jump can be computed from \(H\).

## 2. Exact local Hermitian diagonalization and the actual primary signature

We justify the local diagonalization directly; no general integral diagonalization of a Seifert matrix is presumed. Over the involutive DVR \(O\) with symmetric uniformizer \(\pi\) and characteristic-zero residue field, any nonsingular Hermitian matrix \(H\) admits an invertible congruence matrix \(P\in\mathrm{GL}_n(O)\) with
\[
 D=P^* H P=\operatorname{diag}(\pi^{n_j}u_j),\qquad
        n_j\ge0,\quad u_j\in O^\times,\quad u_j=\bar u_j .
\tag{5}
\]
Indeed take the minimum valuation \(n_0\) of the entries of the current Hermitian matrix. Dividing by the symmetric \(\pi^{n_0}\) and reducing modulo \(\pi\) gives a nonzero Hermitian matrix over the field \(O/\pi O\). There is a vector with nonzero self-value: if a diagonal entry is nonzero take its basis vector; otherwise choose a nonzero off-diagonal entry and use the sum of its two basis vectors with a coefficient in the residue field chosen so that the off-diagonal value is \(1\), making its self-value \(2\). Lift the residue vector to \(O\), with at least one unit coordinate, and extend it to an \(O\)-basis (elementary operations over a local ring with one unit coordinate). The first diagonal entry in this basis has exact valuation \(n_0\), while all entries still have valuation at least \(n_0\). Subtract from every other basis vector its pairing multiple of the first vector divided by this first diagonal value, which is allowed integrally in \(O\) by the minimal valuation. This produces the orthogonal splitting of this one cyclic coordinate and a Hermitian smaller nonsingular matrix; induction proves (5). Hermitianness makes each \(u_j\) symmetric because \(\pi\) is symmetric.

The presentation and the pairing transform together under this congruence. Taking transposes in (5) gives \(D^T=P^T H^T\bar P\), so \(v\mapsto P^T v\) is an isomorphism \(\operatorname{coker}_O(H^T)\to\operatorname{coker}_O(D^T)\). Since \(D^{-1}=P^{-1}H^{-1}(P^*)^{-1}\), the transformed value in (4) is exactly
\[
 (P^Tv)^T\,\gamma D^{-1}\overline{P^Tw}
                    =\gamma v^TH^{-1}\bar w\pmod O .
\tag{6}
\]
Consequently the nonzero primary cyclic components in the arbitrary-primary theorem can be taken to be precisely the coordinates with \(n_j>0\) in (5), and their actual primary self-pairing numerators are \(\gamma/u_j\). Coordinates with \(n_j=0\) contribute no module. The sum of all \(n_j\) is the valuation of the determinant of \(H\) in \(O\), equivalently \(\nu_\pi(\Delta_K)\) by (3). For an odd exponent \(n_j\), the real sign of its residue self-pairing numerator at \(\omega\) is \(-\operatorname{sgn}(u_j(\omega))\) because \(\gamma(\omega)<0\). Thus the actual \(p_{\mathrm{odd}}-q_{\mathrm{odd}}\) of the primary theorem in this legitimate decomposition equals
\[
 -\sum_{n_j\ {\rm odd}}\operatorname{sgn}(u_j(\omega)).
\tag{7}
\]

## 3. Exact signature jump

The entries of \(P,u_j\) and their local unit determinants have rational function representatives with denominators not divisible by \(\pi\). These denominators are nonzero at the chosen complex root \(\omega\), by irreducibility. In a sufficiently small real arc of the circle about \(\omega\), they are all analytic, the \(u_j\) stay nonzero, and \(P\) remains invertible. Thus (5) is an actual complex Hermitian congruence when evaluated on that arc; it preserves the signature pointwise. Every \(u_j\) is real on the arc by symmetry and has constant sign there.

A symmetric Laurent representative \(\pi=\bar\pi\) with rational coefficients is likewise real on the unit circle. Its root at \(\omega\) is simple: a polynomial irreducible over \(\mathbb Q\) is separable, and multiplying by a Laurent unit does not change the multiplicity of a nonzero root. Thus \(\frac{d}{d\theta}\pi(e^{i\theta})|_{\theta=\theta_0}=i\omega\pi'(\omega)\) is nonzero and is real. The value of \(\pi\) reverses sign across the chosen root, with the common direction determined by that derivative. For even \(n_j\) the diagonal factor \(\pi^{n_j}u_j\) keeps the same sign on the two sides; this includes \(n_j=0\). For odd \(n_j\) its sign has a jump of \(2\operatorname{sgn}(\frac d{d\theta}\pi(e^{i\theta})|_{\theta_0})\operatorname{sgn}(u_j(\omega))\). Summing the changes of the actual diagonal signature gives
\[
 J_K(\omega)=2\operatorname{sgn}\!\left(
           \frac d{d\theta}\pi(e^{i\theta})\big|_{\theta_0}\right)
           \sum_{n_j\ {\rm odd}}\operatorname{sgn}(u_j(\omega)).
\tag{8}
\]
Other primes cause no separate contribution at the same root: distinct irreducible rational primes have no common complex root. By (7), \(|J_K(\omega)|/2\) is precisely the absolute odd-layer signature for this genuine decomposition. The previously established arbitrary-primary length bound, applied to this decomposition of the original actual knot form, is therefore exactly (1). In particular the bound is expressed in terms of actual fixed knot signature data, independent of the auxiliary diagonalization used in the argument.

The estimate has no implication that a chosen signature profile can be imposed on the lower knot while retaining its genuine source presentation, nor that an arithmetic compatible local cap is realized. It is an obstruction at the supplied actual fixed source presentation only. \(\square\)
