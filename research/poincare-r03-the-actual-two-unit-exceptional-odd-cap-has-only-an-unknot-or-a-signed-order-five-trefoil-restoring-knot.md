# The actual two-unit exceptional odd cap has only an unknot or a signed order-five trefoil restoring knot

## 1. Exact scope and conclusion

Keep the genuine exceptional opposite-lid \(P(p,p-1)\), odd \(p\ge3\), its supplied genus-two handlebody cap \(H\), and the actual integral homology sphere \(Y\). Suppose the actual complementary four-holed sphere compresses into \(H\), and that both solid-torus arm windings of an actual compressing disk are units. If \(Y\) is \(\mathrm{SU}(2)\)-cyclic, the actual old restoring knot \(\rho\), in the recognized standard sphere, is either the unknot or a trefoil. More precisely, reverse the whole oriented comparison if necessary to make the actual restoring coefficient \(+p\), and put \(L_p^+=S^3_{+p}(U)\) for the unknot \(U\). Then:
* an actual output oriented as \(L_p^+\) forces \(\rho=U\);
* an actual output oriented as \(-L_p^+\) forces \(p=5\) and \(\rho\) to be the right-handed trefoil in this normalization.

There is no assertion deciding which orientation the supplied cap realizes. This is only the two-unit, compressible, cyclic branch.

## 2. Proof

Use the actual separating-disk/capping computation of *An actual compressible exceptional odd cap has a single nonunit arm and a marked cabling restriction if cyclic*, §§1–2. It applies to the specified physical disk: the two real order-one arm factors are standard spheres, and the actual opposite-lid factor is unoriented \(L(p,\pm1)\), hence oriented either \(L_p^+\) or \(-L_p^+\). The previous recognition of standard \(Y=S^3\) uses the actual hyperelliptic band quotient and Zentner's Proposition 9.1, not a simply-connected recognition hypothesis. The same genuine restoring torus has meridian distance one and numerator of absolute value \(p\), so the orientation reversal used here really makes this integer filling \(+p\) in the meridian/preferred-longitude coordinates of \(\rho\). In the first orientation apply [Kronheimer–Mrowka–Ozsváth–Szabó, Theorem 1.1, physical p. 1](https://annals.math.princeton.edu/wp-content/uploads/annals-v165-n2-p03.pdf#page=1), which detects the unknot from the same oriented surgery at the same slope.

For the second orientation use the usual integer surgery labels \(i\in\mathbb Z/p\), in which conjugation is \(i\mapsto-i\): in the capped-surface normalization the first Chern evaluation is \(2i-p\bmod 2p\) (reversing the generator merely changes the sign of \(i\)); see [Ozsváth–Szabó, integer surgery, Theorem 2.3 and the capped-surface evaluation, physical pp. 9–10](https://arxiv.org/pdf/math/0410300#page=10). Thus \(0\) is the unique spin label, since \(p\) is odd. An orientation-preserving comparison with \(-L_p^+\) induces an affine isomorphism on the \(\operatorname{Spin}^c\) torsors. It preserves their unique spin elements, so its action on labels is multiplication by a unit \(w\bmod p\). Orientation reversal changes the sign of \(d\); using the same labels on \(L_p^+\) here is harmless up to changing \(w\).

Let \(V_i\) be the vertical tower exponents of \(CFK^\infty(\rho)\). [Ni–Wu, Proposition 1.6 and Remark 2.10, physical pp. 3 and 8](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=3) give
\[
 d(S^3_{+p}(\rho),i)=d_+(i)-2\max(V_i,V_{p-i}),\qquad
 d_+(i)=d(L_p^+,i)=\frac{p-1}{4}-i+\frac{i^2}{p}\quad(0\le i<p),
\]
the second formula from [Ozsváth–Szabó, Proposition 4.8 at \(q=1\), physical p. 25](https://arxiv.org/pdf/math/0110170#page=25). Here \(V_s-V_{s+1}\in\{0,1\}\): the natural quotient \(A_s^+\to A_{s+1}^+\) commutes with the projections to \(C\{i\ge0\}\), as in [Ni–Wu, Lemma 2.4, physical p. 6](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=6). Multiplication by \(U\) also descends in the other direction \(A_{s+1}^+\to A_s^+\) and its projection equals \(U\) times the \(A_{s+1}^+\) projection. The two maps between towers are nonzero by these commutative identities and have nonnegative exponents; the exponents in the two projected identities give \(V_{s+1}\le V_s\le V_{s+1}+1\).

At labels \(0,1\), monotonicity and \(p\ge3\) make the maxima \(V_0,V_1\). Write \(k\) for the absolute smallest residue of \(w\), \(1\le k\le(p-1)/2\). Symmetry \(d_+(p-k)=d_+(k)\) lets us subtract the two orientation-reversal equations to give
\[
 2(V_0-V_1)=d_+(0)-d_+(1)+d_+(0)-d_+(k)
          =1+k-\frac{1+k^2}{p}\ \in\{0,2\}.
\]
In particular \(p\mid (1+k^2)\); this excludes \(k=1\). For \(k\ge3\), the right side is at least \(1+k-(1+k^2)/(2k+1)>2\), since \(k^2-k-2>0\). Therefore \(k=2\) and \(p=5\). [Kronheimer–Mrowka–Ozsváth–Szabó, Corollary 8.4, physical p. 81](https://annals.math.princeton.edu/wp-content/uploads/annals-v165-n2-p03.pdf#page=81) now forces unknot or trefoil. The unknot is impossible because its spin correction term is \(d_+(0)=1\), not \(-1\). The right-handed trefoil gives the stated oriented \(+5\) output, as recorded by [Ozsváth–Szabó, physical p. 4](https://arxiv.org/pdf/math/0110170#page=4); for the left-handed trefoil the third Seifert multiplicity of \(+5\) surgery is \(|5-(-6)|=11\) by [Moser, Proposition 3 and lens condition, physical pp. 5–6](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-s.pdf#page=6), so that result is not a lens space (it surjects on the noncyclic \((2,3,11)\) triangle group). This proves both precise alternatives.
