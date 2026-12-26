# Actual same-signed-product fibre-meridian splices over a nonstandard simply connected source have a density-zero product register

**R604 — exact uniform unbounded density obstruction, not a general surgery classification.** There exists a set \(\mathcal D\subset\mathbb N\) of natural density zero with the following property. Let \(P\) be the supplied actual oriented fibre-meridian splice of two independently known nontrivial torus-knot exteriors with genuine signed coprime parameter pairs \((c,d),(u,v)\), satisfying
\[
              cd=uv=\varepsilon n,\qquad n\ge6,\quad \varepsilon\in\{1,-1\}.
\]
The two parameter pairs need not be equal; only their signed products agree. Suppose an actual nonlocal knot \(C\) in a closed oriented simply connected irreducible three-manifold \(Q\), hypothetically not the known sphere, admits a genuine reduced nonzero preferred surgery to this actual \(P\). Then \(n\in\mathcal D\).

More specifically there is a true actual hyperbolic fibre-knot exterior in the **same unchanged \(Q\)** whose reduced positive slope, after a full mirror if needed, gives the same oriented splice (or its fully mirrored orientation) with numerator \(h=n^2-1\) and denominator \(1\le b\le10\). Necessarily there is a unit \(j\bmod h\) with
\[
                              b j^2\equiv \varepsilon n\pmod{n^2-1}.
                                                               \tag{1}
\]
Define
\[
 \mathcal D_{b,\varepsilon}
  =\{n\ge6:\ \gcd(b,n^2-1)=1,\ 
           \exists j\in(\mathbb Z/(n^2-1))^\times,\
                 b j^2\equiv \varepsilon n\bmod(n^2-1)\},
 \qquad
 \mathcal D=\bigcup_{b=1}^{10}\ \bigcup_{\varepsilon=\pm1}\mathcal D_{b,\varepsilon}.
\]
Each displayed \(\mathcal D_{b,\varepsilon}\) has natural density zero. Hence the same conclusion holds for their finite union. This is an obstruction on the integer products, not a density measure on abstract three-manifold homeomorphism types, nor an occurrence claim for the remaining products. Opposite signed products are not covered.

## 1. Actual same-source and same-recipient terminal denominator

Both genuine banks of \(P\) are irreducible known torus-knot exteriors with injective torus boundary, and the actual splice preserves this injection. Its genuine first homology is cyclic of order \(|cd\,uv-1|=h\). It is \(SU(2)\)-abelian by the actual Sivek–Zentner character theorem and cyclically finite by [the genuine all-ordinary-cyclic-cover theorem for these supplied splices](poincare-r03-an-actual-two-torus-knot-fibre-meridian-splice-has-cyclic-homology-in-every-ordinary-cyclic-cover-and-is-automatically-cyclically-finite.md). These are properties of this actual known supplied recipient, not hypotheses inferred just from \(H_1\).

The genuine nonlocality of \(C\) in irreducible \(Q\) gives an irreducible exterior and genuine positive minimum Seifert genus. Its supplied recipient has the above cyclically-finite \(SU(2)\)-abelian structure, so the actual rank-one ambient surgery/fibration theorem and [the true square-slope genus budget](poincare-r03-an-actual-cyclically-finite-su-two-abelian-surgery-descends-to-a-hyperbolic-fibre-with-an-exact-square-slope-budget.md) apply. Its freely periodic case recognizes the original \(Q\), contrary to the stipulated nonstandard source, and the genuine pseudo-Anosov case has actual hyperbolic exterior. Any actual remaining toroidal case supplies the genuine suspended reducing torus of [the same-recipient fibre-meridian splice dichotomy](poincare-r03-an-actual-toroidal-knot-with-a-supplied-fibre-meridian-splice-recipient-has-an-injected-pocket-or-one-solid-torus-companion-step.md), current 19:36:22.088398 UTC. Its first injected case is impossible by [the complete analytic injected-splice veto](poincare-r03-no-actual-injected-toroidal-step-survives-in-a-two-torus-knot-fibre-meridian-splice-over-a-nonstandard-simply-connected-prime.md), current 19:50:39.603185 UTC. Thus its actual alternative is one genuine source-side ordinary solid-torus companion step, preserving this same actual recipient in the same actual oriented \(Q\) and giving a genuine hyperbolic fibred knot. The true denominator of that companion slope is \(b_{\rm old}r^2\) with \(\gcd(a,r)=1\), so no cancelling or changing of numerator; the companion is itself nonlocal by the genuine radial tube argument.

In either case we have the true meridional cap \(Q\) and a genuine nonmeridional surgery on an actual hyperbolic exterior in that \(Q\), with the same genuine \(P\). For such actual caps, [the negatively curved cap theorem, actual threshold eleven](poincare-r03-an-actual-atoroidal-su-two-abelian-recipient-with-a-large-terminal-companion-denominator-admits-strictly-negative-curvature.md) gives an actual compact strictly negatively curved metric on \(P\) if the reduced denominator is at least eleven. Its metric proof uses the actual meridional simply connected cap (\(L(\mu)\le6\)), the genuine maximal-cusp area bound, the true slope distance and the strict \(2\pi\) theorem, not an assumption of atoroidality of the recipient. This is impossible for this exact \(P\) because its genuine seam supplies an injected \(\mathbb Z^2\) subgroup, contrary to Preissmann. Thus the actual terminal denominator is \(1\le b\le10\), including when the original supplied exterior was itself hyperbolic. The positive numerator is \(h\) by ordinary primitive cap homology after a full orientation mirror if necessary. Mirroring both genuine torus-knot banks changes both signed products together, hence still gives the stipulated same-sign equal-product form with one of the two values of \(\varepsilon\). The genuine actual linked meridian mark of [the exact all-character integral register](poincare-r03-an-actual-fibre-meridian-torus-knot-splice-surgery-has-an-exact-all-character-integral-alexander-coefficient-register.md), or just its actual linking form comparison, gives \(bj^2\equiv\kappa U\bmod h\), \(\kappa=h/(LU-1)=1,\ U=\varepsilon n\), proving (1). In particular \(j\) is the actual unit in the terminal surgery's meridian coordinate, not an independently chosen root at each prime.

