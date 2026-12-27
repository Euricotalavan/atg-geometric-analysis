# The actual short-core ramified-unknot normalization forces arbitrarily large geometric disk intersection despite fixed signed linking

Seat 4, R635. Supply any actual closed oriented integral homology sphere \(Q\) and prescribe any odd signed integer \(d\). For every positive integer \(N\), there is a genuine determinant-three simple-threefold knot presentation of this very oriented \(Q\) over the known sphere, with actual ramified unknot \(R\) (with its supplied actual spanning disk carried), genuine singleton knot \(J\), and exact actual regular-axis linking \(d\), so
\[
                             \operatorname{lk}_Q(J,R)=2d ,
\]
and both the lower known-sphere knot exterior and the ordinary, regular and genuine longitude-cap layers are hyperbolic as in the checked [effective short-core normalization](poincare-r03-every-actual-determinant-three-presentation-admits-simultaneous-hyperbolic-lower-knot-exterior-ordinary-double-and-longitude-cap-with-an-arbitrarily-short-actual-longitude-surgery-core.md). In addition **every** genuine actual spanning disk of this actual \(R\), anywhere in the actual \(Q\), when transverse to \(J\), has at least \(N\) actual geometric intersections with the singleton \(J\). This is a statement about the minimum possible geometric puncture count of a disk, not just about one transported disk, despite the fixed exact algebraic linking \(2d\).

Specifically, if \(\ell<0.01\) is the genuine lower longitude-surgery geodesic length in that effective normalization, there is a universal positive constant \(a_0\) (the area bound on genuine small Margulis cusp tori) such that every such disk with \(m\) actual intersections satisfies
\[
  \boxed{\quad
    \pi(3m-1)\ \ge\ \ell_{T_K}(\lambda_K)\
                > \sqrt{a_0\big(2\pi/\ell-16.17\big)} .
          \quad}
\]
Here \(T_K\) is a genuine small horotorus of the **final actual complete lower knot exterior** \(E(K)\), not the earlier multi-cusp crossing parent. In particular \(m\) tends to infinity uniformly over all possible actual spanning disks as \(\ell\to0\). No assertion about a lower bound on the boundary contacts \(|\partial B\cap J|\) of an arbitrary admissible ball \(B\) containing the disk follows; such a ball may enclose long subarcs of \(J\) through the disk.

## 1. The actual punctured disk maps to a planar relative chain with total lower boundary class exactly \(\lambda_K\)

First choose, using the independently checked universal odd linking theorem, a genuine actual determinant-three presentation of the supplied \(Q\) with \(R\) bounding an actual disk and exact \(d\). Apply the genuine effective short-core theorem retaining this very ramified knot (and its actual disk), signed ordinary determinant-three form and the exact \(d\). The actual new \(J,R\) have the actual linking \(2d\), while their lower \(K\)-exterior is genuine complete finite-volume hyperbolic. The actual entire covering of the branch exterior is the real threefold ordinary cover \(E(R,J)\to E(K)\).

Now take any actual embedded spanning disk of this true ramified unknot \(R\) in the actual \(Q\), transverse to the other actual knot \(J\) in \(m\) points. Necessarily \(m\ge2|d|\ge2\), and \(m\equiv2d=0\bmod2\), by the actual signed intersection formula for linking. With the disk oriented so that its outer true rim has preferred longitude slope \(\lambda_R\), remove its actual thin \(R\)-collar and its \(m\) actual small meridional intersection disks at \(J\). The remainder is a genuine compact oriented planar surface \(F\) in \(E(R,J)\), with its outer one genuine longitude rim \(\lambda_R\) and \(m\) oriented inner meridian rims on the true \(J\)-torus. In the actual link exterior integral first homology (free on the two genuine meridians because \(Q\) is an IHS), the true longitude \(\lambda_R\) represents \(2d\mu_J\). Since these marked oriented boundary cycles bound the actual \(F\), the true signed sum of its \(m\) inner meridian rims is exactly \(-2d\mu_J\).

Use the genuine peripheral projection marking of the [actual post-filling marked longitude comparison](poincare-r03-the-actual-short-core-dihedral-normalization-has-exact-post-filling-marked-normalized-longitude-length-comparisons.md). Its actual \(R\)-longitude-cap slope \(\Gamma_R=\lambda_R-d\mu_R\) projects to the lower true \(\lambda_K\), the true \(\mu_R\) projects to \(2\mu_K\), and the actual \(\mu_J\) to \(\mu_K\). Thus the actual chosen outer rim \(\lambda_R\) of \(F\) projects to \(\lambda_K+2d\mu_K\). The true signed inner rim sum projects to \(-2d\mu_K\). Consequently the ordinary covering composition \(F\to E(K)\), with all \(m+1\) true boundary loops on its single genuine lower cusp, has total oriented boundary class there
\[
                        (\lambda_K+2d\mu_K)-2d\mu_K=\lambda_K.
\]
This is equality in the actual rank-two lower peripheral lattice. It is not the ordinary zero class in \(H_1(E(K))\), nor does it assert that this actual lower mapped planar surface is embedded or essential.

