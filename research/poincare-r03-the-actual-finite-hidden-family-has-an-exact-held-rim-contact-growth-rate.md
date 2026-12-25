# The actual finite-hidden family has an exact held-rim contact growth rate

Keep the actual regluing family \(Q_j=A\cup_{f^j}B\) of the [finite-hidden high-distance theorem](poincare-r03-the-actual-isolated-involution-regluings-can-have-arbitrarily-large-hempel-distance-with-no-small-finite-target.md), with its real free involution on the genus-three level, and fix the supplied actual nonseparating opposite quotient rim \(\beta\) in the held bank before regluing. Let \(\beta_j\) be its actual image under the quotient of \(f^j\). Let \(n_j\) minimize the number of actual transverse \(\beta_j\)-contacts over all complete actual pairs of meridian disks in the *same* free quotient bank \(\overline A\), keeping \(\beta_j\) as a physical rim. Let \(\Lambda>1\) be the pseudo-Anosov dilation of this particular \(f\). Then
\[
                             n_j=(\kappa+o(1))\Lambda^j
                         \quad\text{for a constant }\kappa>0 .
\]
The eventually minimizing pairs use only finitely many genuine quotient rim isotopy-class pairs independent of \(j\). By the [actual tight-chart existence theorem](poincare-r03-an-actual-isolated-involution-level-of-distance-at-least-two-has-a-genuine-tight-native-scar-chart.md), for sufficiently large \(j\) these minima are realized by genuine tight connected native scar charts. This does not minimize over unrelated choices of the old opposite rim or over arbitrary levels.

## 1. Actual simultaneous contact geometry

Choose a hyperbolic metric on the genuine closed nonorientable genus-four quotient level and lift it to the genuine upstairs level \(S\). For an actual complete quotient pair \(\mathcal P\), let \(\delta_1,\ldots,\delta_4\) be the four true degree-one boundary lifts of its two co-core rims on \(S\). Let \(\eta\) be one true degree-one lift of \(\beta\) on the old marked \(S\). Because the actual \(f\) commutes with the level involution and is used as the physical regluing, \(f^j\eta\) is a true one-sheet lift of \(\beta_j\). Define
\[
             I_j(\mathcal P)=\sum_{a=1}^4 i(f^j\eta,\delta_a).
\]
For each actual isotopy-class pair of rims, this is exactly the least real number of contacts attainable on the quotient with the physically held \(\beta_j\).

Indeed the two downstairs co-core rims are nonseparating (cutting both leaves one sphere with four disks removed), and the other rim \(\beta_j\) is nonseparating by its supplied Klein-boundary compression. Thus none is an inessential circle or the boundary of a Möbius band; their unique hyperbolic geodesic representatives are embedded and have degree-one lifted geodesics on the orientable cover. The two meridian geodesics are distinct and disjoint. For sufficiently large \(j\) the actual distance is at least two, so the geodesic for \(\beta_j\) cannot coincide with a meridian rim: their essential opposite lifts otherwise give a disjoint or equal disk pair. In these simultaneous geodesic positions upstairs all four actual oppositely paired curve intersections realize their geometric minima. Their sum along \(f^j\eta\) is precisely the number downstairs, since the single chosen lift traverses every base crossing once. Conversely for every transverse choice the sum of actual lifted crossings is the downstairs count and bounds the sum of the geometric intersection numbers below.

For physical realization with the held \(\beta_j\), move the complete quotient rim pair to its disjoint geodesic representatives by an ambient boundary isotopy. Take a separate boundary isotopy taking the held \(\beta_j\) to its geodesic representative. Apply the inverse of the second isotopy to *the geodesic rim pair*; the intersections are now the same and \(\beta_j\) is in its precise old physical position. All these isotopies of the pair extend in the old quotient-bank collar, so its proper disks remain an actual complete pair. The opposite cap and its true rim marking remain fixed. This proves the exact simultaneous interpretation of \(I_j\).

## 2. Uniform positive lamination bound and finite minima

Use the expanding and contracting measured laminations \(\lambda_+,\lambda_-\) of \(f\), with \(f\lambda_+=\Lambda\lambda_+\), \(f\lambda_-=\Lambda^{-1}\lambda_-\). The usual pseudo-Anosov convergence (see [Masur–Minsky, proof of Proposition 3.6, preprint PDF pages 14–15](https://arxiv.org/pdf/math/9804098#page=15)) gives \([f^j\eta]\to[\lambda_+]\). Normalizing by intersection with the fixed \(\lambda_-\) turns that projective convergence into
\[
             \Lambda^{-j}f^j\eta\ \longrightarrow\ c_\eta\lambda_+,
                 \qquad c_\eta=\frac{i(\eta,\lambda_-)}
                                      {i(\lambda_+,\lambda_-)}>0 ,
\]
because \(i(f^j\eta,\lambda_-)=\Lambda^j i(\eta,\lambda_-)\). The normalization is continuous near the attracting class.

Let \(\ell\) be length in the fixed lifted hyperbolic metric, extended continuously and homogeneously to measured laminations (the length pairing with the Liouville current of that metric; [Bonahon, *The geometry of Teichmüller space via geodesic currents*](https://doi.org/10.1007/BF01393996)). Normalize the projective closure \(K_A\) of all true upstairs \(A\)-meridians by \(\ell=1\); this is a compact set of nonzero measured laminations because length is continuous and positive. The actual family was chosen so that \([\lambda_+]\notin K_A\). Since \(\lambda_+\) fills and is uniquely ergodic, a nonzero measured lamination with zero intersection against it must have its projective class. Thus \(i(c_\eta\lambda_+,w)>0\) on this compact set of normalized classes. Joint continuity of intersection and the displayed measured convergence give constants \(m>0\) and \(J\) such that for all \(j\ge J\) and every genuine disc rim \(\delta\) of \(A\),
\[
                \Lambda^{-j} i(f^j\eta,\delta)\ge m\,\ell(\delta).
\]

A fixed actual quotient pair gives \(I_j/\Lambda^j\) bounded, by the same convergence. Therefore every pair minimizing \(I_j\) for large \(j\) has \(\sum_a\ell(\delta_a)\) bounded independently of \(j\). On a fixed compact hyperbolic surface there are finitely many closed geodesics of bounded length, including on the downstairs level: conjugate each axis to meet a fixed compact fundamental domain, and any such translating deck element moves a fixed base point by a bounded amount; proper discontinuity gives finitely many elements. Each actual downstairs geodesic here has the length of either degree-one lift, so only finitely many actual downstairs rim isotopy-class pairs can minimize. This reasoning bounds the true allowed pairs, not all abstract free markings.

Finally for each fixed pair
\[
            \lim_{j\to\infty}\Lambda^{-j}I_j(\mathcal P)
                        =c_\eta\sum_a i(\lambda_+,\delta_a).
\]
The minimum of the right-hand side over the genuine complete quotient pairs is attained and positive: the same compact lower bound controls the lengths, and comparison with one fixed pair reduces this minimum to finitely many genuine rim pairs. Enlarge the finite candidate list for actual \(n_j\) to include a pair attaining this lamination minimum. Passing to the minimum over that fixed finite list proves the result, with \(\kappa=c_\eta\min_{\mathcal P}\sum_a i(\lambda_+,\delta_a)>0\).