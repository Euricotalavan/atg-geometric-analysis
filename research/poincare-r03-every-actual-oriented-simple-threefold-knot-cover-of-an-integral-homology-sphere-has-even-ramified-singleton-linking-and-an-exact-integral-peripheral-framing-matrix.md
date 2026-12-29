# Every actual oriented simple-threefold knot cover of an integral homology sphere has even ramified-singleton linking and an exact integral peripheral framing matrix

**R684 — actual integral peripheral identity, independently of disk-bounding ramification.** Supply an actual oriented connected simple threefold branched covering
\[
                         p:Q\longrightarrow S^3
\]
over a single actual oriented lower knot K, with Q an oriented integral homology sphere. Use the orientations on the literal two distinct components R,J of \(p^{-1}(K)\) induced by their homeomorphic projections to K, R the ramified component and J the singleton. Orient Q so that the ordinary covering is orientation-preserving. Write \(\lambda=\operatorname{lk}_Q(R,J)\) in these actual orientations. In all three genuine oriented peripheral tori use the conventional positive meridians \(\mu,\mu_R,\mu_J\) (positive linking with the corresponding oriented knot) and preferred oriented zero-self-linking longitudes \(\ell,\ell_R,\ell_J\) traversing that knot orientation once. These tori and cores are the actual small normal tubular neighborhoods of K and its two actual inverse components; the upper meridian classes are not arbitrary bases.

Then \(\lambda\) is even, and in these exact preferred meridian-longitude markings the actual ordinary boundary covering maps are
\[
\begin{array}{c|cc}
 & \text{meridian}&\text{preferred longitude}\\ \hline
R&2\mu&\ell+\lambda\mu\\
J&\mu&\ell+2\lambda\mu .
\end{array}
\]
In particular their integral matrices, columns in upper order \((\mu_R,\ell_R)\) or \((\mu_J,\ell_J)\) and lower rows \((\mu,\ell)\), are
\[
             \begin{pmatrix}2&\lambda\\0&1\end{pmatrix},
             \qquad
             \begin{pmatrix}1&2\lambda\\0&1\end{pmatrix}.
\]
If \(a\mu+b\ell\) is any actual primitive oriented lower slope, let d=1 for a even and d=2 for a odd. Its actual primitive ramified-torus elevations have degree d and oriented slope
\[
          \frac{d(a-\lambda b)}2\,\mu_R+db\,\ell_R .
\]
Its actual singleton elevation has degree one and oriented slope
\[
                      (a-2\lambda b)\mu_J+b\ell_J .
\]
In the first case a even there are two parallel ramified elevations; in the odd case there is one. This is an exact slope register on the real peripheral cover, not a source-recognition claim for a Dehn filling.

If literal R also bounds a genuine oriented embedded spanning disk, every transverse singleton contact width is even, since its signed total is \(\lambda\). Its trimmed genuine R-boundary push-off represents \(\ell_R\), projecting to \(\ell+\lambda\mu\). In particular the sharp branch \(b=2w=2g\) of @12:34:54.229300Z can occur only with even g, and \(g\ge2\) in the positive case. None of these parity or framing identities implies a geometric width decrease.

## 1. Actual peripheral cover and trivial longitude monodromy

Choose a sufficiently small actual lower tubular neighborhood of K. Its inverse has the two genuine components \(N_R,N_J\) which are respectively the local degree-two branched normal tube of R and the ordinary degree-one normal tube of the literal J. Their genuine boundary tori have ordinary covering degrees two and one over the lower torus. The local normal map in a ramified chart is the complex normal square map, with longitudinal homeomorphism on the knot core; thus the actual positively oriented \(\mu_R\) maps to \(2\mu\). The singleton ordinary oriented chart maps \(\mu_J\) to \(\mu\). Orientations are the ones induced by p as in the statement.

Fix an actual ordinary basepoint on the lower peripheral torus and its genuine three sheets. The meridian monodromy of this simple branched cover is a transposition \(\tau\in S_3\), moving precisely the two ramified sheets and fixing the singleton sheet. The actual preferred lower longitude \(\ell\) commutes with \(\mu\) in the ordinary knot group because both come from the abelian peripheral torus. Its monodromy therefore lies in the actual centralizer of the transposition \(\tau\), which in \(S_3\) is exactly \(\{1,\tau\}\). On the other hand the sign character of the knot-group monodromy, written additively in \(\mathbb Z/2\), sends a positive meridian to 1 and factors through the usual abelianization \(H_1(S^3\setminus K)=\mathbb Z[\mu]\). The actual preferred longitude has zero class in that abelianization. Hence its sign is even, so its monodromy is the identity. This argument uses the actual preferred lower zero-linking longitude, not an arbitrary parallel in the tubular boundary.

It follows that a genuine oriented lower longitude curve has precisely three degree-one elevations: two parallel curves on the true ramified torus and one on the singleton torus. Write their actual oriented homology classes \(\ell_R^c,\ell_R^c,\ell_J^c\), where the two ramified lifts represent the same class in the actual upper ramified torus. Indeed the ramified ordinary boundary cover corresponds to the subgroup \(2\mathbb Z[\mu]\oplus\mathbb Z[\ell]\) of the actual lower torus group; both elevations map injectively onto the same oriented lower longitude class, so their oriented classes are equal, also seen directly by the real annular strip between the parallel elevations. The index-two description follows from the actual peripheral monodromy just computed, or from the ordinary covering of that genuine boundary torus. In particular the longitudinal degree of each actual lift is +1: compose its oriented degree-one projection with the lower tube retraction to K and compare the upper tube retractions onto R or J, each projected knot orientation was chosen to agree. Thus in the genuine solid tori these longitude lifts represent the actual core classes \(R,R,J\) respectively, even though their self-linking framings in Q may be nonzero.

