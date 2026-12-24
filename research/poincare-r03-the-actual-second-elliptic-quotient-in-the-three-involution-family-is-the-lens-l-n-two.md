# The actual second elliptic quotient in the three-involution family is the lens \(L(n,2)\)

For the [genuine every-odd three-involution seed](poincare-r03-every-odd-determinant-has-an-actual-three-involution-bridge-seed.md), the \(s=r\tau\) quotient is precisely \(L(n,2)\) up to orientation, not merely a lens space of order \(n\). Here \(L(n,2)\) means the quotient of the standard unit \(S^3\subset\mathbb C^2\) by \((z,w)\mapsto(\zeta z,\zeta^2 w)\), where \(\zeta\) is a primitive \(n\)-th root of unity. The fixed actual sphere/lens pair of the [simultaneous powers](poincare-r03-actual-three-involution-powers-have-simultaneously-large-bridge-distance-in-the-sphere-and-a-fixed-lens.md) is therefore \(S^3\) and that lens type throughout. In the [resulting actual spatial theta graph](poincare-r03-actual-three-involution-powers-give-infinite-spatial-theta-graphs-with-fixed-constituent-knot-types.md), the potentially nontrivial constituent is the two-bridge knot associated to \(L(n,2)\), up to mirror. This is a marked seed computation, not a claim for arbitrary prescribed \(V_4\) actions.

## 1. Identify the true strong inversion in an elementary branched model

In the standard sphere \(S^3=\{(z,w):|z|^2+|w|^2=1\}\), the actual branch curve \(z^2=w^n\) has constant positive moduli \(|z|,|w|\) and phases \(z=|z|e^{in\theta},\ w=|w|e^{2i\theta}\). Its embedding is conjugation-equivariantly isotopic to the real Clifford-torus seed used above, after interchanging the two complex coordinates. To make the marking explicit, the actual seed's radial displacement is an even function of its circle parameter, and both embeddings have the same embedded slope circle in the phase torus. Take an invariant neighborhood of that phase circle, extend the even radial motion across this neighborhood, and interpolate monotonically in the radial coordinate with support away from the two coordinate axes in \(S^3\). This gives a genuine ambient isotope commuting with complex conjugation and identifying the branch curves. The underlying basespaces are the actual standard spheres. We only use this isotope to compare the original \(V_4\) action and its ambient quotients, not to identify new level positions.

The actual connected branched double cover of this knot can be taken as
\[
        X_{\mathrm{alg}}=\{(u,z,w): u^2=z^2-w^n,\ |z|^2+|w|^2=1\},
\]
with branch projection forgetting \(u\). Near the branch curve this is the ordinary square model: the radial derivative of \(|z|^2-|w|^n\) is nonzero and the phase difference \(2\arg z-n\arg w\) is an independent angular normal direction. Off the knot its meridian has nontrivial monodromy. Thus it realizes the same unique actual meridional double branched cover after the marked isotope. The original deck involution is \(u\mapsto-u\); the base strong inversion is the same complex conjugation, with a lift conjugating all three coordinates.

Set \(x=z+u,\ y=z-u\), so \(xy=w^n\). The parametrization
\[
             (v,t)\longmapsto (x,y,w)=(v^n,t^n,vt)
\]
identifies this surface off the origin with the quotient by \(\gamma(v,t)=(\zeta v,\zeta^{-1}t)\), since its fibres are exactly those free \(n\)-element orbits, including either nonzero axis. The preimage of \(|z|^2+|w|^2=1\) is a radial graph over the standard unit sphere of \((v,t)\). In each unit direction its positive radius \(R\) is the unique solution of
\[
            R^{2n}\left|\frac{v^n+t^n}{2}\right|^2
                     +R^4|vt|^2=1.
\]
The two coefficients are never both zero on the unit sphere, so the function strictly increases from zero to infinity. This radial identification commutes with \(\gamma\), coordinate interchange and coordinatewise conjugation. Thus this is a real finite quotient of the sphere, with the original deck \(r\) induced by \((v,t)\mapsto(t,v)\), and one of the two actual lifts of the base strong inversion induced by \((v,t)\mapsto(\bar v,\bar t)\).

## 2. Distinguish the two old lifts and compute the exact quotient

For odd \(n>1\), the two just displayed transformations each conjugate \(\gamma\) to \(\gamma^{-1}\), while their product \((v,t)\mapsto(\bar t,\bar v)\) commutes with \(\gamma\). Hence on \(H_1(X_{\mathrm{alg}})=\mathbb Z/n\) the conjugation lift has action \(-1\), and its product with \(r\) has action \(+1\). The two actual old lifts were already distinguished by precisely these actions: the six-fixed-point hyperelliptic \(\tau\) acts as \(-1\), and the other, named \(s=r\tau\), acts as \(+1\). These two signs are different because \(n>1\) is odd. Under the actual branch-pair isotope it is therefore the product \((\bar t,\bar v)\) that represents \(s\), not an unspecified choice of a lift.

Change coordinates on the parametrizing sphere by \((v,t)\mapsto(v,\bar t)\). This possibly reverses the chosen orientation, makes \(\gamma\) scalar multiplication by \(\zeta\), and makes the product defining \(s\) the linear coordinate interchange. A unitary change to its two eigencoordinates leaves \(\gamma\) scalar and writes the lift of \(s\) as \((z,w)\mapsto(z,-w)\). Quotient first by this lift of \(s\): doubling the circle angle of \(w\), preserving \(|w|\) and setting the new second coordinate to zero at \(w=0\), identifies its actual orbit space with the unit sphere. The residual scalar \(\gamma\) action in those quotient coordinates is \((z,w)\mapsto(\zeta z,\zeta^2 w)\). As \(n\) is odd, it is free, and this is exactly the claimed lens type. At \(n=1\) either literal elliptic quotient is already the actual \(S^3\) by its genuine two-solid-torus gluing and the seed homology computation, consistently \(L(1,2)\) in this convention.

No spherical recognition theorem is needed for this computation. The actual power theorem preserves the oriented filled ambient type of each torus quotient by the Torelli gluing; the unoriented parameter just identified is thus the same \(L(n,2)\) on the entire \(s\)-side. Its theta-constituent consequence then follows from the noted actual intermediate covers and the ordinary lens double-cover/ two-bridge classification, without changing any old action label.
