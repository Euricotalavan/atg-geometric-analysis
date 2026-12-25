# The actual wrapped even five-track cut cannot have a genuine outer cable layer

Supply the [actual wrapped even five-track planar annular cut](poincare-r03-the-actual-wrapped-even-five-track-cut-has-an-off-unit-alexander-root-and-is-not-seifert.md), with its genuine primitive bundle character \(\phi\) and its one true boundary torus. There is no actual splitting \(S=R\cup_T E\) in which \(T\) is an injected interior separating torus, \(\partial R=T\sqcup\partial S\), \(E\) is connected, and \(R\) is an actual annulus-base one-cone Seifert cable space of order \(n\ge2\). The two ports have their indicated genuine physical roles; no specified lens slope is assumed to be the auxiliary cable meridian below.

More generally the spectral step rules out such a splitting whenever \(R\) has an actual orientable-base Seifert fibration with nonzero \(\phi\)-degree on its regular fibre, the actual torus \(T\) has nonzero \(\phi\)-image, and \(\phi(\pi_1E)=d\mathbb Z\) with \(d\ge2\). This is an assertion about the actual exterior and an actual supplied interface, not an identification of a torus from an abstract factorization of its Alexander polynomial.

## 1. A nonzero-degree Seifert port cannot hide a missing orbit of Alexander roots

Put \(L=m+\epsilon\), the odd integer in the given wrapped calculation. The actual primitive Alexander determinant, up to the harmless Laurent unit, has numerator and denominator
\[
 P(t)=t^L+t^{-L}+t^2+t^{-2}+1,\qquad
 Q(t)=t^2+t+t^0+t^{-1}+t^{-2}.
\]
It has an actual negative real root \(\rho<-1\). The only zeros of \(Q\) are the nontrivial fifth roots of unity, so every off-unit-circle point is a zero of this determinant exactly when it is a zero of \(P\).

For \(\lambda\in\mathbb C^\times\), use the local system \(\mathcal L_\lambda\) with monodromy \(g\mapsto\lambda^{\phi(g)}\). The actual one-boundary connected surface bundle gives the twisted Wang sequence: the monodromy on the first homology of its fibre enters by \(I-\lambda A\) (or its inverse-action convention), and the corresponding map on fibre \(H_0\) is \(1-\lambda\). Thus for \(|\lambda|\ne1\), \(H_1(S;\mathcal L_\lambda)\ne0\) exactly when \(\lambda\) is an off-unit Alexander root. In the inverse convention the relevant determinant is evaluated at \(\lambda^{-1}\); the genuine determinant is reciprocal up to a Laurent unit, as is also explicit here in \(P/Q\). This treats all multiplicities simply as a non-vanishing criterion, with no simplicity assumption.

