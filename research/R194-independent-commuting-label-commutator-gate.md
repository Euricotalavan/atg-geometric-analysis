# R01: a metric inequality for independent commuting labels in the common-kernel cover

**Status:** independently reviewed within the stated hypotheses; no general Poincaré proof or Lean formalization is asserted.

This is a falsifiable restriction on the **measured** Gauss word of a shortest common-kernel geodesic. It differs from the [short translate square](R194-commuting-translate-square-and-guarded-reduction.md): the square there may be contractible when its oriented chosen arcs wrap once, while the particular within-cut square here is a genuine surface-group commutator. No general weak reduction is established.

## Statement

Use the same actual regular cover \(X\to\Sigma\), its shortest noncontractible geodesic \(c\) of length \(L>0\), and notations \(G,C_g,p_s,I(s)\) as in the companion square note. Assume \(s,t\in G\) commute, \(I(s),I(t)\ne0\), their generated subgroup is **not cyclic**, and the four parameters \(p_s,p_{s^{-1}},p_t,p_{t^{-1}}\) on the reference \(c\) are distinct. This holds for the subgroup condition, for example, when \(s=(a,1)\), \(t=(1,b)\) in the full deck product and \(a,b\ne1\).

Cut \(c\) at any unmarked parameter \(o\), and give its complement the usual forward arclength coordinate \(\theta\in(0,L)\), with \(\theta_o(p)=\theta(p)\). Then every such cut satisfies
\[
 \begin{split}
 A(o)={}&|\theta(p_t)-\theta(p_s)|
       +|\theta(p_s)-\theta(p_{t^{-1}})|\\
       &+|\theta(p_{t^{-1}})-\theta(p_{s^{-1}})|
       +|\theta(p_{s^{-1}})-\theta(p_t)|\ >\ L .
 \end{split}
\tag{1}
\]
This is strict, not merely a consequence of a total span bound. The parameters and lengths are measured in the one actual native \(c\), not tunable abstract ribbon weights.

In particular, for an interleaving pair, **all four** cyclic gaps between these visits are strictly shorter than \(L/2\). If the chords do not interleave, list the visits in cyclic order as the two \(s\) visits followed by the two \(t\) visits, with successive positively measured gaps \(a,b,c_0,d\) (so \(a\) and \(c_0\) are the gaps between same-type adjacent visits). Then
\[
          a<L/2,\qquad c_0<L/2,\qquad
          a+c_0+2\min(b,d)>L/2 .
\tag{2}
\]
No orientation choice about which \(s\)-visit is listed first affects these constraints.

## Proof and where quotient independence enters

All connecting arcs in this proof are in the fixed lifted circle or a literal deck translate. From \(o\) define an actual path \(P_s:o\to s o\) in \(X\): follow \(c\) forward from \(o\) to \(p_s\), then follow \(C_s\) along the \(s\)-translate of the reverse forward arc \(o\to p_{s^{-1}}\). The change of support occurs at \(p_s=s p_{s^{-1}}\). Both forward arc parametrizations are in the chosen cut interval. Similarly define \(P_t\); the path \(P_{s^{-1}}\) constructed by the same convention is \(s^{-1}\overline{P_s}\), where the bar reverses the path; the analogous identity holds for \(t\).

The projections of \(P_s,P_t\) are actual based surface loops \(S,T\in\Pi=\pi_1(\Sigma)\) with deck labels \(s,t\) (using the same convention for successive left deck charts throughout). The surface commutator \([S,T]\) is nontrivial. In a closed hyperbolic surface group every nonidentity element has cyclic centralizer: its hyperbolic axis is preserved, a commuting orientation-preserving motion cannot swap the two axis endpoints, and the resulting subgroup of translations is discrete by proper discontinuity and has trivial kernel. Thus two commuting nontrivial \(S,T\) would generate a cyclic subgroup and so would their images \(s,t\), contrary to the hypothesis. This is the inference that requires **noncyclic quotient independence**, beyond simple commutation of deck elements.

Because \(s,t\) commute, the actual lifted path product
\[
                  P_s\;\cdot sP_t\;\cdot stP_{s^{-1}}\;\cdot tP_{t^{-1}}
\]
is closed in \(X\). It projects to \([S,T]\), hence is noncontractible in \(X\). Cancel the adjacent forward/backward interval portions through each of the four translated basepoints. At the cyclic basepoint this is cancellation in the free homotopy class (equivalently shift the start to one corner). The resulting path uses \(C_1,C_s,C_{st},C_t\) cyclically, with the interval arcs between their native endpoints as in the preceding square lemma, but now **always the arcs avoiding the cut**, rather than all-forward arcs. Their total length is exactly (1), since reordering the arc list simply gives the four edges of the reference itinerary \(p_t,p_s,p_{t^{-1}},p_{s^{-1}},p_t\). The four strict reference parameters ensure every arc has positive length, and the successive translates meet transversely. At least one corner can therefore be rounded strictly shorter in the same free homotopy class. If \(A(o)\le L\), that would be a shorter noncontractible loop in \(X\), impossible. This proves (1) even if additional translates pass through these sites: the argument only needs the selected four arcs and their noncontractible class, not simplicity of the entire square.

If the visit pairs interleave, the reference itinerary is a once-around cyclic order in one orientation. For a cut inside a cyclic gap of length \(\ell\), three itinerary edges use their corresponding direct gap while the fourth uses the complement of its chosen gap. Hence \(A(o)=2(L-\ell)\). Equation (1) gives \(\ell<L/2\). If they do not interleave, the itinerary is the four-edge complete bipartite graph between the two \(s\)-visits and the two \(t\)-visits. In the cut line coordinate its total absolute edge length can be computed directly. A cut in \(a\) or \(c_0\) places its two same-type endpoints at the extremes, giving respectively \(2(L-a)\) or \(2(L-c_0)\). A cut in \(b\) or \(d\) places the two groups as consecutive blocks in the real interval, giving respectively \(2(a+c_0+2d)\) or \(2(a+c_0+2b)\). Equation (1) gives exactly (2).

The ambient three-manifold's trivial \(\pi_1\) is used by the common-kernel foundation to guarantee the full deck product (and its nontrivial kernel), and thereby results such as independence of nonzero pure labels **if they occur**. The metric inequality itself is valid in other regular covers with the stated independent commuting labels. It does not assume that either projection kernel contains a simple circle, or that any separating sphere bounds a ball. There is not yet a deduction here that some suitable support labels occur, that their measured gaps violate (1), or that one can vary the metric to force such a violation.
