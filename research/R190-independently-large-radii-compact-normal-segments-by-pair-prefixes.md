# Independent radial sizes for every fixed distinct ray of the compact normal-segment theorem

**Theorem.** Fix finitely many distinct bearing directions in one totally geodesic H² plane in curvature −1 H³, and an arbitrary bounded signed-Fermi interval per bearing. There is a common finite lower threshold \(R_*\), depending on these data, such that the radii \(R_i\ge R_*\) may be chosen **independently, with no ratio bound**. At the resulting fixed feet \(x_i\), the entire union of the prescribed compact normal segments has one exact compatible fixed-field price for its actual ambient H³ metric. The earlier common-radius or fixed-shift theorem is included; no feet move when taking a joint finite-menu or continuum limit. This is not an admission of unbounded Fermi intervals, arbitrary feet in a compact region, or full H³.

This proof uses R190's audited compact normal-segments hinge inverse, conditional correction, and actual fixed-field tree-product pricing. Here are the changes, with all needed uniform estimates stated.

## 1. Exact base distances and a separate finite pair topology

Write \(d_{ij}=d_B(x_i,x_j)\), \(L_{ij}=R_i+R_j\), and \(c_{ij}=d_{ij}-L_{ij}\). For distinct bearings \(\theta_{ij}\in(0,\pi]\), the exact cosine law gives
\[
 \cosh d_{ij}
 = \sin^2(\theta_{ij}/2)\cosh(R_i+R_j)
    +\cos^2(\theta_{ij}/2)\cosh(R_i-R_j).
\]
Consequently \(c_{ij}\le0\) by the triangle upper, and it is uniformly bounded below by a constant depending only on the bearings: \(d_{ij}\ge R_i+R_j+\log[\sin^2(\theta_{ij}/2)/2]\) from \(\cosh d\le e^d\) and \(\cosh L\ge e^L/2\). In particular \(\min d_{ij}\to\infty\) whenever \(\min R_i\to\infty\), independently of ratios.

Use the exact Fermi cosine identity, now expanded about the **actual** \(d_{ij}\):
\[
 D_{ij}(t,s)=d_{ij}+A(t)+A(s)+O_{C^{2,2}}(e^{-d_{ij}}),\qquad A(t)=\log\cosh t .
 \tag{1}
\]
The constant is uniform on the fixed compact offset rectangles. Factor the positive leading \(\cosh t\cosh s\,e^{d_{ij}}/2\); the subtracted \(\sinh t\sinh s\) and all its needed derivatives give relative \(O(e^{-d_{ij}})\). Differentiating the analytic arcosh correction at this uniformly large cosine preserves the stated local derivative bounds. The use of exact \(d_{ij}\), rather than an approximate angular expansion for the base, avoids a potentially nonuniform product of one enormous radius with the approximation error due to a smaller radius.

Independently of the original continuous hinge tuple \(\tau\), sample a discrete topology J uniformly from the P unordered distinct foot pairs, for P>0. On topology J=(i,j) make only these two stems share a real initial prefix of length
\[
 \eta_{ij}=-\frac{c_{ij}}{2\,\Pr(J=(i,j))}\ge0 .
\]
After that shared prefix their stems diverge; every other stem diverges from the common root. The **whole** root-to-line-origin length of any group i is \(R_i+z_i(\tau)\); thus in the selected pair the separate suffix is its whole length minus the prefix. All prefixes are uniformly bounded by the fixed bearing data and P. The functions \(z_i\) constructed below are uniformly bounded as the radii vary, so increasing \(R_*\) guarantees all these suffixes and all other stems are genuinely positive for every tuple and topology. A prefix of length zero is ordinary separate stems. The tree is actual: attach each group's real complete line at its stem end. Within-foot mark distances are \(S_i|t-t'|\) exactly as before. The actual mixed distance is
\[
 L_{ij}+z_i+z_j+F_i(\tau_i,t)+F_j(\tau_j,s)-2\eta_{ij}\mathbf1_{\{J=(i,j)\}} .
 \tag{2}
\]
Independence gives \(E_J[-2\eta_{ij}\mathbf1_{\{J=(i,j)\}}]=c_{ij}\) exactly. The topology and all radii are actual fixed finite choices for this given target family, not pair-dependent metrics selected after individual tests.

## 2. Unchanged hinge inversion and conditional equations with exact base offset

