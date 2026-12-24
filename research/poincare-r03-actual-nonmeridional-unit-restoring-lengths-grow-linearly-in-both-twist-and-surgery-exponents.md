# Actual nonmeridional unit restoring lengths grow linearly in both twist and surgery exponents

Use the genuine disk-seeded chart of the [uniform unit theorem](poincare-r03-every-genuine-nonmeridional-unit-filling-in-a-late-disk-seeded-twist-family-has-infinite-group.md): the actual common frontier \(F=\partial V=\partial H\) is closed, \(V\) is compact totally geodesic, \(H\) is the actual restoring handlebody, \(c_0\) its genuine separating meridian, and \(\delta\) the fixed actual separating annular hole. Write \(I=i_F(\delta,c_0)>0\), \(c_k=T_\delta^k(c_0)\), and \(w_0=\operatorname{arsinh}(1/\sinh(\ell_F(c_0)/2))\) for the half-width supplied by the Collar Lemma on this **one fixed** geodesic \(F\). For \(|k|\ge I+17\) and every nonzero signed genuine unit surgery \(\mu+q\lambda\), each actual restoring meridian \(\gamma\) satisfies
\[
     i_F(\gamma,c_0)\ \ge\ \max\{|k|-I-11,\ |q|-12\},
     \qquad
     \ell_F(\gamma)\ \ge\ 2w_0\max\{|k|-I-11,\ |q|-12\}.
\]
Thus these genuine lengths grow at least linearly in either unbounded parameter under the stated joint domain. This is not a conclusion about the \(q=0\) original.

## 1. Exact uniform annular bounds for the true disk curves

Use the annular diameter convention of the cited theorem. Use only the robust lower bound \(d_b(T_b^m x,x)\ge |m|\) for a curve \(x\) meeting \(b\), as in [Irmer §5.3, physical p. 15](https://faculty.sustech.edu.cn/wp-content/uploads/2020/04/2020042611173892.pdf#page=15), with negative signs by invariance and symmetry. The diameter of the union is at least this distance between the compared projected data. No finer additive displacement constant is used. [Brock–Leininger–Modami–Rafi Lemma 2.5, physical p. 7](https://www.math.toronto.edu/rafi/Papers/NUE-General.pdf#page=7) gives \(d_b(x,y)\le i_F(x,y)+1\) for annuli in the same diameter convention, where both projections are nonempty. Continue to use the actual Masur–Schleimer hole diameter \(11\) and the two-annulus Behrstock implication \(10\Rightarrow\le4\) with the cited precise hypotheses.

The actual unit collar adapter gives \(\gamma=T_{c_k}^j\beta_0\) for an actual \(\beta_0\in\mathcal D(H)\) and \(j=\pm q\). Set \(x=T_\delta^{-k}\gamma=T_{c_0}^jT_\delta^{-k}\beta_0\) and \(\delta_j=T_{c_0}^j\delta\). The annuli \(\delta,\delta_j\) overlap, using \(i(\delta,\delta_j)=|j|I^2>0\). The upper projection bound gives
\[
                     d_\delta(\delta_j,c_0),\ d_{\delta_j}(\delta,c_0)\le I+1,
\]
since \(i_F(\delta_j,c_0)=i_F(\delta,c_0)=I\), and in each equation both curves project. The actual \(x\) projects to \(\delta_j\) under its displayed expression, and by naturality, twist displacement and the genuine \(\delta\)-hole,
\[
     d_{\delta_j}(x,c_0)
        =d_\delta(T_\delta^{-k}\beta_0,c_0)
        \ge |k|-11.
\]
If \(\gamma\) meets \(\delta\), then \(x\) also projects to \(\delta\). For the stated \(|k|\) the last coefficient is strictly larger than \(4+(I+1)\). Hence \(d_\delta(x,\delta_j)\le9\); otherwise Behrstock would give \(d_{\delta_j}(x,\delta)\le4\) and \(d_{\delta_j}(x,c_0)\le4+(I+1)\). The triangle inequality gives \(d_\delta(\gamma,c_0)\ge|k|-9-(I+1)=|k|-I-10\). The intersection lower bound \(|k|-I-11\) follows. If \(\gamma\) misses \(\delta\), \(x=\gamma\) and the actual defined projection to \(\delta_j\) gives \(i_F(\gamma,c_0)\ge |k|-12\) directly. This is at least \(|k|-I-11\) because \(I\ge1\). No projection to \(\delta\) is used for \(\gamma\) in this second case.

For the surgery-exponent estimate, the actual \(c_k\) is diskbusting already for \(|k|\ge13\): any old meridian with zero intersection with \(c_k\) would give \(d_\delta(c_k,c_0)\le1+11\), since both the curve \(c_k\) and that disk project, and the [disjoint-curve annular projection bound, Masur–Minsky Lemma 2.3, physical p. 16](https://arxiv.org/pdf/math/9807150#page=16) is one on this closed surface. This contradicts \(d_\delta(c_k,c_0)\ge |k|\) for \(|k|\ge13\). Thus the annulus of \(c_k\) is itself a genuine hole for all old \(H\)-disks and has projection diameter at most eleven. Both old \(\beta_0,c_0\) and actual \(\gamma=T_{c_k}^j\beta_0\) project there. Therefore
\[
                  d_{c_k}(\gamma,c_0)\ge |j|-11 .
\]
The annular intersection upper bound then gives the additional \(i_F(\gamma,c_0)\ge |q|-12\).

## 2. The true collar and an explicit sufficient restoring threshold

For two distinct simple geodesics in the fixed metric, each geometric intersection with the center \(c_0\) crosses its embedded collar and costs at least \(2w_0\), as in the [actual one-step restoring proof, §2](poincare-r03-a-finite-actual-original-forces-a-short-restoring-meridian-on-each-chosen-geometric-far-cap.md#2-a-uniform-count-and-a-known-sphere-high-distance-control). The integer intersection bound here is positive; in particular \(\gamma\) is distinct from \(c_0\). The stated length bound follows.

Let \(L_h\) be the actual [Lackenby geodesic cutoff](https://msp.org/gt/2002/6-2/gt-v6-n2-p10-p.pdf#page=2) for this sole genus-\(h\) boundary \(F\). For every nonzero \(q\) it is sufficient that
\[
          |k|\ \ge\ \max\left\{ I+17,\ I+12+\left\lfloor L_h/(2w_0)\right\rfloor\right\}.
\]
More generally at any \(|k|\ge I+17\), it suffices that \(2w_0\max\{|k|-I-11,\ |q|-12\}>L_h\). Every actual restoring meridian then exceeds the cutoff in the real fixed metric, and the exact conclusions of the cited unit theorem follow with its unchanged hypotheses. These are explicit sufficient bounds, not an exact classification of early exceptional slopes and not a new geometric recognition of any closed manifold.
