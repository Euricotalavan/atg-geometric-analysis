# The actual virtual minimum sphere families retain relative height one under every sufficiently large meridional cone cap, including accidental cusp slopes

**R651 — actual marked relative filling rigidity in a fixed virtual subgroup.** Retain the actual fixed chart \(p:Q\to S^3\), the genuine minimum sphere with \(b\ge4\) true singleton contacts and the supplied finite-volume lower hyperbolic knot exterior, with genuine groups \(G,G_0,H,\rho\). Fix \(m\ge1\) and a single actual \(L\le G\) with its embedded marked \(m\) lower ordinary surfaces of groups \(H_i=u^iHu^{-i}\subset L\), \(0\le i<m\), supplied by the [multi-lift and exact relative intersection theorem](poincare-r03-the-actual-transitive-virtual-minimum-sphere-admits-arbitrarily-many-disjoint-lifts-with-distinct-cusps-and-arbitrarily-large-marked-free-factors-in-both-branched-completions.md), exact @19:33:14.215391Z. Also retain the [actual normal exact-order ray](poincare-r03-the-actual-normal-regular-minimum-sphere-towers-admit-exact-branch-index-rays-with-constant-axis-counts-affine-genus-and-linear-volume.md), exact @19:50:00.066071Z, with \(C_n\triangleleft G\) contained in \(L\cap\ker\rho\) and exact even order \(n\) on every positive lower meridian for multiples \(n\) of \(r_0\). No condition excluding accidental parabolic slopes is imposed here. We use the given ordinary relative-malnormality of each \(H_i\) in \(L\), not malnormality of the original \(H\) in \(G\).

For all sufficiently large positive multiples \(n\) of a fixed multiple of \(r_0\), form the actual compact hyperbolic lower cone \(S^3(K_n)\) and its actual finite orbifold cover corresponding to the image \(\bar L_n\) of \(L\) in \(\Gamma_n=\pi_1^{\mathrm{orb}}(S^3(K_n))\). At every actual cusp of the fixed \(X_L\) this cover is the genuine meridional cone filling with the local branch order specified by the actual peripheral degree. Give \(\bar L_n\) the **relative** peripheral structure consisting of the images of all genuine cusp groups of \(L\), which are infinite virtually cyclic groups along the actual filled axes (not rank-two ordinary cusps in the compact metric).

Each genuine marked sphere orbifold image \(\bar H_{i,n}\subset\bar L_n\) is relatively quasiconvex for that structure and has relative height exactly one. More explicitly, for every \(g\in\bar L_n-\bar H_{i,n}\),
\[
     \bar H_{i,n}\cap g\bar H_{i,n}g^{-1}
\tag{1}
\]
is finite or is conjugate into one of the residual actual axis groups. The same assertion holds among distinct connected regular-layer lifts of **one fixed** indicated intermediate lower surface \(S_i\): in the actual closed hyperbolic \(Z_n\) their embedded closed essential surface groups \(F_{i,\alpha},F_{i,\beta}\) satisfy
\[
 F_{i,\alpha}\cap k F_{i,\beta}k^{-1}
 \ \text{is trivial or contained in a conjugate of an actual cyclic axis group}
\tag{2}
\]
for all \(k\in\pi_1(Z_n)\), whenever \(\alpha\ne\beta\), or whenever \(\alpha=\beta\) and \(k\notin F_{i,\alpha}\). This includes the regular-layer singleton and companion lifts over the same genuine lower intermediate surface. It does not assert this mutual statement for lifts over *different* \(i\). Nor does it assert that an infinite intersection contained in a genuine cyclic axis group is impossible: residual core cyclic subgroups in a compact hyperbolic manifold consist geometrically of loxodromic elements, although called relative peripheral groups in this relative structure. This distinction is essential.

## 1. Actual fixed peripheral lattices and actual quotient

Use the complete finite-volume hyperbolic \(X_L\to X\) with its finitely many ordinary cusp tori. The associated \(L\) is torsionfree hyperbolic relative to the actual cusp groups \(P_j\), one from each conjugacy class. Each \(P_j=L\cap q_jPq_j^{-1}\), \(P=\langle\mu,\lambda\rangle\cong\mathbb Z^2\) with the actual positive meridian and preferred longitude. Use the transported lower coordinates
\[
          \mu_j=q_j\mu q_j^{-1},\qquad \lambda_j=q_j\lambda q_j^{-1}
\]
for the full rank-two lower peripheral group at this marked access, even when one of these generators is not individually in \(L\). Then \(P_j\) is a finite-index sublattice in these fixed coordinates. Let \(r_j>0\) be the least positive power of \(\mu_j\) in \(P_j\).

