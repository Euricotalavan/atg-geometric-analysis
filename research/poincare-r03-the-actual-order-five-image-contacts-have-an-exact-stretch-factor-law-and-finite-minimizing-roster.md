# The actual order-five image contacts have an exact stretch-factor law and finite minimizing roster

Use the fixed genuine \(P_5,r,L,H_0,f\) and marked caps \(H_n\) of the [fixed-lattice image-escape construction](poincare-r03-an-actual-order-five-cap-can-keep-one-odd-invariant-lattice-while-escaping-its-own-action-image.md). Thus \(D=\mathcal D(H_0)\) is the full old meridian disk set and \(D_n=f^nD\) is the full disk set of the actual \(H_n\) on the original level. Let \(\rho>1\) be the stretch factor of the chosen \(f\). In measured representatives normalize its two fixed rays so \(f\lambda_\pm=\rho^{\pm1}\lambda_\pm\) and \(i(\lambda_+,\lambda_-)=1\); write
\[
 s(a)=i(a,\lambda_-),\qquad m=\min_{a\in D}s(a),\qquad I=i(\lambda_+,r\lambda_+).
\]
Then \(m,I>0\). The minimum among all actual cross-pair geometric intersection numbers and the minimum intersection with one's own image have the same leading term:
\[
 \min_{a,b\in D}i(f^na,r f^nb)\ \sim\
 \min_{a\in D}i(f^na,r f^na)\ \sim\
 m^2 I\,\rho^{2n}.
\]
For each fixed actual old plate rim \(e_i\), \(i=0,1\), the corresponding one-moving-bank minimum is
\[
             \min_{a\in D}i(f^na,e_i)\ \sim\
                    m\,i(\lambda_+,e_i)\rho^n.
\]
There is one finite nonempty subset \(D_{\min}=\{a\in D:s(a)=m\}\) of actual old disk-rim classes such that, for sufficiently large \(n\), all minimizing old rims in each display are in \(D_{\min}\). This need not select one unique rim. The laws concern geometric contact, not its [curve-graph translation counterpart](poincare-r03-the-actual-order-five-image-distance-has-twice-the-torelli-translation-slope.md), and do not recognize the original closed groups.

## 1. Normalize every genuine old disk by its intersection with the repelling lamination

Fix one hyperbolic metric on the actual closed surface and let \(\ell\) be its length function on measured laminations. We use continuity of geometric intersection and of this length, and the length-one section of the compact projective measured lamination space; see, for example, [Hensel–Sapir, *A projection from filling currents to Teichmüller space*, §2, physical PDF pp. 2–3](https://www.math.lmu.de/~hensel/papers/current-min.pdf#page=2). For geometric intersection the sign and measure conventions are those of the old surface. The repelling ray \([\lambda_-]\) lies outside the compact projective disk closure \(K=\overline{\{[a]:a\in D\}}\) by the supplied construction. Since \(\lambda_-\) is filling and uniquely ergodic, its zero-intersection set in projective measured laminations is the singleton \([\lambda_-]\). It follows that \(s(a)\ge c\ell(a)\) on \(D\) for some \(c>0\), by taking the minimum of the continuous positive intersection on the length-one section of \(K\).

There are only finitely many closed geodesic classes of any bounded length on a closed hyperbolic surface. Indeed, conjugate an axis of each deck representative to meet a fixed compact fundamental domain; a chosen base point in that domain is moved by at most the length bound plus twice its diameter, and proper discontinuity makes that list finite. Hence \(s\) has finite sublevels on the unweighted integral curves in \(D\). It attains a positive minimum, and there is \(\epsilon>0\) such that every \(a\notin D_{\min}\) satisfies \(s(a)\ge m+\epsilon\) (choose \(\epsilon\le1\) below the positive gap of the finite \(m+1\) sublevel).

Normalize \(K\) by \(i(\cdot,\lambda_-)=1\) and call the resulting compact set \(\widehat K\). In particular \(a/s(a)\in\widehat K\). The projective convergence \([f^n x]\to[\lambda_+]\) is uniform on \(x\in\widehat K\) by the ratio argument of the fixed-lattice construction. More directly, the ratio of the intersections with \(\lambda_+\) and \(\lambda_-\) is bounded on this compact initial section and decreases by the factor \(\rho^{-2n}\). After length-one normalization the denominator remains bounded above, so every projective accumulation point of any \(f^{n_j}x_j\) with \(n_j\to\infty\), \(x_j\in\widehat K\), lies in the singleton zero locus of the filling uniquely ergodic \(\lambda_+\). This gives the uniform convergence. On a neighbourhood of the attracting ray the section \(i(\cdot,\lambda_-)=1\) is continuous. The exact identity
\[
            i\bigl(\rho^{-n}f^n x,\lambda_-\bigr)
              =i(x,\lambda_-)=1
\]
therefore upgrades the convergence to \(\rho^{-n}f^n x\to\lambda_+\) uniformly in measured lamination space on \(\widehat K\).

## 2. Restore the true intersection weights and restrict all minimizers

The two measured limits \(\lambda_+\) and \(r\lambda_+\) are not the same projective ray by the supplied native construction. As the attracting ray is filling uniquely ergodic, \(I>0\). Continuity of \(i\) and of the measured action \(r\), with the uniform convergence just proved, now gives
\[
 \sup_{a,b\in D}
 \left|\frac{i(f^na,r f^nb)}{\rho^{2n}s(a)s(b)}-I\right|\longrightarrow0.
\]
For instance, if uniformity of the scalar limit failed, two sequences of normalized measured inputs would both converge to their displayed limits and continuity would give a contradiction. For a fixed essential old rim \(e_i\), the same argument gives
\[
 \sup_{a\in D}\left|\frac{i(f^na,e_i)}{\rho^n s(a)}-i(\lambda_+,e_i)\right|
 \longrightarrow0.
\]
The plate constant is positive because \(\lambda_+\) fills and \(e_i\) is a genuine essential curve. On each positive constant, write the uniform error as a scalar tending to zero. The lower estimates \(s(a),s(b)\ge m\) and an upper witness using any one fixed \(a_0\in D_{\min}\) (using it on both sides for the cross or own-image minimum) immediately give the three asymptotics.

For eventual localization, one nonminimal old input in the cross problem gives product at least \(m(m+\epsilon)\), whereas the fixed two-sided witness has product \(m^2\). The strict difference remains after sufficiently small uniform errors because \(I>0\); the same inequality suffices on the diagonal. For a plate rim, the corresponding products are \(m+\epsilon\) and \(m\), and its positive limit preserves the gap as well. All the minima exist also as minima of nonempty sets of nonnegative integers. Thus every true minimizing pair or rim in the displayed problems eventually comes from the finite genuine old roster \(D_{\min}\). The two-ray normalization still permits reciprocal rescaling; this changes \(s,m,I\) so that \(m^2 I\), \(m\,i(\lambda_+,e_i)\), and the minimizing rim set are unchanged.