On the actual \(T\) any nonzero \(\phi\)-image makes \(H_*(T;\mathcal L_\lambda)=0\) for \(|\lambda|\ne1\): at least one circle in an integral basis has scalar monodromy different from one, hence an acyclic two-term cellular complex. On the actual orientable-base \(R\) the equally useful contraction comes from its true oriented Seifert fibre action. The [normalized genuine fibre flow](poincare-r03-an-oriented-seifert-manifold-with-infinite-cyclic-first-homology-has-a-genuine-horizontal-surface-bundle.md#2-the-real-horizontal-bundle-and-its-use-at-the-cuff) is local in the oriented solid-torus fibre models and applies with the actual boundary collars as well: a full period is one regular fibre turn. The isotopy over that period lifts to an equivariant homotopy of the identity on the universal cover to the actual deck translation by a regular fibre \(h\), up to inversion by convention. Equivariance follows by uniqueness of the lift starting at the identity; the endpoint deck element is read by the full orbit of a regular basepoint. After tensoring the equivariant prism on chains by the local system, it makes the identity homotopic to multiplication by \(\lambda^{\pm\phi(h)}\). This scalar is not one, so \(H_*(R;\mathcal L_\lambda)=0\).

Twisted Mayer–Vietoris along the supplied actual torus therefore gives
\[
 H_1(S;\mathcal L_\lambda)\cong
 H_1(E;\mathcal L_\lambda|_E).
\]
With \(\phi|_E=d\phi_E\) for its normalized integral character, the right side depends only on \(\lambda^d\). At \(\lambda=\rho\) it is nonzero, so for a primitive \(d\)th root \(\zeta\) all \(\zeta^i\rho\) would also be actual off-unit Alexander roots. But averaging the true numerator at those points keeps exactly the exponents divisible by \(d\):
\[
 {1\over d}\sum_{i=0}^{d-1}P(\zeta^i\rho)=
 \begin{cases}
  1+\rho^2+\rho^{-2},& d=2,\\
  1+\rho^L+\rho^{-L},& d\ge3,\ d\mid L,\\
  1,& d\ge3,\ d\nmid L .
 \end{cases}
\]
Here \(L\) is odd, so in the first row only the even exponents survive; in the second row \(d\) cannot divide \(2\). The first and third values are positive, while the second is negative since \(\rho<-1\) and \(L\) is positive odd. None vanish. This contradicts the supposed complete orbit.

## 2. The genuine cable layer necessarily has those degrees

For an actual annulus-base one-cone \(R\) as in the opening, adjoin an auxiliary solid torus on its actual \(\partial S\) port along any true section, distance one from the regular fibre. The actual extended base is a disk with the old single cone of order \(n\); its total space is a true fibred solid torus \(V\), with actual boundary \(T\). The added core \(C\) is a true regular fibre, since the section has distance one. In \(V\) this fibre winds \(n\) times in the true solid-torus direction: the one-cone local model, or the row \(n x+e h=0\) with \(\gcd(n,e)=1\), gives exactly this winding. Removing its actual core neighborhood restores \(R\) with both ports carried. No lens comparator is used for this auxiliary section cap.

Provide an actual meridian \(\mu_V\) and longitude \(\lambda_V\) of \(V\) by embedding this solid torus as the unknotted solid torus in the known \(S^3\). In \(R=V\setminus\operatorname{int}\nu C\) the first homology is free on \(\mu_C,\lambda_V\): after that embedding these are the meridians of the real two-component link \(C\) and the other solid torus core. The real disk of \(\mu_V\) has intersection \(n\) with \(C\), after orienting, and zero linking with that other core, so \(\mu_V\) maps exactly to \(n\mu_C\) in \(H_1(R)\). Actual integral Mayer–Vietoris now eliminates the \(\lambda_V\) relation and leaves
\[
 H_1(S)\cong
 \big(\mathbb Z\langle\mu_C\rangle\oplus H_1(E)\big)/
 \langle n\mu_C-i_E(\mu_V)\rangle .
\]
The displayed relation subgroup has zero intersection with \(H_1(E)\) since \(n\ne0\). Hence \(H_1(E)\) injects into the genuine \(H_1(S)=\mathbb Z\), and has rank one by this same quotient. Choose a generator \(u\), and write \(i_E(\mu_V)=a u\). Torsion-freeness of \(H_1(S)\) says \(\gcd(n,a)=1\). The actual primitive degree on these two generators is consequently \((\phi(\mu_C),\phi(u))=\pm(a,n)\). In particular \(a\ne0\) because \(n\ge2\), \(\phi(\pi_1E)=n\mathbb Z\), and \(\phi(\mu_V)=\pm na\ne0\).

Finally \(h\) has infinite order on the actual injected port and is central in the genuine cable group. If \(\phi(h)=0\), both \(h\) and the entire derived subgroup of \(\pi_1(R)\) lie in the actual free fibre kernel of \(S\). The two piece injections follow from the true torus amalgam, since each map of the torus into a piece injects by its injection into \(S\). In that free group the centralizer of \(h\ne1\) is cyclic, so the derived subgroup of \(\pi_1(R)\) would be cyclic. However its genuine cone/annulus quotient is \(C_n*\mathbb Z\) after killing the true fibre. The derived subgroup of this quotient is nonabelian: for nontrivial cyclic-factor generator \(a_0\) and infinite-factor generator \(b_0\), the commutator \(w=[a_0,b_0]\) and \(b_0w b_0^{-1}\) do not commute, since their products in opposite orders have different reduced free-product normal forms. Surjection maps derived subgroup onto derived subgroup, giving a contradiction. Therefore \(\phi(h)\ne0\) and §1 applies with \(d=n\).

The proof neither recognizes the unknown closed original nor rules out all toroidal decompositions of \(S\). It excludes a true outer cable root, as well as the explicitly supplied local-system case stated above.