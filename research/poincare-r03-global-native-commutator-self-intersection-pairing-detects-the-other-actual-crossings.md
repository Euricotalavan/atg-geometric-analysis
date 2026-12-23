# A native commutator has an exact deck self-intersection obstruction

Use the genuine integral-homology-sphere cuff and folded square markings of the [native cuff flat annulus](poincare-r03-global-native-cuff-commutators-have-an-exact-flat-marked-annulus.md), §§1–3. Suppose the joint Heegaard map is onto \(P=F_A\times F_B\), with kernel \(K\), so the genuine \(K\)-cover has deck group \(P\). Choose one actual crossing \(p\) of oriented opposite cuffs \(b,a\), and use the native commutator \(k=[b,a]\) and its closed lift to \(\widehat\Sigma=\widetilde\Sigma/K\), based at the chosen lift of \(p\). Let \(n=i_{\rm diag}(b,a)\) be the number of actual transverse crossings of this particular pair on the diagram. For the genuine equivariant intersection \(\Lambda\) of the [marked pairing theorem](poincare-r03-global-marked-equivariant-intersection-has-leading-matrix-commutator.md), §1, the self-pairing of the lifted class is zero when \(n=1\), and when \(n>1\) has
\[
                 \|\Lambda(k,k)\|_1\ \ge\
                       4\left\lceil\frac{n-1}{2}\right\rceil .
\]
Here the norm is the sum of absolute values of the integer coefficients on the true deck group, not on its abelianization. In particular two transverse representatives of this same original free class have at least that many geometric intersections, and any generic immersion of it with only transverse double points has at least \(2\lceil(n-1)/2\rceil\) such sites. This is a self-pairing statement, whose mixed leading degree vanishes; it does not follow from the two-class leading matrix bracket.

## 1. Coherent push in the actual annular rectangle

At the lift of \(p\), write \(X=\Phi(b)=(x,1)\), \(Y=\Phi(a)=(1,y)\), and denote its two product coordinates by \(A_*,B_*\). The actual cuff tapes map to nonretracing segments along the axes of \(x,y\); these elements are nontrivial. Both are root-free in their free factors, because the actual opposite meridian class of each is a primitive nonzero integral abelianization vector by the integral homology-sphere marking. The lifted \([b,a]\) tape \(P_{\rm out}\) is the outer rectangle of the native annulus (if necessary reverse its orientation relative to the annular boundary). The annulus embeds also in \(\widehat\Sigma\): the annulus in the cyclic cover maps to it, and its product rectangle marking is injective, so two distinct annulus points cannot become equal.

Represent the second copy of the same lifted homology class by the boundary \(P_{\rm in}\) of a small parallel inward rectangle in that actual flat annulus. Choose the inward distance less than the positive separation of the inner polygon from the outer sides, and small relative to the actual finitely many cuff intersections and genuine square charts. Along each open outer side the inward rectangle is the true parallel lane of that base cuff on that side: the outer cuff tape runs in smooth flat square/ordinary-edge interiors and the actual marked development gives its Euclidean normal push. Choose the distance small enough that the pushed sides traverse all prescribed non-base crossing charts, missing only tiny endpoint intervals at \(p\). This is possible as all the other contacts are at strictly interior positions of both full cuff segments. Each of the four base corners moves into its own true quadrant at \(p\); the inward corner chart and short adjacent lane pieces are disjoint from the original two cuff axes there. Thus \(P_{\rm out}\) and any deck translate of \(P_{\rm in}\) contribute no crossing over the actual \(p\) chart. This checks the coherent corner choice before reading any based open-chain crossing.

Away from the crossing charts, arbitrarily thin actual cuff collars meet neither the opposite cuff nor their own original core by the pushed lane. At every other actual crossing \(q\) of \(b,a\), the true parallel lane of the second path crosses the first with exactly the old transverse sign and the same deck alignment as the unpushed arcs. Indeed shrink the distance in that one crossing disk: the intersection is a unique continuous transverse crossing up to the unpushed pair there, so the lift alignment is constant. Different visiting sides are kept as different parametrized traversals. Thus it is legitimate to count at \(q\ne p\) using the signed open-chain expansion of the outer tape; there is no assertion that open-chain intersection counts would be invariant under arbitrary changes at their endpoints.

