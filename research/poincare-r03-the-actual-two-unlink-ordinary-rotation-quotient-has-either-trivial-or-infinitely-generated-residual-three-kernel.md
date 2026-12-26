# The actual two-unlink ordinary rotation quotient has either trivial or infinitely generated residual-three kernel

**R591 — genuine discrete kernel finiteness obstruction, not an assertion of residual three.** In the actual two-unlink pullback with irregular integral homology sphere \(Q\) and the ordinary rotation quotient \(W\), let \(\Pi=\pi_1W\) and \(L\) be its actual residual-three kernel. By [the exact discrete lattice theorem](poincare-r03-every-actual-two-unlink-ordinary-rotation-quotient-has-an-exact-discrete-maximal-residual-three-nilpotent-lattice.md), \(G=\Pi/L\) is the genuine integral rank-three nilpotent lattice quotient. Then
\[
                      \boxed{ L=1\quad\text{or}\quad
                                     L\text{ is not finitely generated}.}
\]
The same kernel is the residual-three kernel of every actual ordinary rotation-pair layer \(W_{a,b}\) with the specified marked characters. In particular if the actual original \(Q\) is simply connected and this genuine \(L\) is finitely generated, the independently known sphere is recognized: \(L\) must vanish, so \(\Pi\) itself is nilpotent, and the actual virtually nilpotent quotient recognition theorem applies. A hypothetical nonstandard simply connected source therefore has an actual nontrivial **infinitely generated** invisible discrete kernel, not just one invisible commutator. No hypothesis asserting finite generation for an arbitrary supplied kernel is made.

## 1. A genuine free-product obstruction to a finitely generated nontrivial kernel

Assume for contradiction that the actual normal subgroup \(L\triangleleft\Pi\) is nontrivial and finitely generated. Its index is infinite, because the exact discrete quotient \(G\) is infinite (it maps onto the actual integral rotation axes \(\mathbb Z^2\)). We first show that \(\Pi\) cannot be a nontrivial free product. For an ordinary free product \(A*B\) of nontrivial groups, consider its usual coset tree, with one vertex for each \(A\)-coset and each \(B\)-coset, and an edge for each group element joining its corresponding two cosets. The tree is connected and acyclic by the ordinary reduced-word normal form; the group acts on it minimally, without inversion and freely on edges. Minimality follows, for example, because the orbit of any one edge is every edge and an invariant subtree containing a vertex must contain edges (no vertex is globally fixed).

If \(L\) fixed a vertex of this tree, its normality would make its fixed subtree invariant under the whole group, hence the entire tree. The trivial edge stabilizers would then give \(L=1\), a contradiction. A finitely generated group acting on a tree without inversion and without a fixed vertex contains an element with a nonempty invariant translation axis: otherwise all its elements are elliptic, the fixed subtrees of any two elliptic generators must meet (disjoint fixed subtrees give a hyperbolic product), and the elementary finite intersection property of subtrees of a tree gives a common fixed vertex for the finite generator set. For a group containing a hyperbolic element, the convex hull of the axes of its hyperbolic elements is its unique nonempty minimal invariant subtree; any invariant subtree must contain each such axis. By normality of \(L\) that minimal subtree is invariant under the whole free product. It is therefore the entire actual tree.

But finite generation of \(L\) now makes the actual edge set of \(L\backslash\mathcal T\) finite. In fact take a vertex, a finite generating set of \(L\) together with inverses, and the finite subtree of the generator paths from that vertex to its generator translates. The union of its \(L\)-translates is connected and invariant (the generator paths connect the corresponding orbit vertices), hence contains the whole minimal subtree. Thus it exhausts the tree. Every quotient edge occurs in the finite original generator subtree. On the other hand the quotient group \(\Pi/L\) acts freely on these quotient edges: if some \(g\in\Pi\) carries an edge to its \(L\)-orbit, a suitable \(l^{-1}g\) fixes the actual edge, hence is identity. This would make the infinite \(\Pi/L\) act freely on a finite nonempty edge set, impossible. This proves the free-product obstruction without a finite-presentation assumption on \(L\).

