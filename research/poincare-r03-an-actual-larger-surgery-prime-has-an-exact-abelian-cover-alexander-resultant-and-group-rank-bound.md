# An actual larger surgery prime has an exact abelian-cover Alexander resultant and group-rank bound

Supply an actual framed-rank-one oriented integral homology sphere \(Y\), a genuine knot in it, and an actual rank-minimal preferred integer surgery with coefficient \(\epsilon pq\), \(\epsilon=\pm1\), \(p>q>1\), \((p,q)=1\). Assume the genuine prime decomposition has exactly two nonunit factors \(M_p,M_q\) of respective homology orders \(p,q\), and possibly additional genuine order-one factors. Neither nonunit factor is assumed to be a lens or initially finite. Let \(P(x)\) be the actual normalized local aggregate Laurent polynomial of [the genuine two-summand normalized-local-factor theorem](poincare-r03-an-actual-two-summand-rank-one-surgery-has-a-normalized-local-alexander-factor-and-one-possible-endpoint.md), grouping all actual order-one factors with the smaller prime (their supplied rank one follows from rank-minimality). Put \(d=\deg P\), and let \(\eta\) be its true full-polynomial endpoint coefficient (zero when \(pq\) is even).

Write \(\widetilde M_p\) for the actual connected degree-\(p\) cover by the kernel of abelianization of \(M_p\). Then:

* \(\widetilde M_p\) is a rational homology sphere exactly when \(P\) has no zero at a \(p\)-th root of unity. In that case its integral first-homology order is exactly
\[
              |H_1(\widetilde M_p;\mathbb Z)|
                 =\left|\prod_{\xi^p=1}P(\xi)\right|
                 =\left|\operatorname{Res}(x^p-1,x^dP(x))\right|.
\tag{1}
\]
In the other case its first Betti number is nonzero and is between the number of those distinct roots and their total multiplicity in \(P\), inclusive, hence at most \(2d\).
* The genuine group of the smaller prime is cyclic, and the actual larger-cover group has minimum number of generators bounded by \(2d\) if \(\eta=0\), and by \(\lfloor p/q\rfloor+1\) if \(\eta=1\).
* If (1) is one, then \(\widetilde M_p\) is an actual integral homology sphere. If in addition the **actual** \(\pi_1(M_p)\) is finite, it is \(C_p\) or \(2I\times C_p\), the latter only for \((p,30)=1\), where \(2I\) is the binary icosahedral group. In particular the second group is impossible if \(p\) is divisible by 2, 3, or 5. There is no topology recognition of either closed factor or its cover.

These are equality and bounds for the genuine specified prime factors of the actual supplied surgery. No Alexander polynomial is asserted realized by such a surgery merely because its resultant has modulus one.

## 1. Exact nontrivial character homology and torsion of the actual larger prime

Coprimeness and cyclic filled homology make \(H_1(M_p;\mathbb Z)=C_p\), and the true projected old meridian \(u_p\) is a generator. The genuine total framed rank \(pq\), genuine connected-sum rank multiplicativity and Euler bounds imply the prime ranks equal their respective homology orders. Thus the normalized-local-factor theorem applies after grouping all order-one factors with \(M_q\), giving
\[
   D(t)=T_{p,q,\mathrm{sym}}(t)\,
       \big(P(t^q)+\eta\,t^{-(p+q)/2}(t^p-1)(t^q-1)\big)
\tag{2}
\]
when both orders are odd, and the same formula with no second term in even parity. Here \(D(1)=P(1)=T_{p,q,\mathrm{sym}}(1)=1\); the actual degree radius of \(P\) is at most \(\lfloor\lceil p/q\rceil/2\rfloor\). The real centered \(T_{p,q,\mathrm{sym}}\) is the ordinary reciprocal mixed-root divisor and at any nontrivial \(p\)-th root \(\zeta\) has nonzero absolute value
\[
                     |T_{p,q,\mathrm{sym}}(\zeta)|
                                  =q\,\frac{|1-\zeta|}{|1-\zeta^q|}.
\tag{3}
\]
Indeed cancel the limiting ratio \((1-t^{pq})/(1-t^p)\) at that root, which has value \(q\), and use \((p,q)=1\); the centering monomial has modulus one. Formula (2) gives its actual remaining factor \(P(\zeta^q)\).

