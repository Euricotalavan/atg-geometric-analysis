# Genuine finite-hidden pseudo-Anosov maps can have logarithmically growing entropy and uniformly bounded mapping-torus volumes

Fix a finite target size \(B_0\ge2\), the actual known-sphere symmetric genus-three level \(S=A\cap B\), the genuine free orientation-reversing level involution \(\tau\), and the actual exchanged pair of disjoint nonparallel separating diskbusting curves \(c,d\) from the [high-distance finite-hidden construction](poincare-r03-the-actual-isolated-involution-regluings-can-have-arbitrarily-large-hempel-distance-with-no-small-finite-target.md). There exist actual orientation-preserving homeomorphisms \(f_n\) on this **same** level, for all sufficiently large positive integers \(n\), such that:

* Each \(f_n\) commutes on the nose with \(\tau\), is Torelli, and is a literal product of actual twists whose integer exponents are all multiples of \(L=\operatorname{lcm}(1,\ldots,B_0)\). Both of its genuine invariant measured projective laminations avoid both old disk-set closures.
* The classes are pseudo-Anosov, with \(\operatorname{ent}(f_n)=\log n+O(1)\). Their curve-graph stable translation lengths are bounded above and bounded below away from zero, uniformly in \(n\).
* The volumes of their genuine closed mapping tori \(T_{f_n}\) are bounded above independently of \(n\).

The varying \(f_n\) in this statement are actual gluing maps for the prescribed banks; their \(n\)-sequence is different from taking more powers of any one \(f_n\). The mapping tori are auxiliary genuine surface bundles, not the reglued homology spheres. No simultaneous uniform thick-axis or uniformity in the second gluing-power parameter is asserted.

## 1. The actual paired twist creates large annular separation in both half-orbits

Put \(h=T_c^L T_d^{-L}\), realized in the actual exchanged annuli by the mutually conjugate twist maps. From the cited high-distance construction take its genuine fixed commuting pseudo-Anosov \(P\) and replace it by a sufficiently large positive power that \(D=d_{\mathcal C}(c,P(c))>4\); this is possible by the positive pseudo-Anosov curve-graph translation length. Thus \(P\) and \(h\) commute with \(\tau\) and are true products of the \(L\)-multiple twists on actual curves. Set \(g_n=P h^n\), so \(g_n(c)=P(c)\).

