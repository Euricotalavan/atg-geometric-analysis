# The actual two-lens genus threshold detects interface compression in an odd opposite-lid cap

Keep a supplied actual odd opposite-lid chart \(P(p,q)\) and an actual handlebody cap, with four-holed interface \(S\). Suppose the actual original \(Y\) is identified with Caudell's oriented Poincaré homology sphere \(\mathcal P\). Let \(K\) be the true restoring core, let \(\sigma\) be the four-holed boundary slope, and suppose its preferred coefficient \(N\) is positive and its actual filling is a connected sum of exactly two nontrivial lenses. Then
\[
 S\text{ compresses}\quad\Longleftrightarrow\quad N>2g(K)-1,
 \qquad
 S\text{ injects}\quad\Longleftrightarrow\quad N=2g(K)-1.
\]
The equivalence does not assert a realization of the critical case, and does not require an involution extending over the cap.

## 1. The genuine two-lens compression has one proper arm

A compression of the supplied interface gives the genuine separating disk and its actual two solid arms; see [the marked compressible surgery comparison, §§1–2](poincare-r03-every-actual-compressible-opposite-lid-cap-has-a-noncircular-sphere-recognition-test.md). The four-holed marking gives the actual \(\sigma\)-filling as the parent lens \(L(p,q)\) and the two actual arm lens caps. The signed winding \(m_i\) at a unit arm is of absolute value one and contributes a 3-sphere, and a proper arm of absolute winding \(m_i>1\) contributes a genuine lens of that order. Since \(p>1\) and this actual surgery has exactly two nontrivial lens summands, exactly one arm is proper. The [actual signed connector and W-core marking, §§1–2](poincare-r03-actual-odd-opposite-lid-caps-with-a-compressible-interface-have-a-complete-finite-group-roster.md) identifies this original \(K\) as the genuine cable of the inner companion core \(J\) in \(Y\), with winding \(m>1\) and coefficient of absolute value \(p\). In preferred oriented coordinates write \(r\mu_J+m\lambda_J\) on the real companion torus. The physical fibre annulus makes the true other filling slope on \(K\) the integral cable coefficient \(rm\); it is the stated \(N>0\), hence \(r=p>0\). The connected-sum formula for this same marked annulus gives an actual lens filling of \(J\) at \(p/m\), and \(\gcd(p,m)=1\). These are comparisons of actual slopes and companion, not of homology-order factors alone.

## 2. Compute a page of the actual cable, and apply the strict result

Use a minimal actual oriented Seifert surface \(F\) of \(J\), truncating it to the actual preferred longitude on \(\partial N(J)\). Take \(m\) disjoint coherently oriented parallel copies of this truncated \(F\) outside \(N(J)\), and take \(p\) disjoint coherently oriented true meridional disks inside \(N(J)\). On their shared physical torus put their boundaries into the rectangular \(p\)-meridian by \(m\)-longitude grid. At its \(pm\) real intersections do the oriented corner smoothing with a local band in the torus collar. The balls for these saddles are disjoint, the two lists of surfaces come from opposite sides of that collar, and the new boundary is the coherently smoothed staircase with total class \(p\mu_J+m\lambda_J\). This is the usual two-sided meridian disk construction of the torus-knot page, except that the true outside longitude disks are replaced by the actual \(F\)'s; compare the original [Ozawa state surface construction, *Coexistence of coiled surfaces and spanning surfaces for knots and links*, §1.2, physical PDF p. 2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/649DF174B9C1828AEC62B3AF06CC23FE/S1446788715000166a.pdf/coexistence_of_coiled_surfaces_and_spanning_surfaces_for_knots_and_links.pdf#page=2). Each resolved component advances in both oriented directions on the torus, so all are essential and coherently oriented. Parallelism on the torus and primitivity of their sum give just one loop, isotopic on the *marked* torus to the cable \(K\). Every starting piece retains uncut boundary intervals in this smoothing, so no closed connected component was created. The resulting orientable connected physical surface has
\[
 \chi=p+m(1-2g(J))-pm,\qquad
 2g(K)-1\le -\chi=2m g(J)+(p-1)(m-1)-1.
\]

Since the actual positive \(p/m\)-surgery on \(J\subset\mathcal P\) is a lens space, the L-space genus lower bound [Caudell, §1.3, physical PDF p. 2](https://arxiv.org/pdf/2101.01256#page=2) gives \(p/m\ge 2g(J)-1\). It is strict because \(m>1\) and \(p/m\) is reduced. Thus
\[
 N-(2g(K)-1)\ \ge\ p-m(2g(J)-1)>0
\]
whenever the actual \(S\) compresses. In the other direction, the [strict actual two-lens compression proof, §§1–2](poincare-r03-a-strict-genus-actual-two-lens-filling-in-the-poincare-sphere-forces-interface-compression.md) applies precisely when the displayed left side is positive. The same L-space genus bound for the original true \(K\) gives \(N\ge2g(K)-1\) because a connected sum of lenses is an L-space. Finally the actual Loop Theorem for this proper two-sided interface makes failure of injection equivalent to compression. This proves both equivalences without claiming that an unrecognized homotopy sphere is \(\mathcal P\), or that either alternative is forced at a given chart index.