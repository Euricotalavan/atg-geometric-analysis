# Exact Newton width distinguishes the drilled accessory halves and forces full asymmetry

Keep one genuine trace-three reciprocal figure-eight chart, with actual winding \(q\ge2\), nonzero page norm \(p=|f|>5\), and the two actual deep solid-torus cores \(k_B,k_D\subset E\). Let
\[
 P_i=E\setminus\operatorname{int}\nu(k_i),\qquad i=B,D,
\]
each a [genuine hyperbolic marked two-cusp exterior](poincare-r03-native-adjacent-first-compressions-share-a-hyperbolic-two-cusp-exterior.md). Write \(T_E\) for the old cusp, with its actual \(\ell\) and alternate meridian \(\lambda\), and \(T_i\) for the new cusp, whose real meridian \(\xi_i\) restores \(E\). Then both \(P_i\) have trivial full isometry group. Moreover, the actual \(P_B,P_D\) of this same chart are not homeomorphic, even without cusp labels. This is distinct from either the original two-core \(R\) or the single-page binding exterior.

## 1. The literal two-variable specialization and its uniquely short Newton direction

Use the [full three-variable Fox calculation](poincare-r03-native-original-link-multivariable-alexander-fox-specialization.md), §§1–2, on the actual three-cusp exterior \(P_{BD}\). In its true deck lattice use \(U,\xi_B,\xi_D\), where \(U\) is the horizontal core character of the old \(B\) solid torus, \(z=\xi_D/\xi_B\), \(r=-f\), and \(h=U^2/\xi_B\). The full polynomial is
\[
 (h-z)(h-1)(Uz^{-r}-1)-h(U-1){\cal D}(z).
\]
The other horizontal product core character is \(U^{-1}\) because the true rim \(v=u_2u_1\) is the page boundary commutator. The fixed lower paths of the [actual partial page registration](poincare-r03-native-klein-adjacent-twist-in-actual-partial-page-generators.md), §1, satisfy \(x=\beta'\gamma^{-1}\), \(u_1=\beta\gamma^{-1}\), \(\lambda=\beta'\beta^{-1}\). These paths avoid both deep tubes and give \(x=\lambda u_1\) before either refill, with the true product-longitudinal closure of \(u_1\). Consequently the old cusp classes are exactly \([\lambda]=z^r/U\) and \([\ell]=z\), from the previous \(x\) and \(\ell\) character computations.