Use the same \(\mu_i,F_i,S_i,v_i,b_i,\mathscr L_i\) as the compact normal-segment proof; in particular \(E_{\mu_i}F_i(t)=A(t)-b_i\), and each \(\mathscr L_i\) is the exact zero-marginal hinge inverse there. In defining the pair correction \(q_{ij}\), replace \(2R+c_{ij}\) in that proof by the exact \(d_{ij}\). Equation (1) gives a pair density bound \(O(d_{ij}e^{-d_{ij}})\), including all needed derivatives, uniformly small in the minimum radius. Adding the finite pair corrections obtains the same strictly positive common hinge measure \(p\) on \(\tau\) with marginal laws \(\mu_i\). Take its product with the independent J. In double-centering (2) squared, the prefix term disappears just like any additive term independent of actual offsets: the only joint contribution is \(2E_p[(F_i(t)-F_i(0))(F_j(s)-F_j(0))]\). Hence the residual still exactly satisfies \(\mathcal D C_{ij}=0\) on the entire rectangle.

Fix any \(K>0\) (e.g. K=1) and prescribe \(\bar z_i=b_i-K/2\) for every group rather than the former angular-dependent means. Define bounded continuous directed conditional shifts and their centered atom extensions exactly as in the prior proof. Differentiation of the true tree distance square yields the same factor \(4S_i\rho_i(t)=2A''(t)\); the independent prefix contributes its mean \(c_{ij}\). Consequently the exact desired residual \(\partial_t^2 C_{ij}(t,0)=2v_i\) is the following conditional equation solely on p:
\[
 E_p[z_i+z_j\mid\tau_i=t]
 =\frac{\partial_t^2 D_{ij}(t,0)^2-2}{2A''(t)}
     -d_{ij}-E_p[F_j(\tau_j,0)\mid\tau_i=t] .
\]
Its right side is uniformly bounded because the quotient equals \(d_{ij}+A(t)-1+O(d_{ij}e^{-d_{ij}})\) by (1) and \(A'(t)^2=1-A''(t)\). Also the d-dependent errors are small uniformly for every pair even if their radial ratios diverge. The perturbation operator in the conditional linear system is controlled by the hinge density alone, as J is independent. The identity plus small-norm Neumann mechanism thus gives all \(z_i\) exactly and uniformly bounded, simultaneously with the prescribed means. This validates the actual positive stems in §1. Both ordered equations and double-centering again give the exact residual
\[
 C_{ij}(t,s)=a_{ij}+\ell_{ij}t+\ell_{ji}s+v_it^2+v_js^2 .
\]
Within each foot the residual remains \(v_i(t-s)^2\).

## 3. Uniform mass/first-moment positivity and joint price

Write \(d=d_{ij}\) in a fixed cross pair. Because the prefix is bounded, (2) is \(d\) plus a uniformly bounded random fluctuation. Its mean is exactly \(d+A(t)+A(s)-K\) (prefix expectation c, the prescribed \(z_i\) means, and the exact hinge marginals). By (1), subtraction of its expected square from \(D_{ij}^2\) gives
\[
 C_{ij}(t,s)=2K d_{ij}+O(1)=2K(R_i+R_j)+O(1)
\]
uniformly on all rectangles, with \(O(1)\) independent of all radii. Its linear coefficients \(\ell_{ij}\) are uniformly bounded by endpoint differences as in the original proof. With total-zero group masses g, the leading group-mass form is now exactly
\[
 2K\sum_{i\ne j}(R_i+R_j)g_i g_j=-4K\sum_i R_i g_i^2 .
\]
Thus there is no unbounded radial-ratio angular perturbation. The error in the group block and the mixed mass/first-moment block are uniformly bounded, all second moment terms cancel exactly, and the first-moment block is still \(-2\sum_i v_i(p_i^{(1)})^2\) with fixed positive v_i. Completing the square proves CND once \(\min R_i\) exceeds a single threshold depending on the fixed bearings and intervals. No constant depends on the number or spacing of sample labels along the intervals.

The true tree distance integral now includes one additional finite discrete topology; joint positive quadrature of the finite menu of squared distances on the compact hinge-tuple × topology space uses actual trees with the positive stems and genuine pair prefixes. The centered real Hilbert residual and the audited finite tree-product / fixed-field finite-menu closure apply without change. This gives one compatible full price for the entire prescribed compact union on those fixed feet, with all within- and across-fibre distances exact.