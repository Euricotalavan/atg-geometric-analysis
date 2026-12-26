# An actual meridional cone quotient has a marked central-product cover and an exact even-degree lift obstruction

**R569 — actual full branched cap and chosen genuine finite simple quotient.** Keep the supplied genuine pared separating level of the [actual all-order cone theorem](poincare-r03-every-actual-nonzero-numerator-cone-filling-of-a-pared-separating-level-has-a-geometric-marked-core-above-order-one.md). Take its true full degree-\(m\) meridional branch \(W_m\), \(m\ge2\), and assume this actual \(W_m\) is an integral homology sphere (e.g. the supplied genuine far unit-Alexander family). Let \(\Gamma=\pi_1^{\rm orb}X(\mu;m)\), and choose one of the actual epimorphisms \(\psi:\Gamma\twoheadrightarrow S=PSL_2(\mathbb F_\ell)\) of the [marked cone prime-field theorem](poincare-r03-an-actual-marked-cone-orbifold-has-prime-field-simple-quotients-preserving-any-finite-register-and-its-central-lift.md), \(\ell>5\), retaining the exact order \(m\) of the actual meridian. Put
\[
 N=\pi_1 W_m\unlhd\Gamma,\qquad K=\ker\psi,\qquad L=N\cap K.
\]
Then \(K,L\) are real smooth finite orbifold-cover kernel groups, and there is an actual subgroup \(L_0\unlhd\Gamma\) of index two in \(L\) such that
\[
  \Gamma/L\simeq S\times C_m,\qquad
  \Gamma/L_0\simeq
    \big(SL_2(\mathbb F_\ell)\times C_{2m}\big)/
                   \langle(-I,z^m)\rangle ,
\]
where \(z\) is the indicated generator of \(C_{2m}\). The marked normal subgroups \(N/L_0\) and \(K/L_0\) are respectively the full \(SL_2(\mathbb F_\ell)\) factor and the full cyclic factor \(C_{2m}\), meeting in their order-two centers. Their genuine free deck actions on the common smooth hyperbolic cover commute. On the lower joint cover corresponding to \(L\), the two genuine free deck actions are the two direct factors \(S,C_m\). The full orbifold deck actions need not be free, because they also carry the real diagonal local isotropy.

The genuine double-cover character \(\chi:L\to C_2\) with kernel \(L_0\) is the one from the **unique** determinant-one lift of \(\psi|_N\). It extends to a homomorphism \(K\to C_2\) if and only if \(m\) is odd. For even \(m\) it does not extend, and the exact marked cyclic refinement on the genuine smooth cap of group \(K\) is the nonsplit degree-\(2m\) extension of its degree-\(m\) cyclic cover by this genuine central double cover. No arbitrary finite-target occurrence, arbitrary group recognition or assertion about the old unmarked source is made.

## 1. True local meridian splitting and actual unique branch lift

The actual full meridional branch has the faithful smooth covering action described in the genuine geometric cone theorem. The meridional degree gives the exact sequence
\[
          1\longrightarrow N\longrightarrow\Gamma
                 \overset{\deg}{\longrightarrow} C_m
                 \longrightarrow1 .
\]
Its actual local meridian \(u\) is the generator of the order-\(m\) cone stabilizer, so \(u^m=1\), its image in \(C_m\) is a generator, and no proper positive power is identity. Hence \(\Gamma=N\rtimes\langle u\rangle\) with this *actual* splitting, not merely an abstract extension of the same order. The selected projective reduction is onto on \(N\), by the marked prime-field theorem. Its restriction lifts to \(SL_2(\mathbb F_\ell)\) on the actual branch group by the explicit actual degree-sign correction of that theorem, and that lift \(\rho:N\to SL_2(\mathbb F_\ell)\) is itself onto. Because the actual \(W_m\) is an integral homology sphere, \(N\) is perfect and there are no nontrivial sign characters; any two linear lifts of the same fixed marked projective representation differ by such a character. Therefore this lift is unique.

