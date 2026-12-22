# R161c: distant-spine obstruction for three near-vertical double pages

Take six positive-height book sites, two in each of three distinct pages. Keep all twelve interpage wires and all six wires to a common spine mark. No within-page wire is needed. This is a necessary subproblem of the one-spine 26/28 slate with two omitted within-page wires; the fourth singleton is not used.

## Ideal obstruction

A common ideal-feed upper-half-plane calibration is \(y_i=e^{x_i}\), with \((x_i,h_i)\) the book longitude and height and \(v_i\) the horizontal hyperbolic coordinate. For sites in different pages, put \(d=|x_i-x_j|,\ s=h_i+h_j\). The exact formulas imply
\[
 |v_i-v_j|=e^{(x_i+x_j)/2}F_d(s),\qquad
 F_d(s)=\sqrt{2(\cosh\sqrt{d^2+s^2}-\cosh d)}.
\]
The function \(F_d\) is strictly convex for \(s>0\). The cosh series gives \(\cosh\sqrt{d^2+s^2}-\cosh d=\sum_{n\ge1}c_n(d)s^{2n}\), all \(c_n(d)>0\). Thus \(F_d\) is the norm of the vector \((\sqrt{2c_n(d)}s^n)_{n\ge1}\) in real \(\ell^2\). The vector entries are nonnegative and componentwise convex, with strict midpoint inequality already at \(n=2\); the norm is strictly increasing in that entry in this quadrant and is convex. Equivalently differentiation on compact positive \(s\)-intervals gives \(F_d''\ge4c_2(d)s^2/F_d>0\).

If the two sites on each double page share their book longitude, order each pair low then high by height. Across any two double pages, the factors \(d,e^{(x_i+x_j)/2}\) are constant for all four wires, so strict convexity gives a positive rectangle \(T_{ll}+T_{hh}-T_{lh}-T_{hl}\), where \(T\) is the required horizontal distance in the displayed formula. For four real horizontal coordinates this rectangle is minus twice the overlap length of the two low-to-high intervals, multiplied by their orientation signs' product. This follows by integrating the difference of the two sign functions from the second interval along the oriented first interval. Positivity thus forces opposite signs and nonzero overlap. Three intervals cannot have three pairwise opposite orientations; hence this ideal matching is impossible. The longitude can differ freely between the three pages and the heights need not be comparable.

## Uniform near-vertical finite obstruction

Fix finite \(B,h_+,h_->0\), \(h_-\le h_+\), and \(\delta>0\). Require \(|x_i|\le B,\ h_-\le h_i\le h_+\), and a height difference at least \(\delta\) per double page. Then there exist \(\eta>0,\Lambda<\infty\), depending only on those bounds, such that the six-feed slate cannot match if the longitude difference in each page is at most \(\eta\) and the spine longitude satisfies \(|\lambda|\ge\Lambda\). No optimal or explicit cutoff is claimed.

In the nonvacuous case the required ideal rectangles have uniformly positive minima on the compact exactly vertical profile class. For example, the strict convexity lower bound above is uniform on \(0\le d\le2B,\ 2h_-\le s\le2h_+\) and \(c_2(d)\ge1/24\); each height increment is at least \(\delta\). Uniform continuity, flattening each high longitude to its low mate's, proves positivity on a fixed sufficiently small \(\eta\)-neighborhood. This argument evaluates the *required* ideal horizontal distances, never assumes their simultaneous realizability.

If the distant finite claim failed, take matches with \(|\lambda|\to\infty\), reflect longitude for the negative tail, and extract convergent book data. In each actual H² realization use a common isometry to put one exterior anchor \(A=(0,1)\) and the spine label at \((0,e^{L_A})\), where \(L_i=\sqrt{(\lambda-x_i)^2+h_i^2}\). The interpage feed graph puts every exterior label in a uniformly bounded H² ball about \(A\), by at most two matched bounded wires. Its coordinates \((v_i,y_i)\) thus lie in a compact part of the upper half-plane with \(y_i>0\) bounded away from zero. The exact spine feeds read
\[
 2e^{-L_A}\cosh L_i
 =e^{L_i-L_A}+e^{-L_i-L_A}
 =\frac{1+e^{-2L_A}(v_i^2+y_i^2)}{y_i}.
\]
As \(L_i-L_A\to-x_i+x_A\), the limiting height is \(e^{x_i-x_A}\). A common dilation by \(e^{x_A}\) yields the ideal calibration. All twelve interpage distances persist in this limit, contradicting the near-vertical rectangle signs. Thus no distinct finite placement in the stipulated compact class evades the ideal obstruction by selection of a different hyperbolic frame.

## Separate exact finite radial exclusion

In the one-spine 26 slate there is one retained within-double wire \(AB\). The two sites \(A,B\) cannot be physically collinear with the spine site \(S\) in their actual common book page. Hence \(S\) cannot sit at that retained pair's finite spine-line intercept, including the longitude of a vertical retained pair. This restriction does not require the other two pairs to be vertical or \(S\) to be distant.

If \(S,A,B\) were so collinear, their exact wires put their H² counterparts on one geodesic by saturation. An exterior mark \(P\) in another page matches all three feeds. In the true two-page unfolding, its squared distances to the three axial marks minus the squared axial parameter are affine. The strict Fermi comparison implies its H² counterpart is on that axial geodesic. The saturated exact distances also put its unfolded location on the same line, on the opposite ray from the two positive-height sites \(A,B\). The same holds for an exterior \(Q\) in a third page. Their H² distance is then \(|d(S,P)-d(S,Q)|\), equal to their Euclidean difference-height length along the common unfolded opposite ray. Their actual interpage book wire instead uses the sum of their positive heights and is strictly bigger, contradicting that exact wire.

No general 26-wire no-go, arbitrary-book capacity bound, or spectral extension obstruction is asserted.

The ideal, bounded near-vertical finite, and separate finite radial claims were independently reviewed.
