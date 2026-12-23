# A nonzero mixed Casson coefficient makes the zero-framing two-cuff twist grid finite for simply connected outputs

Take two genuine disjoint essential nonparallel level cuffs of a genus-at-least-two Heegaard splitting of an oriented integral homology sphere \(M_{00}\), each diskbusting on both actual sides. Suppose their entire actual surface-framed linking matrix is zero: the two level self-framings and the mutual linking number all vanish. Let \(M_{mn}\) be the actual two-cuff multitwist grid, with each exponent sign chosen by the true restoring meridian convention. Define the integers
\[
 \lambda_0=\lambda(M_{00}),\qquad
 A=\lambda(M_{10})-\lambda_0,\qquad
 B=\lambda(M_{01})-\lambda_0,\qquad
 C=\lambda(M_{11})-\lambda(M_{10})-\lambda(M_{01})+\lambda_0
\]
using the ordinary Casson invariant and the four actual neighboring outputs. If \(C\ne0\), only finitely many members of the whole grid are simply connected, with an explicit divisor/axis bound. If the base member is simply connected and \(A=B=0\), it is the only one whenever \(C\ne0\). The result requires no far-cuff condition or hyperbolic exterior, and is distinct from the nonsingular linking-matrix case.

## 1. Both one-cuff affine laws apply in the true markings

The common exterior \(X\) has the following integral marking: in the actual oriented meridian basis \((\mu_1,\mu_2)\) its \(H_1\) is \(\mathbb Z^2\) and both actual level longitudes \(\lambda_i\) map to zero, by the marked link calculation in [the two-cuff framing theorem, §1](poincare-r03-an-actual-nonsingular-two-cuff-framing-matrix-bounds-the-simply-connected-twist-grid.md). The true slopes are \(\mu_1+m\lambda_1,\mu_2+n\lambda_2\) by the disjoint physical collar shears. Filling just the first torus kills exactly the primitive \([\mu_1]\) in homology regardless of its exponent. Consequently in the remaining true knot exterior \(H_1\cong\mathbb Z[\mu_2]\), the actual \(\lambda_2\) is still the preferred primitive nullhomologous longitude, and the meridian is unchanged. The same holds when the roles are reversed. Thus every closed member of the grid is an integral homology sphere and at any fixed \(m\) the second surgery from \(M_{m0}\) is literally \(1/n\) in the preferred longitude convention, not a shifted rational surgery.

The one-knot surgery formula for an arbitrary oriented integral homology sphere [Lescop, *Surgery formulae for finite type invariants of rational homology 3-spheres*, printed p. 981, PDF p. 3](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=3) says the Casson change for such \(1/n\)-surgery is \(n\Delta''(1)/2\) with the normalized Alexander polynomial (the lens contribution is \(\lambda(L(1,n))=0\)). Therefore \(\lambda(M_{mn})\) is affine in \(n\) for each fixed \(m\), and affine in \(m\) for each fixed \(n\). Its four displayed initial values recover it exactly:
\[
                      \lambda(M_{mn})=\lambda_0+A m+B n+C mn .
\]
This derivation uses only the one-knot primary formula, not a convention for a named two-component link invariant.

## 2. Exact necessary Casson-zero fibres

A simply connected output has Casson invariant zero, since it has no irreducible \(\mathrm{SU}(2)\) representations. With \(C\ne0\), this requires
\[
            (C m+B)(C n+A)=R,\qquad R=AB-C\lambda_0 .
\]
If \(R\ne0\), enumerate each signed divisor \(x\mid R\) with \(x\equiv B\pmod{|C|}\) and \(R/x\equiv A\pmod{|C|}\), yielding \(m=(x-B)/C,\ n=(R/x-A)/C\). There are at most \(2\tau(|R|)\) such pairs. If \(R=0\), the only possible pairs lie on the coordinate slices \(m=-B/C\) and \(n=-A/C\), including only integral constants. Each contains at most one simply connected pair by [the true one-cuff LPZ theorem, §2](poincare-r03-an-actual-one-cuff-heegaard-twist-orbit-has-at-most-one-simply-connected-member-off-the-local-unknot-case.md): the other disjoint twist fixes the varied actual cuff and hence preserves its bilateral diskbusting. In the stated base case \(\lambda_0=A=B=0,\ C\ne0\), these two slices are precisely the axes and the base pair already occupies both.

Under shifting to another actual origin in this grid the mixed coefficient \(C\) stays unchanged and the combination \(AB-C\lambda_0\) stays unchanged, by substituting \(m_0+m,n_0+n\) in the same true Casson polynomial. Neither the vanishing Casson candidates nor their arithmetic count recognizes any unknown closed manifold. Nonzero rank-one framing matrices are not part of this result.