Write \(K_n^\mathrm{fill}=\langle\!\langle\mu^n\rangle\!\rangle_G\). The actual normal subgroup \(C_n\) from the exact-order ray contains every conjugate of \(\mu^n\), hence \(K_n^\mathrm{fill}\subset C_n\subset L\). In particular \(r_j\mid n\) for every actual cusp, already for every positive multiple of \(r_0\). The actual filled subgroup \(\bar L_n=L/K_n^\mathrm{fill}\) of \(\Gamma_n\) is consequently the following genuine relative Dehn filling of \(L\):
\[
    \bar L_n=L/\langle\!\langle N_j(n):\text{all actual }j\rangle\!\rangle_L,
           \qquad N_j(n)=\langle\mu_j^n\rangle\triangleleft P_j .
\tag{3}
\]
To verify the equality of kernels, the \(L\)-double cosets \(Lq_jP\) enumerate exactly the actual cusp tori by the ordinary covering. Any conjugator \(g\in G\) can therefore be written \(g=l q_j p\) with \(l\in L,p\in P\). Since the lower \(P\) is abelian, \(g\mu^n g^{-1}=l\mu_j^nl^{-1}\). Thus all normal generators in the lower \(G\)-kernel are precisely \(L\)-conjugates of these actual marked powers, giving (3).

The genuine orbifold covering corresponding to \(\bar L_n\le\Gamma_n\) is obtained from the real \(X_L\) by inserting a solid torus with the actual primitive slope lift \(\mu_j^{r_j}\) and cyclic order \(n/r_j\) on its core. This is because the lower cone has order \(n\), and the actual peripheral subgroup meets its transverse rotation in the subgroup generated by the \(r_j\)-th power, of order \(n/r_j\). Equivalently the ordinary-to-filled group cusp relation is exactly \((\mu_j^{r_j})^{n/r_j}\), the one in (3). These orbifold covers inherit the genuine local metric from the supplied large-order hyperbolic cone of \(X\), and have the exact original ordinary exterior away from these real cores. This is not a claim that the earlier nonregular completion \(\widehat X_L\) with all core labels removed is hyperbolic.

