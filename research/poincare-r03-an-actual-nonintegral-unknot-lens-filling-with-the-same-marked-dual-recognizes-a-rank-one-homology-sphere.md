# An actual nonintegral unknot-lens filling with the same marked dual recognizes a rank-one homology sphere

**R555, genuinely marked rational recognition without a Casson hypothesis.** Let \(Y\) be an oriented integral homology three-sphere of framed instanton rank one, \(K\subset Y\) an actual knot, \(p>1,\ q\ge2,\ \gcd(p,q)=1\). Suppose there is a supplied homeomorphism from the genuine preferred \(\epsilon p/q\)-filling \(Y_{\epsilon p/q}(K)\) to one of the genuine known unknot models \(S^3_{\delta p/q}(U)\), where \(\epsilon,\delta=\pm1\). Require that it carry the actual surgery-dual homology class to plus or minus the actual surgery-dual class of that reference filling.

Then \(K\) bounds an actual disk and \(Y\) is homeomorphic to the standard \(S^3\). Neither a Casson hypothesis nor an orientation-preserving comparison is necessary here. This is not recognition from an arbitrary unmarked lens filling. Even a homeomorphism to the correct closed lens without the stipulated homology mark is not a hypothesis of this result.

## 1. The actual dual and the identical torsion characters

The genuine filling slope in the preferred basis of the knot exterior may be written \(p\mu+\epsilon q\lambda\). Choose a longitude of the attached solid torus, corresponding on the actual boundary to \(a\mu+b\lambda\). Then \(pb-\epsilon qa=\pm1\); hence \(a\equiv\pm q^{-1}\bmod p\). The knot's old preferred longitude has zero image in the exterior's integral homology. It follows that the actual surgery-dual homology class is \(\pm q^{-1}[\mu]\) in the resulting \(C_p\). Exactly the same argument in the actual reference unknot model gives that its dual homology class is \(\pm q^{-1}[\mu_U]\). Thus the supplied homeomorphism sends the old meridional generator to \(\pm[\mu_U]\), not merely to some unit.

For a nontrivial \(p\)-th root of unity \(\zeta\) consider the actual recipient character \(\mu\mapsto\zeta\). The **same** character takes \(\mu_U\) to \(\zeta^{\pm1}\). The [Turaev--Sakai surgery formula, Kadokami--Yamada Theorem 2.2, printed p.79](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EFA1B82DDC1DE6C5E2052CF17768F745/S0004972700038995a.pdf/div-class-title-a-deformation-of-the-alexander-polynomials-of-knots-yielding-lens-spaces-div.pdf#page=5) has denominator of absolute value
\[
                       |\zeta-1|\,|\zeta^{q^{-1}}-1|
\]
on both supplied fillings: the signs \(\epsilon,\delta\), as well as the possible orientation or generator reversals, do not affect this magnitude. The denominator factors are nonzero for all the considered roots, of any divisor order of \(p\). The reference numerator is exactly \(1\), since the reference is surgery on the actual standard unknot. The two actual torsions agree in absolute value under the marked homeomorphism. Hence the actual normalized symmetric Alexander polynomial \(D\) of \(K\) satisfies
\[
                           |D(\zeta)|=1
\]
at every \(p\)-th root, including \(1\) by normalization. If \(c_i\) is its integral cyclic coefficient register, Fourier orthogonality gives
\[
                         \sum_i c_i^2=1,\qquad \sum_i c_i=1.
\]
Thus the register consists of a single \(+1\) and zeros. Its symmetry implies the index of \(+1\) equals its negative modulo \(p\). A nonzero half-turn index when \(p\) is even has even coefficient for every symmetric integral Laurent polynomial, by pairing the distinct oppositely signed exponent positions; hence it cannot equal \(1\). For odd \(p\) the only possible index is already zero. Therefore
\[
                            D\equiv1\pmod{t^p-1}.                \tag{1}
\]

## 2. The nonintegral rank threshold forces the actual unknot

The genuine lens recipient has framed instanton rank \(p\) by [Baldwin--Sivek Corollary 4.7, physical p.26](https://arxiv.org/pdf/2004.08699#page=26); any actual orientation reversal preserves that rank.

Moreover the actual knot exterior is irreducible, with no need to assume that of the original. For a sphere in its interior, a genuine ball in the known lens bounds it. If that ball misses the connected filling solid torus it is already a ball in the exterior. If it contains the solid torus, undoing the actual Dehn filling inside the ball leaves the complementary punctured lens as an actual connected-sum piece of \(Y\). Its integral first homology is \(\mathbb Z/p\), which is then a direct summand of \(H_1(Y;\mathbb Z)\) by Mayer--Vietoris at the separating sphere, impossible. This is the same genuine sphere argument as in the [marked integer recognition theorem, §2](poincare-r03-an-actual-integral-unknot-lens-filling-with-unit-marked-core-recognizes-a-casson-zero-rank-one-homology-sphere.md#2-actual-orientation-pin-casson-and-the-disk-conclusion).

If the actual \(K\) has positive genus \(g\), apply the [arbitrary rank-one nonzero rational L-space surgery theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md). Its true irreducible-exterior conclusion is \(d=\deg D=g\) and its sharp actual L-space threshold gives \(2d-1\le p/q\). In particular
\[
                         d\le \left\lfloor\frac{p/q+1}{2}\right\rfloor .
\]
For \(p>2\), the right side is at most \((p+2)/4<p/2\), as \(q\ge2\). For \(p=2\), coprimeness gives \(q\ge3\) odd, and the bound is zero, already impossible if \(g>0\). In the former case all actual exponent positions in \([-d,d]\) are distinct modulo \(p\); so (1) gives \(D=1\), again contrary to \(d=g>0\). This proves that \(K\) has genus zero.

A true embedded genus-zero Seifert disk puts the knot in a genuine ball as the standard local unknot. Performing the real rational surgery there produces the punctured genuine unknot lens of order \(p\); the actual filling is thus a connected sum of \(Y\) with that known lens. Its sum sphere bounds a real ball since the recipient is a genuine irreducible lens. The punctured lens summand cannot be that ball because \(p>1\) and its first homology is nonzero. The punctured \(Y\) side is consequently a ball, and capping it recovers the standard sphere. This uses the actual supplied marked surgery, not a general recognition theorem for simply connected or rank-one manifolds.