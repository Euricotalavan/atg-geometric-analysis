# The actual globally bounded marked longitude has only four possible finite rotational angles and an exact arithmetic geodesic-surface register

**R619 — dyadic algebraic restriction on the genuine cone-core holonomy.** Retain an actual normalized determinant-three hyperbolic tower and the actual preferred once-longitude \(\lambda\in K=\pi_1(X)\), with its genuine determinant-one lift \(b\) and geometric complex length \(\ell+i\theta\), \(\ell>0\), \(\theta\) well-defined modulo \(2\pi\). Suppose its actual \(K\)-holonomy is bounded at every finite place of the invariant field \(k\), as in [the marked half-trace theorem](poincare-r03-every-actual-bounded-finite-place-forces-integral-half-longitude-trace-in-the-normalized-perfect-tower.md). If the exact rotational angle \(\theta\) has finite order modulo \(2\pi\), then
\[
                              \theta\equiv0,\ \pi,\ \pi/2,\ -\pi/2
                                        \pmod {2\pi}.
\]
This conclusion applies also to the portable globally bounded genuine double-branched hyperbolic IHS row, with its actual meridian and once-longitude, since the proof uses precisely its integral half-trace.

In the conditional arithmetic row, an actual closed oriented totally geodesic surface immersion into \(X\) can carry a closed geodesic mapping onto this actual marked longitude core if and only if \(\theta\) is one of those four angles. If it is, there are infinitely many pairwise incommensurable domain surfaces as in [the actual real arithmetic longitude surface theorem](poincare-r03-a-real-marked-longitude-in-the-conditional-arithmetic-hyperbolic-tower-lies-on-infinitely-many-actual-reflection-invariant-immersed-totally-geodesic-surfaces.md), each equivariant for the actual meridional involution and each with a genuine fixed geodesic circle covering the selected longitude core with degree
\[
                      m=\operatorname{ord}(e^{i\theta})\in\{1,2,4\}.
\]
Any closed oriented geodesic surface lift of the genuine core has degree a positive multiple of \(m\) in absolute value. These statements are about genuine marked immersions, not their possible embedding, and assert neither arithmeticity, global boundedness nor finite rotational order universally.

## 1. Dyadic restriction proved on the true eigenvalue

The actual \(x=\operatorname{trd}(b)/2\) is an algebraic integer by the globally bounded half-trace theorem. Choose the actual eigenvalue \(\alpha\) of \(b\) of absolute value \(>1\), so \(\alpha,\alpha^{-1}\) are integral units: their genuine polynomial is
\[
                          T^2-2xT+1.
\]
The complex conjugate \(\overline\alpha\), in the fixed geometric embedding into \(\mathbb C\), is also an algebraic integral unit, satisfying the conjugated polynomial with algebraic integer \(\overline x\). Choose any common number field containing \(\alpha,\overline\alpha,x,\overline x\), for example the compositum of their fields in \(\mathbb C\). At any finite place of this common field over two, take its normalized additive valuation \(v\). Both eigenvalues are units. The genuine polynomial identities show
\[
       (\alpha-1)^2=2(x-1)\alpha,\qquad
       (\overline\alpha-1)^2=2(\overline x-1)\overline\alpha ,
\]
hence each of \(v(\alpha-1),v(\overline\alpha-1)\) is at least \(v(2)/2\). Here \(+\infty\) is harmless for a zero difference. For the genuine rotational unit \(\zeta=\alpha/\overline\alpha=e^{i\theta}\), the ultrametric inequality gives
\[
       v(\zeta-1)=v(\alpha-\overline\alpha)\ \ge\ v(2)/2.
\]
This is at the same genuine place of the common number field, not two unrelated embeddings or valuations.

If \(\zeta\) is a root of unity, its reduction at this place is \(1\). Its order has no odd factor: raising to its maximal two-power part would otherwise give a nonidentity root \(\eta\) of odd order \(q\), also reducing to \(1\). The geometric sum \(1+\eta+\cdots+\eta^{q-1}=0\) would reduce to the nonzero odd integer \(q=1\) in characteristic two, a contradiction. For primitive order \(2^a\), \(a\ge1\), each odd exponent \(j\) gives \(v(1-\zeta^j)=v(1-\zeta)\) by the same geometric sum (now a unit, not zero). Evaluating the cyclotomic polynomial \(T^{2^{a-1}}+1\) at \(1\) gives
\[
                         v(2)=2^{a-1}v(1-\zeta).
\]
The preceding lower bound therefore forces \(2^{a-1}\le2\), hence \(a\le2\). The case \(\zeta=1\) is already allowed. This proves the claimed four-angle restriction directly, without assuming the ordinary trace field is Galois or using a conjectural arithmetic length bound.

