# A standard-\(S^3\) genus-one surface with a unit diagonal but no standard diagonal filling

There is a genuine genus-one Seifert surface \(Q\) for a nontrivial knot \(t\) in actual standard \(S^3\) whose capped torus in its actual longitudinal zero surgery admits a unit diagonal homology slope, but **no** standard-sphere diagonal filling. The unique unoriented unit slope has a nontrivial physical knot representative on \(Q\). This is about the specific actual surface constructed here, not all genus-one Seifert surfaces for its boundary knot.

## 1. Local knotting of the actual ribbon without changing the Seifert matrix

Use an actual standard genus-one surface \(Q_0\) of \(P(1,1,3)\), with the convention and true matrix formula of [Balm–Friedl–Kalfagianni–Powell, *Cosmetic crossings and Seifert matrices*, printed p. 251](https://users.math.msu.edu/users/kalfagia/BFKPgenus.pdf#page=15). Its genuine matrix is
\[
                         V=\begin{pmatrix}1&1\\0&2\end{pmatrix}.
\]
Let \(a,b\) be the corresponding oriented integral basis of the actual once-holed torus, represented by embedded curves intersecting transversely once. Choose a small embedded ball \(B\) meeting the true surface in only a ribbon rectangle around a short arc of \(a\), disjoint from \(b\), its positive push-off, and the intersection point. Such a ball is obtained in a normal surface chart at a point of \(a\setminus b\).

Replace this genuine ribbon rectangle by a thin embedded ribbon on the same two attaching intervals in \(B\), whose core is the original proper arc locally knotted by a trefoil. Concretely take a trefoil with a small unknotted subarc removed in its own marked ball, match the two endpoints and the short collar intervals of the original arc, and then take a thin ribbon with the original end normals. The modified surface \(Q\) is still an embedded oriented once-holed torus, and \(a\) has become the genuine connected sum of its previous knot with a trefoil; denote this new curve by \(a'\). The same \(b\) and its actual push-off stay off the replacement ball.

The two off-diagonal entries of the Seifert form are unchanged **as actual linking numbers**. The old and new \(a\)-curves agree outside \(B\) and differ as \(1\)-cycles by a chain bounding in \(B\), disjoint from \(b\) and its push-off. The old and new positive push-offs of \(a\) can likewise be chosen to agree outside \(B\), and their difference bounds a chain in \(B\) off \(b\). Thus both \(\operatorname{lk}((a')^+,b)\) and \(\operatorname{lk}(b^+,a')\) retain the corresponding exact entries. The \(b\) self-linkage is unchanged. For the \(a'\) self-linkage use the actual free interval framing of the replacement ribbon: on a short interior segment with fixed ends one can rotate its transverse normal by any integral number of full turns, keeping a sufficiently thin embedded ribbon and the original endpoint normals. A full turn changes the actual core push-off linking by one with the chosen sign (it changes the normal circle winding once). Choose the number of turns to restore its original self-linking \(1\). No such turn changes either cross term, since its support is still the same ball, or the core knot type. Thus the actual new Seifert matrix in \((a',b)\) is exactly \(V\), including both based cross terms and the actual surface framing of \(a'\).

The genuine \(a'\) is nontrivial, for example by the multiplicative Alexander polynomial of its actual connected sum with the trefoil. This uses the block-diagonal Seifert matrix of a boundary-connected sum of their genuine Seifert surfaces; a product with the nonunit trefoil polynomial cannot be a Laurent unit. The new boundary knot \(t\) is also nontrivial: its actual knot determinant from \(V+V^T\) is \(7\), whereas the unknot has determinant one. Thus the actual \(Q\) is a genus-one Seifert surface of a genuine nontrivial knot.

## 2. The true unit gives Property \(P\), not a standard filling

Make the actual zero surgery on \(t\), cap the genuine \(Q\) with its meridian disc, and cut at that capped torus. By the [integral diagonal form and its actual Seifert interpretation](poincare-r03-nonseparating-torus-integral-diagonal-and-seifert-form.md), §§1–3, the absolute homology determinant of a genuine common filling direction \((x,y)\) at the two real ports is
\[
                       x^2+xy+2y^2
                    =(x+y/2)^2+\tfrac74y^2 .
\]
For \(|y|\ge1\) this integer is at least two; for \(y=0\) its unit values occur exactly at \(x=\pm1\). Hence the actual unoriented unit is precisely the one represented by \(a'\subset\operatorname{int}Q\). All other true common slopes fail to give an integral homology sphere.

By [the actual diagonal cap equals the surface-framed surgery](poincare-r03-actual-diagonal-cap-is-surface-framed-knot-surgery.md), §1, this unit diagonal is the actual surgery on \(a'\) in the original standard \(S^3\) along its genuine surface framing. Its coefficient is \(+1\) with the displayed Seifert convention (reversing the sign convention instead gives the mirror \(-1\) case). Since the actual \(a'\) is nontrivial, [Kronheimer–Mrowka, *Witten's conjecture and Property P*](https://people.math.harvard.edu/~kronheim/wittenp.pdf#page=1) rules out trivial fundamental group for that filling. In particular the genuine unit diagonal is not the standard sphere, and none of this given surface's other diagonals can be standard either. This does not preclude a different Seifert surface for the new boundary knot from carrying different actual curves.