## 2. A uniform finite-denominator density-zero sieve

Fix \(b\in\{1,\ldots,10\}\) and \(\varepsilon\in\{\pm1\}\) once and for all. Let \(p\equiv3\bmod4\) be any prime not dividing \(b\). If \(n\equiv1\) or \(-1\bmod p\), then \(p\mid n^2-1\). The necessary congruence (1), reduced modulo \(p\), gives
\[
                 j^2\equiv b^{-1}\varepsilon n \pmod p,\qquad
                 j\not\equiv0\pmod p .
\]
Write the Legendre symbol in this prime as \((\cdot/p)\). The two candidate nonzero residues of \(b^{-1}\varepsilon n\) at \(n\equiv+1,-1\bmod p\) have opposite quadratic-character signs, because \((-1/p)=-1\) for \(p\equiv3\bmod4\). Exactly one of these two residue classes of \(n\) is therefore **forbidden** for *any* actual mark \(j\) of that fixed \(b,\varepsilon\). Define its value explicitly as \(\eta_p=-\left(\frac{b^{-1}\varepsilon}{p}\right)\in\{1,-1\}\), so if \(\eta_p=+1\) we forbid \(n\equiv+1\) and if \(\eta_p=-1\) we forbid \(n\equiv-1\). This is a necessary congruence obstruction on \(n\) alone, with no dependence on the chosen \(j\).

For any finite set of such distinct primes \(p_1,\ldots,p_k\), the actual candidate integers in \(\mathcal D_{b,\varepsilon}\) avoid their one respective forbidden residue class. By the ordinary Chinese remainder theorem, the set of all integers satisfying just these necessary conditions is periodic modulo \(P_k=\prod_i p_i\), with precisely \(\prod_i(p_i-1)\) residues in each full period. Its natural density is therefore exactly \(\prod_i(1-1/p_i)\), and the upper natural density of \(\mathcal D_{b,\varepsilon}\) is at most this product for every \(k\).

For completeness the reciprocals of the primes \(p\equiv3\bmod4\) have divergent sum, with a short Euler product proof requiring no prime classification of a hypothetical manifold. Let \(\chi_4\) be the real character modulo four, zero on even integers, \(+1,-1\) on integers \(1,3\bmod4\), respectively. For real \(s>1\), unique factorization and absolute convergence give the ordinary Euler products for \(\zeta(s)\) and \(L(s,\chi_4)=\sum_{m\ge0}(-1)^m/(2m+1)^s\). This latter alternating series converges uniformly for \(s\ge1\) by its alternating-tail bound, with value \(\pi/4>0\) at \(s=1\). Thus \(\log L(s,\chi_4)\) remains bounded as \(s\downarrow1\), while \(\log\zeta(s)\) diverges. Cancelling the factors from primes \(1\bmod4\) in their ratio gives
\[
 \log\zeta(s)-\log L(s,\chi_4)
  =-\log(1-2^{-s})+
      \sum_{p\equiv3\ (4)}\bigl[\log(1+p^{-s})-\log(1-p^{-s})\bigr]
  =2\!\sum_{p\equiv3\ (4)}p^{-s}+O(1).
\]
Here the uniform error follows by expanding the two logarithms, since the remaining odd powers are bounded by a constant times \(p^{-3}\) for \(p\ge3,s>1\), summable over the positive integers. Hence the sum of \(p^{-s}\) over these primes diverges as \(s\downarrow1\); since each \(p^{-s}\le1/p\), the reciprocal sum diverges as well. Omitting the finitely many prime divisors of \(b\) does not change that. Taking these primes in the CRT product therefore makes it tend to zero, by \(1-x\le e^{-x}\). The upper natural density of \(\mathcal D_{b,\varepsilon}\) is zero, yielding its genuine natural density zero. A finite union of the twenty such sets also has upper density, and hence density, zero.

This gives the asserted unbounded necessary density condition. No theorem on nonintegral toroidal surgeries of knots in the **known** sphere is imported to the hypothetical source. The actual topology supplies a same-recipient hyperbolic terminal stage and uniformly bounded denominator; the sieve then uses only its genuine linking mark. In particular this does not invoke the known-sphere classification used for the same-product density result of [Sivek–Zentner, *Surgery obstructions and character varieties*, Theorem 5.7, physical p.22](https://arxiv.org/pdf/1912.01866#page=22). The present statement is on the different scoped actual simply connected ambient problem. It does not recognize \(Q\), classify the remaining products, or assert a density-zero obstruction for opposite signed products. \(\square\)
