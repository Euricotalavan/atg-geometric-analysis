# Two actual odd faces make the unsigned contact matrix present the branch-cover homology

Let \(Y\) be a closed oriented integral homology sphere with the supplied actual strongly irreducible genus-\(g\), \(g\ge2\), bigon-free diagram of the [genuine square-dual orientation cover](poincare-r03-the-actual-square-dual-orientation-cover-detects-mixed-signs-and-extends-over-both-banks.md). Suppose exactly two of its actual faces have lengths \(2\bmod4\). Use the same actual cover and the true cut-ball extensions of that theorem. Its branch locus is a genuine knot in \(Y\). If \(N\) is the integer matrix of **unsigned physical** contacts of the two original complete meridian systems, then
\[
                H_1(\widetilde Y;\mathbb Z)\ \cong\ \operatorname{coker}N .
\]
In particular the actual branch cover has finite odd first homology of order \(|\det N|\), and its deck involution acts on that integral group by negation. This is an actual knot-cover calculation. It makes no assertion that the displayed lifted splitting is strongly irreducible or that the order of \(H_1(\widetilde Y)\) bounds the original contact number.

## 1. Genuine lifted disks and crossing signs

There is one genuine bridge string in each original cut ball, because there are exactly two actual branch points. The cover of a ball branched along this actual trivial one-string tangle is a ball. Each original handlebody meridian disk is disjoint from the branch knot: it was one of the disks used to cut its bank, with the branch string chosen in the cut ball off the true scars. It therefore has two actual disk lifts, such that cutting the covered handlebody along all \(2g\) lifted disks gives the lifted cut ball. Thus the two lifted families are genuine **complete** meridian systems on the same genus-\(2g\) level, not an incomplete subsystem of a larger cover. The one string in each bank joins the same two branch points on that level, so their union is one actual knot.

Orient the original rims arbitrarily and let \(P_{ij}\) and \(Q_{ij}\) be the numbers of their actual positive and negative crossings, respectively, in the true \(A,B\) order. Thus \(M=P-Q\) is the usual signed original intersection matrix, and \(N=P+Q\). In each family label a rim's two lifts by \(+\) or \(-\) according as its original oriented tangent pulled back to that lift agrees with, or is opposite to, the global oriented square-dual direction upstairs. These labels are constant along a whole actual lift: each lifted rim is a closed line-geodesic in that axis direction. For the intersection matrix upstairs orient **all** lifted rims by the global positive axis directions, independently of the labels.

At an original positive crossing the two pulled-back directed tangents agree or disagree with the global oriented frame together, so its two lifts lie in label pairs \((+,+)\) and \((-,-)\). At a negative crossing the agreements are opposite, giving \((+,-)\) and \((-,+)\). The deck transformation exchanges both labels, and every actual lifted intersection in the just-chosen orientations is positive. Hence in the indicated \(+,-\) orders the complete lifted signed intersection matrix is exactly
\[
               L=\begin{pmatrix}P&Q\\ Q&P\end{pmatrix}.
\]
This reads all actual lifted contacts, not just the transfer of the original algebraic intersection. The usual meridian-disk calculation presents the actual first homology by the columns of \(L\): choose the dual one-cycle basis in the lifted first handlebody and attach the lifted second-bank disk handles along those genuine oriented rims.

## 2. Integral elimination and the actual deck action

Since \(Y\) is an integral homology sphere, the original signed matrix \(M\) is unimodular. The row map
\[
                    (u,v)\longmapsto u+v
\]
on the integral target lattice sends the image of \(L\) onto the image of \(N\). Its kernel already lies in the image of \(L\), because
\[
               L(x,-x)=(Mx,-Mx)
\]
and \(M\) is an automorphism of \(\mathbb Z^g\). Hence it induces the asserted integral isomorphism. Equivalently, actual integral block column subtraction followed by block row addition gives \(\left(\begin{smallmatrix}N&0\\Q&M\end{smallmatrix}\right)\), and \(M^{-1}\) is integral, allowing removal of the lower-left block. There is no diagonalization by dividing by two. Since \(N\equiv M\pmod2\), \(\det N\) is odd and nonzero.

The deck transformation reverses both oriented axes of the canonical oriented cover. It therefore sends each globally oriented lifted rim, and each corresponding oriented disk, to the **negative** of its opposite sheet counterpart. In the dual homology basis of the first lifted handlebody this also acts by signed swap: the coefficient of a one-cycle is its signed intersection with the oriented actual meridian disk, and the deck transformation preserves the ambient orientation while exchanging the two disks with the indicated minus sign. Thus the deck map on the displayed lattice is \((u,v)\mapsto(-v,-u)\). The integral quotient map \(u+v\) intertwines it with multiplication by \(-1\) on \(\operatorname{coker}N\). No choice of orientation on an unused disk or of an independent branch cover enters the calculation.
