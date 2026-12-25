# A positive integral lens-plus-non-L-space surgery on an integral L-space forces non-L-space at every positive rational slope

Let \(Y\) be an oriented integral homology sphere L-space, \(K\subset Y\) an actual knot, and \((\mu,\lambda)\) its preferred basis. Work throughout over \(\mathbb F_2\). Suppose an actual positive integer surgery of coefficient \(p\ge2\) satisfies
\[
                     Y_p(K)\cong L(p,h)\# X
\]
as oriented manifolds, where \(L(p,h)\) is an actual lens summand of order \(p\) (no orientation or parameter restriction), and \(X\) is an integral homology sphere with \(HF^+_{\rm red}(X)\ne0\). Then
\[
       \sum_{s\in\mathbb Z}\dim A_s^{\rm red}(K)>0,\qquad
       \dim HF^+_{\rm red}\bigl(Y_{a/b}(K)\bigr)\ge b
            \quad\text{for every reduced }a/b>0,\ a,b>0 .
\]
In particular the given knot cannot have any positive nonmeridional L-space slope. This graded cone conclusion generalizes the [actual order-three equal-module theorem](poincare-r03-equal-actual-order-three-connected-sum-floer-rows-force-a-reduced-source-without-a-three-product-hypothesis.md) and does not require the actual original finite or any geometry of \(X\). It says nothing about negative surgery except after reversing the entire orientation and applying the same signed hypotheses.

## 1. Two equal reduced rows forbid the pure-tower source

