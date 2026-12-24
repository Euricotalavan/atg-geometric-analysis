# Minimum-order caps of an actual rational ball parent have an exact branch-component range

Keep the fixed genuine rational homology handlebody and its supplied actual hyperelliptic ball quotient of the [sharp order theorem](poincare-r03-an-actual-rational-ball-parent-has-a-sharp-homology-order-for-each-branch-matching.md), with the same \(T,T_0,K\). Let \(c\) be the number of actual interior closed branch components, and set
\[
       d=\dim_{\mathbb F_2}\operatorname{im}(T_0\longrightarrow T/2T).
\]
Among the genuine equivariant ball-quotient caps attaining the unrestricted minimum \(|H_1(M;\mathbb Z)|=|T|\,|T_0|\), the possible total numbers of actual closed branch components are exactly
\[
                            c+1,\ c+2,\ \ldots,\ c+d+1 .
\]
Each count is attained by a true trivial-tangle cap with an actual matching of the same marked endpoints. In particular one may attain minimum integral order and the fewest possible branch components simultaneously, and \(c=\dim_{\mathbb F_2}T/2T\). The resulting mod-two first Betti numbers at minimum integral order are exactly \(c,\ldots,c+d\). No classification of the upstairs groups or the branch links beyond this actual count is asserted.

## 1. The original tangle determines a second marked Lagrangian

The boundary branch cover identifies \(H_1(F;\mathbb F_2)\) with the symplectic even-subset space \(V=\mathbf1^\perp/\langle\mathbf1\rangle\) by [the actual transfer calibration](poincare-r03-an-actual-rational-ball-parent-has-a-sharp-homology-order-for-each-branch-matching.md#2-identify-every-real-matching-and-realize-its-exact-minimum). Let \(M_0\) be the actual old pairing given by the proper arcs of the fixed branch tangle, and \(L_0\subset V\) its span of pair vectors modulo \(\mathbf1\). As for an opposite cap, naturality of genuine cellular transfer in the inclusion of the actual boundary into the parent identifies \(L_0\) with \(\ker[H_1(F;\mathbb F_2)\to H_1(P;\mathbb F_2)]\). Indeed in relative \(H_1\), equivalently reduced \(H_0\), the boundary map sums the two coordinates at each proper strand and has zero entries at every interior circle. Its kernel consists of vectors constant on each old pair, modulo \(\mathbf1\). The same actual transfer on the ball gives \(\dim H_1(P;\mathbb F_2)=g+c\), so the universal coefficient theorem with the actual rank \(g\) yields \(c=\dim T/2T\).

Under the mod-two boundary map, the image of \(\overline K\) is exactly the image of \(T_0=i(K)\) in \(G/2G\); the natural \(T/2T\to G/2G\) injects since \(G/T\) is free. Consequently
\[
                            d=g-\dim(\overline K\cap L_0).
\]
For an actual opposite matching \(M\), let \(L_M\) be its marked pair lattice and \(\ell\) the number of alternating cycles in the union of the two matchings \(M_0\cup M\) on the actual endpoints, counting a doubled pair as a two-edge cycle. These are exactly the new closed branch components: each alternating edge is a successive proper arc on the corresponding genuine ball side. A vector in the intersection of the two full pair spans is constant precisely on each of these cycles, so \(\ell=1+\dim(L_0\cap L_M)\) after quotienting by \(\mathbf1\). The old \(c\) closed components remain as they were. Thus if the cap attains the unrestricted minimum, \(L_M\cap\overline K=0\) by the sharp determinant divisibility, and the map \(L_0\cap L_M\to L_0/(L_0\cap\overline K)\) is injective. This proves \(1\le\ell\le d+1\). The closed transfer over the literal \(S^3\) gives \(\dim H_1(M_{\mathrm{filled}};\mathbb F_2)=c+\ell-1\) as in the fixed linking proof.

## 2. Repair the actual opposite pairs, first dropping rank defect and then keeping it zero

Let \(C\subset\mathbb F_2^{2g+2}\) denote the inverse image of \(\overline K\). It is self-dual for dot product, has dimension \(m=g+1\), and contains \(\mathbf1\). Write \(C_M\) for the full span of pair vectors of an opposite matching, equivalently the vectors constant on each pair. Put \(s=\dim(C\cap C_M)-1=\dim(\overline K\cap L_M)\). Start with \(M=M_0\), so \(\ell=m\) and \(s=g-d\).

If \(s>0\), choose \(x\in C\cap C_M\) not in \(\langle\mathbf1\rangle\). There are two \(M\)-pairs \(ab,cd\) in **different** current alternating cycles whose two common \(x\)-bits \(p,q\) differ. Indeed if all comparisons between different cycles agreed when there are two or more cycles, all pair bits would agree even within a cycle, by comparing to a pair in another. During the present construction \(\ell=s+d+1\), so there are at least two cycles whenever \(s>0\). Replace those two actual opposite pairs by either \(ac,bd\) or \(ad,bc\). Both choices splice the two chosen cycles into one: removing the chosen edge from each leaves two disjoint paths, and each repair joins the ends across the paths. All other cycles and pairs are unchanged.

For a vector \(y\in C\cap C_{M'}\) in either repaired matching, its contributions to \(x\cdot y\) outside the four positions vanish pairwise. On those positions \(y\) has one value \(r\) on one cross-pair and \(t\) on the other, giving
\[
                      0=x\cdot y=(p+q)(r+t).
\]
The zero follows from the actual \(C\)'s isotropy and \(p+q=1\), so \(r=t\). Hence \(C\cap C_{M'}\) consists precisely of the old vectors in \(C\cap C_M\) whose common bits on the two selected pairs agree. This is one independent linear condition (witnessed by \(x\)), so \(s\) decreases by exactly one while \(\ell\) decreases by one. After \(g-d\) steps we obtain \(s=0\) and \(\ell=d+1\).

If \(s=0\) and \(\ell>1\), select any two \(M\)-pairs in different cycles. The \(m\) pair vectors regarded as dot-product covectors on \(C\) annihilate \(\mathbf1\) and have exactly one dependence, their total sum: their common kernel in \(C\) is precisely \(\langle\mathbf1\rangle\). The other \(m-2\) covectors therefore span a subspace \(W\) of dimension \(m-2\), and either omitted old pair covector lies outside \(W\). The candidate first new pair covectors \(e_a+e_c\), \(e_a+e_d\), restricted to \(C\), differ by the omitted old \(cd\)-covector. Exactly one lies outside \(W\) in the \((m-1)\)-dimensional space annihilating \(\mathbf1\). Choose that repair. Its two new covectors have sum equal to the sum of the two omitted old ones, which lies in \(W\). Thus the new list still has rank \(m-1\), so \(s=0\) is preserved and \(\ell\) drops by one. Iterate to obtain all counts \(d+1,\ldots,1\). At every stage the pairs are literal endpoint matchings; only the opposite arcs are chosen afresh, not the old actual branch tangle. The [sharp matching theorem](poincare-r03-an-actual-rational-ball-parent-has-a-sharp-homology-order-for-each-branch-matching.md) realizes each final \(s=0\) matching by an actual minimum-order cap. This verifies the claimed range in both senses.
