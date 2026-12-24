# The actual odd peripheral link is a boundary link whose cover module follows one marked word

Take one original genus-three odd peripheral chart in an integral homology sphere, with its genuine opposite knot \(c_2\), first knot \(c_1\), and actual two-cuff exterior \(E\). The two knots bound disjoint orientable pages of genera one and two. For the page-crossing epimorphism \(p:\pi_1(E)\to F(x_1,x_2)\) with its actual based meridians, put \(w=x_2x_1x_2\) in the compatible crossing orientations. Let \(\Gamma\) be any connected cover of this labelled rose, with corresponding actual pullback \(E_\Gamma\), and let \(\mathscr O\) be the orbits of \(w\) on its vertices. Then
\[
 H_1(E_\Gamma;\mathbb Z)\ \cong\ H_1(\Gamma;\mathbb Z)\ \oplus\
       \bigoplus_{O\in\mathscr O}
       \begin{cases}
       H_1(Y^{(1)}_{|O|};\mathbb Z),&|O|<\infty,\\
       \mathcal H_1,& |O|=\infty,
       \end{cases}
\]
where \(\mathcal H_1\) is the original first-knot Alexander module (viewed as an abelian group on an infinite orbit) and \(Y^{(1)}_m\) is the genuine meridian cyclic branched cover of \(c_1\). In the maximal abelian cover, with actual \(\Lambda=\mathbb Z[x_1^{\pm1},x_2^{\pm1}]\), this becomes
\[
 H_1(E_{\rm ab};\mathbb Z)\cong
 \Lambda\ \oplus\
 \mathcal H_1\otimes_{\mathbb Z[u^{\pm1}],\,u\mapsto x_1x_2^2}\Lambda.
\]
In particular the genuine page-crossing kernel is perfect exactly when \(\mathcal H_1=0\). All page choices are on the single supplied original bank; there is no assumption of a second opposite chart.

## 1. A third supported normal page gives the actual boundary link

