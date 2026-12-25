# The actual finite-hidden family has an exponential minimum over all ordinary genus-three diagrams

Keep the actual family \(Q_j=A\cup_{f^j}B\) with the fixed genus-three level marking of the [finite-hidden high-distance theorem](poincare-r03-the-actual-isolated-involution-regluings-can-have-arbitrarily-large-hempel-distance-with-no-small-finite-target.md). Its actual pseudo-Anosov \(f\) of dilation \(\Lambda>1\) has expanding and contracting projective laminations outside both genuine old disk-set closures. Let \(N_j\) be the least total crossing number among all actual genus-three Heegaard diagrams of \(Q_j\), using complete disk systems in both handlebodies. Here no orientation-reversing symmetry, quotient scar chart, fixed rim or boundary marking is imposed on the diagrams participating in this last minimum. Then
\[
                              N_j=(\kappa+o(1))\Lambda^j
               \qquad\text{with}\quad\kappa>0.
\]
In the true fixed level coordinates, only finitely many pairs of old complete-system rim isotopy classes can minimize for large \(j\). Thus for this family the minimum of *ordinary minimum-genus diagram contacts* is exponential even though the [actual unmarked tetrahedron complexity is linear](poincare-r03-the-actual-finite-hidden-family-has-linear-triangulation-complexity-despite-exponential-tight-chart-length.md). No corresponding claim is made for higher-genus stabilized diagrams or for arbitrary manifolds.

## 1. Uniform measured-lamination limit on both actual old disk sets

Choose any fixed hyperbolic metric on the genuine closed level \(S\). Use its continuous positive homogeneous length \(\ell\) on nonzero measured laminations (the Liouville pairing of [Bonahon](https://doi.org/10.1007/BF01393996)). Normalize the projective closures of the actual old \(A\)- and \(B\)-disk sets by \(\ell=1\), obtaining compact sets \(K_A,K_B\) of measured laminations. Let \(\lambda_+,\lambda_-\) be measured representatives with
\[
          f\lambda_+=\Lambda\lambda_+,\qquad
          f\lambda_-=\Lambda^{-1}\lambda_-,\qquad
          b=i(\lambda_+,\lambda_-)>0 .
\]
Each is uniquely ergodic and filling. A nonzero measured lamination with zero intersection against either of them is proportional to that one (the filling supports leave only complementary ideal disks, and their minimal supports are uniquely ergodic). Therefore
\[
   \min_{x\in K_A}i(x,\lambda_+)>0,\qquad
   \min_{y\in K_B}i(y,\lambda_-)>0 .
\]
Also \(i(z,\lambda_+)+i(z,\lambda_-)\) is positive for every nonzero measured \(z\); compactness of the length-one projective section gives a uniform positive lower bound on that section. In particular this sum controls \(\ell(z)\) uniformly.

For \(y\in K_B\) put \(z_j(y)=\Lambda^{-j}f^j y\). Invariance of the geometric intersection pairing gives exact relations
\[
 i(z_j(y),\lambda_+)=\Lambda^{-2j}i(y,\lambda_+),\qquad
 i(z_j(y),\lambda_-)=i(y,\lambda_-).
\]
The sum controls length, so the \(z_j(y)\) have lengths uniformly bounded above. They lie in a compact part of measured lamination space (including zero) by the compact length-one section. The second intersection is uniformly bounded below on \(K_B\), so any subsequential limit for \(y_j\to y\) is nonzero; the first intersection tends to zero. Unique ergodicity identifies the limiting measured lamination as \(i(y,\lambda_-)\lambda_+/b\). This also proves the required uniform pairing convergence: if uniformity failed, choose sequences \(x_j\in K_A,y_j\in K_B\) witnessing a fixed error, pass to convergent subsequences of \(x_j,y_j,z_j(y_j)\), and use the forced limit and joint continuity of intersection. Thus
\[
 \Lambda^{-j}i(x,f^j y)
       = \frac{i(x,\lambda_+)\,i(y,\lambda_-)}{b}+o(1)
\]
uniformly on \(K_A\times K_B\). In particular for some \(m>0\), all large \(j\), and every pair of genuine old disk rims \(\alpha,\beta\) from the two actual banks,
\[
                      \Lambda^{-j}i(\alpha,f^j\beta)
                                      \ge m\,\ell(\alpha)\ell(\beta).
\]
No convergence of arbitrary varying unnormalized curves is invoked.

## 2. Independent complete systems and the global minimum in genus three

For genuine old complete systems \(\mathcal A,\mathcal B\), write \(L(\mathcal A)=\sum_{\alpha\in\mathcal A}\ell(\alpha)\), and similarly for \(B\). Orientations are irrelevant to this crossing count. For each fixed rim tuple \((\mathcal A,\mathcal B)\), its true least contact count at stage \(j\) is
\[
                         I_j(\mathcal A,\mathcal B)
                    =\sum_{\alpha\in\mathcal A,\,\beta\in\mathcal B}
                                              i(\alpha,f^j\beta).
\]
Indeed place both actual disjoint rim systems in their geodesic representatives on the same \(S\); each bank's isotopy extends over an actual boundary collar to move that complete disk system. Geodesics realize all cross-bank intersection numbers simultaneously, and for large \(j\) actual distance at least two excludes coincident opposite rim classes. The result remains a genuine Heegaard diagram of the same actual manifold. In any representatives each literal crossing count is at least its corresponding geometric minimum, proving equality of the minimum with the sum.

For all sufficiently large \(j\), the measured lower bound gives \(\Lambda^{-j}I_j\ge m L(\mathcal A)L(\mathcal B)\). A fixed genuine system in either bank has positive total length. More uniformly every true complete system has all three essential rims with length at least the positive systole of the chosen compact surface. Comparing with one fixed genuine system pair, whose normalized \(I_j\) has a finite limit, therefore bounds both individual length sums for every minimizing pair independently of \(j\). There are finitely many simple closed geodesics of bounded length on the fixed compact hyperbolic level, so one finite list of genuine rim tuple pairs contains every eventual minimizer. Each side's independent lamination minimum exists and is positive by the same one-side normalized lower bound and finite-geodesics argument. Enlarging the finite list by an actual pair attaining the two separate side minima, the limit of the minimum of the finitely many normalized contact sums is
\[
   \kappa=\frac{1}{b}
       \left(\min_{\mathcal A\ {\rm actual\ complete}}
                \sum_{\alpha\in\mathcal A} i(\alpha,\lambda_+)\right)
       \left(\min_{\mathcal B\ {\rm actual\ complete}}
                \sum_{\beta\in\mathcal B} i(\beta,\lambda_-)\right)>0 .
\]
The two choices are genuinely independent meridian systems in the two fixed handlebodies, so their product minima are jointly realizable.

Finally the actual displayed level has distance tending to infinity. For \(j\) sufficiently large it is of minimum genus three, and every other genus-three splitting is isotopic to it by [Scharlemann–Tomova, Corollary 4.5, printed p. 612](https://msp.org/gt/2006/10-1/gt-v10-n1-p16-p.pdf#page=20): the distance exceeds twice three, and a stabilization of equal genus must be the unstabilized surface. This applies to the genuine closed orientable \(Q_j\), with no topological conclusion drawn from an abstract group. Transporting another genus-three diagram by this ambient isotopy gives a genuine pair of complete systems on the displayed level, with the same actual total contacts; exchanging the banks if necessary does not change the count. The above fixed-level minimum is therefore \(N_j\), proving the global assertion for this constructed family.