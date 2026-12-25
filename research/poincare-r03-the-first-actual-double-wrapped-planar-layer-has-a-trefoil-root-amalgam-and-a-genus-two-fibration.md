# The first actual double-wrapped planar layer has a trefoil root amalgam and a genus-two fibration

Supply the [genuine nonprimitive planar coherent one-cuff layer](poincare-r03-a-nonprimitive-actual-planar-coherent-layer-has-a-marked-annular-cut-with-a-genuine-lens-filling.md). Normalize the smaller genuine block size to \(k\le j/2\) and the genuine oriented angular successor to \(1\le r\le j/2\) by the permitted reversals. In the first double-wrapped arithmetic sector \(j=11\), \((k,r)=(4,3)\) (equivalently its true reciprocal marks \((5,4)\)), let \(S=U[a]\) be the actual cut-off torus-boundary manifold. Then \(\pi_1(S)\) is a trefoil group with a square root adjoined to its meridian:
\[
 \pi_1(S)= \langle u,v\mid uvu=vuv\rangle
           *_{\langle u\rangle=\langle t^2\rangle}\langle t\rangle .
\]
The named map to \(\mathbb Z\) sends \(t\) to \(1\), \(u,v\) to \(2\); its true kernel is free of rank four, and its primitive Alexander polynomial is \(T^4-T^2+1\). The actual \(S\) is a bundle over the circle with connected once-punctured genus-two fibre, is not Seifert fibred, and has a genuinely nonperipheral rank-two free abelian subgroup. There is no recognition of an actual inner torus or its marked torus decomposition in this note, no inference about the old restoring core, and no claim that a double-wrapped sector must occur.

## 1. The true track order and the exact Nielsen register