Give the genuine total filled comparison the character sending its true old meridian to \(\zeta\), a nontrivial \(p\)-th root, so its restriction is nontrivial on \(M_p\) and trivial on the actual complement (of homology order \(q\), including any actual order-one closed factors). The genuine knot-exterior character homology in degree one equals that of the actual total filled manifold: its real attaching torus and filling solid torus are acyclic for this character, because the true meridian maps to \(\zeta\ne1\) and the core of the integer attachment is that meridian up to sign. By the genuine connected-sum sphere Mayer--Vietoris sequence this degree-one character group is precisely that of \(M_p\). Explicitly the other punctured factor has trivial character and zero rational first homology; the map on degree-zero homology of the sum sphere to this punctured factor is an isomorphism, while the nontrivial punctured factor has zero \(H_0\). Puncturing the nontrivial factor changes no first homology. Thus no extra degree-one character term survives from the actual summing sphere. The exterior may itself have an old closed factor; the true cyclic-cover Mayer--Vietoris leaves its actual Alexander module unchanged, since its genuine lifted order-one punctured summands have zero integral \(H_1\).

For the genuine exterior infinite cyclic chain complex over \(\mathbb C[t,t^{-1}]\), the universal-coefficient Tor term from its degree-zero homology is zero at \(\zeta\ne1\), since that module is \(\mathbb C[t,t^{-1}]/(t-1)\). Hence this actual first character homology is the specialized genuine Alexander module. In the invariant-factor decomposition over this PID each summand with factor \(t-\zeta\) contributes one dimension, at most its root multiplicity. Its module order is \(D\). By (2)--(3) the dimension is nonzero exactly when \(P(\zeta^q)=0\), and lies between one and the multiplicity of that root in \(P(\zeta^q)\). If the convention uses \(\zeta^{-1}\) for the character module the same statements hold by reciprocity. For the latter multiplicity, the power map \(t\mapsto t^q\) has nonvanishing derivative at nonzero roots, so it is exactly the multiplicity of \(\zeta^q\) in \(P(x)\). Nontrivial character \(H_0\) and \(H_3\) of the closed oriented rational homology sphere \(M_p\) vanish, and Euler characteristic zero gives \(H_2\) dimension equal to \(H_1\). Thus its actual character chain complex is acyclic exactly when \(P(\zeta^q)\ne0\).

Taking all genuine cyclic character blocks in the connected \(p\)-fold abelian cover gives
\[
               b_1(\widetilde M_p)
                   =\sum_{\zeta^p=1,\ \zeta\ne1}
                           \dim_{\mathbb C} H_1(M_p;\mathbb C_\zeta).
\]
The trivial block has zero degree-one homology. Since multiplication by \(q\) permutes the genuine \(p\)-characters, the bounds on character dimensions give the claimed distinct-root and multiplicity bounds, and the exact rational-homology-sphere condition.

