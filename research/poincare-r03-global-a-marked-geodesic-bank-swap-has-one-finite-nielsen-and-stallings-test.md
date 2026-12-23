# A marked geodesic reciprocal bank swap has one finite Nielsen–Stallings test

Use one actual cut bank \(H=B'\) of the genuine genus-three reciprocal four-rim chart, with its actual common \(Q\) and marked annuli \(B_1,B_2\). Suppose the actual marked bank has the totally geodesic model of [the marked geodesic-double theorem](poincare-r03-global-a-marked-geodesic-double-realizes-an-order-two-bank-swap.md), §1; it can be certified by the [marked Stallings geometry test](poincare-r03-global-marked-stallings-self-intersections-certify-the-reciprocal-geodesic-bank.md), or otherwise. Use exactly the actual \(K=\pi_1(Q)<F=\pi_1(H)\cong F_2\), the four named coherent oriented peripheral conjugacy classes \(p_i\) in \(K\), and the specified double transposition \(\sigma\) which interchanges the two rims in each actual opposite \(A\)-block. In particular the geodesic argument gives \(N_F(K)=K\).

There is a finite exact test for an automorphism \(\alpha\) of \(F\) preserving this \(K\), with square inner in \(F\), and carrying \(p_i\) to \(p_{\sigma(i)}\) as **oriented \(K\)-classes**. Under this actual geometric hypothesis the test is also necessary and sufficient for the correct actual orientation-preserving locally standard bank swap with solid-torus quotient. In applying it to the original simply connected chart, success therefore recognizes that original \(M\). Not passing the geometric hypothesis itself does not rule out a topological symmetry.

## 1. There is at most one outer candidate

Orient the two actual \(B\)-panel cores in the common old longitudinal direction \(c\), and write their classes in \(H_1(H)\) as \(u_1,u_2\). In the coherent original \(S\) cyclic rim labelling \(A_1=(1,2),B_1=(2,3),A_2=(3,4),B_2=(4,1)\), those orientations alternate around the four labels. As in [the signed actual matching test](poincare-r03-global-reciprocal-bielliptic-matching-has-actual-homology-and-disk-pair-tests.md), §1, \(e=u_2-u_1\) is the actual primitive image, up to sign, of the old nonseparating \(A\)-meridian \(a\) in the free-factor \(H_1(H)\). Complete it to a basis \(e,f\), and write
\[
                      u_1=xe+yf,\qquad u_2=(x+1)e+yf.
\]
The coherent \(Q\) boundary orientations also alternate relative to \(c\), up to overall simultaneous sign. Thus the specified oriented permutation in \(K\) exchanges the actual \(B\)-core classes and negates them in \(H_1(H)\); it is not merely a permutation of the two unoriented cyclic subgroups. Every possible \(\alpha\) therefore has abelianization \(R\) with \(Ru_1=-u_2,\ Ru_2=-u_1\), and consequently \(Re=e\). For \(y=0\) this is impossible. For \(y\ne0\) it requires
\[
                 m=-(2x+1)/y\in\mathbb Z,\qquad Rf=m e-f .
\]
If divisibility fails, reject. Otherwise this is the unique integral candidate; it satisfies \(R^2=1\) and is nonidentity. Neither successful divisibility nor this unique abelianization suffices for the peripheral action.

[Nielsen's rank-two identification](https://zenodo.org/records/2282348) (in the explicit modern formulation [Lee–Xu §2.1, Theorem 2.2(a), physical p. 7](https://arxiv.org/pdf/1812.04237#page=7)) \(\operatorname{Out}(F_2)\cong\operatorname{GL}(2,\mathbb Z)\) via abelianization makes this exactly one outer candidate. Choose an actual basis \(E,F_0\) of the marked free group lifting \(e,f\), using a decomposition of their integral change-of-basis matrix into elementary Nielsen moves from a genuine meridian-cut basis. An explicit lift is
\[
                     \phi(E)=E,\qquad \phi(F_0)=E^m F_0^{-1}.
\]
It is an automorphism and \(\phi^2=\operatorname{Inn}(E^m)\). Thus every possible lift has square inner, and all possible \(\alpha\)'s have the form \(\operatorname{Inn}(h)\phi\). This uses Nielsen's full rank-two theorem, not an assumption that every rank-two matrix identifies a marked automorphism without an inner ambiguity.

## 2. Conjugate the actual subgroup once, then test all four actual oriented classes

Fold the finite based core graphs of the actual \(K\) and \(L=\phi(K)\) in the same marked rose. Trim any dangling base stem to obtain the unbased cores. The subgroups are conjugate if and only if these two finite unbased cores are isomorphic as **labelled** graphs: conjugation changes the base vertex of the same connected Schreier cover, and conversely a labelled core isomorphism preserves the loop group at the corresponding vertices. Test all finite labelled graph isomorphisms. If there are none, reject.

For one such isomorphism, choose a vertex of the \(L\) core and its corresponding vertex in the \(K\) core, with actual based access words \(w_L,w_K\) from their respective old base vertices. The two labelled loop groups at these vertices are \(w_L^{-1}Lw_L\) and \(w_K^{-1}Kw_K\). Their equality gives \(h=w_Kw_L^{-1}\) with \(hLh^{-1}=K\). Form \(\alpha_0=\operatorname{Inn}(h)\phi\). Any other conjugator \(h'\) has \(h'h^{-1}\in N_F(K)=K\), and hence changes the restriction to \(K\) only by an inner automorphism of \(K\). It cannot change the oriented peripheral test.

Now use an actual free basis for \(K\) obtained from a spanning tree of its old **based** core graph. The words \(\alpha_0(p_i)\) and \(p_{\sigma(i)}\) lie in \(K\); read their based loops in that core and convert them by the tree edges to words in that basis. They are conjugate as oriented \(K\)-classes precisely when the cyclically reduced words agree up to cyclic rotation, not inversion. Accept if and only if all four tests pass. The chosen \(\alpha_0\) then meets all the stated algebraic hypotheses. Conversely every possible \(\alpha\) would have had the unique matrix of §1, a core conjugacy as above, and the same action on the four \(K\)-classes, so a rejection is exact.

The marked geodesic-double theorem realizes an accepted \(\alpha_0\) by the correct physical bank involution and supplies its solid-torus quotient. Conversely an actual orientation-preserving locally standard bank swap of the required mark gives such an \(\alpha\) by basing its fundamental-group map via a path in the same invariant \(Q\); its square is inner and its actual coherently oriented rim actions are \(p_i\mapsto p_{\sigma(i)}\). This proves the claimed equivalence only within the supplied marked geometric chart. It is not a claim that the geometric or peripheral test always passes.