## 2. True oriented full-surface inverse and its integral linking register

Let \(E=S^3\setminus\operatorname{int}N(K)\) be the actual lower knot exterior. Take an actual oriented Seifert surface of the lower knot, trimmed to a genuine proper oriented embedded surface \(S\) in E with oriented boundary its preferred longitude. It exists by the ordinary Seifert surface construction for an oriented knot in the sphere, and its oriented boundary represents the positive traversal of K once; the ordinary preferred longitude was defined using precisely this zero-linking convention. Isotope its boundary in the lower ordinary collar if needed to use the actual chosen longitude curve. The map
\[
 X=Q\setminus(\operatorname{int}N_R\cup\operatorname{int}N_J)\longrightarrow E
\]
is a genuine ordinary unbranched finite cover. Its full inverse of the actual S is a compact properly embedded surface in X, possibly disconnected, orient each component by the ordinary covering pullback of the given surface orientation. Its boundary consists exactly of the three actual longitude elevations described in §1. All three actual boundary orientations project to the same oriented lower boundary longitude because each component is oriented by its local covering; there is no sign reversal of one ramified elevation. This is an ordinary surface lift in the complement, not the branched full inverse through the core. Thus in the true exterior
\[
                        2[\ell_R^c]+[\ell_J^c]=0
                                  \quad\text{in }H_1(X;\mathbb Z).
\]

In the actual oriented integral homology sphere, linking with either of its oriented knot components is a well-defined integral homomorphism on the first homology of its complement. The two homomorphisms restrict to H_1 of the actual X. Since the two true solid tori \(N_R,N_J\) are disjoint, comparison in their genuine core homology gives
\[
             \operatorname{lk}_Q(\ell_R^c,J)=\lambda,
             \qquad
             \operatorname{lk}_Q(\ell_J^c,R)=\lambda .
\]
For example the difference of the actual oriented curve \(\ell_R^c\) and R is a boundary chain in \(N_R\), whose whole image misses J. The analogous argument uses \(N_J\) off R; symmetry of ordinary linking in an oriented homology sphere identifies the cross value. Applying the two linking homomorphisms to the actual surface-boundary relation yields
\[
 \begin{split}
          2\operatorname{lk}_Q(\ell_R^c,R)+\lambda&=0,\\
          2\lambda+\operatorname{lk}_Q(\ell_J^c,J)&=0.
 \end{split}
\]
Both linkings are integers. Therefore the true \(\lambda\) is even, the actual canonical lower-longitude lift on the ramified torus has self-linking \(-\lambda/2\), and that on the singleton torus has self-linking \(-2\lambda\). This uses an actual lifted oriented compact surface, and no assumption that R or J bounds an ambient disk.

By the standard preferred upper longitude definition (actual core degree +1 and self-linking zero), these integral statements on the respective genuine boundary tori are precisely
\[
                    \ell_R^c=\ell_R-\tfrac{\lambda}2\mu_R,
               \qquad
                    \ell_J^c=\ell_J-2\lambda\mu_J .
\]
Combining with the already verified meridian degrees and the actual lower projection of the canonical longitude lifts gives the two claimed matrices. Their signs correspond to the fixed induced knot orientations and the conventional positive linking meridians, rather than an unsigned slope comparison.

## 3. Actual primitive elevations and the true disk push-off consequence

The primitive lower slope \((a,b)\) in the actual ordinary torus has monodromy \(\tau^a\). Its degree-one elevation in the singleton torus is automatic. The ramified actual torus has two degree-one components of the elevation if a is even, and one degree-two component if a is odd. Equivalently the smallest positive multiple of that actual primitive slope in the actual covering sublattice is d as defined in the statement. Solve the two genuine peripheral matrices for that multiple (and for degree one in the singleton):
\[
                2x+\lambda y=da,\quad y=db;
       \qquad x'+2\lambda y'=a,\quad y'=b .
\]
This gives exactly the two claimed slope vectors. They are primitive in the appropriate upper lattices: the singleton matrix is unimodular. If a is even, b is odd by lower primitivity, and any common divisor of \((a-\lambda b)/2\) and b divides a and b (and 2 is coprime to b). If a is odd then \(\lambda\) even gives \(a-\lambda b\) odd, and a common divisor of this integer and \(2b\) must divide b and then a, hence is one. Thus these are real primitive slopes with indicated actual cover degrees, not merely multiples representing lifts.

Finally suppose an actual embedded disk bounds R. Its small actual inward boundary push-off on the ramified torus, obtained by trimming its real collar of R, is the true upper preferred longitude: it traverses R once in its orientation and has zero self-linking (it bounds the remaining oriented disk away from R before any singleton punctures). Hence it projects to \(\ell+\lambda\mu\). Trim also the actual small disks at its transverse J intersections. Its genuine projected punctured disk is a continuous surface map into E after the actual normal collars are chosen sufficiently thin; away from R,J its entire image misses K, and the small cut collars can be chosen with the indicated true tubular boundaries. Each oriented original removed disk boundary at a singleton hit maps to a positive or negative ordinary lower meridian according to that actual signed intersection. This follows from the actual degree-one orientation-preserving local singleton chart and the induced knot orientation. Therefore its integral boundary in the lower abelianization also identifies the meridian exponent of the R push-off with the signed sum of the singleton hits, namely \(\lambda\), consistent with the full inverse surface calculation. In particular the true geometric count has parity \(\lambda\bmod2=0\). The sharp case with actual g hits thus has g even. This is an actual peripheral and contact parity consequence, not recognition of the source or existence of a smaller actual spanning disk. QED.
