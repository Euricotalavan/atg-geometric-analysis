# An actual finite-group cyclic-homology recipient with four not dividing its order has a small instanton rank roof

**R573 — genuine closed-group rank estimate and marked surgery consequence, not closed geometric recognition.** Let \(Y\) be any actual closed connected oriented \(3\)-manifold with finite fundamental group and \(H_1(Y;\mathbb Z)=C_p\), \(p\ge1,\ 4\nmid p\). The possible group types and the following upper bounds on the complex dimension of framed instanton homology are
\[
\begin{array}{c|c|c}
\pi_1Y& p&\dim I^\#(Y)\\ \hline
C_p&p&p\\
T(8,3^k)\times C_j&3^k j&p\le \dim I^\#\le p+2\\
O_{48}\times C_j&2j&p\le \dim I^\#\le p+4\\
I_{120}\times C_j&j&p\le \dim I^\#\le p+4 .
\end{array}
\]
The stated \(k,j\) satisfy the actual finite-group table conditions. In particular these are bounds, not a claim of equality in the three noncyclic rows.

Consequently let \(K\) be an actual non-disk-bounding knot in any supplied integral homology sphere \(P\) over which every compact \(SU(2)\) image is cyclic. Suppose one of its actual nonmeridional primitive ordinary surgeries \(u/v\) (\(u\ne0,\ v>0,\ p=|u|,\ 4\nmid p\)) has finite group. If \(v\ge3\), the actual irreducible knot-exterior factor \(X_0\) is fibred, of genus \(g\ge1\), and
\[
                  v(2g-1)\le p+2.
\]
If the finite recipient has T-type this conclusion holds already for \(v\ge2\) and the stronger inequality \(v(2g-1)\le p+1\) holds. For a cyclic finite recipient the usual nonzero L-space conclusion holds for every \(v\ge1\), with \(v(2g-1)\le p\). In every case where this claimed fibred conclusion applies, the finite slope lies on the actual same-sign half-ray of the signed L-space surgeries, though it need not itself be an L-space. No arbitrary finite noncyclic group rank bound is asserted when \(4\mid p\), and no finite surgery or nonstandard old sphere occurrence is asserted.

## 1. Actual finite group table and the framed Morse–Bott bound