Write \(V_s,H_s\) for the true vertical and horizontal tower exponents of \(CFK^\infty(Y,K)\). For the IHS L-space source they satisfy \(V_s\ge V_{s+1}\ge0\), \(V_s=0\) for \(s\gg0\), and \(H_s=V_{-s}=V_s+s\). These are the actual two filtration projections, symmetry after swapping and translating their axes, and the unshifted degree comparison proved for a general IHS L-space in the actual graded three-row argument. In particular the other end exponents grow in their respective directions. Such exponents and the rational surgery cone apply to the actual nullhomologous knot by [Ozsváth–Szabó Theorem 1.1, physical p. 3](https://msp.org/agt/2011/11-1/agt-v11-n1-p01-p.pdf#page=3). 

Suppose all reduced source quotients were zero. The entire homology cone for the specified \(p\)-surgery is then the pure-tower map, onto by [Gainullin Lemma 12, physical p. 9](https://arxiv.org/pdf/1411.1275#page=9), so its row homology is its kernel. The hypotheses of the tower kernel computation of [Gainullin Lemma 13 and Corollary 14, physical pp. 9–11](https://arxiv.org/pdf/1411.1275#page=10) involve only these exponents and the actual homogeneous grading shifts. In particular the relative grades below are unchanged for an IHS L-space source: the common absolute source shift affects all source and output towers in a fixed row by the same amount, and the displayed recursion is relative to its distinguished tower bottom. No \(S^3\)-source absolute correction-term formula is needed.

Let \(D_i=d(Y_p(K),i)\) be the actual row correction term. In the given connected sum, every spin-c structure on the lens has a single free \(HF^-\) generator. Since \(X\) has exactly one spin-c structure, the connected-sum formula for \(HF^-\) is just tensoring with that free tower (no Tor terms), and its grading shift is exactly the lens contribution to the correction term, up to the common minus convention. Passing to plus reduced homology by the \(HF^-\to HF^\infty\to HF^+\) exact sequence therefore makes **all** the actual reduced surgery rows isomorphic as graded \(\mathbb F_2[U]\)-modules relative to their own \(D_i\), with common nonzero module \(HF_{\rm red}^+(X)\) relative to \(d(X)\). This does not require recognizing how the surgery indices permute the lens spin-c structures.

Consider the actual integer cone rows \(i=0,1\), with source filtration indices \(s=i+pj\), \(j\in\mathbb Z\). For \(i=0\) and \(i=1\), the tower in the \(j=0\) position is the distinguished infinite tower in Gainullin's first case, because respectively \(V_0\ge H_{-p}\) and \(V_1\ge H_{1-p}=V_{p-1}\). The latter holds also for \(p=2\) as equality, and ties use the explicit \(a_0\ge b_{-1}\) convention. The finite summands in the reduced modules on the negative and positive tails, respectively, have lengths
\[
\begin{array}{c|cc}
 i=0&V_{pn}&V_{pn}\\
 i=1&V_{pn-1}&V_{pn+1}
\end{array}\qquad(n\ge1).
\]
Here a positive length \(l\) is the usual cyclic truncated \(U\)-module of dimension \(l\). These are the entire reduced rows because all source pieces were supposed to vanish. Equality of the actual modules forces equality of the sorted lists of their nilpotent Jordan block lengths, padded by zeros. By monotonicity they are already sorted as
\[
 (V_p,V_p,V_{2p},V_{2p},\ldots),\qquad
 (V_{p-1},V_{p+1},V_{2p-1},V_{2p+1},\ldots).
\]
Hence \(V_{pn-1}=V_{pn}=V_{pn+1}\) for all \(n\ge1\). If \(p=2\), these plateaux overlap end-to-end, so all \(V_s\) for \(s\ge1\) are equal and thus zero by eventual vanishing. Row zero would have zero reduced module, contradicting the hypothesis on \(X\). This treats the equality case of the tower selection explicitly.

For \(p\ge3\) put \(L=V_{p-1}=V_p=V_{p+1}\); \(L>0\) since otherwise the entire finite part of row zero vanishes. The exact grade recursion of Gainullin, relative to its own \(d_0^\pm=D_i\), is
\[
\begin{split}
 d_{n+1}^- -d_n^- &=2(V_{i-pn}-H_{i-p(n+1)}),\\
 d_{n+1}^+ -d_n^+ &=2(H_{i+pn}-V_{i+p(n+1)}).
\end{split}
\]
A nonzero finite length \(l\) block has grades from its bottom in successive upward steps of two, \(0,2,\ldots,2(l-1)\). For row zero both first blocks are at relative bottom grade \(2(V_0-L)\). All later increments are strictly positive, because for every \(n\ge1\)
\[
 V_{-pn}-H_{-p(n+1)}=V_{pn}+pn-V_{p(n+1)}\ge pn,
 \qquad H_{pn}-V_{p(n+1)}\ge pn .
\]
Thus its least relative reduced degree has multiplicity two. For row one the first negative bottom is \(2(V_1-L)\); the first positive one is \(2(V_1+1-L)\), strictly higher. Both later sequences have strictly positive increments: at \(n\ge1\) the corresponding differences are
\[
 V_{pn-1}+pn-1-V_{p(n+1)-1}\ge pn-1,\qquad
 V_{pn+1}+pn+1-V_{p(n+1)+1}\ge pn+1.
\]
So its least relative reduced degree is \(2(V_1-L)\) of multiplicity one. If \(V_0\ne V_1\), the least grades already differ; if they agree, the multiplicities differ. Either contradicts the actual relative graded module equality. This proves some \(A_s^{\rm red}\) is nonzero for every \(p\ge2\), without determining any absolute sign of the lens space or comparing the correction terms of different source orientations.

## 2. All positive rational slopes, and a separately scoped actual odd-chart consequence

For a positive reduced fraction \(a/b\), the cone projection used in the [actual positive rational rank argument](poincare-r03-the-actual-finite-original-three-product-restoring-knot-has-only-its-meridian-as-a-finite-group-slope.md#1-the-complete-marked-positive-rational-cone-cannot-lose-the-nonzero-reduced-source) is an algebraic argument on the actual one-tower IHS L-space source and applies verbatim here. In each actual row \(k\equiv i\bmod a\), \(A_{\lfloor k/b\rfloor}^+\) maps to the \(B\) entries at \(k,k+a\). Its tower-only sum map is onto (positive ends as in Lemma 12). Any reduced-source tuple lifts to the full kernel, by cancelling the output of a lift using pure-tower surjectivity. The \(U\)-divisible filled tower maps to zero in the finite \(U\)-nilpotent reduced source sum. The filled reduced quotient therefore surjects onto that sum, over all actual filled spin-c rows. Each reduced source quotient occurs exactly \(b\) times by the floor-index range. Thus
\[
            \dim HF^+_{\rm red}(Y_{a/b}(K))
                      \ \ge\ b\sum_s\dim A_s^{\rm red}(K)\ \ge\ b .
\]
This proves the portable assertion with the same preferred meridian/longitude sign throughout.

For a genuine exceptional odd opposite-lid \(P(p,p-1)\), \(p\ge3\) odd, with unit opposite charge and old \(S\) injected, suppose the actual finite original is the known Poincaré sphere and the actual \(X_H\) is independently known non-L-space over \(\mathbb F_2\). (For \(p=3\) these were actually established without an action; we make no unconditional non-L-space assumption for larger odd \(p\).) The physical four-rim theorem gives the actual old restoring \(R_\rho\) in this original with oriented reducing slope \(+p\) after one whole orientation reversal if needed, and the actual \(L_p\# X_H\) target. The [true odd unit interface-injected drill](poincare-r03-every-actual-interface-injected-unit-exceptional-odd-opposite-lid-drill-is-hyperbolic.md) gives this very cusp hyperbolic. The genuine restoring involution and known base sphere of the [actual unconditional odd band theorem](poincare-r03-the-actual-exceptional-odd-opposite-lid-restoring-core-has-an-unconditional-hyperelliptic-band-quotient.md) persist at every primitive fill. Any alternative finite slope has distance one from the genuinely reducible slope by [Boyer–Gordon–Zhang Theorem 1, physical p. 2](https://arxiv.org/pdf/0710.3786#page=2), so outside the original meridian it is \(a/b=p\pm1/b>0\) with \(b>0\) in this actual orientation. The [genuine finite link-cover spherical implication](poincare-r03-every-nonmeridional-filling-of-the-actual-swapped-knot-in-an-integral-homology-l-space-has-infinite-group.md#2-finite-group-of-a-genuine-link-double-cover-forces-spherical-geometry) makes it an L-space, contrary to the portable bound. Thus in precisely this supplied odd-chart situation with the extra verified non-L-space opposite, the actual old restoring core has only its original finite meridian. This is a conditional chart corollary, not a universal original-recognition or finite-slope theorem for arbitrary exteriors.