Use the actual \(F_1\) obtained in the [odd center-lane proof](poincare-r03-the-actual-odd-derivative-pants-suspends-the-first-knot-alexander-module-by-two.md#1-the-actual-middle-lane-between-the-two-pants-strips). Its boundary follows the central true derivative annulus between the two copies used by the real pants \(P\). Inside this same narrow physical normal product take **three** copies of \(F_1\), all oriented in the same direction. Use the two extreme copies to attach to \(P\) by the two nearest subannuli on the true first cusp, and leave the middle copy untouched. The boundary of the middle copy is strictly between the two used annuli, which therefore miss its whole actual collar. The resulting genus-two page \(G_2\) for \(c_2\) and the middle genus-one page \(G_1\) for \(c_1\) are disjoint proper oriented surfaces in the literal exterior; nothing is moved through the original uncut Klein bottle. Their boundaries are the original fixed longitude slopes. The previous [odd norm diamond](poincare-r03-the-actual-peripheral-two-cuff-exterior-has-an-exact-parity-dependent-thurston-diamond.md) gives norm three at \((0,1)\), so the actual disjoint second page attains the minimum there.

Their genuine cut complement \(Y\) is connected. Indeed the dual graph to their actual bicollars is connected, and each old meridian loop hits only its own edge once, so that edge is a loop edge at a vertex; both edges having this property forces one vertex. Collapse \(Y\) to the rose vertex and carry the true two normal intervals around their labelled rose edges. This gives an epimorphism whose section sends the two letters to the actual meridians based through \(Y\). Each real preferred longitude maps to \(1\): take its actual collar parallel disjoint from both pages in the corresponding original tube. Choose each meridian direction to traverse its oriented page bicollar from positive to negative. With this convention the linear end map is the shift on the negative end minus the positive end. This makes the single-page Alexander presentation \(uV-V^{\mathsf T}\) in the linking-dual column convention, where \(V\) has positive-push classes in its rows.

Cellular excision and Alexander duality in the original integral homology sphere give \(H_1(Y;\mathbb Z)\cong H^1(G_1\sqcup G_2;\mathbb Z)\) using ordinary linking with the six old page basis cycles. One can use the complement in the original closed manifold of the genuine thickened pages, which agrees with the cut exterior up to collars around their boundary on the actual knot tubes. The six cycles are the basis of the actual central genus-one page and the two outer genus-one pieces contributing a full basis of \(G_2\). Order their three rank-two blocks by their physical normal levels: \(c_2,c_1,c_2\). Just as in the two-copy calculation, the full positive-push Seifert matrix has diagonal blocks \(V\), upper blocks \(V^{\mathsf T}\), and lower blocks \(V\). This is true of the mixed pairs as well: comparing one cycle on each of two actual parallel sheets slides both within the same product without reversing their strict level order, and the connecting parts of \(G_2\) miss all six push tubes.

## 2. The actual noncommuting edge shifts reduce to the single marked word

Use the genuine lifted graph-of-spaces for this cut, with a copy of \(Y\) at each vertex and a copy of the corresponding actual \(G_i\) along each \(x_i\)-edge. Index a page edge by its source vertex. On the free abelian group of sheets \(C=\mathbb Z[V(\Gamma)]\), let \(X_i\) send a basis vertex to the endpoint of its outgoing \(x_i\)-edge. These are actual possibly noncommuting permutations, acting on finitely supported sums. Denote the three shifts by \(T_1=X_2,T_2=X_1,T_3=X_2\). In the six-cycle linking coordinates the true edge-to-vertex \(H_1\) map has \(2\times2\) matrix blocks
\[
 B_{ij}=\begin{cases}
 V T_i-V^{\mathsf T},&i=j,\\
 V^{\mathsf T}(T_j-I),&i<j,\\
 V(T_j-I),&i>j .
 \end{cases}
\]
In fact the positive-side end of a page basis cycle pairs by the transpose of its positive-push block, since the domain basis index is the column; the negative-side end pairs by the original push block. This accounts for both the order and the sign with the genuine chosen meridian directions; constant integral matrices commute with the sheet shifts.

Write \(J=V-V^{\mathsf T}\) for the integral unimodular intersection block. Replace rows 1 and 2 by their differences with the next **original** row. The first two rows become \((J,-JT_2,0)\) and \((0,J,-JT_3)\). Add column 1 composed on the right with \(T_2\) to column 2, then the **changed** column 2 composed on the right with \(T_3\) to column 3. The first two diagonal \(J\)'s decouple, and the last diagonal is exactly
\[
                         V T_1T_2T_3-V^{\mathsf T}.
\]
Clear the residual first two entries in the last row using \(J^{-1}\). These are invertible operations on the actual finite-support sums; no commutation of distinct shifts has been made. Composition acts on a basis vertex by successively traversing \(x_2,x_1,x_2\), which is the asserted \(w\). Its orbits are therefore exactly the independent finite cycles or two-sided lines for the surviving actual operator.

The lifted Mayer–Vietoris sequence gives the cokernel of this operator as the kernel of the map from \(H_1(E_\Gamma)\) to \(H_1(\Gamma)\): for degree zero both pages and vertex pieces are connected, so the next map is precisely the graph boundary. The exact sequence splits through the actual section obtained by the genuinely based meridians. This works for any subgroup of the rose group by restricting the section to it. For regular covers the splitting is equivariant: the section intertwines conjugations by its true deck lifts, and changing a lift acts by an inner automorphism on the cover group and hence trivially on its homology.

On each finite \(w\)-orbit of length \(m\), the surviving matrix presents \(\mathcal H_1/(u^m-1)\mathcal H_1\), the [genuine \(m\)-fold first-knot branched homology](poincare-r03-the-actual-odd-peripheral-knot-has-an-exact-cyclic-branched-homology-roster.md#1-the-marked-meridian-filling-and-its-integral-presentation); on an infinite orbit it presents \(\mathcal H_1\) itself. For the actual maximal abelian cover the shift is multiplication by \(x_1x_2^2\). Its rose graph homology is the kernel of \((x_1-1,x_2-1)\), the free Laurent summand of rank one generated by \((x_2-1,-(x_1-1))\), since the two Laurent differences are relatively prime. Finally in the universal rose tree every \(w\)-orbit is infinite (the reduced word \(w\) has infinite order), and the graph has no first homology. Thus the actual cover of \(\ker p\) has vanishing \(H_1\) precisely when the first-knot Alexander module is zero. This does not impose that vanishing on the native chart.