Work in the actual annular cover about \(c\), with its arc-graph projection distance \(d_c\). The fixed curves \(P^{\pm1}(c)\) cut \(c\), since their curve-graph distance from \(c\) is \(D>4\). Both \(g_n^{\pm1}(c)\) also cut \(c\), because \(h\) fixes \(c\) and preserves intersection. [Watanabe, *Pseudo-Anosov mapping classes from pure mapping classes*, Lemma 2.6, PDF p.8](https://arxiv.org/pdf/1611.05119#page=8) applies to the actual multitwist \(h\): it contains a nonzero power of the \(c\)-twist, and other twist supports are disjoint from \(c\). It gives
\[
 d_c(g_nc,g_n^{-1}c)
     =d_c(Pc,h^{-n}P^{-1}c)\ge n-d_c(Pc,P^{-1}c).
\]
In particular we need no cancellation estimate treating disjoint support as pointwise trivial on the entire annular cover.

The annular domains \(Z_+=\operatorname{Ann}(g_n c)\) and \(Z_-=\operatorname{Ann}(g_n^{-1}c)\) meet exactly the hypotheses of [Watanabe, Proposition 3.6, PDF pp.13--14](https://arxiv.org/pdf/1611.05119#page=13) for \(g_n\) and \(g_n^{-1}\), respectively: each domain is at distance zero from its middle curve, the one-step displacement is \(D>4\), and equivariance identifies the needed two-step projection with \(d_c(g_n^{-1}c,g_nc)\), which eventually exceeds its threshold \(M+11\). The proposition gives
\[
 d_{\mathcal C}(c,g_n^i c)\ge i(D-4)+4\ (i\ge2),\qquad
 d_c(g_n^{\pm1}c,g_n^{\pm i}c)\le 11\ (i\ge1)
\]
where the latter follows by translating each same-direction tail estimate back by \(g_n^{\mp1}\). Thus \(\ell_{\mathcal C}(g_n)\in[D-4,D]\) using also the triangle-inequality upper bound. In particular \(g_n\) is pseudo-Anosov by Nielsen--Thurston and positive stable curve displacement.

Write \(\lambda_n^\pm\) for its two invariant foliations, using their genuine geodesic lamination supports for projection. The two tail bounds also give
\[
                      d_c(\lambda_n^+,\lambda_n^-)\ge n-O(1).
\]
For this passage, use the same annular-cover limit argument as [Leininger--Reid, *Pseudo-Anosov homeomorphisms not arising from branched covers*, proof of Lemma 4.1(iv), p.12](https://math.rice.edu/~ar99/no-branch_may2018-2.pdf#page=12): every covering arc of the supported end lamination is a limit of arcs from a Hausdorff subsequence of the corresponding curve orbit; isolated extra limit leaves may be discarded. For each fixed \(n\), projectivized measured convergence follows from pseudo-Anosov dynamics; the support of a measured limit lies in any geometric Hausdorff subsequential limit (every transverse flow box of positive limiting measure is eventually met). In the compactified annular cover the two endpoints of the lifts vary continuously at an arc which joins the two ends. Sliding two arc endpoints by small amounts changes the relative twist count against a fixed arc by at most a universal additive constant (at most one endpoint-order change on each boundary, seen in the lifted strip). Thus the actual end projection is within bounded arc-graph distance of the corresponding one-step projection, uniformly in this application. The projection diameters of the one-step simple curves themselves are bounded, and the previous display gives the asserted lower bound by the triangle inequality. Only filling pA ends after actual positive stable displacement are used.

## 2. True cylinder modulus gives exactly logarithmic entropy, and the WP route bounds actual volume

By [Leininger--Reid, Proposition 3.1, pp.4--5](https://math.rice.edu/~ar99/no-branch_may2018-2.pdf#page=4), the lower bound on the actual annular coefficient gives a true cylinder about \(c\) in the quadratic-differential metric at its balance point \(X_n\) on the Teichmüller axis of \(g_n\). Its modulus satisfies \(M_n\ge n/2-O(1)\). Let \(I=i(c,g_n(c))=i(c,P(c))>0\), fixed. The cylinder gives the two elementary extremal-length estimates
\[
 \mathrm{Ext}_{X_n}(c)\le 1/M_n,\qquad
 \mathrm{Ext}_{X_n}(g_n(c))\ge I^2 M_n .
\]
The first follows by restricting conformal metrics to the cylinder, where the core extremal length is reciprocal modulus. For the second use a conformal test metric which is the flat metric on the cylinder and zero outside (or approximate it from above by positive densities). Every representative of \(g_n(c)\) has at least \(I\) full traversals of the cylinder: one may move same-boundary arcs to that boundary and arrange each remaining traversing arc to cross the core once, so fewer would contradict geometric intersection. The test area is cylinder height times circumference, and each full traversal has length at least the height.

The point \(X_n\) lies on the actual Teichmüller axis, so \(d_T(X_n,g_n^{-1}X_n)=\operatorname{ent}(g_n)\). Equivariance of extremal lengths and their quasiconformal distortion bound give
\[
 e^{2\operatorname{ent}(g_n)}
      \ge \frac{\mathrm{Ext}_{X_n}(g_n(c))}{\mathrm{Ext}_{X_n}(c)}
      \ge I^2 M_n^2 .
\]
For the matching upper bound choose a fixed smooth reference surface and smooth representatives for the fixed map \(P\) and the annular twists. In each fixed annulus a smooth twist profile for \(h^n\) has derivative and inverse derivative bounded by \(C(1+n)\), since it is a shear with angular shift \(nL\) times the fixed profile; off the two disjoint collars it is the identity. Composing with the fixed representative of \(P\) changes only \(C\). Its quasiconformal dilatation is at most \(C'(1+n)^2\), by the ratio of maximal to minimal local singular values. This gives \(d_T(X,g_nX)\le\log(1+n)+O(1)\) for the fixed reference \(X\); the translation length is at most that displacement. Hence \(\operatorname{ent}(g_n)=\log n+O(1)\). Taking smooth representatives in this metric estimate does not replace the actual chosen commuting maps of §1.

In the Weil--Petersson completion choose a fixed augmented point \(w\) of the stratum pinching the two genuine disjoint curves \(c,d\). The twist subgroup about the pinched curves fixes each point of this stratum (its twists are trivial on the marked punctured components); see [Wolpert, *Geometry of the Weil--Petersson completion of Teichmüller space*, PDF p.40](https://arxiv.org/pdf/math/0502528#page=40). In the completion the distance is an extension of the ordinary WP distance, so for one fixed ordinary point \(X\)
\[
 \ell_{\mathrm{WP}}(g_n)\le d_{\mathrm{WP}}(X,g_nX)
    =d_{\mathrm{WP}}(P^{-1}X,h^nX)
    \le d_{\mathrm{WP}}(P^{-1}X,w)+d_{\mathrm{WP}}(w,X).
\]
The right side is independent of \(n\). The genuine mapping torus is hyperbolic by [Thurston's classical pseudo-Anosov fibre theorem, §5](https://arxiv.org/pdf/math/9801045#page=18), and [Kojima--McShane, Theorem 1.4, printed p.2406](https://msp.org/gt/2018/22-4/gt-v22-n4-p12-p.pdf#page=4) bounds its actual volume by \(\tfrac32\sqrt{2\pi|\chi(S)|}\,\ell_{\mathrm{WP}}(g_n)\). This proves the uniform volume bound directly, without using atoroidality or Dehn filling of any hypothesized drilled parent.

## 3. Make both endpoints good for the actual banks

For each fixed \(n\), apply the real paired-twist argument of [the actual high-distance construction, §2](poincare-r03-the-actual-isolated-involution-regluings-can-have-arbitrarily-large-hempel-distance-with-no-small-finite-target.md#2-move-both-endpoints-outside-both-true-disk-set-closures) to the two actual projective invariant laminations of \(g_n\). That proof used only the two old disk-set annular diameter bounds, a true test curve meeting \(c\) and missing \(d\), and that the two input laminations fill. They do fill here by §1. Therefore a sufficiently large integer \(k_n\) makes both endpoints of \(f_n=h^{k_n}g_nh^{-k_n}\) avoid both actual old disk closures. It is still an actual commuting homeomorphism and an actual product in the same \(L\)-multiple twists; no extension of \(P\) over the banks is assumed. Entropy and stable curve translation length are conjugacy invariants, and conjugate mapping tori are homeomorphic and have the same genuine hyperbolic volume by Mostow rigidity. All the claimed bounds therefore pass to these real \(f_n\).