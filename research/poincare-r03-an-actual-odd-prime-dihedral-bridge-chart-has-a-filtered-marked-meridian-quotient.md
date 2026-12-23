# An actual odd-prime dihedral bridge chart has a filtered marked meridian quotient

Take an actual \(p\)-fold irregular dihedral knot bridge presentation over standard \(S^3\), with odd prime \(p\), two connected genuine lifted tangle handlebodies, and the original irregular total \(M\) and its original marked splitting fixed. The meridional inertia is a reflection on the actual \(p\) sheets, not an imposed single transposition when \(p>3\). Let \(Y\) be the actual regular closure, \(X=Y/C_p\) its ordinary branch double, and \(\chi\) the specified rotation character of \(Y\to X\). Then there is a natural marked quotient
\[
         H_1(M;\mathbb F_p)\ \twoheadrightarrow\
                \ker[\chi:H_1(X;\mathbb F_p)\to\mathbb F_p].
\]
Moreover put \(m=(p-1)/2\), \(d_X=\dim_{\mathbb F_p}H_1(X;\mathbb F_p)\) and \(d_M=\dim_{\mathbb F_p}H_1(M;\mathbb F_p)\). This quotient is the reduction of the original homology by a specified nilpotent operator \(z\) of order at most \(m\), and
\[
                       d_X-1\ \le\ d_M\ \le\ m(d_X-1).
\]
In particular \(H_1(M;\mathbb F_p)=0\) forces a nonzero **cyclic** \(p\)-primary subgroup in the actual \(H_1(X;\mathbb Z)\). This eliminates the rank-two possibility left by the [earlier marked homology/linking transfer theorem, §2](poincare-r03-the-actual-dihedral-closure-has-a-marked-homology-and-linking-transfer-gate.md) whenever such an actual dihedral bridge chart is supplied. At \(p=3\) the quotient is the [earlier exact symplectic identification](poincare-r03-a-true-three-fold-bridge-chart-identifies-its-original-mod-three-level-with-the-marked-double-reduction.md), which also gives the surface intersection form and both meridian marks exactly.

## 1. Actual rotation filtration and the reflection-invariant level

Write \(E,S,\Sigma\) for the genuine lifted bridge levels in \(Y,X,M\), and let \(h\) be the genus of \(S\). The regular closure has only reflection inertia, so \(E\to S\) and the corresponding true cyclic maps on either actual bank are unbranched. As in the degree-three argument, the physical levels and banks involved are connected: the connected irregular side has transitive reflection monodromy, hence the whole dihedral group for prime \(p\); the punctured bridge sphere surjects to each actual trivial tangle exterior. Riemann–Hurwitz gives genus \(m(h-1)\) for the original \(\Sigma\), since each of the \(2(h+1)\) branch values has one unramified sheet and \(m\) simple double ramification points in \(\Sigma\).

Put \(F=\mathbb F_p\), and abbreviate the actual level rotation character on \(S\) again as \(\chi\). Let \(b_\chi\) be its symplectic dual. On \(V=H_1(E;F)\) write \(t\) for a specified genuine rotation generator, \(\tau\) for the point-stabilizer involution, and \(u=t-I\). Then \(u^p=0\), and reflection conjugates \(u\) to \(t^{-1}-I=-u+u^2-\cdots\). The ever-present \(\tau\) on \(E\) covers the actual sphere involution on \(S\), acting as \(-I\) on \(H_1(S;F)\): its invariant space is the transfer from the sphere, since two is invertible. Transfer from the actual irregular level identifies \(H_1(\Sigma;F)\) with \(V^\tau\) as in the degree-three proof.

Choose a geometric symplectic marking with \(\chi(a)\ne0\) on one first generator and zero on its partner \(b\) and all others. To do this, rescale the modular character temporarily so one chosen coordinate is \(1\), choose integral representatives with that coordinate \(1\), complete the resulting primitive integral character to a symplectic marking, and realize it by the usual surface mapping class action on integral homology as in the degree-three proof. Use the original specified \(t\) throughout: \(t^{\chi(a)}-1\) is a unit multiple of \(u\), so the coordinate choice does not relabel the actual generator. The actual lifted cellular differential in degree one has this one coefficient in the \(a\) slot and that in degree two in the \(b\) slot (the true first commutator boundary reads \(t^{\chi(a)}b-b\)); the other commutator slots vanish. Therefore over \(F[u]/u^p\)
\[
                         V \cong F u^{p-1}a\oplus F b\oplus
                                      (F[u]/u^p)^{2h-2}.
\]
Here the class \(u^{p-1}a\) is represented by the actual lifted \(a^p\), since \(u^{p-1}=1+t+\cdots+t^{p-1}\). The line \(F b\) projects to \(\langle b_\chi\rangle\) (also if the adapted marking scaled the character).