## 2. Actual primitive winding of all arithmetic immersed surfaces in the finite-angle row

Assume now the arithmetic hypotheses. They imply global boundedness, so the preceding restriction applies. If \(m=\operatorname{ord}(e^{i\theta})\) is finite, the actual power \(b_m=b^m\) is hyperbolic with real trace of absolute value \(>2\), and its true axis is unchanged. Apply the construction in §§1--3 of the previous real-trace surface theorem to this exact element \(b_m\): its proof of the quadratic fields \(F_m=\mathbb Q(\operatorname{trd}(b_m))\), \(E_m=F_m(\sqrt{\operatorname{trd}(b_m)^2-4})\), of \([k:F_m]=2\), of the Chebotarev and quaternion construction, and of the actual arithmetic group intersection requires only the genuine real-trace norm-one element, not its primitivity. Thus it supplies infinitely many actually embedded \(F_m\)-quaternion subalgebras of \(A\) with distinct rational finite ramification supports, genuine planes containing the actual axis, and actual torsionfree cocompact Fuchsian subgroups \(\Lambda\subset K\) each containing exactly this marked \(\lambda^m\) as an element. Their closed oriented domain surfaces are pairwise incommensurable and immerse totally geodesically into \(X\).

The actual \(r\) has the same projective reflection description for this power. Indeed \(b_m\) commutes with the actual meridional trace-zero representative \(a\), so it belongs to the actual centralizer \(k\oplus k a\). It is nonscalar because it is loxodromic. Therefore \(b_m=(\operatorname{trd}b_m)/2+y_m a\) for a genuine nonzero \(y_m\in k\), proving the projective equality of \(r\) with \(b_m-(\operatorname{trd}b_m)/2\) in every one of these actual subalgebras. Its determinant at the distinguished real place is negative. As before the true ambient \(r\) preserves each such plane as a reflection in the exact common axis and normalizes the chosen \(\Lambda\), so it induces an actual orientation-reversing involution of the closed oriented domain surface with the immersion equivariant.

It remains to mark the true core degree. The actual primitive once-longitude \(\lambda\) generates the oriented-axis stabilizer in the torsionfree group \(K\). Indeed orientation-reversing elements of that line stabilizer would fix a point of the line, impossible in the actual manifold deck group. The translation-length homomorphism from the oriented-axis stabilizer is injective (its kernel consists of rotations fixing the line), and its image is discrete since bounded translations together with arbitrary rotations form a compact subset in the stabilizer and \(K\) is discrete. It is thus infinite cyclic, and its positive generator is the true once traverse of the actual embedded fixed-elevation core, precisely the genuine \(\lambda\) in its supplied longitude orientation. That marking rules out a hidden smaller traversing element.

An orientation-preserving isometry of a genuine hyperbolic plane containing the axis, arising by restriction of \(\lambda^j\), requires ambient rotational angle \(j\theta=0\) modulo \(2\pi\): the translation alone preserves the actual normal direction of the plane along the axis, whereas angle \(\pi\) reverses the transverse direction inside the plane. Equivalently such a plane-preserving orientation-preserving loxodromic is hyperbolic, with real traces, as in Linowitz--Meyer--Pollack Lemma 4.1. Hence the subgroup of this cyclic axis stabilizer lying in any constructed \(\Lambda\) is exactly \(\langle\lambda^m\rangle\): no smaller positive exponent can preserve the plane orientation, and \(\lambda^m\) itself lies in it by construction. This proves the exact degree \(m\) of the actual fixed geodesic circle in each equivariant immersed surface over the marked core.

Conversely, suppose a closed geodesic on any actual closed oriented hyperbolic surface immersed totally geodesically into \(X\) maps onto the genuine core. Lift the map and geodesic to the actual universal covers. A true circuit of that surface geodesic is an orientation-preserving plane translation in its universal plane, and an actual element \(\lambda^j\) on the projected axis with \(j\ne0\). The identical geometric criterion forces \(j\theta=0\) modulo \(2\pi\). Thus irrational rotational angle excludes any such closed geodesic lift, and finite-angle lifts have absolute degree divisible by \(m\). In arithmetic the dyadic restriction and the preceding exact constructions give the stated if-and-only-if. No ordinary Haken implication from these immersed surfaces, or proof that a particular presentation has finite rotation, is asserted. \(\square\)
