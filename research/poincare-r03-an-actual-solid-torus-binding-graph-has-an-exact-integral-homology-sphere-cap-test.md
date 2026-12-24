# An actual solid-torus binding graph has an exact integral homology sphere cap test

Let \(P\) be obtained from an actual genus-\(g\) handlebody \(X\) by attaching \(b\) named solid tori \(V_j\) along a supplied collection of \(m\) disjoint actual essential annular feet on \(\partial X\), with disjoint essential attaching annuli on the respective \(\partial V_j\). A binding may have several feet; every binding has at least one. Assume the total union is orientable and its actual boundary \(F\) is connected. Each old or new annulus has Euler characteristic zero, so \(F\) is a genuine genus-\(g\) surface. Orient one primitive attaching slope on each actual \(\partial V_j\). Its disjoint attaching annuli all have this slope up to orientation, so orient each foot using that same binding direction. Write \(v_e\in H_1(X;\mathbb Z)\) for the resulting signed old core class and \(n_j\in\mathbb Z\) for the signed winding in the actual core basis \(t_j\) of \(V_j\). Form the marked lattice map
\[
                R:\mathbb Z^m\longrightarrow
                    H_1(X;\mathbb Z)\oplus\bigoplus_{j=1}^b\mathbb Zt_j,
                    \qquad e\longmapsto v_e-n_jt_j
\]
for the actual foot \(e\) of binding \(j\).

There exists a genuine genus-\(g\) handlebody cap on this actual \(F\) making an **integral homology sphere** if and only if \(R\) is injective and its image is primitive. This is an existence statement about integral homology, not about a simply connected cap. The full row check is integral Smith form. If all windings are nonzero, there is also the exact marked difference-and-prime test in §2. This generalizes the [actual mixed-retube content obstruction](poincare-r03-the-actual-mixed-retube-seam-contents-divide-the-original-first-homology-order.md) to several bindings here and includes a converse for homology caps.

## 1. Marked integral graph homology and the actual cap converse

The true graph of spaces has vertices \(X,V_1,\ldots,V_b\), and one edge per actual annular foot. The vertex spaces have zero \(H_2\). Using the genuine annulus product collars for the graph Mayer–Vietoris sequence gives
\[
 H_2(P;\mathbb Z)=\ker R,\qquad
 0\longrightarrow\operatorname{coker}R\longrightarrow H_1(P;\mathbb Z)
 \longrightarrow \mathbb Z^{m-b}\longrightarrow 0.
\]
Indeed the \(H_1\) attaching difference is \(R\) in these true core markings, and the \(H_0\) difference is the oriented incidence matrix of this connected graph. Its kernel is free of the stated rank by an actual maximal tree. The last sequence splits as integral groups; no canonical choice of its lifts is used. In particular \(\operatorname{rank}H_1(P)=g+m-\operatorname{rank}R\), and \(H_1(P)\) has exactly the torsion of \(\operatorname{coker}R\).

If \(P\cup_F H\) is an integral homology sphere, the true cap \(H\) has \(H_1(H)=\mathbb Z^g\). Integral Mayer–Vietoris gives \(H_1(F)\cong H_1(P)\oplus H_1(H)\), so \(H_1(P)\) is free of rank \(g\). The two graph conclusions therefore give \(\operatorname{rank}R=m\) and primitive image.

Conversely these two conditions give \(H_2(P)=0\) and \(H_1(P)=\mathbb Z^g\). Poincaré–Lefschetz duality and the universal coefficient sequence give
\[
                  H_1(P,F;\mathbb Z)=H^2(P;\mathbb Z)=0.
\]
Thus the actual boundary inclusion surjects on \(H_1\). Its kernel \(L\) in the genuine level lattice \(H_1(F;\mathbb Z)\) is primitive of rank \(g\) and isotropic by the boundary intersection duality: it is the boundary image of \(H_2(P,F;\mathbb Z)\), and the pairing of two such images vanishes, equivalently by identifying this boundary map with restriction on \(H^1\) and using duality on \(F\). It is therefore an integral Lagrangian. A primitive Lagrangian in this unimodular symplectic lattice has a complementary integral Lagrangian: choose a basis of \(L\), choose its integral duals by unimodularity and primitivity, and add integer multiples of the first basis to kill their mutual skew pairings. Realize the resulting genuine symplectic marking by an orientation-preserving surface map, using [Farb–Margalit, Theorem 6.4, publisher text p. 170 / author PDF p. 187](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=187) (for \(g=0\) the lattice is empty). Composing with a fixed orientation-appropriate cap identification puts the actual disk rims of a genus-\(g\) handlebody on the prescribed complementary Lagrangian. The same integral Mayer–Vietoris map for this real attachment is now an isomorphism on \(H_1(F)\), so the closed oriented cap has \(H_1=0\), hence is an integral homology sphere by duality.

## 2. The exact repeated-foot difference test

Suppose \(n_j\ne0\) for all \(j\), and choose one actual reference foot \(e_j\) on each binding. Let \(D\) be the span in \(H_1(X;\mathbb Z)\) of all \(m-b\) differences \(v_e-v_{e_j}\) corresponding to nonreference feet on binding \(j\). The test of §1 is equivalent to the following two tests:
1. These actual differences generate a primitive rank-\((m-b)\) sublattice \(D\).
2. For every prime \(p\) dividing at least one \(n_j\), the vectors \(\bar v_{e_j}\) with \(p\mid n_j\) are linearly independent in \(\bigl(H_1(X;\mathbb Z)/D\bigr)\otimes\mathbb F_p\).

Indeed subtracting each reference row from its same-binding rows is an invertible integral operation on the row list. The nonreference changed rows are precisely the stated differences. The reference rows have the distinct nonzero torus coordinates \(-n_jt_j\); consequently \(R\) has full column-domain rank exactly when the differences have full rank. The intersection of the row image with \(H_1(X)\) is exactly \(D\): a combination with no binding coordinates has coefficient sum zero on each binding, since \(n_j\ne0\). Primitivity of the row image therefore forces primitivity of \(D\). If \(D\) is primitive and full rank in its own span, pass to the free quotient by \(D\). The remaining \(b\) reference rows are rationally independent by their torus coordinates. Their image is primitive exactly when they remain independent modulo every prime, by integral Smith form. Modulo \(p\), those with \(p\nmid n_j\) have separate nonzero torus pivots; the only remaining dependence test is precisely the displayed independence of those whose own pivot vanishes. This proves both directions and makes the prime check finite.

In particular, if a binding has only one foot and its old \(X\)-core separates on \(\partial X\), then \(v_e=0\). If \(|n_j|\ge2\), its actual row forces a direct \(\mathbb Z/|n_j|\) torsion summand, since no other row uses its \(t_j\)-coordinate. If \(n_j=0\), that row is zero. In either case no integral homology sphere cap exists. A unit winding is not obstructed by this row: the corresponding solid torus is a genuine annular product extension along a longitude, after a meridional twist of its own solid torus. For one binding with two actual feet and nonzero winding, the only difference must be primitive nonzero, and the single residual reference vector must be nonzero modulo each prime dividing the winding. For bindings shared by multiple feet, no blanket exclusion of a separating old core is inferred from the distinct-binding case.