Use the finite orientable closed \(3\)-manifold group table recorded in [Boyer–Zhang, *A proof of the finite filling conjecture*, §2, printed 93–94/physical pp.7–8](https://www.nsm.buffalo.edu/~xinzhang/finite-conjecture.pdf#page=7). The even D and Q types have quotients \(C_2\oplus C_2\): send the two displayed quaternion/dihedral generators independently to \(C_2\), and the odd-order generators to zero. The odd D-type has cyclic quotient \(C_{2^k}\), \(k\ge2\), from the displayed generator \(x\) and the relation \(xyx^{-1}=y^{-1}\). These exclude all D and Q rows under the actual cyclic homology and \(4\nmid p\). Abelianizing the displayed T presentation makes \(x=y=xy\), hence \(x=y=0\), and leaves \(C_{3^k}\) from \(z\). The O presentation abelianizes to \(C_2\) (solve \(2x=3(x+y)=4y,\ 4x=0\)); the I presentation abelianizes to zero (same equations with \(5y\)). The table's coprime cyclic factors give exactly the stated \(p\).

For every actual representation \(\rho:\pi_1Y\to SU(2)\), averaging over the finite group gives \(H^1(\pi_1Y;\operatorname{ad}\rho)=0\): a crossed homomorphism is the coboundary of its group average. For this connected manifold, the degree-one local cohomology agrees with group cohomology, by the actual universal-cover cellular chains, exact in degrees zero and one. Thus \(H^1(Y;\operatorname{ad}\rho)=0\), without any assumption of an already identified universal covering sphere.

The actual unperturbed framed instanton critical manifold is \(R(Y)=\operatorname{Hom}(\pi_1Y,SU(2))\), not its conjugacy quotient: [Baldwin–Sivek, *Stein fillings and SU(2) representations*, Lemma 4.3, physical p.32](https://arxiv.org/pdf/1611.05629#page=32) fixes the auxiliary frame using \(i,j\). Their computation immediately before Proposition 4.4 (physical p.33) identifies the dimension of the actual framed Hessian kernel with \(\dim T_\rho R(Y)\) **for every representation**. Their equation (4.1), physical p.34, is
\[
  \dim T_\rho R(Y)=3-\dim Z_{SU(2)}(\rho)+\dim H^1(Y;\operatorname{ad}\rho).
\]
Use this computation, not an extrapolation of the all-reducible proposition's statement. Weil local rigidity (the same proposition's proof) makes each actual conjugacy orbit an isolated component of the representation space when the last term vanishes. The orbits are compact smooth manifolds; the space is compact and the components open, so there are finitely many. The tangent dimension is exactly that of its conjugacy orbit. Consequently the Hessian is Morse–Bott on every component, including irreducible components.

The framed Morse–Bott spectral sequence used by Baldwin–Sivek, physical p.36, bounds the homology rank by the sum of ranks of the component homologies, allowing the normal orientation local systems. Central orbits are points; other reducible orbits are \(S^2\). Together their dimensions contribute exactly \(p\): the characters of the actual abelianization \(C_p\) are counted once for each self-inverse point and twice for each pair of different inverse characters parametrizing a conjugacy \(S^2\). An irreducible orbit is \(SU(2)/\{\pm1\}=\mathbb {RP}^3\), with complex total homology dimension \(2\) for the trivial local system and \(0\) for the nontrivial orientation sign local system (lift to the sphere and use the antipodal map's degree \(+1\)). Therefore
\[
                p\le\dim_{\mathbb C}I^\#(Y)\le p+2n_{\rm irr},
\]
where \(n_{\rm irr}\) counts actual irreducible \(SU(2)\) conjugacy classes. The lower bound is the absolute framed Euler characteristic of the rational homology sphere, stated in their proof on physical p.36.

## 2. Count the genuine irreducible compact representations

Use the classical cyclic, binary dihedral and three binary polyhedral finite subgroup classification in \(SU(2)\); the finite subgroups of each fixed binary polyhedral type are conjugate, by the rotation-group classification in \(SO(3)\) and its double covering. An extra odd-order central direct factor \(C_j\) has trivial image in an irreducible representation, since the centralizer of the nonabelian irreducible image is \(\{\pm1\}\). It suffices to count the displayed noncyclic factors.

* **T-type.** Its normal quaternion group is generated by \(x,y\) with \(x^2=(xy)^2=y^2\) and \(z\) cycles \(x,y,xy\). If \(x,y\) have commuting images, their squares are identity by the displayed relation, so those images are in \(\{\pm1\}\); the cycling relation makes both trivial. The image would then be cyclic. Otherwise the quaternion image is faithful: its central element must map to \(-1\), since the quotient by the central element is abelian, and a nontrivial normal kernel contains that element. Up to actual \(SU(2)\) conjugation one therefore has \(x=i,\ y=j\) in the unit quaternions. The specified cycling automorphism is implemented by exactly two possible images of \(z\), differing by \(-1\); in the rotation quotient this is the cyclic permutation of the three imaginary coordinate axes. Exactly one of these has odd order (three rather than six), and the relation \(z^{3^k}=1\) permits at most that one. There is at most one irreducible class.

* **O-type.** The binary octahedral group projects centrally onto \(S_4\). A proper normal kernel projects to a normal subgroup of \(S_4\), necessarily \(1,V_4,A_4\) or \(S_4\) (the usual normal subgroup list follows from its conjugacy classes). A nontrivial projected kernel injective through the central projection would contain a copy of the indicated subgroup with multiple involutions, impossible in \(SU(2)\). If its central intersection is nontrivial it contains the kernel of the projection, so its quotient is \(S_4\), \(S_3\), \(C_2\) or trivial. The first two cannot themselves embed in \(SU(2)\) because they have multiple involutions; the last two are reducible. The same argument for a purely central nontrivial kernel gives \(S_4\) quotient. Hence every irreducible image is a faithful embedded binary octahedral group. After conjugating its image into one fixed actual copy, its embeddings differ by automorphisms. Every automorphism induces an automorphism of \(S_4\), which is inner: the action by automorphisms on the four Sylow-three subgroups embeds into \(S_4\), since a map fixing these subgroups must fix the faithful conjugation permutations of every group element. The kernel of this action is therefore trivial, and inner automorphisms already realize all permutations. After normalizing by an inner automorphism of the binary group, an automorphism inducing identity mod center must have form \(g\mapsto \epsilon(g)g\), where \(\epsilon:O_{48}\to\{\pm1\}\) is a homomorphism. There are only two, since its abelianization is \(C_2\). There are at most two irreducible classes.

* **I-type.** Its central quotient is the simple group \(A_5\). As above, a proper normal kernel projecting onto all of \(A_5\) without containing the center would embed \(A_5\) in the binary group, impossible from its multiple involutions. A nontrivial purely central kernel gives image \(A_5\), also impossible. Thus every irreducible image is a faithful binary icosahedral group. Automorphisms modulo inner automorphisms have at most two possibilities: \(A_5\) acts faithfully by conjugation on its five Sylow-two subgroups (the five four-groups), and consequently its automorphism group embeds in their \(S_5\) permutation group by the same faithful-conjugation argument just given. Inner automorphisms already supply order \(60\). The kernel upstairs of the automorphism action on the central quotient is trivial, since a central twist would be a homomorphism from the perfect \(I_{120}\) to \(\{\pm1\}\). Thus there are at most two irreducible classes.

Together with §1 these prove the portable rank roof, including the exact cyclic row, without assuming that the recipient has any particular spherical manifold identification.

## 3. Actual knot slope consequence

Cut the genuine exterior \(X\) of \(K\) on its interior prime splitting spheres. The unique component containing the genuine boundary torus, after attaching actual capping balls, is the irreducible actual torus-boundary piece \(X_0\); the rest are closed integral homology spheres attached by connected sum. All homology assertions follow from actual sphere-cut Mayer–Vietoris, and the same old meridian and preferred longitude occur on \(X_0\). If \(X_0\) were a solid torus the actual knot would bound a disk, by a meridian disk of that piece joined to the longitude-to-core tube annulus and avoiding the connected-sum balls. Thus \(X_0\) is not a solid torus, and the true knot \(K_0\) in \(P_0=X_0(\mu)\) has positive genus. Its actual old group is a free factor of \(\pi_1P\), so is also \(SU(2)\)-cyclic. Since \(P_0\) is an actual IHS its cyclic compact images are trivial, and its framed rank is one by Baldwin–Sivek, Theorem 4.2.

The genuine finite recipient \(Y_0=X_0(u/v)\) has finite group as a free factor of the genuine \(Y\) group and true \(H_1=C_p\). If its type is used for the row instead of that of \(Y\), these coincide except when additional closed free factors contribute a finite group and \(Y_0\) has trivial group. Indeed a free product with two nontrivial factors is infinite. In our non-disk setting this exception cannot occur: if \(p>1\) the actual homology of \(Y_0\) is already nontrivial, while if \(p=1\) it would contradict the [actual two \(SU(2)\)-cyclic reciprocal criterion](poincare-r03-a-genuine-unit-reciprocal-cap-between-two-su-two-cyclic-integral-homology-spheres-forces-the-actual-knot-to-bound-a-disk.md) for \(K_0\). The discarded actual homotopy-sphere factors are not recognized topologically.

The [actual rank-one signed reciprocal law](poincare-r03-the-actual-rank-one-instanton-surgery-ranks-have-one-signed-integral-break-and-an-exact-reciprocal-law.md) on \(X_0\) has fixed integers \(r\ge|\nu|\) with \(r\equiv\nu\pmod2\) and
\[
 R(u,v)=vr+|u-v\nu|\ge |u|+v(r-|\nu|).
\]
For \(v\ge3\), the rank roof \(p+4\) forces \(r=|\nu|\), since otherwise \(r-|\nu|\ge2\). For T-type and \(v\ge2\) the roof \(p+2\) gives the same conclusion. The cyclic row gives equality \(R=p\) directly, which also forces \(r=|\nu|\). This equality of the fixed integers yields actual nonzero instanton L-space surgeries on a sufficiently large same-sign ray (if \(\nu=0\), all nonzero surgeries would have minimal rank). Apply the [actual rank-one L-space fibre and threshold theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md): the supplied irreducible positive-genus exterior is fibred and \(r=|\nu|=2g-1\ge1\).

If \(u,\nu\) had opposite signs, the actual rank would equal \(p+2vr\). This exceeds \(p+4\) for \(v\ge3\), exceeds \(p+2\) for T-type and \(v\ge2\), and exceeds \(p\) in the cyclic case. Thus the signs agree. In that case
\[
                 R(u,v)=p+2\max\{0,v(2g-1)-p\}.
\]
Comparison with the three actual rank roofs \(p+4,p+2,p\) proves the exact claimed slope inequalities. These conclusions concern the actual irreducible exterior factor, not a purported recognition of the original closed source. \(\square\)