The actual pair \((\psi,\deg)\) maps onto \(S\times C_m\): the image of \(N\) is \(S\times1\), and the actual \(u\) projects onto the generator of the second factor. The kernel is precisely \(L\), proving the first displayed identity, with \(N/L=S\) and \(K/L=C_m\). The restriction of \(\rho\) to \(L\) has image exactly \(\{\pm I\}\), since \(\rho\) is onto and \(\psi|_N\) is its projectivization. Write \(\chi=\rho|_L\) in this central sign notation, \(L_0=\ker\chi\). Then \(L_0=\ker\rho\) as a subgroup of \(N\); it is normal in \(N\). It is also invariant under the actual \(u\)-conjugation: the actual marked signed specialization gives an intertwining matrix \(A\in SL_2(\mathbb F_\ell)\), the chosen reduced exterior meridian lift, so
\[
          \rho(u n u^{-1})=A\rho(n)A^{-1}
                 \quad(n\in N),\qquad
          A^m=-I.
\]
The same identity follows from uniqueness of the actual lift since the two displayed linear assignments project to the same projective map; the sign \(A^m=-I\) is the true \(b=0,e=m\) cone equation in the chosen normalized exterior lift. For \(m\) even this sign is independent of changing \(A\) by \(-I\), whereas for \(m\) odd the other sign choice has \(m\)-th power \(I\). Therefore \(L_0\) is normal in the actual semidirect \(\Gamma\), and \(N/L_0\simeq SL_2(\mathbb F_\ell)\). All genuine attached and covering marks have been retained.

## 2. The two quotient actions and the exact central parity

Pass the true meridional splitting to \(\Gamma/L_0\); its quotient by \(N/L_0\) is still \(C_m\) with the image \(\bar u\) of exact order \(m\). Identify the actual normal subgroup \(N/L_0\) with \(\widetilde S=SL_2(\mathbb F_\ell)\) by \(\rho\). Conjugation by \(\bar u\) on it is \({\rm Ad}(A)\). Define \(z=A^{-1}\bar u\) in the actual quotient. This element commutes with every element of \(\widetilde S\) by the intertwining identity; it also commutes with \(\bar u\), since \(\bar u A\bar u^{-1}=A\). Thus \(z\) is central and
\[
                   z^m=A^{-m}\bar u^m=-I.
\]
It projects to the generator of \(C_m\), so its order is exactly \(2m\). The full quotient is generated by \(\widetilde S\) and \(z\), and their intersection is precisely \(\{I,z^m=-I\}\), since only multiples of \(m\) can lie in the kernel of the cyclic projection. This proves the displayed central-product identity. Under the projective map \(\psi\), \(z=A^{-1}\bar u\) has image \(1\), since \(A\) is the actual generator lift of \(\psi(u)\). Conversely any element killed by \(\psi\) can be written \(Bz^j\) for \(B\in\widetilde S\), and then \(B\) lies in \(\{\pm I\}\subset\langle z\rangle\). Consequently \(K/L_0=\langle z\rangle\simeq C_{2m}\) with its marked central subgroup \(L/L_0=\langle z^m\rangle=C_2\).

Any homomorphism \(K\to C_2\) restricting to \(\chi\) vanishes on \(L_0\) and so descends to \(K/L_0=C_{2m}\), where it must be nontrivial on \(z^m\). A character of this cyclic group is nontrivial on \(z^m\) exactly when \(m\) is odd. This proves the exact extension criterion. At odd \(m\), the indicated map splits as the product of its coprime central-two and degree-\(m\) factors, and the overall quotient can also be written \(\widetilde S\times C_m\), using the alternative meridian intertwiner with \(m\)-th power \(I\). At even \(m\), \(C_{2m}\to C_m\) is nonsplit: both lifts of the cyclic generator have \(m\)-th power the nonidentity central element. The actual character that defines the central double cover thus cannot lift separately from the common cover to the smooth \(K\)-cap.

Finally these are real manifold covers, not just abstract subgroup labels. The original geometric orbifold is \(\mathbb H^3/\Gamma\). All nontrivial stabilizers in its actual universal orbifold cover are contained in conjugates of the real cyclic local meridian subgroup (the singular set is the one actual attached geodesic core). The map \(\psi\) is injective on that local group since its meridional image has exact order \(m\); hence \(K\) meets no actual stabilizer nontrivially. Also \(N\) is the actual smooth branch subgroup. Therefore \(K,L,L_0\) act freely, and the corresponding finite covers of the actual orbifold are closed smooth hyperbolic manifolds with their true markings. On \(\mathbb H^3/L\), the two factors \(N/L=S\) and \(K/L=C_m\) act freely because their action quotients are the respective smooth ordinary covers \(\mathbb H^3/N,\mathbb H^3/K\). They commute by the first quotient identity. On \(\mathbb H^3/L_0\), the factors \(N/L_0=\widetilde S\) and \(K/L_0=C_{2m}\) likewise act freely and commute, with their common deck involution the exact character double cover from \(L_0\subset L\). The maps to both real bases and the intermediate double cover are the corresponding genuine inclusions of groups acting freely on \(\mathbb H^3\). Neither full finite quotient group is asserted to act freely: its actual local meridian still fixes a lifted singular core. \(\square\)