To obtain \(P_D\), refill the other drilled tube at its actual \(\xi_B\), so \(\xi_B=1\) and \(h=U^2\). Its restored core character is \(U\), since the old horizontal product longitude is truly complementary to \(\xi_B\) on that drilled product. To obtain \(P_B\), refill at \(\xi_D\), so \(\xi_D=1\), \(\xi_B=z^{-1}\), and \(h=zU^2\). Its restored core character is \(U^{-1}\), with the orientations of the earlier Fox calculation. The surviving \(U,z\) form an actual integral basis of each quotient deck lattice. In both cases the specialized full polynomial is nonzero (for example its highest \(U\)-power from the first product is nonzero with no contribution there from the second term). The genuine solid-torus torsion filling formula, [Turaev Lemmas 5.1 and 7.3.3](https://arxiv.org/pdf/math/0101108#page=19), divides by the character of the restored core minus one, up to one signed Laurent monomial; \(U^{-1}-1\) is a unit times \(U-1\). The true collar core is primitive in this deck lattice, so no coincident zero specialization is involved. For \(\epsilon_D=0,\ \epsilon_B=1\), the resulting polynomials are
\[
 \boxed{\quad \Delta_{P_i}(U,z)\doteq
       (z^{\epsilon_i}U^2-z^{1-\epsilon_i})(U+1)(Uz^{-r}-1)
                         -U^2{\cal D}(z). \quad}                 \tag{1}
\]
For \(P_D\) this cancels \(U^2-1\) against \(U-1\); for \(P_B\) it cancels \(h-z=z(U^2-1)\) and removes one common Laurent \(z\) unit. Thus (1) is a genuine integral Laurent formula, not separate per-character normalizations.

The primitive functional \(\phi(U)=1,\phi(z)=0\) has width exactly four, since the actual \(U^0,U^4\) rows are nonzero. The \(U^2\) coefficient is
\[
             -z^{\epsilon_i}-z^{1-\epsilon_i-r}-{\cal D}(z).
\]
Its \(z\)-width is exactly \(p+1\). In this exact monomial normalization the [actual page support calculation](poincare-r03-native-page-knot-genus-exact-by-twist-and-seifert-surface.md), §2, gives extreme exponents \(0,f+1\) for \(f>0\) and \(f,1\) for \(f<0\), and both coefficients have absolute value \(|n|=4q>1\). The added exponents are \(0,1+f\) when \(\epsilon_i=0\), and \(1,f\) when \(\epsilon_i=1\), all necessarily within the same interval. At an endpoint at most one unit is added because the two added exponents are distinct for \(p>5\); neither extreme cancels. Any primitive functional taking \(z\) to a nonzero integer therefore has width at least \(p+1>4\), from these two extreme monomials in just one \(U\)-row. The only primitive functionals annihilating \(z\) are \(\pm\phi\). Thus the unique unoriented minimum-width direction is intrinsic to these actual exteriors, including under an unlabelled homeomorphism.

The old cusp lattice maps isomorphically to \(H_1(P_i;\mathbb Z)\) because its genuine basis is \(\lambda,\ell\) with characters \(z^r/U,z\). The new cusp lattice also maps isomorphically: at \(B\) its product core and meridian characters are \(U,z^{-1}\); at \(D\) they are \(U^{-1},z\). Hence the two primitive slopes cut out by the minimum-width kernel are **exactly** \(\ell\) on \(T_E\) and \(\xi_i\) on \(T_i\). In particular this calculation determines slopes on the actual tori, not just deck lines with unspecified peripheral lifts.

## 2. The detected slopes give different actual partial fillings

Filling the detected new-cusp slope \(\xi_i\) restores the actual hyperbolic \(E\). In contrast the detected old-cusp filling \(\ell\) leaves a toroidal manifold. The real closed longitude fill of \(E\) is the [actual decomposition](poincare-r03-native-closed-longitude-jsj-obstructs-all-high-norm-cusp-reversals.md), §1,
\[
                    E(\ell)=X\cup_T V_K
\]
with \(V_K\) the genuine twisted Klein interval bundle and \(T\) its incompressible gluing torus. The actual \(V_K\) is obtained by attaching the \(W\)-side of the real longitude cap to the old Klein side \(W\). Thus the relevant deep \(k_i\) is literally already disjoint from the attaching locus and inside this \(V_K\). Deleting its actual tube commutes with the old filling. In \(P_i(\ell)=X\cup_T(V_K\setminus\operatorname{int}\nu(k_i))\), the same \(T\) is still injective, since its inclusion after the \(\xi_i\) refill into \(E(\ell)\) is injective. It cannot be parallel to the remaining boundary torus \(T_i\): a parallelism between these two full boundary components on the \(V_K\)-side would make that side \(T^2\times I\) (the product between these full tori fills the connected side). Its actual \(\xi_i\)-refill would then make \(V_K\) a solid torus, contrary to its nonabelian group and its genuine injected torus boundary. Thus \(T\) is a true essential torus. No recognition of a solid torus merely from an abstract winding is used.

A self-isometry of \(P_i\) must preserve the two detected slopes, so cannot exchange the cusps: that would give homeomorphic hyperbolic and toroidal fillings. It must preserve the actual new meridian. The [actual meridian-stabilizer theorem](poincare-r03-native-drilled-accessory-two-cusp-symmetry-and-genus-obstruction.md), §1, excludes every such nonidentity isometry of either orientation, completing full asymmetry for each \(P_i\).

## 3. The two exteriors in this very chart cannot be homeomorphic

The same detected-slope and filling-type argument for a homeomorphism \(P_B\to P_D\) makes it preserve old versus new cusp and send \(\xi_B\) to \(\xi_D\) as slopes. Extending across these true meridional tubes would give a self-homeomorphism of the **same** actual \(E\) carrying the free class of its actual \(k_B\) to that of \(k_D\), possibly inverted. By Mostow–Prasad and its trivial full isometry group, any such self-map induces an inner automorphism of \(\pi_1(E)\).

These two unoriented free classes are distinct even after the actual \(\ell\) fill. In the true \(V_K\) described above the two old horizontal cores are precisely \(u_1,u_2\) from the actual solid-torus factors before capping. The real cap gives \(u_1^2u_2^2=1\); put \(v=u_2u_1\), so \(u_1vu_1^{-1}=v^{-1}\) and \(u_2=v u_1^{-1}\). The boundary subgroup is the orientation-cover subgroup \(\langle u_1^2,v\rangle\). Both \(u_1,u_2\) lie outside it and outside its conjugates in \(V_K\) because it has index two; each fixes precisely the \(V_K\) vertex in the actual closed Bass–Serre tree. Hence their being conjugate up to inversion in the closed group would force the same conjugacy in the \(V_K\) group, since the conjugator would preserve that fixed vertex. But the mod-two character \(u_1\mapsto0,\ v\mapsto1\) separates them, also after inversion. Thus they are not conjugate up to inversion in \(\pi_1(E(\ell))\), and cannot have been conjugate up to inversion in \(\pi_1(E)\). This contradicts the extension and proves the two open exteriors distinct. This is a comparison within the given actual chart, not a classification of all drillings or of original closed manifolds.