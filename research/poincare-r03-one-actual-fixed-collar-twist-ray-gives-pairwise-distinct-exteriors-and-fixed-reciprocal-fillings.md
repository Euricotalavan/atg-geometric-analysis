# One actual fixed collar twist ray gives pairwise distinct exteriors and fixed-reciprocal fillings

Use the actual ordered three-cusp collar parent \(N\) of the [marked parent theorem](poincare-r03-one-actual-three-cusp-collar-link-and-all-its-nonmeridional-middle-unit-partial-fills-are-hyperbolic.md), and keep the genuine original level, \(a,\delta\), and \(c_k=T_\delta^k(a)\) fixed. Fix one of the two sign choices \(\epsilon\in\{1,-1\}\) and put \(k=\epsilon n\), \(n>0\). The true exteriors \(E(c_{\epsilon n})\) for all sufficiently large \(n\) are pairwise nonhomeomorphic, and their hyperbolic volumes increase strictly to \(\operatorname{Vol}(N)\). Separately, for each **fixed** signed \(q\ne0\), the true closed unit fillings \(E(c_{\epsilon n})(\mu_{\epsilon n}+q\lambda_{\epsilon n})\) are pairwise nonhomeomorphic for all sufficiently large \(n\), and their volumes increase strictly to \(\operatorname{Vol}(N_q)\), where \(N_q\) is the actual middle-only two-cusp hyperbolic parent. The tail for closed fillings can depend on \(q\). There is no comparison between different \(q\)'s, between the two sign rays, or with the meridional restoration.

## 1. The same true two filling directions in the appropriate parent

Fill the genuine outer tori at \(\mu_-+k\lambda_-\) and \(\mu_+-k\lambda_+\). By the real half-meridian disk sign of the parent theorem, these are the lower-to-upper gluings \(T_\delta^{-k}\) entering the middle slab and \(T_\delta^k\) leaving it. Keep the two extreme coordinates fixed and give the middle slab the new surface coordinate \(T_\delta^k(x)\) when its old coordinate was \(x\). Both outer gluing maps become the identity. Thus the actual ambient is the old \(M\), and if the true middle cusp stays unfilled it has become \(E(c_k)\) with its exact level longitude and normal-disk meridian. In \(N_q\), use exactly the same outer slopes, since middle surgery leaves the disjoint two outer tori with their original actual markings. The closed result is then exactly the asserted old-level \(q\)-surgery. For either fixed parent these partial or complete fills are hyperbolic eventually by the classical simultaneous filling theorem. Fix that parent throughout this calculation, so its two cusp quadratic forms do not vary with \(n\).

## 2. Strict finite differences from the simultaneous two-cusp expansion

On each genuine outer cusp choose an embedded horotorus. In its true basis put \(Q_\pm(p,q)\) equal to the squared Euclidean length of the lattice vector \(p\mu_\pm+q\lambda_\pm\) divided by that horotorus area. Write
\[
    Q_\pm(1,k)=A_\pm k^2+B_\pm k+C_\pm,\qquad A_\pm=Q_\pm(0,1)>0 .
\]
These are the scale-independent determinant-one positive forms in [Neumann–Zagier, Theorem 1A, physical p. 1](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1). The theorem applies to the two changing cusp parameters of either fixed parent; in \(N\) the third parameter stays at \(\infty\), contributes zero, and its cusp stays complete. The error is \(O(k^{-4})\), since both changing pairs are \((1,k)\) or \((1,-k)\). With \(V(k)\) the appropriate filled volume, their simultaneous expansion yields
\[
 \begin{split}
 \operatorname{Vol}(\text{parent})-V(k)
 &=\pi^2\!\left(Q_-(1,k)^{-1}+Q_+(1,-k)^{-1}\right)+O(k^{-4})\\
 &= C k^{-2}+D k^{-3}+O(k^{-4}),\\
 C&=\pi^2(A_-^{-1}+A_+^{-1})>0,\qquad
 D=\pi^2(-B_-A_-^{-2}+B_+A_+^{-2}).
 \end{split}
\]
At \(k=\epsilon n\) the cubic coefficient is \(\epsilon D\). Therefore
\[
 V(\epsilon(n+1))-V(\epsilon n)=2C n^{-3}+O(n^{-4})>0
\]
for all sufficiently large \(n\). Here the consecutive differences of the cubic terms are \(O(n^{-4})\), and the difference of the two uncontrolled errors is still \(O(n^{-4})\); no differentiability of the error term was assumed. Volume is a homeomorphism invariant for these complete finite-volume hyperbolic interiors by rigidity, proving pairwise distinctness on the stated tails. This is a fixed-parent signed-ray comparison, not an estimate uniform over all middle denominators.
