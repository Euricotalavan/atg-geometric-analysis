# The actual cap abstract integral Alexander module embedding test is equivalent to the rational invariant-factor test

**R652 — an abstract integral module result, not a claim about the actual marked inclusion.** Retain a fixed actual cap torsion module \(D=\operatorname{coker}_{\Lambda}A(t)\), \(\Lambda=\mathbb Z[t,t^{-1}]\), or a finite direct sum of such fixed actual modules (take \(A\) block diagonal). Let \(\mathcal A_K=\operatorname{coker}_{\Lambda}G(t)\) be the actual original lower knot Alexander module with its integral square Seifert presentation. Each determinant has value \(\pm1\) at one. In the supplied geometrically disjoint collection row the exact actual marked map is known from the simultaneous-cut theorem, but we distinguish that map from the following purely existential algebraic test.

There exists some injective integral \(\Lambda\)-module map \(D\hookrightarrow\mathcal A_K\) if and only if there exists some injective \(\mathbb Q[t^{\pm1}]\)-module map
\[
            D\otimes_{\mathbb Z}\mathbb Q
                  \ \hookrightarrow\
           \mathcal A_K\otimes_{\mathbb Z}\mathbb Q .
\tag{1}
\]
Consequently this **abstract integral** compatibility is exactly the rational invariant-factor pairing test. It does not decide the natural geometric inclusion map; nor does it ensure an abstract injection over every field, a stronger independent condition. Clearing denominators below may alter reduction of the constructed map in finitely many characteristics.

## 1. Ordinary abelian torsion-freeness

The genuine square Laurent presentations of both indicated modules have determinants nonzero in the integral Laurent domain and nonzero modulo every ordinary prime \(p\), since their evaluations at one are \(\pm1\). Each square relation matrix defines an injective map between finite free \(\Lambda\)-modules (multiply by its adjugate to see this in the domain). Its reduction modulo \(p\) likewise gives an injective square map over \(\mathbb F_p[t^{\pm1}]\).

In particular if \(M\) is one of \(D,\mathcal A_K\), its exact sequence
\[
                 0\longrightarrow\Lambda^r
                   \xrightarrow{A_M}\Lambda^r
                   \longrightarrow M\longrightarrow0
\]
shows there is no nonzero \(p\)-killed element of the underlying ordinary abelian group. For example reduce this free abelian resolution modulo \(p\); the \(\operatorname{Tor}_1^{\mathbb Z}(M,\mathbb Z/p)\) group identifies with the kernel of the reduced presentation map and hence is zero. This group is exactly \(M[p]\). The same is true for every prime, proving ordinary abelian torsion-freeness, even though both modules are torsion as Laurent modules. This proof uses the actual integral presentations and does not assume any monicity or abelian finite generation. In particular their maps into their ordinary rationalizations are injective.

## 2. Clearing denominators on finitely many Laurent generators

Given an integral injection, its ordinary rationalization is injective since localization at nonzero integers is exact. Conversely supply a rational injection \(\phi:D\otimes\mathbb Q\to\mathcal A_K\otimes\mathbb Q\) as \(\mathbb Q[t^{\pm1}]\)-modules. Choose a finite \(\Lambda\)-generating list \(g_1,\ldots,g_u\) of \(D\), available from its actual finite presentation. For each \(\phi(g_i\otimes1)\) choose its expression as an ordinary rationalization class (equivalently a finite rational linear combination of actual integral module elements). A common nonzero positive integer \(c\) clears all the finitely many ordinary denominators, so
\[
              c\,\phi(g_i\otimes1)\in
                  \mathcal A_K\subset\mathcal A_K\otimes\mathbb Q
              \quad\text{for every }i.
\]
Define the integral linear map on the free \(\Lambda\)-generator module by these integral images. Every actual integral relation maps to zero after rationalization because \(\phi\) respects them as a Laurent map. Its value was already in \(\mathcal A_K\); ordinary abelian torsion-freeness makes the rationalization map of that module injective, so that relation really vanishes integrally. Therefore the map descends to an integral \(\Lambda\)-module homomorphism \(\psi:D\to\mathcal A_K\).

Its rationalization is \(c\phi\), which is injective. If an element of \(D\) maps to zero under \(\psi\), it maps to zero under \(c\phi\) after rationalization; hence it vanishes rationally. Its own ordinary abelian torsion-freeness then makes it zero integrally. This proves the claimed abstract integral injection.

Finally over the PID \(\mathbb Q[t^{\pm1}]\) the rational injection criterion is exactly that the sorted local invariant factors divide the corresponding sorted global ones after padding units at the beginning, by the elementary-divisor and explicit multiplication argument of the independent all-field test. Thus (1) is an effective necessary-and-sufficient criterion for *some abstract integral module injection*, while the all-field abstract condition retains its extra finite-prime tests. None of these existential algebraic maps is asserted to be the natural marked inclusion from an arbitrary geometric cap, and no geometric realization or source recognition follows.

**Exact antecedents.** Actual geometric local integral Alexander module: `poincare-r03-the-actual-isolated-clean-nested-preserved-cap-has-a-marked-local-alexander-module-whose-determinant-divides-the-original-lower-knot-polynomial.md` (@19:58:50.109950Z). Actual integral/field comparison: `poincare-r03-the-actual-isolated-preserved-cap-alexander-torsion-injects-integrally-in-every-field-and-in-rational-homology-sphere-cyclic-degrees.md` (@20:04:21.136423Z). Optional actual simultaneous disjoint-cap case: `poincare-r03-simultaneously-disjoint-actual-isolated-preserved-caps-have-an-injective-direct-sum-alexander-and-cyclic-torsion-budget.md` (@20:20:26.598501Z). The exact rational invariant-factor pairing is proved in `poincare-r03-the-actual-cap-alexander-module-embedding-obstruction-over-all-fields-has-an-exact-finite-prime-smith-test.md` (@20:28:58.297996Z). This note adds the independent ordinary torsion-freeness and denominator-clearing argument; it does not infer actual map preservation under arbitrary field or cyclic-degree quotient.
