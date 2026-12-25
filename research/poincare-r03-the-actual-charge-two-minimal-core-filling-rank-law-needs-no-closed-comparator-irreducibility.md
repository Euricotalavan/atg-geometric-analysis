# The actual charge-two minimal core filling rank law needs no closed-comparator irreducibility

Let \(X\) be the supplied compact connected orientable irreducible 3-manifold with one incompressible boundary torus and \(H_1(X;\mathbb Z)=\mathbb Z\). Keep its genuine primitive degree-two filling slope \(f\), actual comparison \(L=X(f)\) and its actual dual core \(J\), with \(\dim KHI(L,J)=2\). **No irreducibility assumption is made on the closed \(L\)**. Let \(g\ge1\) be the actual minimum preferred genus and the genuine fibration genus given by the charge-two theorem.

Then the [odd-distance law](poincare-r03-a-genuine-charge-two-minimal-core-with-irreducible-comparator-has-exact-odd-distance-filling-ranks.md) and its [actual Farey both-bundle extension](poincare-r03-the-genuine-charge-two-minimal-core-odd-distance-law-forces-both-bundle-ranks-at-all-positive-distances.md) apply without that extra assumption: for every actual primitive positive-distance slope \(\xi\), every bundle has rank exactly
\[
                 \max\{|[\xi]|,(2g-1)\Delta(f,\xi)\}.
\]
The true preferred zero has both bundle ranks \(4g-2\); the genuine comparator itself has unmarked rank two, and its possible second bundle has the bounds \(2\le\dim I^\#(L,\omega)\le4g-2\). In particular every actual degree-one filling has rank \((2g-1)\Delta(f,\xi)\); a rank-one degree-one filling necessarily has genus one and distance one.

The point of this proof is to replace the graded connected-sum theorem (whose written hypotheses restrict closed ambients) by the **ungraded** product-annulus excision and an integral Alexander-module calculation. No extension of that graded theorem's stated hypotheses, or use of an arbitrary closure grading identification, is required.

## 1. Keep the true surgery conversion and compute its actual cyclic cover

The earlier odd-distance proof's §1 gives a genuine marked rational-to-integer conversion for any supplied odd-distance slope \(v=\Delta(\xi,f)>1\). It uses only the actual exterior \(X\), the true meridian and framing of \(J\), and the actual genus-one auxiliary lens gluing of order \(v\) with core \(J_2\) having solid-torus exterior \(X_2\). Its true connected-sum knot has exterior \(X_\#\) obtained by gluing these two complements along their actual meridional annuli (equivalently the genuinely marked pants product). The chosen integer surgery on the real sum core gives exactly \(X(\xi)\) by the actual solid-torus meridian transport. Its knot exterior is irreducible by the genuine annulus injection, independent of whether the closed \(L\) is irreducible. All those geometric and homology steps remain unchanged.

Use the primitive degree homomorphism \(\phi_\#\) of \(H_1(X_\#)=\mathbb Z\), which on \(X\) is \(v\phi_X\), on \(X_2\) is \(2\phi_2\), and on the actual common annulus core has degree \(2v\). These coefficients follow from the true annulus relation \(2w_1=vw_2\) and odd \(v\). In particular the sum-knot meridian has degree \(2v\). Let \(\widetilde X_\#\) be the genuine corresponding infinite cyclic cover, with deck operation \(t\). Cut along all the lifts of the actual common annulus and keep their actual product collars, giving a graph of spaces. There are \(v\) components over \(X\), each the infinite cyclic cover of \(X\) for its primitive degree, \(2\) components over \(X_2\), each the infinite cyclic cover of the solid torus (contractible), and \(2v\) annulus lifts, each contractible. This follows directly from the cosets in \(\mathbb Z\) of the actual degree subgroups \(v\mathbb Z,2\mathbb Z,2v\mathbb Z\); the annulus is a genuine injection, and its core has nonzero degree. The actual incidence graph \(\mathcal G\) is connected: its vertices and edges are the indicated cosets, with the two incidence maps the reductions modulo \(v\) and \(2\), up to fixed shifts of the vertex labels. Since \(v\) is odd the two residues together are a bijective label modulo \(2v\). Thus it is the genuine complete bipartite graph \(K_{v,2}\), with deck permutations cycling the respective coset sets.

The [actual charge-two bundle theorem](poincare-r03-an-actual-charge-two-knot-instanton-minimal-outward-branch-is-rationally-fibred.md) gives the actual connected fibre \(F\) of \(X\) and
\[
                  \Delta_X(T)\doteq \frac{1+T^{2g+1}}{1+T}.
\]
Its true primitive cyclic cover has \(H_1\) free abelian of rank \(2g\), with deck characteristic polynomial \(\Delta_X(T)\) taken monic. The graph-of-spaces Mayer--Vietoris sequence now gives a deck-equivariant short exact sequence
\[
     0\longrightarrow\bigoplus_{i=0}^{v-1}H_1(\widetilde X_i;\mathbb Z)
       \longrightarrow H_1(\widetilde X_\#;\mathbb Z)
       \longrightarrow H_1(\mathcal G;\mathbb Z)\longrightarrow0,
\]
since every actual edge-cover \(H_1\) and every solid-torus-cover \(H_1\) vanish. The old \(v\) summands are cyclically permuted by the deck generator, and its \(v\)-th power on each is the true original deck operation of \(\widetilde X\), up to inverse character convention (the polynomial is reciprocal). Hence the determinant of \(tI\) minus that action on their direct sum is \(\Delta_X(t^v)\); one may use a cyclic block companion matrix, choosing the bases of consecutive summands by translating the first.

The graph incidence sequence simultaneously gives the determinant on \(H_1(\mathcal G)\):
\[
       \Delta_{\mathcal G}(t)=
       \frac{(t^{2v}-1)(t-1)}{(t^v-1)(t^2-1)} .
\]
Indeed the permutation on graph 1-cells is one \(2v\)-cycle, that on graph 0-cells is one \(v\)-cycle and one 2-cycle, and the connected graph \(H_0\) has the trivial action. Deck translations preserve the edge direction from the \(X\)-side to the \(X_2\)-side, so no edge permutation sign enters its representation. This uses incidence of the actual annulus lifts, not a choice of abstract free-product factors independent of the meridians.

Both groups at the ends of the cover homology short exact sequence are finite-rank free abelian, so the middle group is also finite-rank free abelian and its characteristic determinant is the product of the two determinants. For a cyclic-cover module with finitely generated free abelian underlying group, its deck integral automorphism \(A\) gives the integral Laurent presentation \(tI-A\) using a true integral basis; its order therefore is this characteristic determinant up to a Laurent unit. Consequently the genuine sum exterior Alexander polynomial is exactly
\[
   \Delta_{X_\#}(t)\doteq
       \frac{1+t^{(2g+1)v}}{1+t^v}
       \frac{(t^{2v}-1)(t-1)}{(t^v-1)(t^2-1)}.
\]
There is no undetermined rational scalar: this is the integral module determinant just computed.

## 2. Deduce all grades without a graded connected-sum theorem

Apply the ungraded sutured product-annulus excision to the actual meridional annulus of the sum exterior. [Li--Ye II, §3.1, equation (3.1), physical p.19](https://arxiv.org/pdf/2209.11018#page=19) explicitly starts with arbitrary connected sums of knots; this equality is the instanton version of KM's Proposition 6.7 and does not impose irreducibility of either closed ambient. It gives
\[
      \dim KHI(L\#L_2,J\#J_2)
         =\dim KHI(L,J)\cdot \dim KHI(L_2,J_2)
         =2v,
\]
using the actual lens core of order \(v\) and its rank \(v\) (their Lemma 3.2). This holds for the very sum exterior and its actual two meridional sutures, not for a chosen substitute.

Use the primary Euler characteristic identity [Li--Ye, *Instanton Floer homology, sutures, and Euler characteristics*, Theorem 1.6, physical p.4](https://arxiv.org/pdf/2101.05169v3#page=4), which applies to a knot exterior of first Betti number one, with the variable from its H1 generator and the factor from the actual meridian's class. The sum exterior here has integral \(H_1=\mathbb Z\), and that actual meridian has degree \(2v\). In the primitive surface grading (up to affine translation/sign) the meridional KHI Euler polynomial is therefore
\[
 \begin{split}
      \chi_{\rm gr}KHI(L\#L_2,J\#J_2)
       &\doteq \Delta_{X_\#}(t)\,\frac{t^{2v}-1}{t-1}\\
       &\doteq(1+t^{(2g+1)v})(1+t^2+\cdots+t^{2(v-1)}).
 \end{split}
\]
The first equality is the actual Euler identity, so it uses the same primitive meridional grading as the surgery formula, not an auxiliary guessed split grading. The second is the integral identity \(t^{2v}-1=(t^v-1)(t^v+1)\). As \(v\) is odd, the two support blocks have opposite parity and are disjoint. Thus the polynomial has exactly \(2v\) coefficients of the same sign and absolute value one, and all other coefficients vanish. The total ungraded dimension already equals \(2v\), while each grade dimension is at least the absolute value of its Euler coefficient. Equality of total sums forces each listed grade to contain exactly one line and every other grade to vanish. This is not a rank inference from an Alexander polynomial alone: it crucially uses the genuine independent ungraded annular excision equality.

These are exactly the two actual support blocks used by the prior odd-distance cone proof, now established without the irreducibility restriction on the closed comparator, and without applying a graded Künneth theorem outside its hypotheses. The primary rationally null-homologous integer surgery theorem still applies to the actual sum-knot exterior because that exterior is irreducible by §1. Its \(2v\) residue lines and genuine marked shift are unchanged. The odd-distance graph calculation therefore gives precisely the asserted rank for all actual positive odd distances, including \(v=1\) by the distance-one proof. The even-distance Farey argument uses only that exact odd-distance law and the genuine exterior's actual mod-two boundary maps; it too remains unchanged. The preferred-zero and degree-one statements follow as in that theorem. No new assertion about a finite group or recognition of the closed \(L\) was needed.