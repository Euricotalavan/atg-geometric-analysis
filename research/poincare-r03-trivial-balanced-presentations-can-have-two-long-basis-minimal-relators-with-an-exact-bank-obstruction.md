# Trivial balanced presentations can have two long basis-minimal relators with an exact bank obstruction

Let \(F=F(x,y)\) and write \(X=x^{-1}\), \(Y=y^{-1}\). For any \(n,m\ge1\) the presentation with relators
\[
          r=x(xyXY)^n,\qquad s=y^2r^{-m}Y r^m
\]
is balanced, presents the trivial group, and has the identity matrix of relator abelianizations in the displayed basis. Nevertheless its two prescribed relators have minimum cyclic lengths \(4n+1\) and \(2m(4n+1)+1\), respectively, even when minimizing each over all free bases. Moreover the pair is **not** realizable as two disjoint simple closed curves on the boundary of an actual genus-two handlebody, in any marking. Its weighted Whitehead graph is planar; the obstruction uses the genuine paired-bank continuation order.

Thus triviality of an abstract balanced presentation, even with its abelianization already normalized, does not force a short member of a prescribed relator list. These are not counterexamples to finding a short actual meridian in a simply connected Heegaard gluing, nor to optimizing by actual disk slides.

## 1. True cyclic words and absolute free-basis minima

Killing \(r\) makes \(s\) equal to \(y\). Killing \(y\) then makes \(r\) equal to \(x\), so the presentation has trivial group. On abelianization the conjugate portion of \(s\) has exponent contribution zero from the two powers of \(r\), and the net \(y\) exponent is one; \(r\) abelianizes to \(x\).

The displayed \(r\) is cyclically reduced. In \(s\) there is no interior free cancellation, and at the cyclic join precisely one \(y,Y\) pair cancels. Write its cyclic representative as \(y r^{-m}Y\widehat{r^m}\), where the hat deletes the terminal \(Y\) of \(r^m\). Its new cyclic seam is \(Xy\) and does not cancel. In the Whitehead graph use the convention that a cyclic pair \(uv\) contributes an edge from \(u^{-1}\) to \(v\), including the cyclic closing pair. For \(r\) this gives the four \(K_{2,2}\) edges linking \(\{x,X\}\) to \(\{y,Y\}\), each of weight \(n\), and an extra \(x\)--\(X\) unit edge. For the cyclic representative of \(s\), start with the combined graphs of the cyclic words \(r^{-m},r^m\). The two joins \(Xy,Yx\) and the final \(XY\) in \(r^m\) are replaced by \(yy,XY,Yx,Xy\); the sole new edge is the unit \(y\)--\(Y\). Thus the four cross-bundles have weight \(2mn\), the \(x\)--\(X\) bundle weight \(2m\), and the \(y\)--\(Y\) bundle weight one.

For either graph a cut separating a multiplier from its inverse crosses two of the four equal cross-bundles, and also crosses that multiplier's same-generator bundle if present, giving at least its full degree. The [Whitehead move cut formula, Kapovich–Schupp–Shpilrain, Lemma 4.7, printed p.126](https://msp.org/pjm/2006/223-1/pjm-v223-n1-p06-s.pdf#page=15) shows no reducing move. [Whitehead's length reduction, Proposition 1.2, printed p.115](https://msp.org/pjm/2006/223-1/pjm-v223-n1-p06-s.pdf#page=4) now gives the absolute free-basis minima stated. In particular the tuple is also simultaneously minimum for the sum of cyclic lengths.

## 2. The true paired-bank order is impossible

Suppose the pair were realized by disjoint actual simple curves. By [Zieschang's actual minimum-word realization theorem, Theorem 1, printed p.231](https://www.mathnet.ru/php/getFT.phtml?jrnid=sm&option_lang=eng&paperid=4303&what=fullt#page=2), the simultaneously minimal tuple in §1 is realizable as the literal cyclic crossing words of two disjoint simple curves in a true complete disk cut of a genus-two handlebody. His simple-system formulation permits one simultaneous free-group automorphism and the individual cyclic starting conjugations. Orient and cyclically start the two curves to read \(r\) and the stated cyclic \(s\); these choices do not change the geometric bank identification. Collapsing the four true disk spots of the cut sphere to vertices gives an embedding of the turn multigraph just computed, with its four genuine banks \(x,X,y,Y\).

In any planar embedding of this multigraph every bundle of parallel edges to one other spot is consecutive in cyclic order around its spot. Indeed fix a pair \(v,w\) of vertices. The complementary regions of their parallel-edge subgraph on the sphere are the sectors between successive parallel edges. The other two vertices belong to the same such region because they are connected to each other by an edge disjoint from this subgraph (the underlying simple graph is \(K_4\)). Every edge from \(v\) or \(w\) to a different vertex must therefore be in that region. All parallel edges of the bundle are consequently uninterrupted on the complementary cyclic interval. This also covers a singleton bundle.

Each occurrence of \(x^{\pm1}\) pairs one end at the \(x\) bank with one end at the \(X\) bank by the **same genuine disk crossing**. With letters \(uv\ell\) consecutive, an occurrence \(v=x\) therefore gives destination labels \((u^{-1},\ell)\) at the \(x,X\) banks, respectively; an occurrence \(v=X\) gives \((\ell,u^{-1})\). The resulting counts for the actual cyclic words together are
\[
 \begin{array}{c|rrr}
 \text{destination from }x\,\backslash\,\text{destination from }X
   &x&y&Y\\ \hline
 X&0&2m+1&0\\
 y&2m&(2m+1)(n-1)&1\\
 Y&1&0&(2m+1)n-1
 \end{array}
\]
For instance, in \(r\), the initial extra \(x\) contributes \((y,x)\), the first commutator \(x\) contributes \((X,y)\), the other commutator \(x\)'s contribute \((y,y)\), and every \(X\) contributes \((Y,Y)\). In the \(r^{-m}\) block of cyclic \(s\), each internal \(x\) contributes \((Y,Y)\), each last commutator \(X\) followed by the extra \(X\) contributes \((X,y)\), and the other commutator \(X\)'s give \((y,y)\). The extra terminal \(X\) of each inverse copy contributes \((y,x)\) at the next copy or \((Y,x)\) at the middle \(Y\). In the forward block the counts are those in \(r\) repeated \(m\) times, except that its final \(X\) sees the initial cyclic \(y\) instead of the deleted \(Y\), replacing the last \((Y,Y)\) by \((y,Y)\). This proves the table, including \(n=1\).

The true pairing across the two actual disk banks identifies their circular orders, possibly reversing the direction. Hence the above pairs must have a single common circular order on the crossings in which each fixed first-coordinate class is contiguous and each fixed second-coordinate class is also contiguous. Delete every pair whose second coordinate is \(y\) except one from the first row. The deletions preserve the contiguous-block property. Starting just after that unique retained token gives two consecutive first-coordinate blocks, the \(y\) row and the \(Y\) row in some order. Each contains both second-coordinate labels \(x,Y\), so together the two linear blocks have at least two internal switches of the second label. But each of \(x,Y\) must occupy one contiguous second-coordinate block, and neither can wrap through the unique \(y\) token. There can therefore be only one linear switch, a contradiction. This checks both circular directions and every possible order inside the bundles. The argument uses the physical disk-bank identification, not only planarity of an abstract Whitehead graph.
