# The actual genus-three cap auxiliary keeps the original odd linking after the marked cable factor

Keep the actual genus-three, rank-one residual cable chart, with \(C\), its two slopes, the original branch double \(X\), and the genuine orientation double \(Y=\widetilde Z\). Use the [actual Klein-four quotient](poincare-r03-the-actual-genus-three-cuff-cap-has-a-three-bridge-knot-and-a-three-punctured-axis-quotient.md), with its actual auxiliary \(Y_1=\Sigma_2(K)=Y/\langle rj\rangle\). There is an orthogonal direct sum of finite odd linking groups
\[
        H_1(X)=Q\ \perp\ \langle[e_g]\rangle,\qquad
        (Q,\ell_X|_Q)\ \cong\ (H_1(Y_1),\,2\ell_{Y_1}).
\]
Here \([e_g]\) is the **actual** marked order-\(p\) generator of [the integral reflection block](poincare-r03-the-actual-one-sided-cap-double-has-a-marked-reflection-block-and-determinant.md), not an arbitrary cyclic subgroup. The identification of \(Q\) uses cycles in the same true unbranched cover of \(C\) on both sides. Thus the entire auxiliary first homology, with its scaled linking pairing, is the marked original complement (and for \(p=1\) the full original linking group). This is a homological statement even if either capped group is infinite; no assertion about invariance of the original core under a drilled symmetry is used.

## 1. The same actual companion cover and its two homology splittings

Let \(W\) be the real unbranched double of \(C\) defined by the signed \(m_C\) coordinate modulo two, oriented to cover the same oriented \(C\) in both constructions. This is the companion block in \(Y\). It is also the genuine inner block of \(X\): in the [actual marked cable double](poincare-r03-the-actual-cuff-branch-double-is-hyperbolic-or-has-one-marked-cable-cover-piece.md), restriction of the old branch character sends \(m_C\) to \(1\) because its image in the old exterior is \(\pm p\mu\), with \(p\) odd. The topological cover assertion here is independent of hyperbolicity. For \(p>1\) its complementary block in \(X\) is the actual branched filling of the outer cable double. For \(p=1\) the outer cable is the genuine torus product and the original meridional filling on that product is the \(m_C\) filling. Its connected cover is again the torus product, and filling it along the genuine lift of \(2m_C\) leaves a solid torus attached to the same \(W\).

The actual peripheral basis of \(W\) is \((\widetilde m,\widetilde\ell)\), projecting to \((2m_C,\ell_C)\). The genuine character divided by two is integral on \(\pi_1(W)\) and takes \([\widetilde m]\) to \(1\). The true preferred longitude lift is zero in \(H_1(W)\): as in [the actual lifted core-order calculation](poincare-r03-preserving-both-actual-genus-three-cap-spots-forces-dual-core-order-one.md), a true Seifert surface for the \(m_C\)-filling core in the original homology sphere lifts as two surfaces, because normal push-offs of its loops have zero \(m_C\) coordinate. Each real boundary is the indicated longitude lift. Write \(H_1(W)=\mathbb Z[\widetilde m]\oplus Q\) with \(Q\) initially the kernel of that divided character. The actual \(Y\) filling kills precisely \((a/2)[\widetilde m]\). Since \(a\equiv2\bmod4\) here, the marked reflection formula gives \(H_1(Y)\) finite odd, and \(Q\) is precisely the finite torsion of \(H_1(W)\). In \(Y\), the genuine filled slope's dual core generates the complementary order-\(|a|/2\) subgroup \(\langle[\widetilde m]\rangle\) by the same lifted core-order calculation.

