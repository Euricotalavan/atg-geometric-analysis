# An actual rigid native cusp has a finite denominator register from the meridian length bound

Supply a genuine hyperbolic native exterior \(E\) of the [isolated-involution comparison](poincare-r03-a-genuinely-hyperbolic-native-isolated-involution-exterior-has-a-marked-rectangular-cusp-and-a-finite-slope-ellipse.md), with its genuine preferred meridian \(\mu\) and longitude \(\lambda\). Assume its actual meridional cap has finite fundamental group (in particular an actual simply connected cap), and supply a genuine finite covering from its hyperbolic interior to an actual orientable hyperbolic orbifold \(O\) having rigid cusp. Write the actual ratio of the rectangular cusp vectors, up to compatible choices of signs, in the form of the [rigid-cusp arithmetic theorem](poincare-r03-an-actual-rigid-cusp-quotient-of-the-native-exterior-has-exact-meridian-monodromy-and-index-divisibility.md):
\[
 \lambda/\mu=i\,a/b\quad\text{in the square case},\qquad
 \lambda/\mu=i\sqrt3\,a/b\quad\text{in the hexagonal cases},
 \qquad a,b>0,\quad (a,b)=1.
\]
Then the genuine denominator \(b\) obeys
\[
\begin{array}{c|c}
 O\text{ cusp type}&\text{necessary denominator}\\ \hline
 S^2(2,4,4)&1\le b\le6\\
 S^2(3,3,3)\text{ or }S^2(2,3,6)& b\in\{1,2,3,4,5,6,9\}.
\end{array}
\]
For the square residue in the actual nonstandard simply connected native case the earlier cusp arithmetic still supplies its separate numerator restriction. The present result bounds the ratio's denominator independently of the unknown numerator, not the longitude length, covering degree, or existence of any of these rows. It uses neither recognition of the meridional cap nor a general theorem about arbitrary nonrigid cusps.

## 1. An actual cusp truncation with all nonzero translations of length at least one

The finite covering and the single actual cusp of \(E\) imply \(O\) has a single cusp; every cusp of the actual quotient has a preimage. Let \(P\) be its actual peripheral subgroup in a discrete finite-covolume representation \(\Gamma\subset\operatorname{PSL}_2(\mathbb C)\) at \(\infty\), and let \(T\) be the actual full translation lattice of \(P\). Cusp vectors for the lifted torus are taken in this same horosphere, as actual vectors of \(T\), not up to a further rational scaling separately on the two sides.

Enlarge the sole true quotient horoball neighborhood until its first tangency and normalize the resulting horoball at \(\infty\) to height one. For completeness, the existence of the first tangency follows directly from discreteness. For a matrix of \(\Gamma\) with lower left entry \(c\ne0\), the translated image of the horoball above height \(h\) has Euclidean diameter \(1/(h|c|^2)\) by the upper half-space Möbius extension. Initially the horoballs are disjoint, so the nonzero \(|c|\) are bounded below away from zero. In any bounded range of such \(|c|\), left and right multiplication by elements of the peripheral rank-two translation group permits both \(a/c\) and \(d/c\) (the two diagonal entries divided by \(c\)) to be placed in compact fundamental parallelograms. The entries \(a,d\) are then bounded, and \(b_{\mathrm{mat}}=(ad-1)/c\) is also bounded. The normalized matrices lie in a compact subset of \(\operatorname{PSL}_2(\mathbb C)\) and only finitely many occur by discreteness. Left and right translations preserve \(c\); hence the minimum nonzero modulus is attained. Taking \(h=1/\min|c|\) makes the horoball family interior-disjoint and provides a true tangency. Rescale by a hyperbolic similarity to height one. These facts also follow by the usual maximal cusp construction; no assertion about quotient manifold topology is needed.

There is now a finite-center tangent image horoball of Euclidean diameter one. Translating it by any actual nonzero vector in \(T\) gives another diameter-one horoball with distinct finite center. The two interiors are disjoint in the single cusp orbit of the quotient. Thus their horizontal centers have distance at least one, i.e. every nonzero translation vector of \(T\) has Euclidean length at least one on the normalized boundary horosphere. This is a packing argument in the actual universal cover and remains valid when the maximal cusp cross-section itself has tangent images.

The preimage of this true cusp neighborhood in \(E\) is the one actual horotorus neighborhood, with its metric pulled back locally isometrically. If the true preferred meridian vector \(m\) there had length \(>6\), a slightly smaller embedded horoball neighborhood would also have length \(>6\). [Lackenby, *Word hyperbolic Dehn surgery*, Theorem 3.1, physical p.2](https://people.maths.ox.ac.uk/lackenby/word8-12.pdf#page=2) applies to the actual compact orientable one-torus exterior with complete finite-volume hyperbolic interior, and says that filling its slope of length \(>6\) has infinite fundamental group. This contradicts the supplied real finite meridional cap. We obtain \(|m|\le6\) in the normalized lifted metric, without identifying the cap as the standard sphere.

## 2. The rigid cusp's actual short translation vectors

Use an oriented horospherical complex coordinate with \(m\) positive real. The actual longitude vector \(\ell\in T\) has the ratio to \(m\) specified above (reversing peripheral signs if necessary).

For the square cusp, its actual order-four Euclidean rotation conjugates translations by multiplication by \(i\) or \(-i\). Hence \(T\) contains \(m\) and a vector \(i\ell=-(a/b)m\). By integral Bézout, it contains \((m/b)\), since \((a,b)=1\). The packing bound just proved gives \(1\le|m|/b\le6/b\), so \(b\le6\).

For either hexagonal cusp put \(\zeta=e^{\pi i/3}\) and \(\rho=2\zeta-1=i\sqrt3\). The genuine translation lattice is stable under multiplication by \(\zeta\): in the order-six case this is the actual rotation or its inverse, and in the order-three case stability under \(\zeta^2\) implies stability under \(\zeta=1+\zeta^2\) by addition of translation vectors. Consequently \(T\) contains \(mR\) and \((a/b)\rho\,mR\), where \(R=\mathbb Z[\zeta]\). Their sum is
\[
                  \frac{m}{b}(b,a\rho)R
                   =\frac{m}{b}(b,\rho)R .
\]
The ideal equality follows from integer Bézout on \(a,b\). Since \(\rho^2=-3\), if \(3\nmid b\) integer Bézout on \(b,3\) gives \((b,\rho)R=R\). Thus \(m/b\in T\) and \(b\le6\). If \(3\mid b\), the displayed ideal equals \(\rho R\) (because \(\rho\) divides \(3\), hence \(b\)). In this case \(\rho m/b\in T\), with length \(\sqrt3\,|m|/b\). The actual packing bound gives \(b\le6\sqrt3<11\), and \(3\mid b\) leaves \(b=3,6,9\). Combining the two cases gives the asserted finite register.

The conclusion uses the genuine normal scale of an embedded quotient horocusp and its metric lift, not a comparison of unrelated maximal cusp shapes. It does not assume the quotient is regular, nor does it assert that satisfying the denominator register makes a rigid quotient occur.