The kernels \(N_j(n)\) are increasingly long in the algebraic peripheral filling sense: for any finite set of nonidentity elements of the finitely many \(P_j\), none is in \(\langle\mu_j^n\rangle\) once \(n\) exceeds the finitely many absolute values of their fixed nonzero meridional exponents (or automatically when they have nonzero longitudinal exponent). The ordinary relative Dehn filling theorem, as in Groves–Manning [*Quasiconvexity and Dehn filling*, Proposition 2.2 and beginning of §3](https://homepages.math.uic.edu/~groves/Papers/H-wide.pdf), then applies to this fixed relatively hyperbolic pair. In particular it supplies the hyperbolic relative structure with the images \(P_j/N_j(n)\) of the actual cusp groups. Each is \(\mathbb Z\oplus\mathbb Z/(n/r_j)\): the least positive meridional vector \(\mu_j^{r_j}\) is primitive within \(P_j\), and a complementary lattice vector gives its free longitudinal generator. These are also the images of the actual filled core peripheral orbifold groups, by the above genuine chart.

## 2. Wideness for all actual infinite parabolic labels, even accidental

Fix \(i\). The actual \(H_i\) is relatively quasiconvex in \(L\): it is a conjugate of the genuine geometrically finite \(H\) in \(G\), and the ambient finite-index change does not change its geometric finiteness in the actual finite-volume hyperbolic lattice. Relative quasiconvexity is the standard geometrical-finiteness equivalence for such lattices used in the exact predecessor. Choose all finitely many maximal infinite parabolic conjugacy classes of \(H_i\) relative to the actual \(L\)-cusps, as in §3 of the multi-lift theorem. Each is cyclic, because the true \(H_i\) is a free group and ambient parabolics are abelian. After conjugating to its cusp representative \(P_j\), write it as
\[
                          D=\langle\mu_j^a\lambda_j^b\rangle\le P_j,
                \qquad (a,b)\ne(0,0).
\tag{4}
\]
These \(a,b\) are actual fixed integers of that label, not necessarily a primitive slope in the entire rank-two lower lattice. The original cuffs have \(D\) generated by their genuine positive primitive lower meridian, and possible accidental parabolic labels remain included in the list.

We use the exact definition of \((H_i,S)\)-wide from Groves–Manning, [*Quasiconvexity and Dehn filling*, Definitions 3.1–3.3 and 3.8, printed pp.8–10](https://homepages.math.uic.edu/~groves/Papers/H-wide.pdf#page=8), arXiv:1708.07968. Given any prescribed finite \(S\subset\bigcup_jP_j\setminus\{1\}\), at every infinite maximal parabolic of \(H_i\) transported to \(D\le P_j\), the test is:
\[
               d s\in N_j(n),\quad d\in D,\ s\in S\cap P_j
                     \quad\Longrightarrow\quad s\in D.
\tag{5}
\]
It is enough to verify (5) for every actual finitely many label and every such finite set, since their "sufficiently long and \(H\)-wide" theorem quantifies exactly a suitable finite forbidden set with this test and \(N_j(n)\cap S=\varnothing\).

If \(b=0\) in (4), then \(|a|>0\); strongly restrict \(n\) to multiples of \(|a|\) for this label. This makes \(N_j(n)\subset D\), so (5) is immediate from \(ds\in D\). For the actual primitive cuff no extra restriction is required. Use one fixed common multiple \(r_1\) of \(r_0\) and of the finitely many such \(|a|\) over every \(H_i\), whether or not one separately uses the actual pure-meridian intrinsic cusp classification.

If \(b\ne0\), take \(s=\mu_j^x\lambda_j^y\) in the fixed finite set and take \(d=(\mu_j^a\lambda_j^b)^h\), \(h\in\mathbb Z\). The containment in (5) says
\[
                       bh+y=0,\qquad ah+x\in n\mathbb Z .
\]
There is at most one integer \(h=-y/b\) compatible with that \(s\). If it exists, \(ah+x\) is a fixed integer depending only on this actual label and \(s\). For \(n\) larger than all the finitely many absolute values of these integers, the second condition forces \(ah+x=0\). Thus \(ds=1\), giving \(s\in D\) as required. This argument explicitly handles the transverse accidental slope case; it does not try to use the stronger \(H\)-filling condition \(N_j(n)\subset D\) there. Combined with the \(b=0\) case and the increasing length checked in §1, it proves that every sufficiently large multiple of \(r_1\) satisfies all the simultaneous \(H_i\)-wide tests required by any one of the finitely many applications below.

Notice also the exact induced filling kernels of Definition 3.8: \(D\cap N_j(n)\) is \(\langle\mu_j^n\rangle\) when \(b=0\), and the identity subgroup when \(b\ne0\). Thus an old genuine transverse accidental parabolic is not killed by this induced filling. The induced \(H_i\)-filling has the standard genuine injection into \(\bar L_n\) by Proposition 4.6 of this same primary paper for sufficiently long and \(H_i\)-wide fillings. The actual sphere orbifold group and its geometric injection from the all-even cone theorem already identify the image of \(H_i\) in \(\Gamma_n\) for the marked old sphere; we do not need to reinterpret a new quotient as a different embedded topological surface.

## 3. Apply the precise relative height theorem

By the exact ordinary multi-lift theorem, for every \(g\in L-H_i\), the intersection \(H_i\cap gH_ig^{-1}\) is trivial or parabolic. Since \(H_i\) itself is not parabolic (the genuine free punctured-sphere subgroup is nonabelian with \(b\ge4\), whereas \(L\) cusp groups are abelian), its relative height in \((L,\{P_j\})\) is exactly one. Relative height is the maximum number of distinct subgroup cosets whose conjugates have a common infinite nonperipheral intersection, precisely Definition 7.1 of Groves–Manning.

Use their [Proposition 4.5, Proposition 4.6 and Theorem 7.15, printed pp.13, 29–31](https://homepages.math.uic.edu/~groves/Papers/H-wide.pdf#page=29). Proposition 4.5 gives relative quasiconvexity in the filled relative pair; Theorem 7.15 gives nonincrease of the relative height under sufficiently long and \(H_i\)-wide fillings. The exact long and wide hypotheses were checked in §2 for these actual marked kernels, simultaneously for the finitely many \(i\). Therefore \(\bar H_{i,n}\) has relative height at most one for \(\bar L_n\) relative to the residual \(\bar P_j=P_j/N_j(n)\).

Its actual image is a conjugate of the injected sphere orbifold group \(H_n=\pi_1^\mathrm{orb}(S(n^b))\), by the all-even ordinary-to-cone sphere injection already used in the regular-ray theorem. This is a non-elementary hyperbolic 2-orbifold group for \(n\ge4,b\ge4\), not virtually cyclic; for example it has a finite-index closed oriented surface group of genus at least two. It is therefore infinite and cannot lie in a conjugate of any of the virtually cyclic \(\bar P_j\). Consequently its relative height is at least one, and we obtain equality and (1). We specifically use Theorem 7.15 itself, not Corollary 7.16 which requires peripherally finite filling and would not apply to these actual infinite residual axis groups.

## 4. Pass to the actual normal manifold group and same-lower-surface lifts

Put \(K_n^\mathrm{fill}\) as in (3), and let
\[
                 \bar C_n=C_n/K_n^\mathrm{fill}\triangleleft\Gamma_n.
\]
The actual normal manifold cover \(Z_n\) of the exact ray theorem is precisely this group inside the genuine lower hyperbolic orbifold group. In particular it is torsionfree and a subgroup of \(\bar L_n\), with the same ordinary subgroup-coset markings as \(C_n\subset L\).

For a fixed \(i\), the actual preimage components over the lower intermediate proper embedded surface of group \(H_i\) in \(X_L\) are indexed by the double cosets \(C_n l H_i\) of \(L\). This is the ordinary fiber-orbit decomposition under the genuine surface path group, with the indicated actual accesses \(l\in L\). The corresponding capped surface remains the same connected component after attaching its genuine caps, as shown in the exact regular-ray theorem. Its actual group in the closed normal manifold is
\[
        F_l=\bar C_n\cap\bar l\,\bar H_{i,n}\bar l^{-1},
\tag{6}
\]
where bars denote images in \(\bar L_n\). To verify (6), the full filled lift is the connected component of the actual embedded sphere orbifold or its finite intermediate cone-surface cover, restricted to the actual \(\bar C_n\)-cover; the exact orbifold sphere injection makes its subgroup the genuine stabilizer intersection (6). Equivalently this follows by the genuine filled component's actual ordinary precursor group and the orbifold restriction, as in the preceding ray theorem. Since the quotient kernel is contained in \(C_n\), the ordinary distinct double cosets \(C_n lH_i\) correspond bijectively to the filled double cosets \(\bar C_n\bar l\bar H_{i,n}\). Indeed equality of the latter means the former after lifting and absorbing a kernel element in \(C_n\); the forward implication is immediate. Thus distinct actual components do not get accidentally identified in this group argument.

Consider \(k\in\bar C_n\) and two components with accesses \(l,l'\in L\). If their intersection has an infinite subgroup not contained in any conjugate of the relative \(\bar P_j\), then conjugating by \(\bar l^{-1}\) gives an infinite nonperipheral intersection in \(\bar H_{i,n}\cap g\bar H_{i,n}g^{-1}\), where \(g=\bar l^{-1}k\bar l'\in\bar L_n\). By (1), \(g\in\bar H_{i,n}\). Consequently \(\bar C_n\bar l\bar H_{i,n}=\bar C_n\bar l'\bar H_{i,n}\). This contradicts distinctness for two separate actual components. In the same-component case choose the identical representative \(l=l'\); then \(g\in\bar H_{i,n}\) implies \(k\in F_l\) by (6), contrary to the stated exception. It follows that all the intersections under consideration are finite or relatively peripheral in \(\bar L_n\). In the actual torsionfree \(\bar C_n\) a finite intersection is trivial, and its intersection with a conjugate of an actual \(\bar P_j\) lies in a torsionfree virtually cyclic subgroup. Such a subgroup is cyclic or trivial. More precisely it lies in the actual subgroup of the corresponding lifted solid-torus core: the true completed covering pulls each of these orbifold axis neighborhoods back to its actual solid-torus neighborhoods in \(Z_n\), with transverse inertia exhausted and the remaining longitude giving the genuine axis circle. Their peripheral images are the corresponding cyclic subgroups, which inject as infinite loxodromic core groups in the actual closed hyperbolic metric. Equivalently their finite-order rotations have been killed in the manifold subgroup and their nonzero translations are genuine powers of the actual core holonomy. This proves (2).

In particular the two selected closed surface lifts over the same virtual lower marked sphere, one over its singleton and one over its connected degree-two upper precursor, are a pair of distinct regular components of that lower surface by their actual disjoint upper locations, so are included in (2). We do not infer that different \(i\) give this same filled mutual relative malnormality from the single-subgroup relative-height theorem. We also make no claim that an intersection with a residual cyclic core subgroup is absent or that its elements are parabolic in the compact hyperbolic metric. This is an exact relative-height restriction along the fixed actual meridional order ray, not a source recognition theorem. \(\square\)