The actual \(W\) itself has a genuine finite positive \(C_2^2\)-quotient equal to the independently known lower sphere, by its supplied double-double chart. By [the actual known-sphere finite-quotient prime exclusion, §1](poincare-r03-an-actual-finite-regular-closure-over-the-known-sphere-recognizes-every-simply-connected-intermediate-whose-residual-branch-locus-is-local.md#1-finite-actual-branch-quotients-of-the-known-sphere-exclude-nonstandard-simply-connected-prime-pieces), every simply connected prime factor of its genuine orientable prime decomposition is the independently known sphere. If there were two nontrivial-group prime factors, their actual connected-sum free product would contradict the preceding argument. There is exactly one nontrivial prime factor, since \(\Pi\) is infinite by the true integral axis quotient. It is not the ordinary sphere-bundle prime \(S^2\times S^1\), again because \(\Pi\) maps onto \(\mathbb Z^2\). The classical orientable prime theorem therefore makes the actual \(W\) irreducible. As its group is infinite, the ordinary sphere theorem gives \(\pi_2(W)=0\); the actual noncompact universal cover is simply connected, has no third ordinary homology (being a connected noncompact oriented three-manifold), and no homology above dimension three. Hurewicz and Whitehead imply it is contractible. Thus \(\Pi\) is an actual orientable discrete Poincaré-duality group of dimension three, by the finite CW model of this closed oriented aspherical manifold and ordinary duality with local coefficients. In particular it is torsion-free (finite integral cohomological dimension), so the supposed nontrivial \(L\) is infinite.

## 2. The finitely generated kernel would contradict ordinary duality

Use Scott's actual 1973 theorem, [*Finitely Generated 3-Manifold Groups are Finitely Presented*, JLMS (2) 6, pp.437–440](https://doi.org/10.1112/jlms/s2-6.3.437) (also independently Shalen). The group \(L\) is the ordinary fundamental group of the genuine covering of the actual \(W\) associated to this subgroup. If it is finitely generated, this theorem makes it finitely presented. Also [Strebel, *A remark on subgroups of infinite index in Poincaré duality groups*, 1977, Theorem in §1.2 printed p.317](https://gdz.sub.uni-goettingen.de/fulltext/PPN358147735_0052/00000321?_format=xml) gives
\[
                              {\rm cd}_{\mathbb Z}(L)\le2
\]
for this infinite-index subgroup of the actual discrete dimension-three Poincaré-duality group. Both are pre-Poincaré theorems; neither recognizes an arbitrary simply connected closed manifold.

These give \(L\) a finite-length resolution of \(\mathbb Z\) by finitely generated projective left \(\mathbb Z[L]\)-modules. Explicitly the finite ordinary presentation gives a partial free resolution \(F_2\to F_1\to F_0\to\mathbb Z\to0\) exact through \(F_1\), with \(F_i\) finitely generated. The image \(J=\ker(F_1\to F_0)\) of \(F_2\) is finitely generated. It is projective: ordinary dimension shifting along \(F_0,F_1\) gives \(\operatorname{Ext}^1_{\mathbb Z[L]}(J,A)=\operatorname{Ext}^3_{\mathbb Z[L]}(\mathbb Z,A)=0\) for every module \(A\), by the cohomological dimension bound. Thus \(0\to J\to F_1\to F_0\to\mathbb Z\to0\) is the required bounded finitely generated projective resolution. In particular all actual discrete \(H^q(L;-)\) commute with direct sums, since this resolution is finite in each degree and its projective terms finitely generated.

Now use the ordinary **discrete** Lyndon–Hochschild–Serre spectral sequence, with coefficients the left regular module \(\mathbb Z[\Pi]\), on the actual extension \(1\to L\to\Pi\to G\to1\). The discrete arbitrary-module sequence is the classical one of [Hochschild–Serre, *Cohomology of Group Extensions*, 1953, Chapter II, §4, Theorem 2, printed p.125 / physical p.16](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/hochschild-serre.pdf#page=16):
\[
 E_2^{p,q}=H^p\bigl(G;H^q(L;\mathbb Z[\Pi])\bigr)
                                 \ \Longrightarrow\ H^{p+q}(\Pi;\mathbb Z[\Pi]).
\]
No continuous or completed group-ring cohomology is used in this calculation.

As an ordinary left \(L\)-module the group ring \(\mathbb Z[\Pi]\) is the direct sum of its left \(L\)-coset modules \(\mathbb Z[L]\widetilde g\), indexed by \(\bar g\in G\). Put \(D_q=H^q(L;\mathbb Z[L])\) as an abelian group. By the preceding bounded finitely generated resolution, the actual \(H^q(L;\mathbb Z[\Pi])\) decomposes as the direct sum of the cohomologies of these individual coset modules. Its usual quotient \(G\)-action sends the summand of coset \(\bar h\) to that of \(\bar g\bar h\) by the acting element \(\bar g\). Indeed the usual cochain formula for a lift \(g\in\Pi\) is
\[
 f(l_1,\ldots,l_q)\ \longmapsto\
               g\, f(g^{-1}l_1 g,\ldots,g^{-1}l_q g).
\]
Conjugation preserves the normal subgroup \(L\), while left multiplication on the coefficient sends \(\mathbb Z[L]\widetilde h\) onto \(\mathbb Z[L]\widetilde{gh}\). Changing the lift by an element of \(L\) has no effect on its cohomology action (the usual inner automorphism together with coefficient action is the identity there), so these are genuine \(G\)-actions. The identity-coset summand is \(D_q\). The explicit map
\[
       \mathbb Z[G]\otimes_{\mathbb Z}D_q
                    \longrightarrow H^q(L;\mathbb Z[\Pi]),\qquad
             \bar g\otimes d\longmapsto \bar g\cdot d
\]
is a \(G\)-module isomorphism, with left regular action on the first tensor factor and no action on the second factor in this coordinate description. Each summand is the actual translated identity-coset summand, and they are independent by the proved direct-sum decomposition. This is the **induced** module from the trivial subgroup, not a coinduced infinite-product module.

The earlier actual degree theorem constructs an explicit closed oriented aspherical three-manifold \(M_e\) whose actual group is \(G\), so \(G\) is also an orientable discrete Poincaré-duality group of dimension three. Its ordinary duality, valid for every left module via the given aspherical oriented manifold, and ordinary homology of induced modules give
\[
 H^p\bigl(G;\mathbb Z[G]\otimes D_q\bigr)
       \cong H_{3-p}\bigl(G;\mathbb Z[G]\otimes D_q\bigr)
       =
       \begin{cases}D_q,&p=3,\\0,&p\ne3.\end{cases}
\]
Here homological Shapiro applies to induction from the trivial group; equivalently a free right group resolution of \(\mathbb Z\) tensored with \(\mathbb Z[G]\otimes D_q\) is the underlying resolution restricted to the trivial subgroup, tensored with \(D_q\), which computes trivial-group homology. This works for arbitrary \(D_q\), not just a free abelian group. The actual orientation character is trivial, so no orientation twist occurs in the duality formula.

The spectral sequence is consequently concentrated in column three and collapses, giving
\[
                         H^3(\Pi;\mathbb Z[\Pi])\cong D_0 .
\]
There is only one possible associated-graded term of total degree three, so no extension ambiguity. But \(D_0=H^0(L;\mathbb Z[L])=0\) because \(L\) is infinite and a nonzero finitely supported group-ring element cannot be fixed under all actual left translations. On the other side ordinary Poincaré duality for the genuine aspherical oriented closed \(W\) gives \(H^3(\Pi;\mathbb Z[\Pi])\cong\mathbb Z\), for example by duality with \(H_0(\Pi;\mathbb Z[\Pi])=\mathbb Z\). This contradiction proves that the actual nontrivial \(L\) cannot be finitely generated.

## 3. Genuine source-recognition consequence with its exact hypothesis

Thus if \(L\) is finitely generated it is trivial. The actual discrete quotient theorem then identifies \(\Pi\) itself with the actual integral nilpotent lattice \(G\). If the supplied original \(Q\) is simply connected, [the actual virtually nilpotent ordinary rotation quotient recognition](poincare-r03-an-actual-two-unlink-pullback-with-virtually-nilpotent-ordinary-rotation-quotient-recognizes-its-simply-connected-source.md) applies, recognizing the independently known sphere. For every actual ordinary pair-power layer its completion kernel is \(L\cap\Pi_{a,b}\) by the exact normal-three-power-index topology theorem; this equals \(L\) itself, since the original integral \(\psi\) kills \(L\). Hence the same genuine infinitely generated alternative holds throughout these particular actual layers. Nothing here provides finite generation of an arbitrary such kernel or a complete recognition of an arbitrary simply connected \(Q\). \(\square\)