For arithmetic context, in the actual [no-wrap criterion](poincare-r03-a-nonwrapping-planar-track-block-gives-an-actual-two-cone-layer-and-a-regular-lens-dual.md) use \(q\) the least positive inverse step up to sign. Use the marked [reciprocal block formula](poincare-r03-the-two-actual-planar-ribbons-of-a-coherent-layer-have-reciprocal-marked-blocks.md) for the other direction: the smaller other block is the least positive residue up to sign of \(kr^{-1}\), and its inverse step is the normalized \(r\). In lower values the normalized nonprimitive rows and numbers failing no-wrap on both sides are
\[
\begin{array}{c|rrrrrrr}
 j&5&6&7&8&9&10&11\\ \hline
 \text{nonprimitive rows}&1&0&4&1&4&1&16\\
 \text{double-wrapped rows}&0&0&0&0&0&0&2 .
\end{array}
\]
Indeed the entries enumerate \(2\le k\le j/2,\ 1\le r\le j/2\), both units modulo \(j\), and \(r\ne k\); check the two inequalities \((k-1)q<j\) and \((k'-1)r<j\). For \(j\le4\) there are no such \(k\). At \(j=11\) the two residual ordered rows are exactly \((4,3),(5,4)\), which are reciprocal since the least positive residue of \(3^{-1}\) up to sign is \(4\) and that of \(4\cdot3^{-1}\) is \(5\). There is no physical sufficiency assertion for these arithmetic rows. In both actual retained directions the underlying \(S\) is the same cut: use the very same \(\delta\times I\) through the common complementary annulus on the real \(L\), as in the reciprocal geometry.

Work in the \((4,3)\) direction. Translate the actual marked cyclic angular labels so that the four tracks whose word has the extra annular factor are \(0,1,2,3\) in increasing angular order. Choose the common reference closure and signed \(f\)-orientation so that the two true ordered track words are \(x\) and \(xf\) as in the [actual annular word proof](poincare-r03-a-nonsingleton-planar-coherent-ribbon-has-a-genuine-once-dual-disk-exactly-at-two-marked-successor-residues.md). Being four consecutive angular tracks, their positions when the actual single rim is traversed by step \(3\) are
\[
              3^{-1}\{0,1,2,3\}=\{0,1,4,8\}\pmod {11}.
\]
Use that cyclic initial point. Reading one \(x\) per track and one following \(f\) precisely at these positions gives the true attaching word
\[
             w=xf\,xf\,x^3f\,x^4f\,x^2 .
\]
This follows from the real pair of annular reference tracks and genuine restoring handle closures, not just from the exponent sum. Reversing a rim orientation just inverts the cyclic relator and consistent coordinate reversals give the same unoriented actual \(S\).

Set \(t=x^3f\); the change \((x,f)\mapsto(x,t)\) is an actual algebraic Nielsen basis change, with \(f=x^{-3}t\). Substitution, without commuting \(x,t\), gives
\[
             w=x^{-2}t\,x^{-2}t^2 x t x^2 .
\]
Put \(y=x t^{-4}\), another Nielsen change, and \(y_i=t^i y t^{-i}\). The word rewrites to
\[
 y_{-4}^{-1}y_{-8}^{-1}y_{-11}^{-1}y_{-15}^{-1}y_{-13}y_{-8}y_{-4}.
\]
Its cyclic reduction up to conjugation yields the exact relation \(y_2=y_0y_4\) after shifting by \(15\). With \(u=t^2,\ v=yu=x t^{-2}\), this relation is \(u y u^{-1}=y u^2 y u^{-2}\), that is \(u y u=y u^2y\), and hence \(uvu=vuv\). The change \((t,y)\mapsto(t,v)\) is Nielsen as well. This gives the displayed amalgam: \(u\) has infinite order in the genuine two-generator trefoil presentation by its abelianization, as does \(t^2\) in the infinite cyclic factor, so both factors inject by amalgam normal form. The adjective “meridian” here refers to the specified \(u\) in that usual trefoil presentation and does not identify a new simple curve in \(\partial S\) by group recognition.

## 2. The actual fibre and the non-Seifert certificate

The primitive abelianization is \(x\mapsto4,\ f\mapsto-11\), so \(\phi(t)=1,\ \phi(y)=0\). Reidemeister–Schreier rewriting in the \(t\)-cosets gives the exact kernel presentation with generators \(y_i\) for all integers and sole relations \(y_{i+2}=y_i y_{i+4}\) for all integers. The first four consecutive generators are freely independent and generate: use \(y_{i+4}=y_i^{-1}y_{i+2}\) for positive indices and \(y_i=y_{i+2}y_{i+4}^{-1}\) for negative ones. Conversely these two recursions define all the other generators in the abstract free group on \(y_0,y_1,y_2,y_3\); they satisfy every displayed relation, giving an inverse, not just a spanning assertion. Conjugation by \(t\) shifts indices, and on the first homology of the kernel it has cyclic vector \([y_0]\) with relation \([y_4]=[y_2]-[y_0]\). This gives \(T^4-T^2+1\), unchanged up to Laurent unit if the primitive generator is reversed.

The actual \(S\) is compact orientable irreducible with one incompressible torus boundary, by the true annular cut and actual handle-addition proof. [Stallings, *On fibering certain 3-manifolds*, Theorem 2, printed p. 95 / physical p. 1](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1), applies to this finitely generated kernel of its primitive epimorphism; the kernel is not \(\mathbb Z/2\). This original irreducible hypothesis avoids Poincaré explicitly. The bundle fibre is connected and oriented. There is exactly one boundary circle on it: the actual \(\phi\) restricts onto \(\mathbb Z\) on \(\partial S\), since the actual peripheral \(f,\mathrm{section}\) have coefficients \(j,m\) with \(\gcd(j,m)=1\). In a surface bundle the image of the boundary torus under the bundle character is the return index of its boundary circle, hence the number of distinct boundary circles in that orbit. There is only one boundary-torus orbit here, so its return index one gives precisely one boundary circle. A connected orientable surface with one boundary and free fundamental group of rank four has genus two.

For the central claim, set \(a_0=uvu,\ b_0=uv\) in the trefoil factor; they give the presentation \(a_0^2=b_0^3=h\), with \(u=b_0^{-1}a_0\). The common element \(h\) is central in that factor, and the factor modulo \(h\) is \(C_2*C_3\). The image of \(u\) there is a cyclically reduced length-two element, of infinite order. The free product \(C_2*C_3\) is centreless by normal form, so the centre of the trefoil factor is exactly \(\langle h\rangle\), which intersects \(\langle u\rangle\) trivially. The Bass–Serre tree of our actual group presentation has one edge orbit. It is not a line: the trefoil vertex has infinitely many incident edges, since the distinct powers of \(h\) represent distinct cosets of \(\langle u\rangle\). Any central hyperbolic element would have an invariant axis for the entire group, containing an edge and hence every edge. This is impossible. A central elliptic element has an invariant fixed subtree; the orbit of any fixed vertex of either type contains at least two vertices (both edge embeddings are proper), hence its fixed subtree contains an edge and thus all edges. It then belongs to \(\langle u\rangle\) and to the centre of the trefoil factor, so is trivial. Thus the actual group is centreless.

If this actual \(S\) were Seifert fibred, an orientable base would give an infinite-order central regular fibre, by the actual boundary injection and its primitive fibre rim. A nonorientable base is impossible already in genuine integral abelianization. For such a base, a crosscap loop inverts the regular fibre, giving \(2h'=0\), while each actual cone gives \(n_i x_i+q_i h'=0\). The sole actual base boundary section eliminates by the one base relation with coefficient one. Thus beside the free crosscap classes, the finite presented summand on \(h',x_i\) has determinant of magnitude \(2\prod_i n_i>1\), contradicting \(H_1(S)=\mathbb Z\). These are the real punctured-base Seifert relations; no classification from this bare group is used. This excludes either base orientation.

Finally \(y_0=v u^{-1}\) lies in the trefoil factor and commutes with \(h\). The subgroup \(\langle h,y_0\rangle\) is \(\mathbb Z^2\): \(\phi(h)=12\), while \(y_0\) is a nontrivial free generator of the true fibre kernel. If this subgroup were conjugate into the actual boundary group, its \(y_0\) would conjugate into the kernel of \(\phi\) on that genuine torus, generated by the actual single fibre-boundary loop. That loop is zero in the abelianization of the fibre group, whereas \(y_0\) has a nonzero abelianization, and any conjugation in the whole group induces an automorphism of the normal fibre kernel and of its abelianization. This proves genuine nonperipherality relative to the actual boundary, without realizing either generator as a new embedded curve on the level or asserting a torus decomposition.
