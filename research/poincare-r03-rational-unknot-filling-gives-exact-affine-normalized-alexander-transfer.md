# Rational filling of an actual unknot gives an exact affine normalized Alexander transfer

Let \(U\cup B\) be a genuinely embedded oriented two-component link in standard \(S^3\), where \(U\) is an unknot and \(\operatorname{lk}(U,B)=0\). In the true oriented meridian–zero-longitude basis of \(U\), let \(Y_{p/q}\) denote filling \(p m_U+q l_U\), with coprime integers \(p,q,\ p\ne0\) (including the unchanged meridional fill \(q=0\)). Denote by \(B_{p/q}\) the actual carried knot. Use the symmetric Alexander polynomial with value **one** at \(t=1\), thus dividing the homology-order normalization by \(|H_1(Y_{p/q};\mathbb Z)|=|p|\). Then as symmetric Laurent polynomials over \(\mathbb Q\) the normalized polynomial satisfies
\[
 \Delta^{[1]}_{B_{p/q}\subset Y_{p/q}}(t)
   =\Delta_{B\subset S^3}(t)
      +\frac{q}{p}\bigl(\Delta_{B_1\subset S^3}(t)-\Delta_{B\subset S^3}(t)\bigr),
\]
where \(B_1\) means the *actual* carried knot after \(+1\) on the same \(U\). This is an Alexander comparison using the same physical surface, not a rational continuation of an integral Casson surgery formula.

## 1. Rank-one framing change on the very same surface

Choose a connected oriented Seifert surface \(F_B\) for \(B\) entirely off the true \(U\)-tube. It exists because the linking number is zero: start with a Seifert surface transverse to \(U\) in \(S^3\), tube oppositely signed intersections along subarcs of \(U\), and repeat with a neighboring opposite pair (so the intervening arc misses the surface). Then take the tube of \(U\) small enough and identify its exterior by the unchanged cusp collar. The surface can be taken connected throughout, and its same embedded orientation and boundary are retained in every \(Y_{p/q}\). In particular \(B_{p/q}\) is an actual integrally nullhomologous knot in that rational homology sphere; its preferred boundary framing is the same carried Seifert framing.

Take a basis of curves \(d_i\) for \(H_1(F_B;\mathbb Z)\) and push the appropriate copy off \(F_B\) in a fixed normal collar in the \(U\)-exterior. Write \(u_i=\operatorname{lk}(d_i,U)\), the same for its push-off, and let \(V_0\) be the true \(S^3\) Seifert matrix in this basis. For disjoint \(X,Y\) in the unchanged exterior of \(U\) one has
\[
 \operatorname{lk}_{Y_{p/q}}(X,Y)
    =\operatorname{lk}_{S^3}(X,Y)
         -\frac{q}{p}\operatorname{lk}(X,U)\operatorname{lk}(Y,U).
\]
Indeed cut an oriented bounding chain for \(X\) along the true \(U\)-tube; with \(u=\operatorname{lk}(X,U)\), its exterior boundary is \(X-u m_U\) after adjusting by torus chains. Add \((u/p)\) times the actual new meridian disk \(p m_U+q l_U\) and subtract \(uq/p\) copies of the old exterior surface with boundary \(l_U\). The new disks miss \(Y\), the old exterior surface intersects it in \(\operatorname{lk}(Y,U)\), and the collar adjustment is off \(Y\). This gives the displayed rational linking identity with the actual slope sign. Thus the rational Seifert matrix in the same basis and same phase surface is
\[
                         V_{q/p}=V_0-(q/p)u u^\mathsf T .
\]

## 2. Normalization and interpolation without a rational Casson formula

For a true nullhomologous knot in a rational homology sphere, the homology-order normalization is \(|H_1(Y;\mathbb Z)|\det(t^{1/2}V-t^{-1/2}V^\mathsf T)\), as in [Poudel, §4 before (4.1), physical p.6](https://ms.mcmaster.ca/~ppoudel/Research/Lescop.pdf#page=6); division makes the value at one equal to one. To see directly which cyclic-cover polynomial this uses, cut the actual knot exterior on the proper Seifert surface. The rational first homology of the cut exterior identifies with the rational dual of \(H_1(F_B)\) by linking: rational homology of the ambient sphere, excision for the complement of a regular surface neighborhood, and Poincaré–Lefschetz duality give this identification. The two actual lid inclusions into the cut exterior have matrices \(V\) and \(V^\mathsf T\) in those linking coordinates, according to the two push-off sides. Cyclic Mayer–Vietoris gives their difference with one deck power as a square presentation of \(H_1\) of the true cyclic cover over \(\mathbb Q[t^{\pm1}]\). The \(H_0\) map is multiplication by \(t-1\), injective, because the Seifert surface and its cut complement are connected. Hence their determinant is exactly that cyclic order up to a rational unit and a monomial. Centering and value one fix both: \(V-V^\mathsf T\) is the integral unimodular intersection form up to sign, and transposition gives symmetry under \(t\mapsto t^{-1}\) in the even rank. This also applies if \(F_B\) is a disk (empty determinant one).

Put \(z=t^{1/2}-t^{-1/2}\). The actual value-one determinant is
\[
 \det\bigl(t^{1/2}V_0-t^{-1/2}V_0^\mathsf T-(q/p)z\,u u^\mathsf T\bigr).
\]
By multilinearity it is affine in \(q/p\): a term using update columns twice has two proportional columns and vanishes. Its values at \(q/p=0\) and \(1\) are the ordinary symmetric normalized Alexander polynomials of \(B\) and its true \(+1\) counterpart, because either of those genuine fillings of the unchanged unknot exterior gives standard \(S^3\). This proves the exact comparison. It also gives affine coefficients in \(z^2=t+t^{-1}-2\), since symmetric Laurent polynomials are polynomials in \(t+t^{-1}\).

In the marked coefficient-zero \(N2\) reference of the [actual Casson polynomial calculation](poincare-r03-native-N2-coefficient-zero-actual-casson-polynomial-and-finite-winding.md), write \(P=c_2(B)\) and \(\beta=c_3(U\cup B)=c_2(B_1)-c_2(B)\) in that same convention. The actual \(\sigma\)-slope has \(p=2,q=r=\pm1\). Therefore the \(z^2\) coefficient of the **value-one** Alexander polynomial of that actual \(B\) in the \(\sigma\) completion is \(P+\beta r/2\). No coefficient of the actual original surgery manifold, or value for \(P\) alone, follows here without the separate measured zero-cap calculation.
