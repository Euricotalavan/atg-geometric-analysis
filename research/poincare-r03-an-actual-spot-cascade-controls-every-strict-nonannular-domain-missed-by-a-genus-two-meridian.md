# An actual spot cascade controls every strict nonannular domain missed by a genus-two meridian

Fix an actual genus-two handlebody \(A\), a nonseparating genuine meridian \(a\), and a fixed actual surface pants system \(Q\). Let \(K\) be its true twice-spotted exposed level, equivalently the marked complement of an open annulus around \(a\). There is one true \(A\)-meridional pants completion \(P\) containing \(a\) such that
\[
                              d_Y(P,Q)\le C
\]
**simultaneously for every** connected essential nonannular positive-complexity domain \(Y\) missed by \(a\) and strictly contained in \(K\), up to the actual boundary collars. Here \(C\) is universal for genus two. This concerns the full infinite family of strict domains, not a supplied finite list. It does **not** include the single maximal nonannular domain \(K\), annuli, or domains hit by \(a\).

## 1. The actual starting bridge, marked probes and their annuli

Choose the true first spot bridge \(e\) from [the single-bridge coverage proof, §§1–2](poincare-r03-a-single-actual-bank-completion-controls-all-missed-domains-outside-one-spot-carrier.md). The same finite path in the true dual graph of the \(Q\)-pieces works for any actual pants vertex as in [the two-carrier transfer proof, §1](poincare-r03-a-moving-actual-spot-bridge-preserves-coverage-outside-two-true-residual-carriers.md). Thus \(d_Y(e,Q)\le C_0\) for all positive-complexity nonannular \(Y\) missed by \(a\) and hit by \(e\). Write \(R\) for the once-holed torus on the other side from the actual two spots in \(K\), and choose a genuine residual disk \(s\) in it. All such \(Y\) missed by \(e\) are supported in \(R\), since cutting \(K\) on \(e\) has just this \(R\) and the actual two-spot pants. The only positive-complexity nonannular domain in \(R\) is \(R\) itself, up to actual collars.

Fix \(q\in\pi_R(Q)\). If \(d_R(q,s)<54\), complete the true disjoint \(a,e,s\) and use the prior bounds and the diameter-two simplex comparisons for \(R\). Hence assume \(d_R(q,s)\ge54\). On a true Farey geodesic from \(q\) to \(s\), choose probes \(z_1,\ldots,z_k\), with \(z_1\) at distance \(24\) from \(q\), with \(z_k=s\), and with successive distances in \([30,59]\). To do so, divide the integer segment remaining after the first \(24\) edges into pieces of length \(30\), adding its remainder to the last piece. Thus \(k\ge2\) and any distinct probes are at distance at least \(30\).

Use the true separate one-spot band construction from [the two-switch proof, §1](poincare-r03-two-actual-spot-moves-can-match-both-the-old-and-new-whole-residual-carriers.md) for each \(z_i\) in this same actual \(R\). Denote its third rim by \(c_i\), the annulus with this core by \(C_i\), and its genuine extending word by \(w_i=T_{c_i}T_{z_i}^{-1}\). Each fixes the old \(a\), has \(i(c_i,e)=2\), and has \(d_R(z_i,c_i)\le2\). Its compensating twist fixes \(e\), commutes with \(T_{c_i}\), and preserves \(C_i\). The true band-map extension works whether or not the probe bounds a disk. All \(C_i\) overlap \(R\), and they overlap pairwise: disjoint distinct cores would give \(d_R(c_i,c_j)\le2\) by the simplex bound, contradicting the stated Farey probe separation.

## 2. Actual annular induction for every contiguous word, in both directions