In \(X\) the Mayer–Vietoris quotient for the two connected pieces along the actual single torus is \(H_1(W)\oplus H_1(\text{outer block})\) modulo the remaining torus images, with no extra \(H_0\) summand. The \(W\)-coordinate of every such boundary image is in \(\mathbb Z[\widetilde m]\), so the same actual \(Q\) splits off. The order of the other factor is \(p\), by the genuine reflection determinant
\[
                 |H_1(Y)|=\frac{|a|}{2p}|H_1(X)|.
\]
The order-\(p\) generator \([e_g]\) belongs to that other factor: in the actual original \(B\)-lift of the \(X\) splitting, the true oriented core of the cut \(V\) is dual to the final meridian \(d_g\) and misses all first \(g-1\) co-system disks. Pairing with those actual disks gives its coordinate exactly \(e_g\) up to sign in the basis of that reflection theorem. This interior core lies in the outer cable block and its chosen true lift stays wholly in the corresponding outer block of \(X\) (for \(p=1\) the claimed subgroup is zero). Thus its homology class comes from the other factor of the displayed Mayer–Vietoris splitting. The reflection theorem gives it exact order \(p\), so it generates that factor.

Torsion linking of two classes of \(Q\) is computed by the very same cycles and rational bounding chains supported in the interior of \(W\), in either ambient orientation. Thus its restrictions in \(X\) and \(Y\) coincide. A class represented in the outer block of \(X\) pairs trivially with a \(Q\)-class, because the bounding chain for a multiple of the latter is inside \(W\) and can avoid the outer block by its genuine collar. This shows the asserted orthogonal splitting in \(X\), not just an equality of orders.

## 2. The genuine branched transfer doubles the pairing

On \(H_1(Y)\) the free deck \(r\) has invariant subgroup of order \(|a|/2\). This is the actual odd part of \(H_1(Z)\), by the two identities of degree-two ordinary transfer (multiplication by two is invertible on the finite odd upstairs group). The actual connected lifted core is preserved in orientation by its deck half-shift, so its order-\(|a|/2\) subgroup is that invariant subgroup. The remaining direct factor \(Q\) is \(r\)-invariant as a subgroup because it is represented by torsion of the actual invariant \(W\); it has zero fixed subgroup since it intersects the invariant core subgroup trivially. Splitting into the two eigensubgroups over odd torsion, \(r\) therefore acts by \(-I\) on \(Q\). The actual \(j\) acts by \(-I\) on all \(H_1(Y)\), by surjectivity from its true hyperelliptic lid. The invariant subgroup for the genuine quotient involution \(rj\) is exactly \(Q\).

Let \(f:Y\to Y_1\) be that true degree-two branched map. The odd homology invariant calculation of the native quotient proof gives \(f_*\) an isomorphism from the invariant subgroup onto \(H_1(Y_1)\): on equivariantly subdivided chain complexes quotient chains are coinvariant chains, and averaging is exact after inverting two. Both homology groups are finite odd where this is used (an actual double of a knot has zero mod-two first homology). Define its oriented transfer on torsion by
\[
               f^! =\operatorname{PD}_Y^{-1}\circ f^*
                         \circ\operatorname{PD}_{Y_1} .
\]
This definition does not treat the branch circle as an ordinary covering chart. It lands in the invariant subgroup, and the cap-product projection formula gives \(f_* f^!=2\), since the genuine map has orientation degree two. It is therefore an isomorphism onto \(Q\).

For the factor in the linking form, use the cohomological expression of torsion linking by the Bockstein for \(0\to\mathbb Z\to\mathbb Q\to\mathbb Q/\mathbb Z\to0\): lift the first Poincaré dual to \(H^1(-;\mathbb Q/\mathbb Z)\), cup with the other integral Poincaré dual, and evaluate on the oriented fundamental class. The ambiguity of the lift comes from a rational class and pairs trivially with torsion. Naturality and \(f_*[Y]=2[Y_1]\) now give
\[
                  \ell_Y(f^!u,f^!v)=2\,\ell_{Y_1}(u,v)
                  \quad \text{in }\mathbb Q/\mathbb Z .
\]
The orientation on \(W\) inherited from either construction is the actual covering orientation of \(C\), so the same \(Q\)-chains give this same sign in \(X\). This proves the marked linking comparison. Choices of the sheet for the common \(W\) identification can change the common torsion labelling by its deck action; they do not change the asserted pairing.
