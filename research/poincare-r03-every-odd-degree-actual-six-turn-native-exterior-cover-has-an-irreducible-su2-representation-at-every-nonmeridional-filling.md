# Every odd-degree actual six-turn native exterior cover has an irreducible SU(2) representation at every nonmeridional filling

Keep the genuine six-turn native exterior \(E_j\) of the real regluing in the [actual all-slope compact theorem](poincare-r03-the-actual-six-turn-native-knot-has-an-irreducible-su2-representation-at-every-nonmeridional-filling-at-every-nonzero-power.md). For every nonzero integer \(j\), every positive odd degree \(m\), and every actual nonmeridional slope on its genuine ordinary cyclic exterior cover \(E_{j,m}\), the actual filling has an irreducible \(SU(2)\) representation. This includes the true preferred zero slope. It does not require that the meridional cap of the degree-\(m\) cover be an integral homology sphere. No assertion at even degrees or about density of the irreducible images follows just from the odd-degree argument.

## Proof

Use the true primitive character \(\phi:\pi_1(E_j)\twoheadrightarrow\mathbb Z\) on the actual meridian. Its ordinary degree-\(m\) subgroup \(H_m=\ker(\phi\bmod m)\) is normal with actual cyclic quotient of order \(m\). The peripheral lattice of the genuine connected covering torus is
\[
     (\mu_m,\lambda_m)\longmapsto(m\mu,\lambda)
\]
because \(\phi(\mu)=1\) and \(\phi(\lambda)=0\). Use the actual primitive lifted meridian and longitude, not a multiple longitude; the latter bounds an actual lift of the genuine Seifert surface. In an ordinary non-IHS branched cap also this is the marked longitude of the real lifted surface.

Let \(p\mu_m+q\lambda_m\) be an actual primitive slope with \(q\ne0\). Its image on the base torus is \(mp\mu+q\lambda\). Put \(d=\gcd(|mp|,|q|)>0\), so the corresponding actual primitive base slope is
\[
                        (mp/d)\mu+(q/d)\lambda .
\]
This is genuinely nonmeridional and includes the case \(p=0,\ q=\pm1\), where \(d=1\) and the base slope is the true preferred zero. The actual all-slope compact theorem supplies an irreducible representation \(\rho\) of the base filling group; regard it as an irreducible representation of \(\pi_1(E_j)\) by the true filling quotient. Its restriction to \(H_m=\pi_1(E_{j,m})\) kills the primitive covered slope, since the actual image of that slope is the \(d\)-th power of the killed base primitive peripheral element. Thus the restriction extends over the genuine named filled cover. This asserts extension of a homomorphism, not an unbranched covering of the two filled manifolds when \(d>1\).

It remains to prove irreducibility of the restriction. Put \(L=\rho(\pi_1(E_j))\) and \(A=\rho(H_m)\). The latter is normal in \(L\) and \(L/A\) is a quotient of the cyclic group of odd order \(m\). If \(A\) were central in \(SU(2)\), the cyclic quotient \(L/A\) would make \(L\) abelian: every element of \(L\) is a power of one lift times a central element. If \(A\) were abelian but not central, the centralizer of any of its noncentral elements is its unique maximal circle torus \(T\); in particular \(A\subset T\) and its centralizer is exactly \(T\). Normality of \(A\) implies \(L\) normalizes its centralizer \(T\). Irreducibility of \(\rho\) says \(L\) is nonabelian, hence is not contained in \(T\); it therefore surjects to \(N(T)/T=C_2\). But \(A\subset T\), so this would be a surjection from the odd cyclic quotient \(L/A\) to \(C_2\), which is impossible. Hence \(A\) is nonabelian. In \(SU(2)\) that is precisely irreducibility, and surjecting to the true filled cover group presentation leaves the same nonabelian image.

For \(q=0\) the primitive covered slope is the meridian, and the earlier [genuine all-degree hidden family](poincare-r03-the-actual-six-turn-native-cyclic-branch-family-hides-finite-targets-in-every-degree-and-its-fifth-degree-is-integral.md) supplies dense images on the arbitrarily large finite-target-hidden sequence, not for every \(j\ne0\). This not-needed case is recorded separately to avoid an unconditional meridional assertion. ∎