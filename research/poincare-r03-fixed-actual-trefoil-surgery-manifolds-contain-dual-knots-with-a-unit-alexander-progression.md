# Fixed actual trefoil surgery manifolds contain dual knots with a unit Alexander progression

Use the [genuine unit-step Casson family](poincare-r03-one-actual-four-holed-middle-family-has-distance-three-and-unit-casson-progression.md) with the true simple trefoil seed. For either fixed old middle rim \(c=u\) or \(v\), all actual surface-framed surgeries give one fixed oriented manifold \(Q_c\), as in the [marked opposite trefoil fills](poincare-r03-the-two-literal-old-middle-surface-surgeries-in-the-casson-family-are-fixed-opposite-trefoil-fills.md). Let \(J_{c,n}\subset Q_c\) be the genuine outgoing surgery dual core, transported by that actual orientation-preserving identification. Then the inverse slope is a fixed signed unit surgery coefficient, and the normalized Alexander coefficient of these actual knots satisfies
\[
                       \tfrac12\Delta_{J_{c,n}}''(1)=q_c+\eta_c n
                       \qquad(\eta_c=\pm1).
\]
Thus for each of the two fixed actual outgoing manifolds the family contains infinitely many distinct dual knot exteriors, even forgetting their markings. This does not identify either outgoing surgery group with a quotient of the original group.

## 1. The actual inverse slope on the genuine dual knot

For an old \(c=u\) or \(v\), let \((\mu,\lambda)\) be the original genuine meridian and preferred longitude of that knot in the old \(M_n\). The surface framing has coefficient \(\epsilon=\pm1\), fixed independent of \(n\). Indeed the [genuine level push pairing, §2](poincare-r03-one-actual-four-holed-middle-family-has-distance-three-and-unit-casson-progression.md#2-fix-the-same-curve-motion-and-compute-the-signed-casson-step) uses the same two true integral meridian Lagrangians at every \(n\). For \(u\), its \(A\)-component is \(-a_0\) and its \(B\)-component \(a_0+[u]\); for \(v\) use \(-a_1,a_1+[v]\). In each case their level intersection has absolute value one. The push along the original surface and the normal push into \(B\) define the same actual framing by a constant rotation in the oriented normal plane of \(c\). The surface-filling meridian is therefore the genuine slope \(\alpha=\epsilon\mu+\lambda\).

Remove the true outgoing dual core \(J_{c,n}\). Its exterior is the original actual knot exterior with a collar added, hence the old primitive null-homology longitude class is still \(\lambda\). In the original oriented peripheral basis choose
\[
        \mu_J=\epsilon\mu+\lambda,\qquad \lambda_J=\epsilon\lambda .
\]
This gives an oriented peripheral basis, because its determinant relative to \((\mu,\lambda)\) is \(1\); the first curve is the true outgoing meridian and the second is the true preferred longitude. The old meridian is
\[
                       \mu=\epsilon\mu_J-\lambda_J .
\]
As an unoriented inverse slope this is \((-\epsilon)\mu_J+\lambda_J\), so the actual recovery of \(M_n\) from the fixed \(Q_c\) is \((-\epsilon)\)-surgery on its true \(J_{c,n}\). This argument does not replace the outgoing core by the core of the auxiliary solid-torus cap used to describe \(Q_c\).

## 2. The Alexander values read the old Casson progression

The two oriented ambient manifolds here are integral homology spheres; this follows for \(Q_c\) either from its genuine unit surgery or from the explicitly computed trefoil fillings. The orientation of the stationary \(Q_c\) is consistent across \(n\), since its comparison in the cited compressed-torus construction is by a marked isotopy and the genuine oriented bank identifications. By the [signed Casson unit-surgery formula of Lescop, §7, Theorem 7.1 and the surgery normalization on physical pp. 47–48](https://www-fourier.univ-grenoble-alpes.fr/~lescop/preprints/HCcombi.pdf#page=47), and Lemma 7.18 on pp. 60–61,
\[
          \lambda(M_n)-\lambda(Q_c)
               =(-\epsilon)\tfrac12\Delta_{J_{c,n}}''(1).
\]
The left side has the genuine unit step already computed in the original family, hence so does the displayed Alexander coefficient. In the Alexander normalization symmetric under \(t\leftrightarrow t^{-1}\) and equal to \(1\) at \(1\), \(\Delta\) is determined by the actual exterior: its integral first homology is \(\mathbb Z\), and reversing the generator merely inverts \(t\). Distinct coefficients thus give distinct exteriors. The calculation only concerns the genuine surgery inverse and does not require an identification of the old and outgoing quotient groups.