To make that calculation explicit, let \(h_q=(u_q,v_q)\) be the unique deck element taking the point of the forward \(a\)-prefix at \(q\) to that of the forward \(b\)-prefix at the same \(q\), both started at the chosen lift of \(p\). In the order first \(b\), second \(a\), the crossing coefficient is \(\epsilon_q h_q\), where \(\epsilon_q\) is the actual sign of the oriented crossing \(b\cdot a\). In the reverse order it is \(-\epsilon_q h_q^{-1}\). As actual based open 1-chains the outer tape is
\[
                         (1-Y)C(b)+(X-1)C(a).
\]
The pushed copy has the corresponding oriented parallel traversals at every \(q\ne p\); their crossing positions, not a separate based endpoint equation, are used here. The deck-equivariance sign rule of the actual pairing, or counting the four translated choices of the two traversals, gives
\[
       \Omega:=\Lambda(k,k)
            =\sum_{q\ne p}(T_q-\overline{T_q}),\qquad
       T_q=\epsilon_q(1-Y)h_q(X^{-1}-1).
\]
The reverse order contributes the negative involute because the crossings are in the same fixed physical charts with the reverse deck comparison. The identity has no contribution hidden at \(p\), and no same-cuff contacts of a core with its genuine pushed lane. If \(n=1\), the sum is empty.

## 2. Cyclic offsets prevent all row cancellations

Write \(L>0\) for the length of the actual \(A\)-tree segment from \(A_*\) to \(xA_*\), namely the length of the one true lifted \(b\)-cuff period. As the forward \(a\)-prefix at \(q\) has constant \(A\)-coordinate \(A_*\), the point \(u_q A_*\) is the \(A\)-coordinate of the forward \(b\)-prefix at \(q\). By embeddedness of that true tree segment it has a strict offset \(s_q\in(0,L)\) from \(A_*\), and these offsets are all different for different \(q\ne p\). This uses the actual point at the named crossing, even when several contacts use the same signed cuff label.

The two \(A\)-rows of \(T_q\), in the group-ring coefficient array, are \(u_q\) and \(u_q x^{-1}\), and they each have two entries in columns \(v_q,yv_q\) with opposite signs of magnitude one. These row pairs are mutually disjoint. Row equality between two \(u\)'s or between two \(u x^{-1}\)'s would give the same strict offset. Equality \(u_q x^{-1}=u_{q'}\) would give distance \(L\) between \(u_q A_*\) and \(u_{q'}A_*\), by applying \(u_q\) to the one full period. Both are strictly inside that interval, so their distance is less than \(L\). This also distinguishes the two rows for a single \(q\).

For a distinguished row \(u_q\) to meet inverse support from \(\overline{T_{q'}}\) it would have to equal either \(u_{q'}^{-1}\) or \(x u_{q'}^{-1}\). The first equality is impossible: the isometric action implies
\[
             s_q=d(A_*,u_{q'}^{-1}A_*)=
                       d(A_*,u_{q'} A_*)=s_{q'},
\]
so \(q=q'\); then \(u_q=u_q^{-1}\) gives \(u_q=1\) by torsion-freeness, contradicting the strict offset. The second equality implies
\[
          L-s_q=d(xA_*,u_q A_*)=
                          d(A_*,u_{q'}^{-1}A_*)=s_{q'}.
\]
There is at most one such \(q'\), the complementary-offset crossing in the same real period. If both distinguished rows of a complementary pair met inverse support, uniqueness of the complementary offset would give
\[
                         u_q u_{q'}=x=u_{q'}u_q.
\]
If the complementary offset is its own, the same equation is \(u_q^2=x\). In either case \(u_q\) centralizes \(x\). The \(x\)-centralizer in \(F_A\) is \(\langle x\rangle\) since \(x\) is root-free, so \(u_qA_*\) would be at an integral-period translate of \(A_*\), not a strict interior offset. Hence in each pair at least one distinguished row meets no inverse support at all, and an unmatched or self-complementary row also meets none.

There are therefore at least \(\lceil(n-1)/2\rceil\) such surviving rows, each containing exactly two entries \(\pm1\) from its one \(T_q\), with no contributions from any other summand. Their reciprocal rows under group inversion contain the opposite two entries because \(\Omega=-\overline\Omega\). None of these reciprocal rows is a selected distinguished row, by the naked inverse exclusion. This gives the stated coefficient norm bound.

For arbitrary transverse representatives of the same original free class, compact closed lifts give the same homological pairing up to multiplication on the left and right by deck elements and, if orientation is reversed, an overall sign. All preserve the coefficient norm. Each geometric intersection of the original parametrized representatives contributes to exactly one true deck comparison and its local sign, so the geometric number is at least that norm. Finally a sufficiently small regular normal push of a generic oriented immersion with only transverse double points has two mutual crossings near each such double point, one in each order of the two branches, and none elsewhere. Applying the two-representative bound to it gives the asserted double-point count. No minimality of the supplied square chart or metric geodesic is used in that last deduction.