# Actual pants books with at most two feet per binding have at most one simply connected pair type

Fix one real \(P\times I\) page over a pair of pants and attach actual solid-torus bindings along any subset of its three actual vertical annuli, allowing several supplied feet on the same binding. Each binding foot is an essential primitive slope neighborhood on its true torus, with arbitrary allowed signs and windings. Assume the actual total \(X\) is orientable and its boundary is connected; the boundary is then genus two by the genuine annular Euler calculation. Fix any real relative split of this parent with its original oriented positive level and bank names. If no binding receives all three feet, the simply connected genus-two handlebody caps yield **at most one simultaneous oriented named original pair type**. If one binding receives all three feet, existence even of an integral homology sphere cap forces its actual winding to have absolute value one and the three core signs not all to agree. No simply connected classification of that remaining branch is asserted.

## 1. Distinct bindings and the genuine repeated-pair case

If every binding receives one foot, the [actual distinct-binding book quotient](poincare-r03-an-actual-pants-book-with-distinct-solid-torus-bindings-has-a-genus-two-ball-quotient.md) recognizes simply connected caps as standard. Otherwise one binding \(W\) receives exactly two feet, and the third page port is either unused or attached to one distinct actual solid torus \(V\). Orient the three genuine pants boundary loops \(x,y,d\) as induced by the oriented page; with suitable actual based paths \(x,y\) generate the page group and \(d=(xy)^{-1}\) up to conjugacy. Let \(s_1,s_2\in\{1,-1\}\) be the first two attaching signs in the common oriented boundary slope of \(W\), with its signed core winding \(n\). If \(s_1=s_2\), the [coherently repeated true-book quotient](poincare-r03-a-coherently-repeated-binding-in-an-actual-pants-book-still-gives-a-genus-two-ball-quotient.md) gives the same standard conclusion for all simply connected caps.

Now take \(s_2=-s_1\), and temporarily omit the optional distinct third binding. Choose one true annular edge in the graph of spaces as the tree edge, and the other joining annulus gives a stable letter \(z\). The actual graph van Kampen presentation is
\[
 \pi_1(X_2)=\langle x,y,t,z\mid x=t^{s_1n},\ y=z^{-1}t^{s_2n}z\rangle
             \cong F(t,z),
\]
where \(t\) is the genuine solid-torus core. This is van Kampen with honest annular collars and does not assume the edge maps inject (it works also for \(n=0\)). The two page generators are eliminated, not given extra relations. The same argument works when no third binding was attached in the original parent.

If the third port does attach to \(V\), put \(m\) for its signed winding and \(u\) for its actual core. In the abelianization of \(X_2\) the class \([d]=-(s_1+s_2)n[t]\) vanishes because the first two signs are opposite. The actual remaining annular relation adds \(m[u]=0\), independent of the free classes \([t],[z]\); there is no new stable letter, since the new binding is a leaf. Thus \(H_1(X)=\mathbb Z^2\oplus \mathbb Z/m\mathbb Z\), with the last term \(\mathbb Z\) at \(m=0\). Any integral homology sphere cap forces \(H_1(X)\) to be free of rank two by the actual boundary Mayer–Vietoris isomorphism, so \(|m|=1\). In this case the third binding is literally a product collar on its annular foot: a torus meridian-preserving twist gives the longitude model of its genuine unit-slope strip, as in the [integral binding-graph cap test](poincare-r03-an-actual-solid-torus-binding-graph-has-an-exact-integral-homology-sphere-cap-test.md). It absorbs without changing the homeomorphism type of \(X_2\). In particular \(\pi_1(X)\) is again a free group.

In each surviving opposite-sign case the actual closed genus-two boundary group cannot embed into that free group: its closed surface group is not free (it is aspherical with \(H_2=\mathbb Z\)), whereas every subgroup of a free group is free. The Loop Theorem gives a genuine compressing disk in the actual \(X\). The [boundary-compressible genus-two parent theorem](poincare-r03-every-fixed-actual-boundary-compressible-genus-two-parent-has-at-most-one-simply-connected-original-pair-type.md) therefore gives at most one named original simply connected pair type on the **supplied** original level. This argument does not use an unmarked alternate splitting, and it makes no claim that there is such a cap. In the orientation-compatible ball-quotient cases the named statement is Waldhausen on the already recognized standard \(S^3\).

## 2. The exact necessary homology reduction for three feet on one binding

Suppose all three actual pants feet attach to the same \(W\), with common primitive slope and true signed winding \(n\). Use \(s_i\in\{1,-1\}\) for the three signs relative to its chosen slope orientation. In the actual generator basis \([x],[y],[t]\), the three signed graph-of-spaces relations are the rows
\[
 R=
 \begin{pmatrix}
 s_1&0&-n\\
 0&s_2&-n\\
 -s_3&-s_3&-n
 \end{pmatrix};
\qquad
 \det R=-n(s_1s_2+s_1s_3+s_2s_3).
\]
The graph contributes two independent free stable classes, and an actual homology sphere cap requires the square row map to be injective with primitive image by the [same genuine graph cap test](poincare-r03-an-actual-solid-torus-binding-graph-has-an-exact-integral-homology-sphere-cap-test.md). Equivalently \(|\det R|=1\). The sign sum is \(3\) if all signs agree, and \(-1\) if they do not. Thus only mixed signs with \(|n|=1\) can pass; they do pass the homology criterion, which is not a simple-connectivity test. The one-pants book result leaves precisely this possible three-foot homology branch untreated and does not purport to apply to a different actual book of pages.