Assume now all these actual nontrivial character complexes are acyclic. Use the [actual based sphere-sum torsion calculation with trivial-character complement](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md#1-a-true-rational-homology-sphere-summand-with-trivial-character-contributes-its-exact-order) on these true characters. The actual trivial complement, including all genuine order-one factors, contributes absolute factor \(q\). The genuine signed integer surgery's Turaev--Sakai torsion formula ([Kadokami--Yamada Theorem 2.2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EFA1B82DDC1DE6C5E2052CF17768F745/S0004972700038995a.pdf/div-class-title-a-deformation-of-the-alexander-polynomials-of-knots-yielding-lens-spaces-div.pdf#page=5)) gives the absolute total filled torsion \(|D(\zeta)|/|1-\zeta|^2\), since the genuine inverse surgery core maps to the true old meridian up to sign. Both formulas actually apply because acyclicity was just proved, independently of a lens model. Cancel the true complementary factor \(q\) and use (2)--(3):
\[
          |\tau(M_p,\chi_\zeta)|
                    =\frac{|P(\zeta^q)|}
                            {|1-\zeta|\,|1-\zeta^q|}.
\tag{4}
\]
The integral Fourier-chain determinant proof of [the actual flat-port integral cover theorem, §1](poincare-r03-the-actual-flat-torsion-ports-of-rank-minimal-summand-surgery-have-integral-homology-sphere-abelian-covers.md#1-an-exact-integral-cover-consequence-of-flat-absolute-torsion) in fact gives, for **any** actual cyclic-homology rational homology sphere with all nontrivial complexes acyclic,
\[
                  |H_1(\widetilde M_p;\mathbb Z)|
                  = p^2\prod_{\zeta^p=1,\ \zeta\ne1}
                                  |\tau(M_p,\chi_\zeta)|.
\]
Its proof has a \(p^2\) trivial-character block independent of the other torsions because the induced actual \(H_3\) generator pushes forward with degree \(p\); the character-Fourier cell determinants cancel by \(\chi(M_p)=0\). It does not need their product to be \(p^{-2}\) until the flat conclusion. Substituting (4), the two denominator products are each \(p\) since \(\prod_{\zeta\ne1}|1-\zeta|=p\) and the \(q\)-power map permutes them. The numerator product is precisely the absolute product over all \(p\)-th roots of \(P\), including its augmentation value one. Centering by \(x^d\) changes no absolute factor and the monic cyclic modulus resultant is precisely this product. This proves (1) for the actual cover, not merely rational acyclicity.

## 2. Genuine group-rank bound and the conditional finite models

Extract the actual boundary-prime exterior as in [the genuine fibred filling-cover theorem, §2](poincare-r03-an-actual-fibred-knot-filling-has-a-cyclic-cover-graph-rank-bound-and-rank-one-triples-saturate-it.md), retaining its genuine old closed integral-homology-sphere factor. It is irreducible and cannot have compressible boundary, because then it is a solid torus and its true surgery yields only a single nonunit prime. Its genuine old meridian cap is rank one and genuine comparison cap rank-minimal. The actual rational rank-one surgery theorem gives the connected actual bundle with genus \(g=\deg D\). The two genuine nonunit primes remain in this actual cap. The true cyclic filling-cover graph and Grushko give, keeping all actual vertex groups,
\[
               (p-1)(q-1)+q\,r(\pi_1\widetilde M_p)
                         +p\,r(\pi_1\widetilde M_q)
                      \ \le\ 2g ,
\tag{5}
\]
where \(r\) is the minimal number of generators. The actual further vertex terms are nonnegative and can be dropped for this bound. All new order-one primes are in fact trivial-group by [the actual order-one and smaller-prime theorem](poincare-r03-actual-rank-minimal-surgery-creates-no-nontrivial-group-homology-sphere-factor-and-its-smaller-two-port-factor-group-is-cyclic.md); its §2 also already proves that the actual smaller prime group is \(C_q\). For clarity that conclusion uses the genuine pure flat smaller port and its integral-homology abelian cover, which if nontrivial has group rank at least two; (5), \(2g\le pq+1\), and \(2p>p+q\) make this impossible. No topology is inferred from that cyclic group.

If \(\eta=0\), the actual centered polynomial (2) gives the exact degree equality \(2g=(p-1)(q-1)+2qd\), since both factors are monic in their centered leading terms. Hence (5) gives \(r(\pi_1\widetilde M_p)\le2d\). If \(\eta=1\), both orders are odd and the endpoint correction lies in a strictly higher degree than \(P(t^q)\): by the proved local bound \(2q d\le p+q-1\). Its actual degree is \((p+q)/2\). Therefore in this case \(2g=(p-1)(q-1)+p+q=pq+1\), and (5) gives \(r(\pi_1\widetilde M_p)\le \lfloor(p+q)/q\rfloor=\lfloor p/q\rfloor+1\).

If the exact resultant of (1) is one, the actual cover has zero integral first homology and genuine orientable Poincare duality makes it an integral homology sphere. If the actual group of \(M_p\) is additionally finite, the [actual finite group with integral abelian-cover theorem](poincare-r03-an-actual-finite-group-rational-homology-sphere-with-integral-abelian-cover-has-only-cyclic-or-binary-icosahedral-times-cyclic-group.md) applies exactly: the actual covering group's finite perfect kernel is trivial or binary icosahedral, and its genuine free orientation-preserving deck and group-cohomology conditions exclude an outer action or common prime factors with the cyclic quotient in the nontrivial case. It gives the two stated abstract group possibilities. No statement here identifies the topology of an arbitrary finite-group closed ambient.

For example the normalized local registers \(x+x^{-1}-1\) when \((p,6)=1\), and \(x^2-x+1-x^{-1}+x^{-2}\) when \((p,10)=1\), have no \(p\)-th zeros and the claimed norm is one even when the pure values are not all individually flat. This is an exact computation: up to unit monomials these are \(\Phi_6,\Phi_{10}\), respectively, and their ordinary binomial quotients are \((1-x^{2a})(1-x)/((1-x^2)(1-x^a))\) for \(a=3,5\). All exponents in this expression are units modulo \(p\) under the stated coprimality, so products of their absolute values over nontrivial \(p\)-th roots cancel exactly; their augmentation is one. More generally for any normalized product of cyclotomic factors of orders coprime to \(p\), the same product cancellation follows from the ordinary Möbius binomial formula for each cyclotomic polynomial and its augmentation-one normalization. This provides genuine additional integral-cover cases once those actual local factors are supplied, without an occurrence claim.