The projection \(V/uV\to\ker\chi\subset H_1(S;F)\) is onto with this one kernel line \(F[a^p]\). The reflection acts by \(-1\) on that line: base at an actual fixed point, write \(\sigma(a)=c a^{-1}\) with \(c\) in the actual surface-cover kernel, and compute in its rotation-coinvariant abelianization that \([(c a^{-1})^p]=p[c]-[a^p]=-[a^p]\). It acts by minus on the quotient \(\ker\chi\) as well, so by semisimplicity of the genuine involution in odd characteristic it is \(-I\) on \(V/uV\). For \(1\le j\le p-1\), on \(u^j V/u^{j+1}V\) reflection acts as the scalar \((-1)^{j+1}\). Each such layer is naturally a copy of
\[
                         Q=\ker\chi/\langle b_\chi\rangle ,
\]
via \(x\mapsto u^j\widetilde x\) for any genuine homology preimage of \(x\). Indeed both trivial summands in the computed \(V/uV\) are killed by \(u^j\), and the \(2h-2\) free coordinates project to a basis of the indicated quotient. Thus the invariant \(V^\tau\) has precisely the odd-numbered layers \(j=1,3,\ldots,p-2\); in each layer a representative is the reflection average of \(u^j\widetilde x\).

The actual operator
\[
                        z=t+t^{-1}-2I=t^{-1}u^2
\]
commutes with \(\tau\). It gives an isomorphism between every two consecutive nonzero graded layers of \(V^\tau\): on the associated layers it multiplies by \(u^2\), with coefficient \(1\). Moreover \(V^\tau\subset uV\) and \(z^mV^\tau=0\). Lifting an \(F\)-basis of \(Q\) in the first invariant layer and repeatedly applying \(z\) therefore gives a filtered basis. In particular \(V^\tau\) is free over \(F[z]/z^m\), and reduction modulo \(z\) is exactly its first layer \(Q\) with the physical identification above. All these operations are on the actual closure action.

## 2. Actual disk generators on every layer and the closed quotient

Let \(U,W\) be the two actual ordinary double meridian subspaces in \(H_1(S;F)\). Each is Lagrangian, contained in \(\ker\chi\) because the rotation cover extends across its own actual double handlebody, and hence contains \(b_\chi\). Each genuine double meridian disk lifts to \(p\) actual disks in the corresponding true unbranched regular bank cover. With one such lifted rim as \(\widetilde x\), the reflection average of \(u^j\widetilde x\) bounds homologically in that actual regular bank for every odd \(j\). Its invariant class corresponds by the actual reflection quotient to an original meridian homology class in \(\Sigma\). Under the same marked layer identifications this gives \(U/\langle b_\chi\rangle\) or \(W/\langle b_\chi\rangle\), respectively, in every odd layer. These are exactly, not just subsets of, the corresponding original meridian graded subspaces: each has dimension \(h-1\), their sum of dimensions over the \(m\) layers is \(m(h-1)\), and each original meridian Lagrangian has that dimension. Each original meridian subspace is \(z\)-invariant: inclusion to the actual regular handlebody intertwines \(t\) and \(\tau\), and reflection transfer compares its invariant part with the homology of the corresponding original handlebody. This comparison is valid for the true possibly branched quotient since the reflection has order two invertible in \(F\).

Now use the actual Mayer–Vietoris presentation of \(H_1(M;F)\) as the quotient of the invariant level by the sum of its two original meridian subspaces. The \(z\)-action descends. Reducing this presentation modulo \(z\) uses the **first** invariant layer. Reduction of a quotient is the quotient by the images of both subspaces and by \(z V^\tau\); it does not assume that their full associated graded sum is a direct sum. Consequently
\[
        H_1(M;F)/zH_1(M;F)
          \simeq Q/(U/\langle b_\chi\rangle+W/\langle b_\chi\rangle)
          \simeq \ker\chi/(U+W).
\]
The last space is \(\ker[\chi:H_1(X;F)\to F]\) by the actual double Heegaard presentation, proving the asserted natural marked quotient. No cancellation in a deeper layer is assumed absent.

Finally the descended nilpotent operator \(z\), with \(z^m=0\), has exactly \(d_X-1\) Jordan blocks, since the quotient by its image has that dimension. Each block has size between one and \(m\). This proves the bounds. In the mod-\(p\) homology-sphere original case \(d_M=0\), necessarily \(d_X=1\); the integral first homology of the genuine knot double is finite, so its specified nonzero \(p\)-primary subgroup is cyclic. This is a constraint on a supplied physical diagram, not an existence or recognition theorem for arbitrary dihedral presentations.