## 2. Exact finite straightening/Stokes bound for the whole marked sum

Use the same finite-chain argument as the checked [genuine punctured-disk triangle budget](poincare-r03-an-actual-punctured-disk-in-a-hyperbolic-link-exterior-bounds-the-longitude-slope-length-by-its-triangle-budget.md), now on the **actual mapped lower chain** with all its genuine boundary loops on one cusp and with the just computed signed sum. In detail, the actual planar \(F\) has a finite oriented delta-complex chain with \(3m-1\) triangles, one boundary edge around each actual rim, obtained by cutting to a polygon along the true disjoint access arcs. Compose with this actual covering map. Push all its marked boundary loops along the genuine lower cusp to a common arbitrarily high level \(T\), with the collar of each map extended accordingly. This does not change the true signed peripheral classes and creates no additional triangle in the domain chain (use the same mapped triangulation of the compact domain with its collar reparametrized).

On the fixed genuine small lower horotorus at height zero, take the parallel Euclidean covector \(\eta\) of norm one pointing along the actual oriented \(\lambda_K\). In its complete hyperbolic cusp metric \(dt^2+e^{-2t}g_0\), use the smooth one-form \(\alpha_\delta=f_\delta(t)\eta\) of the preceding proof, supported on that cusp and zero near its actual outer base. Its differential has pointwise comass at most one, while \(f_\delta(t)\to f_\delta(\infty)\ge e^{-\delta}\) as \(t\to\infty\), with \(f_\delta(\infty)\to1\) as \(\delta\downarrow0\).

Straighten the finite mapped triangle chain in the actual complete hyperbolic \(E(K)\). Its triangles each have area at most \(\pi\), counted with mapping multiplicity, and the straightening commutes with its signed boundary sum. For each genuine marked boundary edge, its high-cusp geodesic lift stays entirely in the corresponding high horoball and its Euclidean horizontal displacement is exactly the actual oriented marked slope vector of that edge. Thus its \(\alpha_\delta\)-integral tends to \(f_\delta(\infty)\) times evaluation of \(\eta\) on that signed vector, as \(T\to\infty\). This convergence holds also for the inner meridian edges with negative or vanishing projection along the \(\lambda_K\)-direction; the horizontal straight-segment computation is signed and no common-orientation assumption is needed. Sum the finitely many true boundary contributions before taking the absolute value. By §1 their total displacement class is the exact \(\lambda_K\), so the sum tends to
\[
                     f_\delta(\infty)\,\eta(\lambda_K)
                         = f_\delta(\infty)\,\ell_{T_K}(\lambda_K).
\]
Stokes on the finite straightened chain and the comass bound give absolute value at most \(\pi(3m-1)\) for this sum at every finite \(T\). Let \(T\to\infty\), then \(\delta\downarrow0\), to obtain
\[
                      \ell_{T_K}(\lambda_K)\le\pi(3m-1).
\]
This bound is for the arbitrary actual disk chosen above. In particular it does not require the outer and inner rim slopes to be disjoint or coherent in their **target** cusp torus, nor any essentiality of the mapped planar surface: all straightening and cancellation is for the true finite singular chain with its actual domain rim signs.

## 3. Actual short-core lower bound and unbounded minimum intersection

In the final actual hyperbolic \(E(K)\), choose the universal small Margulis horotorus described in the two-axis length comparison. Its actual Euclidean area is at least \(a_0>0\), because its shortest translation has a fixed positive Euclidean length and a reduced rank-two Euclidean lattice has angle at least \(\pi/3\). Thus its true ordinary longitude length is at least \(\sqrt{a_0}\,\widehat\ell_{E(K)}(\lambda_K)\). By the checked post-filling comparison's application of the inverse short-geodesic FPS inequality to the actual embedded lower zero-surgery core of length \(\ell<0.01\),
\[
              \widehat\ell_{E(K)}(\lambda_K)^2>
                                   2\pi/\ell-16.17.
\]
The latter is a lower bound on the actual final complete one-cusp exterior, not the old many-axis drilled parent. Substitution gives the exact strict inequality in the statement. The effective normalization permits \(\ell\) arbitrarily small while retaining the exact actual \(d\), determinant and true ramified unknot on the same oriented \(Q\). Choose its length bound so small that the displayed real lower bound forces \(m\ge N\). Since the preceding argument applied to **any** transverse actual spanning disk of this very carried \(R\), the resulting minimum possible geometric intersection count has the asserted arbitrarily large bound, even though the actual signed linking remains exactly \(2d\). This proves the theorem. \(\square\)

In particular for the unit-linking direct hyperbolic singleton normalization, the actual geometric interaction with the supplied ramified unknot's spanning disks must become arbitrarily complicated as the genuine longitude-surgery core becomes short. This is a negative control for attempts to assume that the actual algebraic unit linking guarantees a uniformly small geometric puncture disk. It does not forbid such a disk in other genuine presentations, and does not recognize any arbitrary source by the resulting large puncture counts.