Use ordinary diameter-of-union projections. For each \(i\) put \(D_i=\max_{h\ne i} d_{C_i}(e,c_h)\), finite by the pairwise actual overlap just proved, and choose a positive \(n_i\ge 2D_i+20\). For a consecutive string of distinct probe indices in either order, take the mapping word
\[
               W=w_{i_1}^{\epsilon_1 n_{i_1}}\cdots
                 w_{i_l}^{\epsilon_l n_{i_l}},\qquad \epsilon_j\in\{-1,1\};
\]
composition is right to left. Let \(i=i_1\). Then the actual \(W(e)\) projects to \(C_i\) and
\[
              d_{C_i}(e,W(e))\ge D_i+16,
              \qquad d_R(z_i,W(e))\le6 .                       \tag{1}
\]
The first inequality is immediate for one index since \(w_i^{\epsilon n_i}e=T_{c_i}^{\epsilon n_i}e\) and [Masur–Minsky II, equation (2.6), PDF p. 17](https://arxiv.org/pdf/math/9807150#page=17) gives the exact annular union diameter \(2+n_i\).

For the induction let \(x\) be the tail applied to \(e\), with first tail index \(j\ne i\). By the induction hypothesis and the definition of \(D_j\), \(d_{C_j}(c_i,x)\ge16\). Hence \(x\) also crosses \(c_i\): otherwise its nonempty \(C_j\)-projection would be at distance at most one from that of the disjoint \(c_i\). Complete \(x\) to a clean marking used only for comparison, and apply [Clay–Leininger–Mangahas Proposition 3.5, PDF p. 10](https://arxiv.org/pdf/1007.1129#page=10) to \(C_j,C_i\). The annular projections contain the projected \(x\) arcs in both because \(x\) crosses both core curves. It gives \(d_{C_i}(c_j,x)\le4\). Under the actual \(w_i^{\epsilon n_i}\) this stays within four in \(C_i\), whereas
\[
 \begin{split}
 d_{C_i}(e,w_i^{\epsilon n_i}c_j)
       &=d_{C_i}(e,T_{c_i}^{\epsilon n_i}c_j)\\
       &\ge d_{C_i}(e,T_{c_i}^{\epsilon n_i}e)-d_{C_i}(e,c_j)
        \ge D_i+22 .
 \end{split}
\]
The equality uses the commuting compensating twist, which preserves \(C_i\) and fixes \(e\). This proves the first inequality of (1) with the stated slack. Since both \(e,W(e)\) project to \(C_i\), they must intersect (a disjoint pair has annular diameter at most one). So \(W(e)\) projects to \(R\). Applying Behrstock to \(C_i,R\) with a clean marking containing the actual \(W(e)\) gives \(d_R(c_i,W(e))\le4\), and hence the second inequality of (1). These arguments justify each projection before its use and apply to the actual inverse strings with reversed signs as well.

## 3. Simultaneous coverage with no sum over the number of switches

Set \(u_0=1,\ u_j=w_1^{n_1}\cdots w_j^{n_j}\), \(e_j=u_j(e)\), \(R_j=u_j(R)\); thus \(e_0=e,\ R_0=R\). These are genuine transported bridges and residuals in the fixed \(A\), and every \(e_j\) is disjoint from \(a\). Different \(e_i,e_j\) intersect, since relative to \(u_i\) for \(i<j\) they are \(e\) and one nonempty consecutive word applied to \(e\), and (1) gives a genuine intersection. Every prefix \(e_j\), \(j\ge1\), projects in \(R\) within six of \(z_1\), so \(d_R(Q,e_j)\ge18\), with \(d_R(Q,e_j)\le32\). Behrstock on the two overlapping genuine \(R,R_j\) then gives \(d_{R_j}(Q,e)\le4\). For \(1\le j<k\), the old \(e\) in \(R_j\) corresponds to the reversed inverse prefix applied to \(e\) in \(R\), and \(e_k\) corresponds to the consecutive tail applied to \(e\). Equation (1) therefore gives
\[
       18\le d_{R_j}(e,e_k)\le71,\qquad d_{R_j}(Q,e_k)\le75.  \tag{2}
\]
At the final carrier the true residual disk \(s'=u_k(s)\) satisfies \(d_{R_k}(s',e)\le6\) by the inverse prefix case of (1) because \(z_k=s\). Hence \(d_{R_k}(Q,s')\le10\). The actual disjoint \(a,e_k,s'\) extend to a genuine \(A\)-meridional pants system \(P\). This \(P\) controls each \(R_j\), including \(R_0\) via \(e_k\), all intermediate carriers via (2), and \(R_k\) via \(s'\).

Now let \(Y\) be strictly contained in \(K\) with the stated assumptions and suppose it is not any \(R_j\). It is hit by **every** \(e_j\): if both \(a,e_j\) missed it, put their disjoint pair outside its interior, with the true boundary collars; the only connected positive-complexity possibility in the cut level is the whole once-holed torus \(R_j\). Moreover \(Y\) has complexity one: \(K\) has complexity two, and a proper essential interior cut inside \(K\) reduces the sum of the complexities by at least one. If all the new boundaries are only parallel to old spots, the domain differs from \(K\) by collars and was not strict. Thus \(Y\) cannot strictly contain any \(R_j\). In particular \(\pi_{R_j}(\partial Y)\ne\varnothing\): otherwise all the disjoint boundary curves of \(Y\) could be placed outside the interior of \(R_j\) simultaneously, so \(R_j\) would lie in the interior-cut component \(Y\) (forcing equality up to collars) or on its exterior (making \(e_j\) miss \(Y\)). Distinct parallel rim copies can be put in the corresponding narrow collars; they do not change this cut-component test. Together with \(\pi_Y(e_j)\ne\varnothing\), this is precisely overlap of \(Y,R_j\) in the projection sense. This argument also covers the four-holed domain cut along a nonseparating curve of \(K\), where boundary circles on the original level may be parallel.

For \(1\le j<k\), it is impossible to have both \(d_Y(e,e_j)>10\) and \(d_Y(e_k,e_j)>10\): use Behrstock twice with the overlapping \(Y,R_j\), comparing separate clean markings based on curves containing \(e\) and \(e_k\), respectively. Their \(R_j\)-projections contain the projections of those actual curves by (2). The two inequalities would place both within four of \(\partial Y\) in \(R_j\), contradicting \(d_{R_j}(e,e_k)\ge18\). Thus each intermediate \(e_j\) is at distance at most \(10\) from at least one endpoint in \(\mathcal C(Y)\). The endpoints themselves satisfy the corresponding bounds at their own ends.

Consecutive \(e_{j-1},e_j\) have uniformly close projections to \(Y\), without a dependence on \(n_j\). Indeed the actual change between them is the conjugated one-spot motion \(u_{j-1} w_j^{n_j}u_{j-1}^{-1}\) with true core \(u_{j-1}(c_j)\) meeting each bridge twice, and the conjugated compensating twist fixes the first bridge. The [common-hit transfer, §1](poincare-r03-a-moving-actual-spot-bridge-preserves-coverage-outside-two-true-residual-carriers.md) bounds their nonannular distance by a common \(C_1\) since both hit \(Y\). If \(d_Y(e,e_k)>10\), choose the first index at which the distance from \(e\) exceeds \(10\). Its predecessor is close to \(e\); that index is close to \(e_k\), by the preceding alternative or because it is the final vertex. Thus \(d_Y(e,e_k)\le20+C_1\), with no sum over all steps. Use \(d_Y(e,Q)\le C_0\) and add the simplex projection diameter for the true \(P\) containing \(e_k\). This one \(P\) therefore controls the asserted infinite family. The overlap argument does not apply to \(K\) itself, which contains each \(R_j\); no maximal-domain estimate is claimed.
